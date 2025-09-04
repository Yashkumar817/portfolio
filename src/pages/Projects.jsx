import React from "react";

const projects = [
	{
		title: "Portfolio Website",
		description:
			"A modern, responsive portfolio website showcasing my work and skills. Features include animated backgrounds, smooth navigation, contact integration, and a clean design.",
		tech: ["React", "Tailwind CSS", "JavaScript", "React Router"],
		image: "/project1.jpg",
		link: "https://github.com/yourusername/portfolio",
		featured: true,
	},
	{
		title: "PGConnect",
		description:
			"A dynamic web-based platform for finding PG accommodations with user authentication, PG listing management, and powerful search for tenants and owners.",
		tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
		image: "/project2.jpg",
		link: "#",
		featured: false,
	},
	{
		title: "Library Management System",
		description:
			"Desktop application to manage books, users, and borrowing transactions with smooth database handling and user interactions.",
		tech: ["Python", "Tkinter", "MySQL"],
		image: "/project3.jpg",
		link: "#",
		featured: false,
	},
];

export default function Projects() {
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

				{/* Featured Project */}
				<div className="mb-16 animate-slide-up">
					<h2 className="text-2xl font-bold gradient-text mb-8 text-center">Featured Project</h2>
					{projects.filter(p => p.featured).map((project) => (
						<div key={project.title} className="card-surface overflow-hidden group">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
								<div className="relative overflow-hidden">
									<img 
										src={project.image} 
										alt={project.title} 
										className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-500" 
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
								</div>
								<div className="p-8 lg:p-12 flex flex-col justify-center">
									<div className="flex items-center gap-2 mb-4">
										<span className="text-2xl">⭐</span>
										<span className="text-sm font-semibold text-yellow-600">Featured Project</span>
									</div>
									<h3 className="text-3xl font-bold gradient-text mb-4">{project.title}</h3>
									<p className="text-gray-600 mb-6 text-lg leading-relaxed">{project.description}</p>
									<div className="flex flex-wrap gap-2 mb-6">
										{project.tech.map((tech) => (
											<span key={tech} className="skill-badge text-xs">
												{tech}
											</span>
										))}
									</div>
									<a
										href={project.link}
										target="_blank"
										rel="noopener noreferrer"
										className="btn-primary w-fit group/link"
									>
										<span className="flex items-center gap-2">
											<span>View Project</span>
											<span className="group-hover/link:translate-x-1 transition-transform duration-300">→</span>
										</span>
									</a>
								</div>
							</div>
						</div>
					))}
				</div>

				{/* Other Projects */}
				<div className="animate-slide-up">
					<h2 className="text-2xl font-bold gradient-text mb-8 text-center">Other Projects</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						{projects.filter(p => !p.featured).map((project, index) => (
							<div
								key={project.title}
								className="card-surface overflow-hidden group hover:scale-105 transition-all duration-300"
								style={{ animationDelay: `${index * 0.2}s` }}
							>
								<div className="relative overflow-hidden">
									<img 
										src={project.image} 
										alt={project.title} 
										className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500" 
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
									<div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
										<a
											href={project.link}
											target="_blank"
											rel="noopener noreferrer"
											className="btn-primary text-sm"
										>
											View Project
										</a>
									</div>
								</div>
								<div className="p-6">
									<h3 className="text-xl font-bold gradient-text mb-3 group-hover:text-blue-600 transition-colors duration-300">
										{project.title}
									</h3>
									<p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-3">
										{project.description}
									</p>
									<div className="flex flex-wrap gap-2">
										{project.tech.map((tech) => (
											<span key={tech} className="skill-badge text-xs">
												{tech}
											</span>
										))}
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Call to Action */}
				<div className="text-center mt-16 animate-fade-in">
					<div className="card-surface p-8 max-w-2xl mx-auto">
						<h3 className="text-2xl font-bold gradient-text mb-4">Interested in working together?</h3>
						<p className="text-gray-600 mb-6">
							I'm always excited to take on new challenges and create amazing digital experiences.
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
