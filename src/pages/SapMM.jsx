import CoursePage from '../components/CoursePage';
import { getCourse } from '../data/courses';

export default function SapMM() {
  return <CoursePage course={getCourse('mm')} />;
}
