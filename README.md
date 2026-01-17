# React Training (TypeScript) — Guía rápida para aprender React

Este proyecto es un laboratorio de aprendizaje para entender React desde sus bases hasta hooks avanzados, usando ejemplos reales en TypeScript.
Está organizado por temas para que puedas recorrerlo como un curso práctico.

## ✅ Objetivo de aprendizaje
- Entender **JSX**, **componentes** y **props**.
- Manejar **estado** con `useState` y **efectos** con `useEffect`.
- Aplicar **renderizado condicional**, **listas** y **eventos**.
- Practicar **formularios controlados**.
- Usar **React Router** para navegación.
- Dominar hooks avanzados: `useReducer`, `useMemo`, `useCallback`, `useRef`, `memo`.
- Aprender **Context API** para estado global.

## 🧭 Cómo está organizado el proyecto

- **App principal**: [src/App.tsx](src/App.tsx)
- **Entry point**: [src/index.tsx](src/index.tsx)
- **Context API**: [src/Context/ThemeProvider.tsx](src/Context/ThemeProvider.tsx) y [src/components/ContextHomeComponent.tsx](src/components/ContextHomeComponent.tsx)
- **Entrenamiento básico**: [src/Basic training](src/Basic%20training)
- **Proyecto básico de tareas**: [src/Basic task](src/Basic%20task)
- **Hooks avanzados**: [src/Advanced hooks](src/Advanced%20hooks)

## 🚀 Cómo ejecutar el proyecto
1. Instala dependencias: `npm install`
2. Ejecuta el servidor: `npm start`

---

# 1) Flujo base de React en este proyecto

## 1.1 Entry point (montaje de la app)
Archivo: [src/index.tsx](src/index.tsx)

Conceptos:
- **ReactDOM.createRoot** crea el punto de montaje.
- **React.StrictMode** ayuda a detectar problemas en desarrollo.
- **BrowserRouter** habilita el routing en toda la app.

## 1.2 Componente raíz
Archivo: [src/App.tsx](src/App.tsx)

Aquí se muestra el patrón más importante de React: **componer** componentes.

Ejemplo real del proyecto:
- Se envuelve la app con `ThemeProvider` para exponer un contexto.
- Dentro se monta `ContextHomeComponent`, que consume ese contexto.

---

# 2) JSX, componentes y props

## 2.1 Componentes funcionales simples
- [src/Basic training/pages/Main.tsx](src/Basic%20training/pages/Main.tsx)
- [src/Basic training/pages/About.tsx](src/Basic%20training/pages/About.tsx)

Concepto:
- Un componente es una función que retorna JSX.

## 2.2 Props y composición
- [src/Basic training/components/UseState/Profile/Profile.tsx](src/Basic%20training/components/UseState/Profile/Profile.tsx)
- [src/Basic training/components/UseState/Profile/Person.tsx](src/Basic%20training/components/UseState/Profile/Person.tsx)
- [src/Basic training/components/UseState/Profile/Description.tsx](src/Basic%20training/components/UseState/Profile/Description.tsx)

Conceptos:
- **Props**: datos que un componente recibe desde su padre.
- **Composición**: dividir la UI en componentes pequeños.

Ejemplo real:
- `Profile` recibe `name`, `age`, `hobbies` y los reparte a `Person` y `Description`.
- `Person` usa valores por defecto (`name ?? "Unknown"`).
- `Description` renderiza una lista con `map`.

---

# 3) Estado local y eventos (useState)

## 3.1 Contador básico
- [src/Basic training/components/UseState/BasicCounter/Counter.tsx](src/Basic%20training/components/UseState/BasicCounter/Counter.tsx)

Conceptos:
- `useState` para guardar y actualizar valores.
- Eventos `onClick` para modificar estado.

## 3.2 Pasar acciones a hijos
- [src/Basic training/components/UseState/ShareAction/ParentComponent.tsx](src/Basic%20training/components/UseState/ShareAction/ParentComponent.tsx)
- [src/Basic training/components/UseState/ShareAction/ChildComponent.tsx](src/Basic%20training/components/UseState/ShareAction/ChildComponent.tsx)

