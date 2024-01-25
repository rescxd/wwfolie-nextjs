import Details from "@/components/sub-sites/flexographic-printing/details";
import Hero from "@/components/sub-sites/hero";

import img from "@/media/nadruk.jpg";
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
      messages["What-we-can-offer"].offers[1].title +
      " | " +
      process.env.NEXT_PUBLIC_SITE_NAME,
    description: messages["What-we-can-offer"].offers[1].description,
  };
}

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
