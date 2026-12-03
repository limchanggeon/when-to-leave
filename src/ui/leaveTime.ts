/** 'HH:MM' 을 now 와 같은 날의 그 시각으로. 형식이 틀리면 null. */
export function todayAt(hhmm: string, now: Date): Date | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm)
  if (!m || +m[1] > 23 || +m[2] > 59) return null
  const d = new Date(now)
  d.setHours(+m[1], +m[2], 0, 0)
  return d
}

/** 출근 시각에 근무·휴게 시간(분)을 더한 퇴근 시각. 자정을 넘기면 다음 날 시각이 된다. */
export const leaveAt = (start: Date, workMin: number, breakMin: number): Date =>
  new Date(start.getTime() + (workMin + breakMin) * 60_000)
