import { useState } from 'react'
import { PlayCircle } from 'lucide-react'
import type { Lesson } from '../data/demo'
import { PLACEHOLDER_VIDEO } from '../data/demo'
import { CutBar } from './CutBar'
import { Skeleton } from './Skeleton'
import { formatTime } from '../lib/time'

export function VideoPlayer({ lesson }: { lesson: Lesson }) {
  const [loaded, setLoaded] = useState(false)
  if (lesson.videoId === PLACEHOLDER_VIDEO) {
    return (
      <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-panel border border-rule bg-paper-3 p-4 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm text-muted">{lesson.channel}</p>
          <p className="font-mono text-sm text-muted">{formatTime(lesson.start)}–{formatTime(lesson.end)}</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <PlayCircle aria-hidden className="size-10 text-accent sm:size-16" strokeWidth={1.5} />
          <p className="text-ink-2">Video placeholder</p>
          <p className="hidden max-w-xs text-sm text-muted sm:block">Paste a real YouTube ID for this lesson in <code className="text-ink-2">src/data/demo.ts</code></p>
        </div>
        <CutBar start={lesson.start} end={lesson.end} fullMinutes={lesson.fullVideoMinutes} />
      </div>
    )
  }
  const src = `https://www.youtube-nocookie.com/embed/${lesson.videoId}?start=${lesson.start}&end=${lesson.end}&rel=0&modestbranding=1`
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-panel border border-rule bg-paper-3">
      {!loaded && <Skeleton className="absolute inset-0 rounded-none" />}
      <iframe
        key={lesson.id}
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
