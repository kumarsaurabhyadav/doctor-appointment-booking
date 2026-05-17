import React from 'react'
import Header from '../components/Header'
import SpacialityMenu from '../components/SpacialityMenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'


const Home = () => {
  return (
    <div className='w-full px-4 sm:px-6 md:px-8'>
      <Header/>
      <SpacialityMenu/>
      <TopDoctors/>
      <Banner/>
      
    </div>
  )
}

export default Home