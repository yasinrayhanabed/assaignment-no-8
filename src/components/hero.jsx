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
          <button className="flex items-center gap-2 border border-gray-600 text-gray-800 px-5 py-3 rounded-lg  transition">
            <img
              src="https://static.vecteezy.com/system/resources/previews/022/484/501/non_2x/google-play-store-icon-logo-symbol-free-png.png"
              alt="Google Play"
              className="h-6"
            />
            <p>Google Play</p>
          </button>
          <button className="flex items-center gap-2 border border-gray-600 text-gray-800 px-5 py-3 rounded-lg transition">
            <img
              src="https://developer.apple.com/news/images/og/app-store-og-twitter.png"
              alt="App Store"
              className="h-6"
            />
            <p>App Store</p>
          </button>
        </div>
      </div>

      
      <div className="flex justify-center relative pt-16">
        <img src="/hero.png" alt="App Preview" className="w-72 md:w-[28rem] relative z-10" />
      </div>

     
      <div className="bg-gradient-to-r from-purple-600 to-indigo-500 text-white py-10 mt-0 pb-20">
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