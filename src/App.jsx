import React from "react";
import Hero from "./components/hero.jsx";
import Navbar from "./components/navbar";
import QuickOrder from "./components/QuickOrder";
import Testimonials from "./components/Testimonials";
import PromoBanner from "./components/PromoBanner";
import FAQ from "./components/FAQ";
import Footer from "./components/footer.jsx";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <QuickOrder />
      <Testimonials />
      <PromoBanner />
      <FAQ/>
      <Footer />
    </div>
  );
};

export default App;
