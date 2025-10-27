import Topright from "../../assets/images/topright-icon.svg";

const PrimaryBtn = ({ text }) => {
  return (
    <button
      className={`flex w-60 items-center justify-center gap-2 px-2 py-2.5 rounded-full text-white bg-linear-to-b from-[#80acff] to-[#316cd9] shadow-[0_12px_12px_#1d66ed]/20 transition-all duration-300 ease-in-out  hover:from-[#4A89FD] hover:to-[#2050A9] cursor-pointer hover:shadow-[0_16px_16px_#1d66ed]/20 active:scale-95 font-bold`}
    >
      <span>{text}</span> <img src={Topright} className="w-5" />
    </button>
  );
};

export default PrimaryBtn;
