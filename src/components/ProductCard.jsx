function ProductCard({ name, price, image }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>Prix : {price} DH</p>
      <button>Acheter</button>
    </div>
  );
}

export default ProductCard;