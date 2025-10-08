import React from "react"; 

export default function HeroSection() {
  return (
    <section className="bg-white text-center py-16">
      
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          We Build <br />
          <span className="text-purple-600">Productive</span> Apps
        </h1>
        <p className="text-gray-600 mt-4">
          At HERO.IO, we create innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br />
          Our goal is to turn your ideas into digital experiences that make an
          impact.
        </p>

        
        <div className="flex justify-center gap-4 mt-6">
          <button className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-lg hover:bg-gray-800 transition">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-6"
            />
          </button>
          <button className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-lg hover:bg-gray-800 transition">
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="h-6"
            />
          </button>
        </div>
      </div>

      {/* Phone Image */}
      <div className="mt-12 flex justify-center">
        <img src="/B12-A08-Hero-Apps/assets/hero.png" alt="App Preview" className="w-96 md:w-80" />
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white py-10 mt-16">
        <div className="text-3xl font-bold mb-4">Trusted by Millions, Built for You</div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
            
          <div className="gap-6">
            <p className="text-sm">Total Downloads</p>
            <h2 className="text-3xl font-bold">29.6M</h2>
            <p className="text-xs text-purple-200">21% More Than Last Month</p>
          </div>
          <div className="gap-6">
            <p className="text-sm">Total Reviews</p>
            <h2 className="text-3xl font-bold">906K</h2>
            <p className="text-xs text-purple-200">46% More Than Last Month</p>
          </div>
          <div className="gap-6">
            <p className="text-sm">Active Apps</p>
            <h2 className="text-3xl font-bold">132+</h2>
            <p className="text-xs text-purple-200">31 More Will Launch</p>
          </div>
        </div>
      </div>
    </section>
  );
}