import AboutUs from "@/components/home/about-us";
import ClientOpinions from "@/components/home/client-opinions";
import Hero from "@/components/home/hero";
import OurHeadquarters from "@/components/home/our-headquarters";
import OursProducts from "@/components/home/ours-products";
import WhatWeCanOffer from "@/components/home/what-we-can-offer";

export async function generateMetadata({ params }) {
  const { locale } = params;

  // nextjs bug?
  if (locale == "sw.js") return;

  const messages = (await import(`../../../messages/${locale || "pl"}.json`))
    .default;

  return {
    title: messages["Navbar"].home + " | " + process.env.NEXT_PUBLIC_SITE_NAME,
    description: messages["Hero"].subtitle,
  };
}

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
