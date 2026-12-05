/**
 * [VUE.JS] Composable que conecta o store compartilhado ao sistema
 * de reatividade do Vue. Sempre que o store muda, o shallowRef é
 * atualizado e os componentes Vue re-renderizam automaticamente.
 */
import { shallowRef, onUnmounted } from 'vue'
import { getState, subscribe } from '../shared/store'

export function useStore() {
  const state = shallowRef(getState())
  const unsubscribe = subscribe((novo) => {
    state.value = novo
  })
  onUnmounted(unsubscribe)
  return state
}
