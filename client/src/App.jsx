import Experience from './canvas/Experience'
import { useStore } from './store/useStore'

export default function App() {
  const currentRoom = useStore((state) => state.currentRoom)
  const setRoom = useStore((state) => state.setRoom)

  return (
    <div className="relative w-full h-screen bg-[#f5f5f5] overflow-hidden">
      
      {/* 3D Canvas */}
      <Experience />

      {/* 2D HTML UI */}
      {currentRoom !== 'corridor' && (
        <button
          onClick={() => setRoom('corridor')}
          className="absolute top-8 left-8 z-50 px-6 py-2 bg-white border-2 border-black text-black font-mono font-bold rounded-full hover:bg-gray-200 transition-colors shadow-lg"
        >
          ← BACK
        </button>
      )}

      {currentRoom === 'corridor' && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 text-center pointer-events-none">
          <p className="bg-white border-2 border-black text-black px-4 py-2 rounded-full font-mono text-sm shadow-md">
            Scroll to walk. Click a door to enter.
          </p>
        </div>
      )}
    </div>
  )
}