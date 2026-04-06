import React from "react";
import Hero from "./Hero";
import Brokerage from "./Brokerage";
import OpenAccount from "../OpenAccount";
import Pricing from "../home/Pricing";

function PricingPage() {
  return (
    <>
      <Hero />
       <Pricing />
      <OpenAccount />
      <Brokerage />
    </>
  );
}

export default PricingPage;
