import Hero from "@/components/sub-sites/hero";
import Details from "@/components/sub-sites/ldpe-packaging/details";

import img from "@/media/opakowania-foliowe.jpg";
import { useTranslations } from "next-intl";

export async function generateMetadata({ params }) {
  const { locale } = params;

  // nextjs bug?
  if (locale == "sw.js") return;

  const messages = (
    await import(`../../../../../messages/${locale || "pl"}.json`)
  ).default;

  return {
    title:
      messages["What-we-can-offer"].offers[0].title +
      " | " +
      process.env.NEXT_PUBLIC_SITE_NAME,
    description: messages["What-we-can-offer"].offers[0].description,
  };
}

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
