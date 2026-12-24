<template>
  <div class="language-toggle" role="group" aria-label="Idioma / Language">
    <button
      v-for="idioma in ['pt', 'en']"
      :key="idioma"
      type="button"
      class="language-option"
      :class="{ ativo: i18nState.locale === idioma }"
      :aria-pressed="i18nState.locale === idioma"
      :aria-label="idioma === 'pt' ? 'Português' : 'English'"
      @click="setLocale(idioma)"
    >
      {{ idioma.toUpperCase() }}
    </button>
  </div>
</template>

<script>
import { i18nState, setLocale } from '@/i18n'

export default {
  name: 'LanguageToggle',
  data() {
    return {
      i18nState
    }
  },
  methods: {
    setLocale
  }
}
</script>

<style scoped>
.language-toggle {
  display: flex;
  gap: 2px;
}

.language-option {
  height: 32px;
  min-width: 30px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.language-option:hover {
  color: var(--accent-pink);
}

.language-option.ativo {
  color: var(--text-primary);
  background-color: rgba(255, 143, 194, 0.22);
}
</style>
