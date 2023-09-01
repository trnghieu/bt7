import React from "react";

interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const InputText: React.FC<InputTextProps> = ({ label, ...props }) => (
  <div style={{ marginBottom: "10px" }}>
    {label && <label style={{ display: "block", marginBottom: "5px" }}>{label}</label>}
    <input
      {...props}
      style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "6px", width: "100%" }}
    />
  </div>
);
