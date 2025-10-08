const Loading = () => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg flex  items-center">
        <div className="text-9xl mb-4"></div>
        <p className="text-gray-700 flex text-5xl">L <span><img className="w-14 p-1" src="B12-A08-Hero-Apps/assets/logo.png" alt="" /></span> ading...</p>
      </div>
    </div>
  )
}

export default Loading