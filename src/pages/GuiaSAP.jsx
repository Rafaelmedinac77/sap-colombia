import SiteHeader from '../components/SiteHeader';
import Seo from '../components/Seo';
import WhatsAppButton from '../components/WhatsAppButton';

export default function GuiaSAP() {
  const puntos = [
    'Qué es SAP y por qué lo piden las empresas.',
    'Cómo elegir entre FI, CO, MM, SD, HCM, SuccessFactors, ABAP, Basis y S/4HANA.',
    'Qué perfiles profesionales encajan mejor con cada módulo.',
    'Cómo construir una ruta inicial para buscar tu primera oportunidad SAP.',
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Seo
        title="Guía gratuita SAP Colombia | Primer empleo SAP"
        description="Descarga gratis la guía para elegir tu módulo SAP y preparar tu ruta hacia una primera oportunidad laboral SAP."
      />
      <SiteHeader />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
            Guía gratuita
          </span>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Cómo empezar en SAP y elegir tu módulo
          </h1>

          <p className="mt-6 text-xl text-slate-300">
            Descarga una guía práctica para entender las rutas SAP más comunes y
            decidir por dónde empezar según tu perfil profesional.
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
              href="/#formulario"
              className="rounded-2xl border border-slate-700 px-8 py-4 font-bold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Pedir asesoría
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-cyan-500/30 bg-slate-800 p-10">
          <h2 className="mb-6 text-3xl font-black">
            Dentro de la guía encontrarás:
          </h2>

          <ul className="space-y-5 text-slate-300">
            {puntos.map((punto) => (
              <li key={punto}>✓ {punto}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-5xl font-black">
            Usa la guía como primer filtro
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
            Luego, con una asesoría, puedes validar si tu mejor ruta es
            funcional, técnica o una combinación de módulos SAP.
          </p>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
}
