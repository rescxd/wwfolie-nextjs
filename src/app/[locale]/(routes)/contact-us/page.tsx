import ContactForm from "@/components/sub-sites/contact/contact-form";
import { Link } from "@/navigation";
import { EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/solid";

type Member = {
  name: string;
  info: { text?: string; tel?: string }[];
};

const ContactUs: React.FC = () => {
  const members: Member[] = [
    {
      name: "Maciej Orzechowski",
      info: [
        { text: "Dyrektor Generalny" },
        { text: "Sprzedaż / Oferty" },
        { tel: "72 85 87 446" },
      ],
    },
    {
      name: "Waldemar Orzechowski",
      info: [
        { text: "Dyrektor Finansowy" },
        { text: "Płatności / Projekty graficzne" },
        { tel: "516 084 866" },
      ],
    },
    {
      name: "Izabela Kędzierska",
      info: [
        { text: "Kierownik Produkcji" },
        { text: "Zamówienia / Faktury" },
        { tel: "052 352 75 03" },
        { tel: "573 232 666" },
      ],
    },
  ];
  return (
    <section
      id="home"
      className="container mx-auto h-full px-8 pb-28 pt-48 lg:pt-56"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-[132px]">
        <div className="-mr-10 hidden lg:block">
          <ContactForm />
        </div>
        <div className="grid gap-[60px] lg:gap-[120px]">
          <div className="grid gap-[30px] lg:gap-[50px]">
            <h1 className="text-[25px] font-semibold leading-8 text-[#1C1C1C] md:text-[35px] lg:text-left lg:text-[40px] lg:leading-[52px]">
              Skontaktuj się z nami
            </h1>
            <p className="font-medium leading-7 text-[#1C1C1C]/80">
              Skorzystaj z naszego doświadczenia i profesjonalizmu, aby znaleźć
              idealne opakowania foliowe dla Twojej branży. Czekamy na Twój
              kontakt!
            </p>
          </div>
          <div className="block lg:hidden">
            <ContactForm />
          </div>
          <div className="grid grid-rows-4 gap-[60px] lg:grid-cols-2 lg:grid-rows-2 lg:gap-[80px]">
            <div className="grid grid-rows-3 gap-[24px]">
              <div className="inline-flex items-center">
                <div className="min-w-12 max-w-12">
                  <p className="font-semibold text-[#1C1C1C] lg:text-[18px]">
                    NIP
                  </p>
                </div>
                <p className="font-medium text-[#1C1C1C]/70">5562431340</p>
              </div>
              <div className="inline-flex items-center">
                <div className="min-w-12 max-w-12">
                  <EnvelopeIcon className="h-[25px] w-[19px] font-semibold text-[#1C1C1C]" />
                </div>
                <Link
                  href="mailto: kontakt@opakowaniaww.pl"
                  className="font-medium text-[#1C1C1C]/70 "
                >
                  kontakt@opakowaniaww.pl
                </Link>
              </div>
              <div className="inline-flex items-center">
                <div className="min-w-12 max-w-12">
                  <MapPinIcon className="h-[25px] w-[19px] font-semibold text-[#1C1C1C]" />
                </div>
                <p className="font-medium text-[#1C1C1C]/70 ">
                  88-100 Inowrocław ul. Fabryczna 4a
                </p>
              </div>
            </div>
            {members.map((member, index) => (
              <div key={index} className="flex flex-col">
                <p className="mb-5 text-[18px] font-semibold text-[#1C1C1C]/80">
                  {member.name}
                </p>
                <div className="grid gap-5">
                  {member.info.map((info, index) => (
                    <div key={index} className="flex items-center gap-3">
                      {info.text && (
                        <p className="font-medium text-[#1C1C1C]/70">
                          {info.text}
                        </p>
                      )}
                      {info.tel && (
                        <Link
                          href={`tel: ${info.tel}`}
                          className="font-medium text-[#1C1C1C]/70"
                        >
                          tel. {info.tel}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
