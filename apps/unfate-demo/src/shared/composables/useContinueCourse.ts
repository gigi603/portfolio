import type { Router } from 'vue-router'
import { examRoute, lessonRoute, quizRoute, useProgressStore } from '@/features/course'
import { useExamStore } from '@/features/exam'

/** "Continue": opens the first lesson or mini-quiz still to do, or the exam when every chapter is done (at the same question if it was left midway) */
export function useContinueCourse(router: Router) {
  const progress = useProgressStore()
  const exam = useExamStore()

  return async function continueCourse(): Promise<void> {
    progress.start()
    if (progress.pendingQuiz !== null) {
      await router.push(quizRoute(progress.pendingQuiz))
      return
    }
    const next = progress.nextLessonIndex
    // Exam left midway: straight back to the question where the learner stopped
    if (next === null) exam.resume()
    await router.push(next === null ? examRoute() : lessonRoute(next))
  }
}
