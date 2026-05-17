import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/doctors', label: 'All Doctors' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const Navbar = () => {
  const navigate = useNavigate()

  const { token, logout, userData } = useContext(AppContext)
  const [showMenu, setShowMenu] = useState(false)

  const logut = () => {
    logout()
  }
  

  return (
    <header className='sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-lg'>
      <div className='flex w-full items-center justify-between px-4 py-4 sm:px-6 md:px-10'>
        <img
          onClick={() => navigate('/')}
          className='w-36 cursor-pointer transition hover:opacity-90 md:w-40'
          src={assets.logo}
          alt='logo'
        />

        <ul className='hidden items-center gap-2 md:flex lg:gap-3'>
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  [
                    'rounded-full px-4 py-2 text-sm font-medium tracking-wide transition',
                    isActive
                      ? 'bg-primary text-white shadow-lg shadow-primary/25'
                      : 'text-white/75 hover:bg-white/10 hover:text-white',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className='flex items-center gap-3'>
          {token && userData ? (
            <div className='group relative cursor-pointer'>
              <div className='flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 transition hover:border-primary/35 hover:bg-white/10'>
                <img className='w-8 rounded-full' src={userData.image} alt='' />
                <img className='w-2.5 opacity-80' src={assets.dropdown_icon} alt='' />
              </div>
              <div className='invisible absolute right-0 top-12 z-20 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100'>
                <div className='min-w-48 rounded-xl border border-white/10 bg-zinc-900/95 p-2 text-sm text-white/85 shadow-xl shadow-black/50 backdrop-blur'>
                  <button
                    type='button'
                    onClick={() => navigate('/my-profile')}
                    className='block w-full rounded-lg px-3 py-2 text-left transition hover:bg-white/10'
                  >
                    My Profile
                  </button>
                  <button
                    type='button'
                    onClick={() => navigate('/my-appointments')}
                    className='block w-full rounded-lg px-3 py-2 text-left transition hover:bg-white/10'
                  >
                    My Appointments
                  </button>
                  <button
                    type='button'
                    onClick={logut}
                    className='block w-full rounded-lg px-3 py-2 text-left text-red-300 transition hover:bg-white/10'
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className='hidden rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary/90 md:block'
            >
              Create Account
            </button>
          )}

          <button
            type='button'
            className='flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-primary/40 hover:bg-primary/15 md:hidden'
            aria-label={showMenu ? 'Close menu' : 'Open menu'}
            onClick={() => setShowMenu((s) => !s)}
          >
            {showMenu ? (
              <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                <path strokeLinecap='round' strokeLinejoin='round' d='M6 18L18 6M6 6l12 12' />
              </svg>
            ) : (
              <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                <path strokeLinecap='round' strokeLinejoin='round' d='M4 6h16M4 12h16M4 18h16' />
              </svg>
            )}
          </button>
        </div>
      </div>

      {showMenu && (
        <div className='border-t border-white/10 bg-black/95 px-4 pb-4 pt-3 md:hidden'>
          <ul className='flex flex-col gap-2'>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    [
                      'block rounded-xl px-4 py-3 text-sm font-medium transition',
                      isActive
                        ? 'bg-primary text-white shadow-lg shadow-primary/25'
                        : 'border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {!token && (
            <button
              onClick={() => {
                navigate('/login')
                setShowMenu(false)
              }}
              className='mt-3 w-full rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary/90'
            >
              Create Account
            </button>
          )}
          
        </div>
      )}
    </header>
  )
}

export default Navbar