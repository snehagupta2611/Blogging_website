import React, {useId} from 'react'

function Select({
    options,
    label,
    className = "",
    ...props
}, ref) {
    const id = useId()
  return (
    <div className='w-full'>
        {label && (
            <label 
                htmlFor={id} 
                className='inline-block mb-2 pl-1 text-slate-300 font-medium text-sm'
            >
                {label}
            </label>
        )}
        <select
            {...props}
            id={id}
            ref={ref}
            className={`px-3 py-2 rounded-lg bg-slate-900 text-slate-200 outline-none 
            focus:bg-slate-800 focus:ring-2 focus:ring-blue-500/50 border border-slate-700 
            transition-all duration-200 w-full cursor-pointer appearance-none ${className}`}
        >
            {options?.map((option) => (
                <option 
                    key={option} 
                    value={option}
                    className="bg-slate-900 text-slate-200"
                >
                    {option}
                </option>
            ))}
        </select>
    </div>
  )
}

export default React.forwardRef(Select)