<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import BaseButton from '@/shared/ui/BaseButton.vue'
import { faCircleArrowLeft, faCircleArrowRight, faCircleCheck } from '@/shared/icons'
import { useCourse } from '@/features/course'
import AnswerOptions from './AnswerOptions.vue'
import { useExamStore } from '../stores/exam'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const emit = defineEmits<{ leave: [] }>()
const exam = useExamStore()
const { chapters } = useCourse()

const feedback = computed(() => {
  if (!exam.checked) return ''
  return exam.isRight ? t('exam.right') : t('exam.wrong')
})

// "Validate" is replaced by "Next": keep the keyboard focus on the button that takes its place
const actions = ref<HTMLElement | null>(null)
async function check(): Promise<void> {
  exam.check()
  await nextTick()
  actions.value?.querySelector<HTMLElement>('.btn:last-child')?.focus()
}
</script>

<template>
  <div class="card">
    <p class="count">{{ t('exam.count', { n: exam.current + 1, total: exam.paper.length }) }}</p>
    <p class="topic">{{ t('common.chapter', { n: exam.question.chapter + 1 }) }} · {{ chapters[exam.question.chapter]?.title }}</p>
    <AnswerOptions :question="exam.question" :selected="exam.selected" :checked="exam.checked" @select="exam.select" />
    <p class="feedback" role="status">{{ feedback }}</p>
  </div>
  <div ref="actions" class="actions actions-split">
    <BaseButton variant="secondary" @click="emit('leave')"><FontAwesomeIcon :icon="faCircleArrowLeft" /> {{ t('exam.leave') }}</BaseButton>
    <BaseButton v-if="!exam.checked" variant="success" :disabled="exam.selected === null" @click="check">
      {{ t('exam.validate') }} <FontAwesomeIcon :icon="faCircleCheck" />
    </BaseButton>
    <BaseButton v-else @click="exam.next()">
      {{ exam.isLastQuestion ? t('exam.seeScore') : t('exam.next') }} <FontAwesomeIcon :icon="faCircleArrowRight" />
    </BaseButton>
  </div>
</template>

<style scoped>
.count { text-align: center; font-weight: 700; }
.topic { text-align: center; font-size: 13px; color: var(--uf-muted); margin: 4px 0 28px; }
.feedback { min-height: 24px; font-weight: 600; margin-top: 6px; }
</style>
