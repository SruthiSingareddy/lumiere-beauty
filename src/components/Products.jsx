const products = [
  {
    id: 1,
    name: "Glow Face Serum",
    price: 599,
    oldPrice: 799,
    image: "/images/serum.jpg",
    label: "BEST SELLER"
  },
  {
    id: 2,
    name: "Hydrating Face Cream",
    price: 499,
    oldPrice: 699,
    image: "/images/facecream.jpg",
    label: "POPULAR"
  },
  {
    id: 3,
    name: "Matte Lipstick",
    price: 599,
    oldPrice: 799,
    image: "/images/lipstick.jpg",
    label: "TRENDING"
  },
  {
    id: 4,
    name: "Luxury Perfume",
    price: 899,
    oldPrice: 1199,
    image: "/images/luxuryperfume.jpg",
    label: "NEW"
  }
];

function Products({ addToCart, search }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="section products" id="products">
      <div className="section-heading">
        <p className="eyebrow">OUR BEST SELLERS</p>
        <h2>Trending Products</h2>
        <p>Discover your new beauty favourites.</p>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-label">{product.label}</span>
                <button className="wishlist" aria-label="Add to wishlist">
                  ♡
                </button>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="rating">★★★★★</div>

                <p className="price">
                  ₹{product.price}
                  <del>₹{product.oldPrice}</del>
                </p>

                <button
                  className="cart-btn"
                  onClick={() => addToCart(product)}
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-products">No products found.</p>
        )}
      </div>
    </section>
  );
}

export default Products;