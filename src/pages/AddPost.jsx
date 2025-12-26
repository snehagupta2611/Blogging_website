import React from 'react'
import { Container, PostForm } from '../components'
import { Link } from 'react-router-dom'

function AddPost() {
  return (
    <div className='py-8 min-h-screen'>
        <Container>
            <div className="mb-6 flex flex-col gap-2">
                <Link 
                    to="/all-posts" 
                    className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1 transition-colors w-fit"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Posts
                </Link>
                <h1 className="text-3xl font-bold text-slate-100 tracking-tight">
                    Create a <span className="text-blue-500">New Post</span>
                </h1>
                <p className="text-slate-400">Share your thoughts with the developer community.</p>
            </div>

            <div className="bg-slate-900/20 rounded-3xl p-1">
                <PostForm />
            </div>
        </Container>
    </div>
  )
}

export default AddPost