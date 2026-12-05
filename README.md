# 🎓 StudyFlow — Organizador de Estudos

Aplicação web **SPA (Single Page Application)** desenvolvida com **Vue.js 3** e **React 18** para ajudar estudantes a organizar disciplinas, tarefas e tempo de estudo.

> **Aluna:** Amanda Moreira de Sá  
> **Matrícula:** 37024276  
> **Trabalho:** Desenvolvimento de Aplicação Front-End com Vue.js e React

---

## 💡 Problema resolvido

Estudantes costumam perder o controle de prazos, não sabem quanto tempo realmente estudaram e têm dificuldade de manter o foco. O StudyFlow reúne em um só lugar:

- o cadastro das **disciplinas** com metas semanais de estudo;
- uma **lista de tarefas** com prazos e prioridades;
- um **cronômetro Pomodoro** que registra o tempo estudado;
- um **painel** com gráficos de progresso.

## 🧩 Funcionalidades e framework de cada uma

| Página | Framework | O que faz |
|---|---|---|
| **Início** | Vue.js | Resumo do dia e atalhos para as funcionalidades |
| **Disciplinas** | Vue.js | CRUD completo: criar, editar (nome, meta, cor) e remover disciplinas; progresso de tarefas por disciplina |
| **Tarefas** | Vue.js | Adicionar, concluir e remover tarefas; filtros por status e disciplina; busca por texto; destaque de tarefas atrasadas |
| **Pomodoro** | **React** | Cronômetro com modos Foco / Pausa curta / Pausa longa, durações configuráveis, registro automático das sessões por disciplina, alerta sonoro |
| **Painel** | **React** | Indicadores (horas, sessões, % de tarefas, dias seguidos), gráfico de barras de 7/14 dias, progresso das metas semanais, histórico de sessões |
| **Navegação** | Vue.js (Vue Router) | Menu responsivo com hambúrguer no celular |

No código, cada arquivo começa com um comentário identificando o framework: `[VUE.JS]`, `[REACT]` ou `[VUE.JS → REACT]` (ponte entre os dois).

## 🏗️ Como Vue.js e React convivem no mesmo projeto

```
                ┌──────────── Vue.js (casca da SPA) ────────────┐
                │  App.vue · NavBar.vue · Vue Router             │
                │                                                │
   /disciplinas │  DisciplinasView.vue  (Vue)                    │
   /tarefas     │  TarefasView.vue      (Vue)                    │
   /pomodoro    │  PomodoroView.vue ─► ReactIsland.vue ─► PomodoroPage.jsx (React)
   /painel      │  PainelView.vue   ─► ReactIsland.vue ─► PainelPage.jsx   (React)
                └────────────────────────────────────────────────┘
                                   │            ▲
                         lê/escreve│            │ notifica mudanças
                                   ▼            │
                     src/shared/store.js  (estado global + localStorage)
```

1. **Vite** compila os dois frameworks ao mesmo tempo (`@vitejs/plugin-vue` + `@vitejs/plugin-react`).
2. O **Vue** é o "dono" da página: layout, menu e rotas.
3. O componente **`ReactIsland.vue`** cria uma raiz React (`createRoot`) dentro de uma rota Vue e a desmonta ao sair dela.
4. O **estado global** fica em `src/shared/store.js` (JavaScript puro, padrão *observer*):
   - no Vue é lido pelo composable `useStore()` (`shallowRef`);
   - no React é lido pelo hook `useStore()` (`useSyncExternalStore`).
   
   Assim, uma disciplina criada na tela Vue aparece na hora no Pomodoro React, e uma sessão registrada no React atualiza a página inicial Vue. Os dados são salvos no `localStorage` do navegador.

## 📁 Organização dos arquivos

```
├── index.html
├── vite.config.js              # Vite com plugins Vue + React
├── package.json
└── src/
    ├── main.js                 # Ponto de entrada (cria o app Vue)
    ├── styles/global.css       # Estilos globais e responsividade
    ├── shared/
    │   └── store.js            # Estado global compartilhado + ações
    ├── vue/                    # ===== PARTE VUE.JS =====
    │   ├── App.vue             # Layout raiz
    │   ├── router.js           # Rotas (navegação)
    │   ├── useStore.js         # Liga o store ao Vue
    │   ├── components/
    │   │   ├── NavBar.vue          # Menu responsivo
    │   │   ├── PageHeader.vue      # Cabeçalho de página (com slot)
    │   │   ├── DisciplinaForm.vue  # Formulário criar/editar
    │   │   ├── DisciplinaCard.vue  # Card de disciplina
    │   │   ├── TarefaForm.vue      # Formulário de tarefa
    │   │   ├── TarefaItem.vue      # Item da lista de tarefas
    │   │   └── ReactIsland.vue     # PONTE: monta React dentro do Vue
    │   └── views/
    │       ├── HomeView.vue
    │       ├── DisciplinasView.vue
    │       ├── TarefasView.vue
    │       ├── PomodoroView.vue    # hospeda PomodoroPage (React)
    │       └── PainelView.vue      # hospeda PainelPage (React)
    └── react/                  # ===== PARTE REACT =====
        ├── useStore.js         # Liga o store ao React
        ├── pages/
        │   ├── PomodoroPage.jsx
        │   └── PainelPage.jsx
        └── components/
            ├── PageHeader.jsx
            ├── TimerRing.jsx       # Anel SVG do cronômetro
            ├── ModeSelector.jsx    # Foco / Pausas
            ├── SessionList.jsx     # Lista de sessões
            ├── StatCard.jsx        # Card de indicador
            ├── BarChart.jsx        # Gráfico de barras (CSS)
            └── GoalProgress.jsx    # Barra de meta semanal
```

## ✅ Requisitos do trabalho atendidos

| Requisito | Onde |
|---|---|
| Interface organizada e responsiva | `global.css` (Grid/Flexbox + media queries), menu hambúrguer no celular |
| Parte funcional em Vue.js | Disciplinas, Tarefas, Início, navegação |
| Parte funcional em React | Pomodoro e Painel |
| Componentização | 7 componentes Vue + 7 componentes React reutilizáveis, com props, emits, slots e children |
| Interatividade | Formulários com validação, botões, checkboxes, filtros, busca, confirmações, cronômetro, alerta sonoro |
| Gerenciamento de dados/estados | Store global compartilhado; `ref`/`reactive`/`computed`/`watch` no Vue; `useState`/`useEffect`/`useMemo`/`useRef`/`useSyncExternalStore` no React; persistência em `localStorage` |
| Navegação | Vue Router com 5 rotas e menu |

## ▶️ Como executar

Pré-requisito: [Node.js](https://nodejs.org) 18 ou superior.

```bash
npm install      # instala as dependências
npm run dev      # inicia em modo desenvolvimento (http://localhost:5173)
npm run build    # gera a versão de produção na pasta dist/
npm run preview  # visualiza a versão de produção
```

## 🛠️ Tecnologias

- [Vue.js 3](https://vuejs.org) (Composition API, `<script setup>`) + [Vue Router 4](https://router.vuejs.org)
- [React 18](https://react.dev) (Hooks)
- [Vite 6](https://vite.dev)
- HTML5, CSS3 e JavaScript (ES2022)
