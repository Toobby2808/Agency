import RevealOnScroll from "./RevealOnScroll";
import Topright from "../assets/images/topright-icon.svg";

const CtaSection = () => {
  return (
    <RevealOnScroll>
      <section className="py-20 bg-white ">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="text-center mb-8">
            <h2 className="font-bold text-black text-[24px] md:text-[36px]">
              Work with us -{" "}
              <p>
                <span className="text-gradient-green">
                  Freelancers & Clients
                </span>{" "}
                Welcome{" "}
              </p>
            </h2>
            <p className="text-slate-600 max-w-[530px] mx-auto">
              Whether you’re looking to hire top talent or showcase your skills,
              we’ve got you covered with our escrow protection
            </p>
          </div>
          {/* CTAS */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              className={`flex w-60 items-center justify-center gap-2 px-2 py-3 rounded-full text-white bg-linear-to-b from-[#80acff] to-[#316cd9] shadow-[0_12px_12px_#1d66ed]/20 transition-all duration-300 ease-in-out  hover:from-[#4A89FD] hover:to-[#2050A9] cursor-pointer hover:shadow-[0_16px_16px_#1d66ed]/20 active:scale-95 font-bold`}
            >
              <span>Hire Now</span> <img src={Topright} className="w-5" />
            </button>

            <button className="btn1">Apply as freelancer</button>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
};

export default CtaSection;
