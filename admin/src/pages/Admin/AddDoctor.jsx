import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import { toast } from 'react-toastify'
import axios from 'axios'
import { theme } from '../../../theme/theme'

const AddDoctor = () => {

    const [docImg, setDocImg] = useState(null)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [experience, setExperience] = useState('1 Year')
    const [fees, setFees] = useState('')
    const [about, setAbout] = useState('')
    const [speciality, setSpeciality] = useState('General physician')
    const [degree, setDegree] = useState('')
    const [address1, setAddress1] = useState('')
    const [address2, setAddress2] = useState('')

    const { backend_Url, aToken } = useContext(AdminContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault()

        try {

            if (!docImg) {
                return toast.error('Please upload doctor picture')
            }
            const formData = new FormData()
            formData.append('image', docImg)
            formData.append('name', name)
            formData.append('email', email)
            formData.append('password', password)
            formData.append('experience', experience)
            formData.append('fees', fees)
            formData.append('about', about)
            formData.append('speciality', speciality)
            formData.append('degree', degree)
            formData.append('address', JSON.stringify({
                line1: address1,
                line2: address2
            }))

            //console log formData Values
            formData.forEach((value, key) => {
                console.log(`${key}:${value}`);
            })

            const { data } = await axios.post(
                backend_Url + '/api/admin/add-doctor',
                formData,
                { headers: { aToken } }
            )

            if (data.success) {
                toast.success(data.message)

                // RESET FORM
                setDocImg(null)
                setName('')
                setEmail('')
                setPassword('')
                setExperience('1 Year')
                setFees('')
                setAbout('')
                setSpeciality('General physician')
                setDegree('')
                setAddress1('')
                setAddress2('')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.error(error)
            toast.error(error.message || 'Something went wrong')
        }
    }
    return (
        <div className="relative w-full overflow-hidden" style={{background: theme.bg, color: theme.textPrimary}}>
            <form onSubmit={onSubmitHandler} className="relative w-full max-w-7xl mx-auto p-6 md:p-12 text-white">

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* LEFT PANEL - PROFILE */}
                    <div className="backdrop-blur-xl p-6 md:p-7 flex flex-col items-center gap-5 h-fit lg:sticky lg:top-6" style={{background: theme.card, border: theme.border, borderRadius: theme.radiusLg, boxShadow: theme.shadow}}>
                        <h2 className="text-xl font-semibold tracking-wide">Doctor Profile</h2>

                        <label htmlFor="doc-img" className="cursor-pointer group">
                            <img
                                className="w-40 h-40 object-cover rounded-full border-4 border-transparent group-hover:border-cyan-400 transition-all duration-300"
                                src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
                                alt=""
                            />
                        </label>

                        <input onChange={(e) => setDocImg(e.target.files[0])} type="file" id="doc-img" hidden />

                        <p style={{fontSize: theme.fontSize.xs, color: theme.textSecondary, textAlign:"center", marginTop:"-4px"}}>Upload doctor image</p>

                        <div className="w-full space-y-2" style={{background: theme.surface, padding: theme.spacing.md, borderRadius: theme.radius, border: theme.border}}>
                            <p className="flex items-center justify-between gap-3"><span className="text-white/90 font-medium">Name</span><span className="text-white/60 text-right truncate">{name || '—'}</span></p>
                            <p className="flex items-center justify-between gap-3"><span className="text-white/90 font-medium">Email</span><span className="text-white/60 text-right truncate max-w-45">{email || '—'}</span></p>
                            <p className="flex items-center justify-between gap-3"><span className="text-white/90 font-medium">Speciality</span><span className="text-cyan-200 text-right">{speciality}</span></p>
                        </div>

                        <div className="w-full" style={{borderRadius: theme.radius, border: theme.border, background: theme.infoBg, padding: theme.spacing.md}}>
                            <p className="text-[11px] uppercase tracking-wider text-cyan-200/80">Tip</p>
                            <p className="mt-1 text-xs text-white/65">Fill details on the right, this card updates instantly.</p>
                        </div>
                    </div>

                    {/* RIGHT PANEL - FORM */}
                    <div className="lg:col-span-2 backdrop-blur-xl p-6 md:p-10 space-y-10" style={{background: theme.card, border: theme.border, borderRadius: theme.radiusLg, boxShadow: theme.shadow}}>

                        <div>
                            <p className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-200">Admin Panel</p>
                            <h1 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">Add Doctor</h1>
                            <p style={{color: theme.textSecondary, fontSize: theme.fontSize.sm}}>Enter all required details to create a new doctor profile.</p>
                            <div style={{width:"100%", height:"1px", background: theme.divider, marginTop: theme.spacing.sm}}></div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* INPUT BLOCK */}
                            <div className="space-y-4">

                                <input className="modern-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Doctor Name" required />

                                <input className="modern-input" value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Doctor Email" required />

                                <input className="modern-input" value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" required />

                                <select className="modern-input modern-select" value={experience} onChange={(e) => setExperience(e.target.value)}>
                                    <option value="">Experience</option>
                                    <option value="1 Year">1 Year</option>
                                    <option value="2 Years">2 Years</option>
                                    <option value="3 Years">3 Years</option>
                                    <option value="4 Years">4 Years</option>
                                    <option value="5 Years">5 Years</option>
                                    <option value="6 Years">6 Years</option>
                                    <option value="7 Years">7 Years</option>
                                    <option value="8 Years">8 Years</option>
                                    <option value="9 Years">9 Years</option>
                                    <option value="10 Years">10 Years</option>
                                </select>

                                <input className="modern-input" value={fees} onChange={(e) => setFees(e.target.value)} type="number" placeholder="Consultation Fees" required />
                            </div>

                            {/* INPUT BLOCK 2 */}
                            <div className="space-y-4">

                                <select className="modern-input modern-select" value={speciality} onChange={(e) => setSpeciality(e.target.value)}>
                                    <option value="">Speciality</option>
                                    <option value="General physician">General physician</option>
                                    <option value="Gynecologist">Gynecologist</option>
                                    <option value="Dermatologist">Dermatologist</option>
                                    <option value="Pediatricians">Pediatricians</option>
                                    <option value="Neurologist">Neurologist</option>
                                    <option value="Gastroenterologist">Gastroenterologist</option>
                                </select>

                                <input className="modern-input" value={degree} onChange={(e) => setDegree(e.target.value)} placeholder="Education" required />

                                <input className="modern-input" value={address1} onChange={(e) => setAddress1(e.target.value)} placeholder="Address line 1" required />

                                <input className="modern-input" value={address2} onChange={(e) => setAddress2(e.target.value)} placeholder="Address line 2" required />

                            </div>
                        </div>

                        <textarea className="modern-input w-full" value={about} onChange={(e) => setAbout(e.target.value)} placeholder="About Doctor" required style={{height:"110px"}} />

                        <button
                            type="submit"
                            className="w-full py-3 font-semibold tracking-wide"
                            style={{
                              background: theme.buttonPrimary,
                              borderRadius: theme.radius,
                              fontSize: theme.fontSize.lg,
                              transition: theme.transition,
                              boxShadow: theme.shadow
                            }}
                            onMouseEnter={(e)=>e.currentTarget.style.background=theme.buttonPrimaryHover}
                            onMouseLeave={(e)=>e.currentTarget.style.background=theme.buttonPrimary}
                        >
                            Add Doctor
                        </button>

                    </div>
                </div>

                {/* STYLE */}
                <style>
                    {`
            .modern-input {
              width: 100%;
              padding: 14px 16px;
              border-radius: 12px;
              background: rgba(255,255,255,0.04);
              border: 1px solid rgba(255,255,255,0.08);
              outline: none;
              transition: all 0.2s ease;
              font-size: 14px;
              color: #fff;
            }

            .modern-input:hover {
              border-color: rgba(255,255,255,0.2);
            }

            .modern-input:focus {
              border-color: #3b82f6;
              box-shadow: 0 0 0 2px rgba(59,130,246,0.3);
              background: rgba(255,255,255,0.06);
            }

            .modern-select {
              background-color: rgba(15,15,15,0.9);
              color: #fff;
            }

            .modern-select option {
              background: #0f0f0f;
              color: #fff;
            }
          `}
                </style>

            </form>
        </div>
    )
}

export default AddDoctor
