function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h2 className="logo">LUMIÈRE<span>.</span></h2>
          <p>Beauty is not just a look. It's a feeling.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#products">Shop</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-links">
          <h3>Customer Care</h3>
          <a href="#contact">FAQs</a>
          <a href="#contact">Shipping</a>
          <a href="#contact">Returns</a>
          <a href="#contact">Contact Us</a>
        </div>

        <div className="footer-links">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="https://instagram.com">IG</a>
            <a href="https://facebook.com">FB</a>
            <a href="https://youtube.com">YT</a>
          </div>
        </div>
      </div>

      <div className="copyright">
        © 2026 Lumière Beauty. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;