import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

    const { aToken, setAToken } = useContext(AdminContext)
    const { setDToken } = useContext(DoctorContext)

    const navigate = useNavigate()

    const logout = () => {
        localStorage.removeItem('aToken')
        localStorage.removeItem('dToken')
        setAToken('')
        setDToken('')
        navigate('/', { replace: true })
    }

  return (
    <div className="relative flex items-center px-8 py-4 bg-black/80 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-5 z-10">
        <img
          src={assets.admin_logo}
          alt="logo"
          className="w-50 h-20 rounded-xl  shadow-xl hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="absolute left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-white text-xl font-bold tracking-wide">
          {aToken ? 'Admin Dashboard' : 'Doctor Dashboard'}
        </p>
        <span className="text-xs text-gray-400 tracking-wider uppercase">Control Panel</span>
      </div>

      <div className="ml-auto z-10">
        <button
          onClick={logout}
          className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-linear-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-red-500/50 hover:scale-105 active:scale-95"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default Navbar