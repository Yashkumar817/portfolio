import React, { useState } from "react";

const projects = [
  {
    title: "Make My Homez",
    description:
      "Make My Homez is a real estate agency that assists in finding and investing in residential and commercial properties. They offer a range of services including buying, selling, and investing in real estate, with a focus on providing expert assistance and transparent solutions. The website features various residential projects in areas like Noida, Greater Noida, and Delhi NCR, and also includes a blog with articles on real estate trends and market analysis.",
    tech: [
      "React",
      "Tailwind CSS",
      "JavaScript",
      "React Router",
      "RestAPI",
      "Firebase",
    ],
    // link: "https://github.com/yourusername/portfolio",
    featured: true,
    link: "https://makemyhomez.in/",
  },
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio website showcasing my work and skills. Features include animated backgrounds, smooth navigation, contact integration, and a clean design.",
    tech: ["React", "Tailwind CSS", "JavaScript", "React Router"],
    link: "https://zippy-maamoul-0c3dd9.netlify.app/",
    featured: true,
  },
  {
    title: "Swiggy Clone",
    description:
      "A full-stack food delivery web app mimicking Swiggy’s UI/UX, featuring restaurant listings, dynamic cart, order placement, and real-time updates.",
    tech: ["React", "Tailwind CSS", "Firebase", "Stripe API"],
    link: "https://github.com/yourusername/swiggy-clone",
    featured: false,
  },
  {
    title: "PGConnect",
    description:
      "A dynamic web-based platform for finding PG accommodations with user authentication, PG listing management, and powerful search for tenants and owners.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    link: "#",
    featured: false,
  },
  {
    title: "Library Management System",
    description:
      "Desktop application to manage books, users, and borrowing transactions with smooth database handling and user interactions.",
    tech: ["Python", "Tkinter", "MySQL"],
    link: "#",
    featured: false,
  },
];

export default function Projects() {
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (idx) =>
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const truncate = (text, n = 220) => {
    if (!text) return "";
    return text.length > n ? text.slice(0, n).trimEnd() + "..." : text;
  };

  return (
    <section className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="section-title">My Projects</h1>

          <p className="section-subtitle">
            Explore my latest work and creative solutions
          </p>
        </div>

        {/* All Projects */}
        <div className="animate-slide-up mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="card-surface  group hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative ">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                    {/* <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm"
                    >
                      View Project
                    </a> */}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold gradient-text mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-2 text-sm leading-relaxed">
                    {expanded[index]
                      ? project.description
                      : truncate(project.description, 220)}
                  </p>
                  {project.description && project.description.length > 220 && (
                    <button
                      onClick={() => toggleExpand(index)}
                      className="text-sm text-blue-600 hover:underline"
                      aria-expanded={!!expanded[index]}
                    >
                      {expanded[index] ? "Show less" : "Read more"}
                    </button>
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span key={tech} className="skill-badge text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.link && project.link !== "#" && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium shadow-sm active:scale-95 transition-transform duration-150 transform focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 whitespace-nowrap ${
                          project.featured
                            ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-black hover:from-yellow-500 hover:to-yellow-600 focus-visible:ring-yellow-300"
                            : "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus-visible:ring-blue-300"
                        }`}
                        aria-label={`View ${project.title}`}
                      >
                        <span>View Project</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7h6m0 0v6m0-6L10 16m-4 0H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v1"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in">
          <div className="card-surface p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Interested in working together?
            </h3>
            <p className="text-gray-600 mb-6">
              I'm always excited to take on new challenges and create amazing
              digital experiences.
            </p>
            <a href="/contact" className="btn-primary">
              Let's Discuss Your Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
