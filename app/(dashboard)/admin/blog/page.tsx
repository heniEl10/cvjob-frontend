"use client";
import { useState, useEffect, useRef } from "react";
import {
  getBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} from "@/app/lib/blog";
import { BlogPost } from "@/app/lib/definitions";
import Image from "next/image";
import TinyMCEEditor from "@/app/ui/components/tinymce-editor";

export default function BlogManagement() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [title, setTitle] = useState("");
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<string>("");

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    if (selectedPost) {
      setTitle(selectedPost.title);
      contentRef.current = selectedPost.content;
      setThumbnailUrl(selectedPost.thumbnail);
    } else {
      setTitle("");
      contentRef.current = "";
      setThumbnailUrl(null);
    }
  }, [selectedPost]);

  async function fetchPosts() {
    try {
      const fetchedPosts = await getBlogPosts();
      setPosts(fetchedPosts);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", contentRef.current);

    if (thumbnail instanceof File) {
      formData.append("thumbnail", thumbnail);
    }

    try {
      if (selectedPost) {
        await updateBlogPost(selectedPost.slug, formData);
      } else {
        await createBlogPost(formData);
      }

      handleClearForm();
      fetchPosts();
    } catch (error) {
      console.error("Error submitting post:", error);
    }
  }

  async function handleDelete(slug: string) {
    try {
      await deleteBlogPost(slug);
      if (selectedPost && selectedPost.slug === slug) {
        setSelectedPost(null);
      }
      fetchPosts();
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  }

  function handleSelectPost(post: BlogPost) {
    setSelectedPost(post);
  }

  function handleThumbnailChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setThumbnail(file);
      setThumbnailUrl(URL.createObjectURL(file));
    } else {
      setThumbnail(null);
      setThumbnailUrl(null);
    }
  }

  function handleClearForm() {
    setSelectedPost(null);
    setTitle("");
    contentRef.current = "";
    setThumbnail(null);
    setThumbnailUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold mb-4 text-gray-500">
            {selectedPost ? "Modifier l'article" : "Créer un nouvel article"}
          </h2>
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
            encType="multipart/form-data"
          >
            <div>
              <label htmlFor="title" className="block mb-1 font-medium">
                Titre
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Entrez le titre de l'article"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-0 focus:ring-1 focus:ring-primary-700"
                required
              />
            </div>
            <div>
              <label htmlFor="content" className="block mb-1 font-medium">
                Contenu
              </label>
              <TinyMCEEditor
                initialValue={contentRef.current}
                onChange={(newContent) => {
                  contentRef.current = newContent;
                }}
              />
            </div>
            <div>
              <label htmlFor="thumbnail" className="block mb-1 font-medium">
                Miniature
              </label>
              <input
                type="file"
                id="thumbnail"
                ref={fileInputRef}
                onChange={handleThumbnailChange}
                accept="image/*"
                className="w-full"
              />
              {thumbnailUrl && (
                <div className="mt-2">
                  <Image
                    src={thumbnailUrl}
                    alt="Thumbnail Preview"
                    width={200}
                    height={150}
                    className="object-cover rounded-md"
                  />
                </div>
              )}
            </div>
            <div className="flex space-x-4">
              <button type="submit" className="save-button">
                {selectedPost ? "Mettre à jour" : "Créer l'article"}
              </button>
              {selectedPost && (
                <button
                  type="button"
                  onClick={handleClearForm}
                  className="cancel-button"
                >
                  Annuler
                </button>
              )}
            </div>
          </form>
        </div>
        <div className="border-l border-gray-200 pl-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-500">
            Articles du Blog
          </h2>
          <div className="space-y-4">
            {posts.map((post: BlogPost) => (
              <div
                key={post.id}
                className={`p-4 bg-white shadow-md rounded-md cursor-pointer ${
                  selectedPost && selectedPost.id === post.id
                    ? "border-2 border-primary-600"
                    : ""
                }`}
                onClick={() => handleSelectPost(post)}
              >
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                {post.thumbnail && (
                  <div className="mb-4">
                    <Image
                      src={post.thumbnail}
                      alt={post.title}
                      width={200}
                      height={150}
                      className="object-cover rounded-md"
                    />
                  </div>
                )}
                <div
                  className="text-gray-600 mb-4"
                  dangerouslySetInnerHTML={{ __html: post.excerpt }}
                ></div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(post.slug);
                  }}
                  className="delete-button"
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
