import { useEffect, useState } from 'react'
import { usePageMeta } from '../usePageMeta'
import { usePrefs } from '../PrefsContext'
import { SiteHeader } from '../components/SiteHeader'
import { SiteFooter } from '../components/SiteFooter'
import { leaveAt, todayAt } from '../leaveTime'

const hhmm = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`

/**
 * 퇴근시간 계산기. 이벤트성 화면이다.
 * shortcut: 한국어 문구를 화면에 바로 적었다 — 상시 기능이 되면 사전(i18n)으로 옮긴다.
 */
export function LeavePage() {
  usePageMeta('퇴근시간 계산기', '출근 시각만 넣으면 퇴근 시각과 남은 시간을 알려줍니다.')
  const { t } = usePrefs()
  const [start, setStart] = useState('09:00')
  const [work, setWork] = useState(8)
  const [rest, setRest] = useState(60)
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const s = todayAt(start, now)
  const end = s && leaveAt(s, work * 60, rest)
  const left = end ? Math.ceil((end.getTime() - now.getTime()) / 60_000) : null

  return (
    <div className="page">
      <SiteHeader t={t} solid />
      <main className="doc leave">
        <h1 className="doc__title">퇴근시간 계산기</h1>
        <p className="doc__lead">출근 시각만 넣으면 언제 퇴근하는지 알려드립니다.</p>

        <div className="leave__form">
          <label>
            <span>출근 시각</span>
            <input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
          </label>
          <label>
            <span>근무 시간(시간)</span>
            <input type="number" min={0} max={24} value={work} onChange={(e) => setWork(Math.max(0, +e.target.value))} />
          </label>
          <label>
            <span>휴게 시간(분)</span>
            <input type="number" min={0} max={240} step={10} value={rest} onChange={(e) => setRest(Math.max(0, +e.target.value))} />
          </label>
        </div>

        {end && left !== null && (
          <section className="leave__result" aria-live="polite">
            <p className="leave__label">퇴근 시각</p>
            <p className="leave__time num">{hhmm(end)}</p>
            <p className="leave__left">
              {left > 0 ? `퇴근까지 ${Math.floor(left / 60)}시간 ${left % 60}분` : '퇴근하세요! 오늘도 수고하셨습니다'}
            </p>
          </section>
        )}
      </main>
      <SiteFooter t={t} />
    </div>
  )
}
