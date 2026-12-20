import Container from '../../ui/Container'
import { SITE_INFO } from '../../data/site'

export default function Footer() {
  return (
    <footer className="bg-obsidian text-on-obsidian">
      <Container className="flex flex-col items-start justify-between gap-gutter-md pt-gutter-xl pb-section sm:flex-row sm:items-center">
        <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
          {SITE_INFO.copyright}
        </span>
        <span className="font-mono text-mono-sm uppercase text-dark-on-surface-variant">
          {SITE_INFO.version}
        </span>
      </Container>
    </footer>
  )
}
