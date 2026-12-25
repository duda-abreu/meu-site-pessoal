// Tudo que aparece em "Experiência Profissional" no site e nos currículos (pt e en) sai daqui.
// Depois de editar, rode "npm run cv" pra gerar os dois PDFs de novo.
// Datas em ano-mês. No emprego atual, fim: null.

export const experiencias = [
  {
    empresa: 'SEIDOR',
    empresaNoCurriculo: 'Seidor',
    link: 'https://www.seidor.com/pt-br',
    logo: 'seidor.webp',
    inicio: '2026-04',
    fim: null,
    cargo: {
      pt: 'Consultora de TI | Convergent Charging',
      en: 'IT Consultant | Convergent Charging'
    },
    itens: [
      {
        pt: 'Análise e validação de dados de processamento e faturamento no módulo de compras recorrentes, utilizando SQL e XML para conferir a consistência das informações e a aplicação das regras de negócio.',
        en: 'Analysis and validation of processing and billing data in the recurring purchases module, using SQL and XML to check data consistency and the application of business rules.'
      },
      {
        pt: 'Mapeamento do fluxo de dados entre sistemas e investigação de divergências, identificando em que etapa surgem inconsistências para apoiar a definição e a validação de correções.',
        en: 'Mapping data flows between systems and investigating discrepancies, identifying the stage where inconsistencies arise to support the definition and validation of fixes.'
      },
      {
        pt: 'Levantamento de requisitos com stakeholders e especificação funcional de fluxos e regras de dados, com apoio à elaboração de cenários de teste e à homologação das entregas.',
        en: 'Requirements gathering with stakeholders and functional specification of data flows and rules, supporting test scenario design and delivery acceptance.'
      }
    ]
  },
  {
    empresa: 'IBM',
    link: 'https://www.ibm.com',
    logo: 'ibm.webp',
    inicio: '2023-11',
    fim: '2025-11',
    cargo: {
      pt: 'Estagiária de Desenvolvimento de Software | LA Finance | CIO',
      en: 'Software Development Intern | LA Finance | CIO'
    },
    itens: [
      {
        pt: 'Criação de automações em Python e Pandas para tratar, transformar e consolidar grandes volumes de dados. Integração com Jira, APIs REST e aplicações corporativas para apoiar processos internos de governança e controle de acessos, com geração de relatórios em Excel para acompanhamento das rotinas.',
        en: 'Built automations in Python and Pandas to process, transform, and consolidate large volumes of data. Integrated Jira, REST APIs, and corporate applications to support internal governance and access control processes, generating Excel reports to track routines.'
      },
      {
        pt: 'Refatoração de microsserviços REST, incluindo revisão de rotas e testes de integração via API Echo. Manutenção de pipelines CI/CD no GitHub Actions, com scripts para automatizar builds, testes e deploys em ambientes de homologação e produção.',
        en: 'Refactored REST microservices, including route review and integration testing via the Echo API. Maintained CI/CD pipelines in GitHub Actions, with scripts to automate builds, tests, and deployments to staging and production environments.'
      },
      {
        pt: 'Automação em JavaScript e GraphQL integrada ao Contrast Security para executar, sem intervenção manual, o fluxo completo de vulnerabilidades: detecção, correção e validação por testes. A solução incorporou análises SAST/DAST e verificações de dependências e imagens de pipeline.',
        en: 'Built a JavaScript and GraphQL automation integrated with Contrast Security to run the full vulnerability workflow without manual intervention: detection, fixing, and validation through tests. The solution included SAST/DAST analysis and checks on dependencies and pipeline images.'
      },
      {
        pt: 'Atuação no Security Office com concessão, revogação e revisão de acessos em sistemas mainframe e web. Extração e análise de dados de acessos privilegiados com SQL, DBeaver e IBM Db2 em z/OS para apoiar auditorias periódicas e a rastreabilidade das permissões.',
        en: 'Worked at the Security Office granting, revoking, and reviewing access to mainframe and web systems. Extracted and analyzed privileged access data with SQL, DBeaver, and IBM Db2 on z/OS to support periodic audits and permission traceability.'
      }
    ]
  },
  {
    empresa: 'Icatu Seguros',
    link: 'https://www.icatuseguros.com.br',
    logo: 'icatu.webp',
    inicio: '2023-03',
    fim: '2023-10',
    cargo: {
      pt: 'Estagiária de Engenharia de Dados em Transformação Digital',
      en: 'Data Engineering Intern, Digital Transformation'
    },
    itens: [
      {
        pt: 'Projeto e implementação de pipelines ETL em Azure Data Factory, Databricks e Python, integrando bancos relacionais, APIs REST e arquivos CSV/JSON.',
        en: 'Designed and implemented ETL pipelines in Azure Data Factory, Databricks, and Python, integrating relational databases, REST APIs, and CSV/JSON files.'
      },
      {
        pt: 'Desenvolvimento e manutenção de notebooks e scripts em Python para automação, monitoramento e validação de pipelines de dados, apoiando processos de integração, tratamento e análise das informações.',
        en: 'Developed and maintained Python notebooks and scripts to automate, monitor, and validate data pipelines, supporting data integration, processing, and analysis.'
      },
      {
        pt: 'Configuração e gerenciamento de ambientes Microsoft Azure, garantindo disponibilidade, confiabilidade e suporte à execução dos pipelines e armazenamento dos dados.',
        en: 'Configured and managed Microsoft Azure environments, ensuring availability, reliability, and support for pipeline execution and data storage.'
      },
      {
        pt: 'Construção de dashboards e análises em Power BI para acompanhamento de indicadores, KPIs, riscos e evolução de projetos.',
        en: 'Built dashboards and analyses in Power BI to track indicators, KPIs, risks, and project progress.'
      },
      {
        pt: 'Levantamento e priorização de demandas com áreas de negócio, análise de impacto e refinamento de requisitos para evolução de processos de dados e reporting.',
        en: 'Gathered and prioritized requests with business areas, performed impact analysis, and refined requirements to evolve data and reporting processes.'
      }
    ]
  },
  {
    empresa: 'Domino\'s Pizza',
    link: 'https://www.dominos.com.br',
    logo: 'dominos.webp',
    inicio: '2022-03',
    fim: '2023-02',
    cargo: {
      pt: 'Estagiária de TI | Canais Digitais',
      en: 'IT Intern | Digital Channels'
    },
    itens: [
      {
        pt: 'Utilização da ferramenta Postman para verificação de raios de atendimento e testes de integração de sistemas, incluindo interação com APIs RESTful, análise de inserções e investigação de erros via bancos de dados SQL e logs em XML.',
        en: 'Used Postman to verify delivery radius coverage and run system integration tests, including interaction with RESTful APIs, analysis of data insertions, and error investigation through SQL databases and XML logs.'
      },
      {
        pt: 'Elaboração e execução de mais de 220 cenários de teste para homologação de integrações com agregadores de pedidos em múltiplas plataformas, com criação de cadernos de homologação e registro dos resultados.',
        en: 'Designed and executed over 220 test scenarios to validate integrations with order aggregators across multiple platforms, creating acceptance test documents and recording results.'
      },
      {
        pt: 'Participação ativa em processos de upgrade de sistemas: backup de ambientes virtuais, preparação e aplicação de quickfixes, alteração de parâmetros em SQL Server e validação pós-upgrade.',
        en: 'Took an active part in system upgrades: virtual environment backups, preparation and application of quickfixes, SQL Server parameter changes, and post-upgrade validation.'
      },
      {
        pt: 'Elaboração de documentação técnica, incluindo cadernos de homologação, manuais operacionais e tradução/adaptação de documentação técnica para padronização de processos e disseminação de conhecimento.',
        en: 'Wrote technical documentation, including acceptance test documents and operating manuals, and translated/adapted technical documentation to standardize processes and share knowledge.'
      }
    ]
  }
]

