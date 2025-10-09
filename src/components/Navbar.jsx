import { Link, useLocation } from 'react-router'
import { FaGithub, FaBars, FaTimes } from 'react-icons/fa'
import { useState } from 'react'

const Navbar = () => {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side - Mobile Menu Button + Logo */}
          <div className="flex items-center">
            <button 
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none mr-2"
            >
              {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
            
            <Link to="/" className="flex items-center">
              <img src="/B12-A08-Hero-Apps/assets/logo.png" alt="Hero Apps" className="h-10 w-auto" />
              <span className="ml-2 text-violet-600 font-bold text-lg">HERO.IO</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/apps" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/apps') 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Apps
            </Link>
            <Link 
              to="/installation" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/installation') 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Installation
            </Link>
          </div>
          
          {/* GitHub Button - Right side on both mobile and desktop */}
          <a 
            href="https://github.com/yasinrayhanabed/assaignment-no-8" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-gradient-to-br from-violet-700 to-violet-400 text-white px-4 py-2 rounded-lg hover:from-violet-800 hover:to-violet-500 transition-all duration-300"
          >
            <FaGithub />
            <span>Contribution</span>
          </a>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/') 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/apps" 
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/apps') 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Apps
              </Link>
              <Link 
                to="/installation" 
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/installation') 
                    ? 'text-blue-600 bg-blue-50' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Installation
              </Link>

            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar