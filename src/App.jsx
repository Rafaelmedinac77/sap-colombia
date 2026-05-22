import { useState } from 'react';
import cocacola from './assets/logos/cocacola.svg';
import nestle from './assets/logos/nestle.svg';
import bmw from './assets/logos/bmw.svg';
import siemens from './assets/logos/siemens.svg';
import dhl from './assets/logos/dhl.svg';
import adidas from './assets/logos/adidas.svg';
import bosch from './assets/logos/bosch.svg';
import airbus from './assets/logos/airbus.svg';
import SiteHeader from './components/SiteHeader';
import CourseCards from './components/CourseCards';
import { courses } from './data/courses';
import Seo from './components/Seo';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [nombre, setNombre] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [profesion, setProfesion] = useState('');
  const [modulo, setModulo] = useState('');
  const [mensaje, setMensaje] = useState('');

  const empresas = [
    { nombre: 'Coca-Cola', logo: cocacola, className: 'h-10' },
    { nombre: 'Nestlé', logo: nestle, className: 'h-20 max-w-[180px]' },
    { nombre: 'BMW', logo: bmw, className: 'h-12' },
    { nombre: 'Siemens', logo: siemens, className: 'h-8' },
    { nombre: 'DHL', logo: dhl, className: 'h-10' },
    { nombre: 'Adidas', logo: adidas, className: 'h-16' },
    { nombre: 'Bosch', logo: bosch, className: 'h-10' },
    { nombre: 'Airbus', logo: airbus, className: 'h-14 brightness-200' },
  ];

  const testimonios = [
    {
      nombre: 'Laura Gómez',
      perfil: 'Administradora de Empresas',
      texto: 'Elegí SAP FI porque venía del área contable. La asesoría me ayudó a entender qué módulo tenía más sentido para mi perfil.',
    },
    {
      nombre: 'Carlos Ramírez',
      perfil: 'Profesional de Logística',
      texto: 'No sabía si estudiar MM o SD. Con la orientación pude definir una ruta más clara para entrar al mundo SAP.',
    },
    {
      nombre: 'Andrea Torres',
      perfil: 'Recursos Humanos',
      texto: 'SuccessFactors fue la opción más alineada con mi experiencia en talento humano. Me gustó que la ruta fuera práctica y enfocada al empleo.',
    },
  ];

  const razonesSap = [
    {
      titulo: 'Alta demanda empresarial',
      texto: 'SAP es usado por compañías de múltiples sectores: consumo masivo, logística, manufactura, banca, retail, tecnología y servicios.',
    },
    {
      titulo: 'Perfil profesional mejor valorado',
      texto: 'Aprender SAP permite especializarse en procesos empresariales reales y diferenciarse frente a perfiles administrativos tradicionales.',
    },
    {
      titulo: 'Oportunidad internacional',
      texto: 'Los conocimientos SAP son aplicables en Colombia, Latinoamérica, Europa y empresas multinacionales.',
    },
    {
      titulo: 'Rutas según tu profesión',
      texto: 'Puedes elegir FI, CO, MM, SD, HCM, SuccessFactors, ABAP, Basis o S/4HANA según tu experiencia previa.',
    },
  ];

  const enviarWhatsApp = () => {
    if (!nombre || !whatsapp || !email) {
      alert('Completa nombre, WhatsApp y correo');
      return;
    }

    const texto = `Hola, deseo información sobre los cursos SAP.\n\nNombre: ${nombre}\nWhatsApp: ${whatsapp}\nCorreo: ${email}\nProfesión: ${profesion}\nMódulo: ${modulo}\n\nMensaje:\n${mensaje}`;

    window.open(
      `https://wa.me/34631604879?text=${encodeURIComponent(texto)}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Seo
        title="Cursos SAP Colombia | Formación SAP Online"
        description="Cursos SAP FI, CO, MM, SD, HCM, SuccessFactors, ABAP, Basis y S/4HANA con asesoría para elegir tu ruta SAP."
      />
      <SiteHeader />

      {/* HERO */}
      <section id="inicio" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-20 lg:grid-cols-[1.3fr_.7fr]">
          <div>
            <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
              Formación SAP Online en Colombia
            </span>

            <h1 className="mt-8 text-5xl font-black leading-snug md:text-6xl">
              Conviértete en Consultor SAP y acelera tu carrera profesional
            </h1>

            <p className="mt-6 text-xl text-slate-300">
              Cursos SAP FI, CO, MM, SD, HCM, SuccessFactors, ABAP, Basis y
              S/4HANA con orientación personalizada para entrar al mercado SAP.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#formulario"
                className="rounded-2xl bg-cyan-500 px-8 py-4 font-bold text-slate-950 transition hover:bg-cyan-400"
              >
                Solicitar información
              </a>

              <a
                href="#cursos"
                className="rounded-2xl border border-slate-700 px-8 py-4 font-bold transition hover:border-cyan-400 hover:text-cyan-400"
              >
                Ver cursos
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-10">
              <div>
                <div className="text-3xl font-black text-cyan-400">Online</div>
                <p className="text-slate-400">Desde Colombia</p>
              </div>

              <div>
                <div className="text-3xl font-black text-cyan-400">9</div>
                <p className="text-slate-400">Rutas SAP</p>
              </div>

              <div>
                <div className="text-3xl font-black text-cyan-400">SAP</div>
                <p className="text-slate-400">Perfil internacional</p>
              </div>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
              alt="Cursos SAP"
              className="w-full rounded-3xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* CURSOS */}
      <section id="cursos" className="bg-slate-900 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-5xl font-black">
            Cursos SAP disponibles
          </h2>

          <p className="mx-auto mb-16 max-w-3xl text-center text-slate-400">
            Elige una ruta SAP según tu perfil profesional y revisa el detalle
            de cada módulo.
          </p>

          <CourseCards />
        </div>
      </section>

      {/* POR QUÉ ESTUDIAR SAP */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
              Mercado laboral SAP
            </span>

            <h2 className="mt-6 text-5xl font-black">
              ¿Por qué estudiar SAP?
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
              SAP es uno de los sistemas empresariales más utilizados del mundo.
              Formarte en SAP te permite entender procesos reales de empresa y
              especializarte en áreas con alta demanda.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {razonesSap.map((razon) => (
              <div
                key={razon.titulo}
                className="rounded-3xl bg-slate-800 p-8 transition hover:-translate-y-1 hover:bg-slate-700"
              >
                <div className="mb-5 text-4xl">✓</div>

                <h3 className="mb-4 text-2xl font-bold text-cyan-400">
                  {razon.titulo}
                </h3>

                <p className="text-slate-300">{razon.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUÉ MÓDULO */}
      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-5xl font-black">
            ¿Qué módulo SAP es para ti?
          </h2>

          <p className="mb-16 text-center text-slate-400">
            Elige la ruta que mejor se adapta a tu experiencia profesional.
          </p>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 p-8">
              <h3 className="text-2xl font-bold text-cyan-400">Finanzas</h3>
              <p className="mt-4 text-slate-300">
                Contadores, administradores y financieros.
              </p>
              <p className="mt-6 font-bold">Ruta recomendada:</p>
              <p className="text-cyan-400">SAP FI + SAP CO</p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 p-8">
              <h3 className="text-2xl font-bold text-cyan-400">Logística</h3>
              <p className="mt-4 text-slate-300">
                Compras, inventarios y operaciones.
              </p>
              <p className="mt-6 font-bold">Ruta recomendada:</p>
              <p className="text-cyan-400">SAP MM + SAP SD</p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 p-8">
              <h3 className="text-2xl font-bold text-cyan-400">
                Recursos Humanos
              </h3>
              <p className="mt-4 text-slate-300">
                Gestión humana, nómina y talento.
              </p>
              <p className="mt-6 font-bold">Ruta recomendada:</p>
              <p className="text-cyan-400">SAP HCM + SuccessFactors</p>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 p-8">
              <h3 className="text-2xl font-bold text-cyan-400">Tecnología</h3>
              <p className="mt-4 text-slate-300">
                Programación, sistemas e infraestructura.
              </p>
              <p className="mt-6 font-bold">Ruta recomendada:</p>
              <p className="text-cyan-400">SAP ABAP + Basis</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRUEBA SOCIAL */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
              Historias de alumnos
            </span>

            <h2 className="mt-6 text-5xl font-black">
              Personas que ya están construyendo su ruta SAP
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-slate-400">
              Estos testimonios muestran el tipo de orientación que buscamos
              ofrecer: claridad, ruta profesional y enfoque práctico.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonios.map((testimonio) => (
              <div
                key={testimonio.nombre}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-8"
              >
                <div className="mb-6 text-5xl text-cyan-400">“</div>

                <p className="text-slate-300">{testimonio.texto}</p>

                <div className="mt-8 border-t border-slate-800 pt-6">
                  <h3 className="font-bold text-white">{testimonio.nombre}</h3>
                  <p className="text-sm text-cyan-400">{testimonio.perfil}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-slate-500">
            Nota: puedes reemplazar estos testimonios por opiniones reales de
            alumnos cuando las tengas disponibles.
          </p>
        </div>
      </section>

      {/* EMPRESAS */}
      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="mb-4 text-5xl font-black">
            Empresas que trabajan con SAP
          </h2>

          <p className="mx-auto mb-12 max-w-3xl text-slate-400">
            SAP está presente en grandes compañías globales. Esta referencia
            ayuda a que el alumno entienda el tamaño del mercado.
          </p>

          <div className="grid items-center gap-8 rounded-3xl bg-white/95 p-10 sm:grid-cols-2 md:grid-cols-4">
            {empresas.map((empresa) => (
              <div
                key={empresa.nombre}
                className="flex items-center justify-center"
              >
                <img
                  src={empresa.logo}
                  alt={empresa.nombre}
                  className={`${empresa.className} object-contain`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* LEAD MAGNET */}
      <section className="bg-slate-950 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
              Guía gratuita
            </span>

            <h2 className="mt-6 text-5xl font-black">
              Descarga la guía para elegir tu módulo SAP
            </h2>

            <p className="mt-6 text-xl text-slate-300">
              Una guía práctica para entender las rutas SAP, relacionarlas con
              tu perfil profesional y preparar una primera oportunidad laboral.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/guia-primer-empleo-sap-colombia.pdf"
                download
                className="rounded-2xl bg-cyan-500 px-8 py-4 font-bold text-slate-950 transition hover:bg-cyan-400"
              >
                Descargar guía PDF
              </a>

              <a
                href="/guia-sap-gratis"
                className="rounded-2xl border border-slate-700 px-8 py-4 font-bold transition hover:border-cyan-400 hover:text-cyan-400"
              >
                Ver detalles
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-cyan-500/30 bg-slate-800 p-10">
            <h3 className="mb-6 text-3xl font-black">
              Esta guía te ayuda a responder:
            </h3>

            <ul className="space-y-5 text-slate-300">
              <li>✓ ¿Qué módulo SAP debería estudiar?</li>
              <li>✓ ¿Qué ruta tiene más sentido según mi profesión?</li>
              <li>✓ ¿Qué perfiles laborales existen en SAP?</li>
              <li>✓ ¿Cómo empezar si no tengo experiencia SAP?</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FORMULARIO */}
      <section id="formulario" className="bg-slate-950 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
              Asesoría gratuita
            </span>

            <h2 className="mt-6 text-5xl font-black">
              Solicita orientación para elegir tu módulo SAP
            </h2>

            <p className="mt-6 text-xl text-slate-300">
              Cuéntanos tu perfil y te orientamos sobre el módulo SAP más
              conveniente para ti.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-800 p-8">
            <div className="grid gap-4">
              <input
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Nombre"
                className="rounded-xl bg-slate-900 p-4 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="WhatsApp"
                className="rounded-xl bg-slate-900 p-4 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Correo"
                className="rounded-xl bg-slate-900 p-4 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                value={profesion}
                onChange={(e) => setProfesion(e.target.value)}
                placeholder="Profesión actual"
                className="rounded-xl bg-slate-900 p-4 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <select
                value={modulo}
                onChange={(e) => setModulo(e.target.value)}
                className="rounded-xl bg-slate-900 p-4 outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="">Módulo de interés</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.title}>
                    {course.title}
                  </option>
                ))}
              </select>

              <textarea
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                placeholder="Mensaje"
                rows="4"
                className="rounded-xl bg-slate-900 p-4 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <button
                onClick={enviarWhatsApp}
                className="rounded-2xl bg-cyan-500 px-8 py-4 font-bold text-slate-950 transition hover:bg-cyan-400"
              >
                Enviar por WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>
      <WhatsAppButton />
    </div>
  );
}