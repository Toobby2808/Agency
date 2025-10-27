const OutlineBtn = ({ text }) => {
  return (
    <button className="relative group overflow-hidden rounded-full p-0.5 transition-all duration-300">
      {/* Outer gradient border — different color set */}
      <span className="absolute inset-0 rounded-full bg-linear-to-r from-[#80ACFF]  to-[#316CD9]" />

      {/* Inner button background */}
      <span className="relative z-10 flex items-center gap-2 rounded-full bg-linear-to-b from-[#ffffff] to-[#ffffff] px-6 py-2 transition-all duration-300 group-hover:from-[#80acff]/75 group-hover:to-[#316cd9]/75 group-hover:opacity-80">
        <span className="font-semibold bg-linear from-[#80ACFF] to-[#316cd9] bg-clip-text text-transparent">
          {text}
        </span>
      </span>
    </button>
  );
};

export default OutlineBtn;