Concepto:
- Un hijo ejecuta una acción del padre mediante props.

Ejemplo:
- `ParentComponent` define `handlerAction` y lo pasa a `ChildComponent`.

## 3.3 Renderizado condicional y listas
- [src/Basic training/components/UseState/Task/Task.tsx](src/Basic%20training/components/UseState/Task/Task.tsx)
- [src/Basic training/components/UseState/Task/TaskButton.tsx](src/Basic%20training/components/UseState/Task/TaskButton.tsx)

Conceptos:
- `map` para listas.
- `key` en elementos listados.
- Condicional con operador ternario.
- Estado derivado (`allTasks`).

## 3.4 Formularios controlados
- [src/Basic training/components/UseState/Profile/NameForm.tsx](src/Basic%20training/components/UseState/Profile/NameForm.tsx)
- [src/Basic training/components/UseState/TrainingTask/TTaskForm.tsx](src/Basic%20training/components/UseState/TrainingTask/TTaskForm.tsx)

Conceptos:
- Input controlado con `value` y `onChange`.
- Validación simple antes de enviar.

---

# 4) useEffect y consumo de APIs

## 4.1 Fetch con `useEffect`
- [src/Basic training/components/UseEffect/UserList/UserList.tsx](src/Basic%20training/components/UseEffect/UserList/UserList.tsx)
- [src/Basic training/components/UseEffect/Todo/TodoFetch.tsx](src/Basic%20training/components/UseEffect/Todo/TodoFetch.tsx)

Conceptos:
- `useEffect` con dependencia `[]` para ejecutar una sola vez.
- Control de **loading** y **error**.

## 4.2 Fetch con Axios
- [src/Basic training/pages/Users.tsx](src/Basic%20training/pages/Users.tsx)
- [src/Basic task/components/TaskFetch.tsx](src/Basic%20task/components/TaskFetch.tsx)

Conceptos:
- Diferencia entre `fetch` y `axios`.
- Gestión de estado al recibir datos.

---

# 5) React Router (navegación)

## 5.1 Router básico
- [src/Basic training/router/MainRouter.tsx](src/Basic%20training/router/MainRouter.tsx)
- [src/Basic training/router/TaskRouter.tsx](src/Basic%20training/router/TaskRouter.tsx)

Conceptos:
- `Routes` y `Route` para definir rutas.
- `Link` para navegación interna.

## 5.2 Navegación programática
- [src/Basic training/pages/Contact.tsx](src/Basic%20training/pages/Contact.tsx)

Concepto:
- `useNavigate` para redirigir después de un submit.

---

# 6) Proyecto práctico: mini app de tareas

Ubicación: [src/Basic task](src/Basic%20task)

Qué se aprende aquí:
- CRUD básico con estado local.
- Separación por capas: `components`, `routes`, `layouts`, `pages`, `types`.

### Flujo real de componentes

1. **Layout general**: [src/Basic task/layouts/MainLayout.tsx](src/Basic%20task/layouts/MainLayout.tsx)
	- Incluye navegación y el router interno.

2. **Routes**: [src/Basic task/routes/ProjectRouter.tsx](src/Basic%20task/routes/ProjectRouter.tsx)
	- `Main` y `TaskFetch`.

3. **TaskFetch**: [src/Basic task/components/TaskFetch.tsx](src/Basic%20task/components/TaskFetch.tsx)
	- Carga tareas desde API y las envía a `TaskList`.

4. **TaskList**: [src/Basic task/components/TaskList.tsx](src/Basic%20task/components/TaskList.tsx)
	- Administra lista local, filtro y acciones.

5. **Task**: [src/Basic task/components/Task.tsx](src/Basic%20task/components/Task.tsx)
	- Renderiza cada item.

6. **TaskForm**: [src/Basic task/components/TaskForm.tsx](src/Basic%20task/components/TaskForm.tsx)
	- Formulario controlado.

7. **ShowDoneButton**: [src/Basic task/components/ShowDoneButton.tsx](src/Basic%20task/components/ShowDoneButton.tsx)
	- Alterna filtro de tareas.

---

# 7) Context API (estado global simple)

