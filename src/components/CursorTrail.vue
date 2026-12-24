<template>
  <canvas ref="canvas" class="rastro-cursor" aria-hidden="true"></canvas>
</template>

<script>
const DURACAO = 900
const DISTANCIA = 16

export default {
  mounted() {
    // só com mouse, e respeitando quem prefere menos animação
    const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!temMouse || menosMovimento) return

    this.particulas = []
    this.ultimo = null
    this.frame = null
    this.ctx = this.$refs.canvas.getContext('2d')
    this.ajustarTamanho()
    window.addEventListener('resize', this.ajustarTamanho)
    window.addEventListener('pointermove', this.aoMover, { passive: true })
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.ajustarTamanho)
    window.removeEventListener('pointermove', this.aoMover)
    cancelAnimationFrame(this.frame)
  },
  methods: {
    ajustarTamanho() {
      const canvas = this.$refs.canvas
      const escala = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * escala
      canvas.height = window.innerHeight * escala
      this.ctx.setTransform(escala, 0, 0, escala, 0, 0)
    },
    aoMover(evento) {
      const { clientX: x, clientY: y } = evento
      if (this.ultimo && Math.hypot(x - this.ultimo.x, y - this.ultimo.y) < DISTANCIA) return
      this.ultimo = { x, y }

      const tema = getComputedStyle(document.documentElement)
      const cor = Math.random() < 0.5 ? '--accent-pink' : '--accent-blue'
      this.particulas.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        texto: Math.random() < 0.5 ? '0' : '1',
        tamanho: 11 + Math.random() * 5,
        cor: tema.getPropertyValue(cor).trim(),
        inicio: performance.now()
      })

      if (!this.frame) this.frame = requestAnimationFrame(this.desenhar)
    },
    desenhar() {
      const agora = performance.now()
      const ctx = this.ctx
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      this.particulas = this.particulas.filter(p => agora - p.inicio < DURACAO)

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      this.particulas.forEach(p => {
        const idade = (agora - p.inicio) / DURACAO
        ctx.globalAlpha = 1 - idade
        ctx.fillStyle = p.cor
        ctx.font = `600 ${p.tamanho}px 'JetBrains Mono', monospace`
        ctx.fillText(p.texto, p.x, p.y + idade * 14)
      })

      // para o loop quando o mouse fica parado
      this.frame = this.particulas.length ? requestAnimationFrame(this.desenhar) : null
    }
  }
}
</script>

<style scoped>
.rastro-cursor {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 2000;
}
</style>
