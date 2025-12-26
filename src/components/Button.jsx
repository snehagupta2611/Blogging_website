import React from "react";

export default function Button({
    children,
    type = "button",
    bgColor = "bg-blue-600 hover:bg-blue-500",
    textColor = "text-white",
    className = "",
    ...props
}) {
    return (
        <button 
            type={type}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 
            ease-in-out shadow-lg shadow-blue-500/20 active:scale-95 
            ${bgColor} ${textColor} ${className}`} 
            {...props}
        >
            {children}
        </button>
    );
}