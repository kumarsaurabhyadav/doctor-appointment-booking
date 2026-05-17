import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { MapPin, Calendar, Clock, CreditCard, X } from 'lucide-react';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom'

const MyAppointment = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);
  const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  const navigate = useNavigate()

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split('_')
    return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
  }

  const [appointments, setAppointments] = useState([])
  const [confirmId, setConfirmId] = useState(null)
  const [loadingId, setLoadingId] = useState(null)

  const getUserAppointment = async () => {
    try {

      const { data } = await axios.get(backendUrl + '/api/user/appointments', {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (data.success) {
        setAppointments(data.appointments.reverse())
        console.log(data.appointments);

      }
    } catch (error) {
      console.log(error);
      toast.error(error.message)

    }
  }

  const cancelAppointment = async (appointmentId) => {

    try {

      const { data } = await axios.post(
        backendUrl + '/api/user/cancel-appointment',
        { appointmentId },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      if (data.success) {
        toast.success(data.message)
        getUserAppointment()
        getDoctorsData()
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }
  }

  const initPay = (order) => {

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Appointment Payment',
      description: 'Appointment Payment',
      order_id: order.id,
      receipt: order.reciept,
      handler: async (response) => {
        console.log(response);

        try {

          const { data } = await axios.post(
            backendUrl + '/api/user/verifyRazorpay',
            response,
            { headers: { Authorization: `Bearer ${token}` } }
          )
          if (data.success) {
            toast.success("Payment successful 🎉")
            getUserAppointment()
            navigate('/my-appointments')
          }
        } catch (error) {
          console.log(error);
          toast.error(error.message)
        }
      }
    }

    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const appointmentRazorpay = async (appointmentId) => {

    try {

      const { data } = await axios.post(
        backendUrl + '/api/user/payment-razorpay',
        { appointmentId },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (data.success) {
        initPay(data.order)
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message)
    }

  }

  useEffect(() => {
    if (token) {
      getUserAppointment()
    }
  }, [token])

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-white mb-2 text-3xl font-semibold">My Appointments</h1>
        <p className="text-white/50">Manage your upcoming medical appointments</p>
      </div>

      {/* Appointments Grid */}
      {appointments.length === 0 ? (
        <div className="text-center text-white/50 mt-20">
          No appointments booked yet 😕
        </div>
      ) : (
        <div className="grid gap-8">
        {appointments.map((item) => (
          <div
            key={item._id}
            className="group bg-linear-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-10 hover:border-white/40 transition-all duration-300 hover:shadow-xl hover:shadow-white/10"
          >
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              {/* Doctor Image */}
              <div className="shrink-0">
                <div className="relative">
                  <img
                    src={item.docData.image}
                    alt={item.docData?.name}
                    className="w-48 h-48 rounded-xl object-cover border-2 border-white/20 group-hover:border-white/40 transition-all duration-300"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-black"></div>
                </div>
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                {/* Doctor Info */}
                <div className="mb-6">
                  <h2 className="text-white text-xl font-medium mb-2">{item.docData.name}</h2>
                  <p className="text-blue-400 inline-block px-3 py-1 bg-blue-500/20 rounded-full border border-blue-500/30 text-sm">
                    {item.docData.speciality}
                  </p>
                </div>

                {/* Info Grid */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {/* Address */}
                  <div className="flex gap-3">
                    <MapPin className="text-white/40 shrink-0 mt-1" size={20} />
                    <div className="text-white/90 text-sm">
                      {item?.docData?.address
                        ? item.docData.address.split(',').map((line, i) => (
                          <p key={i} className="leading-tight">{line.trim()}</p>
                        ))
                        : 'Address not available'}
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="flex gap-3">
                    <Calendar className="text-white/40 shrink-0 mt-1" size={20} />
                    <div>
                      <p className="text-white/50 mb-1 text-sm">Date & Time</p>
                      <div className="flex items-center gap-2 text-white/90 text-sm">
                        <span>{slotDateFormat(item.slotDate)}</span>
                        <span className="text-white/30">|</span>
                        <Clock size={16} className="text-white/40" />
                        <span>{item.slotTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 mt-6">
                  {!item.cancelled && item.isCompleted && (
                    <span className="inline-block mb-3 px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      Appointment Completed
                    </span>
                  )}
                  {!item.cancelled && !item.isCompleted && item.payment && (
                    <span className="inline-block mb-3 px-3 py-1 text-xs rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                      Payment Successful
                    </span>
                  )}
                  {!item.cancelled && !item.isCompleted && !item.payment && (
                    <button
                      onClick={async () => {
                        setLoadingId(item._id)
                        await appointmentRazorpay(item._id)
                        setLoadingId(null)
                      }}
                      disabled={loadingId === item._id}
                      className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black hover:bg-white/90 transition-all hover:scale-105 active:scale-95 text-sm font-medium disabled:opacity-60"
                    >
                      <CreditCard size={18} />
                      {loadingId === item._id ? "Processing..." : "Pay Online"}
                    </button>
                  )}

                  {!item.cancelled && !item.isCompleted && !item.payment && <button
                    onClick={() => setConfirmId(item._id)}
                    className="flex items-center gap-2 px-6 py-3 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all hover:border-red-500/50 text-sm font-medium"
                  >
                    <X size={18} />
                    Cancel Appointment
                  </button>
                  }
                  {item.cancelled && (
                    <button className="flex items-center gap-2 px-6 py-3 rounded-lg border border-red-500/30 text-red-400 opacity-60 cursor-not-allowed">
                      Appointment cancelled
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      )}
      {/* Custom Confirm Modal */}
      {confirmId && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm animate-fadeIn"
          onClick={() => setConfirmId(null)}
          tabIndex={-1}
          onKeyDown={e => {
            if (e.key === 'Escape') setConfirmId(null);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 w-100 text-center transform scale-95 animate-scaleIn"
          >
            <h3 className="text-white text-xl font-semibold mb-4">Cancel Appointment?</h3>
            <p className="text-white/60 text-base mb-8">Are you sure you want to cancel this appointment?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setConfirmId(null)}
                className="px-5 py-2.5 rounded-lg border border-white/30 text-white hover:bg-white/10 transition-all hover:scale-105"
              >
                No
              </button>
              <button
                onClick={() => {
                  cancelAppointment(confirmId)
                  setConfirmId(null)
                }}
                className="px-5 py-2.5 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-all hover:scale-105"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAppointment;