// src/components/About.tsx
// About Me section

import React from "react";
import { PersonalInfo } from "../types";

interface AboutProps {
  personalInfo: PersonalInfo;
}

const About: React.FC<AboutProps> = ({ personalInfo }) => {
  return (
    <section
      id="about"
      className="relative py-20 px-4 bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium mb-3">
            Get to know me
          </span>
          <h2 className="text-3xl font-bold text-slate-900 mb-3">About Me</h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Content card */}
        <div className="bg-white rounded-xl shadow-xl shadow-slate-200/50 p-6 md:p-8 border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/60 transition-shadow duration-300">
          <p className="text-base text-slate-700 leading-relaxed">
            {personalInfo.summary}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
