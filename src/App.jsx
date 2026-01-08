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

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <IntroSection />
      <PrizePool/>
      <Rounds />
      <Timeline />
      <Sponsers />
      <ProblemStatements />
      <Clock />
      <Faq />
      <Footer />
    </>
  );
}
