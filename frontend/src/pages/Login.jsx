import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {

  const { backendUrl, token, setToken, userData, isAuthLoading } = useContext(AppContext)

  const navigate = useNavigate()

  const [state, setState] = useState('Sign Up')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      
      if(state === 'Sign Up'){
        const {data} =  await axios.post(backendUrl + '/api/user/register', {name, email, password})
        if(data.success){
          setToken(data.token)
        }else{
          toast.error(data.message)
        }
      }else{
        const {data} =  await axios.post(backendUrl + '/api/user/login', { email, password})
        if(data.success){
          setToken(data.token)
        }else{
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    if (token && userData && !isAuthLoading) {
      navigate('/')
    }
  }, [token, userData, isAuthLoading])

  return (
    <section className='min-h-[calc(100dvh-8rem)] w-full mt-14 px-4 py-10 sm:px-6 md:px-10 lg:px-14 xl:px-16 2xl:px-20'>
      <div className='mx-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/70 backdrop-blur-xl shadow-[0_24px_60px_-30px_rgba(95,111,255,0.45)]'>
  
        {/* Form panel */}
        <form onSubmit={onSubmitHandler} className='flex items-center justify-center p-8 sm:p-10 md:p-12'>
          <div className='w-full max-w-sm'>
            <p className='text-xs flex justify-center font-semibold uppercase tracking-[0.35em] text-primary/90'>Prescripto</p>
            <h1 className='mt-3 flex justify-center text-3xl font-semibold tracking-tight text-white sm:text-4xl'>
              {state === 'Sign Up' ? 'Create account' : 'Login'}
            </h1>
            <p className='mt-3 text-center text-sm leading-relaxed text-white/60 sm:text-base'>
              Please {state === 'Sign Up' ? 'sign up' : 'login'} to book an appointment.
            </p>

            <div className='mt-7 space-y-4'>
              {state === 'Sign Up' && (
                <div>
                  <label className='mb-1.5 block text-sm font-medium text-white/80'>Full name</label>
                  <input
                    type='text'
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    required
                    className='w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-primary focus:bg-white/10 focus:ring-2 focus:ring-primary/40'
                    placeholder='Enter your full name'
                  />
                </div>
              )}

              <div>
                <label className='mb-1.5 block text-sm font-medium text-white/80'>Email</label>
                <input
                  type='email'
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  required
                  className='w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-primary focus:bg-white/10 focus:ring-2 focus:ring-primary/40'
                  placeholder='Enter your email'
                />
              </div>

              <div>
                <label className='mb-1.5 block text-sm font-medium text-white/80'>Password</label>
                <input
                  type='password'
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  required
                  className='w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-primary focus:bg-white/10 focus:ring-2 focus:ring-primary/40'
                  placeholder='Enter your password'
                />
              </div>
            </div>

            <button
              type='submit'
              className='mt-7 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/40 transition hover:bg-primary/90 hover:shadow-primary/60'
            >
              {state === 'Sign Up' ? 'Create account' : 'Login'}
            </button>

            {state === 'Sign Up' ? (
              <p className='mt-4 text-sm text-white/65'>
                Already have an account?{' '}
                <button
                  type='button'
                  onClick={() => setState('Login')}
                  className='font-semibold text-primary transition hover:text-primary/80'
                >
                  Login here
                </button>
              </p>
            ) : (
              <p className='mt-4 text-sm text-white/65'>
                Create a new account?{' '}
                <button
                  type='button'
                  onClick={() => setState('Sign Up')}
                  className='font-semibold text-primary transition hover:text-primary/80'
                >
                  Click here
                </button>
              </p>
            )}

            <p className='mt-6 text-xs text-white/40'>
              By continuing, you agree to our{' '}
              <Link to='/about' className='underline underline-offset-2 hover:text-white/70'>
                terms
              </Link>{' '}
              and privacy policy.
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Login