import { useState } from 'react'
import { Routes, Route } from 'react-router'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loading from './components/Loading'
import Toast from './components/Toast'
import Home from './pages/Home'
import Apps from './pages/Apps'
import AppDetails from './pages/AppDetails'
import Installation from './pages/Installation'
import ErrorPage from './pages/ErrorPage'

function App() {
  const [loading, setLoading] = useState(false)

  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col relative">
        {loading && (
          <div className="fixed inset-0 bg-white z-50">
            <Loading />
          </div>
        )}
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home setLoading={setLoading} />} />
            <Route path="/apps" element={<Apps setLoading={setLoading} />} />
            <Route path="/app/:id" element={<AppDetails setLoading={setLoading} />} />
            <Route path="/installation" element={<Installation setLoading={setLoading} />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </main>
        <Footer />
        <Toast />
      </div>
    </AppProvider>
  )
}

export default App