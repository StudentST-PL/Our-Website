/**
 * Modal wyświetlający pełną Politykę prywatności serwisu KGI360Tech.
 * Opracowany w strukturze paragrafowej zgodnej z wymogami RODO dla serwisów usługowych B2B/B2C.
 */
import { useEffect } from 'react'
import { CONTACT_EMAIL } from '../../data/contactData'

export default function PrivacyPolicyModal({ isOpen, onClose }) {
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
            <h2 id="privacy-modal-title" className="text-xl sm:text-2xl font-bold text-white">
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
            <h3 className="text-base font-semibold text-white">§ 1. Postanowienia ogólne</h3>
            <p>
              1. Niniejsza Polityka prywatności określa zasady przetwarzania i ochrony danych osobowych
              przekazywanych przez Użytkowników w związku z korzystaniem ze strony internetowej prowadzonej
              pod marką <strong className="text-white">KGI360Tech</strong> (dalej: „Serwis”).
            </p>
            <p>
              2. Administratorem danych osobowych zbieranych za pośrednictwem Serwisu jest{' '}
              <strong className="text-white">KGI360Tech</strong> (dalej: „Administrator”). Kontakt
              z Administratorem w sprawach ochrony danych osobowych możliwy jest drogą elektroniczną
              pod adresem e-mail:{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-400 hover:underline">
                {CONTACT_EMAIL}
              </a>.
            </p>
            <p>
              3. Dane osobowe przetwarzane są zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE)
              2016/679 z dnia 27 kwietnia 2016 r. w sprawie ochrony osób fizycznych w związku z przetwarzaniem
              danych osobowych i w sprawie swobodnego przepływu takich danych (dalej: „RODO”) oraz ustawą
              o ochronie danych osobowych.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">§ 2. Cele, zakres oraz podstawy prawne przetwarzania danych</h3>
            <p>Administrator przetwarza dane osobowe Użytkowników w następujących celach:</p>
            <ul className="list-disc pl-5 space-y-2 text-gray-300">
              <li>
                <strong className="text-white">Obsługa zapytań i przygotowanie wyceny (formularz kontaktowy):</strong>{' '}
                przetwarzanie danych podanych dobrowolnie przez Użytkownika (imię i nazwisko lub nazwa firmy,
                adres e-mail, numer telefonu, wybrany wariant usługi oraz opis projektu) odbywa się w celu
                udzielenia odpowiedzi na zapytanie, przedstawienia oferty oraz podjęcia działań przed zawarciem
                umowy — na podstawie art. 6 ust. 1 lit. b RODO oraz prawnie uzasadnionego interesu Administratora
                polegającego na komunikacji z potencjalnymi klientami (art. 6 ust. 1 lit. f RODO).
              </li>
              <li>
                <strong className="text-white">Analityka ruchu i optymalizacja Serwisu:</strong>{' '}
                zbieranie zagregowanych danych statystycznych dotyczących liczby odwiedzin, czasu trwania sesji,
                źródeł ruchu, kliknięć oraz parametrów technicznych urządzenia i przeglądarki odbywa się w celu
                doskonalenia funkcjonalności i wydajności Serwisu — na podstawie prawnie uzasadnionego interesu
                Administratora (art. 6 ust. 1 lit. f RODO) lub zgody Użytkownika wyrażonej za pośrednictwem
                ustawień plików cookies (art. 6 ust. 1 lit. a RODO).
              </li>
              <li>
                <strong className="text-white">Zapewnienie bezpieczeństwa teleinformatycznego i ochrona przed spamem:</strong>{' '}
                rejestrowanie danych technicznych (takich jak adres IP, nagłówki HTTP oraz znaczniki czasu żądań)
                odbywa się w celu przeciwdziałania nadużyciom, atakom automatycznym oraz zapewnienia ciągłości
                działania Serwisu — na podstawie prawnie uzasadnionego interesu Administratora (art. 6 ust. 1 lit. f RODO).
              </li>
              <li>
                <strong className="text-white">Ustalenie, dochodzenie lub obrona przed roszczeniami:</strong>{' '}
                przetwarzanie danych w zakresie niezbędnym do zabezpieczenia interesów prawnych Administratora
                — na podstawie art. 6 ust. 1 lit. f RODO.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">§ 3. Okres przechowywania danych osobowych</h3>
            <p>
              1. Dane przekazane za pośrednictwem formularza kontaktowego przetwarzane są przez okres niezbędny
              do udzielenia odpowiedzi i prowadzenia korespondencji w sprawie wyceny, nie dłużej jednak niż
              przez 12 miesięcy od zakończenia kontaktu, chyba że dojdzie do nawiązania współpracy.
            </p>
            <p>
              2. W przypadku zawarcia umowy o realizację projektu dane przetwarzane są przez czas trwania
              współpracy, a po jej zakończeniu — przez okres wymagany przepisami prawa podatkowego i rachunkowego
              oraz do upływu terminu przedawnienia ewentualnych roszczeń.
            </p>
            <p>
              3. Dane przetwarzane na podstawie zgody Użytkownika przechowywane są do momentu jej wycofania.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">§ 4. Odbiorcy danych oraz przekazywanie danych poza EOG</h3>
            <p>
              1. Administrator nie sprzedaje ani nie udostępnia danych osobowych Użytkowników podmiotom trzecim
              w celach komercyjnych.
            </p>
            <p>
              2. Odbiorcami danych mogą być wyłącznie podmioty świadczące na rzecz Administratora usługi
              niezbędne do prawidłowego funkcjonowania Serwisu, w szczególności dostawcy usług hostingowych
              i chmurowych, dostawcy poczty elektronicznej (Google LLC) oraz dostawcy narzędzi analitycznych
              służących do pomiaru statystyk odwiedzin.
            </p>
            <p>
              3. W związku z korzystaniem z narzędzi informatycznych dostarczanych przez podmioty globalne
              (np. Google LLC), dane mogą być przekazywane poza Europejski Obszar Gospodarczy (EOG) wyłącznie
              z zastosowaniem odpowiednich zabezpieczeń prawnych przewidzianych w RODO, w tym standardowych
              klauzul umownych zatwierdzonych przez Komisję Europejską lub w ramach programu Data Privacy Framework.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">§ 5. Prawa osób, których dane dotyczą</h3>
            <p>Każdemu Użytkownikowi przysługuje prawo do:</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-300">
              <li>dostępu do treści swoich danych oraz otrzymania ich kopii (art. 15 RODO),</li>
              <li>sprostowania (poprawiania) nieprawidłowych lub niekompletnych danych (art. 16 RODO),</li>
              <li>usunięcia danych osobowych w przypadkach przewidzianych prawem (art. 17 RODO),</li>
              <li>ograniczenia przetwarzania danych osobowych (art. 18 RODO),</li>
              <li>przenoszenia danych dostarczonych Administratorowi (art. 20 RODO),</li>
              <li>wniesienia sprzeciwu wobec przetwarzania danych opartego na art. 6 ust. 1 lit. f RODO (art. 21 RODO),</li>
              <li>cofnięcia zgody w dowolnym momencie bez wpływu na zgodność z prawem przetwarzania przed jej cofnięciem.</li>
            </ul>
            <p className="pt-1">
              W celu realizacji powyższych uprawnień należy przesłać stosowne żądanie na adres:{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-400 hover:underline">
                {CONTACT_EMAIL}
              </a>. Użytkownik ma ponadto prawo wniesienia skargi do organu nadzorczego — Prezesa Urzędu
              Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">§ 6. Pliki cookies i logi serwera</h3>
            <p>
              1. Serwis wykorzystuje pliki cookies (niewielkie pliki tekstowe zapisywane na urządzeniu końcowym
              Użytkownika) w celu zapewnienia prawidłowego działania strony, utrzymania bezpieczeństwa oraz
              prowadzenia statystyk odwiedzin.
            </p>
            <p>
              2. Użytkownik może w każdej chwili samodzielnie zarządzać plikami cookies, w tym zablokować ich
              zapisywanie lub usunąć dotychczasowe pliki, zmieniając ustawienia swojej przeglądarki internetowej.
              Ograniczenie stosowania plików cookies może wpłynąć na niektóre funkcjonalności Serwisu.
            </p>
            <p>
              3. Korzystanie z Serwisu wiąże się z przesyłaniem zapytań do serwera, które są automatycznie
              zapisywane w logach serwera (obejmujących m.in. adres IP, datę i czas zapytania, informacje
              o przeglądarce i systemie operacyjnym). Dane te nie są kojarzone z konkretnymi osobami
              przeglądającymi Serwis i służą wyłącznie celom administracyjnym oraz zabezpieczającym.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-white">§ 7. Postanowienia końcowe</h3>
            <p>
              1. Podanie danych osobowych w formularzu kontaktowym jest dobrowolne, jednak niezbędne do
              przesłania zapytania i uzyskania odpowiedzi ze strony Administratora.
            </p>
            <p>
              2. Administrator zastrzega sobie prawo do wprowadzania zmian w niniejszej Polityce prywatności
              w przypadku rozwoju funkcjonalności Serwisu (np. wdrożenia nowych narzędzi analitycznych) lub
              zmiany obowiązujących przepisów prawa. Aktualna wersja dokumentu jest zawsze dostępna w Serwisie.
            </p>
          </section>
        </div>

        {/* Stopka modala */}
        <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <span className="text-xs text-gray-400">KGI360Tech • Ochrona Danych Osobowych</span>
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