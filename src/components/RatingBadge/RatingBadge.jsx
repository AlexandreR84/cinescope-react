import { Star } from 'lucide-react'
import styles from './RatingBadge.module.css'

function RatingBadge({ rating }) {
  return (
    <span className={styles.badge}>
      <Star size={15} fill="currentColor" />
      {rating.toFixed(1)}
    </span>
  )
}

export default RatingBadge
