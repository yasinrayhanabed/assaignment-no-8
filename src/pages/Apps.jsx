import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import appsData from '../data/apps.json'
import { useAppContext } from '../context/AppContext'

const Apps = ({ setLoading }) => {
  const [apps, setApps] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const { installApp, isAppInstalled } = useAppContext()

  const filteredApps = apps
    .filter(app => 
      app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.companyName.toLowerCase().includes(searchQuery.toLowerCase())
    )

  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      setApps(appsData)
      setLoading(false)
    }, 800)
  }, [setLoading])

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-4 text-gray-900">Our All Applications</h1>
      <p className='text-center mb-4 text-gray-700'>Explore All Apps on the Market developed by us. We code for Millions</p>
      
      <div className="flex justify-between items-center mb-8">
        <p className="text-lg font-semibold text-gray-700">({filteredApps.length}) Apps Found</p>
        <input 
          type="text" 
          placeholder="Search apps..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input input-bordered bg-white border-gray-600 placeholder-gray-600"
        />
      </div>
      {filteredApps.length === 0 ? (
        <div className="text-center py-12">
          <img src="/B12-A08-Hero-Apps/assets/App-Error.png" alt="app not found" className="mx-auto mb-4" />
          <p className="text-xl text-gray-500">Apps not found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredApps.map(app => (
          <div key={app.id} className="card bg-white shadow-xl">
            <figure className="px-4 pt-4">
              <img src={app.image} alt={app.title} className="rounded-xl w-16 h-16" />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-lg">{app.title}</h2>
              <p className="text-sm text-gray-600">{app.companyName}</p>
              <div className="flex items-center gap-2">
                <div className="rating rating-sm">
                  <span className="bg-amber-300"><img src="/B12-A08-Hero-Apps/assets/icon-ratings.png" alt="" /></span>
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
      )}
      </div>
    </div>
  )
}

export default Apps