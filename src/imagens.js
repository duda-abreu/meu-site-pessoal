const arquivos = import.meta.glob('./assets/**/*.{svg,png,jpg,webp}', {
  eager: true,
  query: '?url',
  import: 'default'
})

export function imagem(nome) {
  const url = arquivos[`./assets/${nome}`]
  if (!url) console.error(`Imagem não encontrada em src/assets: ${nome}`)
  return url
}
