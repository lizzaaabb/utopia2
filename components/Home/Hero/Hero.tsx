import React from 'react'

const Hero = () => {
  return (
    <div className='hero-container relative w-full h-[120vh] sm:h-[100vh]'>
      <video
        src="/images/hero2.mp4"
        autoPlay
        muted
        loop
        preload='metadata'
        className='absolute inset-0 w-full h-full object-cover -z-20'
      />
      <div className="text-content absolute z-10 w-full h-full top-[50%]
        left-[50%] translate-x-[-50%] translate-y-[-50%] flex flex-col items-center justify-center text-center">
        <h1 className='hero-header'>Discover The Dream Land Of Georgia</h1>
        <p className='hero-subheader text-lg text-gray-300'>Utopia VIP Travel</p>
      </div>
      <div className="hero-overlay absolute inset-0 bg-gray-800 opacity-40 -z-10"></div>
    </div>
  )
}

export default Hero