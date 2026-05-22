import { Link, NavLink } from 'react-router-dom';
import { courses } from '../data/courses';

export default function SiteHeader() {
  const navClass = ({ isActive }) =>
    isActive ? 'font-semibold text-cyan-400' : 'transition hover:text-cyan-400';

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
        <Link to="/" className="whitespace-nowrap text-2xl font-black">
          SAP Colombia
        </Link>

        <nav className="hidden items-center gap-4 text-sm md:flex">
          <NavLink to="/" className={navClass}>
            Inicio
          </NavLink>

          {courses.map((course) => (
            <NavLink key={course.id} to={course.path} className={navClass}>
              {course.title.replace('SAP ', '')}
            </NavLink>
          ))}

          <NavLink to="/que-modulo-sap-estudiar" className={navClass}>
            Guía
          </NavLink>

          <NavLink to="/salidas-laborales-sap" className={navClass}>
            Empleos
          </NavLink>

          <NavLink to="/nosotros" className={navClass}>
            Nosotros
          </NavLink>

          <NavLink to="/contacto" className={navClass}>
            Contacto
          </NavLink>
        </nav>

        <a
          href="/#formulario"
          className="whitespace-nowrap rounded-xl bg-cyan-500 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-400"
        >
          Asesoría
        </a>
      </div>
    </header>
  );
}
