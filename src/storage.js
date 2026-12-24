// o navegador pode bloquear o localStorage (ex.: cookies desativados)
export function ler(chave) {
  try {
    return localStorage.getItem(chave)
  } catch {
    return null
  }
}

export function salvar(chave, valor) {
  try {
    localStorage.setItem(chave, valor)
  } catch {
    // sem armazenamento, a escolha vale só nesta visita
  }
}
