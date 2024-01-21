import Hero from "@/components/sub-sites/hero";
import Details from "@/components/sub-sites/ldpe-packaging/details";

import img from "@/media/img1.png";
const LDPEPackaging: React.FC = () => {
  return (
    <>
      <Hero
        title="Opakowania LDPE"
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

export default LDPEPackaging;
