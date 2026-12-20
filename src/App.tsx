import { useLayoutEffect, useRef } from 'react'
import build from '../palmera.html?raw'

// The portable HTML and the hosted game run the same DOM and simulation.
// Mount the original shell directly so keyboard, WebGL and fullscreen stay
// on the top document, not in a second browsing context.
const style = build.slice(build.indexOf('<style>') + 7, build.indexOf('</style>'))
const script = build.indexOf('<script>')
const stage = { __html: build.slice(build.indexOf('<body>') + 6, script) }
const program = build.slice(script + 8, build.lastIndexOf('</script>'))

function App() {
  const host = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const element = host.current
    if (!element || element.dataset.running) return
    element.dataset.running = 'true'
    const runtime = document.createElement('script')
    runtime.textContent = program
    element.appendChild(runtime)
  }, [])

  return (
    <>
      <style>{style}</style>
      <div ref={host} className="fixed inset-0 isolate overflow-hidden" dangerouslySetInnerHTML={stage} />
    </>
  )
}

export default App
