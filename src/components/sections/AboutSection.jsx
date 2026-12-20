import Container from '../../ui/Container'
import SectionHeading from '../../ui/SectionHeading'
import { ABOUT_DATA } from '../../data/site'

export default function AboutSection() {
  return (
    <section
      id="nosotros"
      className="border-t border-light-outline bg-light-surface-container-low"
    >
      <Container className="py-section-lg">
        <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={ABOUT_DATA.eyebrow}
              title={ABOUT_DATA.title}
            />
          </div>

          <div className="flex flex-col gap-gutter-xl lg:col-span-7">
            <p className="max-w-prose font-body text-body-lg text-pretty text-light-on-surface-variant">
              {ABOUT_DATA.description}
            </p>

            <div className="grid grid-cols-1 gap-gutter-lg border-t border-light-outline pt-gutter-lg sm:grid-cols-3">
              {ABOUT_DATA.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md tabular-nums text-light-on-surface">
                    {stat.value}
                  </span>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
