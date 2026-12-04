import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/** The warm aurora behind every page: soft blobs that drift on their own and slide with scroll. */
export function AmbientBackground() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const r = useTransform(scrollYProgress, [0, 1], [0, 40])
  return (
    <div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div style={reduce ? undefined : { y: y1 }} className="absolute -top-[20%] -left-[15%] size-[70vmax]">
        <div className="drift-a size-full rounded-full blur-[90px]" style={{ background: 'radial-gradient(circle, var(--blob-blue), transparent 65%)' }} />
      </motion.div>
      <motion.div style={reduce ? undefined : { y: y2, rotate: r }} className="absolute top-[25%] -right-[20%] size-[60vmax]">
        <div className="drift-b size-full rounded-full blur-[90px]" style={{ background: 'radial-gradient(circle, var(--blob-amber), transparent 65%)' }} />
      </motion.div>
      <motion.div style={reduce ? undefined : { y: y1 }} className="absolute -bottom-[30%] left-[10%] size-[65vmax]">
        <div className="drift-c size-full rounded-full blur-[100px]" style={{ background: 'radial-gradient(circle, var(--blob-sky), transparent 65%)' }} />
      </motion.div>
      <motion.div style={reduce ? undefined : { y: y2 }} className="absolute top-[55%] left-[45%] size-[35vmax]">
        <div className="drift-a size-full rounded-full blur-[80px]" style={{ background: 'radial-gradient(circle, var(--blob-rose), transparent 65%)' }} />
      </motion.div>
    </div>
  )
}
