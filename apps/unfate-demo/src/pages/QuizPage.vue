<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { AnswerOptions, quizOfChapter } from '@/features/exam'
import { examRoute, lessonRoute, useCourse, useProgressStore } from '@/features/course'
import BaseButton from '@/shared/ui/BaseButton.vue'
import DemoShortcut from '@/shared/ui/DemoShortcut.vue'
import { useSkipToExam } from '@/shared/composables/useSkipToExam'
import { faChevronLeft, faCircleArrowLeft, faCircleArrowRight, faCircleCheck, faRotateLeft } from '@/shared/icons'
import type { Locale } from '@/shared/i18n'
import { useI18n } from 'vue-i18n'

// Mini-quiz of a chapter: one question at a time, corrected and explained right away.
// There is no pass mark: finishing it completes the chapter and opens the next one.
const props = defineProps<{ chapter: string }>()

const { t, locale } = useI18n()
const router = useRouter()
const progress = useProgressStore()
const { chapters, lessons, lessonsOfChapter } = useCourse()
const skipToExam = useSkipToExam()

const index = computed(() => Number(props.chapter) - 1)
const questions = computed(() => quizOfChapter(index.value))
const lang = computed(() => locale.value as Locale)

const current = ref(0)
const selected = ref<number | null>(null)
const checked = ref(false)
const answers = ref<number[]>([])
const finished = ref(false)

const question = computed(() => questions.value[current.value]!)
const isLast = computed(() => current.value === questions.value.length - 1)
const isRight = computed(() => selected.value === question.value.correct)
const rightAnswers = computed(() => questions.value.filter((q, i) => answers.value[i] === q.correct).length)
const nextChapter = computed(() => chapters.value[index.value + 1])
/** Lessons behind the wrong answers, each one listed once */
const toReview = computed(() => {
  const missed = new Set(questions.value.filter((q, i) => answers.value[i] !== q.correct).map(q => q.lesson))
  return lessons.value.filter(lesson => missed.has(lesson.index))
})

function start(): void {
  delete progress.quizDrafts[index.value]
  current.value = 0
  selected.value = null
  checked.value = false
  answers.value = []
  finished.value = false
}

/** Back from a lesson: go on with the question that was open, already corrected if it was answered */
function resume(): void {
  const draft = progress.quizDrafts[index.value]
  if (!draft?.length) return start()
  answers.value = [...draft]
  current.value = draft.length - 1
  selected.value = draft[current.value] ?? null
  checked.value = true
  finished.value = false
}
resume()
watch(index, resume)

const actions = ref<HTMLElement | null>(null)

async function check(): Promise<void> {
  if (selected.value === null) return
  answers.value[current.value] = selected.value
  checked.value = true
  progress.quizDrafts[index.value] = [...answers.value]
  // "Validate" is replaced by "Next": keep the keyboard focus on the button that takes its place
  await nextTick()
  actions.value?.querySelector<HTMLElement>('.btn:last-child')?.focus()
}

function next(): void {
  if (isLast.value) {
    progress.completeQuiz(index.value)
    delete progress.quizDrafts[index.value]
    finished.value = true
    return
  }
  current.value += 1
  selected.value = null
  checked.value = false
}

async function backToLesson(): Promise<void> {
  await router.push(lessonRoute(question.value.lesson))
}

async function goOn(): Promise<void> {
  const first = lessonsOfChapter(index.value + 1)[0]
  await router.push(first ? lessonRoute(first.index) : examRoute())
}

// Each step gets its title focused and starts at the top, like a page change
watch([current, finished], () => {
  requestAnimationFrame(() => {
    const heading = document.querySelector<HTMLElement>('[data-page-heading]')
    heading?.focus({ preventScroll: true })
    heading?.closest('.card')?.scrollIntoView({ block: 'start' })
  })
})
</script>

