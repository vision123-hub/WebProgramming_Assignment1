import useFetch from '../hooks/useFetch.js';

const skills = [
  'HTML and semantic structure',
  'CSS and responsive layouts',
  'JavaScript and browser APIs',
  'React and client-side routing',
  'GitHub REST API requests',
  'Node.js HTTP fundamentals',
];

const courseworkPath = [
  {
    title: 'Web foundations',
    detail: 'Practiced semantic markup, responsive styling, forms, and accessibility.',
  },
  {
    title: 'React and public APIs',
    detail: 'Built routed portfolio pages and explored live GitHub profile and repository data.',
  },
  {
    title: 'Node.js basics',
    detail: 'Connected a personal page to a small server using time and JSON endpoints.',
  },
];

export default function About() {
  const { data: profile, loading, error, refresh } = useFetch(
    'https://api.github.com/users/vision123-hub',
  );

  return (
    <section className="content-page">
      <p className="eyebrow">About</p>
      <h1>About Vision</h1>
      <p>I am a Computer Science student at Gachon University with interests in programming and web development.</p>
      {loading && <p className="message" role="status">Loading GitHub profile...</p>}
      {error && (
        <div className="message error" role="alert">
          <p>{error}</p>
          <button className="button" type="button" onClick={refresh}>Try again</button>
        </div>
      )}
      {profile && (
        <article className="about-profile">
          {profile.avatar_url && (
            <img src={profile.avatar_url} alt={`${profile.login || 'GitHub'} avatar`} />
          )}
          <div>
            <p className="eyebrow">GitHub profile</p>
            <h2>{profile.name || 'Vision Parajuli'}</h2>
            <p className="profile-username">@{profile.login || 'vision123-hub'}</p>
            <p>{profile.bio || 'No bio provided on GitHub.'}</p>
            <p><strong>{profile.followers ?? '—'}</strong> followers · <strong>{profile.following ?? '—'}</strong> following</p>
            <p><strong>{profile.public_repos ?? '—'}</strong> public repositories</p>
            {profile.html_url && (
              <a className="button" href={profile.html_url} target="_blank" rel="noopener noreferrer">View GitHub Profile ↗</a>
            )}
          </div>
        </article>
      )}
      {!loading && !error && !profile && (
        <div className="message" role="status">
          <p>GitHub did not return profile information.</p>
          <button className="button" type="button" onClick={refresh}>Try again</button>
        </div>
      )}

      <section className="about-sections">
        <article className="about-card">
          <p className="eyebrow">Education</p>
          <h2>Computer Science</h2>
          <p>Gachon University</p>
        </article>
        <article className="about-card">
          <p className="eyebrow">Current practice</p>
          <h2>Web programming</h2>
          <p>Building with HTML, CSS, JavaScript, React, public APIs, and Node.js through coursework.</p>
        </article>
      </section>

      <section className="skills-section" aria-labelledby="skills-title">
        <p className="eyebrow">Personal skills</p>
        <h2 id="skills-title">Tools I am learning</h2>
        <ul className="skills-list">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>

      <section className="coursework-path" aria-labelledby="coursework-path-title">
        <p className="eyebrow">Experience through coursework</p>
        <h2 id="coursework-path-title">A learning path in web programming</h2>
        <ol>
          {courseworkPath.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
