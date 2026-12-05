/**
 * [REACT] Hook que conecta o store compartilhado ao React.
 * useSyncExternalStore é a API oficial do React para ler um
 * estado externo e re-renderizar quando ele muda.
 */
import { useSyncExternalStore } from 'react'
import { getState, subscribe } from '../shared/store'

export function useStore() {
  return useSyncExternalStore(subscribe, getState)
}
