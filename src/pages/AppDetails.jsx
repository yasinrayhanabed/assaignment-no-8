import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import appsData from '../data/apps.json'
import { useAppContext } from '../context/AppContext'

const AppDetails = ({ setLoading }) => {
  const { id } = useParams()
  const [app, setApp] = useState(null)
  const { installApp, isAppInstalled } = useAppContext()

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
      <div className="card bg-white shadow-xl max-w-4xl mx-auto">
        <figure className="px-8 pt-8">
          <img src={app.image} alt={app.title} className="rounded-xl w-32 h-32" />
        </figure>
        <div className="card-body">
          <h1 className="card-title text-3xl">{app.title}</h1>
          <p className="text-lg text-gray-600">{app.companyName}</p>
          <div className="flex items-center gap-4">
            <div className="rating rating-lg">
              <span className="text-yellow-500">★</span>
              <span className="ml-2 text-xl">{app.ratingAvg}</span>
            </div>
            <span className="text-gray-500">({app.reviews.toLocaleString()} reviews)</span>
          </div>
          <p className="py-4">{app.description}</p>
          <div className="stats shadow bg-white">
            <div className="stat">
              <div className="stat-title">Downloads</div>
              <div className="stat-value text-lg">{(app.downloads / 1000000000).toFixed(1)}B+</div>
            </div>
            <div className="stat">
              <div className="stat-title">Size</div>
              <div className="stat-value text-lg">{app.size} MB</div>
            </div>
          </div>
          
          <div className="mt-6">
            <h3 className="text-xl font-bold mb-4">User Reviews</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={app.ratings}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-actions justify-between mt-4">
            <Link to="/apps" className="btn btn-outline">Back to Apps</Link>
            <button 
              onClick={() => installApp(app)}
              disabled={isAppInstalled(app.id)}
              className={`btn ${
                isAppInstalled(app.id) 
                  ? 'btn-disabled' 
                  : 'btn-primary'
              }`}
            >
              {isAppInstalled(app.id) ? 'Installed' : 'Install App'}
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}

export default AppDetails