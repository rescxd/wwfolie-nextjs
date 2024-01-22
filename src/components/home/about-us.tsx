"use client";

import { Link } from "@/navigation";
import Image from "next/image";

import checkIconSVG from "@/media/check-icon.svg";
import img from "@/media/img3.png";
import { useTranslations } from "next-intl";

const AboutUs: React.FC = () => {
  const aboutUsTranslations = useTranslations("About-us");

  const aboutUs = {
    list: [
      aboutUsTranslations("great-experience"),
      aboutUsTranslations("many-satisfied-customers"),
      aboutUsTranslations("several-hundred-completed-projects"),
    ],
  };

  return (
    <section id="about-us" className="container mx-auto h-full px-8 pt-14">
      <div className="grid grid-rows-2 items-center gap-[50px] lg:grid-cols-2 lg:grid-rows-none lg:items-start lg:gap-[120px]">
        <div className="row-span-3 flex aspect-auto h-full w-full items-center justify-center lg:row-span-1">
          <Image src={img} alt="world-men" />
        </div>
        <div className="flex items-end justify-end lg:mt-16">
          <div className="grid gap-12 text-center lg:w-[540px] lg:text-left">
            <h1
              dangerouslySetInnerHTML={{
                __html: aboutUsTranslations("title"),
              }}
              className="text-[25px] font-semibold leading-8 text-[#1C1C1C] md:text-[35px] lg:text-[40px] lg:leading-[52px]"
            />
            <p className="text-[15px] font-medium leading-7 text-[#1C1C1C]/80 lg:text-base">
              {aboutUsTranslations("subtitle")}
            </p>

            <div className="grid items-center justify-center gap-[30px] lg:items-start lg:justify-normal">
              {aboutUs.list.map((item, index) => (
                <div key={index} className="inline-flex items-center">
                  <Image
                    src={checkIconSVG}
                    alt="check-icon"
                    width={26}
                    height={26}
                  />

                  <span className="ml-5 text-left text-[15px] font-semibold leading-8 text-[#1C1C1C]/80 lg:text-[18px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex w-full justify-center lg:justify-start">
              <Link
                href="/#opinions"
                className="w-fit rounded-[5px] bg-[#0066A8] px-9 py-6 transition-all hover:bg-[#2C89C4] active:bg-[#005287]"
              >
                <p className="text-[15px] font-semibold text-[#FFFFFF] lg:text-[18px]">
                  {aboutUsTranslations("clients-opinions")}
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
