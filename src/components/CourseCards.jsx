import { Link } from 'react-router-dom';
import { courses } from '../data/courses';

export default function CourseCards({ currentId = null }) {
  const visibleCourses = currentId ? courses.filter((course) => course.id !== currentId) : courses;

  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {visibleCourses.map((course) => (
        <Link
          key={course.id}
          to={course.path}
          className="group rounded-3xl border border-slate-700 bg-slate-800 p-8 transition hover:-translate-y-1 hover:border-cyan-500 hover:bg-slate-700"
        >
          <p className="text-sm font-bold uppercase tracking-wider text-cyan-400">{course.name}</p>
          <h3 className="mt-3 text-3xl font-black">{course.title}</h3>
          <p className="mt-4 text-slate-300">{course.short}</p>
          <p className="mt-6 font-bold text-cyan-400 group-hover:text-cyan-300">Ver programa →</p>
        </Link>
      ))}
    </div>
  );
}
