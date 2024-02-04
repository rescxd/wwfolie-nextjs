import { GoogleMapsEmbed } from "@next/third-parties/google";
import { useTranslations } from "next-intl";

const contact = [
  {
    icon: (
      <svg
        width="19"
        height="20"
        viewBox="0 0 19 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18.4582 13.9261L14.3018 12.1448C14.1243 12.0691 13.9269 12.0532 13.7395 12.0994C13.5521 12.1455 13.3848 12.2513 13.2628 12.4009L11.4221 14.6497C8.53335 13.2877 6.20858 10.9629 4.84657 8.07419L7.09544 6.23353C7.24524 6.11169 7.35127 5.94436 7.39747 5.75687C7.44368 5.56939 7.42754 5.37195 7.3515 5.19445L5.57021 1.03813C5.48676 0.846794 5.33916 0.690574 5.15286 0.596409C4.96656 0.502243 4.75324 0.476034 4.54969 0.522301L0.690246 1.41294C0.493997 1.45826 0.318903 1.56876 0.193542 1.7264C0.0681805 1.88405 -4.52078e-05 2.07953 2.24746e-08 2.28094C2.24746e-08 11.7997 7.71517 19.5 17.219 19.5C17.4205 19.5001 17.6161 19.4319 17.7738 19.3066C17.9315 19.1812 18.0421 19.0061 18.0874 18.8098L18.9781 14.9503C19.024 14.7458 18.9973 14.5316 18.9024 14.3447C18.8075 14.1577 18.6504 14.0097 18.4582 13.9261Z"
          fill="#0066A8"
        />
      </svg>
    ),
    value: <>+48 72 85 87 446</>,
  },
  {
    icon: (
      <svg
        width="19"
        height="20"
        viewBox="0 0 19 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18.4582 13.9261L14.3018 12.1448C14.1243 12.0691 13.9269 12.0532 13.7395 12.0994C13.5521 12.1455 13.3848 12.2513 13.2628 12.4009L11.4221 14.6497C8.53335 13.2877 6.20858 10.9629 4.84657 8.07419L7.09544 6.23353C7.24524 6.11169 7.35127 5.94436 7.39747 5.75687C7.44368 5.56939 7.42754 5.37195 7.3515 5.19445L5.57021 1.03813C5.48676 0.846794 5.33916 0.690574 5.15286 0.596409C4.96656 0.502243 4.75324 0.476034 4.54969 0.522301L0.690246 1.41294C0.493997 1.45826 0.318903 1.56876 0.193542 1.7264C0.0681805 1.88405 -4.52078e-05 2.07953 2.24746e-08 2.28094C2.24746e-08 11.7997 7.71517 19.5 17.219 19.5C17.4205 19.5001 17.6161 19.4319 17.7738 19.3066C17.9315 19.1812 18.0421 19.0061 18.0874 18.8098L18.9781 14.9503C19.024 14.7458 18.9973 14.5316 18.9024 14.3447C18.8075 14.1577 18.6504 14.0097 18.4582 13.9261Z"
          fill="#0066A8"
        />
      </svg>
    ),
    value: <>52 352 75 03</>,
  },
  {
    icon: (
      <svg
        width="19"
        height="16"
        viewBox="0 0 19 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18.64 5.45312C18.7848 5.33203 19 5.44531 19 5.63672V13.625C19 14.6602 18.2021 15.5 17.2188 15.5H1.78125C0.797852 15.5 0 14.6602 0 13.625V5.64062C0 5.44531 0.211523 5.33594 0.359961 5.45703C1.19121 6.13672 2.29336 7 6.07852 9.89453C6.86152 10.4961 8.18262 11.7617 9.5 11.7539C10.8248 11.7656 12.1719 10.4727 12.9252 9.89453C16.7104 7 17.8088 6.13281 18.64 5.45312ZM9.5 10.5C10.3609 10.5156 11.6004 9.35938 12.2238 8.88281C17.1482 5.12109 17.523 4.79297 18.6586 3.85547C18.8738 3.67969 19 3.40625 19 3.11719V2.375C19 1.33984 18.2021 0.5 17.2188 0.5H1.78125C0.797852 0.5 0 1.33984 0 2.375V3.11719C0 3.40625 0.126172 3.67578 0.341406 3.85547C1.47695 4.78906 1.85176 5.12109 6.77617 8.88281C7.39961 9.35938 8.63906 10.5156 9.5 10.5Z"
          fill="#0066A8"
        />
      </svg>
    ),
    value: "biuro@wwfolie.pl",
  },
  {
    icon: (
      <svg
        width="19"
        height="26"
        viewBox="0 0 19 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10.6727 24.9382C13.2109 21.7953 19 14.178 19 9.89932C19 4.71011 14.7448 0.5 9.5 0.5C4.25521 0.5 0 4.71011 0 9.89932C0 14.178 5.78906 21.7953 8.32734 24.9382C8.93594 25.6873 10.0641 25.6873 10.6727 24.9382ZM9.5 6.76622C10.3399 6.76622 11.1453 7.09631 11.7392 7.68388C12.333 8.27145 12.6667 9.06837 12.6667 9.89932C12.6667 10.7303 12.333 11.5272 11.7392 12.1148C11.1453 12.7023 10.3399 13.0324 9.5 13.0324C8.66015 13.0324 7.85469 12.7023 7.26083 12.1148C6.66696 11.5272 6.33333 10.7303 6.33333 9.89932C6.33333 9.06837 6.66696 8.27145 7.26083 7.68388C7.85469 7.09631 8.66015 6.76622 9.5 6.76622Z"
          fill="#0066A8"
        />
      </svg>
    ),
    value: "88-100 Inowrocław ul. Fabryczna 4a",
  },
];

