/**
 * ============================================================
 *  STORE COMPARTILHADO (JavaScript puro — sem framework)
 * ============================================================
 *  Este módulo guarda o ESTADO GLOBAL da aplicação e é usado
 *  pelas duas partes do projeto:
 *    - Vue.js  → via src/vue/useStore.js (ref reativo)
 *    - React   → via src/react/useStore.js (useSyncExternalStore)
 *
 *  Padrão "observer": quem quiser ser avisado de mudanças chama
 *  subscribe(). Toda alteração passa por setState(), que salva
 *  no localStorage e notifica os inscritos. Assim, uma disciplina
 *  criada na tela Vue aparece imediatamente no Pomodoro React.
 * ============================================================
 */

const STORAGE_KEY = 'studyflow:v1'

const CORES = ['#4f46e5', '#0891b2', '#16a34a', '#ea580c', '#db2777', '#7c3aed', '#ca8a04']

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

// Dados de exemplo para a primeira execução
function estadoInicial() {
  const mat = { id: uid(), nome: 'Matemática', cor: CORES[0], metaHorasSemana: 4 }
  const prog = { id: uid(), nome: 'Programação Web', cor: CORES[1], metaHorasSemana: 6 }
  const hist = { id: uid(), nome: 'História', cor: CORES[3], metaHorasSemana: 2 }
  const hoje = new Date().toISOString().slice(0, 10)
  return {
    disciplinas: [mat, prog, hist],
    tarefas: [
      { id: uid(), titulo: 'Lista de exercícios de derivadas', disciplinaId: mat.id, prazo: hoje, prioridade: 'alta', concluida: false },
      { id: uid(), titulo: 'Projeto SPA com Vue e React', disciplinaId: prog.id, prazo: hoje, prioridade: 'alta', concluida: false },
      { id: uid(), titulo: 'Resumo: Revolução Industrial', disciplinaId: hist.id, prazo: '', prioridade: 'media', concluida: true },
    ],
    // { id, disciplinaId, minutos, data (ISO) } — algumas sessões dos últimos dias
    sessoes: [
      [4, mat, 25], [3, prog, 50], [3, hist, 25], [2, prog, 25], [1, mat, 50], [1, prog, 25],
    ].map(([diasAtras, d, minutos]) => {
      const data = new Date()
      data.setDate(data.getDate() - diasAtras)
      data.setHours(19, 0, 0, 0)
      return { id: uid(), disciplinaId: d.id, minutos, data: data.toISOString() }
    }),
  }
}

function carregar() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY)
    if (salvo) return JSON.parse(salvo)
  } catch {
    /* localStorage indisponível ou corrompido: usa estado inicial */
  }
  return estadoInicial()
}

let state = carregar()
const listeners = new Set()

export function getState() {
  return state
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// Estado é tratado como IMUTÁVEL: sempre criamos um novo objeto.
// Isso é exigido pelo React (comparação por referência).
function setState(updater) {
  state = { ...state, ...updater(state) }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    /* ignora falha de persistência */
  }
  listeners.forEach((l) => l(state))
}

/* ------------------------- Ações: Disciplinas ------------------------- */
export function adicionarDisciplina({ nome, metaHorasSemana }) {
  setState((s) => ({
    disciplinas: [
      ...s.disciplinas,
      { id: uid(), nome: nome.trim(), metaHorasSemana: Number(metaHorasSemana) || 0, cor: CORES[s.disciplinas.length % CORES.length] },
    ],
  }))
}

export function editarDisciplina(id, dados) {
  setState((s) => ({
    disciplinas: s.disciplinas.map((d) => (d.id === id ? { ...d, ...dados } : d)),
  }))
}

export function removerDisciplina(id) {
  setState((s) => ({
    disciplinas: s.disciplinas.filter((d) => d.id !== id),
    tarefas: s.tarefas.filter((t) => t.disciplinaId !== id),
    sessoes: s.sessoes.filter((x) => x.disciplinaId !== id),
  }))
}

/* --------------------------- Ações: Tarefas --------------------------- */
export function adicionarTarefa({ titulo, disciplinaId, prazo, prioridade }) {
  setState((s) => ({
    tarefas: [...s.tarefas, { id: uid(), titulo: titulo.trim(), disciplinaId, prazo, prioridade, concluida: false }],
  }))
}

export function alternarTarefa(id) {
  setState((s) => ({
    tarefas: s.tarefas.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)),
  }))
}

export function removerTarefa(id) {
  setState((s) => ({ tarefas: s.tarefas.filter((t) => t.id !== id) }))
}

/* --------------------------- Ações: Sessões --------------------------- */
export function registrarSessao({ disciplinaId, minutos }) {
  setState((s) => ({
    sessoes: [...s.sessoes, { id: uid(), disciplinaId, minutos, data: new Date().toISOString() }],
  }))
}

export function limparSessoes() {
  setState(() => ({ sessoes: [] }))
}

export function restaurarExemplo() {
  setState(() => estadoInicial())
}
