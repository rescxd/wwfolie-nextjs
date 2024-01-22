"use client";

import Image, { StaticImageData } from "next/image";

import { Link } from "@/navigation";
import { useTranslations } from "next-intl";

import img1 from "@/media/ldpe-packaging/img1.png";
import img2 from "@/media/ldpe-packaging/img2.png";
import img3 from "@/media/ldpe-packaging/img3.png";
import img4 from "@/media/ldpe-packaging/img4.png";
import img5 from "@/media/ldpe-packaging/img5.png";

type RawItem = {
  title: string;
  list: string[];
};

type Item = {
  img: StaticImageData;
} & RawItem;

const Details: React.FC = () => {
  const t = useTranslations("Ldpe-page");

  const rawItems: RawItem[] = t.raw("items") || [];

  const items: Item[] = [
    {
      img: img1,
      ...rawItems[0],
    },
    {
      img: img2,
      ...rawItems[1],
    },
    {
      img: img3,
      ...rawItems[2],
    },
    {
      img: img4,
      ...rawItems[3],
    },
    {
      img: img5,
      ...rawItems[4],
    },
  ];

  return (
    <section id="details">
      <div className="container mx-auto h-full px-8 pb-48 pt-44">
        <div className="grid items-center gap-x-[100px] gap-y-[163px] lg:grid-cols-2 lg:grid-rows-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-3 items-center gap-[35px] lg:gap-[50px]"
            >
              <div className="aspect-auto w-full max-w-[115px]">
                <Image
                  src={item.img}
                  alt={item.title}
                  className="h-full w-full"
                />
              </div>
              <div className="col-span-2 grid w-full gap-[30px]">
                <h1 className="text-[18px] font-semibold text-[#1C1C1C]/90 lg:text-[25px]">
                  {item.title}
                </h1>
                <div className="grid gap-[15px] text-[15px] font-medium leading-7 text-[#1C1C1C]/80 lg:text-base">
                  {item.list.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="flex flex-col items-center justify-center gap-[30px] text-center lg:grid lg:items-start lg:justify-normal lg:text-left">
            <h1 className="text-[18px] font-semibold text-[#1C1C1C]/90 lg:text-[25px]">
              {t("not-found")}
            </h1>
            <Link
              href="/contact-us"
              className="w-fit rounded-[5px] bg-[#0066A8] px-5 py-6 transition-all hover:bg-[#2C89C4] active:bg-[#005287] lg:px-9"
            >
              <p className="text-[15px] font-semibold leading-6 text-[#FFFFFF] lg:text-[18px]">
                {t("contact-us")}
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Details;
