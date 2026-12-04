function Navbar({ cart, search, setSearch }) {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">LUMIÈRE<span>.</span></a>

      <div className="navlinks">
        <a href="#home">Home</a>
        <a href="#categories">Categories</a>
        <a href="#products">Shop</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-actions">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <a href="#products" className="nav-icon">♡</a>

        <a href="#products" className="nav-icon">
          🛍 <span className="cart-count">{cart}</span>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;