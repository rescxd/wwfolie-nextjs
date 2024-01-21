import Hero from "@/components/sub-sites/hero";
import Details from "@/components/sub-sites/ldpe-packaging/details";

import img from "@/media/img1.png";
import { useTranslations } from "next-intl";

const LDPEPackaging: React.FC = () => {
  const t = useTranslations("Ldpe-page");

  return (
    <>
      <Hero title={t("title")} desc={t("desc")} img={img} />
      <Details />
    </>
  );
};

export default LDPEPackaging;
