import { Link } from 'react-router-dom';

export default function PracticeExercises() {
  return (
    <div className="content-page practice-page">
      <header className="page-heading">
        <p className="eyebrow">React Router · StudyGuide Exercises 1–4</p>
        <h1>Practice the<br /><em>routing ideas.</em></h1>
        <p>
          Four answers from the Week 13 Friday StudyGuide, with runnable route
          examples for URL parameters and history replacement.
        </p>
      </header>

      <div className="practice-grid">
        <article className="practice-card">
          <p className="eyebrow">Exercise 1</p>
          <h2>Link versus an anchor</h2>
          <p>
            <code>Link</code> updates the URL through React Router without
            reloading the document, so mounted React state is preserved.
            An ordinary <code>&lt;a href&gt;</code> performs a full browser
            navigation and reloads the page.
          </p>
          <pre><code>{'<Link to="/about">About</Link>'}</code></pre>
          <Link className="text-link" to="/about">
            Try a Router Link to About <span aria-hidden="true">→</span>
          </Link>
        </article>

        <article className="practice-card">
          <p className="eyebrow">Exercise 2</p>
          <h2>Read two URL parameters</h2>
          <p>
            The route <code>/products/:productId/reviews/:reviewId</code> is
            read with <code>const {'{ productId, reviewId }'} = useParams()</code>.
            Both values are strings.
          </p>
          <Link
            className="text-link"
            to="/practice/products/42/reviews/7"
          >
            Open Product 42, Review 7 <span aria-hidden="true">→</span>
          </Link>
        </article>

        <article className="practice-card">
          <p className="eyebrow">Exercise 3</p>
          <h2>Replace after success</h2>
          <p>
            After a successful form submission, call{' '}
            <code>navigate('/success', {'{ replace: true }'})</code> so the
            browser Back button skips the form route.
          </p>
          <Link className="text-link" to="/practice/replace">
            Try the replace example <span aria-hidden="true">→</span>
          </Link>
        </article>

        <article className="practice-card">
          <p className="eyebrow">Exercise 4</p>
          <h2>Place the Outlet</h2>
          <p>
            <code>&lt;Outlet /&gt;</code> belongs inside a parent layout where
            the matched child page should appear, such as between shared
            navigation and a footer. The portfolio layout and the course
            catalog both use this pattern.
          </p>
          <Link className="text-link" to="/practice/catalog">
            See the nested catalog layout <span aria-hidden="true">→</span>
          </Link>
        </article>
      </div>

      <section className="practice-protected" aria-labelledby="protected-title">
        <div>
          <p className="eyebrow">Router patterns</p>
          <h2 id="protected-title">Protected route example</h2>
          <p>
            A pathless parent route redirects signed-out visitors to a demo
            sign-in page and renders its child through <code>Outlet</code>.
          </p>
        </div>
        <Link className="button button--quiet" to="/practice/private">
          Open the protected example
        </Link>
      </section>

      <p className="course-source-note" role="note">
        The VideoLecture&apos;s Course Catalog challenge asks for five course
        records, while its supplied example contains three. The runnable
        catalog uses the three provided records; the two missing records are
        not fabricated.
      </p>
      <Link className="text-link" to="/practice/catalog">
        Open the Course Catalog challenge <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
