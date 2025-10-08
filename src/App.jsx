import { Routes, Route } from 'react-router'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Apps from './pages/Apps'
import AppDetails from './pages/AppDetails'
import Installation from './pages/Installation'
import ErrorPage from './pages/ErrorPage'
import Loading from './components/Loading'
import './App.css'
import HeroSection from './components/hero'

function App() {
  const [loading, setLoading] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSection />
      {loading && <Loading />}
      <main className="flex-1">
        <Routes>
          <Route 
          path="/" 
          element={<Home setLoading={setLoading} />} 
          />
          <Route 
          path="/apps" 
          element={<Apps setLoading={setLoading} />} 
          />
          <Route 
          path="/app/:id" 
          element={<AppDetails setLoading={setLoading} />} 
          />
          <Route 
          path="/installation" 
          element={<Installation setLoading={setLoading} />}
           />
          <Route 
          path="*" 
          element={<ErrorPage />} 
          />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App