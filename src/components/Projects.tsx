// src/components/Projects.tsx
// AWS at Internal Projects section

import React, { useState } from "react";
import { Cloud, Code, X, ExternalLink } from "lucide-react";
import { Project } from "../types";

interface ProjectsProps {
  awsProjects: Project[];
  internalProjects: Project[];
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen || !project) return null;

  // Sample images - replace with actual project images
  const projectImages = project.images || [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % projectImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + projectImages.length) % projectImages.length
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg"
        >
          <X size={20} className="text-slate-700" />
        </button>

        <div className="flex flex-col lg:flex-row max-h-[90vh]">
          {/* Image carousel */}
          <div className="relative w-full lg:w-3/5 bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center min-h-[400px] lg:min-h-[600px]">
            <img
              src={projectImages[currentImageIndex]}
              alt={`${project.title} screenshot ${currentImageIndex + 1}`}
              className="w-full h-full object-contain p-4"
            />

            {/* Image navigation */}
            {projectImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-xl hover:scale-110"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-xl hover:scale-110"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>

                {/* Image indicators */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                  {projectImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === currentImageIndex
                          ? "bg-white w-8"
                          : "bg-white/50 w-2 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Project details */}
          <div className="w-full lg:w-2/5 p-6 lg:p-8 max-h-[500px] lg:max-h-[600px] overflow-y-auto">
            <div className="flex items-start gap-3 mb-4">
              <div className="text-4xl">{project.icon}</div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-900 mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-blue-600 font-medium">
                  {project.subtitle}
                </p>
              </div>
            </div>

            {project.highlight && (
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium mb-4">
                ⭐ Featured Project
              </span>
            )}

            <div className="mb-4 pb-4 border-b border-slate-200">
              <p className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">Role:</span>{" "}
                {project.role}
              </p>
            </div>

            <div className="mb-5">
              <h4 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-blue-600 rounded"></span>
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs rounded-lg font-medium border border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-blue-600 rounded"></span>
                Key Features
              </h4>
              <ul className="space-y-2.5">
                {project.features.map((feature, i) => (
                  <li
                    key={i}
                    className="text-sm text-slate-600 flex items-start gap-3 leading-relaxed"
                  >
                    <span className="inline-block w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectCard: React.FC<{ project: Project; onClick: () => void }> = ({
  project,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`group rounded-xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
        project.highlight
          ? "bg-gradient-to-br from-blue-50 to-white border-blue-200 shadow-lg hover:shadow-xl hover:shadow-blue-100"
          : "bg-white border-slate-200 hover:shadow-xl hover:border-slate-300"
      }`}
    >
      {project.image && (
        <div className="relative w-full h-48 overflow-hidden bg-slate-100">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {project.highlight && (
            <span className="absolute top-3 right-3 px-2 py-1 bg-blue-600 text-white text-xs rounded-full font-medium shadow-lg">
              Featured
            </span>
          )}
          {/* View details overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="flex items-center gap-2 text-white font-medium text-sm">
              <ExternalLink size={16} />
              View Details
            </div>
          </div>
        </div>
      )}

      <div className="p-5">
        {!project.image && (
          <div className="flex items-center justify-between mb-3">
            <div className="text-3xl">{project.icon}</div>
            {project.highlight && (
              <span className="px-2 py-1 bg-blue-600 text-white text-xs rounded-full font-medium">
                Featured
              </span>
            )}
          </div>
        )}

        <h4 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
          {project.title}
        </h4>
        <p className="text-xs text-blue-600 font-medium mb-2">
          {project.subtitle}
        </p>
        <p className="text-xs text-slate-500 mb-3">Role: {project.role}</p>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tech.map((tech, i) => (
            <span
              key={i}
              className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-md font-medium border border-blue-100"
            >
              {tech}
            </span>
          ))}
        </div>

        <ul className="space-y-1.5">
          {project.features.map((feature, i) => (
            <li
              key={i}
              className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed"
            >
              <span className="inline-block w-1 h-1 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Projects: React.FC<ProjectsProps> = ({
  awsProjects,
  internalProjects,
}) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <section
      id="projects"
      className="relative py-20 px-4 bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium mb-3">
            Portfolio
          </span>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            Key Projects
          </h2>
          <p className="text-sm text-slate-600">
            AWS Infrastructure & Internal Systems Development
          </p>
          <div className="w-16 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-4"></div>
        </div>

        {/* AWS Projects */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-5">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Cloud className="text-blue-600" size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              AWS Infrastructure & Cloud Hosting
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {awsProjects.map((project, index) => (
              <ProjectCard
                key={index}
                project={project}
                onClick={() => openModal(project)}
              />
            ))}
          </div>
        </div>

        {/* Internal Systems */}
        <div>
          <div className="flex items-center gap-2 mb-5">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Code className="text-purple-600" size={20} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Internal Systems & Web Applications
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {internalProjects.map((project, index) => (
              <ProjectCard
                key={index}
                project={project}
                onClick={() => openModal(project)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default Projects;
