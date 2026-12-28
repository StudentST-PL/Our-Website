<?php
/**
 * Limit wysyłki: najwyżej 3 wiadomości na 15 minut z jednego adresu IP.
 * Zapisujemy tylko skróty adresów i usuwamy je po upływie 15 minut (przy kolejnym zgłoszeniu).
 */
declare(strict_types=1);

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW = 15 * 60;

/** Rezerwuje jedną wysyłkę. Zwraca false, gdy limit został wyczerpany. */
function consumeRateLimit(string $file, string $ip, int $now): bool
{
    // Jeden użytkownik IPv6 ma całą podsieć /64, więc liczymy ją jako jeden adres
    $packed = @inet_pton($ip);
    $key = hash('sha256', $packed !== false && strlen($packed) === 16 ? substr($packed, 0, 8) : $ip);

    $handle = fopen($file, 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        throw new RuntimeException('Brak możliwości zapisu w folderze storage.');
    }

    try {
        $entries = json_decode((string) stream_get_contents($handle), true);
        $entries = is_array($entries) ? $entries : [];

        foreach ($entries as $entryKey => $times) {
            $entries[$entryKey] = array_values(
                array_filter((array) $times, fn ($time) => $time > $now - RATE_LIMIT_WINDOW)
            );
            if ($entries[$entryKey] === []) {
                unset($entries[$entryKey]);
            }
        }

        $allowed = count($entries[$key] ?? []) < RATE_LIMIT_MAX;
        if ($allowed) {
            $entries[$key][] = $now;
        }

        $json = json_encode($entries, JSON_THROW_ON_ERROR);
        rewind($handle);
        if (!ftruncate($handle, 0) || fwrite($handle, $json) !== strlen($json) || !fflush($handle)) {
            throw new RuntimeException('Nie udało się zapisać limitu wysyłki.');
        }

        return $allowed;
    } finally {
        flock($handle, LOCK_UN);
        fclose($handle);
    }
}
