import React from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'
import { assets } from '../../assets/assets'
import { useState } from 'react'
import { toast } from 'react-toastify'

import ActionButton from '../../components/common/ActionButton'
import { theme } from '../../../theme/theme'

const Dashboard = () => {

  const { aToken, getDashData, cancelAppointment, dashData } = useContext(AdminContext)
  const [showModal, setShowModal] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    if (aToken) {
      getDashData()
    }
  }, [aToken])


  return dashData && (
    <div className="w-full min-h-screen px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-8" style={{ background: theme.bg, color: theme.textPrimary }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-6 sm:mb-8">
        {/* Doctors Card */}
        <div
          className="flex items-center justify-between p-4 sm:p-5 rounded-xl cursor-pointer"
          style={{
            background: theme.card,
            border: theme.border,
            borderRadius: theme.radiusLg,
            boxShadow: theme.shadow,
            transition: theme.transition
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = theme.shadowLg;
            e.currentTarget.style.background = theme.cardHover;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = theme.shadow;
            e.currentTarget.style.background = theme.card;
          }}
        >
          <div>
            <p style={{ color: theme.textMuted, fontSize: theme.fontSize.sm }}>
              Doctors
            </p>
            <p
              style={{
                fontSize: "28px",
                fontWeight: theme.fontWeight.bold,
                marginTop: "6px"
              }}
            >
              {dashData.doctor}
            </p>
          </div>

          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: theme.surface,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: theme.border
            }}
          >
            <img src={assets.doctor_icon} className="w-6 opacity-90" />
          </div>
        </div>

        {/* Appointments Card */}
        <div
          className="flex items-center justify-between p-4 sm:p-5 rounded-xl cursor-pointer"
          style={{
            background: theme.card,
            border: theme.border,
            borderRadius: theme.radiusLg,
            boxShadow: theme.shadow,
            transition: theme.transition
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = theme.shadowLg;
            e.currentTarget.style.background = theme.cardHover;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = theme.shadow;
            e.currentTarget.style.background = theme.card;
          }}
        >
          <div>
            <p style={{ color: theme.textMuted, fontSize: theme.fontSize.sm }}>
              Appointments
            </p>
            <p
              style={{
                fontSize: "28px",
                fontWeight: theme.fontWeight.bold,
                marginTop: "6px"
              }}
            >
              {dashData.appointments}
            </p>
          </div>

          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: theme.surface,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: theme.border
            }}
          >
            <img src={assets.appointments_icon} className="w-6 opacity-90" />
          </div>
        </div>

        {/* Patients Card */}
        <div
          className="flex items-center justify-between p-4 sm:p-5 rounded-xl cursor-pointer"
          style={{
            background: theme.card,
            border: theme.border,
            borderRadius: theme.radiusLg,
            boxShadow: theme.shadow,
            transition: theme.transition
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = theme.shadowLg;
            e.currentTarget.style.background = theme.cardHover;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = theme.shadow;
            e.currentTarget.style.background = theme.card;
          }}
        >
          <div>
            <p style={{ color: theme.textMuted, fontSize: theme.fontSize.sm }}>
              Patients
            </p>
            <p
              style={{
                fontSize: "28px",
                fontWeight: theme.fontWeight.bold,
                marginTop: "6px"
              }}
            >
              {dashData.patients}
            </p>
          </div>

          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "12px",
              background: theme.surface,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: theme.border
            }}
          >
            <img src={assets.patients_icon} className="w-6 opacity-90" />
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-6 rounded-2xl shadow-lg" style={{ background: theme.card, border: theme.border }}>
        <div className="flex items-center gap-2 mb-4">
          <img src={assets.list_icon} alt="" className="w-5" />
          <p className="text-lg font-semibold">Latest Booking</p>
        </div>
        <div>
          {
            dashData.latestAppointments.map((item, index) => (
              <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-xl mb-3 gap-2 sm:gap-0 transition duration-200" style={{ background: theme.card, border: theme.border }} onMouseEnter={(e) => e.currentTarget.style.background = theme.rowHover} onMouseLeave={(e) => e.currentTarget.style.background = theme.card}>
                <img src={item.docData.image} alt="" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2" style={{ border: theme.borderLight }} />
                <div className="flex-1 ml-3">
                  <p className="font-semibold text-white text-sm sm:text-base">{item.docData.name}</p>
                  <p className="text-xs" style={{ color: theme.textMuted }}>
                    {(() => {
                      if (!item.slotDate) return '-';
                      const cleanDate = item.slotDate.replaceAll('_', '/');
                      const d = new Date(cleanDate);
                      return isNaN(d) ? cleanDate : d.toLocaleDateString('en-GB');
                    })()}
                  </p>
                </div>
                <div className="self-end sm:self-auto">
                  {
                    item.isCompleted ? (
                      <p style={{ color: theme.success, fontSize: "13px", fontWeight: "500" }}>
                        Completed
                      </p>
                    ) : item.cancelled ? (
                      <p style={{ color: theme.danger, fontSize: "13px", fontWeight: "500" }}>
                        Cancelled
                      </p>
                    ) : (
                      <ActionButton
                        type="cancel"
                        onClick={() => {
                          setSelectedId(item._id)
                          setShowModal(true)
                        }}
                      />
                    )
                  }
                </div>
              </div>
            ))
          }
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="p-6 rounded-2xl w-[90%] sm:w-[320px] text-center shadow-2xl" style={{ background: theme.card, border: theme.border }}>
            <h3 className="mb-2 font-semibold">Cancel Appointment?</h3>
            <p className="text-sm mb-5" style={{ color: theme.textSecondary }}>
              Are you sure you want to cancel this appointment?
            </p>

            <div className="flex gap-3 justify-center">
              <button
                className="px-4 py-2 rounded-md hover:bg-[#111827] transition"
                onClick={() => setShowModal(false)}
                style={{ background: theme.cardHover, border: theme.border, color: theme.textPrimary }}
              >
                No
              </button>

              <button
                className="px-4 py-2 rounded-md hover:bg-red-600 transition shadow"
                onClick={async () => {
                  if (!selectedId) return

                  try {
                    await cancelAppointment(selectedId)
                    toast.success("Appointment Cancelled")
                    getDashData()
                  } catch (error) {
                    toast.error("Failed to cancel")
                  }

                  setShowModal(false)
                }}
                style={{ background: theme.danger }}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )
      }
    </div>
  )
}

export default Dashboard