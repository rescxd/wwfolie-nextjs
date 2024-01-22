"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DropdownMenuItem } from "@radix-ui/react-dropdown-menu";

import daIcon from "@/media/flags/da.svg";
import deIcon from "@/media/flags/de.svg";
import enIcon from "@/media/flags/en.svg";
import itIcon from "@/media/flags/it.svg";
import ltIcon from "@/media/flags/lt.svg";
import plIcon from "@/media/flags/pl.svg";
import svIcon from "@/media/flags/sv.svg";
import ukIcon from "@/media/flags/uk.svg";

import { usePathname, useRouter } from "@/navigation";
import Image from "next/image";
import { usePathname as useOriginalPath } from "next/navigation";
import { useEffect, useState } from "react";

const locales = [
  {
    name: "Polski",
    locale: "pl",
    icon: plIcon,
  },
  {
    name: "English",
    locale: "en",
    icon: enIcon,
  },
  {
    name: "Dansk",
    locale: "da",
    icon: daIcon,
  },
  {
    name: "Deutsch",
    locale: "de",
    icon: deIcon,
  },
  {
    name: "Italiano",
    locale: "it",
    icon: itIcon,
  },
  {
    name: "Lietuvių",
    locale: "lt",
    icon: ltIcon,
  },
  {
    name: "Svenska",
    locale: "sv",
    icon: svIcon,
  },
  {
    name: "українська",
    locale: "uk",
    icon: ukIcon,
  },
];

const ChangeLanguage: React.FC = () => {
  const router = useRouter();
  const [currentLocaleData, setCurrentLocaleData] = useState({} as any);

  const pathname = usePathname();
  const originalPathname = useOriginalPath();

  useEffect(() => {
    const currentLocaleData = locales.find(
      (locale) => locale.locale === originalPathname.split("/")[1],
    );
    setCurrentLocaleData(currentLocaleData);
  }, [originalPathname]);

  const changeLanguage = (locale: string) => {
    router.push(pathname, { locale });
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <div className="!focus-none mr-9 flex items-center justify-center !outline-none">
          {currentLocaleData && (
            <div className="group inline-flex cursor-pointer items-center gap-[10px]">
              <Image
                src={currentLocaleData.icon}
                alt={currentLocaleData.name}
              />
              <p className="hidden font-medium uppercase text-[#202430]/70 transition-all group-hover:text-[#1C1C1C] group-active:text-[#1C1C1C]/50 lg:block lg:font-semibold">
                {currentLocaleData.locale}
              </p>
              <p className="block font-semibold text-[#1C1C1C]/80 transition-all group-hover:text-[#1C1C1C] group-active:text-[#1C1C1C]/50 lg:hidden lg:font-semibold">
                {currentLocaleData.name}
              </p>
              <svg
                width="8"
                height="6"
                viewBox="0 0 8 6"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.88439 5.18369C3.28125 5.62111 3.96875 5.62111 4.36561 5.18369L6.87126 2.42193C7.45427 1.77933 6.99831 0.75 6.13064 0.75H1.11936C0.251692 0.75 -0.204268 1.77933 0.378745 2.42193L2.88439 5.18369Z"
                  fill="#202430"
                  fillOpacity="0.7"
                  className="transition-all group-hover:fill-[#1C1C1C] group-active:fill-[#1C1C1C]/50"
                />
              </svg>
            </div>
          )}
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="ml-7 grid rounded-[20px] py-8 pl-8 pr-10 lg:ml-0 lg:mt-6">
        {locales.map((locale, index) => (
          <DropdownMenuItem
            key={index}
            asChild
            className="!focus:outline-none inline-flex items-start justify-start gap-[10px] rounded-xl py-1 !outline-none transition-all hover:bg-[#fafafa] lg:py-3"
          >
            <button
              onClick={() => changeLanguage(locale.locale)}
              className="inline-flex items-center"
            >
              <Image src={locale.icon} alt={locale.name} />
              <span className="font-medium text-[#1C1C1C] ">{locale.name}</span>
            </button>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ChangeLanguage;
