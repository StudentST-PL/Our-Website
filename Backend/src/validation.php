<?php
/**
 * Walidacja formularza po stronie serwera. To ona decyduje, co zostanie wysłane;
 * walidacja w przeglądarce jest tylko wygodą dla użytkownika i da się ją ominąć.
 *
 * Reguły muszą być zgodne z Frontend/src/utils/validators.js.
 * Pilnują tego wspólne przypadki z tests/validation-cases.json.
 */
declare(strict_types=1);

const EMAIL_PATTERN = '/^(?=.{1,64}@)(?!\.)(?!.*\.\.)[a-zA-Z0-9._%+-]+(?<!\.)@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/D';
const PHONE_PATTERN = '/^\(?\+?[0-9\s()-]+$/D';

const ALLOWED_PACKAGES = [
    'Starter Pack (300 zł)',
    'Starter Pack + (500 zł)',
    'Premium Pack + (800 zł)',
    'Gold Pack (1500 zł)',
    'Projekt indywidualny',
    'Kontakt bezpośredni',
];

const BLOCKED_EMAIL_DOMAINS = [
    '10minutemail.com',
    'temp-mail.org',
    'guerrillamail.com',
    'mailinator.com',
    'throwawaymail.com',
    'yopmail.com',
    'trashmail.com',
];

const PHONE_MAX_CHARS = 25;

/** Zwraca jednolinijkowy tekst bez znaków sterujących i nawiasów < >. */
function cleanInput(mixed $value): string
{
    if (!is_string($value) || !mb_check_encoding($value, 'UTF-8')) {
        return '';
    }
    // Nowe linie i znaki sterujące (ochrona przed Email Header Injection)
    $value = preg_replace('/[\x00-\x1F\x7F]/u', ' ', $value) ?? '';
    $value = str_replace(['<', '>'], '', $value);
    $value = preg_replace('/\s+/u', ' ', $value) ?? '';
    return trim($value);
}

function isFakePhoneNumber(string $digits): bool
{
    $digits = preg_replace('/^(?:00)?48(?=[0-9]{9}$)/D', '', $digits);

    // Jedna cyfra lub powtarzający się wzorzec (111111111, 232232232)
    if (preg_match('/^(.+)\1+$/D', $digits)) {
        return true;
    }
    // Zbyt mało różnych cyfr (505050505)
    if (count(array_unique(str_split($digits))) < 3) {
        return true;
    }
    // Oczywiste ciągi rosnące/malejące
    if (in_array($digits, ['123456789', '987654321', '012345678', '876543210'], true)) {
        return true;
    }
    // Polski numer 9-cyfrowy nie zaczyna się od 0
    return strlen($digits) === 9 && $digits[0] === '0';
}

/** Zwraca treść błędu albo null, gdy pole jest poprawne. Oczekuje wyniku cleanInput(). */
function validateField(string $field, string $value): ?string
{
    $length = mb_strlen($value, 'UTF-8');

    switch ($field) {
        case 'packageType':
            return in_array($value, ALLOWED_PACKAGES, true)
                ? null
                : 'Wybierz poprawny pakiet z listy.';

        case 'name':
            return $length >= 2 && $length <= 60
                ? null
                : 'Imię lub nazwa firmy musi mieć od 2 do 60 znaków.';

        case 'email':
            if (
                $length > 100
                || !preg_match(EMAIL_PATTERN, $value)
                || filter_var($value, FILTER_VALIDATE_EMAIL) === false
            ) {
                return 'Podaj poprawny adres e-mail.';
            }
            $domain = strtolower(substr($value, strpos($value, '@') + 1));
            return in_array($domain, BLOCKED_EMAIL_DOMAINS, true)
                ? 'Prosimy o podanie stałego adresu e-mail (nie tymczasowego).'
                : null;

        case 'phone':
            $digits = preg_replace('/[^0-9]/', '', $value) ?? '';
            if (
                $length > PHONE_MAX_CHARS
                || !preg_match(PHONE_PATTERN, $value)
                || strlen($digits) < 9
                || strlen($digits) > 15
            ) {
                return 'Podaj poprawny numer telefonu (9–15 cyfr).';
            }
            return isFakePhoneNumber($digits) ? 'Podaj prawdziwy numer kontaktowy.' : null;

        case 'message':
            if ($length < 15 || $length > 1000) {
                return 'Opis projektu musi mieć od 15 do 1000 znaków.';
            }
            return str_contains($value, ' ')
                ? null
                : 'Opis projektu powinien składać się z kilku słów.';
    }

    throw new InvalidArgumentException("Nieznane pole: $field");
}
