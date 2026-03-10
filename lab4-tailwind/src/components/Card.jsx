const variantClasses = {
    elevated:
        'bg-surface-card dark:bg-surface-card-dark shadow-lg hover:shadow-xl border border-transparent',
    outlined:
        'bg-transparent border-2 border-gray-200 dark:border-gray-600 hover:border-primary dark:hover:border-primary-light',
    filled:
        'bg-primary/5 dark:bg-primary-light/10 border border-primary/20 dark:border-primary-light/20',
}

export default function Card({
    children,
    variant = 'elevated',
    image,
    imageAlt = '',
    footer,
    className = '',
    ...props
}) {
    return (
        <div
            className={`
        rounded-2xl overflow-hidden
        transition-all duration-300 ease-in-out
        ${variantClasses[variant] || variantClasses.elevated}
        ${className}
      `}
            {...props}
        >
            {image && (
                <div className="w-full h-48 overflow-hidden">
                    <img
                        src={image}
                        alt={imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                </div>
            )}

            <div className="p-6">{children}</div>

            {footer && (
                <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                    {footer}
                </div>
            )}
        </div>
    )
}
