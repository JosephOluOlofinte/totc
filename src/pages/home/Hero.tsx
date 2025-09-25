// import React from 'react'

import GuestHeader from "../../components/static/GuestHeader"

const Hero = () => {
  return (
    <main className='bg-[#49BBBD] h-screen max-h-[800px] clip-hero sm:clip-hero-sm md:clip-hero-md lg:clip-hero-lg xl:clip-hero-xl'>
      <div className='inner-container grid grid-rows-[min-content,_1fr]'>
        <GuestHeader />
        <div className="">hero section</div>
      </div>
    </main>
  );
}

export default Hero