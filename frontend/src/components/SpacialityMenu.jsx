import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'
const SpacialityMenu = () => {
    return (
        <div id='speciality' className='flex flex-col items-center gap-4 py-16 text-white'>
            <h1 className='text-5xl font-medium'>Find by Speciality </h1>
            <p className='w-full max-w-none px-2 text-center text-md'>Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>

            <div className='flex sm:justify-center gap-4 p-5 w-full overflow-scroll'>
                {specialityData.map((item, index) => (
                    <Link onClick={()=>scrollTo(0,0)} className='flex flex-col items-center text-xs cursor-pointer shrink-0 hover:translate-y-2.5 transition-all duration-500 ' key={index} to={`/doctors/${item.speciality}`}>
                        <img className='w-16 sm:w-24 mb-2' src={item.image} alt="" />
                        <p>{item.speciality}</p>
                    </Link>
                    
                ))}
            </div>
        </div>
    )
}

export default SpacialityMenu