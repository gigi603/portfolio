<script setup lang="ts">
import { computed } from 'vue'
import { faCircleCheck, faCircleXmark } from '@/shared/icons'
import type { Locale } from '@/shared/i18n'
import type { Question } from '../data/questions'
import { useI18n } from 'vue-i18n'

// One question and its answers, shared by the exam and the chapter mini-quiz
const props = defineProps<{ question: Question; selected: number | null; checked: boolean }>()
const emit = defineEmits<{ select: [index: number] }>()
const { t, locale } = useI18n()
const lang = computed(() => locale.value as Locale)

function answerState(index: number): string {
  if (!props.checked) return props.selected === index ? 'is-selected' : ''
  if (index === props.question.correct) return 'is-right'
  return index === props.selected ? 'is-wrong' : ''
}

/** Right or wrong in words, for screen readers (the icons and colours are only visual) */
function answerNote(index: number): string {
  if (!props.checked) return ''
  if (index === props.question.correct) return t('exam.answerRightSr')
  return index === props.selected ? t('exam.answerWrongSr') : ''
}
</script>

<template>
  <fieldset>
    <legend><h1 class="question" tabindex="-1" data-page-heading>{{ question.text[lang] }}</h1></legend>
    <label v-for="(answer, index) in question.answers[lang]" :key="answer" class="answer" :class="answerState(index)">
      <input type="radio" name="answer" :value="index" :checked="selected === index" :disabled="checked" @change="emit('select', index)" />
      <span class="radio" aria-hidden="true"></span>
      <span>{{ answer }}<span v-if="answerNote(index)" class="sr-only">{{ answerNote(index) }}</span></span>
      <FontAwesomeIcon v-if="checked && index === question.correct" :icon="faCircleCheck" class="answer-icon" />
      <FontAwesomeIcon v-else-if="checked && index === selected" :icon="faCircleXmark" class="answer-icon" />
    </label>
  </fieldset>
</template>

<style scoped>
fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
legend { padding: 0; margin-bottom: 18px; width: 100%; }
.question { font-size: clamp(19px, 2.4vw, 22px); font-weight: 700; line-height: 1.4; }
.answer { position: relative; display: flex; align-items: center; gap: 12px; padding: 20px; margin-bottom: 12px; border-radius: 10px; background: #f5f6fa; border: 2px solid transparent; cursor: pointer; font-size: 16px; letter-spacing: .3px; transition: background-color .15s, border-color .15s; }
.answer:hover { border-color: #d6d8e7; }
.answer input { position: absolute; opacity: 0; pointer-events: none; }
/* Focus ring for keyboard users only, not after a mouse click */
.answer:has(input:focus-visible) { outline: 3px solid var(--uf-blue); outline-offset: 2px; }
/* Radio dot: empty grey ring, filled in black once chosen */
.radio { flex: none; width: 20px; height: 20px; border-radius: 50%; border: 2px solid #b4b9c8; background: #fff; transition: border-color .15s; }
/* Chosen but not validated yet: neutral (green and red only tell right or wrong after "Validate") */
.answer.is-selected { color: var(--uf-text); font-weight: 600; border-color: var(--uf-text); }
.answer.is-selected .radio { border-color: var(--uf-text); background: radial-gradient(circle, var(--uf-text) 0 38%, #fff 44%); }
.answer.is-right { background: var(--uf-green-bg); color: var(--uf-green-dark); font-weight: 600; border-color: var(--uf-green); }
/* After validation the ring takes the answer's colour; only the answer the learner picked keeps its dot */
.answer.is-right .radio, .answer.is-wrong .radio { border-color: currentColor; }
.answer:has(input:checked) .radio { background: radial-gradient(circle, currentColor 0 38%, #fff 44%); }
.answer.is-selected:has(input:checked) .radio { background: radial-gradient(circle, var(--uf-text) 0 38%, #fff 44%); }
.answer.is-wrong { background: var(--uf-red-bg); color: var(--uf-red-dark); border-color: var(--uf-red); }
.answer-icon { margin-left: auto; font-size: 18px; }
</style>
