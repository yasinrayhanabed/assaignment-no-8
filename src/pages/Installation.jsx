import { useEffect } from 'react'

const Installation = ({ setLoading }) => {
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(timer)
  }, [setLoading])

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Installation Guide</h1>
      
      <div className="max-w-4xl mx-auto">
        <div className="card bg-base-100 shadow-xl mb-6">
          <div className="card-body">
            <h2 className="card-title">System Requirements</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Operating System: Windows 10/11, macOS 10.15+, or Linux</li>
              <li>RAM: Minimum 4GB, Recommended 8GB</li>
              <li>Storage: 2GB free space</li>
              <li>Internet connection for downloads</li>
            </ul>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl mb-6">
          <div className="card-body">
            <h2 className="card-title">Installation Steps</h2>
            <div className="steps steps-vertical">
              <div className="step step-primary">Download the installer</div>
              <div className="step step-primary">Run the installer as administrator</div>
              <div className="step step-primary">Follow the setup wizard</div>
              <div className="step step-primary">Complete installation</div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Troubleshooting</h2>
            <div className="collapse collapse-arrow">
              <input type="checkbox" />
              <div className="collapse-title text-xl font-medium">
                Installation fails to start
              </div>
              <div className="collapse-content">
                <p>Try running the installer as administrator and disable antivirus temporarily.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Installation