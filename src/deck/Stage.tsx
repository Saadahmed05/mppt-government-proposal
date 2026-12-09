import { useEffect, useState, type ReactNode } from 'react'

export const W = 1920
export const H = 1080

/** Scales the fixed 1920x1080 canvas to fit the viewport, letterboxed and centred. */
export function Stage({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])
  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-[#050608]">
      <div className="relative shrink-0 overflow-hidden" style={{ width: W * scale, height: H * scale }}>
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  )
}
