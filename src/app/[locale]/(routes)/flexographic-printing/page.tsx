import Details from "@/components/sub-sites/flexographic-printing/details";
import Hero from "@/components/sub-sites/hero";

import img from "@/media/img2.png";
import { useTranslations } from "next-intl";

const FlexographicPrinting: React.FC = () => {
  const t = useTranslations("Flexographic-page");
  const features: string[] = t.raw("features") || [];

  return (
    <>
      <Hero title={t("title")} desc={t("desc")} img={img} features={features} />
      <Details />
    </>
  );
};

export default FlexographicPrinting;
