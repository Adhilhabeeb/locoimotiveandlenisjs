"use client"
import React from 'react'

function Page22() {

    
  return (
    <section data-scroll-section  className='page2 w-full   flex justify-center  items-center'>
        <h1 className='text-7xl' data-scroll data-scroll-speed="10">Page 2</h1>
 
  

<div className="relative w-[300vw]">
  <div
    data-scroll
    data-scroll-speed="30" 
    data-scroll-direction="horizontal"
    className="absolute left-[30vw]"
  >

    LONG MOVING TEXT
  </div>
      <h1  data-scroll data-scroll-speed="-10"   data-scroll-direction="horizontal">hlo563565363563565365oo</h1>

</div>


  <section data-scroll-section>
    <p data-scroll>Contact Details</p>
  </section>
    </section>
  )
}

export default Page22