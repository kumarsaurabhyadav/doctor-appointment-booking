import React, { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { DoctorContext } from '../context/DoctorContext'

const Sidebar = () => {

    const {aToken} = useContext(AdminContext)
    const { dToken } =useContext(DoctorContext) 
    
  return (
  <div className='h-screen w-64 bg-black border-r border-gray-800 flex flex-col'>
    {
      aToken  && (
        <ul className='flex flex-col gap-4 p-4'>

          <NavLink 
            to={'/admin-dashboard'} 
            className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-gray-300 hover:bg-gray-900 hover:text-white ${isActive ? 'bg-gray-900 text-white border-l-4 border-blue-500' : ''}`}
          >
            <img className='w-6 h-6' src={assets.home_icon} alt="" />
            <p className='text-sm font-medium tracking-wide'>Dashboard</p>
          </NavLink>

          <NavLink 
            to={'/all-appointments'} 
            className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-gray-300 hover:bg-gray-900 hover:text-white ${isActive ? 'bg-gray-900 text-white border-l-4 border-blue-500' : ''}`}
          >
            <img className='w-6 h-6' src={assets.appointment_icon} alt="" />
            <p className='text-sm font-medium tracking-wide'>Appointments</p>
          </NavLink>

          <NavLink 
            to={'/add-doctor'} 
            className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-gray-300 hover:bg-gray-900 hover:text-white ${isActive ? 'bg-gray-900 text-white border-l-4 border-blue-500' : ''}`}
          >
            <img className='w-6 h-6' src={assets.add_icon} alt="" />
            <p className='text-sm font-medium tracking-wide'>Add Doctor</p>
          </NavLink>

          <NavLink 
            to={'/doctor-list'} 
            className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-gray-300 hover:bg-gray-900 hover:text-white ${isActive ? 'bg-gray-900 text-white border-l-4 border-blue-500' : ''}`}
          >
            <img className='w-6 h-6' src={assets.people_icon} alt="" />
            <p className='text-sm font-medium tracking-wide'>Doctor List</p>
          </NavLink>

        </ul>
      )
    }

     {
      dToken  && (
        <ul className='flex flex-col gap-4 p-4'>

          <NavLink 
            to={'/doctor-dashboard'} 
            className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-gray-300 hover:bg-gray-900 hover:text-white ${isActive ? 'bg-gray-900 text-white border-l-4 border-blue-500' : ''}`}
          >
            <img className='w-6 h-6' src={assets.home_icon} alt="" />
            <p className='text-sm font-medium tracking-wide'>Dashboard</p>
          </NavLink>

          <NavLink 
            to={'/doctor-appointments'} 
            className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-gray-300 hover:bg-gray-900 hover:text-white ${isActive ? 'bg-gray-900 text-white border-l-4 border-blue-500' : ''}`}
          >
            <img className='w-6 h-6' src={assets.appointment_icon} alt="" />
            <p className='text-sm font-medium tracking-wide'>Appointments</p>
          </NavLink>

          <NavLink 
            to={'/doctor-profile'} 
            className={({isActive}) => `flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-gray-300 hover:bg-gray-900 hover:text-white ${isActive ? 'bg-gray-900 text-white border-l-4 border-blue-500' : ''}`}
          >
            <img className='w-6 h-6' src={assets.people_icon} alt="" />
            <p className='text-sm font-medium tracking-wide'>Profile</p>
          </NavLink>

        </ul>
      )
    }
  </div>
)
}

export default Sidebar
