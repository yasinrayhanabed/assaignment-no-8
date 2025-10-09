import { Link, useLocation } from 'react-router'
import { FaGithub } from 'react-icons/fa'

const Navbar = () => {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className='flex items-center'>
            <Link to="/" className="flex items-center">
              <img src="/B12-A08-Hero-Apps/assets/logo.png" alt="Hero Apps" className="h-10 w-auto" />
              <span className="ml-2 text-violet-600 font-bold text-lg">HERO.IO</span>
            </Link>
            
          </div>
          
          <div className="flex items-center space-x-6">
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
      </div>
    </nav>
  )
}

export default Navbar