import React, { useState, useContext, useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import {assets} from '../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const MyProfile = () => {

  const {userData, setUserData, token, backendUrl, loadUserProfileData } = useContext(AppContext)

  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    return () => {
      if (image) URL.revokeObjectURL(image)
    }
  }, [image])

  const updateUserProfileData = async () => {

    try {
      setLoading(true)

      if (!userData.name.trim()) {
        toast.error("Name is required")
        setLoading(false)
        return
      }
      if (!userData.phone || userData.phone.length < 10) {
        toast.error("Enter valid phone number")
        setLoading(false)
        return
      }
      
      const formData = new FormData()

      formData.append('name', userData.name)
      formData.append('phone', userData.phone)
      formData.append('address', JSON.stringify(userData.address))
      formData.append('gender', userData.gender)
      formData.append('dob', userData.dob)

      image && formData.append('image',image)

      const {data} = await axios.post(backendUrl + '/api/user/update-profile', formData,{headers:{ Authorization: `Bearer ${token}` }})

      if(data.success){
        toast.success(data.message)
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
        setLoading(false)
      }else{
        toast.error(data.message)
        setLoading(false)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
      setLoading(false)
    }
  }

  return userData && (
    <div className="size-full bg-black text-white overflow-auto">
      <div className="max-w-2xl mx-auto px-6 py-16">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-6">

            {
        isEdit
        ? (
          <label htmlFor="image">
            <div className="relative w-40 h-40 group cursor-pointer">
              <img
                src={image ? URL.createObjectURL(image) : userData.image}
                alt="profile"
                className="w-40 h-40 rounded-full object-cover border border-white/20"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition duration-200 rounded-full">
                <img src={assets.upload_icon} alt="upload" className="w-6 h-6" />
              </div>
            </div>
            <input 
              onChange={(e) => setImage(e.target.files[0])} 
              type="file" 
              accept="image/*"
              id="image" 
              hidden 
            />
          </label>
        )
        :
        <img src={userData.image} alt="" className="w-40 h-40 rounded-full object-cover border border-white/20" />
      }

            
          </div>
          {
            isEdit
            ? <input
                className="text-center text-2xl font-semibold bg-transparent border-b border-white/30 focus:outline-none"
                value={userData.name}
                onChange={e => setUserData(prev => ({...prev,name:e.target.value}))}
              />
            : <h1 className="text-white text-2xl font-semibold mb-1">{userData.name}</h1>
          }
          
        </div>

        {/* Contact Section */}
        <div className="mb-8">
          <h2 className="text-white/40 uppercase tracking-wider mb-6 text-center">
            Contact Information
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between py-3 border-b border-white/10">
              <span className="text-white/60">Email</span>
              <span className="text-blue-500">{userData.email}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-white/10">
              <span className="text-white/60">Phone</span>
              {
                isEdit
                ? <input type="tel" className="bg-transparent border-b border-white/30 text-right" value={userData.phone} onChange={e => setUserData(prev => ({...prev,phone:e.target.value}))}/>
                : <span className="text-blue-500">{userData.phone}</span>
              }
            </div>
            <div className="flex justify-between py-3 border-b border-white/10">
              <span className="text-white/60">Address</span>
              {
                isEdit
                ? <div className="flex flex-col items-end gap-1">
                    <input
                      className="bg-transparent border-b border-white/30 text-right"
                      value={userData.address?.line1}
                      onChange={(e)=>setUserData(prev => ({
                        ...prev,
                        address:{...prev.address,line1:e.target.value}
                      }))}
                    />
                    <input
                      className="bg-transparent border-b border-white/30 text-right"
                      value={userData.address?.line2}
                      onChange={(e)=>setUserData(prev => ({
                        ...prev,
                        address:{...prev.address,line2:e.target.value}
                      }))}
                    />
                  </div>
                : <span className="text-white text-right">{userData.address?.line1}, {userData.address?.line2}</span>
              }
            </div>
          </div>
        </div>

        {/* Basic Info Section */}
        <div className="mb-12">
          <h2 className="text-white/40 uppercase tracking-wider mb-6">
            Basic Information
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between py-3 border-b border-white/10">
              <span className="text-white/60">Gender</span>
              {
                isEdit
                ? <select className="bg-transparent" value={userData.gender} onChange={(e)=>setUserData(prev=>({...prev,gender:e.target.value}))}>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                : <span className="text-white">{userData.gender}</span>
              }
            </div>
            <div className="flex justify-between py-3 border-b border-white/10">
              <span className="text-white/60">Date of Birth</span>
              {
                isEdit
                ? <input type="date" max={new Date().toISOString().split('T')[0]} className="bg-transparent" value={userData.dob} onChange={e=>setUserData(prev=>({...prev,dob:e.target.value}))}/>
                : <span className="text-white">{userData.dob}</span>
              }
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          {
            isEdit
            ? (
              <>
                <button onClick={()=>setIsEdit(false)} className="flex-1 px-6 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-all duration-200 active:scale-95">
                  Cancel
                </button>
                <button disabled={loading} className="flex-1 px-6 py-3 rounded-lg bg-white text-black hover:bg-white/90 transition-all duration-200 active:scale-95 disabled:opacity-50" onClick={updateUserProfileData}>
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </>
            )
            : <button className="flex-1 px-6 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-all duration-200 active:scale-95" onClick={()=>setIsEdit(true)}>Edit Profile</button>
          }
        </div>
      </div>
    </div>
  )
}

export default MyProfile