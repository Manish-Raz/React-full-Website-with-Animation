import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='flex items-center justify-center gap-7  overflow-hidden'>
        
        <Link to='/project'  className='text-[6.5vw] hover:text-[#d3fd50] hover:border-[#d3fd50] uppercase border-3 mb-2 border-white rounded-full px-5 pb-0'>Projets</Link>
        <Link to='/agence'className='text-[6.5vw] hover:text-[#d3fd50] hover:border-[#d3fd50] uppercase border-3 mb-2 border-white rounded-full px-5 pb-0'>Agence</Link>
    </div>
  )
}

export default HomeBottomText 