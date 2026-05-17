import React from 'react'
import {assets} from '../assets/assets'

const Footer = () => {
  return (
    <div className='w-full px-4 sm:px-6 md:px-8'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

            {/*---------Left Section-------*/}
            <div>
                <img className='mb-5 w-40' src={assets.logo} alt="" />
                <p className='w-full md:w-2/3  leading-6'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            </div>

            {/*---------Center Section-------*/}
            <div>
                <p className='txt-xl font-medium mb-5 '>COMPANY</p>
                <ul className='flex flex-col gap-2'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Contact us</li>
                    <li>Privacy policy</li>
                </ul>
            </div>

            {/*---------Right Section-------*/}
            <div>
                <p className='txt-xl font-medium mb-5 '>GET IN TOUCH</p>
                <ul className='flex flex-col gap-2'>
                    <li>+918687659113</li>
                    <li>saurabhrahul101@gmail.com</li>
                </ul>
            </div>
        </div>

        {/* -----------copyright text-------- */}
        <div>
            <hr />
            <p className='py-5 txt-sm text-center'>Copyright © 2026 💗 - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer