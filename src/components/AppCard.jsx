import { Link } from 'react-router'
import { FaStar, FaDownload } from 'react-icons/fa'

const AppCard = ({ app }) => {
  const formatDownloads = (downloads) => {
    if (downloads >= 1000000000) return `${(downloads / 1000000000).toFixed(1)}B`
    if (downloads >= 1000000) return `${(downloads / 1000000).toFixed(1)}M`
    if (downloads >= 1000) return `${(downloads / 1000).toFixed(1)}K`
    return downloads.toString()
  }

  return (
    <Link to={`/app/${app.id}`} className="block">
      <div className="card bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer">
        <figure className="px-6 pt-6">
          <img 
            src={app.image} 
            alt={app.title}
            className="rounded-xl w-16 h-16 object-cover"
          />
        </figure>
        <div className="card-body p-6">
          <h3 className="card-title text-lg font-semibold text-gray-800 line-clamp-2">
            {app.title}
          </h3>
          <p className="text-sm text-gray-500 mb-3">{app.companyName}</p>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center text-yellow-500">
              <FaStar className="mr-1" />
              <span className="font-medium">{app.ratingAvg}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <FaDownload className="mr-1" />
              <span>{formatDownloads(app.downloads)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default AppCard