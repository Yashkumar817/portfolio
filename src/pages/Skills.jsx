import React from "react";

const skills = [
  {
    name: "React",
    icon: "⚛️",
    proficiency: 95,
    color: "from-blue-500 to-cyan-500",
    description:
      "Building dynamic user interfaces with hooks, context, and modern patterns",
  },
  {
    name: "JavaScript",
    icon: "🟨",
    proficiency: 90,
    color: "from-yellow-500 to-orange-500",
    description:
      "ES6+, async programming, DOM manipulation, and modern JS features",
  },
  {
    name: "Tailwind CSS",
    icon: "🎨",
    proficiency: 85,
    color: "from-teal-500 to-cyan-500",
    description: "Utility-first CSS framework for rapid UI development",
  },
  {
    name: "Node.js",
    icon: "🟢",
    proficiency: 80,
    color: "from-green-500 to-emerald-500",
    description: "Server-side JavaScript development and API creation",
  },
  {
    name: "Git",
    icon: "📚",
    proficiency: 75,
    color: "from-gray-500 to-slate-500",
    description:
      "Version control, branching strategies, and collaborative development",
  },
  {
    name: "TypeScript",
    icon: "🔷",
    proficiency: 70,
    color: "from-blue-600 to-indigo-600",
    description: "Type-safe JavaScript development for scalable applications",
  },
];

const skillCategories = [
  {
    title: "Frontend Development",
    skills: ["React", "JavaScript", "Tailwind CSS", "TypeScript"],
    icon: "💻",
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Python", "PHP"],
    icon: "⚙️",
  },
  {
    title: "Tools & Others",
    skills: ["Git", "MySQL", "Bootstrap"],
    icon: "🛠️",
  },
];

export default function Skills() {
  return (
    <section className="min-h-screen py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="section-title">Skills & Expertise</h1>
          <p className="section-subtitle">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="card-surface p-6 group hover:scale-105 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <span className="text-3xl">{skill.icon}</span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold gradient-text">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {skill.proficiency}% proficiency
                  </p>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {skill.description}
              </p>

              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out`}
                  style={{
                    width: `${skill.proficiency}%`,
                    animationDelay: `${index * 0.2}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Skill Categories */}
        <div className="mb-16 animate-slide-up">
          <h2 className="text-3xl font-bold gradient-text mb-8 text-center">
            Skill Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div
                key={category.title}
                className="card-surface p-8 text-center group hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <span className="text-5xl mb-4 block">{category.icon}</span>
                <h3 className="text-xl font-bold gradient-text mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-badge text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Skills */}
        <div className="animate-fade-in">
          <h2 className="text-3xl font-bold gradient-text mb-8 text-center">
            Additional Skills
          </h2>
          <div className="card-surface p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                "HTML5",
                "CSS3",
                "Bootstrap",
                "SASS",
                "Webpack",
                "Vite",
                "REST APIs",
                "Firebase",
                "Photoshop",
                "VS Code",
                "Chrome DevTools",
              ].map((skill, index) => (
                <span
                  key={skill}
                  className="skill-badge text-center"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Journey */}
        <div className="mt-16 text-center animate-fade-in">
          <div className="card-surface p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Continuous Learning
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              I believe in staying up-to-date with the latest technologies and
              best practices. Currently exploring advanced React patterns,
              Next.js, and cloud technologies to enhance my development
              capabilities.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {["Next.js", "GraphQL", "AWS", "Machine Learning"].map((tech) => (
                <span key={tech} className="skill-badge text-sm opacity-75">
                  Learning: {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
