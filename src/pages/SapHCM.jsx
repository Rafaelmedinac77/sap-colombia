import CoursePage from '../components/CoursePage';
import { getCourse } from '../data/courses';

export default function SapHCM() {
  return <CoursePage course={getCourse('hcm')} />;
}
