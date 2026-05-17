import { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { theme } from '../../../theme/theme'
import { assets } from '../../assets/assets'

const DoctorDashboard = () => {
  const { dToken, dashData, getDashData } = useContext(DoctorContext)

  useEffect(() => {
    if (dToken) { 
      getDashData()
    }
  }, [dToken])
  return dashData && (
    <div className="w-full flex-1 min-h-screen px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-8" style={{background: theme.bg, color: theme.textPrimary}}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-6 sm:mb-8">
        {/* Earnings Card */}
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
              Earnings
            </p>
            <p
              style={{
                fontSize: "28px",
                fontWeight: theme.fontWeight.bold,
                marginTop: "6px"
              }}
            >
              ₹{dashData.earnings || 0}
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
            <img src={assets.earning_icon} className="w-6 opacity-90" />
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
      <div className="p-4 sm:p-6 rounded-2xl shadow-lg" style={{background: theme.card, border: theme.border}}>
        <div className="flex items-center gap-2 mb-4">
          <img src={assets.list_icon} alt="" className="w-5" />
          <p className="text-lg font-semibold">Latest Booking</p>
        </div>
        <div>
          {
            dashData.latestAppointments.map((item , index)=>(
              <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-xl mb-3 gap-2 sm:gap-0 transition duration-200" style={{background: theme.card, border: theme.border}} onMouseEnter={(e)=>e.currentTarget.style.background=theme.rowHover} onMouseLeave={(e)=>e.currentTarget.style.background=theme.card}>
                <img src={item.userData?.image} alt="" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2" style={{border: theme.borderLight}} />
                <div className="flex-1 ml-3">
                  <p className="font-semibold text-white text-sm sm:text-base">{item.userData?.name}</p>
                  <p className="text-xs" style={{color: theme.textMuted}}>
                    {item.slotDate ? item.slotDate.replaceAll('_','/') : '-'}
                  </p>
                  <p className="text-xs" style={{color: theme.textMuted}}>
                    {item.slotTime}
                  </p>
                </div>
                <div className="self-end sm:self-auto">
                {
                  item.cancelled
                    ? <span style={{ color: "#ff4d4f", fontWeight: "600" }}>Cancelled</span>
                    : item.isCompleted
                    ? <span style={{ color: "#52c41a", fontWeight: "600" }}>Completed</span>
                    : <span style={{ color: "#faad14", fontWeight: "600" }}>Upcoming</span>
                }
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard