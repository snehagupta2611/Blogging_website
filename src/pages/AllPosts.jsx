import React, {useState, useEffect} from 'react'
import { Container, PostCard } from '../components'
import appwriteService from "../appwrite/config";

function AllPosts() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getPosts([]).then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])

  return (
    <div className='w-full py-12 min-h-[70vh]'>
        <Container>
            <div className='mb-10'>
                <h1 className='text-3xl font-bold text-slate-100 mb-2'>
                    Explore All <span className='text-blue-500'>Posts</span>
                </h1>
                <div className='h-1 w-20 bg-blue-500 rounded-full'></div>
            </div>

            <div className='flex flex-wrap -mx-2'>
                {posts.length > 0 ? (
                    posts.map((post) => (
                        <div key={post.$id} className='p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 animate-fade-in'>
                            <PostCard {...post} />
                        </div>
                    ))
                ) : (
                    <div className='w-full py-20 text-center'>
                        <div className='inline-block p-4 rounded-full bg-slate-900 border border-slate-800 mb-4'>
                            <svg className="w-12 h-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                        </div>
                        <h2 className='text-xl text-slate-400 font-medium'>No posts found yet...</h2>
                    </div>
                )}
            </div>
        </Container>
    </div>
  )
}

export default AllPosts