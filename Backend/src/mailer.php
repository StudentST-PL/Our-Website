<?php
/** Wysyłka wiadomości wbudowaną funkcją mail(). */
declare(strict_types=1);

function buildContactEmailHtml(array $data, string $receivedAt): string
{
    ob_start();
    try {
        require __DIR__ . '/emailTemplate.php';
        return (string) ob_get_contents();
    } finally {
        ob_end_clean();
    }
}

/** Koduje nagłówek z polskimi znakami na krótkie fragmenty zgodne z RFC 2047. */
function encodeHeader(string $text): string
{
    $chunks = array_map(
        fn (string $chunk): string => '=?UTF-8?B?' . base64_encode($chunk) . '?=',
        mb_str_split($text, 10, 'UTF-8')
    );
    return implode("\r\n ", $chunks);
}

/** @param array<string, string> $data dane po walidacji */
function sendContactEmail(array $config, array $data): void
{
    $now = new DateTimeImmutable('now', new DateTimeZone('Europe/Warsaw'));
    $html = buildContactEmailHtml($data, $now->format('d.m.Y, H:i'));

    $sent = mail(
        $config['receiver_email'],
        encodeHeader("Nowe zapytanie ({$data['packageType']}) — {$data['name']}"),
        chunk_split(base64_encode($html)),
        [
            'From' => encodeHeader('KGI360Tech — Formularz') . " <{$config['from_email']}>",
            'Reply-To' => $data['email'],
            'MIME-Version' => '1.0',
            'Content-Type' => 'text/html; charset=UTF-8',
            'Content-Transfer-Encoding' => 'base64',
        ],
        '-f' . $config['from_email']
    );

    if (!$sent) {
        throw new RuntimeException('Funkcja mail() odrzuciła wiadomość.');
    }
}
