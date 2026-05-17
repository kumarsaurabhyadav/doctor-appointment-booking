import React, { useState } from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useEffect } from 'react'
import { assets } from '../../assets/assets'
import { toast } from 'react-toastify'
import ActionButton from '../../components/common/ActionButton'
import { theme } from '../../../theme/theme'

const AllAppointment = () => {

  const { aToken, appointments, getAllAppointments, cancelAppointment } = useContext(AdminContext)
  const [showModal, setShowModal] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    if (aToken) {
      getAllAppointments()
    }
  }, [aToken])

  const calculateAge = (dob) => {
    if (!dob) return "-";
    const birth = new Date(dob);
    const diff = Date.now() - birth.getTime();
    const ageDt = new Date(diff);
    return Math.abs(ageDt.getUTCFullYear() - 1970);
  }

  const formatDate = (timestamp) => {
    if (!timestamp) return "-";
    const d = new Date(timestamp);
    return d.toLocaleDateString() + " " + d.toLocaleTimeString();
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: theme.bg, color: theme.textPrimary, fontFamily: "system-ui" }}>

      {/* Sidebar */}


      {/* Main */}
      <div style={{ flex: 1, padding: "25px" }}>

        <h2 style={{ fontSize: "22px", fontWeight: "600", marginBottom: "20px" }}>Appointments Overview</h2>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "15px", marginBottom: "25px" }}>

          <div style={{ background: theme.card, padding: "18px", borderRadius: theme.radius, border: theme.border }}>
            <p style={{ color: theme.textSecondary, fontSize: "13px" }}>Total Appointments</p>
            <h3 style={{ fontSize: "22px", marginTop: "5px" }}>{appointments.length}</h3>
          </div>

          <div style={{ background: theme.card, padding: "18px", borderRadius: theme.radius, border: theme.border }}>
            <p style={{ color: theme.textSecondary, fontSize: "13px" }}>Revenue</p>
            <h3 style={{ fontSize: "22px", marginTop: "5px" }}>₹{appointments.reduce((s, a) => s + a.amount, 0)}</h3>
          </div>

          <div style={{ background: theme.card, padding: "18px", borderRadius: theme.radius, border: theme.border }}>
            <p style={{ color: theme.textSecondary, fontSize: "13px" }}>Doctors</p>
            <h3 style={{ fontSize: "22px", marginTop: "5px" }}>{new Set(appointments.map(a => a.docData?.name)).size}</h3>
          </div>

        </div>

        {/* Table */}
        <div style={{ background: theme.card, borderRadius: theme.radius, border: theme.border, overflow: "hidden" }}>

          <div style={{ display: "grid", gridTemplateColumns: "40px 1.5fr 80px 200px 1.5fr 80px 120px", padding: "12px", fontSize: "13px", color: theme.textMuted, borderBottom: theme.border }}>
            <p>#</p>
            <p>Patient</p>
            <p>Age</p>
            <p>Date</p>
            <p>Doctor</p>
            <p>Fees</p>
            <p>Action</p>
          </div>

          {appointments.map((item, index) => (
            <div key={index}
              style={{
                display: "grid",
                gridTemplateColumns: "40px 1.5fr 80px 200px 1.5fr 80px 120px",
                padding: "12px",
                alignItems: "center",
                borderBottom: theme.border,
                transition: "0.2s"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = theme.rowHover}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            >

              <p>{index + 1}</p>

              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <img src={item?.userData?.image} style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <p style={{ fontSize: "14px" }}>{item?.userData?.name}</p>
                  <p style={{ fontSize: "11px", color: theme.textMuted }}>{item?.userData?.email}</p>
                </div>
              </div>

              <p>{calculateAge(item?.userData?.dob)}</p>
              <p style={{ fontSize: "13px", color: theme.textSecondary }}>{formatDate(item?.date)}</p>

              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <img src={item?.docData?.image} style={{ width: "36px", height: "36px", borderRadius: "50%" }} />
                <p>{item?.docData?.name}</p>
              </div>

              <p>₹{item.amount}</p>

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
          ))}

        </div>

      </div>

      {showModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: theme.card,
            padding: "25px",
            borderRadius: "12px",
            width: "300px",
            textAlign: "center",
            border: theme.border
          }}>
            <h3 style={{ marginBottom: "10px" }}>Cancel Appointment?</h3>
            <p style={{ fontSize: "13px", color: theme.textSecondary, marginBottom: "20px" }}>
              Are you sure you want to cancel this appointment?
            </p>

            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                style={{
                  padding: "8px 14px",
                  background: theme.cardHover,
                  color: theme.textPrimary,
                  border: "none",
                  borderRadius: theme.radius,
                  cursor: "pointer"
                }}
                onClick={() => setShowModal(false)}
              >
                No
              </button>

              <button
                style={{
                  padding: "8px 14px",
                  background: theme.danger,
                  color: "#fff",
                  border: "none",
                  borderRadius: theme.radius,
                  cursor: "pointer"
                }}
                onClick={async () => {
                  if (!selectedId) return;

                  try {
                    await cancelAppointment(selectedId);
                    toast.success("Appointment Cancelled");
                    getAllAppointments();
                  } catch (error) {
                    toast.error("Failed to cancel");
                  }

                  setShowModal(false);
                }}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default AllAppointment