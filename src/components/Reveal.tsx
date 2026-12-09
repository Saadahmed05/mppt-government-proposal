import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useIsStatic } from '../deck/context'

type Props = {
  children: ReactNode
  /** Seconds. Use step * 0.08 for staggered lists. */
  delay?: number
  y?: number
  x?: number
  className?: string
  as?: 'div' | 'li' | 'span'
}

/** Enter animation for slide elements. Renders the final state in print / thumbnail mode. */
export function Reveal({ children, delay = 0, y = 28, x = 0, className, as = 'div' }: Props) {
  const isStatic = useIsStatic()
  if (isStatic) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }
  const M = as === 'li' ? motion.li : as === 'span' ? motion.span : motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, x, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, x: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.9, delay: 0.15 + delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  )
}

/** Grows from 0 → full along an axis (bars, rules, progress). */
export function Grow({
  children,
  delay = 0,
  axis = 'x',
  className,
  style,
}: {
  children?: ReactNode
  delay?: number
  axis?: 'x' | 'y'
  className?: string
  style?: React.CSSProperties
}) {
  const isStatic = useIsStatic()
  if (isStatic) return <div className={className} style={style}>{children}</div>
  return (
    <motion.div
      className={className}
      style={{ ...style, transformOrigin: axis === 'x' ? 'left center' : 'center bottom' }}
      initial={axis === 'x' ? { scaleX: 0 } : { scaleY: 0 }}
      animate={axis === 'x' ? { scaleX: 1 } : { scaleY: 1 }}
      transition={{ duration: 1.1, delay: 0.3 + delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
