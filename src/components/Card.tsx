import React from "react";

interface CardProps {
  title: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, children }) => (
  <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "15px", marginBottom: "10px" }}>
    <h3>{title}</h3>
    {children}
  </div>
);
