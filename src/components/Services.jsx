import RevealOnScroll from "./RevealOnScroll";
import Image1 from "../assets/images/code-icon.svg";
import Image2 from "../assets/images/content-icon.svg";
import Image3 from "../assets/images/seo.svg";
import Image4 from "../assets/images/design.svg";

const cards = [
  {
    icon: Image1,
    title: "Web Development",
    text: "Full-stack development with modern frameworks. From landing pages to complex web applications.",
  },
  {
    icon: Image2,
    title: "Content Automation",
    text: "AI-powered content creation, copywriting and content strategy that converts.",
  },
  {
    icon: Image3,
    title: "SEO & Marketing",
    text: "Data-driven marketing strategies, SEO optimization, and growth hacking expertise.",
  },
  {
    icon: Image4,
    title: "Design & Branding",
    text: "Beautiful UI/UX design, brand identity, and visual story telling that standout.",
  },
];

const Services = () => {
  return (
    <RevealOnScroll delay={0.5}>
      <section className="pb-25 pt-12">
        <div className="text-center mb-6">
          <h2 className="font-bold text-gradient-brand text-[24px] md:text-[36px]">
            Our Services
          </h2>
          <div className="text-slate-600">
            Premium freelance service across all digital diciplines
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-5">
          {cards.map((card, i) => (
            <div
              key={i}
              className="py-8 px-6 flex flex-col bg-white border shadow-sm border-[#316cd9]/30 transition-all  hover:border-[#316cd9]/70 hover:scale-[1.02] card-hover duration-300 rounded-lg "
            >
              <div className="w-15 h-15">
                <img src={card.icon} />
              </div>
              <h4 className="font-medium mt-2 mb-2 text-[17px] ">
                {card.title}{" "}
              </h4>
              <p className="text-slate-500">{card.text}</p>
            </div>
          ))}
        </div>
      </section>
    </RevealOnScroll>
  );
};

export default Services;
