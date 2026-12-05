/**
 * [REACT] Barra de progresso da meta semanal de uma disciplina.
 */
export default function GoalProgress({ disciplina, minutos }) {
  const metaMin = disciplina.metaHorasSemana * 60
  const pct = metaMin ? Math.min(100, Math.round((minutos / metaMin) * 100)) : 0
  const horas = (minutos / 60).toFixed(1).replace('.', ',')

  return (
    <div className="meta">
      <div className="meta-topo">
        <span>
          <span className="bolinha" style={{ background: disciplina.cor }} />
          {disciplina.nome}
        </span>
        <span className="pequeno">
          {horas} h / {disciplina.metaHorasSemana} h {pct >= 100 && '🏆'}
        </span>
      </div>
      <div className="barra">
        <div className="barra-preenchida" style={{ width: `${pct}%`, background: disciplina.cor }} />
      </div>
    </div>
  )
}
