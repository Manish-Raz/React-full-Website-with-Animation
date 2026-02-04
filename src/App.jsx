import React, { useRef } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Project from './pages/Project'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const App = () => {
  const stairParentRef = useRef(null);

  useGSAP(function () {

    const tl = gsap.timeline()

    tl.to(stairParentRef.current,{
      display:'block'
    })
    //this is to fall all div one by one from rightside from top
    tl.from('.stair', {
      height: 0,
      stagger: {
        amount: -0.25
      }

    })
    //this means from bottom fall one by one from rightside

    tl.to('.stair', {
      y: '100%',
      stagger: {
        amount: -0.25
      }
    })
    tl.to(stairParentRef.current,{
      display:'none'
    })
  })
  return (

    <div className='text-white text-6xl'>
      {/* //div for making falling door animation */}

      <div ref={stairParentRef} className='h-screen w-full  fixed top-0 z-50'>
        <div className='h-full w-full flex fixed '>
          <div className=' stair h-full w-1/5 bg-black'></div>
          <div className=' stair h-full w-1/5 bg-black'></div>
          <div className=' stair h-full w-1/5 bg-black'></div>
          <div className=' stair h-full w-1/5 bg-black'></div>
          <div className=' stair h-full w-1/5 bg-black'></div>

        </div>

      </div>



      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/agence' element={<Agence />} />
        <Route path='/project' element={<Project />} />
      </Routes>
    </div>
  )
}

export default App

//some new learning:
//y: '100%'👉 It moves the element downward by 100% of its own height.