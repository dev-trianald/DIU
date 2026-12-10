import React from "react";

function ButtonHooks({ label, type, onClick }) {
  return (
    <button
      className={`button ${type || ""}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
}

export default ButtonHooks;
