import { cn } from '@/lib/utils'

// Videos keep the original files; each has a poster so the box is never blank while loading.
const POSTER: Record<string, string> = {
  fsSA13BhwKwbKBE3cWT39klZ0: 'LDSA13BhwKwbKBE3cWT39klZ0',
  fsIqKdTJCTpg3iLauNgq51kZ0o: 'oyIqKdTJCTpg3iLauNgq51kZ0o',
  fsHD43JPafytO4hXQweJt2eNlhE: 'JxHD43JPafytO4hXQweJt2eNlhE',
  fsTgsRy7tRIYP6ZxO4EwHdTN0: 'P8TgsRy7tRIYP6ZxO4EwHdTN0',
  fsnUJdksAlAeBYSAm8jLUNoDi8: 'tvnUJdksAlAeBYSAm8jLUNoDi8',
  fsLZECI2l6vtRzFi9L02XRrB90Y: 'H3LZECI2l6vtRzFi9L02XRrB90Y'
}

export function Video({ name, className, priority }: { name: string; className?: string; priority?: boolean }) {
  return (
    <video
      src={`/video/${name}.mp4`}
      poster={`/posters/${POSTER[name]}.v2.webp`}
      autoPlay
      muted
      loop
      playsInline
      preload={priority ? 'auto' : 'metadata'}
      className={cn('size-full rounded-[18px] bg-sand object-cover', className)}
    />
  )
}
