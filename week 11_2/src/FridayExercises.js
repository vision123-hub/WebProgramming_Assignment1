import Card from './Card';
import NotificationList from './NotificationList';
import ProfileCard from './ProfileCard';

function FridayExercises() {
  return (
    <section id="friday-exercises" className="friday-exercises" aria-labelledby="friday-exercises-heading">
      <div className="assignment__section-heading">
        <p className="assignment__eyebrow">WEEK 11 FRIDAY · STUDY GUIDE</p>
        <h2 id="friday-exercises-heading">Practice Exercises 1–3</h2>
        <p>Reusable props, conditional list rendering, and composition with <code>props.children</code>.</p>
      </div>

      <div className="study-grid">
        <Card title="Exercise 1 · ProfileCard">
          <ProfileCard
            name="Dr. Toshpulatov"
            role="Professor"
            email="muhiddin@gachon.ac.kr"
          />
          <p className="study-card__note">The avatar uses a default image when the optional <code>avatarUrl</code> prop is omitted.</p>
        </Card>

        <Card title="Exercise 2 · Notification list">
          <NotificationList />
        </Card>

        <Card title="Exercise 3 · Card wrapper">
          <p>This topic list is passed into the reusable Card as <code>children</code>:</p>
          <ul className="topic-list">
            <li>Functional components</li>
            <li>Props and defaults</li>
            <li>Lists and conditional rendering</li>
          </ul>
        </Card>
      </div>
    </section>
  );
}

export default FridayExercises;
