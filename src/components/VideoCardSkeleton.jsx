import '../styles/VideoCardSkeleton.css'

export default function VideoCardSkeleton() {
  return (
    <div className="video-card-skeleton">
      <div className="skeleton-thumbnail"></div>
      <div className="skeleton-info">
        <div className="skeleton-title"></div>
        <div className="skeleton-channel"></div>
        <div className="skeleton-stats"></div>
      </div>
    </div>
  )
}
