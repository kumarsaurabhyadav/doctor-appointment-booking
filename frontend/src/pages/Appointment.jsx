import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctor from '../components/RelatedDoctor'
import { toast } from 'react-toastify'
import axios from 'axios'

const Appointment = () => {

  const { docId } = useParams()
  const { doctors , backendUrl, token, getDoctorsData } = useContext(AppContext)
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const navigate = useNavigate()
  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')

  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId)
    setDocInfo(docInfo)
  }

  const getAvailableSlots = async () => {
    const slots = []
    const today = new Date()

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today)
      currentDate.setDate(today.getDate() + i)

      const endTime = new Date(today)
      endTime.setDate(today.getDate() + i)
      endTime.setHours(21, 0, 0, 0)

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() >= 10 ? currentDate.getHours() + 1 : 10)
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
      } else {
        currentDate.setHours(10)
        currentDate.setMinutes(0)
      }
      currentDate.setSeconds(0)

      const timeSlots = []

      while (currentDate < endTime) {
        const formattedTime = currentDate.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })

        let day = currentDate.getDate()
        let month = currentDate.getMonth()+1
        let year = currentDate.getFullYear()

        const slotDate = day + "_" + month + "_" + year
        const slotTime = formattedTime

        const isBooked = docInfo?.slots_booked?.[slotDate]?.includes(slotTime)

        timeSlots.push({
          datetime: new Date(currentDate),
          time: formattedTime,
          isBooked: isBooked || false
        })

        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }

      slots.push(timeSlots)
    }

    setDocSlots(slots)
  }

  const bookAppointment = async () => {
    if(!token){
      toast.warn('Login to book appointment')
      return navigate('/login')
    }

    try {

      // 🔄 Refresh latest doctor data before booking
      await fetchDocInfo()

      const date = docSlots[slotIndex][0].datetime

      let day = date.getDate()
      let month = date.getMonth()+1
      let year = date.getFullYear()
      
      const slotDate = day + "_" + month + "_" + year

      // ❌ Prevent double booking (latest check)
      const isAlreadyBooked = docInfo?.slots_booked?.[slotDate]?.includes(slotTime)
      if (isAlreadyBooked) {
        toast.error('Slot already booked by someone else')
        return
      }

      const { data } = await axios.post(
        backendUrl + '/api/user/book-appointment',
        { docId, slotDate, slotTime },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      if (data.success) {
        toast.success(data.message)
        await getDoctorsData()
        await fetchDocInfo()
        await getAvailableSlots()
        navigate('/my-appointments')
      }else{
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message)
      
    }
  }

  useEffect(() => {
    fetchDocInfo()
  }, [doctors, docId])


  useEffect(() => {
    getAvailableSlots()
  }, [docInfo])

  useEffect(() => {
    if (docSlots.length > 0) {
      setSlotIndex(0)
      setSlotTime(docSlots[0][0]?.time || '')
    } else {
      setSlotTime('')
    }
  }, [docSlots])

  if (!docInfo) return null

  return (
    <section className='mt-8 w-full px-4 pb-14 sm:px-6 sm:pb-16 md:mt-10 md:px-8'>
      {/* ----------- Doctor Details ------------ */}
      <div className='w-full'>
        <div className='rounded-3xl bg-linear-to-r from-primary/30 via-indigo-500/20 to-secondary/30 p-px shadow-[0_24px_60px_-30px_rgba(95,111,255,0.8)]'>
          <div className='flex flex-col overflow-hidden rounded-[calc(var(--radius-3xl)-1px)] bg-zinc-950/90 md:flex-row md:items-stretch'>
            <div className='relative w-full overflow-hidden md:w-70 lg:w-[320px]'>
              <div className='absolute inset-0 bg-linear-to-br from-primary/70 via-indigo-500/40 to-secondary/70' />
              <img
                src={docInfo.image}
                alt={docInfo.name}
                className='relative h-full w-full object-cover object-top'
              />
            </div>

            <div className='flex-1 bg-white p-5 text-slate-700 sm:p-6 md:p-7 lg:p-8'>
              {/* ----------- doc info: name, degree, experience ---------- */}
              <h1 className='flex flex-wrap items-center gap-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl'>
                {docInfo.name}
                <img className='h-5 w-5' src={assets.verified_icon} alt='Verified doctor' />
              </h1>

              <div className='mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-600 sm:text-base'>
                <p>
                  {docInfo.degree} - {docInfo.speciality}
                </p>
                <span className='rounded-full border border-slate-300 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 sm:text-sm'>
                  {docInfo.experience}
                </span>
              </div>

              {/* ---------- Doctor About ---------- */}
              <div className='mt-5 rounded-xl border border-slate-200/80 bg-slate-50/90 p-4 sm:p-5'>
                <p className='flex items-center gap-1.5 text-lg font-semibold text-slate-800'>
                  About
                  <img className='h-4 w-4 opacity-80' src={assets.info_icon} alt='Info' />
                </p>
                <p className='mt-2 max-w-none text-sm leading-7 text-slate-600 sm:text-base'>
                  {docInfo.about}
                </p>
              </div>

              <p className='mt-6 inline-flex items-end gap-2 text-2xl font-semibold text-slate-900 sm:text-3xl'>
                Appointment fee:
                <span className='text-primary'>${docInfo.fees}</span>
              </p>
            </div>
          </div>
        </div>

        {/* ------------ Booking slots ------------ */}
        <div className='mt-8 rounded-2xl border border-white/10 bg-zinc-950/70 p-5 shadow-[0_18px_45px_-28px_rgba(95,111,255,0.6)] sm:p-6'>
          <p className='text-lg font-semibold text-white sm:text-xl'>Booking slots</p>
          <p className='mt-1 text-sm text-white/60'>
            Select a day and choose from available timings.
          </p>

          <div className='mt-5 flex gap-3 overflow-x-auto pb-2'>
            {docSlots.map((item, index) => {
              const daySlot = item[0]
              const isActive = slotIndex === index

              return (
                <button
                  key={index}
                  type='button'
                  onClick={() => {
                    setSlotIndex(index)
                    setSlotTime(item[0]?.time || '')
                  }}
                  className={[
                    'min-w-16 rounded-2xl border px-4 py-3 text-center transition-all',
                    isActive
                      ? 'border-primary bg-primary text-white shadow-[0_12px_30px_-18px_rgba(95,111,255,0.9)]'
                      : 'border-white/20 bg-white/5 text-white hover:border-primary/50 hover:bg-primary/15',
                  ].join(' ')}
                >
                  <p className='text-xs font-medium tracking-wide'>
                    {daySlot ? daysOfWeek[daySlot.datetime.getDay()] : 'N/A'}
                  </p>
                  <p className='mt-1 text-lg font-semibold'>{daySlot ? daySlot.datetime.getDate() : '-'}</p>
                  <p className='text-[11px] opacity-80'>
                    {index === 0
                      ? 'Today'
                      : daySlot
                        ? daySlot.datetime.toLocaleDateString([], { month: 'short' })
                        : ''}
                  </p>
                </button>
              )
            })}
          </div>

          <div className='mt-5'>
            <p className='mb-3 text-sm font-medium text-white/75'>
              {slotIndex === 0 ? "Today's available timings" : 'Available timings'}
            </p>

            <div className='flex flex-wrap gap-2.5'>
              {docSlots[slotIndex]?.length > 0 ? (
                docSlots[slotIndex].map((item, index) => (
                  <button
                    key={index}
                    type='button'
                    disabled={item.isBooked}
                    onClick={() => !item.isBooked && setSlotTime(item.time)}
                    className={[
                      'rounded-full border px-4 py-2 text-sm transition-all',
                      item.isBooked
                        ? 'border-yellow-400/40 bg-yellow-400/10 text-yellow-200 cursor-not-allowed'
                        : slotTime === item.time
                          ? 'border-primary bg-primary text-white'
                          : 'border-white/20 bg-white/5 text-white/85 hover:border-primary/50 hover:bg-primary/15',
                    ].join(' ')}
                  >
                    {item.isBooked ? `Booked • ${item.time.toLowerCase()}` : item.time.toLowerCase()}
                  </button>
                ))
              ) : (
                <p className='text-sm text-white/60'>No slots available for this day.</p>
              )}
            </div>
          </div>

          <button
            onClick={bookAppointment}
            type='button'
            disabled={!slotTime}
            className='mt-6 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50'
          >
            Book an appointment
          </button>
        </div>
        {/* --------Listing Related Doctor---------- */}
        <RelatedDoctor docId = {docId} speciality = {docInfo.speciality}/>
      </div>
    </section>
  )
}

export default Appointment 