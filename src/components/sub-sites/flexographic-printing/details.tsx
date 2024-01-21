import { useTranslations } from "next-intl";

type Item = {
  title: string;
  lists: {
    title: string;
    list: string[];
  }[];
};

const Details: React.FC = () => {
  const t = useTranslations("Flexographic-page");
  const items: Item[] = t.raw("items") || [];

  return (
    <section id="details">
      <div className="container mx-auto h-full px-8 pb-48 pt-44">
        <div className="grid items-center gap-[80px] lg:grid-cols-2 lg:gap-[136px]">
          {items.map((item, index) => (
            <div
              key={index}
              className="grid min-h-[408px] gap-[35px] rounded-[30px] border border-[#1C1C1C]/30 px-[42px] py-[52px] lg:gap-[50px] lg:px-[59px]"
            >
              <h1 className="text-[18px] font-semibold text-[#1C1C1C]/90 lg:text-[25px]">
                {item.title}
              </h1>

              <div className="grid gap-[50px]">
                {item.lists.map((list, index) => (
                  <div
                    key={index}
                    className="text-[15px] font-semibold text-[#1C1C1C]/80 lg:text-[18px]"
                  >
                    <p>{list.title}</p>
                    <ul className="ml-7 list-disc text-sm font-medium lg:text-base">
                      {list.list.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Details;
