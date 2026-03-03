import React, { useState } from 'react';
import './App.css';

import Navbar from "./Navbar";
import Hero from "./Hero";
import IntroSection from "./IntroSection";
import Sponsers from "./sponsers/Sponsers";
import Rounds from "./Rounds/Round";
import Timeline from "./Timeline/Timeline";
import ProblemStatements from "./Timeline/ProblemStatements";
import Clock from "./Timer/Clock";
import Faq from "./faq/Faq";
import Footer from "./footer/Footer";
import PrizePool from "./Prize/PrizePool";
import Collab from "./collab/collaborations";
import Aboutus from "./Aboutus/aboutus";


function App() {
  // State to control the visibility of the pop-up. 
  // Set to true so it appears immediately on load.
  const [isOpen, setIsOpen] = useState(true);

  const whatsappLink = "https://chat.whatsapp.com/GXcnujyt8SUFneSozz1RlD?mode=gi_t";

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div className="App">
      <>
        <Navbar />
        <Hero />
        <IntroSection />
        <Clock />
        <PrizePool/>
        <Sponsers />
        <Rounds />
        <Collab/>
        <Timeline />
        <ProblemStatements />
        <Aboutus/>
        <Faq />
        <Footer />
      </>
    </div>
  );
}

export default App;