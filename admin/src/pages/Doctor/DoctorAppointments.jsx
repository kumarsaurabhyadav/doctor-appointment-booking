import React from 'react'
import { useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'
import ActionButton from '../../components/common/ActionButton'
import { theme } from '../../../theme/theme'


const DoctorAppointments = () => {
  const { dToken, appointments, getAppointments,completeAppointment,cancelAppointment } = useContext(DoctorContext)
  const { calculateAge, slotDateFormat } = useContext(AppContext)
 

  useEffect(() => {

    if (dToken) {
      getAppointments()
    }

  }, [dToken])

  return (
    <div style={{ padding: "24px", color: theme.textPrimary, background: theme.bg, minHeight: "100vh" }}>

      <div style={{ background: theme.card, backdropFilter: "blur(10px)", borderRadius: "14px", overflow: "hidden", border: theme.border }}>

        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "0.5fr 2fr 1fr 1fr 2fr 1fr 1fr", padding: "14px", background: "rgba(255,255,255,0.05)", fontWeight: "600", fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.5px", color: theme.textSecondary }}>
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {/* Rows */}
        {
          appointments.reverse().map((item, index) => (
            <div key={index}
              style={{
                display: "grid",
                gridTemplateColumns: "0.5fr 2fr 1fr 1fr 2fr 1fr 1fr",
                padding: "12px",
                alignItems: "center",
                borderTop: theme.border,
                transition: "all 0.2s ease",
                boxShadow: "inset 0 -1px 0 #1f1f1f"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = theme.rowHover
                e.currentTarget.style.transform = "scale(1.01)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent"
                e.currentTarget.style.transform = "scale(1)"
              }}
            >
              <p>{index + 1}</p>

              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <img src={item.userData.image} alt="" style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover", border: theme.borderLight }} />
                <p style={{ fontWeight: "500" }}>{item.userData.name}</p>
              </div>

              <p style={{
                padding: "4px 10px",
                borderRadius: "20px",
                fontSize: "12px",
                width: "fit-content",
                background: item.payment ? theme.successBg : theme.warningBg,
                color: item.payment ? theme.success : theme.warning
              }}>
                {item.payment ? 'Online' : 'CASH'}
              </p>

              <p>{calculateAge(item.userData.dob)}</p>

              <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>

              <p style={{ fontWeight: "600", color: theme.textPrimary }}>₹{item.amount}</p>

              {
                item.cancelled
                ?<span style={{ color: "#ff4d4f", fontWeight: "600" }}>Cancelled</span>
                : item.isCompleted
                ?<span style={{ color: "#52c41a", fontWeight: "600" }}>Completed</span>
                :
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <ActionButton
                  type="cancel"
                  onClick={() => { cancelAppointment(item._id) }}
                />
                <ActionButton type="success" onClick={()=>{completeAppointment(item._id)}} />
              </div>

              }
              
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default DoctorAppointments