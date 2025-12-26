# SnehaBlog 🚀

A modern, high-performance blog platform built with **React**, **Redux Toolkit**, and **Appwrite**.

## ✨ Features

* **Authentication**: Secure Signup, Login, and Logout powered by Appwrite Auth.
* **State Management**: Centralized store using Redux Toolkit for seamless user sessions.
* **Full CRUD**: Create, Read, Update, and Delete blog posts with ease.
* **Rich Text Editor**: Integrated TinyMCE for professional content formatting.
* **Image Handling**: Automated featured image uploads and previews via Appwrite Storage.
* **Responsive UI**: Modern "Midnight Blue" aesthetic built with Tailwind CSS.

## 🛠️ Tech Stack

* **Frontend**: React.js (Vite)
* **Styling**: Tailwind CSS
* **Backend as a Service (BaaS)**: Appwrite
* **State Management**: Redux Toolkit
* **Forms**: React Hook Form
* **Editor**: TinyMCE

## 🚀 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/snehagupta2611/Blogging_website.git
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Setup Environment Variables**:
    Create a `.env` file in the root and add your credentials:
    ```text
    VITE_APPWRITE_URL="https://cloud.appwrite.io/v1"
    VITE_APPWRITE_PROJECT_ID="your_project_id"
    VITE_APPWRITE_DATABASE_ID="your_database_id"
    VITE_APPWRITE_COLLECTION_ID="your_collection_id"
    VITE_APPWRITE_BUCKET_ID="your_bucket_id"
    VITE_TINYMCE_API_KEY="your_tinymce_key"
    ```

4.  **Run the project**:
    ```bash
    npm run dev
    ```
