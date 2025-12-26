import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);
    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            });
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredImage);
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="py-12 min-h-screen bg-slate-950 text-slate-200">
            <Container>
                <div className="w-full flex justify-center mb-8 relative border border-slate-800 rounded-3xl overflow-hidden bg-slate-900/50 p-2 shadow-2xl">
                    <img
                        src={appwriteService.getFilePreview(post.featuredImage)}
                        alt={post.title}
                        className="rounded-2xl object-cover max-h-125 w-full"
                    />

                    {isAuthor && (
                        <div className="absolute right-6 top-6 flex gap-3 p-2 bg-slate-950/60 backdrop-blur-md rounded-2xl border border-slate-700">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button bgColor="bg-emerald-600 hover:bg-emerald-500" className="px-6 shadow-lg shadow-emerald-500/20">
                                    Edit
                                </Button>
                            </Link>
                            <Button bgColor="bg-rose-600 hover:bg-rose-500" onClick={deletePost} className="px-6 shadow-lg shadow-rose-500/20">
                                Delete
                            </Button>
                        </div>
                    )}
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="w-full mb-8">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-100 tracking-tight leading-tight">
                            {post.title}
                        </h1>
                        <div className="h-1.5 w-24 bg-blue-500 rounded-full mt-4"></div>
                    </div>

                    <div className="browser-css prose prose-invert prose-slate max-w-none text-slate-300 leading-relaxed">
                        {parse(post.content)}
                    </div>
                </div>
            </Container>
        </div>
    ) : (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
    );
}