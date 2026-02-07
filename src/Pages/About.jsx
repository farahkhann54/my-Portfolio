import React from 'react'

const About = () => {
  return (
    <div className='h-auto bg-full bg-gray-600 flex flex-col items-center'>
        <div className='h-80 w-150 bg-pink-100 flex justify-center items-center flex-col gap-5 p-5 rounded-lg'>
            {/* ✅ Centered text with custom short underline */}
            <h1 className="text-center text-5xl font-bold relative inline-block after:content-[''] after:block after:w-24 after:h-1 after:bg-black after:mx-auto after:mt-2">
              About Me
            </h1>

            <p className='text-center max-w-xl'>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
              Accusamus vitae fuga consectetur porro commodi dolorum, 
              non accusantium atque? Ipsum exercitationem qui sequi 
              debitis repudiandae hic iste nemo adipisci reprehenderit magnam.
            </p>
        </div>
        <div className='h-auto w-300 m-auto bg-red-200 grid grid-cols-2 gap-2 '>
            <div className='bg-green-100 h-auto'>
                <h1 className='text-3xl font-bold'>Hello!, I'm Farah Khan</h1>
                <p className='py-5'>I’m a passionate Full-Stack Developer with 5+ years of professional experience in building scalable web applications and mobile solutions. My expertise spans across the entire development lifecycle, from concept to deployment.</p>
                <p>I’m a passionate Full-Stack Developer with 5+ years of professional experience in building scalable web applications and mobile solutions. My expertise spans across the entire development lifecycle, from concept to deployment.</p>
                <p className='py-5'>I’m a passionate Full-Stack Developer with 5+ years of professional experience in building scalable web applications and mobile solutions. My expertise spans across the entire development lifecycle, from concept to deployment.</p>
                <h1 className='text-2xl font-bold pb-5'>Areas of Expertise</h1>
                <ul className='list-disc  grid grid-cols-2  gap-3'>
                <div className='h-15 w-70 bg-red-200 p-4 pl-8 border border-gray-400 rounded-xl'><li></li></div>
                <div  className='h-15 w-70 bg-red-200 pl-8 pt-4  border border-gray-400 rounded-xl' ><li></li></div>
                <div className='h-15 w-70 bg-red-200 pl-8 pt-4  border border-gray-400 rounded-xl'><li></li></div>
                <div className='h-15 w-70 bg-red-200 pl-8 pt-4  border border-gray-400 rounded-xl'><li></li></div>
                <div className='h-15 w-70 bg-red-200 pl-8 pt-4  border border-gray-400 rounded-xl'><li></li></div>
                <div className='h-15 w-70 bg-red-200 pl-8 pt-4  border border-gray-400 rounded-xl'><li></li></div>
                </ul>
                <button className='h-15 w-40 mt-9 bg-gray-700 border-gray-200 rounded-xl '>Let's Connect</button>
            </div>
            <div className='bg-green-100'></div>

        </div>

    </div>
  )
}

export default About
