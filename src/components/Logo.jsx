import React from 'react'

function Logo({width = '100px'}) {
  return (
    <div className="flex items-center gap-2 font-bold transition-all duration-300 hover:opacity-80">
      <div 
        style={{width: '40px', height: '40px'}} 
        className="bg-linear-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20"
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      </div>
      
      <span className="text-xl tracking-tighter bg-clip-text text-transparent bg-linear-to-r from-slate-100 to-slate-400">
        SNEHA<span className="text-blue-500">BLOG</span>
      </span>
    </div>
  )
}

export default Logo