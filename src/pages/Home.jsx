import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative px-4 py-16">
      {/* Hero Content */}
      <div className="text-center max-w-5xl mx-auto relative z-10 animate-fade-in">
        {/* Main Title */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black gradient-text mb-4 tracking-tight">
            YASH
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black gradient-text mb-6 tracking-tight">
            KUMAR
          </h1>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-blue-400 via-yellow-400 to-teal-400 rounded-full animate-pulse-slow" />
        </div>

        {/* Subtitle */}
        <div className="mb-12 animate-slide-up">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Frontend Developer
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Crafting beautiful, responsive, and user-friendly web experiences
            with modern technologies
          </p>
        </div>

        {/* Description */}
        <div className="mb-12 animate-slide-up">
          <p className="text-lg md:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-6">
            Hi! I'm Yash, a passionate frontend developer who loves creating
            <span className="text-blue-600 font-semibold"> innovative</span>,
            <span className="text-indigo-600 font-semibold"> interactive</span>,
            and
            <span className="text-teal-600 font-semibold">
              {" "}
              accessible
            </span>{" "}
            digital experiences.
          </p>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            I specialize in{" "}
            <span className="gradient-text font-semibold">React</span>,
            <span className="gradient-text font-semibold"> JavaScript</span>,
            and
            <span className="gradient-text font-semibold"> Tailwind CSS</span>,
            with a focus on clean code and exceptional user experience.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-scale-in">
          <Link to="/projects" className="btn-primary text-lg px-10 py-4 group">
            <span className="flex items-center gap-2">
              <span>🚀</span>
              <span>View My Work</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </span>
          </Link>
          <Link
            to="/contact"
            className="btn-secondary text-lg px-10 py-4 group"
          >
            <span className="flex items-center gap-2">
              <span>✨</span>
              <span>Let's Connect</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </span>
          </Link>
        </div>

        {/* Tech Stack Icons */}
        <div className="mt-16 animate-fade-in">
          <p className="text-sm text-gray-500 mb-6 font-medium">
            Technologies I work with
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "React",
              "JavaScript",
              "Tailwind CSS",
              "Node.js",
              "Git",
              "TypeScript",
            ].map((tech, index) => (
              <span
                key={tech}
                className="skill-badge text-sm"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse" />
        </div>
      </div> */}
    </section>
  );
}
