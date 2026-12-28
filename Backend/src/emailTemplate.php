<?php
/**
 * Szablon HTML wiadomości wysyłanej do zespołu. Tabele i style inline zapewniają
 * zgodność z programami pocztowymi. Wszystkie dane użytkownika przechodzą przez $e().
 *
 * @var array<string, string> $data
 * @var string $receivedAt
 */
declare(strict_types=1);

$e = fn (string $text): string => htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$mailtoEmail = $e(str_replace('%', '%25', $data['email']));
$phoneHref = preg_replace('/[^0-9+]/', '', $data['phone']);
?>
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nowe zapytanie — KGI360Tech</title>
</head>
<body style="margin:0; padding:0; background-color:#f1f5f9; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9; padding:32px 16px;">
    <tr>
      <td align="center">
        <!-- GŁÓWNA KARTA -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px; background-color:#ffffff; border-radius:16px; overflow:hidden; border:1px solid #e2e8f0; box-shadow:0 4px 20px rgba(15, 23, 42, 0.06);">
          
          <!-- CIEMNY NAGŁÓWEK KGI360TECH -->
          <tr>
            <td style="background-color:#0b0e14; padding:28px 32px; border-bottom:3px solid #2563eb;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="font-size:20px; font-weight:800; letter-spacing:-0.5px; color:#ffffff;">
                      KGI360Tech<span style="color:#3b82f6;">.</span>
                    </span>
                    <p style="margin:6px 0 0 0; font-size:12px; color:#94a3b8; text-transform:uppercase; letter-spacing:1.2px;">
                      Nowe zgłoszenie z formularza wyceny
                    </p>
                  </td>
                  <td align="right" valign="top">
                    <span style="display:inline-block; background-color:#1e293b; color:#60a5fa; font-size:11px; font-weight:600; padding:6px 12px; border-radius:999px; border:1px solid #334155;">
                      LEAD WWW
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- WYBRANY PAKIET (WYRÓŻNIONA SEKCJA) -->
          <tr>
            <td style="padding:28px 32px 12px 32px;">
              <div style="background-color:#eff6ff; border:1px solid #bfdbfe; border-radius:12px; padding:16px 20px;">
                <p style="margin:0 0 4px 0; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.8px; color:#2563eb;">
                  Wybrany pakiet / temat
                </p>
                <p style="margin:0; font-size:18px; font-weight:700; color:#1e3a8a;">
                  <?= $e($data['packageType']) ?>
                </p>
              </div>
            </td>
          </tr>

          <!-- DANE KONTAKTOWE KLIENTA -->
          <tr>
            <td style="padding:12px 32px;">
              <p style="margin:0 0 12px 0; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.8px; color:#64748b;">
                Dane kontaktowe klienta
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2e8f0; border-radius:12px; border-collapse:separate; overflow:hidden;">
                <tr>
                  <td style="padding:12px 16px; background-color:#f8fafc; border-bottom:1px solid #e2e8f0; width:35%; font-size:13px; font-weight:600; color:#475569;">
                    Imię / Firma
                  </td>
                  <td style="padding:12px 16px; background-color:#ffffff; border-bottom:1px solid #e2e8f0; font-size:14px; font-weight:600; color:#0f172a;">
                    <?= $e($data['name']) ?>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px; background-color:#f8fafc; border-bottom:1px solid #e2e8f0; font-size:13px; font-weight:600; color:#475569;">
                    Adres e-mail
                  </td>
                  <td style="padding:12px 16px; background-color:#ffffff; border-bottom:1px solid #e2e8f0; font-size:14px;">
                    <a href="mailto:<?= $mailtoEmail ?>" style="color:#2563eb; text-decoration:none; font-weight:600;">
                      <?= $e($data['email']) ?>
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px; background-color:#f8fafc; font-size:13px; font-weight:600; color:#475569;">
                    Telefon
                  </td>
                  <td style="padding:12px 16px; background-color:#ffffff; font-size:14px;">
                    <a href="tel:<?= $phoneHref ?>" style="color:#0f172a; text-decoration:none; font-weight:600;">
                      <?= $e($data['phone']) ?>
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- OPIS PROJEKTU -->
          <tr>
            <td style="padding:12px 32px 24px 32px;">
              <p style="margin:0 0 10px 0; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.8px; color:#64748b;">
                Wiadomość / Opis projektu
              </p>
              <div style="background-color:#f8fafc; border-left:4px solid #2563eb; border-radius:0 12px 12px 0; padding:16px 20px; font-size:14px; line-height:1.65; color:#1e293b;">
                <?= $e($data['message']) ?>
              </div>
            </td>
          </tr>

          <!-- PRZYCISK SZYBKIEJ ODPOWIEDZI -->
          <tr>
            <td align="center" style="padding:4px 32px 32px 32px;">
              <a href="mailto:<?= $mailtoEmail ?>?subject=Wycena%20strony%20WWW%20—%20KGI360Tech"
                 style="display:inline-block; background-color:#2563eb; color:#ffffff; font-size:14px; font-weight:600; text-decoration:none; padding:14px 28px; border-radius:10px;">
                Odpowiedz klientowi (<?= $e($data['name']) ?>) →
              </a>
            </td>
          </tr>

          <!-- STOPKA -->
          <tr>
            <td style="background-color:#f8fafc; padding:16px 32px; border-top:1px solid #e2e8f0; text-align:center;">
              <p style="margin:0; font-size:11px; color:#94a3b8;">
                Wysłano z formularza kontaktowego KGI360Tech • <?= $receivedAt ?>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
