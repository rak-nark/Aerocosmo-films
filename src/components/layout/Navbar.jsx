import { useEffect, useRef, useState } from 'react'
import Container from '../../ui/Container'
import Icon from '../../ui/Icon'
import { NAV_LINKS, SITE_INFO } from '../../data/site'

const INSTAGRAM = SITE_INFO.socials.find((s) => s.id === 'instagram')
const YOUTUBE = SITE_INFO.socials.find((s) => s.id === 'youtube')

export default function Navbar({ onNavSelect }) {
  const [isOpen, setIsOpen] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }

    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isOpen])

  const handleLinkClick = (href) => {
    setIsOpen(false)
    onNavSelect?.(href)
  }

  return (
    <header
      ref={headerRef}
      className="relative z-30 border-b border-dark-outline/60 bg-obsidian/40"
    >
      <Container className="flex h-24 items-center justify-between gap-gutter-lg">
        <a
          href="#inicio"
          aria-label={SITE_INFO.name}
          className="group inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
        >
          <img
            src={SITE_INFO.logoSrc}
            alt={SITE_INFO.logoAlt}
            width={1080}
            height={1078}
            className="h-14 w-auto object-contain mix-blend-screen transition-opacity duration-200 ease-state-change group-hover:opacity-85"
          />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-gutter-xl md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleLinkClick(link.href)}
              className="font-label text-label-lg text-dark-on-surface-variant transition-colors duration-200 ease-state-change hover:text-on-obsidian focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-md">
          {INSTAGRAM && (
            <a
              href={INSTAGRAM.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Aerocosmo Films"
              className="hidden h-8 w-8 items-center justify-center text-dark-on-surface-variant transition-colors duration-200 ease-state-change hover:text-accent-gold sm:inline-flex"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </a>
          )}

          {YOUTUBE && (
            <a
              href={YOUTUBE.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube de Aerocosmo Films"
              className="hidden h-8 w-8 items-center justify-center text-dark-on-surface-variant transition-colors duration-200 ease-state-change hover:text-accent-gold sm:inline-flex"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="2" y="5" width="20" height="14" rx="3" />
                <polygon
                  points="10,9 16,12 10,15"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
          )}

          <button
            ref={toggleRef}
            type="button"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-dark-outline text-on-obsidian transition-colors duration-200 ease-state-change hover:border-accent-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold md:hidden"
          >
            <Icon name={isOpen ? 'close' : 'menu'} className="text-title-lg" />
          </button>
        </div>
      </Container>

      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="border-t border-dark-outline bg-obsidian px-gutter-lg py-gutter-lg md:hidden"
        >
          <div className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="py-gutter-xs font-title text-title-md text-on-obsidian transition-colors duration-200 ease-state-change hover:text-accent-gold"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
