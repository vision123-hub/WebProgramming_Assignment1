import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';

const profileUrl = 'https://api.github.com/users/vision123-hub';

export default function Home() {
  const { data: profile, loading, error } = useFetch(profileUrl);

  return (
    <div className="home-page">
      <section className="hero">
        <div>
          <p className="eyebrow">Computer Science Student &amp; Aspiring Software Developer</p>
          <h1>Vision Parajuli</h1>
          <p>
            Computer Science student at Gachon University, interested in
            programming and web development.
          </p>
          <div className="button-row">
            <Link className="button primary" to="/projects">View GitHub Projects</Link>
            <Link className="button" to="/about">About Me</Link>
          </div>
        </div>
        {loading && <p role="status">Loading GitHub profile...</p>}
        {error && <p className="message error" role="alert">{error}</p>}
        {profile && (
          <aside className="profile-card">
            <img src={profile.avatar_url} alt={`${profile.login} GitHub avatar`} />
            <h2>{profile.name || profile.login}</h2>
            {profile.bio && <p>{profile.bio}</p>}
            <p><strong>{profile.followers}</strong> followers · <strong>{profile.following}</strong> following</p>
            <p><strong>{profile.public_repos}</strong> public repositories</p>
            <a href={profile.html_url} target="_blank" rel="noreferrer">Open GitHub Profile ↗</a>
          </aside>
        )}
      </section>
    </div>
  );
}
