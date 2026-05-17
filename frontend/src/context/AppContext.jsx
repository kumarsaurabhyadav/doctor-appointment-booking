import { createContext, useEffect, useState } from "react";
import axios from 'axios'
import { toast} from 'react-toastify'


export const AppContext = createContext()

const AppContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [doctors, setDoctors] = useState([])
    const [token, setToken] = useState(() => localStorage.getItem('token') || null)
    const [userData, setUserData] = useState(false)
    const [isAuthLoading, setIsAuthLoading] = useState(Boolean(localStorage.getItem('token')))

    const getDoctorsData = async () => {
        try {
            
            const {data} = await axios.get(backendUrl + '/api/doctor/list')
            if(data.success){
                setDoctors(data.doctors)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message)
            
        }
    }

    const handleInvalidAuthError = (message) => {
        const normalized = (message || '').toLowerCase()
        const invalidAuthReasons = [
            'invalid signature',
            'jwt malformed',
            'jwt expired',
            'invalid token',
            'jwt must be provided',
            'not authorized',
            'jwt audience invalid',
            'jwt issuer invalid',
        ]

        if (invalidAuthReasons.some((reason) => normalized.includes(reason))) {
            setToken(null)
            setUserData(false)
            return true
        }

        return false
    }

    const loadUserProfileData = async () => {
        if (!token) {
            setIsAuthLoading(false)
            return
        }

        setIsAuthLoading(true)

        try {
            const { data } = await axios.get(backendUrl + '/api/user/get-profile', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            if (data.success) {
                setUserData(data.userData)
            } else {
                if (!handleInvalidAuthError(data.message)) {
                    toast.error(data.message)
                }
            }
        } catch (error) {
            console.log(error)
            const message = error.response?.data?.message || error.message
            toast.error(message)

            handleInvalidAuthError(message)
        } finally {
            setIsAuthLoading(false)
        }
    }

    const logout = () => {
        setToken(null)
        setUserData(false)
    }

    const value = {
        doctors,
        getDoctorsData,
        token,
        setToken,
        backendUrl,
        userData,
        setUserData,
        loadUserProfileData,
        logout,
        isAuthLoading,
    }

    useEffect(() => {
        getDoctorsData()
    }, [])

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common.Authorization = `Bearer ${token}`
            localStorage.setItem('token', token)
            loadUserProfileData()
        } else {
            delete axios.defaults.headers.common.Authorization
            localStorage.removeItem('token')
            setUserData(false)
            setIsAuthLoading(false)
        }
    }, [token])
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider