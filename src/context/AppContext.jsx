import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [installedApps, setInstalledApps] = useState([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [toast, setToast] = useState(null)

  // Load installed apps from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('installedApps')
    if (saved) {
      setInstalledApps(JSON.parse(saved))
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever installedApps changes (but not on initial load)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('installedApps', JSON.stringify(installedApps))
    }
  }, [installedApps, isLoaded])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const installApp = (app) => {
    if (!isAppInstalled(app.id)) {
      setInstalledApps(prev => [...prev, app])
      showToast(`${app.title} installed successfully!`)
    }
  }

  const uninstallApp = (appId) => {
    const app = installedApps.find(app => app.id === appId)
    setInstalledApps(prev => prev.filter(app => app.id !== appId))
    showToast(`${app?.title} uninstalled successfully!`, 'info')
  }

  const isAppInstalled = (appId) => {
    return installedApps.some(app => app.id === appId)
  }

  return (
    <AppContext.Provider value={{ 
      installedApps, 
      installApp, 
      uninstallApp, 
      isAppInstalled, 
      toast, 
      showToast 
    }}>
      {children}
    </AppContext.Provider>
  )
}