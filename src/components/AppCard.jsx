import { Link } from 'react-router'
import { FaStar, FaDownload } from 'react-icons/fa'

const AppCard = ({ app }) => {
  const formatDownloads = (downloads) => {
    if (downloads >= 1000000000) {
      return `${(downloads / 1000000000).toFixed(1)}B`
    } else if (downloads >= 1000000) {
      return `${(downloads / 1000000).toFixed(1)}M`
    } else if (downloads >= 1000) {
      return `${(downloads / 1000).toFixed(1)}K`
    }
    return downloads.toString()
  }

  return (
    <Link to={`/app/${app.id}`} className="block">
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 h-full">
        <div className="flex flex-col h-full">
          <img 
            src={app.image} 
            alt={app.title}
            className="w-16 h-16 rounded-lg mx-auto mb-3 object-cover"
          />
          
          <h3 className="font-semibold text-gray-900 text-center mb-2 line-clamp-2">
            {app.title}
          </h3>
          
          <div className="mt-auto space-y-2">
            <div className="flex items-center justify-center space-x-1 text-sm text-gray-600">
              <FaStar className="text-yellow-400" />
              <span>{app.ratingAvg}</span>
            </div>
            
            <div className="flex items-center justify-center space-x-1 text-sm text-gray-600">
              <FaDownload className="text-green-500" />
              <span>{formatDownloads(app.downloads)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default AppCard