import React from "react";
import { theme } from '../../../theme/theme'

const ActionButton = ({ type = "cancel", onClick }) => {
  const isCancel = type === "cancel";

  return (
    <div
      style={{
        width: "34px",
        height: "34px",
        borderRadius: "50%",
        background: theme.cardHover,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: isCancel ? theme.danger : theme.success,
        fontSize: isCancel ? "18px" : "16px",
        fontWeight: isCancel ? "normal" : "bold",
        boxShadow: "0 0 0 transparent",
        transition: theme.transition
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = isCancel
          ? theme.dangerBg
          : theme.successBg;

        e.currentTarget.style.boxShadow = isCancel
          ? "0 0 10px rgba(239,68,68,0.4)"
          : "0 0 10px rgba(34,197,94,0.4)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = theme.cardHover;
        e.currentTarget.style.boxShadow = "0 0 0 transparent";
      }}
      onClick={onClick}
    >
      {isCancel ? "×" : "✓"}
    </div>
  );
};

export default ActionButton;