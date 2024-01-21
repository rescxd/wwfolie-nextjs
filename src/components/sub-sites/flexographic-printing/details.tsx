const Details: React.FC = () => {
  const items = [
    {
      title: "Drukarka fleksograficzna 4-kolorowa",
      lists: [
        {
          title: "Parametry nadruku",
          list: ["nadruk max szerokość 670 mm", "max raport 950 mm"],
        },
        {
          title: "Druk w układzie",
          list: [
            "3 kolory z przodu + 1 kolor z tyłu",
            "2 kolory z przodu + 2 kolory z tyłu",
            "1 kolor z przodu + 3 kolory z tyłu",
          ],
        },
      ],
    },
    {
      title: "Drukarka fleksograficzna 6-kolorowa",
      lists: [
        {
          title: "Parametry nadruku",
          list: ["nadruk max szerokość 1200 mm", "max raport 1000 mm"],
        },
        {
          title: "Druk w układzie",
          list: ["6 kolorów z przodu + 6 kolorów z tyłu"],
        },
      ],
    },
  ];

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
