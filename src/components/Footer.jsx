import Logo from "../assets/images/logo2.svg";
import {
  RiMailLine,
  RiPhoneLine,
  RiMapPinLine,
  RiFacebookFill,
  RiTwitterXLine,
  RiLinkedinFill,
  RiInstagramLine,
} from "react-icons/ri";

const Footer = () => {
  return (
    <footer className="py-10 bg-[#111827] ">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 pb-8 text-white">
        <div className="">
          <div className="w-[70%] ">
            <div className="w-[120px]">
              <img src={Logo} alt="Logo" />
            </div>
            <p className="my-6 text-[15px] ">
              Trusted partner for premium services. We connect top talents with
              ambitious projects through our secure escrow system.
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@agency.com"
                  className="flex items-center gap-3"
                >
                  <RiMailLine size={18} />
                  <span className="text-[15px] ">hello@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:hello@agency.com"
                  className="flex items-center gap-3"
                >
                  <RiPhoneLine size={18} />
                  <span className="text-[15px] ">+1 (234) 567 890</span>
                </a>
              </li>
              <li>
                <a href="" className="flex items-center gap-3">
                  <RiMapPinLine size={18} />
                  <span className="text-[15px] ">
                    123 Business st. Tech city, TC 1234
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        {/* FOOTER RIGHT */}
        <div className="md:flex md:justify-end pt-6 md:pt-10">
          <div className="grid md:grid-cols-3 gap-8 md:gap-15">
            {/* 1 */}
            <div className="space-y-4">
              <h4 className="font-medium">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    About us
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Portfolio
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            {/* 2 */}
            <div className="space-y-4">
              <h4 className="font-medium">Services</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Web Development
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    UI/UX Design
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Content & SEO
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Branding
                  </a>
                </li>
              </ul>
            </div>
            {/* 3 */}
            <div className="space-y-4">
              <h4 className="font-medium">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Cookies Policy
                  </a>
                </li>
                <li>
                  <a
                    href=""
                    className="text-[15px] text-[#BAC4D9] transition duration-300 ease-out hover:text-[#f6f6f6] "
                  >
                    Escrow Agreement
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER BUTTOM */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[70%_28%] gap-6 md:gap-[2%] py-8 border-t border-[#646E81] text-white">
        <p>&copy; 2025 Agency, All right reserved.</p>
        <div className="flex md:justify-end items-center gap-3">
          <a
            href="https://facebook.com"
            target="_blank"
            className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-[#FFFFFF33] transition ease-out duration-300 hover:text-black hover:bg-[#f6f6f6] "
          >
            <RiFacebookFill size={20} />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-[#FFFFFF33] transition ease-out duration-300 hover:text-black hover:bg-[#f6f6f6] "
          >
            <RiTwitterXLine size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-[#FFFFFF33] transition ease-out duration-300 hover:text-black hover:bg-[#f6f6f6] "
          >
            <RiLinkedinFill size={20} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center bg-[#FFFFFF33] transition ease-out duration-300 hover:text-black hover:bg-[#f6f6f6] "
          >
            <RiInstagramLine size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
