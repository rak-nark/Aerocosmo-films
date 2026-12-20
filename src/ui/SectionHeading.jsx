export default function SectionHeading({
  eyebrow = undefined,
  title,
  titleAccent = undefined,
  badge = undefined,
  description = undefined,
  className = '',
}) {
  if (badge) {
    return (
      <div
        className={`flex flex-col justify-between gap-gutter-sm sm:flex-row sm:items-center sm:gap-gutter-md ${className}`}
      >
        <h2 className="font-headline text-headline-lg-mobile text-balance text-light-on-surface md:text-headline-lg">
          {title}{' '}
          {titleAccent && (
            <span className="font-serif text-serif-md font-normal italic">
              {titleAccent}
            </span>
          )}
        </h2>
        <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
          {badge}
        </span>
      </div>
    )
  }

  return (
    <div className={`flex flex-col gap-gutter-md ${className}`}>
      {eyebrow && (
        <div className="flex items-center gap-gutter-sm">
          <span className="h-px w-4 bg-accent-gold" aria-hidden="true" />
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            {eyebrow}
          </span>
        </div>
      )}
      <h2 className="font-headline text-headline-lg-mobile text-balance text-light-on-surface md:text-headline-lg">
        {title}
        {titleAccent && (
          <>
            {' '}
            <span className="font-serif text-serif-md font-normal italic">
              {titleAccent}
            </span>
          </>
        )}
      </h2>
      {description && (
        <p className="max-w-prose font-body text-body-lg text-pretty text-light-on-surface-variant">
          {description}
        </p>
      )}
    </div>
  )
}
