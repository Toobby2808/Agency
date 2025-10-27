import RevealOnScroll from "./RevealOnScroll";
import Image1 from "../assets/images/Component1.svg";
import Image2 from "../assets/images/Component2.svg";
import Image3 from "../assets/images/Component3.svg";
import Image4 from "../assets/images/Component4.svg";
import Image5 from "../assets/images/Component5.svg";
import Image6 from "../assets/images/Component6.svg";
import Topright from "../assets/images/topright-icon.svg";
import ProjectCards from "./ProjectCards";

const projects = [
  {
    image: Image1,
    category: "UI/UX Design",
    title: "Food Delivery App",
  },
  {
    image: Image2,
    category: "Content & Seo",
    title: "SEO OPtimization Project",
  },
  {
    image: Image3,
    category: "Web Development",
    title: "Saas Platform Dashboard",
  },
  {
    image: Image4,
    category: "Web Development",
    title: "Landing Page",
  },
  {
    image: Image5,
    category: "Content Marketing",
    title: "Content Marketing Campaign",
  },
  {
    image: Image6,
    category: "BRANDING & IDENTITY",
    title: "Coporate Stationery Design",
  },
];

const Portfolio = () => {
  return (
    <section className="py-20">
      <div className="max-w-6xl px-6 mx-auto">
        <RevealOnScroll delay={0.2}>
          <div className="text-center mb-6">
            <h2 className="font-bold text-gradient-brand text-[24px] md:text-[36px]">
              Featured Portfolio Projects
            </h2>
            <div className="text-slate-600">
              Real Projects, real results from our talented community
            </div>
          </div>
        </RevealOnScroll>
        <div className="mt-8 grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <RevealOnScroll key={i} delay={0.2 + i * 0.15}>
              <ProjectCards {...p} />
            </RevealOnScroll>
          ))}
        </div>
        <RevealOnScroll delay={projects.length * 0.15 + 0.2}>
          <div className="mt-4 flex items-center justify-center text-center">
            {/* CTA button */}
            <button
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white bg-linear-to-b from-[#80acff] to-[#316cd9] shadow-[0_12px_12px_#1d66ed]/20 transition-all duration-300 ease-in-out  hover:from-[#4A89FD] hover:to-[#2050A9] cursor-pointer hover:shadow-[0_16px_16px_#1d66ed]/20 active:scale-95 font-bold`}
            >
              <span>View all Projects</span>{" "}
              <img src={Topright} className="w-5" />
            </button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Portfolio;
