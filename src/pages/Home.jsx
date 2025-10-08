import { useEffect } from 'react'
import { Link } from 'react-router'

const Home = ({ setLoading }) => {
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [setLoading])

  return (
    <div className="hero min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold text-primary">Hero Apps</h1>
          <p className="py-6">
            Discover amazing applications and tools to boost your productivity. 
            Browse our collection of carefully curated apps.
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