import { useEffect } from 'react'
import { Link } from 'react-router'

const Home = ({ setLoading }) => {
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [setLoading])

  return (
    <div className="hero min-h-screen bg-white">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold text-primary">Trending Apps</h1>
          <p className="py-6">
            Explore All Trending Apps on the Market developed by us
          </p>
          <Link to="/apps" className="btn btn-primary">
            Explore Apps
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home