import React from 'react'
import { PiGithubLogoThin } from "react-icons/pi";
import { PiLinkedinLogoThin } from "react-icons/pi";
import '../index.css'; // global styles + animations

const Home = () => {
  return (
    <div className='grid grid-cols-2 min-h-screen w-full bg-black text-white'>
      
      {/* ------- Left Side (Text + Social Links) ------- */}
      <div className='flex flex-col items-center justify-center pl-5'>
        
        {/* Intro text */}
        <div className='h-10 w-150'>
          <h1 className='text-sm font-bold'>👋😊HELLO, I'AM</h1>
        </div>

        {/* Name */}
        <div className='h-20 w-130'>
          <h1 className='text-6xl font-bold text-indigo-500'>Farah Khan</h1>
        </div>

        {/* Title with typewriter animation */}
        <div className='h-15 w-150'>
          <h1 className='text-5xl font-bold typewriter'>
            Frontend Web Developer
          </h1>
        </div>

        {/* Description (normal text) */}
        <div className='h-30 w-150 flex items-center justify-center'>
          <h1>
            Passionate MERN Stack Developer specializing in building exceptional digital experiences. 
            I create scalable web applications and mobile solutions using modern technologies.
          </h1>
        </div>

        {/* Social Links */}
        <div className='h-30 w-150 flex gap-5'>
          <div className='h-10 w-10 border flex items-center justify-center rounded border-gray-700 bg-gray-950'>
            <a href=""><PiGithubLogoThin size={25} /></a>
          </div>
          <div className='h-10 w-10 border flex items-center justify-center rounded border-gray-700 bg-gray-950'>
            <a href=""><PiLinkedinLogoThin size={25} /></a>
          </div>
        </div>
      </div>

      {/* ------- Right Side (Image + Floating Emojis) ------- */}
      <div className='flex items-center justify-center relative'>
        
        {/* Profile picture with smooth floating */}
        <div className='h-115 w-85 rounded-xl  flex items-center justify-center float-slow'>
          <img 
            src="https://i.pinimg.com/736x/55/93/59/559359b44d3a314c6fbc0072d3185c8d.jpg" 
            alt="Farah Khan" 
            className='h-110 w-80 rounded-xl float-slow border-8 border-gray-800'
          />
        </div>

        {/* Floating rocket emoji */}
        <div className='h-15 w-15 bg-gray-800 opacity-70 absolute top-20 right-39 rounded-full text-2xl flex items-center justify-center float-mid border border-gray-600'>
          🚀
        </div>

        {/* Floating lightning emoji */}
        <div className='h-15 w-15 bg-gray-800 opacity-70 absolute bottom-20 right-118 rounded-full text-2xl flex items-center justify-center float-mid border border-gray-600'>
          ⚡
        </div>
      </div>
    </div>
  )
}

export default Home
