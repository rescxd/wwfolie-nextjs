import Details from "@/components/sub-sites/flexographic-printing/details";
import Hero from "@/components/sub-sites/hero";

import img from "@/media/img2.png";

const FlexographicPrinting: React.FC = () => {
  return (
    <>
      <Hero
        title="Nadruk fleksograficzny"
        desc="W ramach prowadzonej działalności posiadamy dwie drukarki fleksograficzne."
        img={img}
        features={[
          "Drukarka fleksograficzna 4-kolorowa",
          "Drukarka fleksograficzna 6-kolorowa",
        ]}
      />
      <Details />
    </>
  );
};

export default FlexographicPrinting;
