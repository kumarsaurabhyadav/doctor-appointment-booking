import React, { useContext, useState } from 'react'
import { AdminContext } from '../context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { DoctorContext } from '../context/DoctorContext'

const Login = () => {

    const [state, setState] = useState('Admin')
    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { setAToken, backend_Url } = useContext(AdminContext)
    const { setDToken } = useContext(DoctorContext)
    const navigate = useNavigate()

    const onSubmitHandler = async (event) => {
        event.preventDefault()
        setIsSubmitting(true)

        try {
            if (state === 'Admin') {

                const { data } = await axios.post(backend_Url + '/api/admin/login', { email, password })
                if (data.success) {
                    localStorage.removeItem('dToken')
                    localStorage.setItem('aToken', data.token)
                    setDToken('')
                    setAToken(data.token)
                    toast.success('Login successful')

                    navigate('/admin-dashboard')
                } else {
                    toast.error(data.message)
                }

            } else {

                const { data } = await axios.post(backend_Url + '/api/doctor/login', { email, password })

                if (data.success) {
                    localStorage.removeItem('aToken')
                    localStorage.setItem('dToken', data.token)
                    setAToken('')
                    setDToken(data.token)
                    toast.success('Login successful')

                    navigate('/doctor-dashboard')

                } else {
                    toast.error(data.message)
                }

            }

        } catch (error) {
            toast.error(error?.response?.data?.message || error.message || 'Something went wrong')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">
            <div className="pointer-events-none absolute -top-28 -left-16 h-72 w-72 rounded-full bg-blue-600/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -right-12 h-72 w-72 rounded-full bg-violet-600/30 blur-3xl" />

            <form onSubmit={onSubmitHandler} className="relative w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">

                <p className="text-center text-sm font-medium tracking-[0.2em] text-blue-300">ADMIN PANEL</p>
                <p className="mt-2 text-center text-3xl font-bold text-white">
                    Welcome Back
                </p>
                <p className="mt-2 mb-6 text-center text-sm text-gray-300">
                    Sign in as <span className="font-semibold text-blue-300">{state}</span> to continue
                </p>

                <div className="mb-4">
                    <p className="mb-1 text-sm text-gray-300">Email</p>
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        type="email"
                        required
                        placeholder="Enter your email"
                        className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-white placeholder-gray-400 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
                    />
                </div>

                <div className="mb-4 relative">
                    <p className="mb-1 text-sm text-gray-300">Password</p>
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        type={showPassword ? 'text' : 'password'}
                        required
                        placeholder="Enter your password"
                        className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 pr-16 text-white placeholder-gray-400 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/30"
                    />
                    <span
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-9 cursor-pointer text-xs font-medium text-blue-300 hover:text-blue-200"
                    >
                        {showPassword ? 'Hide' : 'Show'}
                    </span>
                </div>

                <button
                    disabled={isSubmitting}
                    className="mt-2 w-full rounded-xl bg-linear-to-r from-blue-500 to-violet-600 py-2.5 font-semibold text-white shadow-lg shadow-blue-700/30 transition hover:from-blue-600 hover:to-violet-700 disabled:cursor-not-allowed disabled:opacity-70"
                    type='submit'
                >
                    {isSubmitting ? 'Signing in...' : 'Login'}
                </button>
                {
                    state === 'Admin'
                        ? (
                            <p className="mt-5 text-center text-sm text-gray-300">
                                Doctor Login?
                                <span
                                    onClick={() => setState('Doctor')}
                                    className="ml-1 cursor-pointer font-medium text-blue-300 hover:underline"
                                >
                                    Click here
                                </span>
                            </p>
                        ) : (
                            <p className="mt-5 text-center text-sm text-gray-300">
                                Admin Login?
                                <span
                                    onClick={() => setState('Admin')}
                                    className="ml-1 cursor-pointer font-medium text-blue-300 hover:underline"
                                >
                                    Click here
                                </span>
                            </p>
                        )
                }
            </form>
        </div>
    )
}

export default Login
