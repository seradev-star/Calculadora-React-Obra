import { useState } from 'react'
import { ArrowLeft } from 'lucide-react' // Icono para volver atrás

export default function BrickCalculator({ onBack }) {
  const [largo, setLargo] = useState(0)
  const [alto, setAlto] = useState(0)

  const areaTotal = Number(largo) * Number(alto)
  const totalLadrillos = Math.ceil(areaTotal * 37.35 * 1.05)

  return (
    <div className="p-6 space-y-6 animate-in fade-in duration-500">
      {/* Botón para regresar al Tablero */}
      <button 
        onClick={onBack}
        className="flex items-center text-green-700 font-bold gap-2 active:scale-95"
      >
        <ArrowLeft size={20} /> Volver al Menú
      </button>

      <div className="bg-white p-6 rounded-3xl shadow-xl border-2 border-green-500">
        <h2 className="text-xl font-black text-slate-800 mb-6 uppercase">Cuantificación de Ladrillos</h2>
        
        <div className="space-y-4">
          <input 
            type="number" 
            placeholder="Largo del muro (m)" 
            className="w-full p-4 bg-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e) => setLargo(e.target.value)} 
          />
          <input 
            type="number" 
            placeholder="Alto del muro (m)" 
            className="w-full p-4 bg-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-green-500"
            onChange={(e) => setAlto(e.target.value)}
          />
        </div>

        <div className="mt-8 p-6 bg-[#2e7d32] text-white rounded-2xl text-center shadow-inner">
          <p className="text-xs uppercase font-bold opacity-80">Total de Ladrillos King Kong</p>
          <p className="text-5xl font-black my-2">{totalLadrillos}</p>
          <p className="text-[10px] italic">* Área: {areaTotal.toFixed(2)} m² (Inc. 5% desp.)</p>
        </div>
      </div>
    </div>
  )
}