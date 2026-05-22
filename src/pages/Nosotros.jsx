import SiteHeader from '../components/SiteHeader';
import Seo from '../components/Seo';
import WhatsAppButton from '../components/WhatsAppButton';

export default function Nosotros() {
  const pilares = [
    {
      titulo: 'Orientación antes de vender',
      texto: 'Primero ayudamos al alumno a elegir una ruta SAP coherente con su experiencia, no simplemente a comprar un curso.',
    },
    {
      titulo: 'Formación práctica',
      texto: 'El enfoque está en entender procesos reales de empresa: compras, ventas, finanzas, talento humano, desarrollo e infraestructura.',
    },
    {
      titulo: 'Ruta profesional',
      texto: 'Cada módulo debe conectar con una salida laboral concreta: consultor, analista, key user, soporte funcional o perfil técnico SAP.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Seo
        title="Nosotros | Mi Proyecto SAP Colombia"
        description="Conoce Mi Proyecto SAP Colombia: formación SAP online, orientación profesional y rutas SAP para perfiles de Colombia y Latinoamérica."
      />
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
          Mi Proyecto SAP Colombia
        </span>

        <h1 className="mt-8 text-5xl font-black md:text-7xl">
          Formación SAP con orientación profesional
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
          Ayudamos a profesionales en Colombia y Latinoamérica a entender el
          ecosistema SAP, elegir el módulo adecuado y construir una ruta de
          aprendizaje orientada al mercado laboral.
        </p>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-5xl font-black">Nuestra misión</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Nuestro objetivo es convertir la formación SAP en una ruta clara,
              entendible y aplicable. Muchas personas quieren entrar al mundo SAP,
              pero no saben si empezar por FI, MM, SD, SuccessFactors, ABAP, Basis
              o S/4HANA. Ahí es donde aportamos valor.
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              No buscamos llenar al alumno de teoría sin dirección. Buscamos que
              entienda qué módulo estudiar, qué rol puede ocupar y cómo puede
              presentarse mejor ante el mercado laboral.
            </p>
          </div>

          <div className="rounded-3xl bg-slate-800 p-10">
            <h3 className="mb-6 text-3xl font-black text-cyan-400">
              Trabajamos para perfiles como:
            </h3>
            <ul className="space-y-4 text-slate-300">
              <li>✓ Contadores y financieros</li>
              <li>✓ Administradores de empresas</li>
              <li>✓ Profesionales de logística y compras</li>
              <li>✓ Recursos humanos y talento</li>
              <li>✓ Programadores y perfiles IT</li>
              <li>✓ Personas que quieren cambiar de carrera</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-16 text-center text-5xl font-black">
            Nuestros pilares
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {pilares.map((pilar) => (
              <div key={pilar.titulo} className="rounded-3xl bg-slate-800 p-8">
                <h3 className="mb-4 text-2xl font-bold text-cyan-400">
                  {pilar.titulo}
                </h3>
                <p className="text-slate-300">{pilar.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-5xl font-black">
            ¿Quieres saber qué ruta SAP te conviene?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-slate-300">
            Solicita asesoría y revisamos tu perfil profesional.
          </p>
          <a
            href="/#formulario"
            className="mt-10 inline-block rounded-2xl bg-cyan-500 px-10 py-5 font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            Solicitar asesoría
          </a>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
}
