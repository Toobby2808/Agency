import { useState } from "react";
import { Link } from "react-scroll";
import { RiMenuLine, RiCloseLine } from "react-icons/ri";
import Logo1 from "../assets/images/logo.svg";
import Topright from "../assets/images/topright-icon.svg";

const Header = () => {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "Services", to: "services" },
    { name: "Escrow", to: "escrow" },
    { name: "About", to: "about" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <header className="fixed top-0 h-20 pt-2 left-0 w-full z-50">
      {/* translucent navbar container */}
      <div className="relative z-40 h-full px-6">
        <div className="max-w-6xl mx-auto nav-glass px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img
              src={Logo1}
              alt="Logo"
              className="w-25 md:w-[120px] cursor-pointer"
            />
          </Link>
          {/* Nav links */}
          <nav className=" hidden md:flex items-center px-8 py-2 rounded-full gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                spy={true}
                smooth={true}
                offset={-100}
                duration={600}
                onSetActive={() => setActive(link.to)}
                className={`cursor-pointer  transition-colors ${
                  active === link.to
                    ? "text-(--brand-blue-600) font-extrabold texl-xl"
                    : "text-slate-600 font-medium hover:text-[#316cd9]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          {/* CTA button */}
          <button
            className={`hidden md:flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white bg-linear-to-b from-[#80acff] to-[#316cd9] shadow-[0_12px_12px_#1d66ed]/20 transition-all duration-300 ease-in-out  hover:from-[#4A89FD] hover:to-[#2050A9] cursor-pointer hover:shadow-[0_16px_16px_#1d66ed]/20 active:scale-95 font-bold`}
          >
            <span>Get Started</span> <img src={Topright} className="w-5" />
          </button>

          {/* MOBILE MENU */}
          <button
            className="cursor-pointer md:hidden text-black focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle-menu"
          >
            {menuOpen ? <RiCloseLine size={28} /> : <RiMenuLine size={28} />}
          </button>

          {/* MOBILE_MENU */}
          {menuOpen && (
            <div className="absolute top-10 pt-5 left-0 w-full bg-white shadow-lg rounded-b-2xl md:hidden transition-all duration-300 ease-in-out -z-1">
              <nav className="flex flex-col items-center gap-6 py-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.to}
                    spy={true}
                    smooth={true}
                    offset={-100}
                    duration={600}
                    onClick={() => {
                      setActive(link.to);
                      setMenuOpen(false);
                    }}
                    className={`cursor-pointer font-semibold text-lg transition-colors ${
                      active === link.to
                        ? "text-[#316cd9]"
                        : "text-slate-700 hover:text-[#316cd9]"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}

                {/* CTA button inside mobile menu */}
                <button
                  className={`flex mt-10 items-center justify-center gap-2 px-6 py-3 rounded-full text-white bg-linear-to-b from-[#80acff] to-[#316cd9] shadow-[0_12px_12px_#1d66ed]/20 transition-all duration-300 ease-in-out hover:from-[#4A89FD] hover:to-[#2050A9] cursor-pointer hover:shadow-[0_16px_16px_#1d66ed]/20 active:scale-95 font-bold`}
                >
                  <span>Get Started</span>{" "}
                  <img src={Topright} className="w-5" />
                </button>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
