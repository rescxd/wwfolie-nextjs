"use client";

import { Link } from "@/navigation";
import Image from "next/image";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import folia from "@/media/folia.png";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const Hero: React.FC = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const globalTranslations = useTranslations("Global");
  const heroTranslations = useTranslations("Hero");

  useEffect(() => {
    if (!api) {
      return;
    }

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const items = [
    {
      title: "12",
      subtitle: heroTranslations("years-of-experience") || "",
    },
    {
      title: "250+",
      subtitle: heroTranslations("satisfied-clients") || "",
    },
    {
      title: "1500+",
      subtitle: heroTranslations("completed-packages") || "",
    },
  ];

  return (
    <section id="home" className="min-h-screen bg-[#F7F7F7]">
      <div className="container mx-auto h-full px-8 pb-24 pt-48 lg:pt-56">
        <div className="grid items-center gap-[100px] lg:grid-cols-2">
          <div className="grid place-items-center text-center md:block md:text-left">
            <h1
              dangerouslySetInnerHTML={{
                __html: heroTranslations("title"),
              }}
              className="w-full text-[35px] font-semibold leading-[52px] text-[#1C1C1C] md:text-4xl md:leading-[78px] lg:text-6xl lg:leading-[78px]"
            />
            <p className="mt-12 text-[15px] font-medium leading-7 text-[#1C1C1C]/80 sm:text-[18px] sm:leading-8">
              Lorem{" "}
              <span className="font-semibold text-[#1C1C1C]">ipsum dolor</span>{" "}
              sit amet, consectetur adipiscing elit. Vivamus ac feugiat quam.{" "}
              <span className="font-semibold text-[#1C1C1C]">
                Nulla aliquet, urna
              </span>{" "}
              ac imperdiet{" "}
              <span className="font-semibold text-[#1C1C1C]">hendrerit</span>,
              metus.
            </p>

            <div className="mt-[70px] inline-flex md:mt-20">
              <Link
                href="/#offer"
                className="rounded-[5px] bg-[#0066A8] px-5 py-6 lg:px-9"
              >
                <p className="text-[15px] font-semibold leading-6 text-[#FFFFFF] lg:text-[18px]">
                  {heroTranslations("choose-offer")}
                </p>
              </Link>
              <Link href="/contact-us" className="px-5 py-6 lg:px-9">
                <p className="text-[15px] font-semibold leading-6 text-[#1C1C1C]/70 lg:text-[18px]">
                  {globalTranslations("learn-more")}
                </p>
              </Link>
            </div>
          </div>

          <div className="hidden justify-end lg:flex">
            <Image src={folia} alt="folia" className="rounded-[20px]" />
          </div>
        </div>
        <div className="mt-24 flex w-full flex-col lg:hidden">
          <Carousel
            opts={{
              align: "start",
              loop: false,
            }}
            setApi={setApi}
          >
            <CarouselContent className="w-full">
              {items.map((item, index) => (
                <CarouselItem
                  key={index}
                  className={`basis-10/12 sm:basis-3/4 md:basis-2/3 ${index != current && "opacity-50 transition-all"}`}
                >
                  <div className="inline-flex w-full items-center justify-start">
                    <h1 className="text-4xl font-semibold leading-[78px] text-[#1C1C1C]">
                      {item.title}
                    </h1>
                    <span
                      className="ml-7 text-sm font-medium leading-7 text-[#1C1C1C]"
                      dangerouslySetInnerHTML={{
                        __html: item.subtitle,
                      }}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="mt-12 flex items-center justify-center">
            {Array.from({ length: items.length }).map((_, index) => (
              <svg
                key={index}
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                className="mx-[10px]"
              >
                <circle
                  cx="5"
                  cy="5"
                  r="5"
                  className="transition-all"
                  fill={index != current ? "#1C1C1C33" : "1C1C1C"}
                />
              </svg>
            ))}
          </div>
        </div>
        <div className="hidden w-full grid-cols-3 pt-36 lg:grid">
          {items.map((item, index) => (
            <div key={index} className="inline-flex items-center justify-start">
              <h1 className="text-6xl font-semibold leading-[78px] text-[#1C1C1C]">
                {item.title}
              </h1>
              <span
                className="ml-7 text-[18px] font-medium leading-7 text-[#1C1C1C]/80"
                dangerouslySetInnerHTML={{
                  __html: item.subtitle,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
