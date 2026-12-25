import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { lessons } from '../data/course'
import { useProgressStore } from './progress'

describe('progress store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('starts with only the first lesson open', () => {
    const progress = useProgressStore()
    expect(progress.lessonsDone).toBe(0)
    expect(progress.canOpen(0)).toBe(true)
    expect(progress.canOpen(1)).toBe(false)
    expect(progress.nextLessonIndex).toBe(0)
  })

  it('opens the next lesson once the current one is completed', () => {
    const progress = useProgressStore()
    progress.completeLesson(0)
    expect(progress.started).toBe(true)
    expect(progress.canOpen(1)).toBe(true)
    expect(progress.canOpen(2)).toBe(false)
    expect(progress.nextLessonIndex).toBe(1)
  })

  it('counts a chapter as done once its lessons and its mini-quiz are done', () => {
    const progress = useProgressStore()
    progress.completeQuiz(0)
    expect(progress.isQuizDone(0)).toBe(false)
    ;[0, 1, 2].forEach(i => progress.completeLesson(i))
    expect(progress.isChapterDone(0)).toBe(false)
    expect(progress.pendingQuiz).toBe(0)
    expect(progress.canOpen(3)).toBe(false)
    progress.completeQuiz(0)
    expect(progress.pendingQuiz).toBeNull()
    expect(progress.canOpen(3)).toBe(true)
    expect(progress.isChapterDone(0)).toBe(true)
    expect(progress.stepsDone).toBe(1)
  })

  it('keeps the exam closed until the last mini-quiz is done', () => {
    const progress = useProgressStore()
    lessons.forEach(lesson => progress.completeLesson(lesson.index))
    expect(progress.allLessonsDone).toBe(true)
    expect(progress.examOpen).toBe(false)
  })

  it('opens the exam when everything is completed, and counts the exam as the 6th step', () => {
    const progress = useProgressStore()
    progress.completeAll()
    expect(progress.examOpen).toBe(true)
    expect(progress.nextLessonIndex).toBeNull()
    expect(progress.stepsDone).toBe(5)
    progress.passExam()
    expect(progress.stepsDone).toBe(progress.totalSteps)
  })

  it('ignores lesson numbers outside the course and resets everything', () => {
    const progress = useProgressStore()
    progress.completeLesson(lessons.length)
    expect(progress.lessonsDone).toBe(0)
    progress.completeAll()
    progress.reset()
    expect(progress.lessonsDone).toBe(0)
    expect(progress.started).toBe(false)
  })
})
