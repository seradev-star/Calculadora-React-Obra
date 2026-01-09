import { Link } from 'react-router-dom';
import { Home as HomeIcon, Calculator, BookOpen, Settings } from 'lucide-react';
import imgConcreto from '../assets/imagenes/card-concreto.png';
import imgTarrajeo from '../assets/imagenes/card-tarrajeo.png';
import imgLadrillo from '../assets/imagenes/card-ladrillo.png';
import imgMezcla from '../assets/imagenes/card-mezcla.png';

export default function Home() {
  return (
    /* CONTENEDOR PRINCIPAL */
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center font-sans pb-24">
      
      {/* HEADER ESTILO VIGA (Como tu diseño original) */}
      <div className="w-full max-w-md bg-[#1e293b] border-b-4 border-orange-500 shadow-2xl p-6 text-center mt-6 rounded-t-3xl">
        <h1 className="text-white text-3xl font-black italic uppercase leading-none tracking-tighter">
          CÁLCULOS DE <br />
          <span className="text-orange-500">CONSTRUCCIÓN</span>
        </h1>
      </div>

      {/* CUADRÍCULA PROFESIONAL (Grid de 2 columnas) */}
      <div className="grid grid-cols-2 gap-4 p-4 max-w-md w-full">
        
        {/* BOTÓN 1: CONCRETO */}
        <CardButton 
          to="/concreto" 
          image={imgConcreto} 
          title="Calcular Concreto" 
        />

        {/* BOTÓN 2: TARRAJEO */}
        <CardButton 
          to="/tarrajeo" 
          image={imgTarrajeo} 
          title="Calcular Tarrajeo" 
        />

        {/* BOTÓN 3: LADRILLO */}
        <CardButton 
          to="/ladrillo" 
          image={imgLadrillo} 
          title="Calcular Ladrillo" 
        />

        {/* BOTÓN 4: MEZCLA */}
        <CardButton 
          to="/mezcla" 
          image={imgMezcla} 
          title="Calcular Mezcla" 
        />

      </div>

      {/* BARRA DE NAVEGACIÓN INFERIOR */}
      <footer className="fixed bottom-0 w-full max-w-md bg-[#0f172a]/95 backdrop-blur-lg border-t border-slate-800 px-2 py-3 flex justify-around items-center z-50">
        <NavItem icon={<HomeIcon size={20} />} label="Inicio" active />
        <NavItem icon={<Calculator size={20} />} label="Cálculos" />
        <NavItem icon={<BookOpen size={20} />} label="Guías" />
        <NavItem icon={<Settings size={20} />} label="Herramientas" />
      </footer>
    </div>
  );
}

/* COMPONENTE PARA LOS BOTONES DEL MENÚ */
function NavItem({ icon, label, active = false }) {
  return (
    <button className={`flex flex-col items-center justify-center w-20 py-1 rounded-xl transition-all ${active ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'text-slate-400 hover:text-slate-200'}`}>
      {icon}
      <span className="text-[9px] font-bold mt-1 uppercase tracking-tighter">{label}</span>
    </button>
  );
}

/* 2. COMPONENTE REUTILIZABLE (Aquí está el movimiento y el centrado) */
function CardButton({ to, image, title }) {
  return (
    <Link to={to} className="group active:scale-95 transition-all duration-200">
      <div className="bg-[#1e293b] border-2 border-slate-700 rounded-3xl overflow-hidden shadow-lg group-hover:border-orange-500 transition-all duration-300">
        
        {/* CONTENEDOR DE IMAGEN CON ZOOM */}
        <div className="h-36 relative overflow-hidden flex items-center justify-center bg-slate-800">
           <img 
             src={image} 
             alt={title}
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
           />
           {/* Capa de brillo al pasar el mouse */}
           <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent group-hover:from-orange-500/20 transition-all" />
        </div>

        {/* TÍTULO CENTRADO */}
        <div className="p-3 bg-[#1e293b] text-center border-t border-slate-700">
          <span className="text-white font-bold uppercase text-[10px] tracking-wider leading-none">
            {title}
          </span>
        </div>
      </div>
    </Link>
  );
}