export type Category =
  | 'Coins'
  | 'Stamps'
  | 'Trading Cards'
  | 'Comics'
  | 'Vinyl Records'
  | 'Action Figures'
  | 'Vintage Watches'
  | 'Antique Books'

export type Condition = 'Mint' | 'Near Mint' | 'Good' | 'Fair' | 'Poor'

export interface Product {
  id: string
  title: string
  category: Category
  condition: Condition
  price: number
  sellerName: string
  location: string
  image: string
  description: string
  listedAt: string // ISO date
}

export interface CommunityUser {
  name: string
  avatar: string
}

export interface Post {
  id: string
  user: CommunityUser
  image: string
  caption: string
  category: Category
  likes: number
  comments: number
  createdAt: string // ISO date
}

export type CollectionType = 'owned' | 'wishlist' | 'selling'

export interface CollectionItem {
  id: string
  sourceProductId?: string
  title: string
  category: Category
  image: string
  dateAdded: string // ISO date
  estimatedValue: number
  collectionType: CollectionType
}

export interface ToastMessage {
  id: string
  text: string
  tone: 'success' | 'error' | 'info'
}
