import React from "react";

const Alert = (props) => {
  return (
    <div style={{ height: "50px" }}>
      {props.message && (
        <div 
          // Yahan alert-${props.type} use kiya hai taaki danger ho toh alert-danger ban jaye
          className={`alert alert-${props.message.type || "danger"} fade show`} 
          role="alert"
        >
          {props.message}
        </div>
      )}
    </div>
  );
};

export default Alert;