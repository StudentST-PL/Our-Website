<?php
/** Obsługa zgłoszenia: ochrona przed botami, walidacja, limit wysyłki i e-mail. */
declare(strict_types=1);

require_once __DIR__ . '/validation.php';
require_once __DIR__ . '/rateLimit.php';
require_once __DIR__ . '/mailer.php';

const MAX_BODY_BYTES = 10 * 1024;
const MIN_FILL_TIME_MS = 3000;
const SUCCESS_MESSAGE = 'Dziękujemy! Wiadomość została wysłana.';

function respond(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
}

function loadConfig(): array
{
    $file = dirname(__DIR__) . '/config.php';
    $config = is_file($file) ? require $file : null;

    foreach (['receiver_email', 'from_email'] as $key) {
        if (!is_array($config) || filter_var($config[$key] ?? '', FILTER_VALIDATE_EMAIL) === false) {
            throw new RuntimeException("Brak poprawnego pola $key w config.php.");
        }
    }
    return $config;
}

function handleContactRequest(): void
{
    try {
        processContactRequest();
    } catch (Throwable $error) {
        $line = sprintf("[%s] %s\n", date('c'), $error->getMessage());
        if (!@error_log($line, 3, dirname(__DIR__) . '/storage/errors.log')) {
            error_log($line);
        }
        respond(500, ['error' => 'Nie udało się wysłać wiadomości. Spróbuj ponownie później.']);
    }
}

function processContactRequest(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        header('Allow: POST');
        respond(405, ['error' => 'Niedozwolona metoda.']);
        return;
    }

    // Wymóg JSON blokuje też wysyłanie zwykłym formularzem z obcych stron
    if (!preg_match('~^application/json\s*(;|$)~i', $_SERVER['CONTENT_TYPE'] ?? '')) {
        respond(415, ['error' => 'Nieprawidłowy format danych.']);
        return;
    }

    $raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
    if (strlen($raw) > MAX_BODY_BYTES) {
        respond(413, ['error' => 'Przesłano zbyt dużo danych.']);
        return;
    }

    $input = json_decode($raw, true, 8);
    if (!is_array($input)) {
        respond(400, ['error' => 'Nieprawidłowy format danych.']);
        return;
    }

    // Pułapka na boty: człowiek nie widzi pola "website"; bot dostaje pozorny sukces
    if (!empty($input['website'])) {
        respond(200, ['message' => SUCCESS_MESSAGE]);
        return;
    }

    // Czas mierzy przeglądarka, więc różnica zegarów klienta i serwera nie ma znaczenia
    $fillTime = $input['fillTimeMs'] ?? null;
    if (!is_int($fillTime) || $fillTime < MIN_FILL_TIME_MS) {
        respond(400, ['error' => 'Formularz został wysłany zbyt szybko. Odczekaj chwilę i spróbuj ponownie.']);
        return;
    }

    $data = [];
    foreach (['packageType', 'name', 'email', 'phone', 'message'] as $field) {
        $data[$field] = cleanInput($input[$field] ?? null);
        $error = validateField($field, $data[$field]);
        if ($error !== null) {
            respond(400, ['error' => $error]);
            return;
        }
    }

    if (($input['consent'] ?? null) !== true) {
        respond(400, ['error' => 'Wymagana jest zgoda na przetwarzanie danych osobowych.']);
        return;
    }

    $config = loadConfig();

    // Limit na końcu, żeby pomyłka w formularzu nie zużywała prób
    $limitFile = dirname(__DIR__) . '/storage/rate-limit.json';
    if (!consumeRateLimit($limitFile, $_SERVER['REMOTE_ADDR'] ?? '', time())) {
        header('Retry-After: ' . RATE_LIMIT_WINDOW);
        respond(429, ['error' => 'Wysłano zbyt wiele wiadomości. Odczekaj 15 minut przed kolejną próbą.']);
        return;
    }

    sendContactEmail($config, $data);
    respond(200, ['message' => SUCCESS_MESSAGE]);
}
