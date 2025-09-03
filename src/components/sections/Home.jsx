import RevealOnScroll from "../RevealOnScroll";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="text-center px-4 z-40">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-600">
            Hi, I'm Kay<span className="">Tech</span>
          </h1>
          <p className="text-lg text-center text-gray-400 mb-8 max-w-lg mx-auto">
            I'm a Fullstack Developer who loves crafting beautiful, scalable web
            applications. My goal is to create seamless user experiences that
            are both functional and aesthetically pleasing.
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="#projects"
              className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:translate-y-0.5 hover:shadow-[0_px_15px_rgba(59,130,246,0.4)] inline-block"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-blue-500 text-blue-500 py-3 px-6 rounded font-medium transition relative overflow-hidden hover:translate-y-0.5 hover:shadow-[0_px_15px_rgba(59,130,246,0.2)] hover:bg-blue-500 hover:text-white inline-block"
            >
              Contact Me
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default Home;
