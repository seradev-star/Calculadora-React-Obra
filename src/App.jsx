import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Concreto from './pages/concreto';
import Tarrajeo from './pages/tarrajeo';
import Ladrillo from './pages/ladrillo';
import Mezcla from './pages/mezcla';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/concreto" element={<Concreto />} />
      <Route path="/tarrajeo" element={<Tarrajeo />} />
      <Route path="/ladrillo" element={<Ladrillo />} />
      <Route path="/mezcla" element={<Mezcla />} />
    </Routes>
  );
}