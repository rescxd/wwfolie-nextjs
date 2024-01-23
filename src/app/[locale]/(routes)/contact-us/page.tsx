import ContactForm from "@/components/sub-sites/contact/contact-form";
import Details from "@/components/sub-sites/contact/details";

export async function generateMetadata({ params }) {
  const { locale } = params;

  // nextjs bug?
  if (locale == "sw.js") return;

  const messages = (
    await import(`../../../../../messages/${locale || "pl"}.json`)
  ).default;

  return {
    title:
      messages["Navbar"].contact + " | " + process.env.NEXT_PUBLIC_SITE_NAME,
    description: messages["Navbar"].contact,
  };
}

const ContactUs: React.FC = () => {
  return (
    <section
      id="home"
      className="container mx-auto h-full px-8 pb-28 pt-48 lg:pt-56"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-[132px]">
        <div className="-mr-10 hidden lg:block">
          <ContactForm />
        </div>
        <Details />
      </div>
    </section>
  );
};

export default ContactUs;
