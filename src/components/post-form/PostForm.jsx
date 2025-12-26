import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    const submit = async (data) => {
        if (post) {
            const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;

            if (file) {
                appwriteService.deleteFile(post.featuredImage);
            }

            const dbPost = await appwriteService.updatePost(post.$id, {
                ...data,
                featuredImage: file ? file.$id : undefined,
            });

            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);
            }
        } else {
            const file = await appwriteService.uploadFile(data.image[0]);

            if (file) {
                const fileId = file.$id;
                data.featuredImage = fileId;
                const dbPost = await appwriteService.createPost({ ...data, userId: userData.$id });

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                }
            }
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap text-slate-200">
            <div className="w-full lg:w-2/3 px-2 space-y-4">
                <Input
                    label="Post Title"
                    placeholder="Enter an engaging title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="URL Slug"
                    placeholder="post-url-handle"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <div className="bg-slate-900/40 rounded-xl border border-slate-800 p-1">
                    <RTE label="Post Content" name="content" control={control} defaultValue={getValues("content")} />
                </div>
            </div>

            <div className="w-full lg:w-1/3 px-2 mt-6 lg:mt-0">
                <div className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-800 shadow-xl space-y-6">
                    <Input
                        label="Featured Image"
                        type="file"
                        className="mb-4 bg-slate-800 border-dashed border-2 border-slate-700 hover:border-blue-500/50 transition-colors"
                        accept="image/png, image/jpg, image/jpeg, image/gif"
                        {...register("image", { required: !post })}
                    />
                    
                    {post && (
                        <div className="w-full mb-4">
                            <p className="text-sm text-slate-400 mb-2">Current Image Preview:</p>
                            <img
                                src={appwriteService.getFilePreview(post.featuredImage)}
                                alt={post.title}
                                className="rounded-xl shadow-lg border border-slate-700"
                            />
                        </div>
                    )}

                    <Select
                        options={["active", "inactive"]}
                        label="Publish Status"
                        className="mb-4"
                        {...register("status", { required: true })}
                    />

                    <Button 
                        type="submit" 
                        bgColor={post ? "bg-emerald-600 hover:bg-emerald-500" : "bg-blue-600 hover:bg-blue-500"} 
                        className="w-full py-3 text-lg font-bold shadow-lg transition-transform active:scale-95"
                    >
                        {post ? "Update Post" : "Publish Post"}
                    </Button>
                </div>
            </div>
        </form>
    );
}