import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cyan-400 mb-3 text-lg">Hello, I'm</p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Siddheshwari Sonar
          </h1>

          <h2 className="text-2xl md:text-3xl mt-4 text-slate-300">
            Frontend Developer
          </h2>

          <p className="mt-6 text-slate-400 max-w-lg">
            I build modern, responsive and user-friendly web applications using
            React.js, JavaScript and Tailwind CSS.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="bg-cyan-500 text-slate-950 px-6 py-3 rounded-full font-semibold hover:bg-cyan-400 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-full hover:bg-cyan-400 hover:text-slate-950 transition"
            >
              Contact Me
            </a>
          </div>

          <div className="flex gap-5 mt-8 text-3xl">
            <a href="https://github.com/1142001" target="_blank">
              <FaGithub className="hover:text-cyan-400" />
            </a>
            <a href="https://linkedin.com/in/siddheshwari-sonar" target="_blank">
              <FaLinkedin className="hover:text-cyan-400" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center shadow-2xl shadow-cyan-500/30">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-slate-900 flex items-center justify-center text-7xl font-bold text-cyan-400">
              SS
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;