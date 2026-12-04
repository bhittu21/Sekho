import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function Toast({ message, onClose }: { message: string | null; onClose: () => void }) {
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex max-w-md items-start gap-3 rounded-panel glass-strong border-accent/40 px-4 py-3"
            role="status"
          >
            <Sparkles aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" />
            <p className="text-ink">{message}</p>
            <button onClick={onClose} className="press -mr-1 ml-1 rounded-control px-2 text-sm text-muted hover:text-ink">
              OK
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
