import Exercise1 from '../exercises/Exercise1.jsx';
import Exercise2 from '../exercises/Exercise2.jsx';
import Exercise3 from '../exercises/Exercise3.jsx';
import Exercise4 from '../exercises/Exercise4.jsx';

export default function Exercises() {
  return (
    <section className="content-page api-exercises">
      <p className="eyebrow">Week 14 · Practice</p>
      <h1>API Integration Exercises</h1>
      <p>These exercises follow the Week 14 reference topics and use live requests where appropriate.</p>
      <nav className="exercise-nav" aria-label="Exercise sections">
        <a className="button" href="#exercise-1">Exercise 1</a>
        <a className="button" href="#exercise-2">Exercise 2</a>
        <a className="button" href="#exercise-3">Exercise 3</a>
        <a className="button" href="#exercise-4">Exercise 4</a>
      </nav>
      <div className="exercise-list">
        <Exercise1 />
        <Exercise2 />
        <Exercise3 />
        <Exercise4 />
      </div>
    </section>
  );
}
