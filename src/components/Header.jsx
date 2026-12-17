import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [submenuAbierto, setSubmenuAbierto] = useState(false);

  const cerrarMenu = () => {
    setMenuAbierto(false);
    setSubmenuAbierto(false);
  };

  return (
    <header className="bg-buap-azul-oscuro text-white relative z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link to="/" onClick={cerrarMenu} className="flex items-center gap-3 min-w-0">
          <img src="/LU.png" alt="Logo UVIE" className="h-12 sm:h-17 w-auto shrink-0" />
          <div className="border-l border-white/30 pl-3 min-w-0">
            <div className="text-xs sm:text-sm font-semibold leading-tight">UVIE</div>
            <div className="text-[10px] sm:text-xs text-white/70 leading-tight truncate">
              Unidad de Vinculación en Inteligencia Estratégica
            </div>
            <div className="hidden sm:block text-[10px] sm:text-xs text-white/70 leading-tight">
              Facultad de Administración | BUAP
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm">
          <Link to="/productos" className="hover:text-buap-azul-claro transition">
            Productos
          </Link>
          <Link to="/noticias" className="hover:text-buap-azul-claro transition">
            Noticias
          </Link>
          <Link to="/cursos" className="hover:text-buap-azul-claro transition">
            Cursos
          </Link>

          <div className="relative group py-2">
            <Link
              to="/banco-prompters"
              className="hover:text-buap-azul-claro transition inline-flex items-center gap-1"
            >
              Banco de Prompts
            </Link>

            <ul className="hidden group-hover:block absolute left-0 top-full pt-2 w-48 z-50">
              <div className="bg-white text-gray-800 shadow-lg rounded-md py-2 border border-gray-100">
                <li>
                  <Link
                    to="/banco-prompters"
                    className="block px-4 py-2 hover:bg-gray-100 hover:text-buap-azul-claro transition"
                  >
                    Para Profesores
                  </Link>
                </li>
                <li>
                  <Link
                    to="/banco-asistentes"
                    className="block px-4 py-2 hover:bg-gray-100 hover:text-buap-azul-claro transition"
                  >
                    Para Asistentes
                  </Link>
                </li>
              </div>
            </ul>
          </div>

          <Link to="/sobre-nosotros" className="hover:text-buap-azul-claro transition">
            Sobre Nosotros
          </Link>
          <Link to="/login" className="hover:text-buap-azul-claro transition">
            Login
          </Link>
        </nav>

        <button
          onClick={() => setMenuAbierto((v) => !v)}
          className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition shrink-0"
          aria-label="Abrir menú"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuAbierto ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuAbierto && (
        <div className="lg:hidden border-t border-white/10 bg-buap-azul-oscuro px-4 py-3 space-y-1 shadow-lg">
          <Link
            to="/productos"
            onClick={cerrarMenu}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Productos
          </Link>
          <Link
            to="/noticias"
            onClick={cerrarMenu}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Noticias
          </Link>
          <Link
            to="/cursos"
            onClick={cerrarMenu}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Cursos
          </Link>

          <div>
            <button
              onClick={() => setSubmenuAbierto((v) => !v)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
            >
              <span>Banco de Prompts</span>
              <svg
                className={`w-4 h-4 transition-transform ${submenuAbierto ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {submenuAbierto && (
              <div className="pl-4 mt-1 space-y-1">
                <Link
                  to="/banco-prompters"
                  onClick={cerrarMenu}
                  className="block px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 transition"
                >
                  Para Profesores
                </Link>
                <Link
                  to="/banco-asistentes"
                  onClick={cerrarMenu}
                  className="block px-3 py-2 rounded-lg text-sm text-white/85 hover:bg-white/10 transition"
                >
                  Para Asistentes
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/sobre-nosotros"
            onClick={cerrarMenu}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Sobre Nosotros
          </Link>
          <Link
            to="/login"
            onClick={cerrarMenu}
            className="block px-3 py-2.5 rounded-lg text-sm font-semibold hover:bg-white/10 transition"
          >
            Login
          </Link>
        </div>
      )}
    </header>
  );
}