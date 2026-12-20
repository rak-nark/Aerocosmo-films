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

export default function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)
  const titleId = useId()
  const metaId = useId()

  const isOpen = activeIndex !== null && photos[activeIndex] != null
  const currentPhoto = isOpen ? photos[activeIndex] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onPrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNext()
      }
    }

    dialog.addEventListener('close', handleClose)
    dialog.addEventListener('keydown', handleKeyDown)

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
        dialog.removeEventListener('keydown', handleKeyDown)
        dialog.removeEventListener('pointerdown', handlePointerDown)
        dialog.removeEventListener('pointerup', handlePointerUp)
      }
    }

    return () => {
      dialog.removeEventListener('close', handleClose)
      dialog.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose, onPrev, onNext])

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      aria-describedby={metaId}
      className="m-auto w-[calc(100%-2rem)] max-w-6xl rounded-none border border-dark-outline bg-obsidian p-gutter-lg text-on-obsidian"
    >
      <header className="mb-gutter-lg flex items-center justify-between gap-gutter-md border-b border-dark-outline pb-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 id={titleId} className="font-title text-title-lg text-on-obsidian">
            {currentPhoto?.title ?? 'Fotografía'}
          </h2>
          <p
            id={metaId}
            className="font-label text-label-sm uppercase text-dark-on-surface-variant"
          >
            {currentPhoto?.modalMeta ?? 'FOTOGRAFÍA · 2026'}
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <Button
            variant="icon"
            aria-label="Fotografía anterior"
            onClick={onPrev}
          >
            <Icon name="chevronLeft" className="text-title-lg" />
          </Button>
          <Button
            variant="icon"
            aria-label="Siguiente fotografía"
            onClick={onNext}
          >
            <Icon name="chevronRight" className="text-title-lg" />
          </Button>
          <Button
            variant="icon"
            autoFocus
            aria-label="Cerrar visor de fotografía"
            onClick={() => dialogRef.current?.close()}
          >
            <Icon name="close" className="text-title-lg" />
          </Button>
        </div>
      </header>

      <div className="flex items-center justify-center bg-obsidian">
        {currentPhoto && (
          <img
            src={currentPhoto.image}
            alt={currentPhoto.alt}
            className="max-h-[75vh] w-auto max-w-full rounded-none object-contain"
          />
        )}
      </div>
    </dialog>
  )
}
