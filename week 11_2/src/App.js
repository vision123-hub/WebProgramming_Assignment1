import ProductCard from './ProductCard';
import CourseCatalog from './CourseCatalog';
import FridayExercises from './FridayExercises';
import './App.css';

function App() {
  return (
    <main className="assignment">
      <a className="assignment__back" href="../index.html">← Back to the coursework archive</a>
      <header className="assignment__header">
        <p className="assignment__eyebrow">WEEK 11_2 · REACT COMPONENTS &amp; PROPS</p>
        <h1>Week 11_2 Coursework</h1>
        <p className="assignment__intro">
          This week covers reusable React components driven by props: a product
          card code challenge, a course catalog from the video lecture, and three
          Friday study-guide exercises on defaults, lists, and composition.
        </p>
      </header>

      <nav className="section-nav" aria-label="Week 11_2 coursework sections">
        <a href="#product-card">1 · ProductCard challenge</a>
        <a href="#course-catalog">2 · Course Catalog</a>
        <a href="#friday-exercises">3 · Friday exercises 1–3</a>
      </nav>

      <section id="product-card-section" aria-labelledby="product-card-heading">
        <div className="assignment__section-heading">
          <h2 id="product-card-heading">1 · ProductCard · React Code Challenge</h2>
          <p>A reusable product card component driven entirely by props — name,
          price, rating, and stock status. The same markup renders different
          products based on the values the parent passes in.</p>
        </div>
        <div className="product-grid">
          <ProductCard
            name="Wireless Earbuds"
            price={89000}
            rating={4.5}
            inStock={true}
          />
          <ProductCard
            name="Travel Speaker"
            price={65000}
            rating={4}
            inStock={false}
          />
        </div>
      </section>

      <section id="course-catalog-section" aria-labelledby="course-catalog-section-heading">
        <div className="assignment__section-heading">
          <h2 id="course-catalog-section-heading">2 · Course Catalog · Video Lecture Challenge</h2>
          <p>Three course records rendered from data using the same reusable
          <code>CourseCard</code> component. Each card shows a required or
          elective badge based on the course data.</p>
        </div>
        <CourseCatalog />
      </section>

      <section id="friday-exercises-section" aria-labelledby="friday-exercises-section-heading">
        <div className="assignment__section-heading">
          <h2 id="friday-exercises-section-heading">3 · Friday Study Guide · Exercises 1–3</h2>
          <p>Three practice exercises covering default props, keyed list rendering,
          and composition with <code>props.children</code>.</p>
        </div>
        <FridayExercises />
      </section>

      <section className="assignment__usage" aria-labelledby="usage-heading">
        <h2 id="usage-heading">Usage</h2>
        <pre>
          <code>
            {'<ProductCard name="Wireless Earbuds" price={89000} rating={4.5} inStock={true} />'}
          </code>
        </pre>
      </section>
    </main>
  );
}

export default App;
