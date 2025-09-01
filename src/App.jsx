import React from "react";
import ButtonGradient from "src/assets/assets/svg/ButtonGradient.jsx";
import Button from "./components/Button";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Collaboration from "./components/Collaboration";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>

      <div className="pt-[4.75rem] lg:pt-[5.35rem] overflow-hidden">
        {/* <Button className="mt-20">Something</Button> */}
        <Header></Header>
        <Hero></Hero>
        <Benefits></Benefits>
        <Collaboration></Collaboration>
        <Services></Services>
        <Pricing></Pricing>
        <Roadmap></Roadmap>
        <Footer></Footer>
      </div>
      <ButtonGradient />


    </div>
  );
}

