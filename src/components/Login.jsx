import React, {useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import { login as authLogin } from '../store/authSlice'
import {Button, Input, Logo} from "./index"
import {useDispatch} from "react-redux"
import authService from "../appwrite/auth"
import {useForm} from "react-hook-form"

function Login() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {register, handleSubmit} = useForm()
    const [error, setError] = useState("")

    const login = async(data) => {
        setError("")
        try {
            const session = await authService.login(data)
            if (session) {
                const userData = await authService.getCurrentUser()
                if(userData) dispatch(authLogin(userData));
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }

  return (
    <div className='flex items-center justify-center w-full py-8'>
        <div className={`mx-auto w-full max-w-lg bg-slate-900/50 backdrop-blur-sm rounded-2xl p-10 border border-slate-800 shadow-2xl`}>
            <div className="mb-4 flex justify-center">
                <span className="inline-block w-full max-w-25">
                    <Logo width="100%" />
                </span>
            </div>
            <h2 className="text-center text-3xl font-bold leading-tight text-slate-100">
                Welcome Back
            </h2>
            <p className="mt-2 text-center text-base text-slate-400">
                Don&apos;t have an account?&nbsp;
                <Link
                    to="/signup"
                    className="font-medium text-blue-400 transition-all duration-200 hover:text-blue-300 hover:underline"
                >
                    Create one here
                </Link>
            </p>

            {error && <p className="text-red-400 mt-8 text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</p>}

            <form onSubmit={handleSubmit(login)} className='mt-8'>
                <div className='space-y-6'>
                    <Input
                        label="Email Address"
                        placeholder="name@example.com"
                        type="email"
                        {...register("email", {
                            required: true,
                            validate: {
                                matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                "Email address must be a valid address",
                            }
                        })}
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter your password"
                        {...register("password", {
                            required: true,
                        })}
                    />
                    <Button
                        type="submit"
                        className="w-full py-3 text-lg font-semibold shadow-blue-500/20"
                    >
                        Sign in
                    </Button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Login