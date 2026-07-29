import type { Post } from '../types'

const img = (seed: string) => `https://picsum.photos/seed/${seed}/640/480`
const avatar = (seed: string) => `https://i.pravatar.cc/80?u=${seed}`

export const posts: Post[] = [
  { id: 'c1', user: { name: 'Marcus Renn', avatar: avatar('marcus') }, image: img('post-coin1'), caption: 'Finally found a Kennedy half in this condition after two years of hunting local shows.', category: 'Coins', likes: 132, comments: 18, createdAt: '2026-07-27T09:15:00Z' },
  { id: 'c2', user: { name: 'Ines Oduya', avatar: avatar('ines') }, image: img('post-stamp1'), caption: 'My grandmother\'s stamp album turned up this beauty tucked between two blank pages.', category: 'Stamps', likes: 84, comments: 9, createdAt: '2026-07-26T14:02:00Z' },
  { id: 'c3', user: { name: 'Devon Wu', avatar: avatar('devon') }, image: img('post-card1'), caption: 'Pulled this from a sealed box live on stream, still can\'t believe the centering.', category: 'Trading Cards', likes: 501, comments: 76, createdAt: '2026-07-27T18:40:00Z' },
  { id: 'c4', user: { name: 'Priya Chandran', avatar: avatar('priya') }, image: img('post-comic1'), caption: 'Reorganized the long boxes by story arc instead of number, feels so much better.', category: 'Comics', likes: 63, comments: 11, createdAt: '2026-07-25T11:20:00Z' },
  { id: 'c5', user: { name: 'Sofia Marchetti', avatar: avatar('sofia') }, image: img('post-vinyl1'), caption: 'Cleaned this one on the ultrasonic bath, the difference in the runouts is wild.', category: 'Vinyl Records', likes: 210, comments: 24, createdAt: '2026-07-24T08:05:00Z' },
  { id: 'c6', user: { name: 'Tomasz Nowak', avatar: avatar('tomasz') }, image: img('post-figure1'), caption: 'Restrung the joints on this vintage figure myself, tutorial in the comments if anyone wants it.', category: 'Action Figures', likes: 145, comments: 32, createdAt: '2026-07-23T20:11:00Z' },
  { id: 'c7', user: { name: 'Helena Brandt', avatar: avatar('helena') }, image: img('post-watch1'), caption: 'Watchmaker confirmed the movement is untouched since it left the factory.', category: 'Vintage Watches', likes: 312, comments: 41, createdAt: '2026-07-22T13:30:00Z' },
  { id: 'c8', user: { name: 'Grace Whitfield', avatar: avatar('grace') }, image: img('post-book1'), caption: 'The bookseller included a handwritten provenance note from the 1950s sale.', category: 'Antique Books', likes: 97, comments: 14, createdAt: '2026-07-21T16:55:00Z' },
  { id: 'c9', user: { name: 'Marcus Renn', avatar: avatar('marcus') }, image: img('post-coin2'), caption: 'Set up a loupe station at the kitchen table, send help.', category: 'Coins', likes: 58, comments: 6, createdAt: '2026-07-20T10:00:00Z' },
  { id: 'c10', user: { name: 'Devon Wu', avatar: avatar('devon') }, image: img('post-card2'), caption: 'Grading results came back today, six out of eight came back gem mint.', category: 'Trading Cards', likes: 276, comments: 39, createdAt: '2026-07-19T19:22:00Z' },
  { id: 'c11', user: { name: 'Sofia Marchetti', avatar: avatar('sofia') }, image: img('post-vinyl2'), caption: 'Original inner sleeve survived fifty years better than I expected.', category: 'Vinyl Records', likes: 122, comments: 17, createdAt: '2026-07-18T07:45:00Z' },
  { id: 'c12', user: { name: 'Priya Chandran', avatar: avatar('priya') }, image: img('post-comic2'), caption: 'Local shop had a dollar bin gem hiding under a stack of duplicates.', category: 'Comics', likes: 45, comments: 5, createdAt: '2026-07-17T12:10:00Z' },
  { id: 'c13', user: { name: 'Tomasz Nowak', avatar: avatar('tomasz') }, image: img('post-figure2'), caption: 'Display case finally arrived, the whole shelf feels complete now.', category: 'Action Figures', likes: 88, comments: 10, createdAt: '2026-07-16T15:35:00Z' },
  { id: 'c14', user: { name: 'Helena Brandt', avatar: avatar('helena') }, image: img('post-watch2'), caption: 'Side by side with the catalog photo from the original 1978 brochure.', category: 'Vintage Watches', likes: 199, comments: 22, createdAt: '2026-07-15T09:50:00Z' },
  { id: 'c15', user: { name: 'Grace Whitfield', avatar: avatar('grace') }, image: img('post-book2'), caption: 'Rebinding the spine myself using period-appropriate cloth and thread.', category: 'Antique Books', likes: 71, comments: 8, createdAt: '2026-07-14T18:18:00Z' },
  { id: 'c16', user: { name: 'Ines Oduya', avatar: avatar('ines') }, image: img('post-stamp2'), caption: 'Traded three duplicates at the club meeting for one I\'d been chasing all year.', category: 'Stamps', likes: 39, comments: 4, createdAt: '2026-07-13T21:05:00Z' },
]
