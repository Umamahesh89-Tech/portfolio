export default function Portfolio() {
  const skills = [
    'Java',
    'JavaScript',
    'HTML & CSS',
    'React.js',
    'Node.js',
    'SQL',
    'Git & GitHub',
    'Problem Solving',
  ];

  const projects = [
    {
      title: 'Food Blog',
      description:
        'Built a responsive food blog with recipes, categories, and modern UI. Live demo is available online.',
      liveUrl: 'https://food-blog-app-three.vercel.app/',
    },
    {
      title: 'E-Commerce Platform',
      description:
        'A modern e-commerce website with product listings, shopping cart, and user-friendly interface. Built with responsive design.',
      liveUrl: 'https://e-commerce-six-nu-58.vercel.app/',
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen scroll-smooth">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-cyan-400">
            Umamahesh Siramsetti
          </h1>

          <ul className="flex gap-8 text-lg font-medium">
            <li>
              <a href="#home" className="hover:text-cyan-400 transition">Home</a>
            </li>
            <li>
              <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            </li>
            <li>
              <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            </li>
            <li>
              <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="max-w-7xl mx-auto px-6 pt-36 pb-24 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Hello, I'm <span className="text-cyan-400">Umamahesh</span> 👋
          </h1>

          <p className="text-xl text-gray-300 leading-9 mb-6">
            Passionate Full Stack Developer focused on building scalable,
            responsive, and user-friendly web applications.
          </p>

          <p className="text-lg text-gray-400 leading-8 mb-8">
            Skilled in Java, React.js, JavaScript, SQL, and modern web
            technologies.
          </p>

          <div className="flex gap-4">
            <a href="#projects" className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition duration-300 inline-flex items-center justify-center">
              View Projects
            </a>

            <a href="#contact" className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-400 hover:text-black transition duration-300 inline-flex items-center justify-center">
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.6)]">
            <img
              src="https://res.cloudinary.com/djmw5slzi/image/upload/v1778245135/my_pic_totpic.jpg"
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-6 bg-[#0b0b0b]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">
            Technical Skills
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {skills.map((skill) => (
              <div
                key={skill}
                className="bg-[#141414] border border-gray-800 rounded-3xl p-8 text-center hover:border-cyan-400 hover:scale-105 transition duration-300 shadow-lg"
              >
                <h3 className="text-xl font-semibold">{skill}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">
            Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-[#141414] border border-gray-800 rounded-3xl p-8 hover:border-cyan-400 hover:-translate-y-2 transition duration-300 shadow-xl"
              >
                <h3 className="text-2xl font-bold mb-4 text-cyan-300">
                  {project.title}
                </h3>

                <p className="text-gray-300 leading-8 mb-6">
                  {project.description}
                </p>

                <a
                  href={project.repoUrl ?? project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-cyan-400 text-black px-5 py-3 rounded-2xl font-semibold hover:bg-cyan-300 transition duration-300"
                >
                  {project.repoUrl ? 'View on GitHub' : 'View Live'}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-[#0b0b0b]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-12 text-cyan-400">
            Contact Me
          </h2>

          <div className="bg-[#141414] p-10 rounded-3xl border border-gray-800 shadow-xl">
            <div className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:outline-none focus:border-cyan-400"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:outline-none focus:border-cyan-400"
              ></textarea>

              <button className="w-full bg-cyan-400 text-black py-4 rounded-xl font-bold hover:scale-[1.02] transition duration-300">
                Send Message
              </button>
            </div>
          </div>

          <div className="mt-10 text-gray-400 space-y-2">
            <p>
              Email: <a href="mailto:umamaheshsiramsetti89@gmail.com" className="text-cyan-400 hover:text-white transition">umamaheshsiramsetti89@gmail.com</a>
            </p>
            <p>
              GitHub: <a href="https://github.com/Umamahesh89-Tech" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-white transition">github.com/Umamahesh89-Tech</a>
            </p>
            <p>
              LinkedIn: <a href="https://www.linkedin.com/public-profile/settings/" target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-white transition">linkedin.com/public-profile/settings</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
