/**
 * [REACT] Card de indicador (número + legenda). Reutilizado no Painel.
 */
export default function StatCard({ icone, valor, legenda }) {
  return (
    <div className="card stat-card">
      <span className="stat-icone">{icone}</span>
      <strong className="stat-valor">{valor}</strong>
      <span className="muted">{legenda}</span>
    </div>
  )
}
