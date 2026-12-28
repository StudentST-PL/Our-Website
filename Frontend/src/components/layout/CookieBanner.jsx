import { COOKIE_BANNER_COPY, COOKIE_CATEGORIES } from '../../data/cookieConsent';
import Button from '../ui/Button';

export default function CookieBanner({
  isBannerVisible,
  isSettingsOpen,
  preferences,
  onAcceptAll,
  onRejectOptional,
  onSavePreferences,
  onToggleCategory,
  onOpenSettings,
  onCloseSettings,
}) {
  if (!isBannerVisible && !isSettingsOpen) {
    return null;
  }

  return (
    <>
      {isBannerVisible && (
        <div
          role="region"
          aria-label={COOKIE_BANNER_COPY.bannerAriaLabel}
          className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-6"
        >
          <div className="mx-auto flex max-h-[calc(100dvh-1.5rem)] max-w-6xl flex-col gap-4 sm:gap-5 overflow-y-auto rounded-2xl border border-gray-800/80 bg-[#11151f]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-md sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-base font-semibold text-white">
                {COOKIE_BANNER_COPY.bannerTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-400">
                {COOKIE_BANNER_COPY.bannerDescription}
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2 sm:gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0 lg:flex-nowrap">
              <button
                type="button"
                onClick={onOpenSettings}
                className="w-full cursor-pointer whitespace-nowrap rounded-lg px-4 py-3.5 text-sm font-medium text-gray-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11151f] sm:w-auto"
              >
                {COOKIE_BANNER_COPY.customizeButton}
              </button>

              <button
                type="button"
                onClick={onRejectOptional}
                className="w-full cursor-pointer whitespace-nowrap rounded-lg border border-gray-700 bg-[#171c28] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gray-500 hover:bg-[#1e2535] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11151f] sm:w-auto"
              >
                {COOKIE_BANNER_COPY.rejectOptionalButton}
              </button>

              <Button
                type="button"
                onClick={onAcceptAll}
                className="whitespace-nowrap text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#11151f]"
              >
                {COOKIE_BANNER_COPY.acceptAllButton}
              </Button>
            </div>
          </div>
        </div>
      )}

      {isSettingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onCloseSettings();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
            className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-y-auto rounded-t-2xl border border-gray-800/80 bg-[#12161f] p-5 shadow-2xl shadow-black/60 sm:rounded-2xl sm:p-6"
          >
            <div className="flex shrink-0 items-start justify-between gap-4">
              <div>
                <h2
                  id="cookie-settings-title"
                  className="text-lg font-semibold text-white"
                >
                  {COOKIE_BANNER_COPY.settingsTitle}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-gray-400">
                  {COOKIE_BANNER_COPY.settingsDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={onCloseSettings}
                aria-label={COOKIE_BANNER_COPY.closeSettingsAriaLabel}
                className="flex h-11 w-11 shrink-0 items-center justify-center cursor-pointer rounded-lg text-gray-400 transition-colors hover:bg-gray-800/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="mt-5 flex shrink-0 flex-col gap-3">
              {COOKIE_CATEGORIES.map((category) => {
                const isChecked = category.required
                  ? true
                  : Boolean(preferences[category.id]);

                return (
                  <div
                    key={category.id}
                    className="rounded-xl border border-gray-800/80 bg-[#0b0e14]/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-white">
                          {category.title}
                        </span>
                        {category.required && (
                          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-400">
                            {COOKIE_BANNER_COPY.alwaysActiveLabel}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={isChecked}
                        aria-label={category.title}
                        disabled={category.required}
                        onClick={() => onToggleCategory(category.id)}
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                          isChecked
                            ? 'border-blue-500 bg-blue-500'
                            : 'border-gray-700 bg-gray-800'
                        } ${
                          category.required
                            ? 'cursor-not-allowed opacity-70'
                            : 'cursor-pointer'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                            isChecked ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-gray-400 sm:text-sm">
                      {category.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex shrink-0 flex-col gap-2.5 border-t border-gray-800/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={onRejectOptional}
                className="w-full cursor-pointer whitespace-nowrap rounded-lg border border-gray-700 bg-[#171c28] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gray-500 hover:bg-[#1e2535] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#12161f] sm:w-auto"
              >
                {COOKIE_BANNER_COPY.rejectOptionalButton}
              </button>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onAcceptAll}
                  className="w-full cursor-pointer whitespace-nowrap rounded-lg border border-gray-700 bg-[#171c28] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gray-500 hover:bg-[#1e2535] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#12161f] sm:w-auto"
                >
                  {COOKIE_BANNER_COPY.acceptAllButton}
                </button>

                <Button
                  type="button"
                  onClick={onSavePreferences}
                  className="whitespace-nowrap text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#12161f]"
                >
                  {COOKIE_BANNER_COPY.savePreferencesButton}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}