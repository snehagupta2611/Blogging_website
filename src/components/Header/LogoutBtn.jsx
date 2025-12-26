import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'

function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
  return (
    <button
    className='inline-block px-6 py-2 duration-200 text-slate-200 font-medium 
    border border-slate-700 hover:border-red-500/50 hover:bg-red-500/10 
    hover:text-red-400 rounded-full transition-all'
    onClick={logoutHandler}
    >
        Logout
    </button>
  )
}

export default LogoutBtn