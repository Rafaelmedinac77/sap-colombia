import SiteHeader from '../components/SiteHeader';
import Seo from '../components/Seo';
import WhatsAppButton from '../components/WhatsAppButton';

export default function QueModuloSAP() {
  const rutas = [
    {
      perfil: "Contadores y Finanzas",
      modulo: "SAP FI + SAP CO",
      descripcion:
        "Ideal para profesionales de contabilidad, control financiero, auditoría y administración financiera.",
    },
    {
      perfil: "Compras y Logística",
      modulo: "SAP MM",
      descripcion:
        "Perfecto para quienes trabajan con compras, abastecimiento, inventarios y cadena de suministro.",
    },
    {
      perfil: "Ventas y Comercial",
      modulo: "SAP SD",
      descripcion:
        "Orientado a procesos de ventas, distribución, facturación y atención al cliente.",
    },
    {
      perfil: "Recursos Humanos",
      modulo: "SAP HCM / SuccessFactors",
      descripcion:
        "Recomendado para profesionales de nómina, selección, gestión humana y talento.",
    },
    {
      perfil: "Programadores",
      modulo: "SAP ABAP",
      descripcion:
        "La mejor opción para desarrolladores que quieren personalizar y ampliar SAP.",
    },
    {
      perfil: "Infraestructura IT",
      modulo: "SAP Basis",
      descripcion:
        "Administración técnica de servidores, usuarios, transportes y entornos SAP.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Seo
        title="Qué módulo SAP estudiar | Guía SAP Colombia"
        description="Descubre si te conviene estudiar SAP FI, CO, MM, SD, HCM, SuccessFactors, ABAP, Basis o S/4HANA según tu perfil profesional."
      />
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
            Guía de Orientación SAP
          </span>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            ¿Qué módulo SAP debería estudiar?
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
            Descubre qué módulo SAP se adapta mejor a tu experiencia,
            profesión y objetivos laborales.
          </p>
        </div>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {rutas.map((ruta) => (
              <div
                key={ruta.perfil}
                className="rounded-3xl bg-slate-800 p-8"
              >
                <h2 className="text-2xl font-bold text-cyan-400">
                  {ruta.perfil}
                </h2>

                <p className="mt-4 text-lg font-semibold">
                  Ruta recomendada:
                </p>

                <p className="text-xl font-bold text-white">
                  {ruta.modulo}
                </p>

                <p className="mt-4 text-slate-300">
                  {ruta.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-5xl font-black">
            ¿Todavía tienes dudas?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
            Solicita una asesoría gratuita y te ayudaremos a elegir el
            módulo SAP que mejor encaja con tu perfil profesional.
          </p>

          <a
            href="/#formulario"
            className="mt-10 inline-block rounded-2xl bg-cyan-500 px-10 py-5 font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            Quiero asesoría gratuita
          </a>
        </div>
      </section>
      <WhatsAppButton />
    </div>
  );
}