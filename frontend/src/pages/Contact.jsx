import React from 'react'
import {assets} from '../assets/assets'

const Contact = () => {
  return (
    <div className='px-6 md:px-12 lg:px-24 py-16 mt-20 md:mt-24 bg-white max-w-7xl mx-auto'>

      {/* Heading */}
      <div className='text-center mb-16'>
        <h2 className='text-3xl md:text-4xl font-bold text-gray-800'>
          CONTACT <span className='text-blue-600'>US</span>
        </h2>
        <div className='w-16 h-1 bg-blue-600 mx-auto mt-4 rounded'></div>
      </div>

      {/* Content */}
      <div className='grid md:grid-cols-2 gap-12 items-stretch'>

        {/* Image */}
        <div className='relative w-full h-full bg-gray-50 p-2 rounded-2xl shadow-md border border-gray-100 overflow-hidden'>
          <img
            className='w-full h-full object-cover rounded-xl shadow-lg'
            src={assets.contact_image}
            alt='contact'
          />
          <div className='absolute inset-0 rounded-xl bg-black/10'></div>
        </div>

        {/* Contact Info */}
        <div className='flex flex-col justify-center gap-5 text-gray-600 max-w-xl bg-gray-50 p-10 rounded-2xl shadow-md border border-gray-100 h-full'>
          <p className='text-xl font-semibold text-gray-800'>Our Office</p>

          <p>
            54709 Willms Station Suite 350 <br />
            Washington, USA
          </p>

          <p className='text-gray-700'>
            <span className='font-semibold text-gray-800'>Tel:</span> 
            <a href='tel:8687659113' className='text-blue-600 ml-1 hover:underline'>8687659113</a>
          </p>

          <p className='text-lg font-semibold text-gray-800 mt-4'>Careers at PRESCRIPTO</p>

          <p>
            Learn more about our teams and job openings.
          </p>

          <button className='w-fit bg-blue-600 text-white px-8 py-3.5 rounded-xl hover:bg-blue-700 transition font-semibold shadow-md hover:shadow-lg'>
            Explore Jobs
          </button>
        </div>

      </div>

    </div>
  )
}

export default Contact