import { useEffect, useState } from 'react'
import { usePageMeta } from '../usePageMeta'
import { usePrefs } from '../PrefsContext'
import { SiteHeader } from '../components/SiteHeader'
import { SiteFooter } from '../components/SiteFooter'
import { minutesLeft, todayAt } from '../leaveTime'

/**
 * 퇴근시간 계산기. 이벤트성 화면이다.
 * shortcut: 한국어 문구를 화면에 바로 적었다 — 상시 기능이 되면 사전(i18n)으로 옮긴다.
 */
export function LeavePage() {
  usePageMeta('퇴근시간 계산기', '퇴근 시각을 넣으면 퇴근까지 남은 시간을 알려줍니다.')
  const { t } = usePrefs()
  const [end, setEnd] = useState('18:00')
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const at = todayAt(end, now)
  const left = at ? minutesLeft(at, now) : null

  return (
    <div className="page">
      <SiteHeader t={t} solid />
      <main className="doc leave">
        <h1 className="doc__title">퇴근시간 계산기</h1>
        <p className="doc__lead">퇴근 시각을 넣으면 퇴근까지 남은 시간을 알려드립니다.</p>

        <div className="leave__form">
          <label>
            <span>퇴근 시각</span>
            <input type="time" value={end} onChange={(e) => setEnd(e.target.value)} />
          </label>
        </div>

        {left !== null && (
          <section className="leave__result" aria-live="polite">
            <p className="leave__label">{left > 0 ? '퇴근까지 남은 시간' : '퇴근 시간'}</p>
            <p className="leave__time num">
              {left > 0 ? `${Math.floor(left / 60)}시간 ${left % 60}분` : '퇴근하세요!'}
            </p>
            {left <= 0 && <p className="leave__left">오늘도 수고하셨습니다</p>}
          </section>
        )}
      </main>
      <SiteFooter t={t} />
    </div>
  )
}
