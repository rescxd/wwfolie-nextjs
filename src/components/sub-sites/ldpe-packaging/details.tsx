import Image from "next/image";

import img1 from "@/media/ldpe-packaging/img1.png";
import img2 from "@/media/ldpe-packaging/img2.png";
import img3 from "@/media/ldpe-packaging/img3.png";
import img4 from "@/media/ldpe-packaging/img4.png";
import img5 from "@/media/ldpe-packaging/img5.png";
import { Link } from "@/navigation";

const Details: React.FC = () => {
  const items = [
    {
      img: img1,
      title: "Worek foliowy",
      list: [
        "Minimalna: szerokość 220mm, grubość 20um",
        "Opcjonalnie: perforacja, uchwyt na 3 palce",
      ],
    },
    {
      img: img2,
      title: "Worek foliowy z fałdą boczną",
      list: [
        "Minimalna: szerokość 220mm, grubość 20um",
        "Opcjonalnie: moletka antypoślizgowa od 400mm, perforacja, uchwyt na 3 palce",
      ],
    },
    {
      img: img3,
      title: "Taśma",
      list: [
        "Minimalna: szerokość 220mm, grubość 20um",
        "Opcjonalnie: perforacja",
      ],
    },
    {
      img: img4,
      title: "Rękaw foliowy",
      list: [
        "Minimalna: szerokość 220mm, grubość 20um",
        "Opcjonalnie: perforacja",
      ],
    },
    {
      img: img5,
      title: "Rękaw foliowy z zakładką",
      list: [
        "Minimalna: szerokość 220mm, grubość 20um",
        "Opcjonalnie: moletka antypoślizgowa od 400mm, perforacja",
      ],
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
              Nie znalazłeś tu nic dla siebie?
            </h1>
            <Link
              href="/contact-us"
              className="w-fit rounded-[5px] bg-[#0066A8] px-5 py-6 lg:px-9"
            >
              <p className="text-[15px] font-semibold leading-6 text-[#FFFFFF] lg:text-[18px]">
                Skontaktuj się z nami
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Details;
