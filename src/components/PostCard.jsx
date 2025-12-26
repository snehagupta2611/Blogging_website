import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
    
  return (
    <Link to={`/post/${$id}`}>
        <div className='w-full bg-slate-900/40 backdrop-blur-sm rounded-2xl p-4 border border-slate-800 
                        hover:border-blue-500/50 hover:bg-slate-800/60 transition-all duration-300 
                        group shadow-xl h-full'>
            
            <div className='w-full justify-center mb-4 overflow-hidden rounded-xl'>
                <img 
                    src={appwriteService.getFilePreview(featuredImage)} 
                    alt={title}
                    className='rounded-xl aspect-video object-cover group-hover:scale-110 transition-transform duration-500' 
                />
            </div>

            <h2 className='text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors duration-300'>
                {title}
            </h2>
            
            <div className='mt-3 flex items-center text-blue-500 font-medium text-sm'>
                Read More 
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
            </div>
        </div>
    </Link>
  )
}

export default PostCard