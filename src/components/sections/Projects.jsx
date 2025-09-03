import RevealOnScroll from "../RevealOnScroll";

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mb-6">
            My Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1 */}
            <div className="rounded-xl p-6 border border-white/10 hover:translate-y-1 hover:border-blue-500/30  transition-all">
              <h3 className="text-xl font-bold mb-2">Cloud Platform</h3>
              <p className="text-gray-400 mb-4">
                Brief description of the project goes here. It showcases the
                main features and technologies used.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "Node.js", "CSS"].map((tech) => (
                  <span
                    key={tech}
                    className="border bg-blue-500/10  border-white/10 hover:-translate-y-1 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.5)] transition-all text-blue-500  py-1 px-3 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Project
                </a>
              </div>
            </div>
            {/* Project 2 */}
            <div className="rounded-xl p-6 border border-white/10 hover:translate-y-1 hover:border-blue-500/30  transition-all">
              <h3 className="text-xl font-bold mb-2">Cloud Platform</h3>
              <p className="text-gray-400 mb-4">
                Brief description of the project goes here. It showcases the
                main features and technologies used.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "Node.js", "CSS"].map((tech) => (
                  <span
                    key={tech}
                    className="border bg-blue-500/10  border-white/10 hover:-translate-y-1 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.5)] transition-all text-blue-500  py-1 px-3 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Project
                </a>
              </div>
            </div>
            {/* Project 3 */}
            <div className="rounded-xl p-6 border border-white/10 hover:translate-y-1 hover:border-blue-500/30  transition-all">
              <h3 className="text-xl font-bold mb-2">Cloud Platform</h3>
              <p className="text-gray-400 mb-4">
                Brief description of the project goes here. It showcases the
                main features and technologies used.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "Node.js", "CSS"].map((tech) => (
                  <span
                    key={tech}
                    className="border bg-blue-500/10  border-white/10 hover:-translate-y-1 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.5)] transition-all text-blue-500  py-1 px-3 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Project
                </a>
              </div>
            </div>
            {/* Project 4 */}
            <div className="rounded-xl p-6 border border-white/10 hover:translate-y-1 hover:border-blue-500/30  transition-all">
              <h3 className="text-xl font-bold mb-2">Cloud Platform</h3>
              <p className="text-gray-400 mb-4">
                Brief description of the project goes here. It showcases the
                main features and technologies used.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {["React", "Node.js", "CSS"].map((tech) => (
                  <span
                    key={tech}
                    className="border bg-blue-500/10  border-white/10 hover:-translate-y-1 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.5)] transition-all text-blue-500  py-1 px-3 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default Projects;
