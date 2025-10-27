import CountUp from "react-countup";

import Image1 from "../assets/images/about1.svg";
import Image2 from "../assets/images/about2.svg";
import Image3 from "../assets/images/about3.svg";
import Image4 from "../assets/images/about4.svg";

const WhyChooseUs = ({ inView }) => {
  const stats = [
    {
      icon: Image1,
      value: 200,
      suffix: "+",
      label: "Projects Delivered",
      color: "bg-red-500",
    },
    {
      icon: Image2,
      value: 50,
      suffix: "+",
      label: "Expert Freelancers",
      color: "bg-green-500",
    },
    {
      icon: Image3,
      value: 98,
      suffix: "%",
      label: "Satisfaction Rate",
      color: "bg-orange-500",
    },
    {
      icon: Image4,
      value: 15,
      suffix: "+",
      label: "Industry Awards",
      color: "bg-blue-500",
    },
  ];

  return (
    <section className="py-15 bg-linear-to-r from-[#DBEEFF] to-[#E5FFF0] ">
      <div className="px-6 mx-auto max-w-6xl">
        <div className="text-center  mx-auto md:w-[60%] mb-1 flex items-center justify-center">
          <div className="bg-[#1ffb8e]/5 w-fit border border-[#169A74] text-xs text-[#169A74] py-2 px-4 font-semibold rounded-4xl">
            <span>OUR SUCCESS METRICS</span>
          </div>
        </div>
        <div className="text-center mb-6">
          <h2 className="font-bold text-black text-[24px] md:text-[36px]">
            Why Choose Us
          </h2>
          <div className="text-slate-600">
            Proven track record of excellence and client satisfaction
          </div>
        </div>
        <div className="md:w-[70%] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-20 ">
          {stats.map((item, i) => (
            <div key={i} className="flex flex-col items-center justify-center">
              <div className="text-center mb-1 w-10 h-10">
                <img src={item.icon} className="w-full h-full object-cover" />
              </div>
              <div className="my-2 font-bold text-xl md:text-2xl">
                {inView ? (
                  <CountUp
                    end={item.value}
                    duration={5}
                    suffix={item.suffix}
                    separator=","
                  />
                ) : (
                  `0${item.suffix}`
                )}
              </div>
              <p className="text-slate-600 text-sm whitespace-nowrap">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
