import { HashRouter, Routes, Route, Link } from "react-router-dom";

import Inicio from "./pages/Inicio";
import Sobre from "./pages/Sobre";
import Experiencia from "./pages/Experiencia";
import Projetos from "./pages/Projetos";
import Contato from "./pages/Contato";

function App() {
  return (
    <HashRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            Meu Portfólio
          </Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">
              Início
            </Link>
            <Link className="nav-link" to="/sobre">
              Sobre
            </Link>
            <Link className="nav-link" to="/experiencia">
              Experiência
            </Link>
            <Link className="nav-link" to="/projetos">
              Projetos
            </Link>
            <Link className="nav-link" to="/contato">
              Contato
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/experiencia" element={<Experiencia />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/contato" element={<Contato />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;