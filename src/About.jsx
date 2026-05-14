const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-slate-900">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          About <span className="text-cyan-400">Me</span>
        </h2>

        <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800">
          <p className="text-slate-300 text-lg leading-8">
            I am a Frontend Developer passionate about creating clean,
            responsive and modern websites. I enjoy building real-world projects
            using React.js, Tailwind CSS and JavaScript. My goal is to become a
            skilled developer and work on professional web applications.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-slate-900 p-5 rounded-xl">
              <h3 className="text-cyan-400 text-xl font-bold">Frontend</h3>
              <p className="text-slate-400 mt-2">React, HTML, CSS, JS</p>
            </div>

            <div className="bg-slate-900 p-5 rounded-xl">
              <h3 className="text-cyan-400 text-xl font-bold">Design</h3>
              <p className="text-slate-400 mt-2">Responsive UI, Tailwind</p>
            </div>

            <div className="bg-slate-900 p-5 rounded-xl">
              <h3 className="text-cyan-400 text-xl font-bold">Tools</h3>
              <p className="text-slate-400 mt-2">Git, GitHub, Vercel</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;