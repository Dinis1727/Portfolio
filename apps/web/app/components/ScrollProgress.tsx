'use client'

import { useEffect, useRef } from 'react'
import styles from '../page.module.css'

export default function ScrollProgress() {
  const fill = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (fill.current) fill.current.style.transform = `scaleY(${progress})`
      frame = 0
    }
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(document.body)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    update()

    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      resizeObserver.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className={styles.scrollProgress} aria-hidden="true">
      <span ref={fill} className={styles.scrollProgressFill} />
    </div>
  )
}
