// App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Grocery from "./components/GrocerySection";
import Bakery from "./components/BakerySection";
import Pizza from "./components/PizzaSection";
import MartCursor from "./pages/MartCursor";
import Footer from "./components/Footer";
import Stats from "./components/Stats";
import AppPromo from "./components/AppPromo";
import DealsStrip from "./components/DealsStrip";
import Testimonials from "./components/Testimonials";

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
        <Route path="/stats" element={<Stats />} />{" "}
        <Route path="/apppromo" element={<AppPromo />} />{" "}
        <Route path="/deals" element={<DealsStrip />} />{" "}
        <Route path="/testimonials" element={<Testimonials />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
