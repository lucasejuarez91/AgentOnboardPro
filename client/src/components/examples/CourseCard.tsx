import { CourseCard } from '../CourseCard';

export default function CourseCardExample() {
  return (
    <div className="p-8 max-w-md">
      <CourseCard
        id="1"
        title="Seguridad Industrial Básica"
        description="Aprende los fundamentos de seguridad en el entorno laboral, normativas y procedimientos de emergencia."
        progress={65}
        totalDuration="2h 30min"
        videosCount={8}
        materialsCount={4}
        status="in_progress"
        onContinue={() => console.log('Continue course')}
      />
    </div>
  );
}
