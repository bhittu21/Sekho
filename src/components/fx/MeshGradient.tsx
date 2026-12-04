import type { RefObject } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const blob = (color: string) => ({ background: `radial-gradient(circle, ${color}, transparent 62%)` })

/** A navy mesh gradient whose colour pools drift on their own and swing as the section scrolls past. */
export function MeshGradient({ target }: { target: RefObject<HTMLElement | null> }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end start'] })
  const a = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const b = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  const rot = useTransform(scrollYProgress, [0, 1], [0, 60])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.35])
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden" style={{ backgroundColor: 'var(--mesh-base)' }}>
      <motion.div style={reduce ? undefined : { y: a, rotate: rot }} className="absolute -top-1/3 -left-1/4 size-[80vmax] max-w-none">
        <div className="drift-a size-full rounded-full blur-[70px]" style={blob('var(--mesh-blue)')} />
      </motion.div>
      <motion.div style={reduce ? undefined : { y: b, scale }} className="absolute -top-1/4 -right-1/4 size-[60vmax]">
        <div className="drift-b size-full rounded-full blur-[70px]" style={blob('var(--mesh-sky)')} />
      </motion.div>
      <motion.div style={reduce ? undefined : { x: b }} className="absolute -bottom-1/2 left-1/4 size-[70vmax]">
        <div className="drift-c size-full rounded-full blur-[80px]" style={blob('var(--mesh-teal)')} />
      </motion.div>
      <motion.div style={reduce ? undefined : { y: a, x: a }} className="absolute top-1/3 right-[5%] size-[38vmax]">
        <div className="drift-b size-full rounded-full opacity-85 blur-[70px]" style={blob('var(--mesh-amber)')} />
      </motion.div>
      {/* keeps text contrast steady over the brightest pools */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, var(--mesh-base) 0%, transparent 70%)', opacity: 0.55 }} />
    </div>
  )
}
