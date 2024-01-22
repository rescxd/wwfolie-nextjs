"use client";

import { Link } from "@/navigation";
import Image from "next/image";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import brykiet from "@/media/products/brykiet.png";
import materialySypkie from "@/media/products/materialy-sypkie.png";
import nawozySztuczne from "@/media/products/nawozy-sztuczne.png";
import pellet from "@/media/products/pellet.png";
import wegiel from "@/media/products/wegiel.png";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const OursProducts: React.FC = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const currentPath = usePathname();
  const oursProductsTranslations = useTranslations("Ours-products");

  useEffect(() => {
    if (!api) {
      return;
    }

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const products = [
    {
      img: wegiel,
      name: oursProductsTranslations("coal"),
    },
    {
      img: brykiet,
      name: oursProductsTranslations("briquette"),
    },
    {
      img: pellet,
      name: oursProductsTranslations("pellet"),
    },
    {
      img: nawozySztuczne,
      name: oursProductsTranslations("fertilizers"),
    },
    {
      img: materialySypkie,
      name: oursProductsTranslations("loose-materials"),
    },
  ];

  return (
    <>
      <section className="container mx-auto h-full px-8 pt-36">
        <div className="grid-cols-2 items-center lg:grid">
          <div className="hidden justify-start lg:flex">
            <Link href="/contact-us" className="group inline-flex items-center">
              <span className="mr-6 text-[18px] font-semibold text-[#1C1C1C]/80">
                {oursProductsTranslations("do-you-have-a-question")}
              </span>
              <svg
                width="41"
                height="41"
                viewBox="0 0 41 41"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="20.5"
                  cy="20.5"
                  r="20.5"
                  fill="#0066A8"
                  className="transition-all group-hover:fill-[#2C89C4] group-active:fill-[#005287]"
                />
                <path
                  d="M26.9986 16.0526C27.0276 15.501 26.6041 15.0304 26.0526 15.0014L17.065 14.5284C16.5135 14.4993 16.0428 14.9229 16.0138 15.4744C15.9848 16.0259 16.4084 16.4966 16.9599 16.5256L24.9488 16.9461L24.5284 24.935C24.4993 25.4865 24.9229 25.9572 25.4744 25.9862C26.0259 26.0152 26.4966 25.5916 26.5256 25.0401L26.9986 16.0526ZM16.669 25.7433L26.669 16.7433L25.331 15.2567L15.331 24.2567L16.669 25.7433Z"
                  fill="white"
                />
              </svg>
            </Link>
          </div>
          <div className="flex justify-center text-center lg:justify-end lg:text-left">
            <h1
              dangerouslySetInnerHTML={{
                __html: oursProductsTranslations("title"),
              }}
              className="text-[25px] font-semibold leading-8 text-[#1C1C1C] md:text-[35px] lg:text-[40px] lg:leading-[52px]"
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto h-full px-8 pt-12 lg:pt-20">
        <div className="flex w-full flex-col lg:hidden">
          <Carousel
            opts={{
              align: "center",
              loop: false,
            }}
            setApi={setApi}
          >
            <CarouselContent className="mx-auto w-full">
              {products.map((product, index) => (
                <CarouselItem
                  key={index}
                  className={`w-full !pl-0 ${index != current && "opacity-50 transition-all"}`}
                >
                  <div
                    key={index}
                    className="grid items-center justify-center gap-12"
                  >
                    <Image src={product.img} alt={product.name} />
                    <p className="text-center text-[18px] font-semibold leading-8">
                      {product.name}
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="mt-12 flex items-center justify-center">
            {Array.from({ length: products.length }).map((_, index) => (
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
        <div className="hidden grid-cols-5 items-center gap-[122px] lg:grid">
          {products.map((product, index) => (
            <div
              key={index}
              className="grid items-center justify-center gap-12"
            >
              <Image
                src={product.img}
                alt={product.name}
                quality={100}
                className="min-h-[169px]"
              />
              <p className="text-center text-[18px] font-semibold leading-8">
                {product.name}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default OursProducts;
