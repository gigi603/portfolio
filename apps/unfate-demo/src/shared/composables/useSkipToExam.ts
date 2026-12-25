import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { examRoute, useProgressStore } from '@/features/course'
import { useToast } from './useToast'

/** Demo-only shortcut of the lesson and mini-quiz pages: everything is marked as completed and the exam opens */
export function useSkipToExam() {
  const { t } = useI18n()
  const router = useRouter()
  const progress = useProgressStore()
  const toast = useToast()

  return async function skipToExam(): Promise<void> {
    progress.completeAll()
    await router.push(examRoute())
    toast.show(t('course.shortcutToast'))
  }
}
