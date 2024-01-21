"use client";

import checkIconSVG from "@/media/check-icon.svg";
import img1 from "@/media/img1.png";
import img2 from "@/media/img2.png";
import { useTranslations } from "next-intl";
import Image from "next/image";

import { Link } from "@/navigation";

const WhatWeCanOffer: React.FC = () => {
  const whatWeCanOfferTranslations = useTranslations("What-we-can-offer");
  const globalTranslations = useTranslations("Global");

  const offers = [
    {
      img: img1,
      alt: whatWeCanOfferTranslations("ldpe-packaging"),
      title: whatWeCanOfferTranslations("ldpe-packaging"),
      description: whatWeCanOfferTranslations("ldpe-packaging-description"),
      link: `/ldpe-packaging`,
      moreInfo: [
        {
          text: whatWeCanOfferTranslations("ldpe-short-desc-one"),
        },
        {
          text: whatWeCanOfferTranslations("ldpe-short-desc-two"),
        },
        {
          text: whatWeCanOfferTranslations("ldpe-short-desc-three"),
        },
      ],
    },
    {
      img: img2,
      alt: whatWeCanOfferTranslations("flexographic-printing"),
      title: whatWeCanOfferTranslations("flexographic-printing"),
      description: whatWeCanOfferTranslations(
        "flexographic-printing-description",
      ),
      link: `/flexographic-printing`,
      moreInfo: [
        {
          text: whatWeCanOfferTranslations("flexographic-short-desc-one"),
        },
        {
          text: whatWeCanOfferTranslations("flexographic-short-desc-two"),
        },
        {
          text: whatWeCanOfferTranslations("flexographic-short-desc-three"),
        },
      ],
    },
  ];

  return (
    <div id="offer">
      <section className="container mx-auto h-full px-8 pt-36">
        <div className="grid grid-cols-none items-center lg:grid-cols-2">
          <div className="flex justify-center text-center lg:justify-start lg:text-left">
            <h1
              dangerouslySetInnerHTML={{
                __html: whatWeCanOfferTranslations("title"),
              }}
              className="text-[25px] font-semibold leading-8 text-[#1C1C1C] md:text-[35px] lg:text-[40px] lg:leading-[52px]"
            />
          </div>
          <div className="hidden justify-end lg:flex">
            <Link href="/contact-us" className="inline-flex items-center">
              <span className="mr-6 text-[18px] font-semibold text-[#1C1C1C]/80">
                {globalTranslations("learn-more")}
              </span>
              <svg
                width="41"
                height="41"
                viewBox="0 0 41 41"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="20.5" cy="20.5" r="20.5" fill="#0066A8" />
                <path
                  d="M26.9986 16.0526C27.0276 15.501 26.6041 15.0304 26.0526 15.0014L17.065 14.5284C16.5135 14.4993 16.0428 14.9229 16.0138 15.4744C15.9848 16.0259 16.4084 16.4966 16.9599 16.5256L24.9488 16.9461L24.5284 24.935C24.4993 25.4865 24.9229 25.9572 25.4744 25.9862C26.0259 26.0152 26.4966 25.5916 26.5256 25.0401L26.9986 16.0526ZM16.669 25.7433L26.669 16.7433L25.331 15.2567L15.331 24.2567L16.669 25.7433Z"
                  fill="white"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto h-full px-8 pt-20">
        <div className="grid grid-rows-2 gap-[50px] lg:grid-cols-2 lg:grid-rows-none lg:gap-[136px]">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="rounded-[40px] border border-[#1C1C1C]/20 p-6 lg:p-10"
            >
              <Image
                src={offer.img}
                alt="img1"
                className="aspect-auto h-fit w-full"
              />
              <div className="mt-12 flex w-full flex-col justify-center text-center">
                <p className="text-xl font-semibold text-[#1C1C1C]/90 lg:text-[25px]">
                  {offer.title}
                </p>
                <p className="mt-9 text-[15px] font-medium leading-7 text-[#1C1C1C]/80 lg:text-base">
                  {offer.description}
                </p>
                <Link
                  href={offer.link}
                  className="mt-12 rounded-[5px] bg-[#0066A8] px-9 py-6 lg:mt-14"
                >
                  <p className="text-[15px] font-semibold text-[#FFFFFF] lg:text-[18px]">
                    {whatWeCanOfferTranslations("i-choose-this-offer")}
                  </p>
                </Link>

                <div className="mt-12 grid gap-[30px]">
                  {offer.moreInfo.map((info, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center text-left"
                    >
                      <Image src={checkIconSVG} alt="check-icon" />
                      <span className="ml-5 text-[15px] font-medium leading-7 text-[#1C1C1C]/80 lg:text-base">
                        {info.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <Link
          href="/contact-us"
          className="mt-[50px] inline-flex h-fit w-full items-center justify-center lg:hidden"
        >
          <span className="mr-6 text-[18px] font-semibold text-[#1C1C1C]/80">
            {globalTranslations("learn-more")}
          </span>
          <svg
            width="41"
            height="41"
            viewBox="0 0 41 41"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="20.5" cy="20.5" r="20.5" fill="#0066A8" />
            <path
              d="M26.9986 16.0526C27.0276 15.501 26.6041 15.0304 26.0526 15.0014L17.065 14.5284C16.5135 14.4993 16.0428 14.9229 16.0138 15.4744C15.9848 16.0259 16.4084 16.4966 16.9599 16.5256L24.9488 16.9461L24.5284 24.935C24.4993 25.4865 24.9229 25.9572 25.4744 25.9862C26.0259 26.0152 26.4966 25.5916 26.5256 25.0401L26.9986 16.0526ZM16.669 25.7433L26.669 16.7433L25.331 15.2567L15.331 24.2567L16.669 25.7433Z"
              fill="white"
            />
          </svg>
        </Link>
      </section>
    </div>
  );
};

export default WhatWeCanOffer;
