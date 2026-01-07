// src/components/Footer.tsx
// Footer component with animated pixel art, tech stack, and socials

import React, { useState, useEffect } from "react";
import { Github, Linkedin, Mail, Facebook } from "lucide-react";

const Footer: React.FC = () => {
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isTyping, setIsTyping] = useState(false);
  const [codeText, setCodeText] = useState("");

  const codeSnippets = [
    "const dev = 'awesome';",
    "npm install skills",
    "git commit -m 'life'",
    "console.log('Hi!');",
    "sudo make coffee",
  ];

  const techStack = [
    { name: "React", color: "text-cyan-400" },
    { name: "TypeScript", color: "text-blue-400" },
    { name: "Tailwind CSS", color: "text-teal-400" },
    { name: "Node.js", color: "text-green-400" },
    { name: "PostgreSQL", color: "text-blue-500" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/kingpat015", // Replace with your GitHub
      icon: Github,
      color: "hover:text-white hover:bg-slate-700",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/patrick-leimuel-aganos-0a4609221", // Replace with your LinkedIn
      icon: Linkedin,
      color: "hover:text-white hover:bg-blue-600",
    },
    {
      name: "Email",
      url: "mailto:kingpatrickleimuel15@gmail.com",
      icon: Mail,
      color: "hover:text-white hover:bg-red-500",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/aganosu.patto", // Replace with your Facebook
      icon: Facebook,
      color: "hover:text-white hover:bg-blue-500",
    },
  ];

  // Animated developer character movement
  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => {
        const newPos = prev + direction * 2;
        if (newPos >= 100) setDirection(-1);
        if (newPos <= 0) setDirection(1);
        return newPos;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [direction]);

  // Typing animation for code snippets
  useEffect(() => {
    const snippet =
      codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
    let currentIndex = 0;
    setCodeText("");
    setIsTyping(true);

    const typingInterval = setInterval(() => {
      if (currentIndex <= snippet.length) {
        setCodeText(snippet.substring(0, currentIndex));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typingInterval);
        setTimeout(() => {
          setCodeText("");
          setIsTyping(true);
        }, 3000);
      }
    }, 100);

    const resetInterval = setInterval(() => {
      const newSnippet =
        codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
      currentIndex = 0;
      setCodeText("");
      setIsTyping(true);
    }, 8000);

    return () => {
      clearInterval(typingInterval);
      clearInterval(resetInterval);
    };
  }, []);

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12 px-4 overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }

        @keyframes pixelPulse {
          0%, 100% { box-shadow: 0 0 10px rgba(59, 130, 246, 0.5); }
          50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.8); }
        }

        @keyframes starTwinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .pixel-art {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }

        .code-terminal {
          font-family: 'Courier New', monospace;
          font-size: 12px;
          color: #00ff00;
          text-shadow: 0 0 5px #00ff00;
        }

        .cursor-blink {
          animation: blink 1s infinite;
        }

        .tech-item {
          animation: slideIn 0.5s ease-out forwards;
        }
      `}</style>

      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>

      {/* Pixel stars background */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-sm"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `starTwinkle ${2 + Math.random() * 3}s infinite`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Animated Pixel Developer Scene */}
        <div className="mb-12 relative h-32 bg-gradient-to-b from-slate-800/50 to-transparent rounded-lg border border-slate-700/50 overflow-hidden">
          {/* Ground/Floor */}
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-green-900/30 via-green-800/30 to-green-900/30"></div>

          {/* Pixel grid pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 4px, #fff 4px, #fff 5px), repeating-linear-gradient(90deg, transparent, transparent 4px, #fff 4px, #fff 5px)",
            }}
          ></div>

          {/* Code terminal window */}
          <div className="absolute top-4 left-4 right-4 bg-black/80 rounded border-2 border-green-500/50 p-3 backdrop-blur-sm">
            <div className="flex gap-1.5 mb-2">
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
            </div>
            <div className="code-terminal">
              <span>{"> "}</span>
              <span>{codeText}</span>
              {isTyping && <span className="cursor-blink">_</span>}
            </div>
          </div>

          {/* Animated pixel developer character */}
          <div
            className="absolute bottom-2 transition-all duration-100 pixel-art"
            style={{
              left: `${position}%`,
              transform: direction === -1 ? "scaleX(-1)" : "scaleX(1)",
            }}
          >
            {/* 8-bit character */}
            <div className="relative w-10 h-12">
              {/* Head */}
              <div className="absolute top-0 left-3 w-4 h-4 bg-amber-200 border-2 border-amber-900/50"></div>
              {/* Eyes */}
              <div className="absolute top-1 left-4 w-1 h-1 bg-slate-900"></div>
              <div className="absolute top-1 left-6 w-1 h-1 bg-slate-900"></div>
              {/* Body */}
              <div className="absolute top-4 left-2 w-6 h-4 bg-blue-600 border-2 border-blue-900/50"></div>
              {/* Arms */}
              <div className="absolute top-5 left-1 w-1 h-3 bg-amber-200 border border-amber-900/50"></div>
              <div className="absolute top-5 left-8 w-1 h-3 bg-amber-200 border border-amber-900/50"></div>
              {/* Legs */}
              <div className="absolute top-8 left-3 w-1 h-4 bg-slate-700 border border-slate-900/50"></div>
              <div className="absolute top-8 left-6 w-1 h-4 bg-slate-700 border border-slate-900/50"></div>
            </div>
          </div>

          {/* Floating code symbols */}
          <div
            className="absolute text-blue-400 font-mono text-xl"
            style={{
              top: "20%",
              left: "15%",
              animation: "float 3s ease-in-out infinite",
            }}
          >
            {"</>"}
          </div>
          <div
            className="absolute text-purple-400 font-mono text-lg"
            style={{
              top: "30%",
              right: "20%",
              animation: "float 4s ease-in-out infinite",
              animationDelay: "0.5s",
            }}
          >
            {"{}"}
          </div>
          <div
            className="absolute text-green-400 font-mono text-xl"
            style={{
              top: "15%",
              right: "35%",
              animation: "float 3.5s ease-in-out infinite",
              animationDelay: "1s",
            }}
          >
            {"()"}
          </div>

          {/* Pixel coffee cup */}
          <div className="absolute bottom-8 right-8 pixel-art">
            <div className="relative w-6 h-8">
              {/* Cup */}
              <div className="absolute bottom-0 left-1 w-4 h-6 bg-white border-2 border-slate-700"></div>
              {/* Coffee */}
              <div className="absolute bottom-1 left-2 w-2 h-4 bg-amber-900"></div>
              {/* Handle */}
              <div className="absolute bottom-2 right-0 w-2 h-3 border-2 border-white rounded-r-full"></div>
              {/* Steam */}
              <div
                className="absolute -top-1 left-2 w-1 h-2 bg-white/60 rounded-full"
                style={{ animation: "float 2s ease-in-out infinite" }}
              ></div>
            </div>
          </div>
        </div>

        {/* Tech Stack Section */}
        <div className="mb-8">
          <h4 className="text-center text-sm font-semibold text-slate-400 mb-4 tracking-widest uppercase">
            Built With
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, index) => (
              <div
                key={tech.name}
                className="tech-item px-4 py-2 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className={`text-sm font-semibold ${tech.color}`}>
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="mb-8">
          <h4 className="text-center text-sm font-semibold text-slate-400 mb-4 tracking-widest uppercase">
            Connect With Me
          </h4>
          <div className="flex justify-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 transition-all duration-300 ${social.color}`}
                  aria-label={social.name}
                >
                  <Icon
                    size={20}
                    className="text-slate-400 group-hover:text-inherit transition-colors"
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-6"></div>

        {/* Copyright */}
        <div className="text-center space-y-2">
          <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5">
            Made by Patrick Leimuel Aganos
          </p>
          <p className="text-xs text-slate-600">© 2025 All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
