import './ProductCard.css';

const wonFormatter = new Intl.NumberFormat('ko-KR', {
  style: 'currency',
  currency: 'KRW',
  maximumFractionDigits: 0,
});

function starRow(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let row = '★'.repeat(full);
  if (half) row += '⯨';
  row += '☆'.repeat(5 - full - (half ? 1 : 0));
  return row;
}

function ProductCard({ name, price, rating, inStock }) {
  return (
    <article className="product-card" aria-label={`${name} product card`}>
      <span className="product-card__hole" aria-hidden="true" />
      <div className="product-card__topline">
        <span className="product-card__eyebrow">Campus shop</span>
        <span
          className={`product-card__availability ${
            inStock ? 'product-card__availability--available' : ''
          }`}
          role="status"
        >
          {inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </div>
      <h2 className="product-card__name">{name}</h2>
      <p className="product-card__price">{wonFormatter.format(price)}</p>
      <p className="product-card__rating">
        <span className="product-card__stars" aria-hidden="true">{starRow(rating)}</span>{' '}
        <span>{rating.toFixed(1)} / 5 stars</span>
      </p>
    </article>
  );
}

export default ProductCard;
