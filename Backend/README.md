# Formularz kontaktowy (PHP 8.0+)

## Wgranie na serwer (FileZilla)

1. W OVH ustaw PHP 8.x i włącz certyfikat SSL. Utwórz skrzynkę, która będzie nadawcą.
2. Skopiuj `config.example.php` jako `config.php` i wpisz adresy.
3. W folderze `Frontend` uruchom `npm run build`.
4. Wgraj **zawartość** `Frontend/dist` do `www`, razem z `.htaccess`.
5. Obok `www` (nie w środku) utwórz folder `Backend` i wgraj do niego `config.php`, `.htaccess`, `src` i `storage`:

       /www/index.html
       /www/api/contact.php
       /Backend/config.php

6. Wyślij testowe zgłoszenie i sprawdź skrzynkę, także spam.

Błędy zapisują się w `Backend/storage/errors.log`.

## Lokalnie

    php -S localhost:8000 -t Frontend/public
    cd Frontend && npm run dev

## Testy walidacji

Te same przypadki sprawdzają reguły w przeglądarce i na serwerze:

    node Backend/tests/validation.test.mjs
    php Backend/tests/validation.test.php
