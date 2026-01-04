import Scene from './components/Scene'
import Overlay from './components/Overlay'

function App() {
  return (
    <main className="relative w-full h-screen bg-[#050505]">
      <Overlay />
      <Scene />
    </main>
  )
}

export default App
