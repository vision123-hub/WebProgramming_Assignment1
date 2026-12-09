import useFetch from '../hooks/useFetch.js';

export default function About() {
  const { data: profile, loading, error } = useFetch(
    'https://api.github.com/users/vision123-hub',
  );

  return (
    <section className="content-page">
      <p className="eyebrow">About</p>
      <h1>About Vision</h1>
      <p>I am a Computer Science student at Gachon University with interests in programming and web development.</p>
      {loading && <p role="status">Loading GitHub profile...</p>}
      {error && <p className="message error" role="alert">{error}</p>}
      {profile && (
        <article className="about-profile">
          <img src={profile.avatar_url} alt={`${profile.login} GitHub avatar`} />
          <div>
            <h2>{profile.name || profile.login}</h2>
            {profile.bio && <p>{profile.bio}</p>}
            <p><strong>{profile.followers}</strong> followers · <strong>{profile.following}</strong> following</p>
            <p><strong>{profile.public_repos}</strong> public repositories</p>
            <a className="button" href={profile.html_url} target="_blank" rel="noreferrer">View GitHub Profile ↗</a>
          </div>
        </article>
      )}
    </section>
  );
}
