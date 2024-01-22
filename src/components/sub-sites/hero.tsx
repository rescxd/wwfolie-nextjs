import { Link } from "@/navigation";
import Image, { StaticImageData } from "next/image";

import checkIconSVG from "@/media/check-icon.svg";
import { useTranslations } from "next-intl";

interface HeroProps {
  title: string;
  desc: string;
  img: StaticImageData;
  features?: string[];
}

const Hero: React.FC<HeroProps> = ({ title, desc, img, features }) => {
  const t = useTranslations("Global");

  return (
    <section id="home">
      <div className="container mx-auto h-full px-8 pt-48 lg:pt-56">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-[132px]">
          <div className="flex items-center justify-center lg:block">
            <Image src={img} alt={desc} width={650} />
          </div>
          <div className="grid items-center justify-center gap-12 lg:items-start lg:justify-normal">
            <h1 className="text-center text-[25px] font-semibold leading-8 text-[#1C1C1C] md:text-[35px] lg:text-left lg:text-[40px] lg:leading-[52px]">
              {title}
            </h1>
            <p className="text-center text-[15px] font-medium leading-7 text-[#1C1C1C]/80 lg:text-left lg:text-base">
              {desc}
            </p>
            {features && (
              <div className="grid items-center justify-center gap-[30px] lg:items-start lg:justify-normal">
                {features.map((item, index) => (
                  <div key={index} className="inline-flex items-center">
                    <Image
                      src={checkIconSVG}
                      alt="check-icon"
                      width={26}
                      height={26}
                    />

                    <span className="ml-5 w-[200px] text-left text-[15px] font-semibold leading-8 text-[#1C1C1C]/80 lg:w-full lg:text-[18px]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <div className="flex w-full items-center justify-center lg:justify-normal">
              <Link
                href="/contact-us"
                className="w-fit rounded-[5px] bg-[#0066A8] px-5 py-6 transition-all hover:bg-[#2C89C4] active:bg-[#005287] lg:px-9"
              >
                <p className="text-[15px] font-semibold leading-6 text-[#FFFFFF] lg:text-[18px]">
                  {t("make-order")}
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
