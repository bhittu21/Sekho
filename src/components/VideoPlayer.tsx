import { useEffect, useRef, useState } from 'react'
import type { Lesson } from '../data/demo'
import { Skeleton } from './Skeleton'

/** The lesson's clip, embedded from youtube-nocookie.com with its start and end. */
export function VideoPlayer({ lesson }: { lesson: Lesson }) {
  const [loaded, setLoaded] = useState(false)
  // A cross-origin iframe takes keyboard focus into its own document, so the ring is drawn on the frame from React state.
  const [focused, setFocused] = useState(false)
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const check = () => window.setTimeout(() => setFocused(document.activeElement === frame.current), 0)
    window.addEventListener('blur', check)
    window.addEventListener('focus', check)
    document.addEventListener('focusin', check)
    return () => { window.removeEventListener('blur', check); window.removeEventListener('focus', check); document.removeEventListener('focusin', check) }
  }, [])
  const src = `https://www.youtube-nocookie.com/embed/${lesson.videoId}?start=${lesson.start}&end=${lesson.end}&rel=0&modestbranding=1`
  return (
    <div className={`relative aspect-video w-full overflow-hidden rounded-panel border border-paper-2 bg-paper-3 shadow-lift ${focused ? 'outline-2 outline-offset-2 outline-accent' : ''}`}>
      {!loaded && <Skeleton className="absolute inset-0 rounded-none" />}
      <iframe
        key={lesson.id}
        ref={frame}
        className="absolute inset-0 size-full"
        src={src}
        title={`${lesson.topic} (${lesson.channel})`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        onLoad={() => setLoaded(true)}
      />
    </div>
  )
}
