function Card({ title, children }) {
  return (
    <article className="study-card">
      <h3>{title}</h3>
      <div className="study-card__body">{children}</div>
    </article>
  );
}

export default Card;
