<template>
  <div id="minhas-experiencias" class="minhas-experiencias">
    <h2>{{ heading }}</h2>
    <ul class="lista-experiencias">
      <li v-for="experiencia in experiencias" :key="experiencia.id">
        <div class="experiencia-item">
          <div class="empresa-container">
            <a :href="experiencia.empresaLink" target="_blank" class="empresa-link">
              <img :src="imagem(experiencia.empresaImagem)" :alt="experiencia.empresa" class="empresa-imagem">
            </a>
            <div class="conteudo-info">
              <h3
                @click="toggleDetails(experiencia.id)"
                @keyup.enter="toggleDetails(experiencia.id)"
                role="button"
                tabindex="0"
                :aria-expanded="!!showDetailsMap[experiencia.id]"
                class="cargo-titulo"
              >
                {{ experiencia.titulo }}
              </h3>
              <div v-if="showDetailsMap[experiencia.id]" class="detalhes-experiencia">
                <div class="empresa-detalhes">
                  <p class="nome-empresa">{{ experiencia.empresa }}</p>
                  <p class="periodo-texto">{{ experiencia.periodo }}</p>
                </div>
                <ul class="lista-responsabilidades">
                  <li v-for="responsabilidade in experiencia.responsabilidades" :key="responsabilidade">
                    {{ responsabilidade }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
import { i18nState } from '@/i18n'
import { imagem } from '@/imagens'
import { experiencias, periodo } from '@/dados/cv'

const HEADING = { pt: 'Experiência Profissional', en: 'Professional Experience' }

export default {
  data() {
    return {
      i18nState,
      showDetailsMap: {}
    };
  },
  computed: {
    heading() {
      return HEADING[this.i18nState.locale];
    },
    experiencias() {
      const idioma = this.i18nState.locale;
      return experiencias.map((exp, id) => ({
        id,
        empresa: exp.empresa,
        empresaLink: exp.link,
        empresaImagem: exp.logo,
        titulo: exp.cargo[idioma],
        periodo: periodo(exp, idioma),
        responsabilidades: exp.itens.map(item => item[idioma])
      }));
    }
  },
  methods: {
    imagem,
    toggleDetails(id) {
      this.showDetailsMap[id] = !this.showDetailsMap[id];
    }
  },
};
</script>

<style scoped>
.minhas-experiencias {
  max-width: 800px;
  margin: 0 auto;
  padding: 10px 20px;
  color: var(--text-secondary);
}

.minhas-experiencias h2 {
  font-size: 1.8em;
  margin-bottom: 24px;
  text-align: center;
  color: var(--text-primary);
}

.lista-experiencias {
  list-style: none;
  padding: 0;
  margin: 0;
}

.experiencia-item {
  background-color: var(--surface);
  padding: 12px 18px;
  margin-bottom: 12px;
  border-radius: 16px;
  border: 1px solid var(--border-color);
  box-shadow: 0 2px 6px var(--shadow-color);
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.experiencia-item:hover {
  transform: translateY(-2px);
  border-color: var(--accent-pink);
  background-color: var(--surface-hover);
  box-shadow: 0 4px 14px var(--shadow-color);
}

.empresa-container {
  display: flex;
  align-items: center;
  gap: 16px;
}

.empresa-link {
  display: flex;
  align-items: center;
  justify-content: center;
}

.empresa-imagem {
  width: 55px;
  height: 55px;
  padding: 8px;
  box-sizing: border-box;
  object-fit: contain;
  flex-shrink: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid var(--border-color);
  transition: background 0.2s ease, border-color 0.2s ease;
}

.experiencia-item:hover .empresa-imagem {
  background: #f9dfea;
  border-color: var(--accent-pink);
}

.conteudo-info {
  flex: 1;
}

.cargo-titulo {
  font-size: 1.1em;
  font-weight: 700;
  color: var(--text-primary);
  cursor: pointer;
  margin: 0;
  transition: color 0.2s ease;
  letter-spacing: -0.015em;
}

.cargo-titulo:focus-visible {
  outline: 2px solid var(--accent-pink);
  outline-offset: 3px;
  border-radius: 4px;
}

.cargo-titulo:hover {
  color: var(--accent-pink);
}

.detalhes-experiencia {
  padding-top: 12px;
}

.empresa-detalhes {
  background-color: var(--surface-hover);
  color: var(--text-primary);
  padding: 8px 12px;
  border-radius: 10px;
  margin-bottom: 10px;
  text-align: left;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nome-empresa {
  font-weight: bold;
  font-size: 0.9em;
  margin: 0;
}

.periodo-texto {
  font-size: 0.85em;
  color: var(--text-primary);
  font-style: normal !important;
  margin: 0;
}

.lista-responsabilidades {
  margin-top: 8px;
  padding-left: 18px;
}

.lista-responsabilidades li {
  padding: 3px 0;
  font-size: 0.88em;
  color: var(--text-secondary);
  line-height: 1.4;
}

@media (max-width: 768px) {
  .empresa-container {
    flex-direction: row;
    align-items: center;
  }
  
  .empresa-detalhes {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}
</style>