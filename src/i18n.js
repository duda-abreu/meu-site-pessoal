import { reactive, watch } from 'vue'
import { ler, salvar } from '@/storage'

const STORAGE_KEY = 'locale'

export const i18nState = reactive({
  locale: ler(STORAGE_KEY) === 'en' ? 'en' : 'pt'
})

export function setLocale(locale) {
  i18nState.locale = locale
  salvar(STORAGE_KEY, locale)
}

export function toggleLocale() {
  setLocale(i18nState.locale === 'pt' ? 'en' : 'pt')
}

export const CURRICULO = {
  pt: '/CV - Maria Eduarda Abreu.pdf',
  en: '/CV - Maria Eduarda Abreu - EN.pdf'
}

watch(
  () => i18nState.locale,
  locale => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'pt-BR'
  },
  { immediate: true }
)
