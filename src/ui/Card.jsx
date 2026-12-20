export default function Card({
  as = 'div',
  children,
  className = '',
  ...props
}) {
  /** @type {any} */
  const Component = as

  return (
    <Component
      className={`overflow-hidden rounded-none bg-light-surface-container ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
