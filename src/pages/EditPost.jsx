import React, {useEffect, useState} from 'react'
import {Container, PostForm} from '../components'
import appwriteService from "../appwrite/config";
import { useNavigate, useParams, Link } from 'react-router-dom';

function EditPost() {
    const [post, setPosts] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) {
                    setPosts(post)
                }
            })
        } else {
            navigate('/')
        }
    }, [slug, navigate])

  return post ? (
    <div className='py-12 min-h-screen bg-slate-950'>
        <Container>
            <div className="mb-8">
                <Link 
                    to={`/post/${post.$id}`}
                    className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1 transition-colors w-fit mb-2"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Cancel Editing
                </Link>
                <h1 className="text-3xl font-bold text-slate-100 tracking-tight">
                    Edit Post: <span className="text-blue-500">{post.title}</span>
                </h1>
                <p className="text-slate-400 mt-1">Make changes to your content and update the featured image.</p>
            </div>

            <div className="bg-slate-900/30 rounded-3xl border border-slate-800/50 p-2 shadow-2xl">
                <PostForm post={post} />
            </div>
        </Container>
    </div>
  ) : (
    <div className="py-20 text-center bg-slate-950 min-h-screen">
        <Container>
            <div className="text-slate-400 animate-pulse text-lg font-medium">
                Fetching post details...
            </div>
        </Container>
    </div>
  )
}

export default EditPost