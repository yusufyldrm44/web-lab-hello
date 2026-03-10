import { useState } from 'react'

const variantClasses = {
    primary:
        'bg-primary text-white hover:bg-primary-dark focus:ring-primary-light shadow-md hover:shadow-lg',
    secondary:
        'bg-secondary text-white hover:bg-secondary-dark focus:ring-secondary-light shadow-md hover:shadow-lg',
    danger:
        'bg-error text-white hover:bg-red-700 focus:ring-red-300 shadow-md hover:shadow-lg',
    ghost:
        'bg-transparent text-primary hover:bg-primary/10 focus:ring-primary-light dark:text-primary-light dark:hover:bg-primary-light/10',
}

const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm rounded-md',
    md: 'px-5 py-2.5 text-base rounded-lg',
    lg: 'px-7 py-3.5 text-lg rounded-xl',
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    onClick,
    type = 'button',
    className = '',
    ...props
}) {
    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`
        inline-flex items-center justify-center font-semibold
        transition-all duration-200 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
        cursor-pointer
        ${variantClasses[variant] || variantClasses.primary}
        ${sizeClasses[size] || sizeClasses.md}
        ${className}
      `}
            {...props}
        >
            {children}
        </button>
    )
}
