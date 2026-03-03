import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "font-ui font-medium uppercase tracking-wider transition-all duration-300 ease-out flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-[var(--color-saffron-muted)] text-[var(--color-text-primary)] hover:bg-[#A85E30] hover:shadow-[0_2px_12px_rgba(196,113,59,0.12)] px-7 py-3 rounded-md",
        secondary: "bg-transparent border border-[var(--color-saffron-muted)] border-opacity-40 text-[var(--color-text-sanskrit)] hover:border-opacity-80 hover:bg-[var(--color-saffron-subtle)] px-7 py-3 rounded-md",
        tertiary: "bg-transparent text-[var(--color-saffron-muted)] hover:underline p-0 m-0",
    };

    return (
        <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;
