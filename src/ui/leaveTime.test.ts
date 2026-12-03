import { expect, it } from 'vitest'
import { minutesLeft, todayAt } from './leaveTime'

const now = new Date(2026, 11, 3, 15, 38, 20)

it('18시 퇴근이면 2시간 22분(142분) 남는다 — 초는 올림', () => {
  expect(minutesLeft(todayAt('18:00', now)!, now)).toBe(142)
})

it('이미 지난 퇴근 시각은 0 이하', () => {
  expect(minutesLeft(todayAt('09:00', now)!, now)).toBeLessThanOrEqual(0)
})

it('형식이 틀린 시각은 null', () => {
  expect(todayAt('25:00', now)).toBeNull()
  expect(todayAt('', now)).toBeNull()
})
