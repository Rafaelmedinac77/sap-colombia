import CoursePage from '../components/CoursePage';
import { getCourse } from '../data/courses';

export default function SapCO() {
  return <CoursePage course={getCourse('co')} />;
}
