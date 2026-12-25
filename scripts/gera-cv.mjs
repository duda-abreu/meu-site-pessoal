// npm run cv           gera os dois PDFs a partir de src/dados/cv.js
// npm run cv:confere   só avisa se os PDFs ficaram desatualizados
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { curriculo as cv, experiencias, periodo } from '../src/dados/cv.js'

const caminho = relativo => fileURLToPath(new URL(relativo, import.meta.url))
const PDFS = {
  pt: caminho('../public/CV - Maria Eduarda Abreu.pdf'),
  en: caminho('../public/CV - Maria Eduarda Abreu - EN.pdf')
}
const REGISTRO = caminho('./cv.sha256')

const TEXTO = {
  pt: {
    celular: 'Celular',
    portfolio: 'Site portfolio',
    experiencia: 'Experiência Profissional',
    idiomas: 'Idiomas',
    portugues: 'Português: Nativo',
    ingles: 'Inglês: Avançado (C1 -',
    certificado: 'Certificação Cambridge English: Advanced (CAE)'
  },
  en: {
    celular: 'Phone',
    portfolio: 'Portfolio',
    experiencia: 'Professional Experience',
    idiomas: 'Languages',
    portugues: 'Portuguese: Native',
    ingles: 'English: Advanced (C1 -',
    certificado: 'Cambridge English: Advanced (CAE) certification'
  }
}

const esc = texto => texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const link = (url, texto = url) => `<a href="${esc(url)}">${esc(texto)}</a>`

function montaHtml(idioma) {
  const t = TEXTO[idioma]
  const empregos = experiencias.map(exp => `
<div class="emprego">
  <p>${esc(exp.empresaNoCurriculo ?? exp.empresa)} – ${periodo(exp, idioma, ' ')}<br>${esc(exp.cargo[idioma])}</p>
  <ul>${exp.itens.map(item => `<li>${esc(item[idioma])}</li>`).join('')}</ul>
</div>`).join('')

  return `<!DOCTYPE html>
<html lang="${idioma === 'pt' ? 'pt-BR' : 'en'}">
<head>
<meta charset="utf-8">
<title>CV - ${esc(cv.nome)}</title>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 24px 16px 16px; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Roboto, Arial, sans-serif; font-size: 8.9pt; line-height: 1.38; color: #000; }
  h1 { font-size: 12pt; margin-bottom: 4px; }
  header p { margin-bottom: 4px; }
  a { color: #1155cc; }
  h2 { font-size: 8.8pt; margin: 14px 0 3px; }
  .emprego { margin-bottom: 10px; }
  ul { padding-left: 46px; }
  li { padding-left: 8px; text-align: justify; }
</style>
</head>
<body>
<header>
  <h1>&lt; ${esc(cv.nome.toUpperCase())} /&gt;</h1>
  <p>${esc(cv.resumo[idioma])}</p>
  <p>${esc(cv.formacao[idioma])}</p>
  <p>${esc(cv.local[idioma])} | ${t.celular}: ${link(`https://wa.me/${cv.telefone.replace(/\D/g, '')}`, cv.telefone)} | Email: ${link(`mailto:${cv.email}`, cv.email)} | ${t.portfolio}: ${link(cv.site, cv.site.replace('https://www.', ''))}</p>
  <p>LinkedIn: ${link(cv.linkedin)} | GitHub: ${link(cv.github)}</p>
</header>
<h2>${t.experiencia}</h2>${empregos}
<h2>${t.idiomas}</h2>
<p>${t.portugues}<br>${t.ingles} ${link(cv.certificadoIngles, t.certificado)})</p>
<h2>Skillset</h2>
${cv.skills.map(linha => `<p>${esc(linha[idioma])}</p>`).join('\n')}
</body>
</html>`
}

const paginas = { pt: montaHtml('pt'), en: montaHtml('en') }
const assinatura = createHash('sha256').update(paginas.pt + paginas.en).digest('hex')

if (process.argv.includes('--confere')) {
  const salva = existsSync(REGISTRO) ? readFileSync(REGISTRO, 'utf8').trim() : ''
  if (salva !== assinatura) {
    console.error('Os PDFs do currículo estão desatualizados. Rode "npm run cv" e commite o resultado.')
    process.exit(1)
  }
  console.log('PDFs em dia com src/dados/cv.js.')
} else {
  const { chromium } = await import('@playwright/test')
  const navegador = await chromium.launch({ channel: process.platform === 'win32' ? 'msedge' : undefined })
  try {
    const gerados = {}
    for (const [idioma, html] of Object.entries(paginas)) {
      const pagina = await navegador.newPage()
      await pagina.setContent(html, { waitUntil: 'networkidle' })
      const temFonte = await pagina.evaluate(async () => {
        await document.fonts.ready
        return [...document.fonts].some(fonte => fonte.family.includes('Roboto') && fonte.status === 'loaded')
      })
      if (!temFonte) throw new Error('A fonte Roboto não carregou. Confira a internet e tente de novo.')

      const pdf = await pagina.pdf({ preferCSSPageSize: true, tagged: true })
      const folhas = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g).length
      if (folhas > 1) console.warn(`Atenção: o currículo em ${idioma} ficou com ${folhas} páginas.`)
      gerados[idioma] = pdf
    }
    // só grava quando os dois deram certo
    for (const [idioma, pdf] of Object.entries(gerados)) {
      writeFileSync(PDFS[idioma], pdf)
      console.log(`Gerado: ${PDFS[idioma]}`)
    }
    writeFileSync(REGISTRO, assinatura + '\n')
  } finally {
    await navegador.close()
  }
}
