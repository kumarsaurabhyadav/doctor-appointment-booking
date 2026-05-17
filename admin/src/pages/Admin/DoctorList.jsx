import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { theme } from '../../../theme/theme'

const DoctorList = () => {

  const {doctors,aToken,getAllDoctors,changeAvailability} = useContext(AdminContext)

  useEffect(() => {
    if(aToken){
      getAllDoctors()
    }
  },[aToken])

  return (
    <div className='relative min-h-full w-full px-4 py-8 md:px-8 lg:px-10' style={{background: theme.bg, color: theme.textPrimary}}>
      <div className='relative w-full'>
        <div className='mb-8'>
          <p className='inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-200'>
            Admin Panel
          </p> 
          <h1 className='mt-3 text-3xl font-bold tracking-tight'>All Doctors</h1>
          <p style={{marginTop: theme.spacing.xs, fontSize: theme.fontSize.sm, color: theme.textSecondary}}>Manage doctor profiles and availability status.</p>
        </div>

        {doctors.length === 0 ? (
          <div className='backdrop-blur-xl' style={{borderRadius: theme.radiusLg, border: theme.border, background: theme.card, padding: theme.spacing.xxl, textAlign:'center', color: theme.textSecondary}}>
            No doctors found.
          </div>
        ) : (
          <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4'>
            {doctors.map((item, index) => (
              <div
                key={item._id || index}
                className='group relative overflow-hidden backdrop-blur-xl transition'
                style={{borderRadius: theme.radiusLg, border: theme.border, background: theme.card, boxShadow: theme.shadow}}
                onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.boxShadow=theme.shadowLg}}
                onMouseLeave={(e)=>{e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow=theme.shadow}}
              >
                <div className="absolute top-0 left-0 w-full h-1  opacity-70"></div>
                <div className='relative h-52 overflow-hidden' style={{background: theme.surface}}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className='h-full w-full object-cover object-top transition duration-300 group-hover:scale-110 group-hover:brightness-110'
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  </div>
                </div>

                <div className='space-y-3 p-5 pt-4'>
                  <div>
                    <p style={{fontSize: theme.fontSize.lg, fontWeight: theme.fontWeight.semibold, color: theme.textPrimary}}>{item.name}</p>
                    <p style={{fontSize: theme.fontSize.sm, color: theme.info}}>{item.speciality}</p>
                  </div>

                  <div className='flex items-center justify-between' style={{borderRadius: theme.radius, border: theme.border, background: theme.surface, padding: theme.spacing.md}}>
                    <p style={{fontSize: theme.fontSize.sm, color: theme.textSecondary}}>Availability</p>
                    <div className='flex items-center gap-2'>
                      <input
                        onChange={()=>changeAvailability(item._id)}
                        type='checkbox'
                        checked={item.available}
                        readOnly
                        className='h-4 w-4 accent-cyan-400'
                      />
                      <span
                        style={{fontSize: theme.fontSize.xs, fontWeight: theme.fontWeight.medium, color: item.available ? theme.success : theme.danger}}
                      >
                        {item.available ? 'Available' : 'Unavailable'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default DoctorList