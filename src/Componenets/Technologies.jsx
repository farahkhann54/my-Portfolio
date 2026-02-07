import React from 'react'
import '../App.css' // ✅ include our custom styles

const Technologies = () => {
  return ( 
    <div className='h-50 w-full bg-black '>
    <div className='h-50 w-300 m-auto bg-black flex flex-col gap-5 items-center justify-center overflow-hidden relative'>
        <h1>Technologies | work with</h1>
        <div className='w-full relative '>
            {/* ✅ Wrapper with duplicated list for seamless loop */}
            <div className="scroll-container ">
              <ul className='flex gap-5 font-bold text-gray-300'>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>Javascript</li>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>React</li>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>Tailwind</li>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>Node.js</li>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>MongoDB</li>
              </ul>

              {/* ✅ Duplicate list with margin-left so there’s space before repeating */}
              <ul className='flex gap-5 font-bold text-gray-300 ml-5'>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>Javascript</li>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>React</li>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>Tailwind</li>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>Node.js</li>
                <li className='h-25 w-50 bg-gray-900 rounded-xl text-2xl flex items-center justify-center'>MongoDB</li>
              </ul>
            </div>

            {/* ✅ Shadow overlays on left and right */}
            <div className="fade-left"></div>
            <div className="fade-right"></div>
        </div>
    </div>
    </div>
  )
}

export default Technologies
