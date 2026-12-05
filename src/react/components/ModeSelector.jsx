/**
 * [REACT] Seletor de modo (Foco / Pausa curta / Pausa longa).
 * Evento onChange "sobe" a escolha para o componente pai.
 */
export default function ModeSelector({ modos, modoAtual, onChange, desabilitado }) {
  return (
    <div className="segmentado" role="group" aria-label="Modo do cronômetro">
      {Object.entries(modos).map(([chave, modo]) => (
        <button
          key={chave}
          className={modoAtual === chave ? 'ativo' : ''}
          onClick={() => onChange(chave)}
          disabled={desabilitado}
        >
          {modo.rotulo}
        </button>
      ))}
    </div>
  )
}