const OurHeadquarters: React.FC = () => {
  const ourHeadquartersTranslation = useTranslations("Our-headquarters");

  return (
    <section id="find-us" className="container mx-auto h-full px-8 pb-52 pt-36">
      <div className="gap grid grid-rows-2 items-center gap-12 lg:grid-cols-2 lg:grid-rows-none lg:gap-[160px]">
        <div className="order-2 grid h-full w-full grid-cols-1 items-end justify-end lg:order-1">
          <div
            data-aos="fade-up"
            data-aos-delay={300}
            className="col-span-1 lg:col-span-7 xl:col-span-8"
          >
            <GoogleMapsEmbed
              apiKey={`${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}`}
              mode="place"
              height={450}
              allowfullscreen={false}
              language="pl"
              style="width: 100%; height: 100%; border-radius: 16px;"
              loading="lazy"
              q="W&W Folie Sp z o. o. Opakowania, Inowrocław"
            />
          </div>
        </div>
        <div className="order-1 flex w-full items-end justify-center lg:order-2 lg:justify-end">
          <div className="grid gap-12 text-center lg:w-[480px] lg:text-left">
            <h1
              className="text-[25px] font-semibold leading-8 text-[#1C1C1C] lg:text-[40px] lg:leading-[52px]"
              dangerouslySetInnerHTML={{
                __html: ourHeadquartersTranslation("title"),
              }}
            />

            <p className="text-[15px] font-medium leading-7 text-[#1C1C1C]/80 lg:text-base">
              {ourHeadquartersTranslation("subtitle")}
            </p>

            <div>
              <p className="text-[25px] font-bold tracking-[4%] text-[#0066A8]">
                W&W Folie Sp. z o.o.
              </p>
            </div>

            <div className="grid gap-9">
              {contact.map((item, index) => (
                <div
                  key={index}
                  className="inline-flex items-center justify-center lg:justify-start"
                >
                  {item.icon}
                  <span className="ml-5 w-fit text-[15px] font-medium text-[#1C1C1C]/70 lg:text-base">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurHeadquarters;
