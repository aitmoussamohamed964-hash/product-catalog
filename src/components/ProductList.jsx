import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Ordinateur",
      price: 5000,
      image: "https://placehold.co/200"
    },
    {
      id: 2,
      name: "Téléphone",
      price: 3000,
      image: "https://placehold.co/200"
    },
    {
      id: 3,
      name: "Casque",
      price: 500,
      image: "https://placehold.co/200"
    }
  ];

  return (
    <section id="products">
      <h2>Nos Produits</h2>

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;