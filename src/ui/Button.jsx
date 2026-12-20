const VARIANTS = {
  underline:
    'self-start inline-flex items-center gap-gutter-sm border-b border-light-outline py-gutter-xs font-label text-label-lg text-light-on-surface transition-colors duration-200 ease-state-change hover:border-accent-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold',
  icon:
    'inline-flex h-10 w-10 items-center justify-center rounded-none border border-dark-outline bg-graphite text-on-graphite transition-colors duration-200 ease-state-change hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold',
  primary:
    'inline-flex items-center justify-center gap-gutter-sm rounded-none bg-obsidian px-gutter-lg py-gutter-sm font-label text-label-lg text-on-obsidian transition-colors duration-200 ease-state-change hover:bg-graphite focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold',
  outline:
    'inline-flex items-center justify-center gap-gutter-sm rounded-none border border-dark-outline px-gutter-lg py-gutter-sm font-label text-label-lg text-on-obsidian transition-colors duration-200 ease-state-change hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent-gold',
}

export default function Button({
  as = 'button',
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  /** @type {any} */
  const Component = as
  const defaultProps =
    as === 'button' && !props.type ? { type: 'button' } : {}

  return (
    <Component
      {...defaultProps}
      className={`${VARIANTS[variant] ?? VARIANTS.primary} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
