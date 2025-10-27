import React from "react";

const ProjectCards = ({ image, category, title }) => {
  return (
    <div className="relative group overflow-hidden rounded-[26px] md:rounded-[20px] shadow-lg cursor-pointer">
      {/* === Image === */}
      <img
        src={image}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
      />

      {/* === Overlay background === */}
      <div className="absolute inset-0 bg-linear-to-b from-[#0e1b42]/50 to-[#0e1b42]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />

      {/* === Overlay content === */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
        {/* Category */}
        <span className="text-sm tracking-widest text-white mb-1 uppercase">
          {category}
        </span>

        {/* Title */}
        <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>

        {/* Button */}
        <button className="relative inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-[#4FFFCC] border-2 cursor-pointer border-[#4FFFCC] rounded-full hover:bg-[#4FFFCC]/40 transition">
          View Case Study
        </button>
      </div>
    </div>
  );
};

export default ProjectCards;
