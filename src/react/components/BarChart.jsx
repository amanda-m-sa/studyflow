/**
 * [REACT] Gráfico de barras simples feito com HTML/CSS (sem biblioteca).
 * Recebe uma lista { rotulo, valor } e desenha barras proporcionais.
 */
export default function BarChart({ dados, unidade = 'min' }) {
  const maximo = Math.max(1, ...dados.map((d) => d.valor))

  return (
    <div className="bar-chart" role="img" aria-label="Gráfico de minutos estudados por dia">
      {dados.map((d) => (
        <div key={d.chave} className="bar-coluna" title={`${d.rotulo}: ${d.valor} ${unidade}`}>
          <span className="bar-valor">{d.valor || ''}</span>
          <div className="bar" style={{ height: `${(d.valor / maximo) * 100}%` }} />
          <span className="bar-rotulo">{d.rotulo}</span>
        </div>
      ))}
    </div>
  )
}
