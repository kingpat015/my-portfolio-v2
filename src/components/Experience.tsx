// src/components/Experience.tsx
// Professional Experience section

import React from "react";
import { Briefcase, Calendar, Building2 } from "lucide-react";
import { Experience as ExperienceType } from "../types";

interface ExperienceProps {
  experience: ExperienceType;
}

const Experience: React.FC<ExperienceProps> = ({ experience }) => {
  return (
    <section
      id="experience"
      className="relative py-20 px-4 bg-gradient-to-br from-white via-slate-50 to-white overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-40"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium mb-3">
            Career Journey
          </span>
          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            Professional Experience
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Experience card */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-purple-600 to-blue-600 opacity-20"></div>

          <div className="relative bg-white rounded-xl shadow-lg shadow-slate-200/50 p-6 md:p-8 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 ml-4">
            {/* Icon badge */}
            <div className="absolute -left-7 top-6 p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-lg">
              <Briefcase className="text-white" size={20} />
            </div>

            {/* Header */}
            <div className="mb-6 pl-10">
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {experience.title}
              </h3>

              <div className="flex flex-wrap gap-4 mb-3">
                <div className="flex items-center gap-1.5 text-blue-600">
                  <Building2 size={16} />
                  <span className="text-sm font-semibold">
                    {experience.company}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500">
                  <Calendar size={16} />
                  <span className="text-xs font-medium">
                    {experience.period}
                  </span>
                </div>
              </div>

              <div className="h-px bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-transparent"></div>
            </div>

            {/* Responsibilities */}
            <div className="space-y-3 pl-10">
              {experience.responsibilities.map((resp, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-all duration-200"
                >
                  <div className="mt-1 p-1 bg-gradient-to-br from-blue-100 to-purple-100 rounded group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-200 flex-shrink-0">
                    <div className="w-1.5 h-1.5 bg-blue-600 group-hover:bg-white rounded-full transition-colors"></div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed group-hover:text-slate-900 transition-colors">
                    {resp}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
