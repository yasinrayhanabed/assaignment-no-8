const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex items-center text-4xl text-black">
        <span>L</span>
        <img className="w-8 h-8 mx-1 animate-spin" src="/B12-A08-Hero-Apps/assets/logo.png" alt="loading" />
        <span>ading...</span>
      </div>
    </div>
  )
}

export default Loading