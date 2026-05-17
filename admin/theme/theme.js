export const theme = {
  // =========================
  // Backgrounds
  // =========================
  bg: "linear-gradient(145deg, #0f0f0f, #050505)",
  surface: "#0b0b0b",
  card: "rgba(255,255,255,0.03)",
  cardHover: "#1a1a1a",
  rowHover: "#181818",
  overlay: "rgba(0,0,0,0.6)",
  backdropBlur: "blur(6px)",

  // =========================
  // Borders & Shadows
  // =========================
  border: "1px solid rgba(255,255,255,0.05)",
  borderLight: "1px solid rgba(255,255,255,0.1)",
  divider: "1px solid rgba(255,255,255,0.06)",
  shadowSm: "0 2px 10px rgba(0,0,0,0.4)",
  shadow: "0 4px 20px rgba(0,0,0,0.6)",
  shadowLg: "0 10px 40px rgba(0,0,0,0.8)",

  // =========================
  // Text
  // =========================
  textPrimary: "#ffffff",
  textSecondary: "#aaaaaa",
  textMuted: "#777777",
  textDisabled: "#555555",

  // =========================
  // Status Colors
  // =========================
  success: "#22c55e",
  successBg: "rgba(34,197,94,0.1)",
  danger: "#ef4444",
  dangerBg: "rgba(239,68,68,0.1)",
  warning: "#facc15",
  warningBg: "rgba(250,204,21,0.1)",
  info: "#3b82f6",
  infoBg: "rgba(59,130,246,0.1)",

  // =========================
  // Buttons
  // =========================
  buttonPrimary: "#2563eb",
  buttonPrimaryHover: "#1d4ed8",
  buttonPrimaryActive: "#1e40af",
  buttonDangerHover: "#dc2626",
  buttonSuccessHover: "#16a34a",

  // =========================
  // Inputs
  // =========================
  inputBg: "#0f0f0f",
  inputBorder: "1px solid rgba(255,255,255,0.08)",
  inputFocus: "1px solid #2563eb",
  inputPlaceholder: "#666666",

  // =========================
  // Spacing (design system)
  // =========================
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    xxl: "28px"
  },

  // =========================
  // Radius
  // =========================
  radius: "10px",
  radiusSm: "6px",
  radiusLg: "16px",
  radiusFull: "999px",

  // =========================
  // Typography
  // =========================
  fontFamily: "system-ui, -apple-system, sans-serif",
  fontSize: {
    xs: "12px",
    sm: "13px",
    md: "14px",
    lg: "16px",
    xl: "18px",
    xxl: "22px"
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700
  },

  // =========================
  // Motion
  // =========================
  transition: "0.3s ease",
  transitionFast: "0.15s ease",
  transitionSlow: "0.5s ease",

  // =========================
  // Z-index scale
  // =========================
  zIndex: {
    base: 1,
    dropdown: 1000,
    modal: 1100,
    toast: 1200
  }
}