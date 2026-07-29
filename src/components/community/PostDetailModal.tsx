import { useEffect } from 'react'
import type { Post } from '../../types'
import { formatDate } from '../../utils/format'
import { SafeImage } from '../common/SafeImage'
import { useApp } from '../../context/AppContext'

interface Props {
  post: Post | null
  onClose: () => void
}

export function PostDetailModal({ post, onClose }: Props) {
  const { likedPostIds, savedPostIds, toggleLike, toggleSave } = useApp()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!post) return null
  const liked = likedPostIds.includes(post.id)
  const saved = savedPostIds.includes(post.id)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-line rounded-card shadow-lift max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 btn-ghost !px-2 z-10 bg-card/80">
          ✕
        </button>
        <div className="aspect-[16/9]">
          <SafeImage src={post.image} alt={post.caption} className="w-full h-full object-cover" />
        </div>
        <div className="p-6 flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <SafeImage src={post.user.avatar} alt={post.user.name} className="w-9 h-9 rounded-full object-cover" />
            <div>
              <p className="text-sm font-medium text-ink">{post.user.name}</p>
              <p className="text-xs text-inkSoft">{formatDate(post.createdAt)} · {post.category}</p>
            </div>
          </div>
          <p className="text-sm text-ink leading-relaxed">{post.caption}</p>
          <div className="flex items-center gap-4 pt-4 border-t border-line mt-2">
            <button onClick={() => toggleLike(post.id)} className={`flex items-center gap-1.5 text-sm ${liked ? 'text-seal' : 'text-inkSoft hover:text-ink'}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
              {post.likes + (liked ? 1 : 0)} likes
            </button>
            <span className="text-sm text-inkSoft">{post.comments} comments</span>
            <button onClick={() => toggleSave(post.id)} className={`ml-auto btn-secondary !px-3 !py-1.5 text-xs ${saved ? 'text-brassDark border-brassDark' : ''}`}>
              {saved ? 'Saved' : 'Save post'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
