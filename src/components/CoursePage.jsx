import SiteHeader from './SiteHeader';
import CourseCards from './CourseCards';
import Seo from './Seo';
import WhatsAppButton from './WhatsAppButton';

export default function CoursePage({ course }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Seo
        title={`Curso ${course.title} Colombia | Formación SAP Online`}
        description={`${course.title}: ${course.short} Formación SAP online con orientación profesional y asesoría para elegir tu ruta.`}
      />
      <SiteHeader />

      <section className="mx-auto max-w-7xl px-6 py-16 text-center">
        <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-bold text-cyan-400">
          Curso {course.title}
        </span>
        <h1 className="mt-8 text-5xl font-black md:text-6xl">
          Consultor {course.title}
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-xl text-slate-300">
          {course.hero}
        </p>
        <a
          href="/#formulario"
          className="mt-10 inline-block rounded-2xl bg-cyan-500 px-10 py-5 font-bold text-slate-950 transition hover:bg-cyan-400"
        >
          Quiero asesoría gratuita
        </a>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="mb-6 text-5xl font-black">¿Qué es {course.title}?</h2>
            <p className="text-lg leading-8 text-slate-300">{course.whatIs}</p>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Perfil recomendado: {course.audience}
            </p>
          </div>
          <div className="rounded-3xl border border-cyan-500/30 bg-slate-800 p-10">
            <h3 className="mb-6 text-3xl font-black text-cyan-400">En este módulo trabajarás con:</h3>
            <ul className="space-y-4 text-slate-300">
              {course.learn.slice(0, 6).map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-5xl font-black">¿Qué aprenderás?</h2>
          <p className="mx-auto mb-16 max-w-3xl text-center text-slate-400">
            Contenidos clave para entender el módulo desde una visión funcional y orientada al mercado laboral.
          </p>
          <div className="grid gap-6 md:grid-cols-4">
            {course.learn.map((item) => (
              <div key={item} className="rounded-3xl bg-slate-800 p-8 text-center transition hover:scale-105 hover:bg-slate-700">
                <div className="mb-4 text-4xl">⚙️</div>
                <h3 className="text-lg font-bold">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-5xl font-black">Proyecto práctico</h2>
          <p className="mx-auto mb-16 max-w-3xl text-center text-slate-400">
            La página de cada módulo debe vender una ruta concreta. Por eso aquí mostramos un caso práctico específico de {course.title}.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {course.project.map((item) => (
              <div key={item} className="rounded-3xl border border-slate-700 bg-slate-800 p-6 transition hover:border-cyan-500">
                <h3 className="font-bold text-cyan-400">✓ {item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="temario" className="scroll-mt-24 bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-5xl font-black">Temario {course.title}</h2>
          <p className="mx-auto mb-16 max-w-3xl text-center text-slate-400">
            Ruta base para construir criterio funcional y poder hablar de procesos SAP con seguridad.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {course.learn.concat(['Integraciones básicas', 'Caso práctico final']).map((item, index) => (
              <div key={`${item}-${index}`} className="rounded-3xl bg-slate-800 p-6 transition hover:bg-slate-700">
                <h3 className="font-bold text-cyan-400">Módulo {index + 1} - {item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="salidas" className="scroll-mt-24 bg-slate-900 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-5xl font-black">Salidas profesionales</h2>
          <p className="mx-auto mb-16 max-w-3xl text-center text-slate-400">
            Estos son algunos cargos relacionados con esta ruta de formación.
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            {course.jobs.map((job) => (
              <div key={job} className="rounded-3xl bg-slate-800 p-8">
                <h3 className="mb-4 text-2xl font-bold text-cyan-400">{job}</h3>
                <p className="text-slate-300">Rol orientado a proyectos, soporte, mejora de procesos y acompañamiento funcional en entornos SAP.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-5xl font-black">Referencia salarial</h2>
          <p className="mb-16 text-center text-slate-400">
            Los rangos varían por país, experiencia, idioma, modalidad y tipo de empresa.
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {['Junior', 'Semi Senior', 'Senior'].map((level, index) => (
              <div key={level} className={`rounded-3xl bg-slate-800 p-10 text-center ${index === 1 ? 'border border-cyan-500' : ''}`}>
                <p className="text-xl font-bold text-cyan-400">{level}</p>
                <p className="mt-4 text-6xl font-black">{course.salary[index]}</p>
                <p className="mt-4 text-slate-400">Referencia internacional para perfiles SAP.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <div className="inline-block rounded-full bg-cyan-500/20 px-6 py-2 font-bold text-cyan-400">
            CERTIFICACIÓN SAP
          </div>
          <h2 className="mb-6 mt-8 text-5xl font-black">Prepárate para certificarte</h2>
          <p className="mx-auto max-w-3xl text-xl text-slate-300">
            Esta ruta te ayuda a construir una base alineada con procesos reales y certificaciones del ecosistema SAP.
          </p>
          <div className="mt-16 rounded-3xl bg-slate-800 p-10">
            <p className="text-lg font-bold text-cyan-400">Certificación recomendada</p>
            <h3 className="mt-4 text-3xl font-black">{course.certification}</h3>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-4 text-center text-5xl font-black">Explora otros cursos SAP</h2>
          <p className="mx-auto mb-16 max-w-3xl text-center text-slate-400">
            Todas las páginas ahora quedan conectadas entre sí para que el usuario pueda navegar por cualquier módulo.
          </p>
          <CourseCards currentId={course.id} />
        </div>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-5xl font-black">¿Quieres saber si {course.title} es para ti?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-slate-300">
            Solicita una asesoría gratuita y revisamos si esta ruta encaja con tu perfil profesional.
          </p>
          <div className="mt-10">
            <a href="/#formulario" className="rounded-2xl bg-cyan-500 px-10 py-5 text-lg font-bold text-slate-950 transition hover:bg-cyan-400">
              Quiero mi ruta SAP
            </a>
          </div>
        </div>
      </section>
      <WhatsAppButton />
    </div>
  );
}
