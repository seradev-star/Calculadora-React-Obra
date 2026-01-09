import React, { useState } from 'react';
import { ArrowLeft, Calculator, Hash } from 'lucide-react';
import { Link } from 'react-router-dom';

// Importamos el mismo fondo para mantener la elegancia
import imgFondo from '../assets/imagenes/fondo.png'; 

export default function Tarrajeo() {
  const [largo, setLargo] = useState('');
  const [alto, setAlto] = useState('');
  const [espesor, setEspesor] = useState(1.5); // Espesor estándar de 1.5 cm

  // LÓGICA TÉCNICA:
  // Área = Largo * Alto
  const area = (largo * alto) || 0;
  
  // Para 1m2 de tarrajeo (espesor 1.5cm, mezcla 1:5):
  // Cemento: ~0.15 bolsas por m2
  // Arena: ~0.02 m3 por m2
  const bolsasCemento = Math.ceil(area * 0.15);
  const arenaFina = (area * 0.02).toFixed(2);

  return (
    <div className="min-h-screen bg-[#0b121e] relative font-sans text-white pb-20">
      
      {/* FONDO */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img src={imgFondo} className="w-full h-full object-cover" alt="fondo" />
      </div>

      <div className="relative z-10">
        <header className="h-24 flex items-center justify-center border-b-4 border-orange-600 bg-[#162031]/80 backdrop-blur-sm">
          <Link to="/" className="absolute left-4 p-2 text-orange-500"><ArrowLeft size={24} /></Link>
          <div className="text-center">
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none">CALCULAR</h1>
            <h2 className="text-2xl font-black italic tracking-tighter text-orange-500 leading-none uppercase">TARRAJEO</h2>
          </div>
        </header>

        <main className="p-4 space-y-6 max-w-md mx-auto">
          
          {/* ENTRADA DE DATOS */}
          <section className="bg-[#1c283d] rounded-2xl border-2 border-slate-700 p-4 space-y-4">
            <h3 className="font-bold text-orange-500 uppercase italic text-xs flex items-center gap-2">
              <Hash size={14} /> Dimensiones del Muro
            </h3>
            
            <div className="space-y-3">
              <InputBox label="Largo del Muro" unit="m" value={largo} onChange={setLargo} />
              <InputBox label="Alto del Muro" unit="m" value={alto} onChange={setAlto} />
              <InputBox label="Espesor del Tarrajeo" unit="cm" value={espesor} onChange={setEspesor} />
            </div>

            <button className="w-full bg-orange-600 py-3 rounded-xl font-black italic uppercase shadow-lg border-b-4 border-orange-900 active:translate-y-1 transition-all">
              Calcular Materiales
            </button>
          </section>

          {/* RESULTADOS PROFESIONALES */}
          <section className="bg-linear-to-br from-slate-800 to-slate-900 rounded-3xl p-6 border border-slate-700 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Área Total:</span>
              <span className="text-orange-500 font-black text-xl italic">{area.toFixed(2)} m²</span>
            </div>

            <div className="space-y-4">
              <ResultCard label="Cemento (Bolsas)" value={bolsasCemento} sub="Bolsas de 42.5kg" />
              <ResultCard label="Arena Fina" value={arenaFina} sub="Metros cúbicos (m³)" />
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

// Sub-componentes para que tu código sea limpio y profesional
function InputBox({ label, unit, value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[9px] font-bold text-slate-400 uppercase ml-2">{label}</label>
      <div className="relative">
        <input 
          type="number" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-[#0b121e] border-2 border-slate-800 rounded-xl p-3 text-white font-bold outline-none focus:border-orange-500 transition-all"
          placeholder="0.00"
        />
        <span className="absolute right-4 top-3 text-[10px] font-bold text-slate-600 uppercase">{unit}</span>
      </div>
    </div>
  );
}

function ResultCard({ label, value, sub }) {
  return (
    <div className="bg-[#162031] p-4 rounded-2xl border border-slate-700 flex justify-between items-center">
      <div>
        <p className="text-[10px] font-bold text-slate-500 uppercase">{label}</p>
        <p className="text-[9px] italic text-slate-600 leading-none">{sub}</p>
      </div>
      <span className="text-3xl font-black text-white italic">{value}</span>
    </div>
  );
}