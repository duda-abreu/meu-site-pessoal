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
                :aria-expanded="showDetailsMap[experiencia.id]"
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

const EMPRESAS = [
  { id: 1, empresa: 'SEIDOR', empresaLink: 'https://www.seidor.com/pt-br', empresaImagem: 'seidor.webp' },
  { id: 2, empresa: 'IBM', empresaLink: 'https://www.ibm.com', empresaImagem: 'ibm.webp' },
  { id: 3, empresa: 'Icatu Seguros', empresaLink: 'https://www.icatuseguros.com.br', empresaImagem: 'icatu.webp' },
  { id: 4, empresa: "Domino's Pizza", empresaLink: 'https://www.dominos.com.br', empresaImagem: 'dominos.webp' }
]

const TEXT = {
  pt: {
    heading: 'Experiência Profissional',
    experiencias: [
      {
        id: 1,
        titulo: 'Consultora de TI | Convergent Charging',
        periodo: 'Abril/2026 – Atual',
        responsabilidades: [
          'Análise e validação de dados de processamento e faturamento no módulo de compras recorrentes, utilizando SQL e XML para conferir a consistência das informações e a aplicação das regras de negócio.',
          'Mapeamento do fluxo de dados entre sistemas e investigação de divergências, identificando em que etapa surgem inconsistências para apoiar a definição e a validação de correções.',
          'Levantamento de requisitos com stakeholders e especificação funcional de fluxos e regras de dados, com apoio à elaboração de cenários de teste e à homologação das entregas.'
        ]
      },
      {
        id: 2,
        titulo: 'Estagiária de Desenvolvimento de Software | LA Finance | CIO',
        periodo: 'Novembro/2023 – Novembro/2025',
        responsabilidades: [
          'Criação de automações em Python e Pandas para tratar, transformar e consolidar grandes volumes de dados. Integração com Jira, APIs REST e aplicações corporativas para apoiar processos internos de governança e controle de acessos, com geração de relatórios em Excel para acompanhamento das rotinas.',
          'Refatoração de microsserviços REST, incluindo revisão de rotas e testes de integração via API Echo. Manutenção de pipelines CI/CD no GitHub Actions, com scripts para automatizar builds, testes e deploys em ambientes de homologação e produção.',
          'Automação em JavaScript e GraphQL integrada ao Contrast Security para executar, sem intervenção manual, o fluxo completo de vulnerabilidades: detecção, correção e validação por testes. A solução incorporou análises SAST/DAST e verificações de dependências e imagens de pipeline.',
          'Atuação no Security Office com concessão, revogação e revisão de acessos em sistemas mainframe e web. Extração e análise de dados de acessos privilegiados com SQL, DBeaver e IBM Db2 em z/OS para apoiar auditorias periódicas e a rastreabilidade das permissões.'
        ]
      },
      {
        id: 3,
        titulo: 'Estagiária de Engenharia de Dados em Transformação Digital',
        periodo: 'Março/2023 – Outubro/2023',
        responsabilidades: [
          'Projeto e implementação de pipelines ETL em Azure Data Factory, Databricks e Python, integrando bancos relacionais, APIs REST e arquivos CSV/JSON.',
          'Desenvolvimento e manutenção de notebooks e scripts em Python para automação, monitoramento e validação de pipelines de dados, apoiando processos de integração, tratamento e análise das informações.',
          'Configuração e gerenciamento de ambientes Microsoft Azure, garantindo disponibilidade, confiabilidade e suporte à execução dos pipelines e armazenamento dos dados.',
          'Construção de dashboards e análises em Power BI para acompanhamento de indicadores, KPIs, riscos e evolução de projetos.',
          'Levantamento e priorização de demandas com áreas de negócio, análise de impacto e refinamento de requisitos para evolução de processos de dados e reporting.'
        ]
      },
      {
        id: 4,
        titulo: 'Estagiária de TI | Canais Digitais',
        periodo: 'Março/2022 – Fevereiro/2023',
        responsabilidades: [
          'Utilização da ferramenta Postman para verificação de raios de atendimento e testes de integração de sistemas, incluindo interação com APIs RESTful, análise de inserções e investigação de erros via bancos de dados SQL e logs em XML.',
          'Elaboração e execução de mais de 220 cenários de teste para homologação de integrações com agregadores de pedidos em múltiplas plataformas, com criação de cadernos de homologação e registro dos resultados.',
          'Participação ativa em processos de upgrade de sistemas: backup de ambientes virtuais, preparação e aplicação de quickfixes, alteração de parâmetros em SQL Server e validação pós-upgrade.',
          'Elaboração de documentação técnica, incluindo cadernos de homologação, manuais operacionais e tradução/adaptação de documentação técnica para padronização de processos e disseminação de conhecimento.'
        ]
      }
    ]
  },
  en: {
    heading: 'Professional Experience',
    experiencias: [
      {
        id: 1,
        titulo: 'IT Consultant | Convergent Charging',
        periodo: 'April/2026 – Present',
        responsabilidades: [
          'Analysis and validation of processing and billing data in the recurring purchases module, using SQL and XML to check data consistency and the application of business rules.',
          'Mapping data flows between systems and investigating discrepancies, identifying the stage where inconsistencies arise to support the definition and validation of fixes.',
          'Requirements gathering with stakeholders and functional specification of data flows and rules, supporting test scenario design and delivery acceptance.'
        ]
      },
      {
        id: 2,
        titulo: 'Software Development Intern | LA Finance | CIO',
        periodo: 'November/2023 – November/2025',
        responsabilidades: [
          'Built automations in Python and Pandas to process, transform, and consolidate large volumes of data. Integrated Jira, REST APIs, and corporate applications to support internal governance and access control processes, generating Excel reports to track routines.',
          'Refactored REST microservices, including route review and integration testing via the Echo API. Maintained CI/CD pipelines in GitHub Actions, with scripts to automate builds, tests, and deployments to staging and production environments.',
          'Built a JavaScript and GraphQL automation integrated with Contrast Security to run the full vulnerability workflow without manual intervention: detection, fixing, and validation through tests. The solution included SAST/DAST analysis and checks on dependencies and pipeline images.',
          'Worked at the Security Office granting, revoking, and reviewing access to mainframe and web systems. Extracted and analyzed privileged access data with SQL, DBeaver, and IBM Db2 on z/OS to support periodic audits and permission traceability.'
        ]
      },
      {
        id: 3,
        titulo: 'Data Engineering Intern, Digital Transformation',
        periodo: 'March/2023 – October/2023',
        responsabilidades: [
          'Designed and implemented ETL pipelines in Azure Data Factory, Databricks, and Python, integrating relational databases, REST APIs, and CSV/JSON files.',
          'Developed and maintained Python notebooks and scripts to automate, monitor, and validate data pipelines, supporting data integration, processing, and analysis.',
          'Configured and managed Microsoft Azure environments, ensuring availability, reliability, and support for pipeline execution and data storage.',
          'Built dashboards and analyses in Power BI to track indicators, KPIs, risks, and project progress.',
          'Gathered and prioritized requests with business areas, performed impact analysis, and refined requirements to evolve data and reporting processes.'
        ]
      },
      {
        id: 4,
        titulo: 'IT Intern | Digital Channels',
        periodo: 'March/2022 – February/2023',
        responsabilidades: [
          'Used Postman to verify delivery radius coverage and run system integration tests, including interaction with RESTful APIs, analysis of data insertions, and error investigation through SQL databases and XML logs.',
          'Designed and executed over 220 test scenarios to validate integrations with order aggregators across multiple platforms, creating acceptance test documents and recording results.',
          'Took an active part in system upgrades: virtual environment backups, preparation and application of quickfixes, SQL Server parameter changes, and post-upgrade validation.',
          'Wrote technical documentation, including acceptance test documents and operating manuals, and translated/adapted technical documentation to standardize processes and share knowledge.'
        ]
      }
    ]
  }
}

export default {
  data() {
    return {
      i18nState,
      showDetailsMap: { 1: false, 2: false, 3: false, 4: false }
    };
  },
  computed: {
    heading() {
      return TEXT[this.i18nState.locale].heading;
    },
    experiencias() {
      const textList = TEXT[this.i18nState.locale].experiencias;
      return EMPRESAS.map(base => ({
        ...base,
        ...textList.find(item => item.id === base.id)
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
  background-color: var(--surface-soft);
  padding: 12px 18px;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  box-shadow: 0 2px 6px var(--shadow-color);
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.experiencia-item:hover {
  transform: translateY(-2px);
  border-color: var(--accent-pink);
  background-color: rgba(255, 143, 194, 0.1);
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
  background: rgba(255, 143, 194, 0.22);
  border-color: var(--accent-pink);
}

.conteudo-info {
  flex: 1;
}

.cargo-titulo {
  font-size: 1.1em;
  font-weight: 600;
  color: var(--text-primary);
  cursor: pointer;
  margin: 0;
  transition: color 0.2s ease;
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
  background-color: var(--surface-soft);
  color: var(--text-primary);
  padding: 8px 12px;
  border-radius: 6px;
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