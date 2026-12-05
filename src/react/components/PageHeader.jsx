/**
 * [REACT] Cabeçalho reutilizável das páginas React.
 * "children" permite inserir ações à direita (equivalente ao <slot> do Vue).
 */
export default function PageHeader({ titulo, descricao, children }) {
  return (
    <div className="page-header">
      <div>
        <h1>{titulo}</h1>
        {descricao && <p className="muted">{descricao}</p>}
      </div>
      <div className="page-header-acoes">{children}</div>
    </div>
  )
}
