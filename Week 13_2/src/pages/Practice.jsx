import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';

const courses = [
  {
    id: '1',
    title: 'Web Programming',
    instructor: 'Dr. Toshpulatov',
    credits: 3,
  },
  {
    id: '2',
    title: 'Database Systems',
    instructor: 'Dr. Kim',
    credits: 3,
  },
  {
    id: '3',
    title: 'Mobile App Dev',
    instructor: 'Dr. Lee',
    credits: 2,
  },
];

export function ProductReviewExercise() {
  const { productId, reviewId } = useParams();

  return (
    <article className="content-page practice-page">
      <p className="eyebrow">Practice Exercise 2</p>
      <h1 className="practice-title">Two URL parameters</h1>
      <p>
        <code>useParams()</code> returns both dynamic segments as strings.
      </p>
      <p className="practice-result">
        Review {reviewId} for Product {productId}
      </p>
      <Link className="text-link" to="/practice">
        Back to the exercises <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export function ReplaceNavigationExercise() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    navigate('/practice/success', { replace: true });
  }

  return (
    <div className="content-page practice-page">
      <p className="eyebrow">Practice Exercise 3</p>
      <h1 className="practice-title">Replace the current history entry</h1>
      <p>
        This successful demo submission replaces this route with the success
        page, so Back skips the exercise form.
      </p>
      <form className="practice-demo" onSubmit={handleSubmit}>
        <button className="button button--primary" type="submit">
          Complete the example form
        </button>
      </form>
    </div>
  );
}

export function PracticeReplaceSuccess() {
  const navigate = useNavigate();

  return (
    <div className="content-page practice-page">
      <p className="eyebrow">Practice Exercise 3</p>
      <h1 className="practice-title">Submission complete</h1>
      <p>The form route was replaced using <code>navigate(..., {'{ replace: true }'})</code>.</p>
      <button
        className="button button--quiet"
        type="button"
        onClick={() => navigate(-1)}
      >
        Try browser Back
      </button>
    </div>
  );
}

export function PracticeLogin({ onAuthenticate }) {
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogin() {
    onAuthenticate();
    navigate(location.state?.from?.pathname || '/practice/private', {
      replace: true,
    });
  }

  return (
    <div className="content-page practice-page">
      <p className="eyebrow">Protected route demonstration</p>
      <h1 className="practice-title">Demo sign-in</h1>
      <p>
        This is a local React state example only, not real authentication or
        security.
      </p>
      <button
        className="button button--primary"
        type="button"
        onClick={handleLogin}
      >
        Continue as demo user
      </button>
    </div>
  );
}

export function PracticePrivate({ onSignOut }) {
  return (
    <div className="content-page practice-page">
      <p className="eyebrow">Protected route demonstration</p>
      <h1 className="practice-title">Private practice page</h1>
      <p>The route rendered because the local demo state is signed in.</p>
      <button className="button button--quiet" type="button" onClick={onSignOut}>
        Sign out of demo
      </button>
    </div>
  );
}

export function CourseCatalogLayout() {
  return (
    <div className="content-page practice-page">
      <header className="page-heading">
        <p className="eyebrow">VideoLecture · Practice Challenge</p>
        <h1>Course catalog<br /><em>practice.</em></h1>
        <p>
          A nested mini-app with a shared course navigation and child pages
          rendered through <code>Outlet</code>.
        </p>
      </header>
      <nav className="course-nav" aria-label="Course catalog navigation">
        <Link to="/practice/catalog/">Home</Link>
        <Link to="/practice/catalog/courses">Courses</Link>
        <Link to="/practice/catalog/about">About</Link>
      </nav>
      <div className="course-content">
        <Outlet />
      </div>
    </div>
  );
}

export function CourseCatalogHome() {
  return (
    <section>
      <h2>Welcome to the course catalog</h2>
      <p>Browse the example courses supplied with the lecture.</p>
      <Link className="text-link" to="/practice/catalog/courses">
        View courses <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}

export function CourseList() {
  return (
    <section>
      <h2>Courses</h2>
      <p className="course-source-note" role="note">
        The VideoLecture challenge requests five courses but supplies only
        three course records. These three are used without inventing the
        missing course details.
      </p>
      <div className="course-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.id}>
            <p className="eyebrow">COURSE {course.id}</p>
            <h3>{course.title}</h3>
            <p>{course.instructor} · {course.credits} credits</p>
            <Link
              className="text-link"
              to={`/practice/catalog/courses/${course.id}`}
            >
              Course details <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CourseDetail() {
  const { id } = useParams();
  const course = courses.find((item) => item.id === id);

  if (!course) {
    return (
      <section>
        <h2>Course not found</h2>
        <Link className="text-link" to="/practice/catalog/courses">
          Back to courses <span aria-hidden="true">→</span>
        </Link>
      </section>
    );
  }

  return (
    <article>
      <p className="eyebrow">COURSE {course.id}</p>
      <h2>{course.title}</h2>
      <p>Instructor: {course.instructor}</p>
      <p>Credits: {course.credits}</p>
      <Link className="text-link" to="/practice/catalog/courses">
        Back to courses <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export function CourseAbout() {
  return (
    <section>
      <h2>About this practice app</h2>
      <p>
        This small catalog demonstrates nested routes, links, dynamic course
        details, and a catch-all for invalid course IDs.
      </p>
    </section>
  );
}
