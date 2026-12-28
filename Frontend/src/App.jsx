import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CookieBanner from './components/layout/CookieBanner'
import HomePage from './pages/HomePage'
import { useCookieConsent } from './hooks/useCookieConsent'

function App() {
  const {
    preferences,
    isBannerVisible,
    isSettingsOpen,
    acceptAll,
    rejectOptional,
    savePreferences,
    toggleCategory,
    openSettings,
    closeSettings,
  } = useCookieConsent()

  return (
    <div>
      <Navbar />
      <HomePage />
      <Footer onOpenCookieSettings={openSettings} />
      <CookieBanner
        isBannerVisible={isBannerVisible}
        isSettingsOpen={isSettingsOpen}
        preferences={preferences}
        onAcceptAll={acceptAll}
        onRejectOptional={rejectOptional}
        onSavePreferences={savePreferences}
        onToggleCategory={toggleCategory}
        onOpenSettings={openSettings}
        onCloseSettings={closeSettings}
      />
    </div>
  )
}

export default App