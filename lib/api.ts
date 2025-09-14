// lib/api.ts - Local API utilities for mock data
import { mockPosts } from "@/lib/posts"
import { mockUsers as userProfiles } from "@/lib/users"
import { mockComments as socialComments } from "@/lib/social"

// Local storage utilities for persisting mock data changes
export const getStoredData = (key: string, defaultData: any[]) => {
  if (typeof window === "undefined") return defaultData
  const stored = localStorage.getItem(key)
  return stored ? JSON.parse(stored) : defaultData
}

export const setStoredData = (key: string, data: any[]) => {
  if (typeof window === "undefined") return
  localStorage.setItem(key, JSON.stringify(data))
}

// Mock API functions using local data
export const getPosts = async () => {
  const posts = getStoredData("blog_posts", mockPosts)
  return { results: posts }
}

export const createPost = async (postData: {
  title: string
  content: string
  excerpt?: string
  tags?: string[]
}) => {
  const posts = getStoredData("blog_posts", mockPosts)
  const newPost = {
    id: Math.random().toString(36).substring(7),
    ...postData,
    author_id: "1", // Default to first user
    author: userProfiles[0],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    published: true,
    likes_count: 0,
    comments_count: 0,
    bookmarks_count: 0,
    reposts_count: 0,
  }

  posts.unshift(newPost)
  setStoredData("blog_posts", posts)
  return newPost
}

export const likePost = async (postId: string) => {
  const posts = getStoredData("blog_posts", mockPosts)
  const post = posts.find((p) => p.id === postId)
  if (post) {
    post.likes_count += 1
    setStoredData("blog_posts", posts)
  }
  return { success: true, liked: true }
}

export const bookmarkPost = async (postId: string) => {
  // In a real app, you'd track user bookmarks
  return { success: true, bookmarked: true }
}

export const repostPost = async (postId: string) => {
  const posts = getStoredData("blog_posts", mockPosts)
  const post = posts.find((p) => p.id === postId)
  if (post) {
    post.reposts_count += 1
    setStoredData("blog_posts", posts)
  }
  return { success: true, reposted: true }
}

export const createComment = async (postId: string, content: string, parentId?: string) => {
  const comments = getStoredData("blog_comments", socialComments)
  const newComment = {
    id: Math.random().toString(36).substring(7),
    content,
    author_id: "1", // Default to first user
    author: userProfiles[0],
    post_id: postId,
    parent_id: parentId || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    likes_count: 0,
    replies: [],
  }

  if (parentId) {
    // Add as reply to parent comment
    const parentComment = comments.find((c) => c.id === parentId)
    if (parentComment) {
      parentComment.replies.push(newComment)
    }
  } else {
    // Add as top-level comment
    comments.push(newComment)
  }

  setStoredData("blog_comments", comments)
  return newComment
}

export default {
  getPosts,
  createPost,
  likePost,
  bookmarkPost,
  repostPost,
  createComment,
}
