import { describe, expect, it } from 'vitest'
import { chapterCount, lessons } from '@/features/course'
import { questions } from './questions'
import { QUIZ_LENGTH, quizOfChapter } from './quizzes'

describe('chapter mini-quizzes', () => {
  it.each(Array.from({ length: chapterCount }, (_, c) => c))('chapter %i has complete questions, tied to its own lessons and absent from the exam', chapter => {
    const quiz = quizOfChapter(chapter)
    expect(quiz).toHaveLength(QUIZ_LENGTH)
    for (const question of quiz) {
      expect(lessons[question.lesson]?.chapter).toBe(chapter)
      for (const lang of ['en', 'fr'] as const) {
        expect(new Set(question.answers[lang]).size).toBe(4)
        expect(question.answers[lang][question.correct]).toBeTruthy()
        expect(question.why[lang]).toBeTruthy()
        expect(questions.some(q => q.text[lang] === question.text[lang])).toBe(false)
      }
    }
  })
})
