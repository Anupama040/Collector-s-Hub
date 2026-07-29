import type { Post } from '../../types'
import { timeAgo } from '../../utils/format'
import { SafeImage } from '../common/SafeImage'
import { useApp } from '../../context/AppContext'

interface Props {
  post: Post
  onOpen: (post: Post) => void
}

export function PostCard({ post, onOpen }: Props) {
  const { likedPostIds, savedPostIds, toggleLike, toggleSave } = useApp()
  const liked = likedPostIds.includes(post.id)
  const saved = savedPostIds.includes(post.id)
  const likeCount = post.likes + (liked ? 1 : 0)

  return (
    <div className="catalog-card overflow-hidden flex flex-col">
      <div className="flex items-center gap-2.5 p-3.5">
        <SafeImage src={post.user.avatar} alt={post.user.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink truncate">{post.user.name}</p>
          <p className="text-xs text-inkSoft">{timeAgo(post.createdAt)} · {post.category}</p>
        </div>
      </div>

      <button onClick={() => onOpen(post)} className="aspect-[4/3]">
        <SafeImage src={post.image} alt={post.caption} className="w-full h-full object-cover" />
      </button>

      <div className="p-3.5 flex flex-col gap-2.5 flex-1">
        <p className="text-sm text-ink line-clamp-2">{post.caption}</p>
        <div className="flex items-center justify-between pt-1 mt-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleLike(post.id)}
              className={`flex items-center gap-1.5 text-sm ${liked ? 'text-seal' : 'text-inkSoft hover:text-ink'}`}
              aria-pressed={liked}
              aria-label="Like post"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
              {likeCount}
            </button>
            <button onClick={() => onOpen(post)} className="flex items-center gap-1.5 text-sm text-inkSoft hover:text-ink" aria-label="View comments">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
              </svg>
              {post.comments}
            </button>
          </div>
          <button
            onClick={() => toggleSave(post.id)}
            aria-pressed={saved}
            aria-label={saved ? 'Remove from saved' : 'Save post'}
            className={`btn-ghost !px-2 ${saved ? 'text-brassDark' : ''}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6">
              <path d="M19 21 12 16.5 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
