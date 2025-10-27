import Secure2 from "../assets/images/secure2.svg";
import Escrow from "../assets/images/escrow1.svg";
import RevealOnScroll from "./RevealOnScroll";

const Features = () => {
  return (
    <RevealOnScroll delay={0.6}>
      <section className="bg-white py-12 px-6 w-full">
        <div className="px-6 py-6  mx-auto max-w-6xl bg-linear-to-r from-[#EFF7FE] to-[#F0FDF4] rounded-xl">
          <div className="grid gap-5 md:grid-cols-[54%_42%] md:gap-[4%]">
            <div className="">
              <div className="bg-[#1ffb8e]/5 w-fit border border-[#169A74] text-xs text-[#169A74] py-2 px-4 font-semibold flex rounded-4xl items-center gap-2">
                <div className="w-3.5 h-[15px]">
                  <img src={Secure2} />
                </div>
                <span>100% SECURE TRANSACTIONS</span>
              </div>
              <h2 className="font-bold text-[24px] md:text-[36px] my-1">
                How our{" "}
                <span className="text-gradient-green">Escrow System</span> Works
              </h2>
              <p className="text-[#79869F] ">
                Protection for both clients and freelancers at every step
              </p>
              {/* GRIDS */}
              <div className="mt-6 grid md:grid-cols-2 gap-x-5 gap-y-4">
                {/*  */}
                <div className="space-y-3">
                  <div className="flex gap-2 md:gap-4">
                    <div className="w-6 h-6 md:w-8 md:h-8 text-white rounded-full flex items-center justify-center font-medium text-xs md:text-sm bg-[#1FBB8E] ">
                      01
                    </div>
                    <div className="flex-1">
                      <h5 className="text-base font-medium">
                        Client Submits Projects
                      </h5>
                      <p className="text-[#79869F] text-sm">
                        Bring your freelancer or choose from our large network
                      </p>
                    </div>
                  </div>
                  {/* 2 */}

                  <div className="flex gap-2 md:gap-4">
                    <div className="w-6 h-6 md:w-8 md:h-8 text-white rounded-full flex items-center justify-center font-medium text-xs md:text-sm bg-[#1FBB8E] ">
                      02
                    </div>
                    <div className="flex-1">
                      <h5 className="text-base font-medium">Funds in Escrow</h5>
                      <p className="text-[#79869F] text-sm">
                        Payment secured until delivery milestone
                      </p>
                    </div>
                  </div>
                  {/* 3 */}
                  <div className="flex gap-2 md:gap-4">
                    <div className="w-6 h-6 md:w-8 md:h-8 text-white rounded-full flex items-center justify-center font-medium text-xs md:text-sm bg-[#1FBB8E] ">
                      03
                    </div>
                    <div className="flex-1">
                      <h5 className="text-base font-medium">
                        Freelancer Delivers
                      </h5>
                      <p className="text-[#79869F] text-sm">
                        Quality work delivered on time
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 md:space-y-8">
                  {/* 4 */}
                  <div className="flex gap-2 md:gap-4">
                    <div className="w-6 h-6 md:w-8 md:h-8 text-white rounded-full flex items-center justify-center font-medium text-xs md:text-sm bg-[#1FBB8E] ">
                      04
                    </div>
                    <div className="flex-1">
                      <h5 className="text-base font-medium">Client Approves</h5>
                      <p className="text-[#79869F] text-sm">
                        Review and approve the deliverables
                      </p>
                    </div>
                  </div>
                  {/* 5 */}
                  <div className="flex gap-2 md:gap-4">
                    <div className="w-6 h-6 md:w-8 md:h-8 text-white rounded-full flex items-center justify-center font-medium text-xs md:text-sm bg-[#1FBB8E] ">
                      05
                    </div>
                    <div className="flex-1">
                      <h5 className="text-base font-medium">
                        Payment Released
                      </h5>
                      <p className="text-[#79869F] text-sm">
                        Funds released to freelancer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* RIGHT */}
            <div className="py-5">
              <img src={Escrow} alt="" />
            </div>
          </div>
          <div className="mt-6 w-full grid gap-7 md:grid-cols-2 md:w-[80%] ">
            <div className="p-4 bg-white rounded-lg border border-[#316CD980] ">
              <h4 className="text-[17px] font-medium">For Clients</h4>
              <p className="mt-1 text-[#79869f] text-sm ">
                <strong>Bring your Freelancer,</strong> we escrow for you. Your
                payment is protected until you’re 100% satisfied with the
                deliverables.
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg border border-[#316CD980] ">
              <h4 className="text-[17px] font-medium">For Clients</h4>
              <p className="mt-1 text-[#79869f] text-sm">
                <strong>Bring your Clients,</strong> we escrow for you. Get paid
                guaranteed once you deliver quality work on time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
};

export default Features;
