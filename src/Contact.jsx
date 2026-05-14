const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">
          Contact <span className="text-cyan-400">Me</span>
        </h2>

        <form className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
          <div className="grid md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-slate-950 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="bg-slate-950 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400"
            />
          </div>

          <input
            type="text"
            placeholder="Subject"
            className="w-full mt-5 bg-slate-950 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full mt-5 bg-slate-950 border border-slate-700 rounded-xl p-4 outline-none focus:border-cyan-400"
          ></textarea>

          <button
            type="submit"
            className="mt-6 bg-cyan-500 text-slate-950 px-8 py-3 rounded-full font-semibold hover:bg-cyan-400 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;