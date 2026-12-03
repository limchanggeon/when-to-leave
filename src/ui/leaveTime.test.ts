import { expect, it } from 'vitest'
import { leaveAt, todayAt } from './leaveTime'

const now = new Date(2026, 11, 3, 10, 0)

it('9시 출근, 8시간 근무에 점심 1시간이면 18시 퇴근', () => {
  const end = leaveAt(todayAt('09:00', now)!, 8 * 60, 60)
  expect([end.getDate(), end.getHours(), end.getMinutes()]).toEqual([3, 18, 0])
})

it('밤 근무는 다음 날로 넘어간다', () => {
  const end = leaveAt(todayAt('22:30', now)!, 8 * 60, 30)
  expect([end.getDate(), end.getHours(), end.getMinutes()]).toEqual([4, 7, 0])
})

it('형식이 틀린 시각은 null', () => {
  expect(todayAt('25:00', now)).toBeNull()
  expect(todayAt('', now)).toBeNull()
})
