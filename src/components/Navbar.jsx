import { Link, useLocation } from 'react-router'
import { FaGithub } from 'react-icons/fa'

const Navbar = () => {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <div className="navbar bg-white shadow-lg px-4 lg:px-8">
      <div className="navbar-start">
        <div className="dropdown">
          
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
            <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
            <li><Link to="/apps" className={isActive('/apps') ? 'active' : ''}>Apps</Link></li>
            <li><Link to="/installation" className={isActive('/installation') ? 'active' : ''}>Installation</Link></li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl font-bold text-violet-500">
          <img src="/B12-A08-Hero-Apps/assets/logo.png" alt="Hero Apps" className="h-8 w-8" />
          HERO.IO
        </Link>
      </div>
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 space-x-2">
          <li>
            <Link 
              to="/" 
              className={`${isActive('/') ? 'text-violet-500 underline' : 'text-gray-900 hover:text-gray-950'} rounded-lg`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/apps" 
              className={`${isActive('/apps') ? 'text-violet-500 underline' : 'text-gray-900 hover:text-gray-950'} rounded-lg`}
            >
              Apps
            </Link>
          </li>
          <li>
            <Link 
              to="/installation" 
              className={`${isActive('/installation') ? 'text-violet-500 underline' : 'text-gray-900 hover:text-gray-950'} rounded-lg`}
            >
              Installation
            </Link>
          </li>
        </ul>
      </div>
      
      <div className="navbar-end">
        <a 
          href="https://github.com/yasinrayhanabed/assaignment-no-8" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn btn-primary flex items-center gap-2"
        >
          <FaGithub className="text-lg" />
          Contribution
        </a>
      </div>
    </div>
    
  )
}

export default Navbar