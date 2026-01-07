// src/components/Education.tsx
// Education, Certifications, at References section

import React, { useState } from "react";
import { Award, ChevronDown, GraduationCap } from "lucide-react";
import { Reference } from "../types";

interface EducationProps {
  references: Reference[];
}

const Education: React.FC<EducationProps> = ({ references }) => {
  const [showReferences, setShowReferences] = useState(false);

  const certificationTopics = [
    "Fundamentals of Testing",
    "SDLC Testing",
    "Static Testing",
    "Test Techniques",
    "Test Management",
    "Tool Support",
  ];

  return (
    <section
      id="education"
      className="relative py-20 px-4 bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-40"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium mb-3">
            Credentials
          </span>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Education & Certifications
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {/* Education */}
          <div className="group bg-white rounded-xl p-5 border border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                <GraduationCap
                  className="text-blue-600 group-hover:text-white transition-colors"
                  size={20}
                />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  Colegio de Montalban
                </h3>
                <p className="text-xs text-slate-600 mb-1">
                  June 2015 – April 2019
                </p>
                <p className="text-xs text-slate-500">
                  Kasiglahan Village, San Jose, Rodriguez, Rizal
                </p>
              </div>
            </div>
          </div>

          {/* Certification */}
          <div className="group bg-white rounded-xl p-5 border border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2.5 bg-gradient-to-br from-purple-100 to-purple-50 rounded-lg group-hover:from-purple-600 group-hover:to-blue-600 transition-all duration-300">
                <Award
                  className="text-purple-600 group-hover:text-white transition-colors"
                  size={20}
                />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900 mb-0.5">
                  Software Quality Assurance
                </h3>
                <p className="text-xs text-blue-600 font-medium mb-1">
                  Manual Testing (ISTQB Foundations)
                </p>
                <p className="text-xs text-slate-600">
                  September 9–10, 2023 | Online (Zoom)
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pl-11">
              {certificationTopics.map((topic, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 bg-purple-50 text-purple-700 text-xs rounded-md border border-purple-100"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* References */}
        <div className="mt-8">
          <button
            onClick={() => setShowReferences(!showReferences)}
            className="w-full bg-white hover:bg-slate-50 rounded-xl p-5 transition-all duration-300 flex items-center justify-between border border-slate-200 hover:border-slate-300 hover:shadow-lg group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-blue-100 transition-colors">
                <Award
                  className="text-slate-600 group-hover:text-blue-600 transition-colors"
                  size={18}
                />
              </div>
              <span className="text-base font-bold text-slate-900">
                References Available
              </span>
            </div>
            <ChevronDown
              className={`text-slate-600 transition-transform duration-300 ${
                showReferences ? "rotate-180" : ""
              }`}
              size={20}
            />
          </button>

          {showReferences && (
            <div className="mt-4 grid md:grid-cols-3 gap-4">
              {references.map((ref, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-lg hover:border-slate-300 transition-all duration-300"
                >
                  <h4 className="text-sm font-bold text-slate-900 mb-0.5">
                    {ref.name}
                  </h4>
                  <p className="text-xs text-blue-600 font-medium mb-0.5">
                    {ref.title}
                  </p>
                  <p className="text-xs text-slate-600 mb-2">{ref.company}</p>
                  <p className="text-xs text-slate-500">{ref.phone}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Education;
