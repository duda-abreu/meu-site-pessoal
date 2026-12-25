<template>
  <header class="navbar-wrapper">
    <div class="navbar">
      <a href="#home" class="nav-logo" aria-label="Duda Abreu" @click.prevent="scrollToSection('home')">
        <span class="nav-logo-tag">&lt;</span>duda<span class="nav-logo-tag">/&gt;</span>
      </a>

      <nav class="nav-links">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav-link"
          :class="{ 'nav-link-active': activeSection === item.id }"
          @click.prevent="scrollToSection(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="nav-actions">
        <a
          :href="curriculo"
          download
          class="nav-cv"
          :aria-label="i18nState.locale === 'en' ? 'Download résumé' : 'Baixar currículo'"
        >
          cv ↓
        </a>
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>

<script>
import ThemeToggle from '@/components/ThemeToggle.vue'
import LanguageToggle from '@/components/LanguageToggle.vue'
import { i18nState, CURRICULO } from '@/i18n'

const NAV_LABELS = {
  pt: { home: 'home', 'sobre-mim': 'sobre mim', experiencias: 'experiências', projetos: 'projetos', skills: 'skills' },
  en: { home: 'home', 'sobre-mim': 'about me', experiencias: 'experience', projetos: 'projects', skills: 'skills' }
}

export default {
  name: 'SideMenu',
  components: {
    ThemeToggle,
    LanguageToggle
  },
  data() {
    return {
      i18nState,
      sectionIds: ['home', 'sobre-mim', 'experiencias', 'projetos', 'skills'],
      activeSection: 'home',
      observer: null
    }
  },
  computed: {
    curriculo() {
      return CURRICULO[this.i18nState.locale]
    },
    navItems() {
      const labels = NAV_LABELS[this.i18nState.locale]
      return this.sectionIds.map(id => ({ id, label: labels[id] }))
    }
  },
  mounted() {
    this.observer = new IntersectionObserver(
      this.handleIntersect,
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    )
    this.sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (el) this.observer.observe(el)
    })
  },
  beforeUnmount() {
    if (this.observer) this.observer.disconnect()
  },
  methods: {
    handleIntersect(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.activeSection = entry.target.id
        }
      })
    },
    scrollToSection(id) {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }
}
</script>

<style scoped>
.navbar-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 900;
  background: color-mix(in srgb, var(--bg-color) 80%, transparent);
  backdrop-filter: blur(10px);
}

.navbar {
  display: flex;
  align-items: center;
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px 24px;
}

.nav-logo {
  margin-right: auto;
  font-family: var(--font-mono);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  text-decoration: none;
  white-space: nowrap;
}

.nav-logo-tag {
  font-family: var(--font-mono);
  color: var(--accent-pink);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-family: var(--font-main);
  font-size: 0.88rem;
  font-weight: 600;
  white-space: nowrap;
  padding: 7px 13px;
  border: 1px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
  letter-spacing: -0.01em;
  border-radius: 10px;
}

.nav-link:hover {
  color: var(--text-primary);
}

.nav-link.nav-link-active {
  color: var(--text-primary);
  border-color: var(--border-color);
  background-color: var(--surface);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-cv {
  display: flex;
  align-items: center;
  height: 32px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.nav-cv:hover {
  border-color: var(--accent-pink);
  background-color: var(--surface-hover);
}

@media (max-width: 760px) {
  .navbar {
    flex-wrap: wrap;
    gap: 8px;
    padding: 10px 16px;
  }

  .nav-links {
    order: 3;
    width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .nav-links::-webkit-scrollbar {
    display: none;
  }

  .nav-link {
    flex-shrink: 0;
  }
}
</style>
