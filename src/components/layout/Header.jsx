import Container from '../../ui/Container'
import Icon from '../../ui/Icon'
import Navbar from './Navbar'
import { HERO_DATA } from '../../data/site'

export default function Header({ onPlayVideo, onNavSelect }) {
  const handlePlayShowreel = () => {
    onPlayVideo?.({
      youtubeId: HERO_DATA.showreel.youtubeId,
      title: HERO_DATA.showreel.title,
      meta: HERO_DATA.showreel.meta,
    })
  }

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-obsidian text-on-obsidian"
    >
      {/* Fondo visual inicial a pantalla completa */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_DATA.image.src}
          alt={HERO_DATA.image.alt}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-obsidian/65" />
      </div>

      {/* Barra de navegación minimalista integrada sobre el hero */}
      <Navbar onNavSelect={onNavSelect} />

      {/* Contenido central del Hero con disparador del Showreel 4K */}
      <Container className="relative z-20 flex flex-col gap-gutter-xl py-section">
        <div className="flex max-w-3xl flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="h-px w-6 bg-accent-gold" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase text-on-obsidian">
              {HERO_DATA.eyebrow}
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile text-balance text-on-obsidian md:text-display-lg">
            {HERO_DATA.titleStart}{' '}
            <span className="font-serif text-serif-lg-mobile font-normal italic md:text-serif-lg">
              {HERO_DATA.titleAccent}
            </span>
          </h1>

          <p className="max-w-prose font-body text-body-lg text-pretty text-on-obsidian">
            {HERO_DATA.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-lg border-t border-dark-outline/60 pt-gutter-lg">
          <button
            type="button"
            onClick={handlePlayShowreel}
            className="group inline-flex items-center gap-gutter-md text-on-obsidian transition-colors duration-200 ease-state-change hover:text-accent-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-accent-gold/80 bg-obsidian/80 text-on-obsidian transition-transform duration-450 ease-media-hover group-hover:scale-105">
              <Icon name="play" className="text-headline-md" />
            </span>
            <span className="flex flex-col text-left">
              <span className="font-label text-label-lg uppercase tracking-wider">
                {HERO_DATA.showreel.buttonLabel}
              </span>
              <span className="font-mono text-mono-sm uppercase text-dark-on-surface-variant">
                {HERO_DATA.showreel.durationLabel}
              </span>
            </span>
          </button>

          <a
            href={HERO_DATA.exploreHref}
            className="inline-flex items-center gap-gutter-sm text-dark-on-surface-variant transition-colors duration-200 ease-state-change hover:text-on-obsidian focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
          >
            <span className="font-label text-label-sm uppercase">
              {HERO_DATA.exploreLabel}
            </span>
            <Icon name="arrowDown" className="text-title-md" />
          </a>
        </div>
      </Container>
    </section>
  )
}
