// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Grocery from "./components/GrocerySection";
import Bakery from "./components/BakerySection";
import Pizza from "./components/PizzaSection";
import MartCursor from "./pages/MartCursor";
import Footer from "./components/Footer";

// New combined page
import Highlights from "./pages/Highlights";

export default function App() {
  return (
    <BrowserRouter>
      <MartCursor />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/grocery" element={<Grocery />} />
        <Route path="/bakery" element={<Bakery />} />
        <Route path="/pizza" element={<Pizza />} />

        {/* Combined route */}
        <Route path="/highlights" element={<Highlights />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
