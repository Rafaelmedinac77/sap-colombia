import SiteHeader from '../components/SiteHeader';
import Seo from '../components/Seo';
import WhatsAppButton from '../components/WhatsAppButton';

export default function SalidasLaboralesSAP() {
  const perfiles = [
    {
      cargo: 'Consultor SAP FI / CO',
      area: 'Finanzas y control de gestión',
      descripcion:
        'Trabaja con contabilidad, cierres financieros, centros de coste, rentabilidad, presupuestos y reportes de gestión.',
      recomendado: 'Contadores, financieros, administradores y controllers.',
    },
    {
      cargo: 'Consultor SAP MM',
      area: 'Compras e inventarios',
      descripcion:
        'Participa en procesos de compras, proveedores, materiales, almacenes, entradas de mercancía e inventarios.',
      recomendado: 'Profesionales de compras, logística, almacén y operaciones.',
    },
    {
      cargo: 'Consultor SAP SD',
      area: 'Ventas y distribución',
      descripcion:
        'Gestiona pedidos, entregas, facturación, precios, clientes y procesos comerciales dentro de SAP.',
      recomendado: 'Perfiles comerciales, facturación, distribución y servicio al cliente.',
    },
    {
      cargo: 'Consultor SAP HCM / SuccessFactors',
      area: 'Recursos humanos',
      descripcion:
        'Apoya procesos de nómina, administración de personal, talento, reclutamiento, desempeño y analítica de RRHH.',
      recomendado: 'Profesionales de gestión humana, nómina, psicología organizacional y talento.',
    },
    {
      cargo: 'Consultor SAP ABAP',
      area: 'Desarrollo SAP',
      descripcion:
        'Desarrolla reportes, formularios, ampliaciones, integraciones y soluciones técnicas dentro del ecosistema SAP.',
      recomendado: 'Programadores, ingenieros de sistemas y perfiles técnicos.',
    },
    {
      cargo: 'Administrador SAP Basis',
      area: 'Infraestructura SAP',
      descripcion:
        'Administra usuarios, permisos, servidores, transportes, mandantes, rendimiento y operación técnica SAP.',
      recomendado: 'Perfiles IT, infraestructura, soporte técnico y administración de sistemas.',
    },
  ];

  const ventajas = [
    'Especialización con demanda en empresas grandes y consultoras.',
    'Posibilidad de trabajar en proyectos nacionales e internacionales.',
    'Ruta clara para crecer de usuario clave a consultor funcional o técnico.',
    'Conocimiento aplicable a procesos reales de negocio.',
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Seo
        title="Salidas laborales SAP en Colombia | Mi Proyecto SAP Colombia"
        description="Conoce las principales salidas laborales SAP: consultor FI, CO, MM, SD, HCM, SuccessFactors, ABAP, Basis y S/4HANA."
      />
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
          Mercado laboral SAP
        </span>

        <h1 className="mt-8 text-5xl font-black md:text-7xl">
          Salidas laborales SAP
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
          SAP abre oportunidades en finanzas, logística, ventas, recursos humanos,
          tecnología, infraestructura y transformación digital empresarial.
        </p>

        <a
          href="/#formulario"
          className="mt-10 inline-block rounded-2xl bg-cyan-500 px-10 py-5 font-bold text-slate-950 transition hover:bg-cyan-400"
        >
          Quiero orientación SAP
        </a>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-5xl font-black">
            Perfiles profesionales más comunes
          </h2>

          <p className="mx-auto mb-16 max-w-3xl text-center text-slate-400">
            Estas son rutas laborales frecuentes dentro del ecosistema SAP. La mejor
            opción depende de tu experiencia previa y del área donde quieras crecer.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            {perfiles.map((perfil) => (
              <div key={perfil.cargo} className="rounded-3xl bg-slate-800 p-8">
                <p className="mb-3 font-bold text-cyan-400">{perfil.area}</p>
                <h3 className="text-3xl font-black">{perfil.cargo}</h3>
                <p className="mt-5 text-slate-300">{perfil.descripcion}</p>
                <p className="mt-6 rounded-2xl bg-slate-900 p-4 text-sm text-slate-300">
                  <strong className="text-white">Perfil recomendado:</strong>{' '}
                  {perfil.recomendado}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-5xl font-black">
              ¿Por qué SAP puede mejorar tu empleabilidad?
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              SAP no es solo un software: es una forma de entender procesos
              empresariales. Por eso muchos perfiles administrativos, financieros,
              logísticos y técnicos lo usan como especialización para entrar a
              proyectos de mayor valor.
            </p>
          </div>

          <div className="rounded-3xl border border-cyan-500/30 bg-slate-800 p-10">
            <ul className="space-y-5 text-slate-300">
              {ventajas.map((ventaja) => (
                <li key={ventaja}>✓ {ventaja}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-5xl font-black">
            ¿Qué salida laboral encaja contigo?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-slate-300">
            Si no sabes por dónde empezar, revisamos tu perfil y te recomendamos
            una ruta SAP concreta.
          </p>
          <a
            href="/que-modulo-sap-estudiar"
            className="mt-10 inline-block rounded-2xl bg-cyan-500 px-10 py-5 font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            Ver qué módulo estudiar
          </a>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
}
