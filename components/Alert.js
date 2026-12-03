"use client";

import React from "react";
import { useAlert } from "@/context/alert/AlertContext";

function Alerts() {
  const { alert } = useAlert();

  if (!alert?.msg) return null;

  const alertType = alert.type || "info";
  const label =
    alertType.toLowerCase() === "danger"
      ? "Error"
      : alertType.charAt(0).toUpperCase() + alertType.slice(1);

  return (
    <div
      className="container mt-2"
      style={{ position: "relative", zIndex: 9999 }}
    >
      <div className={`alert alert-${alertType} mb-2`} role="alert">
        <strong>{label}:</strong> {alert.msg}
      </div>
    </div>
  );
}

export default Alerts;