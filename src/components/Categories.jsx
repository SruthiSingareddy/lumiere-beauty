const categories = [
  { name: "Skincare", image: "/images/skincare.jpg" },
  { name: "Makeup", image: "/images/makeup.jpg" },
  { name: "Fragrances", image: "/images/perfume.jpg" },
  { name: "Body Care", image: "/images/bodycare.jpg" }
];

function Categories() {
  return (
    <section className="section" id="categories">
      <div className="section-heading">
        <p className="eyebrow">EXPLORE OUR COLLECTION</p>
        <h2>Shop By Category</h2>
        <p>Find everything you need to feel beautiful.</p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <a href="#products" className="category-card" key={category.name}>
            <div className="category-image">
              <img src={category.image} alt={category.name} />
            </div>
            <h3>{category.name} →</h3>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Categories;