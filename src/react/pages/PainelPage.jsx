/**
 * ============================================================
 *  [REACT] FUNCIONALIDADE: PAINEL DE ESTATÍSTICAS
 * ============================================================
 *  - Indicadores (StatCard): horas no período, sessões, tarefas, sequência.
 *  - Gráfico de barras dos minutos estudados por dia (7 ou 14 dias).
 *  - Progresso das metas semanais por disciplina.
 *  - Histórico de sessões com opção de limpar.
 *  Estado derivado calculado com useMemo a partir do store.
 * ============================================================
 */
import { useMemo, useState } from 'react'
import { useStore } from '../useStore'
import { limparSessoes, restaurarExemplo } from '../../shared/store'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import BarChart from '../components/BarChart.jsx'
import GoalProgress from '../components/GoalProgress.jsx'
import SessionList from '../components/SessionList.jsx'

const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const chaveDia = (d) => d.toDateString()

export default function PainelPage() {
  const { disciplinas, tarefas, sessoes } = useStore()
  const [periodo, setPeriodo] = useState(7) // estado local: 7 ou 14 dias
  const [mostrarTodas, setMostrarTodas] = useState(false)

  const porId = useMemo(() => Object.fromEntries(disciplinas.map((d) => [d.id, d])), [disciplinas])

  // Minutos estudados em cada dia do período escolhido
  const dadosGrafico = useMemo(() => {
    const mapa = {}
    for (const s of sessoes) {
      const k = chaveDia(new Date(s.data))
      mapa[k] = (mapa[k] ?? 0) + s.minutos
    }
    return Array.from({ length: periodo }, (_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (periodo - 1 - i))
      return {
        chave: chaveDia(d),
        rotulo: periodo === 7 ? DIAS_SEMANA[d.getDay()] : `${d.getDate()}/${d.getMonth() + 1}`,
        valor: mapa[chaveDia(d)] ?? 0,
      }
    })
  }, [sessoes, periodo])

  const minutosPeriodo = dadosGrafico.reduce((soma, d) => soma + d.valor, 0)

  // Minutos por disciplina na semana atual (domingo → hoje)
  const minutosSemana = useMemo(() => {
    const inicio = new Date()
    inicio.setHours(0, 0, 0, 0)
    inicio.setDate(inicio.getDate() - inicio.getDay())
    const mapa = {}
    for (const s of sessoes) {
      if (new Date(s.data) >= inicio) mapa[s.disciplinaId] = (mapa[s.disciplinaId] ?? 0) + s.minutos
    }
    return mapa
  }, [sessoes])

  // Dias seguidos estudando (até hoje ou ontem)
  const sequencia = useMemo(() => {
    const dias = new Set(sessoes.map((s) => chaveDia(new Date(s.data))))
    const d = new Date()
    if (!dias.has(chaveDia(d))) d.setDate(d.getDate() - 1)
    let n = 0
    while (dias.has(chaveDia(d))) {
      n++
      d.setDate(d.getDate() - 1)
    }
    return n
  }, [sessoes])

  const concluidas = tarefas.filter((t) => t.concluida).length
  const pctTarefas = tarefas.length ? Math.round((concluidas / tarefas.length) * 100) : 0
  const historico = [...sessoes].reverse()
  const visiveis = mostrarTodas ? historico : historico.slice(0, 6)

  function handleLimpar() {
    if (confirm('Apagar todo o histórico de sessões?')) limparSessoes()
  }

  function handleRestaurar() {
    if (confirm('Restaurar os dados de exemplo? Isso substitui disciplinas, tarefas e sessões atuais.')) restaurarExemplo()
  }

  return (
    <section>
      <PageHeader titulo="Painel" descricao="Acompanhe seu desempenho e o progresso das metas semanais.">
        <div className="segmentado" role="group" aria-label="Período do gráfico">
          {[7, 14].map((p) => (
            <button key={p} className={periodo === p ? 'ativo' : ''} onClick={() => setPeriodo(p)}>
              {p} dias
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="grid-stats">
        <StatCard icone="⏱️" valor={`${(minutosPeriodo / 60).toFixed(1).replace('.', ',')} h`} legenda={`estudadas em ${periodo} dias`} />
        <StatCard icone="🍅" valor={sessoes.length} legenda="sessões no total" />
        <StatCard icone="✅" valor={`${pctTarefas}%`} legenda={`tarefas concluídas (${concluidas}/${tarefas.length})`} />
        <StatCard icone="🔥" valor={sequencia} legenda={sequencia === 1 ? 'dia seguido' : 'dias seguidos'} />
      </div>

      <div className="duas-colunas">
        <div className="card">
          <h2>Minutos por dia</h2>
          {sessoes.length ? (
            <BarChart dados={dadosGrafico} />
          ) : (
            <p className="vazio">Conclua um ciclo no Pomodoro para ver o gráfico.</p>
          )}
        </div>

        <div className="card">
          <h2>Metas da semana</h2>
          {disciplinas.length ? (
            disciplinas.map((d) => <GoalProgress key={d.id} disciplina={d} minutos={minutosSemana[d.id] ?? 0} />)
          ) : (
            <p className="vazio">Nenhuma disciplina cadastrada.</p>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-topo">
          <h2>Histórico de sessões</h2>
          <div className="acoes-texto">
            {historico.length > 6 && (
              <button className="btn btn-sec btn-pequeno" onClick={() => setMostrarTodas((v) => !v)}>
                {mostrarTodas ? 'Mostrar menos' : `Ver todas (${historico.length})`}
              </button>
            )}
            {historico.length > 0 && (
              <button className="btn btn-perigo btn-pequeno" onClick={handleLimpar}>
                Limpar histórico
              </button>
            )}
            <button className="btn btn-sec btn-pequeno" onClick={handleRestaurar}>
              Restaurar exemplo
            </button>
          </div>
        </div>
        <SessionList sessoes={visiveis} disciplinasPorId={porId} />
      </div>
    </section>
  )
}
