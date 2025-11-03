import { Navbar } from "./components/Navbar";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Shop } from "./pages/shop";
import { Hero } from "./components/Hero";
import { FeaturedProducts } from "./components/FeaturedProducts";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <FeaturedProducts />
            </>
          }
        />

        {/* Shop Page */}
        <Route path="/shop" element={<Shop />} />
      </Routes>
    </>
  );
};

export default App;