- Provider: [src/Context/ThemeProvider.tsx](src/Context/ThemeProvider.tsx)
- Consumer: [src/components/ContextHomeComponent.tsx](src/components/ContextHomeComponent.tsx)
- Ejemplo simple de contexto: [src/Context/Example.tsx](src/Context/Example.tsx)

Conceptos:
- `createContext` crea un canal global.
- `ThemeProvider` envuelve la app y comparte `theme` y `toggleTheme`.
- `useMemo` evita recrear el objeto de contexto en cada render.

---

# 8) Hooks avanzados

## 8.1 useReducer
- [src/Advanced hooks/useReducer/CounterUseReducer.tsx](src/Advanced%20hooks/useReducer/CounterUseReducer.tsx)
- [src/Advanced hooks/useReducer/TaskUserReducer.tsx](src/Advanced%20hooks/useReducer/TaskUserReducer.tsx)

Concepto:
- `useReducer` es útil cuando el estado tiene lógica compleja.

## 8.2 memo (evitar renders innecesarios)
- [src/Advanced hooks/memo/MemoValue.tsx](src/Advanced%20hooks/memo/MemoValue.tsx)

Concepto:
- `memo` evita re-render si las props no cambian.

## 8.3 useMemo
- [src/Advanced hooks/useMemo/UseMemoValue.tsx](src/Advanced%20hooks/useMemo/UseMemoValue.tsx)

Concepto:
- Memoriza cálculos costosos para no recalcular en cada render.

## 8.4 useCallback
- [src/Advanced hooks/useCallback/UseCallbackValue.tsx](src/Advanced%20hooks/useCallback/UseCallbackValue.tsx)

Concepto:
- Memoriza funciones para evitar que cambien en cada render.

## 8.5 useRef
- [src/Advanced hooks/useRef/InputAutoFocus.tsx](src/Advanced%20hooks/useRef/InputAutoFocus.tsx)
- [src/Advanced hooks/useRef/LastOneValue.tsx](src/Advanced%20hooks/useRef/LastOneValue.tsx)

Concepto:
- `useRef` guarda valores mutables sin re-render.
- Sirve para acceder a elementos del DOM.

## 8.6 useEffect avanzado
- [src/Advanced hooks/AdvUseEffect/AdvUseEffect.tsx](src/Advanced%20hooks/AdvUseEffect/AdvUseEffect.tsx)
- [src/Advanced hooks/AdvUseEffect/Timer.tsx](src/Advanced%20hooks/AdvUseEffect/Timer.tsx)

Concepto:
- `useEffect` puede devolver una función de limpieza.
- Ideal para intervalos o suscripciones.

---

# 9) TypeScript aplicado en React

Ejemplos:
- Tipos de datos para APIs: [src/Basic training/components/UseEffect/UserList/types.ts](src/Basic%20training/components/UseEffect/UserList/types.ts), [src/Basic training/components/UseEffect/Todo/types.ts](src/Basic%20training/components/UseEffect/Todo/types.ts)
- Tipos para props y estados en múltiples componentes.

Aprendizajes:
- Interfaces para datos externos.
- Tipado de props con `type` o `interface`.
- Tipos para funciones como callbacks.

---

# 10) Estilos

- [src/App.css](src/App.css) importa Tailwind.
- [public/index.html](public/index.html) incluye Tailwind vía CDN.

---

# Recomendación de estudio

1. Empieza por **useState** y **props** en [src/Basic training/components/UseState](src/Basic%20training/components/UseState).
2. Continúa con **useEffect** y consumo de APIs.
3. Practica **router** con [src/Basic training/router](src/Basic%20training/router).
4. Haz el mini proyecto en [src/Basic task](src/Basic%20task).
5. Termina con hooks avanzados en [src/Advanced hooks](src/Advanced%20hooks).
6. Finalmente revisa **Context API** en [src/Context](src/Context).

---

# Nota final

Este repositorio es perfecto para refrescar React desde cero hasta hooks avanzados. Cada carpeta es un mini-laboratorio. Si quieres, puedo ayudarte a convertir esto en una guía paso a paso o en una versión de Next.js.