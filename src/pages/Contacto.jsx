import { useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import Seo from '../components/Seo';
import WhatsAppButton from '../components/WhatsAppButton';
import { courses } from '../data/courses';

export default function Contacto() {
  const [nombre, setNombre] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [modulo, setModulo] = useState('');
  const [mensaje, setMensaje] = useState('');

  const enviarWhatsApp = () => {
    if (!nombre || !whatsapp || !email) {
      alert('Completa nombre, WhatsApp y correo');
      return;
    }

    const texto = `Hola, quiero información sobre los cursos SAP.\n\nNombre: ${nombre}\nWhatsApp: ${whatsapp}\nCorreo: ${email}\nMódulo de interés: ${modulo}\n\nMensaje:\n${mensaje}`;

    window.open(
      `https://wa.me/34631604879?text=${encodeURIComponent(texto)}`,
      '_blank'
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Seo
        title="Contacto | Cursos SAP Colombia"
        description="Contacta con Mi Proyecto SAP Colombia y solicita asesoría gratuita para elegir tu curso SAP."
      />
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
          Contacto
        </span>

        <h1 className="mt-8 text-5xl font-black md:text-7xl">
          Hablemos de tu ruta SAP
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
          Escríbenos y revisamos qué módulo SAP encaja mejor con tu perfil,
          experiencia y objetivo profesional.
        </p>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-3xl bg-slate-800 p-8">
              <h2 className="text-3xl font-black text-cyan-400">WhatsApp</h2>
              <p className="mt-4 text-slate-300">
                Canal recomendado para resolver dudas rápidas y solicitar orientación.
              </p>
              <a
                href="https://wa.me/34631604879?text=Hola%2C%20quiero%20asesor%C3%ADa%20sobre%20cursos%20SAP"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-2xl bg-green-500 px-8 py-4 font-bold text-white transition hover:bg-green-600"
              >
                Escribir por WhatsApp
              </a>
            </div>

            <div className="rounded-3xl bg-slate-800 p-8">
              <h2 className="text-3xl font-black text-cyan-400">Asesoría</h2>
              <p className="mt-4 text-slate-300">
                Te orientamos sobre FI, CO, MM, SD, HCM, SuccessFactors, ABAP,
                Basis y S/4HANA según tu perfil profesional.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-800 p-8">
            <h2 className="mb-6 text-3xl font-black">
              Solicita información
            </h2>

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
                placeholder="Cuéntanos tu objetivo profesional"
                rows="5"
                className="rounded-xl bg-slate-900 p-4 outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <button
                onClick={enviarWhatsApp}
                className="rounded-2xl bg-cyan-500 px-8 py-4 font-bold text-slate-950 transition hover:bg-cyan-400"
              >
                Enviar consulta
              </button>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
}
