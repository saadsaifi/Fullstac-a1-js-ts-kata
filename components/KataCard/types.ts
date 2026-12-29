export interface KataCardProps {
  title: string
  description?: string
  /** Price in pounds. */
  price: number
  rating?: number
  ratingCount?: number
  inStock?: boolean
}
