import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';

const profileUrl = 'https://api.github.com/users/vision123-hub';

export default function Home() {
  const { data: profile, loading, error, refresh } = useFetch(profileUrl);

  return (
    <div className="home-page">
      <section className="hero">
        <div>
          <p className="eyebrow">Computer Science · Gachon University</p>
          <h1>Vision Parajuli</h1>
          <p className="hero-role">Computer Science Student &amp; Aspiring Software Developer</p>
          <p>I am interested in programming, web development, and practical software projects.</p>
          <div className="button-row">
            <Link className="button primary" to="/projects">View GitHub Projects</Link>
            <Link className="button" to="/about">About Me</Link>
          </div>
        </div>
        {loading && <p className="message" role="status">Loading GitHub profile...</p>}
        {error && (
          <div className="message error" role="alert">
            <p>{error}</p>
            <button className="button" type="button" onClick={refresh}>Try again</button>
          </div>
        )}
        {profile && (
          <aside className="profile-card">
            {profile.avatar_url && (
              <img src={profile.avatar_url} alt={`${profile.login || 'GitHub'} avatar`} />
            )}
            <p className="eyebrow">GitHub profile</p>
            <h2>{profile.name || 'Vision Parajuli'}</h2>
            <p className="profile-username">@{profile.login || 'vision123-hub'}</p>
            <p>{profile.bio || 'No bio provided on GitHub.'}</p>
            <p><strong>{profile.followers ?? '—'}</strong> followers · <strong>{profile.following ?? '—'}</strong> following</p>
            <p><strong>{profile.public_repos ?? '—'}</strong> public repositories</p>
            {profile.html_url && (
              <a href={profile.html_url} target="_blank" rel="noopener noreferrer">Open GitHub Profile ↗</a>
            )}
          </aside>
        )}
        {!loading && !error && !profile && (
          <div className="message" role="status">
            <p>GitHub did not return profile information.</p>
            <button className="button" type="button" onClick={refresh}>Try again</button>
          </div>
        )}
      </section>

      <section className="home-note" aria-labelledby="portfolio-note">
        <p className="eyebrow">Learning by building</p>
        <h2 id="portfolio-note">A portfolio connected to real public repositories.</h2>
        <p>Browse live repository data, filter projects by language, and open a repository to see its latest commits.</p>
      </section>
    </div>
  );
}
