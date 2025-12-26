import React from 'react'
import { Login as LoginComponent } from '../components'

function Login() {
  return (
    <div className='py-8 min-h-[80vh] flex items-center justify-center relative overflow-hidden'>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-125 h-125 bg-blue-600/10 blur-[120px] rounded-full -z-10"></div>
        <div className='w-full max-w-7xl mx-auto px-4'>
            <LoginComponent />
        </div>
    </div>
  )
}

export default Login