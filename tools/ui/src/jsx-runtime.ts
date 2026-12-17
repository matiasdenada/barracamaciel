// The site's React lives inside Framer's bundle under minified names, so this
// module's JSX is bound to it at runtime (shared-lib passes jsx/jsxs in). The
// SSR step binds the same JSX to a string renderer, so server HTML and client
// render come from one source and hydrate without mismatches.
export let jsx: any = () => {
  throw new Error('bm-ui: runtime not set')
}
export let jsxs: any = jsx
export const Fragment = Symbol.for('bm.fragment')
export function setRuntime(r: { jsx: any; jsxs: any }) {
  jsx = r.jsx
  jsxs = r.jsxs
}
