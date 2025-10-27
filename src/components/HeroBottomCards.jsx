import Secure from "../assets/images/secure.svg";
import Flash from "../assets/images/flash.svg";
import Chart from "../assets/images/chart.svg";
import Users from "../assets/images/users.svg";
import RevealOnScroll from "./RevealOnScroll";

const cards = [
  {
    icon: Secure,
    heading: "Escrow Secured",
    text: "Your payment are protected until delivery",
  },
  {
    icon: Flash,
    heading: "Fast Turnaround",
    text: "Quality work delivered on schedule",
  },
  {
    icon: Chart,
    heading: "Transparent Workflow",
    text: "Track your milestone in real-time",
  },
  {
    icon: Users,
    heading: "Top Freelancers, Verified",
    text: "Pre-vetted experts in every field",
  },
];

const HeroBottomCards = () => {
  return (
    <RevealOnScroll delay={0.5}>
      <section className="">
        <div className="max-w-5xl py-20 mx-auto px-6 grid md:grid-cols-4 items-center gap-5">
          {cards.map((card, i) => (
            <div
              className="bg-[#1ffb8e]/5 border border-[#1ffb8e]/70 transition duration-300 hover:scale-[1.01] rounded-lg p-4 text-center "
              key={i}
            >
              <div className="flex items-center justify-center">
                <img src={card.icon} className="w-10 h-10" />
              </div>
              <h4 className="text-[17px] mt-4 mb-2 font-medium whitespace-nowrap">
                {card.heading}
              </h4>
              <p className="text-slate">{card.text} </p>
            </div>
          ))}
        </div>
      </section>
    </RevealOnScroll>
  );
};

export default HeroBottomCards;
