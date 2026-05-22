import CoursePage from '../components/CoursePage';
import { getCourse } from '../data/courses';

export default function SapS4HANA() {
  return <CoursePage course={getCourse('s4hana')} />;
}
