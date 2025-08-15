import React from "react";
import { render, screen, fireEvent } from '@testing-library/react';

const Button = () => {
  return (
    <button
      style={{
        backgroundColor:"#32cd32" ,
        color: "black",
        padding: "12px 24px",
        fontSize: "16px",
        fontWeight: "bold",
        border: "2px solid rgb(0, 0, 0)",
        borderRadius: "30px",
        cursor: "pointer",
        alignItems: "center",
        gap: "8px",
        transition: "0.3s",
        margin:"30px",
        
        
      }}
     
    >
      Get Started →
    </button>
  );
};

export default Button;
