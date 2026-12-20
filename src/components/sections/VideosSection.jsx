import Container from '../../ui/Container'
import SectionHeading from '../../ui/SectionHeading'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import { VIDEOS, VIDEOS_SECTION_HEADER } from '../../data/site'

export default function VideosSection({ isVisible = true, onPlayVideo }) {
  if (!isVisible) return null

  return (
    <section id="videos" className="pb-section-lg">
      <Container>
        <SectionHeading
          title={VIDEOS_SECTION_HEADER.titleMain}
          titleAccent={VIDEOS_SECTION_HEADER.titleAccent}
          badge={VIDEOS_SECTION_HEADER.badge}
          className="mb-section"
        />

        <div className="flex flex-col gap-section-lg">
          {VIDEOS.map((video, index) => {
            const isReversed = index % 2 === 1
            const handleOpen = () =>
              onPlayVideo?.({
                youtubeId: video.youtubeId,
                title: video.title,
                meta: video.modalMeta,
              })

            return (
              <article
                key={video.id}
                className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12"
              >
                <div
                  className={`flex flex-col gap-gutter-md lg:col-span-5 ${isReversed ? 'lg:order-2' : ''
                    }`}
                >
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className="h-px w-4 bg-accent-gold"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      {video.indexLabel}
                    </span>
                  </div>

                  <h3 className="font-serif text-serif-md italic text-light-on-surface">
                    {video.title}
                  </h3>

                  <p className="max-w-prose font-body text-body-md text-pretty text-light-on-surface-variant">
                    {video.description}
                  </p>

                  <Button variant="underline" onClick={handleOpen}>
                    <span>Ver película 4K</span>
                    <span
                      className="material-symbols-outlined text-title-md text-accent-gold"
                      aria-hidden="true"
                    >
                      play_arrow
                    </span>
                  </Button>
                </div>

                <Card
                  as="button"
                  type="button"
                  onClick={handleOpen}
                  aria-label={`Reproducir película 4K: ${video.title}`}
                  className={`group relative aspect-video w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold lg:col-span-7 ${isReversed ? 'lg:order-1' : ''
                    }`}
                >
                  <img
                    src={video.image}
                    alt={video.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-450 ease-media-hover group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-obsidian/25 opacity-0 transition-opacity duration-450 ease-media-hover group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-accent-gold/70 bg-obsidian/85 text-on-obsidian">
                      <span
                        className="material-symbols-outlined material-symbols-filled text-headline-md"
                        aria-hidden="true"
                      >
                        play_arrow
                      </span>
                    </span>
                  </div>
                </Card>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