<template>
  <section class="page">
    <RouterLink :to="{ name: 'course' }" class="back-link"><FontAwesomeIcon :icon="faChevronLeft" /> {{ t('common.chapter', { n: index + 1 }) }}</RouterLink>
    <template v-if="!finished">
      <div class="card">
        <div class="dots" aria-hidden="true"><span v-for="(_, i) in questions" :key="i" :class="{ 'is-on': i < current || (i === current && checked), 'is-current': i === current && !checked }"></span></div>
        <p class="count">{{ t('quiz.count', { n: current + 1, total: questions.length }) }}</p>
        <p class="topic">{{ t('common.chapter', { n: index + 1 }) }} · {{ chapters[index]?.title }}</p>
        <AnswerOptions :question="question" :selected="selected" :checked="checked" @select="selected = $event" />
        <div role="status">
          <p v-if="checked" class="why" :class="{ 'is-right': isRight }"><b>{{ t(isRight ? 'quiz.right' : 'quiz.wrong') }}</b> {{ question.why[lang] }}</p>
        </div>
        <p v-if="!checked" class="hint">{{ t('quiz.hint') }}</p>
      </div>
      <div ref="actions" class="actions actions-split">
        <BaseButton variant="secondary" @click="backToLesson"><FontAwesomeIcon :icon="faCircleArrowLeft" /> {{ t('quiz.back') }}</BaseButton>
        <BaseButton v-if="!checked" variant="success" :disabled="selected === null" @click="check">{{ t('exam.validate') }} <FontAwesomeIcon :icon="faCircleCheck" /></BaseButton>
        <BaseButton v-else @click="next">{{ t(isLast ? 'quiz.finish' : 'exam.next') }} <FontAwesomeIcon :icon="faCircleArrowRight" /></BaseButton>
      </div>
      <DemoShortcut v-if="!progress.examOpen" :title="t('course.shortcutTitle')" :text="t('course.shortcutText')" :action="t('course.shortcutButton')" @run="skipToExam" />
    </template>
    <template v-else>
      <div class="card end">
        <span class="end-badge" aria-hidden="true"><FontAwesomeIcon :icon="faCircleCheck" /></span>
        <h1 class="end-title" tabindex="-1" data-page-heading>{{ t('quiz.doneTitle', { n: index + 1 }) }}</h1>
        <p>{{ t('quiz.score', { right: rightAnswers, total: questions.length }) }} {{ nextChapter ? t('quiz.nextOpen', { n: index + 2, title: nextChapter.title }) : t('quiz.examOpen') }}</p>
        <div class="steps" aria-hidden="true"><span v-for="n in progress.totalSteps" :key="n" :class="{ 'is-on': n <= progress.stepsDone }"></span></div>
        <p class="steps-text">{{ t('quiz.steps', { done: progress.stepsDone, total: progress.totalSteps }) }}</p>
        <div v-if="toReview.length" class="review">
          <p>{{ t('quiz.review') }}</p>
          <ul><li v-for="lesson in toReview" :key="lesson.index"><RouterLink :to="lessonRoute(lesson.index)">{{ lesson.title }}</RouterLink></li></ul>
        </div>
      </div>
      <div class="actions actions-split">
        <BaseButton variant="secondary" @click="start"><FontAwesomeIcon :icon="faRotateLeft" /> {{ t('quiz.retry') }}</BaseButton>
        <BaseButton @click="goOn">{{ t(nextChapter ? 'lesson.nextChapter' : 'lesson.toExam') }} <FontAwesomeIcon :icon="faCircleArrowRight" /></BaseButton>
      </div>
    </template>
  </section>
</template>

<style scoped>
.dots { display: flex; gap: 6px; justify-content: center; margin-bottom: 16px; }
.dots span { width: 36px; height: 6px; border-radius: 3px; background: #e1e4ec; }
.dots .is-on, .steps .is-on { background: var(--uf-green); }
.dots .is-current { background: var(--uf-blue); }
.count { text-align: center; font-weight: 700; }
.topic { text-align: center; font-size: 13px; color: var(--uf-muted); margin: 4px 0 28px; }
.why { margin-top: 4px; padding: 16px 18px; border-radius: 10px; background: var(--uf-blue-bg); font-size: 15px; line-height: 1.6; }
.why.is-right { background: var(--uf-green-bg); }
.hint { font-size: 14px; color: var(--uf-muted); margin-top: 6px; }
.end { text-align: center; line-height: 1.6; }
.end-badge { display: inline-grid; place-items: center; width: 84px; height: 84px; margin-bottom: 16px; border-radius: 50%; background: var(--uf-green-bg); color: var(--uf-green-dark); font-size: 42px; }
.end-title { font-size: 28px; font-weight: 700; line-height: 1.3; margin-bottom: 8px; }
.steps { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; max-width: 320px; margin: 22px auto 8px; }
.steps span { height: 8px; border-radius: 4px; background: #e1e4ec; }
.steps-text { font-size: 13px; color: var(--uf-muted); }
.review { margin-top: 18px; font-size: 15px; }
.review a { display: inline-block; padding: 4px 8px; color: var(--uf-blue-dark); font-weight: 600; }
</style>
