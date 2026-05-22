import CoursePage from '../components/CoursePage';
import { getCourse } from '../data/courses';

export default function SapSD() {
  return <CoursePage course={getCourse('sd')} />;
}
