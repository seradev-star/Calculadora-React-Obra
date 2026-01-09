import React, { useState } from 'react';
import { ArrowLeft, Calculator, RotateCcw, Trash2, Info, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Importamos el fondo que ya renombramos
import imgFondo from '../assets/imagenes/fondo.png';
import imgMezcladora from '../assets/imagenes/card-concreto.png'; // La imagen de la mezcladora que ya tienes

export default function Concreto() {
  const [largo, setLargo] = useState(10);
  const [ancho, setAncho] = useState(7);
  const [espesor, setEspesor] = useState(15); // En centímetros

  // Lógica de cálculo técnica (f'c = 210 kg/cm²)
  const volM3 = (largo * ancho * (espesor / 100)) || 0;
  const sacos = Math.ceil(volM3 * 9.73);
  const arena = (volM3 * 0.52).toFixed(2);
  const grava = (volM3 * 0.53).toFixed(2);
  const agua = Math.round(volM3 * 186);

  return (
    <div className="min-h-screen bg-[#0b121e] relative font-sans text-white pb-20 overflow-x-hidden">
      
      {/* FONDO CON OVERLAY */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img src={imgFondo} className="w-full h-full object-cover" alt="fondo" />
        <div className="absolute inset-0 bg-linear-to-b from-[#0b121e]/50 to-[#0b121e]" />
      </div>

      <div className="relative z-10">
        {/* HEADER TIPO BANNER */}
        <header className="relative h-28 flex items-center justify-center border-b-4 border-orange-600 shadow-2xl bg-[#162031]/80 backdrop-blur-sm">
          <Link to="/" className="absolute left-4 p-2 text-orange-500 hover:scale-110 transition-transform">
            <ArrowLeft size={28} />
          </Link>
          <div className="text-center">
            <h1 className="text-3xl font-black italic tracking-tighter leading-none">CALCULAR</h1>
            <h2 className="text-3xl font-black italic tracking-tighter text-orange-500 leading-none">CONCRETO</h2>
          </div>
        </header>

        <main className="p-4 space-y-5 max-w-md mx-auto">
          
          {/* SECCIÓN 1: DATOS DEL VACIADO */}
          <section className="bg-[#1c283d] rounded-2xl border-2 border-slate-700 shadow-inner overflow-hidden">
            <div className="bg-orange-600/20 p-3 border-b border-slate-700 flex items-center gap-2">
              <img src={imgMezcladora} className="w-12 h-12 object-contain" alt="icono" />
              <h3 className="font-bold text-orange-500 uppercase italic">Datos del Vaciado</h3>
            </div>
            
            <div className="p-4 space-y-4">
              <InputRow label="Largo" unit="m" value={largo} onChange={setLargo} />
              <InputRow label="Ancho" unit="m" value={ancho} onChange={setAncho} />
              <InputRow label="Espesor" unit="cm" value={espesor} onChange={setEspesor} />
              
              <button className="w-full bg-linear-to-b from-orange-400 to-orange-700 py-3 rounded-xl font-black italic uppercase shadow-lg border-b-4 border-orange-900 active:translate-y-1 transition-all flex items-center justify-center gap-2">
                <Calculator size={20} /> Calcular
              </button>
            </div>
          </section>

          {/* SECCIÓN 2: DOSIFICACIÓN (RESULTADOS) */}
          <section className="bg-[#1c283d] rounded-2xl border-2 border-slate-700 shadow-2xl">
            <div className="p-3 border-b border-slate-700">
              <h3 className="font-bold text-orange-500 uppercase italic">Dosificación</h3>
              <p className="text-[9px] text-slate-400 uppercase">Concreto: 1:2:3 (1 Vol. cemento, 2 Vol. arena, 3 Vol. grava)</p>
            </div>

            <div className="p-4 space-y-3">
              <ResultRow label="Cantidad de Cemento" val={sacos} unit="sacos (50 kg)" />
              <ResultRow label="Arena Gruesa" val={arena} unit="m³" />
              <ResultRow label="Grava" val={grava} unit="m³" />
              <ResultRow label="Agua" val={agua} unit="litros" isBlue />
              
              <button className="w-full bg-[#cc5500] py-2 rounded-lg font-bold text-xs uppercase mt-4">Nuevo Cálculo</button>
            </div>
          </section>

          {/* SECCIÓN 3: HISTORIAL (Simulado como la imagen) */}
          <section className="bg-[#162031] rounded-xl p-4 border border-slate-800">
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Historial</h4>
            <div className="flex justify-between items-center bg-[#0b121e] p-3 rounded-lg border-l-4 border-orange-500">
              <div className="text-[10px] space-y-1">
                <p className="text-slate-500">24/04/2024 • {largo}m x {ancho}m x {espesor}cm</p>
                <p className="font-bold text-orange-500">
                  <Calculator size={10} className="inline mr-1" /> {sacos} Sacos de Cemento • {arena} m³ Arena
                </p>
              </div>
              <div className="flex gap-2 text-slate-500">
                <Trash2 size={16} />
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

// Componentes auxiliares para mantener el orden
function InputRow({ label, unit, value, onChange }) {
  return (
    <div className="flex items-center justify-between bg-[#0b121e] p-2 rounded-xl border border-slate-800">
      <span className="text-xs font-bold uppercase text-slate-300 ml-2">{label} <span className="text-[9px] lowercase">({unit === 'cm' ? 'centímetros' : 'metros'})</span></span>
      <div className="flex items-center gap-2">
        <input 
          type="number" 
          value={value} 
          onChange={(e) => onChange(e.target.value)}
          className="w-16 bg-[#1c283d] text-center font-black text-white border-2 border-slate-700 rounded-lg p-1 outline-none focus:border-orange-500"
        />
        <span className="bg-[#1c283d] px-2 py-1 rounded text-[10px] font-bold text-slate-500 w-8 text-center">{unit}</span>
      </div>
    </div>
  );
}

function ResultRow({ label, val, unit, isBlue = false }) {
  return (
    <div className="flex justify-between items-end border-b border-slate-700/50 pb-2">
      <span className="text-xs font-bold text-slate-300">{label}</span>
      <div className="text-right">
        <span className={`text-xl font-black ${isBlue ? 'text-blue-400' : 'text-orange-500'}`}>{val}</span>
        <span className="text-[9px] font-bold text-slate-400 ml-1 uppercase">{unit}</span>
      </div>
    </div>
  );
}