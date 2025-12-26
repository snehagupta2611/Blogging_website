import React, {useId} from 'react'

const Input = React.forwardRef( function Input({
    label,
    type = "text",
    className = "",
    ...props
}, ref){
    const id = useId()
    return (
        <div className='w-full'>
            {label && (
                <label 
                    className='inline-block mb-2 pl-1 text-slate-300 font-medium text-sm' 
                    htmlFor={id}
                >
                    {label}
                </label>
            )}
            <input
                type={type}
                className={`px-3 py-2 rounded-lg bg-slate-900/50 text-slate-100 outline-none 
                focus:bg-slate-800 focus:ring-2 focus:ring-blue-500/50 border border-slate-700 
                placeholder:text-slate-500 transition-all duration-200 w-full ${className}`}
                ref={ref}
                {...props}
                id={id}
            />
        </div>
    )
})

export default Input