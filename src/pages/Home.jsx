import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import HeroSection from '../components/hero'
import appsData from '../data/apps.json'
import { useAppContext } from '../context/AppContext'

const Home = ({ setLoading }) => {
  const [trendingApps, setTrendingApps] = useState([])
  const { installApp, isAppInstalled } = useAppContext()

  const formatDownloads = (downloads) => {
    if (!downloads) return 'N/A'
    if (downloads >= 1000000000) return (downloads / 1000000000).toFixed(1) + 'B'
    if (downloads >= 1000000) return (downloads / 1000000).toFixed(1) + 'M'
    return downloads.toLocaleString()
  }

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
                <div key={app.id} className="bg-white p-4 rounded-lg shadow-xl">
                  <Link to={`/app/${app.id}`} className="card bg-white cursor-pointer">
                    <img src={app.image} alt={app.title} className="w-full h-48 object-cover rounded-lg" />
                    <div className="card-body">
                      <h2 className="card-title text-lg text-gray-800">{app.title}: <span className="text-sm text-gray-600">Best Mobile App</span></h2>
                      <p className="text-sm text-gray-600 mb-2">{app.companyName}</p>
                      <div className="flex justify-between items-center text-sm text-amber-400 mb-4">
                        <div className='flex items-center bg-green-100 p-2 rounded-lg'>
                          <img src="/B12-A08-Hero-Apps/assets/icon-downloads.png" alt="" className="w-4 h-4 mr-1" />
                          <span className='text-green-400'>{formatDownloads(app.downloads)}</span>
                        </div>
                        <div className='flex items-center bg-amber-100 p-2 rounded-lg'>
                          <img src="/B12-A08-Hero-Apps/assets/icon-ratings.png" alt="" className="mr-1 w-4 h-4" />
                          <span>{app.ratingAvg}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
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