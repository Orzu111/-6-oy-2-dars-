import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuickOrder from "./components/QuickOrder";
import Testimonials from "./components/Testimonials";
import PromoBanner from "./components/PromoBanner";
import FAQ from "./components/Faq";

import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <QuickOrder />
      <Testimonials />
      <PromoBanner />
      <FAQ />
      <Footer/>
    </div>
  );
};

export default App;
