/**
 * [REACT] Lista reutilizável de sessões de estudo.
 * Renderização de listas com .map() e "key".
 */
export default function SessionList({ sessoes, disciplinasPorId, vazio = 'Nenhuma sessão registrada.' }) {
  if (!sessoes.length) return <p className="vazio">{vazio}</p>

  return (
    <ul className="lista-sessoes">
      {sessoes.map((s) => {
        const d = disciplinasPorId[s.disciplinaId]
        const data = new Date(s.data)
        return (
          <li key={s.id}>
            <span className="bolinha" style={{ background: d?.cor ?? '#999' }} />
            <span className="cresce">{d?.nome ?? 'Disciplina removida'}</span>
            <span className="pequeno">
              {data.toLocaleDateString('pt-BR')} {data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            </span>
            <strong>{s.minutos} min</strong>
          </li>
        )
      })}
    </ul>
  )
}
