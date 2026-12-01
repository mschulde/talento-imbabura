import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Encabezado from './components/Encabezado';
import PiePagina from './components/PiePagina';
import Inicio from './pages/Inicio';
import Ofertas from './pages/Ofertas';
import DetalleOferta from './pages/DetalleOferta';
import PostularOferta from './pages/PostularOferta';
import NuevaOferta from './pages/NuevaOferta';
import NoEncontrada from './pages/NoEncontrada';

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Encabezado />

        <main className="container my-5 flex-grow-1">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/ofertas" element={<Ofertas />} />
            <Route path="/oferta/:id" element={<DetalleOferta />} />
            <Route path="/postular/:id" element={<PostularOferta />} />
            <Route path="/nueva" element={<NuevaOferta />} />
            <Route path="*" element={<NoEncontrada />} />
          </Routes>
        </main>

        <PiePagina />
      </div>
    </BrowserRouter>
  );
}

export default App;