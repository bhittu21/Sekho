import { formatTime } from '../lib/time'

type Props = {
  start: number
  end: number
  fullMinutes: number
  showTimes?: boolean
  done?: boolean
  dim?: boolean
  onDark?: boolean
  className?: string
}

/** The signature: a full video as a bar, with the minutes Sekho kept highlighted. */
export function CutBar({ start, end, fullMinutes, showTimes = false, done = false, dim = false, onDark = false, className = '' }: Props) {
  const total = fullMinutes * 60
  const left = (start / total) * 100
  const width = Math.max(2, ((end - start) / total) * 100)
  const fill = onDark ? 'bg-on-brand' : done ? 'bg-done' : dim ? 'bg-muted/45' : 'bg-brand'
  const track = onDark ? 'bg-brand-track' : 'bg-paper-3'
  const mark = onDark ? 'bg-on-brand/60' : 'bg-ink/45'
  return (
    <div className={className}>
      <div className={`relative h-2 rounded-full ${track}`} aria-hidden="true">
        <div className={`absolute inset-y-0 rounded-full ${fill}`} style={{ left: `${left}%`, width: `${width}%` }} />
        <div className={`absolute -top-1 -bottom-1 w-px ${mark}`} style={{ left: `${left}%` }} />
        <div className={`absolute -top-1 -bottom-1 w-px ${mark}`} style={{ left: `${left + width}%` }} />
      </div>
      {showTimes && (
        <div className={`mt-1.5 flex justify-between font-mono text-[0.8125rem] ${onDark ? 'text-on-brand-muted' : 'text-muted'}`}>
          <span>{formatTime(start)}–{formatTime(end)}</span>
          <span>of {formatTime(total)}</span>
        </div>
      )}
    </div>
  )
}
