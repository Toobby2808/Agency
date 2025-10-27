import Topright from "../assets/images/topright-icon.svg";
import Image1 from "../assets/images/hero1.svg";
import Image2 from "../assets/images/hero3.svg";

export default function Hero() {
  return (
    <section id="home" className="relative  pt-20  overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col text-center justify-center items-center h-full px-6 py-10 ">
        <div className="max-w-3xl mx-auto px-6 z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            <span className="block text-slate-900">Your On-demand</span>
            <span className="block text-gradient-brand">Freelancer Agency</span>
          </h1>

          <p className="mt-5 text-slate-600 font-medium text-lg md:text-xl">
            We unite top freelancers under one roof - flexible, fast,
            escrow-protected.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              className={`flex w-60 items-center justify-center gap-2 px-2 py-3 rounded-full text-white bg-linear-to-b from-[#80acff] to-[#316cd9] shadow-[0_12px_12px_#1d66ed]/20 transition-all duration-300 ease-in-out  hover:from-[#4A89FD] hover:to-[#2050A9] cursor-pointer hover:shadow-[0_16px_16px_#1d66ed]/20 active:scale-95 font-bold`}
            >
              <span>Start your journey</span>{" "}
              <img src={Topright} className="w-5" />
            </button>

            <button className="btn1">Apply as freelancer</button>
          </div>
        </div>
        <div className="mt-10  grid md:grid-cols-[68%_31%] gap-6">
          <div className="overflow-hidden rounded-xl">
            <img src={Image1} alt="Hero Image 1" className=" w-full h-full" />
          </div>
          <div className="overflow-hidden py-8 md:py-0  rounded-xl card-glass flex items-center justify-center">
            <img src={Image2} alt="Hero Image 2" className="w-[80%] " />
          </div>
        </div>
      </div>
      <div className="header-blobs">
        <div className="header-blob header-blob-left"></div>
        <div className="header-blob header-blob-right"></div>
      </div>
    </section>
  );
}
