import React from "react";

interface SectionDividerProps {
  flip?: boolean;
}

const SectionDivider: React.FC<SectionDividerProps> = ({ flip = false }) => {
  return (
    <div className={`flex justify-center py-2 ${flip ? "rotate-180" : ""}`}>
      <div className="flex items-center gap-2 opacity-30">
        <div className="w-16 h-px bg-gradient-to-r from-transparent to-sky-200" />
        <div className="w-2 h-2 rounded-full bg-teal-300" />
        <div className="w-2 h-2 rounded-full bg-sky-200" />
        <div className="w-2 h-2 rounded-full bg-teal-300" />
        <div className="w-16 h-px bg-gradient-to-l from-transparent to-sky-200" />
      </div>
    </div>
  );
};

export default SectionDivider;
