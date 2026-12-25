import { test, expect } from '@playwright/test'

const SECOES = ['sobre-mim', 'experiencias', 'projetos', 'skills', 'certificados']
const erros = new WeakMap()

test.beforeEach(async ({ page }) => {
  const lista = []
  erros.set(page, lista)
  page.on('pageerror', erro => lista.push(erro.message))
  page.on('console', msg => {
    if (msg.type() === 'error') lista.push(msg.text())
  })
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
})

test.afterEach(async ({ page }) => {
  expect(erros.get(page), 'erros no console').toEqual([])
})

test('todas as seções aparecem ao rolar', async ({ page }) => {
  for (const id of SECOES) {
    const secao = page.locator(`#${id}`)
    await secao.evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
    await expect(secao, id).toHaveCSS('opacity', '1')
    await expect(secao.locator('h2').first(), id).toBeInViewport()
  }
})

test('nada passa da largura da tela', async ({ page }) => {
  const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(sobra).toBeLessThanOrEqual(0)
})

test('todas as imagens carregam', async ({ page }) => {
  await page.locator('img').evaluateAll(imgs => imgs.forEach(img => { img.loading = 'eager' }))
  await expect
    .poll(() => page.locator('img').evaluateAll(imgs => imgs.filter(img => !img.complete || !img.naturalWidth).map(img => img.alt)))
    .toEqual([])
  expect(await page.locator('img').count()).toBeGreaterThan(20)
})

test('abre no escuro e lembra o tema escolhido', async ({ page }) => {
  const html = page.locator('html')
  const fundo = () => page.evaluate(() => getComputedStyle(document.body, '::before').backgroundImage)

  await expect(html).toHaveAttribute('data-theme', 'dark')
  const escuro = await fundo()
  await page.locator('.theme-toggle').click()
  await expect(html).toHaveAttribute('data-theme', 'light')
  expect(await fundo()).not.toBe(escuro)

  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'light')
})

test('troca de idioma muda o texto e o currículo', async ({ page, request }) => {
  const cv = page.locator('.nav-cv')
  const titulo = page.locator('#experiencias h2')

  for (const [botao, texto, lang] of [['English', 'Professional Experience', 'en'], ['Português', 'Experiência Profissional', 'pt-BR']]) {
    await page.getByRole('button', { name: botao, exact: true }).click()
    await expect(titulo).toHaveText(texto)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)

    const pdf = await request.get(await cv.getAttribute('href'))
    expect(pdf.headers()['content-type']).toContain('application/pdf')
  }
  await expect(cv).toHaveAttribute('href', '/CV - Maria Eduarda Abreu.pdf')
})

test('currículo abre na página no computador e em outra aba no celular', async ({ page, isMobile }) => {
  const link = page.locator('.bio-text a[target="_blank"]')
  const modal = page.locator('.modal-curriculo')

  if (isMobile) {
    const novaAba = page.waitForEvent('popup')
    await link.click()
    await novaAba
    await expect(modal).toHaveCount(0)
    return
  }

  // o navegador de teste não tem leitor de pdf, então finge que tem
  await page.evaluate(() => Object.defineProperty(navigator, 'pdfViewerEnabled', { value: true }))
  await link.click()
  await expect(modal).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(modal).toHaveCount(0)

  await link.click()
  await modal.click({ position: { x: 5, y: 5 } })
  await expect(modal).toHaveCount(0)

  await link.click()
  await page.locator('.close-btn').click()
  await expect(modal).toHaveCount(0)
})

test('experiências abrem e fecham', async ({ page }) => {
  const cargo = page.locator('.cargo-titulo').first()
  await cargo.click()
  await expect(cargo).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('.lista-responsabilidades li').first()).toBeVisible()
  await cargo.click()
  await expect(page.locator('.lista-responsabilidades')).toHaveCount(0)
})

test('certificados abrem e fecham', async ({ page }) => {
  const links = page.locator('.certificado-link')
  for (let i = 0; i < await links.count(); i++) {
    await links.nth(i).click()
    await expect
      .poll(() => page.locator('.imagem-certificado').evaluate(img => img.naturalWidth))
      .toBeGreaterThan(0)
    await page.keyboard.press('Escape')
    await expect(page.locator('.modal-certificado')).toHaveCount(0)
  }
})

test('links antigos voltam pra home', async ({ page }) => {
  for (const caminho of ['/experiencias', '/skills']) {
    await page.goto(caminho)
    await expect(page).toHaveURL('/')
  }
})
