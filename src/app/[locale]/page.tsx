import AboutUs from "@/components/home/about-us";
import ClientOpinions from "@/components/home/client-opinions";
import Hero from "@/components/home/hero";
import OurHeadquarters from "@/components/home/our-headquarters";
import OursProducts from "@/components/home/ours-products";
import WhatWeCanOffer from "@/components/home/what-we-can-offer";

const Home = () => {
  return (
    <>
      <Hero />
      <AboutUs />
      <WhatWeCanOffer />
      <OursProducts />
      <ClientOpinions />
      <OurHeadquarters />
    </>
  );
};

export default Home;
