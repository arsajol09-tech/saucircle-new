import { ReactNode, useEffect } from 'react'

type Props = { open: boolean; onClose: () => void; title: string; side?: 'bottom' | 'right'; children: ReactNode }

export default function Sheet({ open, onClose, title, side = 'bottom', children }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  const pos =
    side === 'bottom'
      ? 'inset-x-0 bottom-0 mx-auto max-w-2xl rounded-t-2xl pb-[env(safe-area-inset-bottom)]'
      : 'inset-y-0 right-0 w-72 max-w-[85%] pt-[env(safe-area-inset-top)]'
  return (
    <div className="fixed inset-0 z-40" role="dialog" aria-modal="true" aria-label={title}>
      <button className="absolute inset-0 bg-ink/40" onClick={onClose} aria-label="Close" />
      <div className={`absolute bg-white ${pos}`}>
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <h2 className="text-base font-semibold">{title}</h2>
          <button onClick={onClose} className="text-sm text-ink/60">Close</button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}
