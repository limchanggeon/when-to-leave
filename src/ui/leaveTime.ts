/** 'HH:MM' 을 now 와 같은 날의 그 시각으로. 형식이 틀리면 null. */
export function todayAt(hhmm: string, now: Date): Date | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm)
  if (!m || +m[1] > 23 || +m[2] > 59) return null
  const d = new Date(now)
  d.setHours(+m[1], +m[2], 0, 0)
  return d
}

/** 퇴근 시각까지 남은 분(올림). 이미 지났으면 0 이하. */
export const minutesLeft = (end: Date, now: Date): number => Math.ceil((end.getTime() - now.getTime()) / 60_000)
