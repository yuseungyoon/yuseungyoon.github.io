import type { PostIndex } from './types/post'

export const getPostPath = (post: PostIndex) => `/${post.date.slice(0, 4)}/${encodeURIComponent(post.slug)}` as const
