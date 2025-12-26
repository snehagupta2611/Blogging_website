import React from 'react'
import { Signup as SignupComponent } from '../components'

function Signup() {
  return (
    <div className='py-8 min-h-[80vh] flex items-center justify-center relative overflow-hidden'>
        <div className="absolute bottom-1/4 right-1/2 translate-x-1/2 w-150 h-150 bg-blue-600/10 blur-[130px] rounded-full -z-10"></div>
        <div className='w-full max-w-7xl mx-auto px-4'>
            <SignupComponent />
        </div>
    </div>
  )
}

export default Signup