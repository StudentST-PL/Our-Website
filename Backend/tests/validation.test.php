<?php
// Uruchomienie: php Backend/tests/validation.test.php
declare(strict_types=1);

require __DIR__ . '/../src/validation.php';

$cases = json_decode(file_get_contents(__DIR__ . '/validation-cases.json'), true, 8, JSON_THROW_ON_ERROR);
$failed = 0;

foreach ($cases as ['field' => $field, 'value' => $value, 'valid' => $valid]) {
    $error = validateField($field, cleanInput($value));
    if (($error === null) !== $valid) {
        $failed++;
        echo "BŁĄD $field " . json_encode($value, JSON_UNESCAPED_UNICODE) . ': wynik: ' . ($error ?? 'poprawne') . "\n";
    }
}
echo 'PHP: ' . count($cases) . " przypadków, błędów: $failed\n";
exit($failed ? 1 : 0);
