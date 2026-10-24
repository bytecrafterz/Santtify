'use client'

/**
 * O ECRÃ FICA LIGADO ENQUANTO TOCA (24/10).
 *
 * "Enquanto uma música ou o karaokê estiverem a tocar, o ecrã do telemóvel deve
 * permanecer ligado. Agora, se eu não tocar no ecrã, ele entra em modo de
 * descanso." No karaokê isso é o fim da letra a meio da música.
 *
 * É o pedido de "ecrã ligado" do próprio navegador (Wake Lock). O iPhone tem-no
 * no Safari desde o iOS 16.4 e na aplicação instalada no ecrã inicial desde o
 * 18.4; onde não existir, o telefone apaga como antes e a música continua.
 *
 * O navegador solta o pedido sempre que a página sai da frente, e por isso ele
 * é refeito ao voltar. Entre duas faixas há um instante em pausa: soltar logo aí
 * e pedir outra vez a seguir faria o ecrã escurecer no meio da sequência, então
 * a pausa só solta passados alguns segundos.
 */

let pedido: WakeLockSentinel | null = null
let querLigado = false
let soltarDaqui: ReturnType<typeof setTimeout> | null = null
let atento = false

async function pedir() {
  if (pedido || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return
  try {
    const p = await navigator.wakeLock.request('screen')
    pedido = p
    p.addEventListener('release', () => {
      if (pedido === p) pedido = null
    })
  } catch {
    // Recusado (poupança de bateria, por exemplo): o telefone apaga como antes.
  }
}

function soltar() {
  const p = pedido
  pedido = null
  void p?.release().catch(() => {})
}

/** Chamado por quem toca: `true` ao começar, `false` ao pausar ou acabar. */
export function manterEcraLigado(ligado: boolean) {
  if (!atento) {
    atento = true
    document.addEventListener('visibilitychange', () => {
      if (querLigado && document.visibilityState === 'visible') void pedir()
    })
  }
  querLigado = ligado
  if (soltarDaqui) {
    clearTimeout(soltarDaqui)
    soltarDaqui = null
  }
  if (ligado) {
    void pedir()
    return
  }
  soltarDaqui = setTimeout(() => {
    soltarDaqui = null
    if (!querLigado) soltar()
  }, 4000)
}
