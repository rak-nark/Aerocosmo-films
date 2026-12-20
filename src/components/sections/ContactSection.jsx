import Container from '../../ui/Container'
import { SITE_INFO } from '../../data/site'

export default function ContactSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="border-t border-dark-outline bg-obsidian text-on-obsidian"
    >
      <Container className="pt-section">
        <h2 id="contacto-title" className="sr-only">
          Contacto
        </h2>
        <div className="grid grid-cols-1 gap-gutter-xl border-b border-dark-outline pb-section md:grid-cols-12">
          <div className="flex flex-col gap-gutter-md md:col-span-6">
            <a
              href="#inicio"
              aria-label={SITE_INFO.name}
              className="inline-flex w-fit items-center"
            >
              <img
                src={SITE_INFO.logoSrc}
                alt={SITE_INFO.logoAlt}
                width={1080}
                height={1078}
                loading="lazy"
                className="h-16 w-auto object-contain mix-blend-screen"
              />
            </a>
            <p className="max-w-prose font-body text-body-md text-dark-on-surface-variant">
              {SITE_INFO.description}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm md:col-span-3">
            <span className="mb-gutter-xs font-label text-label-sm uppercase text-dark-on-surface-variant">
              CONTACTO DIRECTO
            </span>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="font-body text-body-md text-on-obsidian transition-colors duration-200 ease-state-change hover:text-accent-gold"
            >
              {SITE_INFO.email}
            </a>
          </div>

          <div className="flex flex-col gap-gutter-sm md:col-span-3">
            <span className="mb-gutter-xs font-label text-label-sm uppercase text-dark-on-surface-variant">
              REDES SOCIALES
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              {SITE_INFO.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-body-md text-on-obsidian transition-colors duration-200 ease-state-change hover:text-accent-gold"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
