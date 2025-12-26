import React, {useState} from 'react'
import authService from '../appwrite/auth'
import {Link ,useNavigate} from 'react-router-dom'
import {login} from '../store/authSlice'
import {Button, Input, Logo} from './index.js'
import {useDispatch} from 'react-redux'
import {useForm} from 'react-hook-form'

function Signup() {
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const dispatch = useDispatch()
    const {register, handleSubmit} = useForm()

    const create = async(data) => {
        setError("")
        try {
            const userData = await authService.createAccount(data)
            if (userData) {
                const userData = await authService.getCurrentUser()
                if(userData) dispatch(login(userData));
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }

  return (
    <div className="flex items-center justify-center w-full py-8">
        <div className={`mx-auto w-full max-w-lg bg-slate-900/50 backdrop-blur-sm rounded-2xl p-10 border border-slate-800 shadow-2xl`}>
            <div className="mb-4 flex justify-center">
                <span className="inline-block w-full max-w-25">
                    <Logo width="100%" />
                </span>
            </div>
            <h2 className="text-center text-3xl font-bold leading-tight text-slate-100">
                Create Account
            </h2>
            <p className="mt-2 text-center text-base text-slate-400">
                Already have an account?&nbsp;
                <Link
                    to="/login"
                    className="font-medium text-blue-400 transition-all duration-200 hover:text-blue-300 hover:underline"
                >
                    Sign In
                </Link>
            </p>

            {error && <p className="text-red-400 mt-8 text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</p>}

            <form onSubmit={handleSubmit(create)} className="mt-8">
                <div className='space-y-6'>
                    <Input
                        label="Full Name"
                        placeholder="Enter your full name"
                        {...register("name", {
                            required: true,
                        })}
                    />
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
                        placeholder="Create a strong password"
                        {...register("password", {
                            required: true,
                        })}
                    />
                    <Button 
                        type="submit" 
                        className="w-full py-3 text-lg font-semibold shadow-blue-500/20"
                    >
                        Get Started
                    </Button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Signup