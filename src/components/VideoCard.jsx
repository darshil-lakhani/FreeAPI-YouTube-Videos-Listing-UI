import { useState } from 'react'
import '../styles/VideoCard.css'

function formatViews(count) {
  const num = parseInt(count, 10)
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}

function formatDate(dateString) {
  if (!dateString) return 'Unknown date'
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now - date)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`
  return `${Math.floor(diffDays / 365)} years ago`
}

function extractYouTubeDuration(duration) {
  if (!duration) return '0:00'

  // Parse ISO 8601 duration format (e.g., "PT1H23M45S")
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return '0:00'

  const hours = parseInt(match[1]) || 0
  const minutes = parseInt(match[2]) || 0
  const seconds = parseInt(match[3]) || 0

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export default function VideoCard({ video }) {
  const [imageError, setImageError] = useState(false)

  const handleImageError = () => {
    setImageError(true)
  }

  return (
    <article className="video-card" role="article">
      {/* Thumbnail Container */}
      <div className="video-thumbnail-container">
        {imageError ? (
          <div className="video-thumbnail-placeholder">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
            </svg>
          </div>
        ) : (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="video-thumbnail"
            onError={handleImageError}
            loading="lazy"
          />
        )}
        <div className="video-duration">
          {extractYouTubeDuration(video.duration)}
        </div>
        <div className="video-overlay"></div>
      </div>

      {/* Video Info */}
      <div className="video-info">
        <h3 className="video-title" title={video.title}>
          {video.title}
        </h3>
        <p className="video-channel">{video.channelTitle}</p>
        <div className="video-stats">
          <span className="video-views">
            {formatViews(video.viewCount)} views
          </span>
          <span className="video-date">
            {formatDate(video.publishedAt)}
          </span>
        </div>
      </div>
    </article>
  )
}
