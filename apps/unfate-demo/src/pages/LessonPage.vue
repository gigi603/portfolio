<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/shared/ui/BaseButton.vue'
import DemoShortcut from '@/shared/ui/DemoShortcut.vue'
import { LessonBanner, LessonBody, examRoute, lessonRoute, quizRoute, useCourse, useProgressStore } from '@/features/course'
import { useSkipToExam } from '@/shared/composables/useSkipToExam'
import { useToast } from '@/shared/composables/useToast'
import { faChevronLeft, faCircleArrowRight, faCircleCheck } from '@/shared/icons'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// The route guard only lets valid, unlocked lesson numbers through (see app/router.ts)
const props = defineProps<{ lesson: string }>()

const router = useRouter()
const { course, chapters, lessons } = useCourse()
const progress = useProgressStore()
const toast = useToast()

const index = computed(() => Number(props.lesson) - 1)
const current = computed(() => lessons.value[index.value]!)
const chapter = computed(() => chapters.value[current.value.chapter]!)
const isLast = computed(() => index.value === lessons.value.length - 1)
const done = computed(() => progress.isDone(index.value))
// Last lesson of its chapter: the next step is the mini-quiz, then (once it is done) a new chapter or the exam
const endsChapter = computed(() => isLast.value || lessons.value[index.value + 1]?.chapter !== current.value.chapter)
const toQuiz = computed(() => endsChapter.value && !progress.isQuizDone(current.value.chapter))
const nextLabel = computed(() => t(toQuiz.value ? 'lesson.toQuiz' : isLast.value ? 'lesson.toExam' : endsChapter.value ? 'lesson.nextChapter' : 'lesson.next'))

// Opening any lesson starts the course: it shows in "Ongoing" right away, not only after a first completion
onMounted(() => progress.start())

function complete(): void {
  progress.completeLesson(index.value)
  toast.show(t('lesson.toastLesson'))
}

async function goNext(): Promise<void> {
  await router.push(toQuiz.value ? quizRoute(current.value.chapter) : isLast.value ? examRoute() : lessonRoute(index.value + 1))
}

const skipToExam = useSkipToExam()
</script>

<template>
  <section class="page">
    <RouterLink :to="{ name: 'course' }" class="back-link"><FontAwesomeIcon :icon="faChevronLeft" /> {{ t('common.chapter', { n: current.chapter + 1 }) }}</RouterLink>
    <LessonBanner :title="current.title" :subtitle="chapter.title" :image="current.banner" :teacher="course.teacher" :minutes="current.minutes" />
    <LessonBody :blocks="current.blocks" />
    <div class="actions actions-split">
      <BaseButton v-if="!done" @click="complete">{{ t('lesson.markDone') }} <FontAwesomeIcon :icon="faCircleCheck" /></BaseButton>
      <p v-else class="done"><FontAwesomeIcon :icon="faCircleCheck" /> {{ t('lesson.done') }}</p>
      <BaseButton :disabled="!done" @click="goNext">{{ nextLabel }} <FontAwesomeIcon :icon="faCircleArrowRight" /></BaseButton>
    </div>
    <!-- Same demo-only shortcut as on the course page, but it opens the exam right away -->
    <DemoShortcut v-if="!progress.examOpen" :title="t('course.shortcutTitle')" :text="t('course.shortcutText')" :action="t('course.shortcutButton')" @run="skipToExam" />
  </section>
</template>

<style scoped>
.done { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 48px; border-radius: 12px; background: var(--uf-green-bg); color: var(--uf-green-dark); font-weight: 700; }
</style>
