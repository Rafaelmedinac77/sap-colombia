import CoursePage from '../components/CoursePage';
import { getCourse } from '../data/courses';

export default function SapFI() {
  return <CoursePage course={getCourse('fi')} />;
}
