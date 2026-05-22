import CoursePage from '../components/CoursePage';
import { getCourse } from '../data/courses';

export default function SapSuccessFactors() {
  return <CoursePage course={getCourse('successfactors')} />;
}
