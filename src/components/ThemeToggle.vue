<template>
  <button
    class="theme-toggle"
    type="button"
    @click="toggleTheme"
    :aria-label="isDark ? 'Ativar modo claro' : 'Ativar modo escuro'"
  >
    {{ isDark ? '☀' : '☾' }}
  </button>
</template>

<script>
const THEME_KEY = 'theme'

export default {
  name: 'ThemeToggle',
  data() {
    return {
      isDark: false
    }
  },
  mounted() {
    const salvo = localStorage.getItem(THEME_KEY)
    // sem escolha salva, segue o tema do aparelho
    this.isDark = salvo
      ? salvo === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
    this.applyTheme()
  },
  methods: {
    toggleTheme() {
      this.isDark = !this.isDark
      localStorage.setItem(THEME_KEY, this.isDark ? 'dark' : 'light')
      this.applyTheme()
    },
    applyTheme() {
      document.documentElement.setAttribute('data-theme', this.isDark ? 'dark' : 'light')
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', this.isDark ? '#1b1420' : '#fdf2f8')
    }
  }
}
</script>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background-color: transparent;
  color: var(--text-primary);
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.theme-toggle:hover {
  border-color: var(--accent-pink);
  background-color: rgba(255, 143, 194, 0.16);
}
</style>
