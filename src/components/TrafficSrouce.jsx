import React from "react";
import { trafficSources } from "../data/data";
const TrafficSrouce = () => {
  return (
    <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-500">
      <h3 className="text-xl text-center md:text-start  font-bold text-white mb-6">
        Trafiic Sources
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Traffic Source I will use map Method */}
        {trafficSources.map((sources, index) => {
          const SourceIcon = sources.icon;
          return (
            <div className="text-center group" key={index}>
              <div className="relative mb-4">
                <svg className="w-24 h-24 mx-auto transform group-hover:scale-110 transition-transform duration-300">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke={sources.color}
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${2.5 * sources.value} 251`}
                    strokeLinecap="round"
                    transform="rotate(-90 48 48)"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center ">
                  <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm group-hover:bg-white/20 transition-colors">
                    <SourceIcon
                      className="w-6 h-6 "
                      style={{ color: sources.color }}
                    />
                  </div>
                </div>
              </div>
              <p className="text-white font-semibold text-sm">{sources.name}</p>
              <p className="text-2xl text-white font-bold">{sources.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrafficSrouce;
