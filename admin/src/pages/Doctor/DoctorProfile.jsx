import React, { useContext, useEffect, useState } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'


const DoctorProfile = () => {
  const { dToken, profileData, setProfileData, getProfileData, backendUrl } = useContext(DoctorContext)
  

  const [isEdit, setIsEdit] = useState(false)

  const updateProfile = async () => {

     try {
      
      const updateData = {
        address: profileData.address,
        fees: profileData.fees,
        available:profileData.available
      }

      const {data} = await axios.post(backendUrl + '/api/doctor/update-profile',updateData,{headers:{dToken}})

      if(data.success){
        toast.success(data.message)
        setIsEdit(false)
        getProfileData()
      }else{
        toast.error(data.message)
      }

     } catch (error) {
        console.log(error);
        toast.error(error.message)
     }
  }

  useEffect(() => {
    if (dToken) {
      getProfileData()
    }
  }, [dToken])

  return profileData && (
    <div className="p-5 md:p-14 w-full max-w-7xl mx-auto">
      {/* Profile Card Container - Dark Theme */}
      <div className="bg-linear-to-br from-gray-800 to-gray-900 border border-gray-700/80 rounded-2xl p-8 sm:p-10 shadow-2xl backdrop-blur-md flex flex-col md:flex-row gap-10 items-start">

        {/* Doctor Image */}
        <div className="shrink-0 w-full md:w-72 relative group rounded-xl overflow-hidden border border-gray-600/50 shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
          <img
            className="w-full h-auto max-h-87.5 bg-gray-700 object-cover object-top transition-transform duration-500 group-hover:scale-110"
            src={profileData.image}
            alt={profileData.name}
          />
        </div>

        {/* Doctor Details */}
        <div className="flex flex-col gap-4 flex-1 w-full">

          {/* Info: Name, Degree, Experience */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-white to-gray-400 tracking-wide">
              {profileData.name}
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-3 text-gray-300">
              <p className="text-sm font-medium tracking-wide">
                {profileData.degree} - {profileData.speciality}
              </p>
              <span className="py-1 px-4 text-xs font-semibold rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 backdrop-blur shadow-sm">
                {profileData.experience}
              </span>
            </div>
          </div>

          {/* About Section */}
          <div className="mt-3">
            <h3 className="flex items-center gap-1 text-sm font-semibold text-gray-200 mb-2 uppercase tracking-wider">
              About
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed max-w-3xl">
              {profileData.about}
            </p>
          </div>

          {/* Appointment Fee */}
          <p className="text-gray-300 font-medium mt-2 flex items-center gap-2">
            Appointment fee: <span className="text-blue-400 text-2xl font-bold ml-1">{isEdit ? (
              <input
                type="number"
                className="bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white w-28"
                onChange={(e) =>
                  setProfileData((prev) => ({ ...prev, fees: e.target.value }))
                }
                value={profileData.fees}
              />
            ) : (
              profileData.fees
            )}</span>
          </p>

          {/* Address Section */}
          <div className="mt-2">
            <h3 className="text-sm font-semibold text-gray-200 mb-1 uppercase tracking-wider">Address</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              {isEdit ? (
                <input
                  type="text"
                  className="bg-gray-800 border border-gray-600 rounded px-2 py-1 text-white w-full max-w-md"
                  onChange={(e) =>
                    setProfileData((prev) => ({
                      ...prev,
                      address: e.target.value,
                    }))
                  }
                  value={profileData.address}
                />
              ) : (
                profileData.address
              )}
            </p>
          </div>

          {/* Bottom Actions: Availability Checkbox & Edit Button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mt-6 pt-6 border-t border-gray-700/70">
            <div className="flex items-center gap-3 cursor-pointer group">
              <input
                checked={profileData.available}
                disabled={!isEdit}
                onChange={() =>
                  isEdit &&
                  setProfileData((prev) => ({
                    ...prev,
                    available: !prev.available,
                  }))
                }
                type="checkbox"
                id="availability"
                className="w-5 h-5 text-blue-500 bg-gray-900 border-gray-600 rounded focus:ring-blue-500 focus:ring-offset-gray-900 cursor-pointer transition-colors"
              />
              <label htmlFor="availability" className="text-base font-medium text-gray-300 cursor-pointer group-hover:text-white transition-colors duration-200">
                Available for Consultation
              </label>
            </div>

            {
              isEdit
                ? <button
                  onClick={updateProfile}
                  className="px-10 py-3 bg-green-600 hover:bg-green-500 text-white text-sm font-bold tracking-wide rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50"
                >
                  Save Profile
                </button>
                :

                <button
                  onClick={() => setIsEdit(true)}
                  className="px-10 py-3 bg-linear-to-r from-blue-600 to-blue-500 text-white text-sm font-bold tracking-wide rounded-xl transition-all duration-300 shadow-[0_8px_20px_rgba(59,130,246,0.3)] hover:shadow-[0_12px_25px_rgba(59,130,246,0.5)] hover:-translate-y-0.5 active:translate-y-0">
                  Edit Profile
                </button>
            }

          </div>

        </div>
      </div>
    </div>
  )
}

export default DoctorProfile