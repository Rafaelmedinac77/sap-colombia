import CoursePage from '../components/CoursePage';
import { getCourse } from '../data/courses';

export default function SapBasis() {
  return <CoursePage course={getCourse('basis')} />;
}
