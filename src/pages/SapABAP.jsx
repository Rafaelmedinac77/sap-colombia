import CoursePage from '../components/CoursePage';
import { getCourse } from '../data/courses';

export default function SapABAP() {
  return <CoursePage course={getCourse('abap')} />;
}