export const curriculo = {
  nome: 'Maria Eduarda Abreu',
  resumo: {
    pt: 'Software Developer | Backend • Dados • DevOps • Python • Automação de Processos • Desenvolvimento de Aplicações',
    en: 'Software Developer | Backend • Data • DevOps • Python • Process Automation • Application Development'
  },
  formacao: {
    pt: 'Bacharel em Ciência da Computação pela Universidade do Estado do Rio de Janeiro (UERJ)',
    en: 'Bachelor\'s Degree in Computer Science, Rio de Janeiro State University (UERJ)'
  },
  local: {
    pt: 'Rio de Janeiro, Brasil',
    en: 'Rio de Janeiro, Brazil'
  },
  telefone: '+55 (21) 97092-3247',
  email: 'mariaedrdabreu@gmail.com',
  site: 'https://www.duda-abreu.com.br',
  linkedin: 'https://www.linkedin.com/in/mariaeduardaabreu',
  github: 'https://github.com/duda-abreu',
  certificadoIngles: 'https://freeimage.host/i/cambridgeresult.dxpR5ue',
  skills: [
    {
      pt: 'Linguagens: Python, JavaScript, SQL.',
      en: 'Programming languages: Python, JavaScript, SQL.'
    },
    {
      pt: 'Desenvolvimento de aplicações: Node.js, FastAPI, Flask, Django, React, Angular, Vue.js, HTML5, CSS3.',
      en: 'Application development: Node.js, FastAPI, Flask, Django, React, Angular, Vue.js, HTML5, CSS3.'
    },
    {
      pt: 'Integrações e dados: APIs REST e GraphQL, microsserviços, PostgreSQL, IBM Db2, Databricks, Azure Data Factory.',
      en: 'Integrations and data: REST and GraphQL APIs, microservices, PostgreSQL, IBM Db2, Databricks, Azure Data Factory.'
    },
    {
      pt: 'DevOps, segurança e testes: Git, GitHub, GitHub Actions, CI/CD, Docker, Contrast Security, SAST, DAST, SonarQube, Postman, testes de integração.',
      en: 'DevOps, security, and testing: Git, GitHub, GitHub Actions, CI/CD, Docker, Contrast Security, SAST, DAST, SonarQube, Postman, integration testing.'
    }
  ]
}

const MESES = {
  pt: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
}

export function periodo({ inicio, fim }, idioma, separador = '/') {
  const data = anoMes => {
    const [ano, mes] = anoMes.split('-')
    return MESES[idioma][mes - 1] + separador + ano
  }
  return `${data(inicio)} – ${fim ? data(fim) : { pt: 'Atual', en: 'Present' }[idioma]}`
}
