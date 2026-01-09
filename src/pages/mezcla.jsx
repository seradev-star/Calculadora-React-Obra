import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Mezcla() {
  return (
    <div className="min-h-screen bg-[#0b121e] text-white p-10">
      <Link to="/" className="text-orange-500 flex items-center gap-2">
        <ArrowLeft /> Volver al Inicio
      </Link>
      <h1 className="text-3xl font-black mt-5">CALCULADORA DE MEZCLA</h1>
      <p className="text-slate-400">Si ves esto, el archivo ya no tiene errores.</p>
    </div>
  );
}