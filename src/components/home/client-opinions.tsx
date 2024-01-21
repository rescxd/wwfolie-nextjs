"use client";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import avatar from "@/media/clients/avatar.png";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";

const ClientOpinions: React.FC = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const oursClientsTranslation = useTranslations("Ours-clients");

  useEffect(() => {
    if (!api) {
      return;
    }

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const opinions = [
    {
      avatar: avatar,
      name: "Adam Ciechorski",
      company: oursClientsTranslation("flexographic"),
      opinion:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ac feugiat quam. Nulla aliquet, urna ac imperdiet hendrerit, metus. Lorem ipsum dolor sit.",
    },
    {
      avatar: avatar,
      name: "Adam Ciechorski",
      company: oursClientsTranslation("ldpe"),
      opinion:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ac feugiat quam. Nulla aliquet, urna ac imperdiet hendrerit, metus. Lorem ipsum dolor sit.",
    },
    {
      avatar: avatar,
      name: "Adam Ciechorski",
      company: oursClientsTranslation("flexographic"),
      opinion:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ac feugiat quam. Nulla aliquet, urna ac imperdiet hendrerit, metus. Lorem ipsum dolor sit.",
    },
    {
      avatar: avatar,
      name: "Adam Ciechorski",
      company: oursClientsTranslation("flexographic"),
      opinion:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ac feugiat quam. Nulla aliquet, urna ac imperdiet hendrerit, metus. Lorem ipsum dolor sit.",
    },
    {
      avatar: avatar,
      name: "Adam Ciechorski",
      company: oursClientsTranslation("ldpe"),
      opinion:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ac feugiat quam. Nulla aliquet, urna ac imperdiet hendrerit, metus. Lorem ipsum dolor sit.",
    },
    {
      avatar: avatar,
      name: "Adam Ciechorski",
      company: oursClientsTranslation("ldpe"),
      opinion:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ac feugiat quam. Nulla aliquet, urna ac imperdiet hendrerit, metus. Lorem ipsum dolor sit.",
    },
  ];

  return (
    <div id="opinions">
      <section className="container mx-auto h-full px-8 pt-48">
        <div className="grid-cols-2 items-center lg:grid">
          <div className="flex justify-center text-center lg:justify-start lg:text-left">
            <h1
              dangerouslySetInnerHTML={{
                __html: oursClientsTranslation("title"),
              }}
              className="text-[25px] font-semibold leading-8 text-[#1C1C1C] md:text-[35px] lg:text-[40px] lg:leading-[52px]"
            />
          </div>
          <div className="hidden justify-end lg:flex">
            <div className="inline-flex items-center gap-7">
              <button
                onClick={() => {
                  if (api?.canScrollPrev) {
                    api.scrollPrev();
                  }
                }}
              >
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
                    r="19.75"
                    stroke="#1C1C1C"
                    strokeOpacity="0.2"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M11.137 18.8827C10.7465 19.2733 10.7465 19.9064 11.137 20.297L17.501 26.6609C17.8915 27.0514 18.5247 27.0514 18.9152 26.6609C19.3057 26.2704 19.3057 25.6372 18.9152 25.2467L13.2584 19.5898L18.9152 13.933C19.3057 13.5425 19.3057 12.9093 18.9152 12.5188C18.5247 12.1283 17.8915 12.1283 17.501 12.5188L11.137 18.8827ZM28.2441 18.5898L11.8441 18.5898V20.5898L28.2441 20.5898V18.5898Z"
                    fill="#1C1C1C"
                    fillOpacity="0.5"
                  />
                </svg>
              </button>

              <button
                onClick={() => {
                  if (api?.canScrollNext) {
                    api.scrollNext();
                  }
                }}
              >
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
                    r="19.75"
                    transform="matrix(-1 0 0 1 41 0)"
                    stroke="#1C1C1C"
                    strokeOpacity="0.2"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M28.9519 20.297C29.3424 19.9064 29.3424 19.2733 28.9519 18.8827L22.5879 12.5188C22.1974 12.1283 21.5642 12.1283 21.1737 12.5188C20.7832 12.9093 20.7832 13.5425 21.1737 13.933L26.8305 19.5898L21.1737 25.2467C20.7832 25.6372 20.7832 26.2704 21.1737 26.6609C21.5642 27.0514 22.1974 27.0514 22.5879 26.6609L28.9519 20.297ZM12.7559 20.5898L28.2447 20.5898L28.2447 18.5898L12.7559 18.5898L12.7559 20.5898Z"
                    fill="#1C1C1C"
                    fillOpacity="0.5"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto h-full px-8 pt-12 lg:pt-20">
        <div className="flex w-full flex-col">
          <Carousel
            opts={{
              align: "center",
              loop: false,
            }}
            setApi={setApi}
          >
            <CarouselContent className="mx-auto w-full">
              {opinions.map((opinion, index) => (
                <CarouselItem
                  key={index}
                  className={`w-full px-4 lg:basis-1/3 ${index != current && "opacity-50 transition-all lg:opacity-100"}`}
                >
                  <div
                    key={index}
                    className="rounded-[30px] border border-[#1C1C1C]/20"
                  >
                    <div className="grid gap-8 px-10 pb-16 pt-7">
                      <div className="flex items-center">
                        <Image src={opinion.avatar} alt="avatar" />
                        <div className="ml-7">
                          <p className="text-xl font-semibold text-[#1C1C1C]/85">
                            {opinion.name}
                          </p>
                          <p className="font-medium text-[#1C1C1C]/70">
                            {opinion.company}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="font-medium leading-7 text-[#1C1C1C]/80">
                          {opinion.opinion}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="mt-12 flex items-center justify-center lg:hidden">
            {Array.from({ length: opinions.length }).map((_, index) => (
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
      </section>
    </div>
  );
};

export default ClientOpinions;
