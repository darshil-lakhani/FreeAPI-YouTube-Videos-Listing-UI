import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'
import VideoCard from './components/VideoCard'
import VideoCardSkeleton from './components/VideoCardSkeleton'

const API_BASE_URL = 'https://api.freeapi.app/api/v1/public/youtube/videos'

function App() {
  const [videos, setVideos] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState(null)
  const observerTarget = useRef(null)

  // Fetch videos from API
  const fetchVideos = useCallback(async (page) => {
    if (isLoading || !hasMore) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_BASE_URL}?page=${page}&limit=10`)
      if (!response.ok) throw new Error('Failed to fetch videos')

      const data = await response.json()

      if (data.success && data.data?.data) {
        const newVideos = data.data.data.map((item) => ({
          id: item?.items?.id || Math.random(),
          title: item?.items?.snippet?.title || 'Untitled',
          channelTitle: item?.items?.snippet?.channelTitle || 'Unknown Channel',
          thumbnail:
            item?.items?.snippet?.thumbnails?.high?.url ||
            item?.items?.snippet?.thumbnails?.medium?.url ||
            'https://via.placeholder.com/320x180',
          viewCount: item?.items?.statistics?.viewCount || '0',
          likeCount: item?.items?.statistics?.likeCount || '0',
          publishedAt: item?.items?.snippet?.publishedAt,
          duration: item?.items?.contentDetails?.duration || 'N/A',
          description: item?.items?.snippet?.description || '',
        }))

        setVideos((prev) => (page === 1 ? newVideos : [...prev, ...newVideos]))
        setHasMore(data.data.nextPage)
        setCurrentPage(page + 1)

        if (page === 1) {
          window.requestAnimationFrame(() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
          })
        }
      }
    } catch (err) {
      setError('Failed to load videos. Please try again.')
      console.error('Error fetching videos:', err)
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, hasMore])

  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration

    window.history.scrollRestoration = 'manual'
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

    return () => {
      window.history.scrollRestoration = previousScrollRestoration
    }
  }, [])

  // Initial load
  useEffect(() => {
    if (videos.length > 0) return

    const timer = window.setTimeout(() => {
      fetchVideos(1)
    }, 0)

    return () => {
      window.clearTimeout(timer)
    }
  }, [fetchVideos, videos.length])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          videos.length > 0 &&
          !isLoading &&
          hasMore
        ) {
          fetchVideos(currentPage)
        }
      },
      { threshold: 0.1 }
    )

    const currentTarget = observerTarget.current
    if (currentTarget) {
      observer.observe(currentTarget)
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget)
      }
    }
  }, [currentPage, isLoading, hasMore, videos.length, fetchVideos])

  return (
    <div className="youtube-container">
      {/* Header */}
      <header className="youtube-header">
        <div className="header-content">
          <div className="logo">
            <svg
              className="logo-icon"
              viewBox="0 0 48 48"
              fill="currentColor"
            >
              <path d="M43.2 33.9c-.4 2.1-2.1 3.7-4.2 4c-2.3.4-11.8.4-11.8.4s-9.5 0-11.8-.4c-2.1-.3-3.8-1.9-4.2-4C6.8 31.6 6.8 23.5 6.8 23.5s0-8.1.4-9.9c.4-2.1 2.1-3.7 4.2-4c2.3-.4 11.8-.4 11.8-.4s9.5 0 11.8.4c2.1.3 3.8 1.9 4.2 4 .4 1.9.4 9.9.4 9.9s0 8.1-.4 9.9zM19.7 15.6v15.7l11.2-7.9z" />
            </svg>
          </div>
          <h1 className="header-title">YouTube Videos</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="youtube-main">
        {/* Error State */}
        {error && <div className="error-message">{error}</div>}

        {/* Videos Grid */}
        <div className="videos-grid">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <VideoCardSkeleton key={`skeleton-${i}`} />
            ))}
        </div>

        {/* Infinite Scroll Trigger */}
        <div ref={observerTarget} className="scroll-trigger" />

        {/* End of Results */}
        {!hasMore && videos.length > 0 && (
          <div className="end-message">
            <p>No more videos to load</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && videos.length === 0 && (
          <div className="loading-state">
            <div className="spinner"></div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
