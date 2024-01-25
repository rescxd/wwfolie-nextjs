"use client";

import { Link, usePathname } from "@/navigation";

import logo from "@/media/logo.svg";
import { Bars3CenterLeftIcon } from "@heroicons/react/24/outline";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import ChangeLanguage from "./navbar/change-language";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const currentPath = usePathname();

  const navbarTranslations = useTranslations("Navbar");

  useEffect(() => {
    addEventListener("scroll", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScroll = () => {
    if (window.scrollY > 0) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  const navbarLinks = [
    {
      name: navbarTranslations("home"),
      href: "/",
    },
    {
      name: navbarTranslations("about-us"),
      href: "/#about-us",
    },
    {
      name: navbarTranslations("offer"),
      href: "/#offer",
    },
    {
      name: navbarTranslations("opinions"),
      href: "/#opinions",
    },
    {
      name: navbarTranslations("find-us"),
      href: "/#find-us",
    },
  ];

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-40 ${
        isScrolled &&
        "bg-[#F7F7F7] shadow-[0px_4px_40px_0px_rgba(32,_36,_48,_0.07)] xl:bg-white"
      } ${isCollapsed && "h-screen bg-[#F7F7F7]"}`}
    >
      <div
        className={`container mx-auto flex items-center justify-center transition-all duration-300 ${isScrolled ? "py-[52px] xl:py-8" : "py-[52px]"}`}
      >
        <Link
          href="/#home"
          className="flex items-center gap-5 text-base font-semibold leading-none text-[#202430] lg:text-lg"
        >
          <Image
            src={logo}
            alt="wwfolie logo"
            className="h-10 w-auto -translate-y-1 lg:h-14"
          />
          <span className="text-base font-semibold lg:text-xl">
            W&W Folie Sp. z o.o.
          </span>
        </Link>

        <div className="ml-24 hidden xl:flex">
          <ul className="flex gap-10">
            {navbarLinks.map((link, index) => (
              <li
                key={index}
                className={`font-medium transition-all ${currentPath == link.href ? "text-[#0066A8] hover:text-[#2C89C4] active:text-[#005287]" : "text-[#1C1C1C]/80 hover:text-[#1C1C1C] active:text-[#1C1C1C]/50"}`}
              >
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-1 justify-end">
          <div className="hidden items-center justify-center xl:flex">
            <ChangeLanguage />
          </div>
          <Link
            href="/contact-us"
            className="hidden rounded-[5px] bg-[#0066A8] px-9 py-6 text-lg text-white transition-all hover:bg-[#2C89C4] active:bg-[#005287] xl:block"
          >
            <p className="font-semibold">{navbarTranslations("contact")}</p>
          </Link>
          <button onClick={() => setIsCollapsed((prev) => !prev)}>
            <Bars3CenterLeftIcon className="h-8 w-8 rotate-180 text-[#202430] xl:hidden" />
          </button>
        </div>
      </div>
      <div
        className={`mt-4 w-full flex-grow justify-center xl:hidden ${
          isCollapsed ? "block bg-[#F7F7F7]" : "hidden"
        } `}
      >
        <ul className="grid items-center justify-center gap-20 pb-4 text-center">
          <ChangeLanguage />
          <div className="grid gap-y-12">
            {navbarLinks.map((link, index) => (
              <li
                key={index}
                className={`font-semibold ${currentPath == link.href ? "text-[#0066A8] hover:text-[#2C89C4] active:text-[#005287]" : "text-[#1C1C1C]/80 hover:text-[#1C1C1C] active:text-[#1C1C1C]/50"}`}
              >
                <Link href={link.href} onClick={() => setIsCollapsed(false)}>
                  {link.name}
                </Link>
              </li>
            ))}
          </div>
          <Link
            href="/contact-us"
            onClick={() => setIsCollapsed(false)}
            className="rounded-[5px] bg-[#0066A8] px-9 py-6 text-lg text-white hover:bg-[#2C89C4] active:bg-[#005287]"
          >
            <p className="font-semibold">{navbarTranslations("contact")}</p>
          </Link>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
