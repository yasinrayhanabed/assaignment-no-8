import { useState, useEffect } from 'react'
import { Link } from 'react-router'

const Apps = ({ setLoading }) => {
  const [apps, setApps] = useState([])

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setApps([
        { id: 1, name: 'Task Manager', category: 'Productivity', rating: 4.5 },
        { id: 2, name: 'Photo Editor', category: 'Graphics', rating: 4.8 },
        { id: 3, name: 'Music Player', category: 'Entertainment', rating: 4.2 },
        { id: 4, name: 'Code Editor', category: 'Development', rating: 4.9 },
        { id: 5, name: 'Weather App', category: 'Utility', rating: 4.3 },
        { id: 6, name: 'Calculator', category: 'Utility', rating: 4.6 }
      ])
      setLoading(false)
    }, 800)
  }, [setLoading])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">All Apps</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apps.map(app => (
          <div key={app.id} className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">{app.name}</h2>
              <p className="text-sm text-gray-600">{app.category}</p>
              <div className="rating rating-sm">
                <span className="text-yellow-500">★</span>
                <span className="ml-1">{app.rating}</span>
              </div>
              <div className="card-actions justify-end">
                <Link to={`/app/${app.id}`} className="btn btn-primary btn-sm">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Apps