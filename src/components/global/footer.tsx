"use client";

import Image from "next/image";

import logo from "@/media/logo.svg";
import { Link } from "@/navigation";
import { useTranslations } from "next-intl";

const Footer: React.FC = () => {
  const footerTranslation = useTranslations("Footer");
  const navbarTranslation = useTranslations("Navbar");

  return (
    <footer className={`bg-[#1C1C1C] pb-12 text-white/85`}>
      <div className="container mx-auto px-8 pt-24">
        <div className="grid grid-rows-4 justify-center lg:mb-16 lg:grid-cols-12 lg:grid-rows-none">
          <div className="rows-span-2 lg:col-span-6">
            <div className="mb-8 flex items-center justify-center gap-5 pt-8 text-lg font-semibold leading-none text-[#fafafa] lg:justify-normal lg:pt-0">
              <Image
                src={logo}
                alt="wwfolie logo"
                className="h-11 w-auto -translate-y-1 brightness-0 invert filter"
              />
              <span className="text-2xl font-semibold">
                W&W Folie Sp. z o.o.
              </span>
            </div>
            <p
              className="mb-6 text-center text-[15px] text-white/50 md:text-base lg:text-left"
              dangerouslySetInnerHTML={{
                __html: footerTranslation("description"),
              }}
            />
          </div>
          <div className="flex flex-col items-center pt-16 text-center text-[15px] md:text-base lg:col-span-2 lg:block lg:pt-0 lg:text-left">
            <h2 className="mb-4 text-[20px] font-semibold">
              {footerTranslation("company")}
            </h2>
            <ul className="space-y-2 text-white/50">
              <li>
                <Link href="/#about-us">{navbarTranslation("about-us")}</Link>
              </li>
              <li>
                <Link href="/#offer">{navbarTranslation("offer")}</Link>
              </li>
              <li>
                <Link href="/#find-us">{navbarTranslation("find-us")}</Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-center pt-16 text-center text-[15px] md:text-base lg:col-span-2 lg:block lg:pt-0 lg:text-left">
            <h2 className="mb-4 text-[20px] font-semibold">
              {footerTranslation("company-data")}
            </h2>
            <ul className="space-y-2 text-white/50">
              <li>W&W Folie Sp. z o.o.</li>
              <li>NIP: 5562283684</li>
              <li>REGON: 093175939</li>
              <li>KRS: 0001052012</li>
            </ul>
          </div>
          <div className="flex flex-col items-center pt-16 text-center text-[15px] md:text-base lg:col-span-4 lg:block lg:pt-0 lg:text-left xl:col-span-2">
            <h2 className="mb-4 text-[20px] font-semibold">
              {navbarTranslation("contact")}
            </h2>
            <ul className="space-y-2 text-white/50">
              <li>
                <a href="mailto: biuro@wwfolie.pl">biuro@wwfolie.pl</a>
              </li>
              <li>
                <a href="tel: +48728587446">+48 72 85 87 446</a>
              </li>
              <li>
                <a href="tel: 52 352 75 03">52 352 75 03</a>
              </li>
            </ul>
          </div>
        </div>
        <hr className="mb-12 border-white/20" />
        <div className="flex flex-col items-center text-sm lg:flex-row lg:items-start lg:justify-between">
          <div className="flex gap-12">
            <p className="text-center font-medium text-[#FFFFFF]/85 lg:text-left">
              &copy; Copyright {new Date().getFullYear()} W&W Folie Sp. z o.o.
              All Rights Reserved.
            </p>
          </div>
          <div className="mt-5 flex gap-6 text-sm lg:mt-0">
            <p className="font-medium text-[#FFFFFF]/50">
              {footerTranslation("page-made-by")}
              <span>
                <Link
                  href="https://weberry.net"
                  className="font-semibold text-[#FFFFFF]/70 underline"
                >
                  weberry.net
                </Link>
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
