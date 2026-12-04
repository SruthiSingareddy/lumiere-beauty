
import { useState } from "react";
import "./App.css";

import AnnouncementBar from "./components/AnnouncementBar.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Categories from "./components/Categories.jsx";
import Products from "./components/Products.jsx";
import Offer from "./components/Offer.jsx";
import Reviews from "./components/Reviews.jsx";
import Newsletters from "./components/Newsletters.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);

    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="app">

      {/* Top announcement */}
      <AnnouncementBar />

      {/* Navigation */}
      <Navbar
        cart={cart.length}
        search={search}
        setSearch={setSearch}
      />

      {/* Homepage sections */}
      <Hero />
      <Categories />

      {/* Products with search and cart */}
      <Products
        addToCart={addToCart}
        search={search}
      />

      <Offer />
      <Reviews />
      <Newsletters />

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;
