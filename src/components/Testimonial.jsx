import RevealOnScroll from "./RevealOnScroll";
import Client1 from "../assets/images/client1.svg";
import Quote1 from "../assets/images/quote1.svg";
import Quote2 from "../assets/images/quote2.svg";
import Quote3 from "../assets/images/quote3.svg";

const testimonials = [
  {
    img: Client1,
    name: "Jolly Akeju",
    position: "CEO, TechStart Inc.",
    role: "Client",
    icon: Quote1,
    text: "Working with this agency transformed our digital presence. The escrow system gave us complete peace of mind, and the quality of work exceeded our expectations.",
  },
  {
    img: Client1,
    name: "Sarah Johnson",
    position: "CEO, TechStart Inc.",
    role: "Freelancer",
    icon: Quote3,
    text: "Working with this agency transformed our digital presence. The escrow system gave us complete peace of mind, and the quality of work exceeded our expectations.",
  },
  {
    img: Client1,
    name: "Jolly Akeju",
    position: "CEO, TechStart Inc.",
    role: "Client",
    icon: Quote2,
    text: "Working with this agency transformed our digital presence. The escrow system gave us complete peace of mind, and the quality of work exceeded our expectations.",
  },
  {
    img: Client1,
    name: "Sarah Johnson",
    position: "CEO, TechStart Inc.",
    role: "Freelancer",
    icon: Quote3,
    text: "Working with this agency transformed our digital presence. The escrow system gave us complete peace of mind, and the quality of work exceeded our expectations.",
  },
  {
    img: Client1,
    name: "Jolly Akeju",
    position: "CEO, TechStart Inc.",
    role: "Client",
    icon: Quote2,
    text: "Working with this agency transformed our digital presence. The escrow system gave us complete peace of mind, and the quality of work exceeded our expectations.",
  },
  {
    img: Client1,
    name: "Sarah Johnson",
    position: "CEO, TechStart Inc.",
    role: "Freelancer",
    icon: Quote3,
    text: "Working with this agency transformed our digital presence. The escrow system gave us complete peace of mind, and the quality of work exceeded our expectations.",
  },
];

const Testimonial = () => {
  return (
    <RevealOnScroll>
      <section className="py-20 bg-[#f6f9ff] ">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center  mx-auto w-[60%] mb-1 flex items-center justify-center">
            <div className="bg-[#1ffb8e]/5 w-fit border border-[#169A74] text-xs text-[#169A74] py-2 px-4 font-semibold rounded-4xl">
              <span>TESTIMONIAL</span>
            </div>
          </div>
          <div className="text-center mb-6">
            <h2 className="font-bold text-black text-[24px] md:text-[36px]">
              What Our{" "}
              <span className="text-gradient-green">Clients & Freelancers</span>{" "}
              Say{" "}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="py-6 px-4 bg-white cursor-pointer shadow-sm transition hover:transform hover:-translate-y-2 ease-in-out duration-400 hover:shadow-md rounded-lg"
              >
                <div className="flex gap-3">
                  <div className="flex-1 flex items-center gap-2">
                    <img src={testimonial.img} alt="" className="w-12.5" />
                    <div>
                      <div className="flex gap-3 items-center">
                        <h5 className="font-medium">{testimonial.name}</h5>
                        {testimonial.role === "Client" ? (
                          <button className="py-0.5 px-1.5 text-xs font-semibold rounded-xl border border-[#316CD9] bg-[#6B9FFF33] text-[#316cd9] ">
                            {testimonial.role}
                          </button>
                        ) : (
                          <button className="py-0.5 px-1.5 text-xs font-semibold rounded-xl border border-[#1FBB8E] bg-[#1FBB8E33] text-[#1FBB8E]">
                            {testimonial.role}{" "}
                          </button>
                        )}
                      </div>
                      <p className="text-slate-600 text-sm ">
                        {testimonial.position}
                      </p>
                    </div>
                  </div>
                  <div className="w-8 h-8">
                    <img
                      src={testimonial.icon}
                      className="w-full h-full object-fit"
                    />
                  </div>
                </div>
                <p className="mt-5">{testimonial.text} </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
};

export default Testimonial;
