import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'

const AppDetails = ({ setLoading }) => {
  const { id } = useParams()
  const [app, setApp] = useState(null)

  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      const appData = {
        1: { name: 'Task Manager', category: 'Productivity', rating: 4.5, description: 'Organize your tasks efficiently' },
        2: { name: 'Photo Editor', category: 'Graphics', rating: 4.8, description: 'Edit photos with professional tools' },
        3: { name: 'Music Player', category: 'Entertainment', rating: 4.2, description: 'Play your favorite music' },
        4: { name: 'Code Editor', category: 'Development', rating: 4.9, description: 'Write code with syntax highlighting' },
        5: { name: 'Weather App', category: 'Utility', rating: 4.3, description: 'Check weather forecasts' },
        6: { name: 'Calculator', category: 'Utility', rating: 4.6, description: 'Perform calculations quickly' }
      }
      setApp(appData[id])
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
    <div className="container mx-auto px-4 py-8">
      <div className="card bg-base-100 shadow-xl max-w-2xl mx-auto">
        <div className="card-body">
          <h1 className="card-title text-3xl">{app.name}</h1>
          <p className="text-lg text-gray-600">{app.category}</p>
          <div className="rating rating-lg">
            <span className="text-yellow-500"><img src="/B12-A08-Hero-Apps/assets/icon-ratings.png" alt="" /></span>
            <span className="ml-2 text-xl">{app.rating}</span>
          </div>
          <p className="py-4">{app.description}</p>
          <div className="card-actions justify-between">
            <Link to="/apps" className="btn btn-outline">Back to Apps</Link>
            <button className="btn btn-primary">Install App</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppDetails