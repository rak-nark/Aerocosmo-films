import { useCallback, useState } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import PortfolioSection from './components/sections/PortfolioSection'
import VideosSection from './components/sections/VideosSection'
import PhotographySection from './components/sections/PhotographySection'
import AboutSection from './components/sections/AboutSection'
import ContactSection from './components/sections/ContactSection'
import VideoModal from './ui/VideoModal'
import PhotoLightbox from './ui/PhotoLightbox'
import ScrollProgressBar from './ui/ScrollProgressBar'
import { PHOTOS } from './data/site'

function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeVideo, setActiveVideo] = useState(null)
  const [activePhotoIndex, setActivePhotoIndex] = useState(null)

  const showVideos = activeFilter === 'all' || activeFilter === 'videos'
  const showPhotos = activeFilter === 'all' || activeFilter === 'photos'

  const handleNavSelect = useCallback((href) => {
    if (href === '#videos') {
      setActiveFilter((current) => (current === 'photos' ? 'videos' : current))
    } else if (href === '#fotografia') {
      setActiveFilter((current) => (current === 'videos' ? 'photos' : current))
    }
  }, [])

  const handleCloseVideo = useCallback(() => {
    setActiveVideo(null)
  }, [])

  const handleClosePhoto = useCallback(() => {
    setActivePhotoIndex(null)
  }, [])

  const handlePrevPhoto = useCallback(() => {
    setActivePhotoIndex((current) => {
      if (current === null) return null
      return (current - 1 + PHOTOS.length) % PHOTOS.length
    })
  }, [])

  const handleNextPhoto = useCallback(() => {
    setActivePhotoIndex((current) => {
      if (current === null) return null
      return (current + 1) % PHOTOS.length
    })
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-light-surface text-light-on-surface">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-gutter-md focus:top-gutter-md focus:z-50 focus:border focus:border-accent-gold focus:bg-obsidian focus:px-gutter-md focus:py-gutter-sm focus:font-label focus:text-label-lg focus:text-on-obsidian"
      >
        Saltar al contenido principal
      </a>

      <ScrollProgressBar />
      <Header
        onPlayVideo={setActiveVideo}
        onNavSelect={handleNavSelect}
      />

      <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
        <PortfolioSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        <VideosSection
          isVisible={showVideos}
          onPlayVideo={setActiveVideo}
        />
        <PhotographySection
          isVisible={showPhotos}
          hasTopDivider={showVideos}
          onSelectPhoto={setActivePhotoIndex}
        />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />

      <VideoModal video={activeVideo} onClose={handleCloseVideo} />

      <PhotoLightbox
        photos={PHOTOS}
        activeIndex={activePhotoIndex}
        onClose={handleClosePhoto}
        onPrev={handlePrevPhoto}
        onNext={handleNextPhoto}
      />
    </div>
  )
}

export default App
