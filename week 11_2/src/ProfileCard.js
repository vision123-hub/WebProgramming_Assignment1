const defaultAvatarUrl = `${process.env.PUBLIC_URL}/profile-placeholder.svg`;

function ProfileCard({ name, role, email, avatarUrl = defaultAvatarUrl }) {
  return (
    <article className="profile-card">
      <img className="profile-card__avatar" src={avatarUrl} alt={`${name}'s avatar`} />
      <div>
        <h3>{name}</h3>
        <p>{role}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </div>
    </article>
  );
}

export default ProfileCard;
