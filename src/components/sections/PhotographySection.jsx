import Container from '../../ui/Container'
import SectionHeading from '../../ui/SectionHeading'
import Card from '../../ui/Card'
import { PHOTOS, PHOTOS_SECTION_HEADER } from '../../data/site'

export default function PhotographySection({
  isVisible = true,
  hasTopDivider = true,
  onSelectPhoto,
}) {
  if (!isVisible) return null

  return (
    <section id="fotografia" className="pb-section-lg">
      <Container
        className={
          hasTopDivider ? 'border-t border-light-outline pt-section' : ''
        }
      >
        <SectionHeading
          title={PHOTOS_SECTION_HEADER.titleMain}
          titleAccent={PHOTOS_SECTION_HEADER.titleAccent}
          badge={PHOTOS_SECTION_HEADER.badge}
          className="mb-section"
        />

        <div className="flex flex-col gap-section-lg">
          {PHOTOS.map((photo, index) => {
            const isReversed = index % 2 === 1

            return (
              <article
                key={photo.id}
                className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12"
              >
                <div
                  className={`flex flex-col gap-gutter-md lg:col-span-5 ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className="h-px w-4 bg-accent-gold"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                      {photo.indexLabel}
                    </span>
                  </div>

                  <h3 className="font-serif text-serif-md italic text-light-on-surface">
                    {photo.title}
                  </h3>

                  <p className="max-w-prose font-body text-body-md text-pretty text-light-on-surface-variant">
                    {photo.description}
                  </p>

                  <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant">
                    {photo.specs}
                  </span>
                </div>

                <figure
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}
                >
                  <Card
                    as="button"
                    type="button"
                    onClick={() => onSelectPhoto?.(index)}
                    aria-label={`Ampliar fotografía: ${photo.title}`}
                    className="group block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold"
                  >
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      loading="lazy"
                      className="aspect-4/3 w-full object-cover transition-transform duration-450 ease-media-hover group-hover:scale-105"
                    />
                  </Card>
                </figure>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
