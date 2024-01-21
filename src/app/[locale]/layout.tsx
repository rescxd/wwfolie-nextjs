import "@/app/globals.css";
import type { Metadata } from "next";

import Footer from "@/components/global/footer";
import Navbar from "@/components/global/navbar";
import { NextIntlClientProvider, useMessages } from "next-intl";
import { Poppins } from "next/font/google";
import NextTopLoader from "nextjs-toploader";

const inter = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${process.env.SITE_URL}`),
  title: process.env.NEXT_PUBLIC_SITE_NAME,
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
  keywords: `${process.env.NEXT_PUBLIC_SITE_KEYWORDS}`,
  robots: "index, follow",
};

const RootLayout = ({
  children,
  params: { locale },
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) => {
  const messages = useMessages();

  return (
    <html lang={locale}>
      <body className={inter.className}>
        <NextTopLoader color="#0066A8" height={4} zIndex={40} />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default RootLayout;
