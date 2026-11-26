import React from "react";

const Alert = (props) => {
  const alertType = props.type || "danger";

  return (
    <div style={{ height: "50px" }}>
      {props.message && (
        <div
          className={`alert alert-${alertType} fade show`}
          role="alert"
        >
          {props.message}
        </div>
      )}
    </div>
  );
};

export default Alert;