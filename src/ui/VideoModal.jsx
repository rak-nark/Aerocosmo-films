import { useEffect, useId, useRef } from 'react'
import Button from './Button'
import Icon from './Icon'

function isPointerOutsideDialog(event, dialog) {
  const rect = dialog.getBoundingClientRect()
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
}

export default function VideoModal({ video, onClose }) {
  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)
  const titleId = useId()
  const metaId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (video) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [video])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    dialog.addEventListener('close', handleClose)

    // Fallback de light-dismiss para navegadores sin soporte nativo de closedby
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const handlePointerDown = (event) => {
        pressedOutsideRef.current = isPointerOutsideDialog(event, dialog)
      }
      const handlePointerUp = (event) => {
        if (pressedOutsideRef.current && isPointerOutsideDialog(event, dialog)) {
          dialog.close()
        }
        pressedOutsideRef.current = false
      }

      dialog.addEventListener('pointerdown', handlePointerDown)
      dialog.addEventListener('pointerup', handlePointerUp)

      return () => {
        dialog.removeEventListener('close', handleClose)
        dialog.removeEventListener('pointerdown', handlePointerDown)
        dialog.removeEventListener('pointerup', handlePointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
    }
  }, [onClose])

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      aria-describedby={metaId}
      className="m-auto w-[calc(100%-2rem)] max-w-5xl rounded-none border border-dark-outline bg-obsidian p-gutter-lg text-on-obsidian"
    >
      <header className="mb-gutter-md flex items-center justify-between gap-gutter-md border-b border-dark-outline pb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 id={titleId} className="font-title text-title-lg text-on-obsidian">
            {video?.title ?? 'Título del proyecto'}
          </h2>
          <p
            id={metaId}
            className="font-label text-label-sm uppercase text-dark-on-surface-variant"
          >
            {video?.meta ?? 'DRON 4K · 2026'}
          </p>
        </div>
        <Button
          variant="icon"
          autoFocus
          aria-label="Cerrar reproductor de video"
          onClick={() => dialogRef.current?.close()}
        >
          <Icon name="close" className="text-title-lg" />
        </Button>
      </header>

      <div className="aspect-video w-full bg-dark-surface-container-low">
        {video && (
          <iframe
            className="h-full w-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={`Reproductor de video: ${video.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </dialog>
  )
}
