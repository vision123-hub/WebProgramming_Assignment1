import CourseCard from './CourseCard';

const courses = [
  {
    id: 1,
    title: 'Web Programming',
    instructor: 'Dr. Toshpulatov',
    credits: 3,
    required: true,
  },
  {
    id: 2,
    title: 'Database Systems',
    instructor: 'Dr. Kim',
    credits: 3,
    required: true,
  },
  {
    id: 3,
    title: 'Mobile App Dev',
    instructor: 'Dr. Lee',
    credits: 2,
    required: false,
  },
];

function CourseCatalog() {
  return (
    <section id="course-catalog" className="course-catalog" aria-labelledby="course-catalog-heading">
      <div className="assignment__section-heading">
        <p className="assignment__eyebrow">VIDEO LECTURE · PRACTICE CHALLENGE</p>
        <h2 id="course-catalog-heading">Course Catalog</h2>
        <p>Each course is rendered from its data with the same reusable component.</p>
      </div>
      <div className="course-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </section>
  );
}

export default CourseCatalog;
