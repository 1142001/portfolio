const Projects = () => {
  const projects = [
    {
      title: "StayEase - PG Booking App",
      desc: "A room booking platform with login, room listings, search and booking features.",
      tech: "React, Node.js, MongoDB",
      live: "https://rooms-beta.vercel.app/",
      github: "https://github.com/1142001/rooms",
    },
    {
      title: "Job Recruitment Platform",
      desc: "A job portal where users can search jobs, apply and manage applications.",
      tech: "React, Express, MongoDB",
      live: "https://job-portal-beta.vercel.app/",
      github: "https://github.com/1142001/job-portal",
    },
    {
      title: "Portfolio Website",
      desc: "A modern personal portfolio website with animations and responsive design.",
      tech: "React, Tailwind CSS",
      live: "https://your-portfolio.vercel.app/",
      github: "https://github.com/1142001/your-portfolio",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          My <span className="text-cyan-400">Projects</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-950 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400 transition"
            >
              <div className="h-40 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl mb-5 flex items-center justify-center text-3xl font-bold">
                Project
              </div>

              <h3 className="text-2xl font-bold text-cyan-400">
                {project.title}
              </h3>

              <p className="text-slate-400 mt-3">{project.desc}</p>

              <p className="text-sm text-slate-300 mt-4">
                <strong>Tech:</strong> {project.tech}
              </p>

              <div className="flex gap-4 mt-6">
                <a
                  href={project.live}
                  className="bg-cyan-500 text-slate-950 px-4 py-2 rounded-full font-semibold"
                >
                  Live
                </a>

                <a
                  href={project.github}
                  className="border border-cyan-400 text-cyan-400 px-4 py-2 rounded-full"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;