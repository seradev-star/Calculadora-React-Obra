import React, { useState } from 'react';
import { ArrowLeft, Hash, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

// NOTA: Si tu fondo no se ve, comenta esta línea con // para probar
import imgFondo from '../assets/imagenes/fondo.png'; 

export default function Ladrillo() {
  const [largo, setLargo] = useState('');
  const [alto, setAlto] = useState('');

  // Cálculo: ~39 ladrillos King Kong por m2 (asentado de soga)
  const area = (Number(largo) * Number(alto)) || 0;
  const totalLadrillos = Math.ceil(area * 39);
  const enviarCotizacion = () => {
    const mensaje = `Hola, solicito cotización para:
- Cantidad: ${totalLadrillos} unidades de ladrillo.
- Área calculada: ${area.toFixed(2)} m².
- Tipo de asentado: Soga.
Enviado desde mi Calculadora de Obra.`;

    // CORRECCIÓN MAESTRA: Usamos ` (comilla invertida) y el formato correcto
    // Si quieres que llegue a un número, usa: https://wa.me/51TuNumero?text=...
    const url = `https://wa.me/51999888777?text=${encodeURIComponent(mensaje)}`;
    
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0b121e] relative text-white font-sans overflow-hidden">
      
      {/* FONDO (Con el nombre corregido) */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img src={imgFondo} className="w-full h-full object-cover" alt="fondo" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="h-24 flex items-center justify-center border-b-4 border-orange-600 bg-[#162031]/80 backdrop-blur-sm">
          <Link to="/" className="absolute left-4 p-2 text-orange-500"><ArrowLeft size={28} /></Link>
          <div className="text-center">
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none">CALCULAR</h1>
            <h2 className="text-2xl font-black italic tracking-tighter text-orange-500 leading-none uppercase">LADRILLO</h2>
          </div>
        </header>

        <main className="p-4 space-y-6 max-w-md mx-auto w-full">
          
          {/* INPUTS */}
          <div className="bg-[#1c283d] p-6 rounded-3xl border-2 border-slate-700 space-y-4 shadow-xl">
            <h3 className="font-bold text-orange-500 uppercase text-[10px] flex items-center gap-2 italic">
              <Hash size={14}/> Área del Muro
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase ml-2">Largo del Muro (m)</label>
                <input 
                  type="number" 
                  value={largo} 
                  onChange={(e) => setLargo(e.target.value)} 
                  placeholder="0.00" 
                  className="bg-[#0b121e] border-2 border-slate-700 rounded-xl p-3 text-white font-bold outline-none focus:border-orange-500" 
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase ml-2">Alto del Muro (m)</label>
                <input 
                  type="number" 
                  value={alto} 
                  onChange={(e) => setAlto(e.target.value)} 
                  placeholder="0.00" 
                  className="bg-[#0b121e] border-2 border-slate-700 rounded-xl p-3 text-white font-bold outline-none focus:border-orange-500" 
                />
              </div>
            </div>
          </div>

          {/* RESULTADO GIGANTE */}
          <div className="bg-orange-600 p-8 rounded-[40px] text-center shadow-2xl relative overflow-hidden">
             <Layers className="absolute -right-4 -top-4 text-black/10" size={120} />
             <p className="text-slate-900 font-black text-xs uppercase mb-1 relative z-10">Total de Ladrillos:</p>
             <h2 className="text-7xl font-black text-slate-900 tracking-tighter italic relative z-10">{totalLadrillos}</h2>
             <p className="text-slate-900 font-bold text-[10px] mt-2 italic relative z-10">Estimado para {area.toFixed(2)} m² (Tipo Soga)</p>
          </div>

          {/* BOTÓN PARA ENVIAR COTIZACIÓN */}
          {totalLadrillos > 0 && (
            <button 
              onClick={enviarCotizacion}
              className="w-full bg-green-600 hover:bg-green-700 py-4 rounded-xl font-black italic uppercase shadow-lg border-b-4 border-green-900 active:translate-y-1 transition-all text-white"
            >
              Solicitar Cotización por WhatsApp
            </button>
          )}

        </main>
      </div>
    </div>
  );
}