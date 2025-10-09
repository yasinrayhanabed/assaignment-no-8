import { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'

const Installation = ({ setLoading }) => {
  const { installedApps, uninstallApp } = useAppContext()
  const [sortOrder, setSortOrder] = useState('')

  const sortedApps = [...installedApps].sort((a, b) => {
    if (sortOrder === 'size-high-low') return b.size - a.size
    if (sortOrder === 'size-low-high') return a.size - b.size
    if (sortOrder === 'downloads-high-low') return b.downloads - a.downloads
    if (sortOrder === 'downloads-low-high') return a.downloads - b.downloads
    return 0
  })

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(timer)
  }, [setLoading])

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-black">Your Installed Apps</h1>
        <p className='text-gray-600 text-center'>Explore All Trending Apps on the Market developed by us</p>
        
        {installedApps.length === 0 ? (
          <div className="text-center py-12">
            <img src="/B12-A08-Hero-Apps/assets/App-Error.png" alt="app not found" className="mx-auto mb-4" />
            <p className="text-xl text-gray-500">Apps not found</p>
          </div>
        ) : (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900"> {installedApps.length} Apps Found</h2>
              <select 
                value={sortOrder} 
                onChange={(e) => setSortOrder(e.target.value)}
                className="select select-bordered border-gray-600 bg-white text-black"
              >
                <option value="">Sort by size</option>
                <option value="size-high-low">Size: High-Low</option>
                <option value="size-low-high">Size: Low-High</option>
              </select>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {sortedApps.map(app => (
                <div key={app.id} className="card bg-white shadow-xl w-full">
                  <div className="card-body flex-row items-center">
                    <img src={app.image} alt={app.title} className="rounded-xl w-16 h-16" />
                    <div className="flex-1 ml-4">
                      <h3 className="card-title text-lg">{app.title}</h3>
                      <p className="text-sm text-gray-600">{app.companyName}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1 text-green-400">
                          <img src="/B12-A08-Hero-Apps/assets/icon-downloads.png" alt="" className="w-3 h-3" />
                          {app.downloads?.toLocaleString() || 'N/A'}
                        </span>
                        <span className="flex items-center gap-1 text-amber-400">
                          <img src="/B12-A08-Hero-Apps/assets/icon-ratings.png" alt="" className="w-3 h-3" />
                          {app.ratingAvg || 'N/A'}
                        </span>
                        <span >{app.size} MB</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => uninstallApp(app.id)}
                      className="btn border-none bg-green-400 text-white hover:bg-green-500"
                    >
                      Uninstall
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Installation