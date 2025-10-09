import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import HeroSection from '../components/hero'
import appsData from '../data/apps.json'
import { useAppContext } from '../context/AppContext'

const Home = ({ setLoading }) => {
  const [trendingApps, setTrendingApps] = useState([])
  const { installApp, isAppInstalled } = useAppContext()

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => {
      setTrendingApps(appsData.slice(0, 6))
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [setLoading])

  return (
    <div>
      <HeroSection />
      
      <div className="hero min-h-screen bg-white">
        <div className="hero-content text-center">
          <div className="max-w-4xl">
            <h1 className="text-5xl font-bold text-black mb-4">Trending Apps</h1>
            <p className="py-6 text-gray-800 mb-8">
              Explore All Trending Apps on the Market developed by us
            </p>
            
            {/* Trending Apps Cards Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {trendingApps.map(app => (
                <div key={app.id} className="card bg-white shadow-xl">
                  <figure className="px-4 pt-4">
                    <img src={app.image} alt={app.title} className="rounded-xl w-16 h-16" />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title text-lg">{app.title}</h2>
                    <p className="text-sm text-gray-600">{app.companyName}</p>
                    <div className="flex items-center gap-2">
                      <div className="rating rating-sm">
                        <span className="text-yellow-500">★</span>
                        <span className="ml-1">{app.ratingAvg}</span>
                      </div>
                      <span className="text-xs text-gray-500">({app.reviews.toLocaleString()})</span>
                    </div>
                    <div className="card-actions justify-between">
                      <Link to={`/app/${app.id}`} className="btn btn-outline btn-sm">
                        View Details
                      </Link>
                      <button 
                        onClick={() => installApp(app)}
                        disabled={isAppInstalled(app.id)}
                        className={`btn btn-sm ${
                          isAppInstalled(app.id) 
                            ? 'btn-disabled' 
                            : 'btn-primary'
                        }`}
                      >
                        {isAppInstalled(app.id) ? 'Installed' : 'Install'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <Link to="/apps" className="btn btn-primary bg-violet-600">
              Show All
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home