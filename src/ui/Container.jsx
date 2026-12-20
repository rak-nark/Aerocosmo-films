export default function Container({ children, className = '' }) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-gutter-lg md:px-page-margin ${className}`}
    >
      {children}
    </div>
  )
}
