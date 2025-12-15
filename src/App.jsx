import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import StopCoding from "./components/StopCoding";
import AuthProfiles from "./components/AuthProfiles";
import Emails from "./components/Emails";
import Payments from "./components/Payments";
import Database from "./components/Database";
import SaveMoney from "./components/SaveMoney";
import AboutMe from "./components/AboutMe";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WordPressCMS from './components/WordPressCMS'

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-black1 w-full flex flex-col font-inter">
      <Header />
      <Hero />
      <Features />
      <StopCoding />
      <AuthProfiles />
      <Emails />
      <Payments />
      <Database />
      <WordPressCMS/>
      <SaveMoney />

      <div id="aboutme">
        <AboutMe />
      </div>

      <div id="pricing">
        <Pricing />
      </div>

      <Testimonials />

      <div id="faq">
        <FAQ />
      </div>

      <Footer />
    </div>
  );
}
export default App;
