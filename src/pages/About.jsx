import React from "react";
import profilePhoto from "../assets/PHOTO-2025-10-04-18-10-33 copy.jpg";

export default function About() {
  return (
    <section className="min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="section-title">About Me</h1>
          <p className="section-subtitle">
            Get to know the person behind the code
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Profile Section */}
          <div className="lg:col-span-1 animate-slide-up">
            <div className="card-surface p-8 text-center sticky top-24">
              <div className="w-45 h-45 mx-auto mb-6 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="Yash Kumar - Frontend Developer"
                  className="w-full h-full object-contain object-center"
                />
              </div>
              <h2 className="text-3xl font-bold gradient-text mb-4">
                Yash Kumar
              </h2>
              <p className="text-lg text-gray-600 mb-6">Frontend Developer</p>

              {/* Contact Info */}
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <span>📍</span>
                  <span>Ghaziabad, UP</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <span>📧</span>
                  <span>ykkumar817@gmail.com</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <span>📱</span>
                  <span>+91 93542 61104</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Objective */}
            <div className="card-surface p-8 animate-slide-up">
              <h3 className="text-2xl font-bold gradient-text mb-4 flex items-center gap-3">
                <span className="text-3xl">🎯</span>
                Objective
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                A highly motivated and results-oriented college student with a
                comprehensive understanding of programming languages, including
                HTML, CSS, JavaScript, Python, React and C. Passionate about
                front-end development, I am dedicated to creating responsive,
                visually appealing, and user-friendly web applications. I am
                seeking a challenging opportunity to apply my technical
                expertise, collaborate with seasoned developers, and enhance my
                knowledge in front-end technologies while contributing to
                groundbreaking projects.
              </p>
            </div>

            {/* Education */}
            <div className="card-surface p-8 animate-slide-up">
              <h3 className="text-2xl font-bold gradient-text mb-6 flex items-center gap-3">
                <span className="text-3xl">🎓</span>
                Education
              </h3>
              <div className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-6">
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">
                    Raj Kumar Goel Institute of Technology, Ghaziabad
                  </h4>
                  <p className="text-gray-600 mb-1">
                    B.Tech in Computational Science
                  </p>
                  <p className="text-sm text-gray-500">Expected: May 2025</p>
                </div>
                <div className="border-l-4 border-teal-500 pl-6">
                  <h4 className="text-xl font-semibold text-gray-800 mb-2">
                    CPS International, Vaishali, Ghaziabad
                  </h4>
                  <p className="text-gray-600 mb-1">
                    Intermediate (2021) - 84%
                  </p>
                  <p className="text-gray-600">High School (2019) - 82%</p>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="card-surface p-8 animate-slide-up">
              <h3 className="text-2xl font-bold gradient-text mb-6 flex items-center gap-3">
                <span className="text-3xl">💎</span>
                Core Values
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50">
                  <span className="text-4xl mb-3 block">🎨</span>
                  <h4 className="font-bold text-indigo-600 mb-2">Creativity</h4>
                  <p className="text-gray-600 text-sm">
                    I love experimenting with new ideas and bringing fresh
                    perspectives to every project.
                  </p>
                </div>
                <div className="text-center p-4 rounded-xl bg-gradient-to-br from-teal-50 to-blue-50">
                  <span className="text-4xl mb-3 block">🤝</span>
                  <h4 className="font-bold text-blue-500 mb-2">
                    Collaboration
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Working with others inspires me to grow and deliver better
                    results together.
                  </p>
                </div>
                <div className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-50 to-teal-50">
                  <span className="text-4xl mb-3 block">🚀</span>
                  <h4 className="font-bold text-teal-600 mb-2">Growth</h4>
                  <p className="text-gray-600 text-sm">
                    Continuous learning and improvement are at the heart of my
                    journey as a developer.
                  </p>
                </div>
              </div>
            </div>

            {/* Hobbies */}
            <div className="card-surface p-8 animate-slide-up">
              <h3 className="text-2xl font-bold gradient-text mb-6 flex items-center gap-3">
                <span className="text-3xl">🎭</span>
                Hobbies & Interests
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Music",
                  "Travel",
                  "Photography",
                  "Gaming",
                  "Art",
                  "Reading",
                  "Coding",
                ].map((hobby, index) => (
                  <span
                    key={hobby}
                    className="skill-badge"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
