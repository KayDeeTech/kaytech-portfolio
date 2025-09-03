import RevealOnScroll from "../RevealOnScroll";

function About() {
  const frontend = ["React", "Vue.js", "Tailwind CSS"];
  const backend = ["Node.js", "Express", "MongoDB", "Next.js", "GraphQL"];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mb-6">
            About Me
          </h2>
          <div className="rounded-xl p-8 border-white/10 border hover:translate-y-1 transition-all">
            <p className="mb-6 text-gray-300">
              I'm a passionate developer with a love for creating dynamic and
              responsive web applications.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl p-6 hover:translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Frontend Development</h3>
                <div className="flex flex-wrap gap-2">
                  {frontend.map((tech) => (
                    <span
                      key={tech}
                      className="border border-blue-500 text-gray-300 py-1 px-2 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl p-6 hover:translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Backend Development</h3>
                <div className="flex flex-wrap gap-2">
                  {backend.map((tech) => (
                    <span
                      key={tech}
                      className="border border-blue-500 text-gray-300 py-1 px-2 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Education</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong>Bachelor's Degree in Computer Science</strong> - XYZ
                  University
                </li>
                <li>
                  <strong>Master's Degree in Software Engineering</strong> - ABC
                  University
                </li>
              </ul>
            </div>
            <div className="p-6 rounded-xl border-white/10 border hover:translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Work Experience</h3>
              <ul className="text-gray-300 space-y-4">
                <li>
                  <div>
                    <h4>Software Engineer - Tech Company (2020 - Present)</h4>
                    <p className="text-gray-400">
                      Working on various projects using modern web technologies.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h4>Web Developer - Another Tech Company (2018 - 2020)</h4>
                    <p className="text-gray-400">
                      Contributed to various web development projects using
                      React and Node.js.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default About;
