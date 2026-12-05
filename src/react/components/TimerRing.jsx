/**
 * [REACT] Anel circular (SVG) que mostra o tempo restante do Pomodoro.
 * Componente puramente visual: recebe tudo por props.
 */
export default function TimerRing({ segundosRestantes, segundosTotais, cor, rotulo }) {
  const raio = 110
  const circunferencia = 2 * Math.PI * raio
  const fracao = segundosTotais ? segundosRestantes / segundosTotais : 0
  const mm = String(Math.floor(segundosRestantes / 60)).padStart(2, '0')
  const ss = String(segundosRestantes % 60).padStart(2, '0')

  return (
    <div className="timer-ring">
      <svg viewBox="0 0 260 260" role="img" aria-label={`${mm}:${ss} restantes`}>
        <circle cx="130" cy="130" r={raio} className="ring-fundo" />
        <circle
          cx="130"
          cy="130"
          r={raio}
          className="ring-progresso"
          stroke={cor}
          strokeDasharray={circunferencia}
          strokeDashoffset={circunferencia * (1 - fracao)}
        />
      </svg>
      <div className="timer-texto">
        <span className="timer-tempo">
          {mm}:{ss}
        </span>
        <span className="muted">{rotulo}</span>
      </div>
    </div>
  )
}
