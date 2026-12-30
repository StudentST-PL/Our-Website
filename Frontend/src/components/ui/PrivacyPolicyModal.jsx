/**
- Modal wyświetlający pełną Politykę prywatności serwisu KGI360Tech.
- Opracowany w strukturze paragrafowej zgodnej z wymogami RODO dla serwisów usługowych B2B/B2C.
 */
import { useEffect } from 'react'
import { CONTACT_EMAIL } from '../../data/contactData'
import {
  COOKIE_BANNER_COPY,
  COOKIE_CATEGORIES,
  COOKIE_CONSENT_NAME,
  COOKIE_MAX_AGE_SECONDS,
} from '../../data/cookieConsent'

const COOKIE_MAX_AGE_DAYS = Math.round(
  COOKIE_MAX_AGE_SECONDS / (60 * 60 * 24)
)

export default function PrivacyPolicyModal({
  isOpen,
  onClose,
  onOpenCookieSettings,
}) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90dvh] sm:max-h-[85dvh] overflow-y-auto rounded-2xl bg-[#0f141d] border border-white/10 p-4 sm:p-8 text-gray-300 shadow-[0_0_40px_rgba(37,99,235,0.2)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Nagłówek dokumentu */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 mb-1">
              Dokumentacja prawna • Obowiązuje od: 2026 r.
            </p>
            <h2
              id="privacy-modal-title"
              className="text-xl sm:text-2xl font-bold text-white"
            >
              Polityka prywatności i plików cookies
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij dokument"
            className="shrink-0 w-11 h-11 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Treść paragrafowa */}
        <div className="space-y-6 text-sm leading-relaxed text-gray-300">
          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">
              § 1. Postanowienia ogólne
            </h3>
            <p>
              1. Niniejsza Polityka prywatności określa zasady przetwarzania i
              ochrony danych osobowych przekazywanych przez Użytkowników w
              związku z korzystaniem ze strony internetowej prowadzonej pod
              marką <strong className="text-white">KGI360Tech</strong> (dalej:
              „Serwis”).
            </p>
            <p>
              2. Administratorem danych osobowych zbieranych za pośrednictwem
              Serwisu jest <strong className="text-white">KGI360Tech</strong>{' '}
              (dalej: „Administrator”). Kontakt z Administratorem w sprawach
              ochrony danych osobowych możliwy jest drogą elektroniczną pod
              adresem e-mail:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-blue-400 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <p>
              3. Dane osobowe przetwarzane są zgodnie z Rozporządzeniem
              Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia
              2016 r. w sprawie ochrony osób fizycznych w związku z
              przetwarzaniem danych osobowych i w sprawie swobodnego przepływu
              takich danych (dalej: „RODO”) oraz ustawą o ochronie danych
              osobowych.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">
              § 2. Cele, zakres oraz podstawy prawne przetwarzania danych
            </h3>
            <p>
              Administrator przetwarza dane osobowe Użytkowników w
              następujących celach:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-300">
              <li>
                <strong className="text-white">
                  Obsługa zapytań i przygotowanie wyceny (formularz kontaktowy):
                </strong>{' '}
                przetwarzanie danych podanych dobrowolnie przez Użytkownika
                (imię i nazwisko lub nazwa firmy, adres e-mail, numer telefonu,
                wybrany wariant usługi oraz opis projektu) odbywa się w celu
                udzielenia odpowiedzi na zapytanie, przedstawienia oferty oraz
                podjęcia działań przed zawarciem umowy — na podstawie art. 6
                ust. 1 lit. b RODO oraz prawnie uzasadnionego interesu
                Administratora polegającego na komunikacji z potencjalnymi
                klientami (art. 6 ust. 1 lit. f RODO).
              </li>
              <li>
                <strong className="text-white">
                  Analityka ruchu i optymalizacja Serwisu (opcjonalnie):
                </strong>{' '}
                zbieranie zagregowanych danych statystycznych dotyczących liczby
                odwiedzin, czasu trwania sesji, źródeł ruchu, kliknięć oraz
                parametrów technicznych urządzenia i przeglądarki odbywa się
                wyłącznie po wyrażeniu uprzedniej zgody Użytkownika w
                ustawieniach plików cookies — na podstawie art. 6 ust. 1 lit. a
                RODO.
              </li>
              <li>
                <strong className="text-white">
                  Marketing i pomiar skuteczności kampanii (opcjonalnie):
                </strong>{' '}
                wykorzystanie opcjonalnych narzędzi marketingowych do pomiaru
                konwersji oraz dopasowania treści poza Serwisem odbywa się
                wyłącznie po wyrażeniu uprzedniej zgody Użytkownika w
                ustawieniach plików cookies — na podstawie art. 6 ust. 1 lit. a
                RODO.
              </li>
              <li>
                <strong className="text-white">
                  Zapewnienie bezpieczeństwa teleinformatycznego i ochrona przed
                  spamem:
                </strong>{' '}
                rejestrowanie danych technicznych (takich jak adres IP, nagłówki
                HTTP oraz znaczniki czasu żądań) odbywa się w celu
                przeciwdziałania nadużyciom, atakom automatycznym oraz
                zapewnienia ciągłości działania Serwisu — na podstawie prawnie
                uzasadnionego interesu Administratora (art. 6 ust. 1 lit. f
                RODO).
              </li>
              <li>
                <strong className="text-white">
                  Ustalenie, dochodzenie lub obrona przed roszczeniami:
                </strong>{' '}
                przetwarzanie danych w zakresie niezbędnym do zabezpieczenia
                interesów prawnych Administratora — na podstawie art. 6 ust. 1
                lit. f RODO.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">
              § 3. Okres przechowywania danych osobowych
            </h3>
            <p>
              1. Dane przekazane za pośrednictwem formularza kontaktowego
              przetwarzane są przez okres niezbędny do udzielenia odpowiedzi i
              prowadzenia korespondencji w sprawie wyceny, nie dłużej jednak niż
              przez 12 miesięcy od zakończenia kontaktu, chyba że dojdzie do
              nawiązania współpracy.
            </p>
            <p>
              2. W przypadku zawarcia umowy o realizację projektu dane
              przetwarzane są przez czas trwania współpracy, a po jej
              zakończeniu — przez okres wymagany przepisami prawa podatkowego i
              rachunkowego oraz do upływu terminu przedawnienia ewentualnych
              roszczeń.
            </p>
            <p>
              3. Dane przetwarzane na podstawie zgody Użytkownika przechowywane
              są do momentu jej wycofania.
            </p>
            <p>
              4. Zapisany wybór dotyczący zgód na pliki cookies (plik{' '}
              <code className="rounded bg-white/5 px-1.5 py-0.5 text-xs text-blue-400">
                {COOKIE_CONSENT_NAME}
              </code>
              ) przechowywany jest przez {COOKIE_MAX_AGE_DAYS} dni albo do
              momentu jego wcześniejszej zmiany lub usunięcia z przeglądarki.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">
              § 4. Odbiorcy danych oraz przekazywanie danych poza EOG
            </h3>
            <p>
              1. Administrator nie sprzedaje ani nie udostępnia danych osobowych
              Użytkowników podmiotom trzecim w celach komercyjnych.
            </p>
            <p>
              2. Odbiorcami danych mogą być wyłącznie podmioty świadczące na
              rzecz Administratora usługi niezbędne do prawidłowego
              funkcjonowania Serwisu, w szczególności dostawcy usług
              hostingowych i chmurowych, dostawcy poczty elektronicznej (Google
              LLC) oraz — wyłącznie w przypadku wyrażenia zgody w ustawieniach
              plików cookies — dostawcy opcjonalnych narzędzi analitycznych lub
              marketingowych.
            </p>
            <p>
              3. W związku z korzystaniem z narzędzi informatycznych
              dostarczanych przez podmioty globalne (np. Google LLC), dane mogą
              być przekazywane poza Europejski Obszar Gospodarczy (EOG) wyłącznie
              z zastosowaniem odpowiednich zabezpieczeń prawnych przewidzianych
              w RODO, w tym standardowych klauzul umownych zatwierdzonych przez
              Komisję Europejską lub w ramach programu Data Privacy Framework.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">
              § 5. Prawa osób, których dane dotyczą
            </h3>
            <p>Każdemu Użytkownikowi przysługuje prawo do:</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-300">
              <li>
                dostępu do treści swoich danych oraz otrzymania ich kopii (art.
                15 RODO),
              </li>
              <li>
                sprostowania (poprawiania) nieprawidłowych lub niekompletnych
                danych (art. 16 RODO),
              </li>
              <li>
                usunięcia danych osobowych w przypadkach przewidzianych prawem
                (art. 17 RODO),
              </li>
              <li>
                ograniczenia przetwarzania danych osobowych (art. 18 RODO),
              </li>
              <li>
                przenoszenia danych dostarczonych Administratorowi (art. 20
                RODO),
              </li>
              <li>
                wniesienia sprzeciwu wobec przetwarzania danych opartego na art.
                6 ust. 1 lit. f RODO (art. 21 RODO),
              </li>
              <li>
                cofnięcia zgody w dowolnym momencie bez wpływu na zgodność z
                prawem przetwarzania przed jej cofnięciem.
              </li>
            </ul>
            <p className="pt-1">
              W celu realizacji powyższych uprawnień należy przesłać stosowne
              żądanie na adres:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-blue-400 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              . Użytkownik ma ponadto prawo wniesienia skargi do organu
              nadzorczego — Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki
              2, 00-193 Warszawa).
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base font-semibold text-white">
              § 6. Pliki cookies, zarządzanie zgodą i logi serwera
            </h3>
            <p>
              1. Serwis wykorzystuje pliki cookies (niewielkie pliki tekstowe
              zapisywane na urządzeniu końcowym Użytkownika). Pliki niezbędne
              działają zawsze, natomiast opcjonalne pliki analityczne i
              marketingowe są domyślnie wyłączone i uruchamiane dopiero po
              wyrażeniu dobrowolnej zgody przez Użytkownika.
            </p>

            <div className="space-y-2">
              <p>2. Stosowane kategorie plików cookies w Serwisie:</p>
              <ul className="space-y-2">
                {COOKIE_CATEGORIES.map((category) => (
                  <li
                    key={category.id}
                    className="rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-white">{category.title}</strong>
                      <span className="text-xs text-blue-400">
                        {category.required
                          ? '(zawsze aktywne)'
                          : '(opcjonalne — wymagają zgody)'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-gray-400">
                      {category.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-x-auto rounded-lg border border-white/10">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                <thead className="bg-white/5 text-gray-200">
                  <tr>
                    <th className="border-b border-white/10 px-3 py-2.5 font-semibold">
                      Nazwa / kategoria
                    </th>
                    <th className="border-b border-white/10 px-3 py-2.5 font-semibold">
                      Cel działania
                    </th>
                    <th className="border-b border-white/10 px-3 py-2.5 font-semibold">
                      Typ
                    </th>
                    <th className="border-b border-white/10 px-3 py-2.5 font-semibold">
                      Okres przechowywania
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-gray-400">
                  <tr>
                    <td className="px-3 py-2.5 align-top font-mono text-blue-400">
                      {COOKIE_CONSENT_NAME}
                    </td>
                    <td className="px-3 py-2.5 align-top">
                      Zapamiętanie wyboru Użytkownika z banera zgód, wersji
                      konfiguracji oraz daty decyzji (SameSite=Lax, atrybut
                      Secure na połączeniu HTTPS).
                    </td>
                    <td className="px-3 py-2.5 align-top">Niezbędne</td>
                    <td className="px-3 py-2.5 align-top whitespace-nowrap">
                      {COOKIE_MAX_AGE_DAYS} dni
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 align-top text-white">
                      Narzędzia analityczne
                    </td>
                    <td className="px-3 py-2.5 align-top">
                      Pomiar statystyk odwiedzin po aktywacji narzędzia (np.
                      Google Analytics 4). Uruchamiane wyłącznie po wyrażeniu
                      zgody.
                    </td>
                    <td className="px-3 py-2.5 align-top">Opcjonalne</td>
                    <td className="px-3 py-2.5 align-top">
                      Zgodnie z ustawieniami narzędzia lub do cofnięcia zgody
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 align-top text-white">
                      Narzędzia marketingowe
                    </td>
                    <td className="px-3 py-2.5 align-top">
                      Pomiar skuteczności reklam po aktywacji narzędzia (np. Meta
                      Pixel). Uruchamiane wyłącznie po wyrażeniu zgody.
                    </td>
                    <td className="px-3 py-2.5 align-top">Opcjonalne</td>
                    <td className="px-3 py-2.5 align-top">
                      Zgodnie z ustawieniami narzędzia lub do cofnięcia zgody
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p>
              3. Użytkownik może w każdej chwili zmienić lub wycofać swoją
              decyzję dotyczącą opcjonalnych plików cookies, korzystając z linku
              „{COOKIE_BANNER_COPY.footerTriggerLabel}” w stopce Serwisu.
              Wycofanie zgody powoduje usunięcie znanych plików cookies
              związanych z daną kategorią, zapisanych wcześniej w przeglądarce.
              Użytkownik może również zarządzać plikami cookies lub usuwać je w
              ustawieniach swojej przeglądarki internetowej.
            </p>

            {onOpenCookieSettings && (
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="text-blue-400 hover:underline underline-offset-4 transition-colors cursor-pointer font-medium"
              >
                Otwórz {COOKIE_BANNER_COPY.footerTriggerLabel.toLowerCase()}
              </button>
            )}

            <p>
              4. Korzystanie z Serwisu wiąże się z przesyłaniem zapytań do
              serwera, które są automatycznie zapisywane w logach serwera
              (obejmujących m.in. adres IP, datę i czas zapytania, informacje o
              przeglądarce i systemie operacyjnym). Dane te nie są kojarzone z
              konkretnymi osobami przeglądającymi Serwis i służą wyłącznie celom
              administracyjnym oraz zabezpieczającym.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">
              § 7. Postanowienia końcowe
            </h3>
            <p>
              1. Podanie danych osobowych w formularzu kontaktowym jest
              dobrowolne, jednak niezbędne do przesłania zapytania i uzyskania
              odpowiedzi ze strony Administratora.
            </p>
            <p>
              2. Administrator zastrzega sobie prawo do wprowadzania zmian w
              niniejszej Polityce prywatności w przypadku rozwoju
              funkcjonalności Serwisu (np. wdrożenia nowych narzędzi
              analitycznych) lub zmiany obowiązujących przepisów prawa. Aktualna
              wersja dokumentu jest zawsze dostępna w Serwisie.
            </p>
          </section>
        </div>

        {/* Stopka modala */}
        <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <span className="text-xs text-gray-400">
            KGI360Tech • Ochrona Danych Osobowych
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl shrink-0 bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
          >
            Zamknij dokument
          </button>
        </div>
      </div>
    </div>
  )
}