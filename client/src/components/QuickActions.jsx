import React from "react";
import {
  Search,
  Globe,
  Code2,
  Image,
} from "lucide-react";

const QuickActions = () => {

  const actions = [
    {
      icon: <Search size={18} />,
      title: "Search",
    },
    {
      icon: <Code2 size={18} />,
      title: "Code",
    },
    {
      icon: <Image size={18} />,
      title: "Generate Image",
    },
    {
      icon: <Globe size={18} />,
      title: "Explore",
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-10 select-none">

      {actions.map((item, i) => (
        <button
          key={i}
          className="px-5 py-3 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:bg-white/10 hover:scale-105 transition-all duration-300 flex items-center gap-2"
        >

          {item.icon}

          <span className="text-sm sm:text-base">
            {item.title}
          </span>

        </button>
      ))}
    </div>
  );
};

export default QuickActions;