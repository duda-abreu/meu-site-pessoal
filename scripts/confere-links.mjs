// procura links quebrados no site: npm run links
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = fileURLToPath(new URL('..', import.meta.url))
const arquivos = readdirSync(join(raiz, 'src'), { recursive: true })
  .filter(nome => /\.(vue|js)$/.test(nome))
  .map(nome => join(raiz, 'src', nome))

const links = new Set()
for (const arquivo of arquivos) {
  for (const [url] of readFileSync(arquivo, 'utf8').matchAll(/https?:\/\/[^\s"'`<>)]+/g)) links.add(url)
}

const opcoes = () => ({
  signal: AbortSignal.timeout(15000),
  headers: {
    'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36',
    'accept-language': 'pt-BR,pt;q=0.9,en;q=0.8'
  }
})

async function confere(url) {
  let erro
  for (let tentativa = 0; tentativa < 2; tentativa++) {
    try {
      const { status } = await fetch(url, opcoes())
      if (status < 400) return { url, situacao: 'ok' }
      // 404 e 410 são quebrados de verdade; 403, 429, 999 e afins costumam ser só bloqueio de robô
      erro = { url, situacao: status === 404 || status === 410 ? 'quebrado' : 'inconclusivo', motivo: status }
    } catch (falha) {
      const motivo = falha.cause?.code ?? falha.name
      erro = { url, situacao: motivo === 'ENOTFOUND' ? 'quebrado' : 'inconclusivo', motivo }
    }
  }
  return erro
}

const resultados = await Promise.all([...links].map(confere))
const quebrados = resultados.filter(r => r.situacao === 'quebrado')
for (const r of resultados.filter(r => r.situacao !== 'ok')) console.log(`${r.situacao}: ${r.url} (${r.motivo})`)
console.log(`${resultados.length} links, ${quebrados.length} quebrados`)
if (quebrados.length) process.exitCode = 1
