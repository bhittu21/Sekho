/** A labelled stand-in for the real QR code (generated from the verify URL in a later round). */
export function QrPlaceholder({ className = '' }: { className?: string }) {
  return (
    <div className={`grid aspect-square place-items-center rounded-control border-2 border-dashed border-current p-2 text-center ${className}`}>
      <span className="text-[0.75rem] leading-tight">QR code placeholder</span>
    </div>
  )
}
