import React from 'react'
import { Editor } from '@tinymce/tinymce-react';
import { Controller } from 'react-hook-form';

export default function RTE({name, control, label, defaultValue = ""}) {
  return (
    <div className='w-full'> 
        {label && (
            <label className='inline-block mb-2 pl-1 text-slate-300 font-medium'>
                {label}
            </label>
        )}

        <div className="rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
            <Controller
            name={name || "content"}
            control={control}
            render={({field: {onChange}}) => (
                <Editor
                apiKey={import.meta.env.VITE_TINYMCE_API_KEY}
                initialValue={defaultValue}
                init={{
                    height: 500,
                    menubar: true,
                    skin: "oxide-dark",
                    content_css: "dark",
                    plugins: [
                        "image", "advlist", "autolink", "lists", "link", "charmap", 
                        "preview", "anchor", "searchreplace", "visualblocks", 
                        "code", "fullscreen", "insertdatetime", "media", 
                        "table", "help", "wordcount",
                    ],
                    toolbar:
                    "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help",
                    content_style: `
                        body { 
                            font-family: Inter, Helvetica, Arial, sans-serif; 
                            font-size: 16px; 
                            background-color: #0f172a; 
                            color: #e2e8f0; 
                        }
                    `,
                    branding: false,
                }}
                onEditorChange={onChange}
                />
            )}
            />
        </div>
    </div>
  )
}