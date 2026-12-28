<?php
/**
 * Publiczny punkt wejścia formularza: POST /api/contact.php
 * Właściwy kod i konfiguracja leżą w folderze Backend POZA katalogiem www,
 * więc nie da się ich otworzyć w przeglądarce.
 */
declare(strict_types=1);

ini_set('display_errors', '0');

$candidates = [
    dirname(__DIR__, 2) . '/Backend/src/handler.php', // serwer: obok folderu www
    dirname(__DIR__, 3) . '/Backend/src/handler.php', // lokalnie: główny folder repo
];

foreach ($candidates as $handler) {
    if (@is_file($handler)) {
        require $handler;
        handleContactRequest();
        exit;
    }
}

error_log('Formularz: nie znaleziono folderu Backend obok katalogu www.');
http_response_code(500);
header('Content-Type: application/json; charset=utf-8');
echo '{"error":"Nie udało się wysłać wiadomości. Spróbuj ponownie później."}';
