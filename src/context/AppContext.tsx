import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { CollectionItem, CollectionType, Post, Product, ToastMessage } from '../types'
import { products as mockProducts } from '../data/products'
import { posts as mockPosts } from '../data/posts'
import { estimateValue } from '../utils/format'
import { useLocalStorage } from '../hooks/useLocalStorage'

interface FetchState<T> {
  data: T
  status: 'loading' | 'success' | 'error'
}

/** Simulates a network call so the UI can demonstrate loading / error states. */
function simulateFetch<T>(payload: T, opts?: { failRate?: number; delayMs?: number }): Promise<T> {
  const { failRate = 0, delayMs = 650 } = opts ?? {}
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < failRate) reject(new Error('Network request failed'))
      else resolve(payload)
    }, delayMs)
  })
}

interface AppContextValue {
  products: FetchState<Product[]>
  posts: FetchState<Post[]>
  reloadProducts: () => void
  reloadPosts: () => void

  collections: Record<CollectionType, CollectionItem[]>
  addToCollection: (product: Product, type: CollectionType) => void
  removeFromCollection: (itemId: string, type: CollectionType) => void
  moveItem: (itemId: string, from: CollectionType, to: CollectionType) => void
  isInCollection: (productId: string, type: CollectionType) => boolean

  likedPostIds: string[]
  savedPostIds: string[]
  toggleLike: (postId: string) => void
  toggleSave: (postId: string) => void

  toasts: ToastMessage[]
  pushToast: (text: string, tone?: ToastMessage['tone']) => void
  dismissToast: (id: string) => void
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [productState, setProductState] = useState<FetchState<Product[]>>({ data: [], status: 'loading' })
  const [postState, setPostState] = useState<FetchState<Post[]>>({ data: [], status: 'loading' })

  const loadProducts = useCallback(() => {
    setProductState((s) => ({ ...s, status: 'loading' }))
    simulateFetch(mockProducts, { failRate: 0 })
      .then((data) => setProductState({ data, status: 'success' }))
      .catch(() => setProductState((s) => ({ ...s, status: 'error' })))
  }, [])

  const loadPosts = useCallback(() => {
    setPostState((s) => ({ ...s, status: 'loading' }))
    simulateFetch(mockPosts, { failRate: 0 })
      .then((data) => setPostState({ data, status: 'success' }))
      .catch(() => setPostState((s) => ({ ...s, status: 'error' })))
  }, [])

  useEffect(() => {
    loadProducts()
    loadPosts()
  }, [loadProducts, loadPosts])

  const [collections, setCollections] = useLocalStorage<Record<CollectionType, CollectionItem[]>>(
    'collectors-hub:collections',
    { owned: [], wishlist: [], selling: [] }
  )
  const [likedPostIds, setLikedPostIds] = useLocalStorage<string[]>('collectors-hub:liked-posts', [])
  const [savedPostIds, setSavedPostIds] = useLocalStorage<string[]>('collectors-hub:saved-posts', [])

  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const toastTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({})

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
    clearTimeout(toastTimers.current[id])
    delete toastTimers.current[id]
  }, [])

  const pushToast = useCallback((text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev, { id, text, tone }])
    toastTimers.current[id] = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }, [])

  const isInCollection = useCallback(
    (productId: string, type: CollectionType) =>
      collections[type].some((item) => item.sourceProductId === productId),
    [collections]
  )

  const addToCollection = useCallback(
    (product: Product, type: CollectionType) => {
      if (isInCollection(product.id, type)) {
        pushToast(`Already in your ${type} collection`, 'info')
        return
      }
      const newItem: CollectionItem = {
        id: `ci-${product.id}-${type}-${Date.now()}`,
        sourceProductId: product.id,
        title: product.title,
        category: product.category,
        image: product.image,
        dateAdded: new Date().toISOString(),
        estimatedValue: estimateValue(product.price),
        collectionType: type,
      }
      setCollections((prev) => ({ ...prev, [type]: [newItem, ...prev[type]] }))
      const label = type === 'owned' ? 'Owned' : type === 'wishlist' ? 'Wishlist' : 'Selling'
      pushToast(`Added to ${label}`, 'success')
    },
    [isInCollection, pushToast, setCollections]
  )

  const removeFromCollection = useCallback(
    (itemId: string, type: CollectionType) => {
      setCollections((prev) => ({ ...prev, [type]: prev[type].filter((i) => i.id !== itemId) }))
      pushToast('Item removed', 'info')
    },
    [pushToast, setCollections]
  )

  const moveItem = useCallback(
    (itemId: string, from: CollectionType, to: CollectionType) => {
      if (from === to) return
      setCollections((prev) => {
        const item = prev[from].find((i) => i.id === itemId)
        if (!item) return prev
        const alreadyThere = prev[to].some((i) => i.sourceProductId === item.sourceProductId)
        if (alreadyThere) {
          pushToast(`Already in ${to}`, 'info')
          return prev
        }
        const moved: CollectionItem = { ...item, id: `ci-${item.sourceProductId ?? item.id}-${to}-${Date.now()}`, collectionType: to }
        return {
          ...prev,
          [from]: prev[from].filter((i) => i.id !== itemId),
          [to]: [moved, ...prev[to]],
        }
      })
      pushToast(`Moved to ${to}`, 'success')
    },
    [pushToast, setCollections]
  )

  const toggleLike = useCallback(
    (postId: string) => {
      setLikedPostIds((prev) => (prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]))
    },
    [setLikedPostIds]
  )

  const toggleSave = useCallback(
    (postId: string) => {
      setSavedPostIds((prev) => {
        const next = prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
        pushToast(prev.includes(postId) ? 'Removed from saved' : 'Saved post', 'success')
        return next
      })
    },
    [setSavedPostIds, pushToast]
  )

  const value = useMemo<AppContextValue>(
    () => ({
      products: productState,
      posts: postState,
      reloadProducts: loadProducts,
      reloadPosts: loadPosts,
      collections,
      addToCollection,
      removeFromCollection,
      moveItem,
      isInCollection,
      likedPostIds,
      savedPostIds,
      toggleLike,
      toggleSave,
      toasts,
      pushToast,
      dismissToast,
    }),
    [
      productState,
      postState,
      loadProducts,
      loadPosts,
      collections,
      addToCollection,
      removeFromCollection,
      moveItem,
      isInCollection,
      likedPostIds,
      savedPostIds,
      toggleLike,
      toggleSave,
      toasts,
      pushToast,
      dismissToast,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
