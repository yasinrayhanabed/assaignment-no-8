import { Link } from 'react-router'

const ErrorPage = () => {
  return (
    <div className="hero min-h-screen bg-gray-100">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <img src="/B12-A08-Hero-Apps/assets/error-404.png" alt="" />

          <p className="mb-6 text-3xl font-bold text-black">
            Oops, page not found!
          </p>
          <p className='mb-6 text-gray-700'>The page you are looking for is not available.</p>
          
          <Link to="/" className="btn btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ErrorPage