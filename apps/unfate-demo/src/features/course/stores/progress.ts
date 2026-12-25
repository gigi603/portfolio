import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { chapterCount, lessons, lessonsOfChapter } from '../data/course'

/** Course progress. Kept in memory only, like the Figma prototype: a reload starts over. */
export const useProgressStore = defineStore('progress', () => {
  const done = ref<boolean[]>(lessons.map(() => false))
  /** Mini-quiz finished, one per chapter (no pass mark: finishing it is enough) */
  const quizDone = ref<boolean[]>(Array.from({ length: chapterCount }, () => false))
  /** Mini-quiz left halfway, by chapter: the answers given so far, so rereading a lesson does not lose them */
  const quizDrafts = ref<Record<number, number[]>>({})
  const started = ref(false)
  const examPassed = ref(false)

  const lessonsDone = computed(() => done.value.filter(Boolean).length)
  const allLessonsDone = computed(() => lessonsDone.value === lessons.length)
  /** The exam opens once every lesson and every mini-quiz is done */
  const examOpen = computed(() => chaptersDone.value === chapterCount)
  /** Index of the first lesson still to do, or null when every lesson is done */
  const nextLessonIndex = computed(() => {
    const index = done.value.indexOf(false)
    return index === -1 ? null : index
  })
  /** Chapter whose lessons are all done but not its mini-quiz: the next thing to do. Null otherwise. */
  const pendingQuiz = computed(() => {
    const index = quizDone.value.findIndex((finished, c) => !finished && canOpenQuiz(c))
    return index === -1 ? null : index
  })
  const chaptersDone = computed(() => Array.from({ length: chapterCount }, (_, c) => c).filter(isChapterDone).length)
  /** Steps shown as "n/6 COMPLETED": the 5 chapters plus the exam */
  const stepsDone = computed(() => chaptersDone.value + (examPassed.value ? 1 : 0))
  const totalSteps = chapterCount + 1

  function isDone(index: number): boolean {
    return done.value[index] === true
  }

  /** A lesson opens once the previous one is completed; the first lesson of a chapter also needs the previous mini-quiz */
  function canOpen(index: number): boolean {
    if (index === 0 || isDone(index)) return true
    const chapter = lessons[index]?.chapter ?? 0
    const startsChapter = lessons[index - 1]?.chapter !== chapter
    return isDone(index - 1) && (!startsChapter || isQuizDone(chapter - 1))
  }

  function isQuizDone(chapterIndex: number): boolean {
    return quizDone.value[chapterIndex] === true
  }

  /** The mini-quiz opens once every lesson of its chapter is completed */
  function canOpenQuiz(chapterIndex: number): boolean {
    return chapterIndex >= 0 && chapterIndex < chapterCount && lessonsOfChapter(chapterIndex).every(lesson => isDone(lesson.index))
  }

  function isChapterDone(chapterIndex: number): boolean {
    return canOpenQuiz(chapterIndex) && isQuizDone(chapterIndex)
  }

  function start(): void {
    started.value = true
  }

  function completeLesson(index: number): void {
    if (index < 0 || index >= lessons.length) return
    started.value = true
    done.value[index] = true
  }

  function completeQuiz(chapterIndex: number): void {
    if (canOpenQuiz(chapterIndex)) quizDone.value[chapterIndex] = true
  }

  /** Demo-only shortcut, so a visitor in a hurry can reach the exam */
  function completeAll(): void {
    started.value = true
    done.value = lessons.map(() => true)
    quizDone.value = quizDone.value.map(() => true)
  }

  function passExam(): void {
    examPassed.value = true
  }

  function reset(): void {
    done.value = lessons.map(() => false)
    quizDone.value = quizDone.value.map(() => false)
    quizDrafts.value = {}
    started.value = false
    examPassed.value = false
  }

  return {
    done, quizDone, quizDrafts, started, examPassed,
    lessonsDone, allLessonsDone, examOpen, nextLessonIndex, pendingQuiz, chaptersDone, stepsDone, totalSteps,
    isDone, canOpen, isQuizDone, canOpenQuiz, isChapterDone, start, completeLesson, completeQuiz, completeAll, passExam, reset,
  }
})
