/**
 * ============================================================
 *  [REACT] FUNCIONALIDADE: CRONÔMETRO POMODORO
 * ============================================================
 *  - Modos Foco / Pausa curta / Pausa longa.
 *  - Iniciar, pausar, reiniciar e pular etapa.
 *  - Ao terminar um ciclo de FOCO, registra a sessão no store
 *    compartilhado (aparece no Painel e na página Início).
 *  Hooks usados: useState, useEffect, useRef, useMemo.
 * ============================================================
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { useStore } from '../useStore'
import { registrarSessao } from '../../shared/store'
import PageHeader from '../components/PageHeader.jsx'
import TimerRing from '../components/TimerRing.jsx'
import ModeSelector from '../components/ModeSelector.jsx'
import SessionList from '../components/SessionList.jsx'

const MODOS = {
  foco: { rotulo: 'Foco', cor: '#60a5fa' }, // azul claro
  curta: { rotulo: 'Pausa curta', cor: '#16a34a' },
  longa: { rotulo: 'Pausa longa', cor: '#6b8e3a' }, // verde musgo
}

export default function PomodoroPage() {
  const { disciplinas, sessoes } = useStore()

  // ---------- Estados locais do componente ----------
  const [duracoes, setDuracoes] = useState({ foco: 25, curta: 5, longa: 15 })
  const [modo, setModo] = useState('foco')
  const [restante, setRestante] = useState(25 * 60) // em segundos
  const [rodando, setRodando] = useState(false)
  const [disciplinaId, setDisciplinaId] = useState(disciplinas[0]?.id ?? '')
  const [ciclos, setCiclos] = useState(0)
  const [aviso, setAviso] = useState('')
  const fimRef = useRef(null) // horário (ms) em que o ciclo termina

  const totalSegundos = duracoes[modo] * 60

  // Se a disciplina selecionada for removida, escolhe outra
  useEffect(() => {
    if (!disciplinas.some((d) => d.id === disciplinaId)) setDisciplinaId(disciplinas[0]?.id ?? '')
  }, [disciplinas, disciplinaId])

  // ---------- Efeito do cronômetro ----------
  // Usa o horário final em vez de apenas decrementar, para não
  // "atrasar" quando a aba fica em segundo plano.
  useEffect(() => {
    if (!rodando) return
    fimRef.current = Date.now() + restante * 1000
    const id = setInterval(() => {
      const seg = Math.max(0, Math.round((fimRef.current - Date.now()) / 1000))
      setRestante(seg)
      if (seg === 0) {
        clearInterval(id)
        concluirEtapa(0)
      }
    }, 250)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rodando])

  // Mostra o tempo no título da aba enquanto roda
  useEffect(() => {
    if (!rodando) return
    const antigo = document.title
    const mm = String(Math.floor(restante / 60)).padStart(2, '0')
    const ss = String(restante % 60).padStart(2, '0')
    document.title = `${mm}:${ss} · ${MODOS[modo].rotulo}`
    return () => {
      document.title = antigo
    }
  }, [rodando, restante, modo])

  function trocarModo(novo, duracoesAtuais = duracoes) {
    setRodando(false)
    setModo(novo)
    setRestante(duracoesAtuais[novo] * 60)
  }

  // segRestantes: segundos que faltavam quando a etapa terminou
  // (0 quando o tempo acabou; > 0 quando o usuário clicou em "Concluir")
  function concluirEtapa(segRestantes) {
    setRodando(false)
    if (modo === 'foco') {
      const minutos = Math.round((totalSegundos - segRestantes) / 60)
      if (disciplinaId && minutos >= 1) {
        registrarSessao({ disciplinaId, minutos })
        const nome = disciplinas.find((d) => d.id === disciplinaId)?.nome
        setAviso(`✅ Sessão de ${minutos} min registrada em ${nome}. Hora da pausa!`)
      } else {
        setAviso('Ciclo encerrado com menos de 1 minuto: nada foi registrado.')
      }
      const novosCiclos = ciclos + 1
      setCiclos(novosCiclos)
      trocarModo(novosCiclos % 4 === 0 ? 'longa' : 'curta')
    } else {
      setAviso('☕ Pausa encerrada. Vamos voltar ao foco!')
      trocarModo('foco')
    }
    if (segRestantes === 0) tocarAlerta()
  }

  function iniciarPausar() {
    if (!rodando && modo === 'foco' && !disciplinaId) {
      setAviso('⚠️ Cadastre uma disciplina na página Disciplinas para registrar suas sessões.')
    } else {
      setAviso('')
    }
    setRodando((r) => !r)
  }

  function alterarDuracao(chave, valor) {
    const minutos = Math.min(90, Math.max(1, Number(valor) || 1))
    const novas = { ...duracoes, [chave]: minutos }
    setDuracoes(novas)
    if (chave === modo && !rodando) setRestante(minutos * 60)
  }

  // Sessões de hoje (memorizado para não recalcular a cada segundo)
  const porId = useMemo(() => Object.fromEntries(disciplinas.map((d) => [d.id, d])), [disciplinas])
  const sessoesHoje = useMemo(() => {
    const hoje = new Date().toDateString()
    return sessoes.filter((s) => new Date(s.data).toDateString() === hoje).reverse()
  }, [sessoes])
  const minutosHoje = sessoesHoje.reduce((soma, s) => soma + s.minutos, 0)

  return (
    <section>
      <PageHeader titulo="Pomodoro" descricao="Estude em ciclos de foco com pausas. Cada ciclo de foco concluído é registrado." />

      <div className="duas-colunas">
        <div className="card pomodoro">
          <ModeSelector modos={MODOS} modoAtual={modo} onChange={(m) => trocarModo(m)} desabilitado={rodando} />

          <TimerRing
            segundosRestantes={restante}
            segundosTotais={totalSegundos}
            cor={MODOS[modo].cor}
            rotulo={`${MODOS[modo].rotulo} · ciclo ${ciclos + 1}`}
          />

          <label className="campo-inline">
            Estudando:
            <select value={disciplinaId} onChange={(e) => setDisciplinaId(e.target.value)} disabled={rodando}>
              {!disciplinas.length && <option value="">Nenhuma disciplina</option>}
              {disciplinas.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nome}
                </option>
              ))}
            </select>
          </label>

          <div className="pomodoro-botoes">
            <button className="btn btn-grande" onClick={iniciarPausar}>
              {rodando ? '⏸ Pausar' : '▶ Iniciar'}
            </button>
            <button className="btn btn-sec" onClick={() => trocarModo(modo)} title="Reiniciar">
              ↺ Reiniciar
            </button>
            <button className="btn btn-sec" onClick={() => concluirEtapa(restante)} title="Concluir etapa agora">
              ⏭ Concluir
            </button>
          </div>

          {aviso && (
            <p className="aviso" role="status">
              {aviso}
            </p>
          )}
        </div>

        <div className="coluna">
          <div className="card">
            <h2>Configurações (minutos)</h2>
            <div className="config-grid">
              {Object.entries(MODOS).map(([chave, m]) => (
                <label key={chave}>
                  {m.rotulo}
                  <input
                    type="number"
                    min="1"
                    max="90"
                    value={duracoes[chave]}
                    disabled={rodando}
                    onChange={(e) => alterarDuracao(chave, e.target.value)}
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="card">
            <h2>
              Hoje <span className="pequeno">· {minutosHoje} min estudados</span>
            </h2>
            <SessionList sessoes={sessoesHoje} disciplinasPorId={porId} vazio="Nenhuma sessão hoje. Que tal começar agora?" />
          </div>
        </div>
      </div>
    </section>
  )
}

// Pequeno "bip" usando a Web Audio API (sem arquivos de áudio)
function tocarAlerta() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const ganho = ctx.createGain()
    osc.frequency.value = 880
    ganho.gain.setValueAtTime(0.2, ctx.currentTime)
    ganho.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6)
    osc.connect(ganho).connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.6)
  } catch {
    /* navegador sem suporte a áudio */
  }
}
