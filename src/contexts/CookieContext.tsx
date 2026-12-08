import React, { createContext, useContext, useState } from 'react'
import { getCookie, setCookie } from '../utils/cookies'

export interface CookiePreferences {
  essential: true
  mapsAndExternal: boolean
  updatedAt: string
}

const CONSENT_COOKIE = 'kk_cookie_consent'

function readSavedConsent(): CookiePreferences | null {
  const raw = getCookie(CONSENT_COOKIE)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>
    if (typeof parsed.mapsAndExternal === 'boolean') {
      return {
        essential: true,
        mapsAndExternal: parsed.mapsAndExternal,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      }
    }
  } catch {
    // Ignore malformed cookie
  }
  return null
}

interface CookieContextType {
  consent: CookiePreferences | null
  mapsAllowed: boolean
  showBanner: boolean
  showSettingsModal: boolean
  acceptAll: () => void
  acceptEssentialOnly: () => void
  savePreferences: (mapsAndExternal: boolean) => void
  openSettings: () => void
  closeSettings: () => void
}

const CookieContext = createContext<CookieContextType>({
  consent: null,
  mapsAllowed: false,
  showBanner: true,
  showSettingsModal: false,
  acceptAll: () => {},
  acceptEssentialOnly: () => {},
  savePreferences: () => {},
  openSettings: () => {},
  closeSettings: () => {},
})

export const CookieProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [consent, setConsent] = useState<CookiePreferences | null>(readSavedConsent)
  const [showSettingsModal, setShowSettingsModal] = useState(false)

  const persistConsent = (mapsAndExternal: boolean) => {
    const next: CookiePreferences = {
      essential: true,
      mapsAndExternal,
      updatedAt: new Date().toISOString(),
    }
    setCookie(CONSENT_COOKIE, JSON.stringify(next), 365)
    setConsent(next)
    setShowSettingsModal(false)
  }

  return (
    <CookieContext.Provider
      value={{
        consent,
        mapsAllowed: consent?.mapsAndExternal === true,
        showBanner: consent === null && !showSettingsModal,
        showSettingsModal,
        acceptAll: () => persistConsent(true),
        acceptEssentialOnly: () => persistConsent(false),
        savePreferences: persistConsent,
        openSettings: () => setShowSettingsModal(true),
        closeSettings: () => setShowSettingsModal(false),
      }}
    >
      {children}
    </CookieContext.Provider>
  )
}

export const useCookieConsent = () => useContext(CookieContext)
