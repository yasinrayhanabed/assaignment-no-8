import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import appsData from '../data/apps.json'
import { useAppContext } from '../context/AppContext'

const AppDetails = ({ setLoading }) => {
  const { id } = useParams()
  const [app, setApp] = useState(null)
  const { installApp, isAppInstalled } = useAppContext()

  const formatDownloads = (downloads) => {
    if (!downloads) return 'N/A'
    if (downloads >= 1000000000) return (downloads / 1000000000).toFixed(1) + 'B'
    if (downloads >= 1000000) return (downloads / 1000000).toFixed(1) + 'M'
    return downloads.toLocaleString()
  }

  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      const foundApp = appsData.find(app => app.id === parseInt(id))
      setApp(foundApp)
      setLoading(false)
    }, 600)
  }, [id, setLoading])

  if (!app) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl">App not found</h1>
        <Link to="/apps" className="btn btn-primary mt-4">Back to Apps</Link>
      </div>
    )
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="card bg-gray-100 shadow-xl max-w-4xl mx-auto">
          <div className="card-body">
           
            <div className="flex gap-6 mb-6">
              
              <div className="flex-shrink-0">
                <img src={app.image} alt={app.title} className="rounded-xl w-32 h-32" />
              </div>
              
              
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-black">{app.title}: <span className="text-lg text-gray-600">Best Mobile App</span></h1>
                <div className="border-b border-gray-400 pb-4 mb-4">
                  <p className="text-lg text-gray-600">Developed by <span className="text-violet-500 font-bold">{app.companyName}</span></p>
                </div>
                
              
                <div className="flex gap-6 mb-4">
                  <div className="text-center">
                    <img src="/B12-A08-Hero-Apps/assets/icon-downloads.png" alt="Downloads" className="w-6 h-6 mx-auto mb-1" />
                    <p className="text-sm text-gray-600">Downloads</p>
                    <p className="font-bold text-black">{formatDownloads(app.downloads)}</p>
                  </div>
                  <div className="text-center">
                    <img src="/B12-A08-Hero-Apps/assets/icon-ratings.png" alt="Rating" className="w-6 h-6 mx-auto mb-1" />
                    <p className="text-sm text-gray-600">Average Rating</p>
                    <p className="font-bold text-black">{app.ratingAvg}</p>
                  </div>
                  <div className="text-center">
                    <img src="/B12-A08-Hero-Apps/assets/icon-review.png" alt="Reviews" className="w-6 h-6 mx-auto mb-1" />
                    <p className="text-sm text-gray-600">Total Reviews</p>
                    <p className="font-bold text-black">{app.reviews.toLocaleString()}</p>
                  </div>
                </div>
                
                
                <button 
                  onClick={() => installApp(app)}
                  disabled={isAppInstalled(app.id)}
                  className={`btn ${
                    isAppInstalled(app.id) 
                      ? 'btn-disabled' 
                      : 'bg-green-400 text-white hover:bg-green-500 border-none'
                  }`}
                >
                  {isAppInstalled(app.id) ? 'Installed' : `Install Now (${app.size} MB)`}
                </button>
              </div>
            </div>
            
            {/* Border Line */}
            <div className="border-b border-gray-400 mb-6"></div>
            
            {/* Rating Section */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-black mb-4">Rating</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={app.ratings}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#fbbf24" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Description */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-black mb-4">Description</h3>
              <p className="text-gray-700 leading-relaxed">
                {app.description} This comprehensive mobile application offers an exceptional user experience with cutting-edge features designed to enhance productivity and entertainment. Our development team has meticulously crafted every aspect of this app to ensure seamless performance across all devices. The intuitive interface makes navigation effortless, while advanced algorithms work behind the scenes to deliver personalized content and recommendations. Whether you're a casual user or a power user, this app adapts to your needs and preferences. Regular updates ensure that you always have access to the latest features and security enhancements. The app's robust architecture guarantees stability and reliability, even during peak usage periods. With millions of satisfied users worldwide, this application has proven its worth in the competitive mobile app market. The development process involved extensive user testing and feedback incorporation to create a product that truly meets user expectations. Advanced security measures protect your data and privacy, giving you peace of mind while using the app. The responsive design ensures optimal performance on both smartphones and tablets, providing a consistent experience across all your devices.
              </p>
            </div>

            <div className="card-actions justify-start">
              <Link to="/apps" className="btn btn-outline">Back to Apps</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppDetails