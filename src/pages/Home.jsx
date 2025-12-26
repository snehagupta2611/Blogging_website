import React, {useEffect, useState} from 'react'
import appwriteService from "../appwrite/config";
import {Container, PostCard} from '../components'
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Home() {
    const [posts, setPosts] = useState([])
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])
  
    if (posts.length === 0 && !authStatus) {
        return (
            <div className="w-full py-16 mt-4 text-center min-h-[60vh] flex items-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full"></div>
                <Container>
                    <div className="flex flex-wrap relative z-10">
                        <div className="p-2 w-full">
                            <h1 className="text-5xl font-extrabold text-slate-100 mb-6 tracking-tight">
                                Welcome to <span className="text-blue-500">SnehaBlog</span>
                            </h1>
                            <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-8">
                                The home for modern developer stories. Login to explore posts, 
                                share your knowledge, and connect with other creators.
                            </p>
                            <div className="flex justify-center gap-4">
                                <Link to="/login" className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all duration-200 shadow-lg shadow-blue-500/25">
                                    Login to Read
                                </Link>
                                <Link to="/signup" className="px-8 py-3 border border-slate-700 hover:bg-slate-800 text-slate-200 font-bold rounded-full transition-all duration-200">
                                    Create Account
                                </Link>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }

    return (
        <div className='w-full py-12'>
            <Container>
                <div className="mb-10">
                    <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
                        <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
                        {authStatus ? "Your Feed" : "Recent Updates"}
                    </h2>
                </div>

                <div className='flex flex-wrap -mx-2'>
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <div key={post.$id} className='p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4'>
                                <PostCard {...post} />
                            </div>
                        ))
                    ) : (
                        <div className="w-full text-center py-20">
                            <h1 className="text-2xl font-bold text-slate-400">
                                No posts to show. Be the first to <Link to="/add-post" className="text-blue-500 hover:underline">add one!</Link>
                            </h1>
                        </div>
                    )}
                </div>
            </Container>
        </div>
    )
}

export default Home