function CourseCard({ title, instructor, credits, required }) {
  return (
    <article className="course-card">
      <div className="course-card__topline">
        <span className={required ? 'course-card__badge course-card__badge--required' : 'course-card__badge course-card__badge--elective'}>
          {required ? '필수' : '선택'}
        </span>
        <span className="course-card__credits">{credits} credits</span>
      </div>
      <h3>{title}</h3>
      <p>{instructor}</p>
    </article>
  );
}

export default CourseCard;
