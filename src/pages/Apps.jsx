import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { FaSearch } from 'react-icons/fa'
import appsData from '../data/apps.json'

const Apps = ({ setLoading }) => {
  const [apps, setApps] = useState([])
  const [searchQuery, setSearchQuery] = useState('')

  const formatDownloads = (downloads) => {
    if (!downloads) return 'N/A'
    if (downloads >= 1000000000) return (downloads / 1000000000).toFixed(1) + 'B'
    if (downloads >= 1000000) return (downloads / 1000000).toFixed(1) + 'M'
    return downloads.toLocaleString()
  }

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
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-4 text-gray-900">Our All Applications</h1>
      <p className='text-center mb-4 text-gray-700'>Explore All Apps on the Market developed by us. We code for Millions</p>
      
      <div className="flex justify-between items-center mb-8">
        <p className="text-lg font-semibold text-gray-700">({filteredApps.length}) Apps Found</p>
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-700 z-10 pointer-events-none" size={16} />
          <input 
            type="text" 
            placeholder="Search apps..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input input-bordered bg-white border-gray-600 placeholder-gray-600 text-gray-800 pl-10 relative z-0"
          />
        </div>
      </div>
      {filteredApps.length === 0 ? (
        <div className="text-center py-12">
          <img src="/B12-A08-Hero-Apps/assets/App-Error.png" alt="app not found" className="mx-auto mb-4" />
          <p className="text-xl text-gray-500">Apps not found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredApps.map(app => (
          <div key={app.id} className="bg-white p-4 rounded-lg">
            <Link to={`/app/${app.id}`} className="card bg-white cursor-pointer">
              <img src={app.image} alt={app.title} className="w-full h-48 object-cover rounded-lg" />
              <div className="card-body">
                <h2 className="card-title text-lg text-gray-800">{app.title}: <span className="text-sm text-gray-600">Best Mobile App</span></h2>
                <p className="text-sm text-gray-600 mb-2">{app.companyName}</p>
                <div className="flex justify-between items-center text-sm text-amber-400 mb-4 ">
                  <div className='flex items-center bg-green-100 p-2 rounded-lg'> <img src="/B12-A08-Hero-Apps/assets/icon-downloads.png" alt="" className="w-4 h-4 mr-1" /><span className='text-green-400'>{formatDownloads(app.downloads)}</span></div>
                  <div className='flex items-center bg-amber-100 p-2 rounded-lg'><img src="/B12-A08-Hero-Apps/assets/icon-ratings.png" alt="" className="mr-1 w-4 h-4" /><span>{app.ratingAvg}</span></div>
                </div>

              </div>
            </Link>
          </div>
          ))}
        </div>
      )}
      </div>
    </div>
  )
}

export default Apps