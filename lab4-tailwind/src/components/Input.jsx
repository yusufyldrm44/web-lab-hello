export default function Input({
    label,
    type = 'text',
    error,
    helpText,
    id,
    disabled = false,
    className = '',
    ...props
}) {
    const errorId = id ? `${id}-error` : undefined
    const helpId = id ? `${id}-help` : undefined

    const describedBy = [error && errorId, helpText && helpId]
        .filter(Boolean)
        .join(' ') || undefined

    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            {label && (
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-text-primary dark:text-text-inverse"
                >
                    {label}
                </label>
            )}

            <input
                id={id}
                type={type}
                disabled={disabled}
                aria-describedby={describedBy}
                aria-invalid={error ? 'true' : undefined}
                className={`
          w-full px-4 py-2.5 rounded-lg border text-base
          transition-all duration-200
          bg-white dark:bg-surface-card-dark
          text-text-primary dark:text-text-inverse
          placeholder:text-text-muted
          focus:outline-none focus:ring-2 focus:ring-offset-1
          disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100 dark:disabled:bg-gray-800
          ${error
                        ? 'border-error focus:ring-error/40 focus:border-error'
                        : 'border-gray-300 dark:border-gray-600 focus:ring-primary-light focus:border-primary'
                    }
        `}
                {...props}
            />

            {error && (
                <p id={errorId} className="text-sm text-error flex items-center gap-1" role="alert">
                    <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                </p>
            )}

            {helpText && !error && (
                <p id={helpId} className="text-sm text-text-muted">
                    {helpText}
                </p>
            )}
        </div>
    )
}
