function MobileMenu({ isMenuOpen, setIsMenuOpen }) {
  return (
    <div
      className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.8)] flex flex-col ease-in-out z-40 transition-all duration-300 ${
        isMenuOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="absolute top-6 right-6 text-white focus:outline-none text-2xl p-4">
        <button onClick={() => setIsMenuOpen(false)} className="text-white">
          &times;
        </button>
      </div>
      <div className="flex flex-col items-center justify-center h-screen">
        <a
          href="#home"
          className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300 hover:scale-105 ${
            isMenuOpen ? "opacity-100 transition-y-5" : "opacity-0"
          }`}
          onClick={() => setIsMenuOpen(false)}
        >
          Home
        </a>
        <a
          href="#about"
          className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300 hover:scale-105 ${
            isMenuOpen ? "opacity-100 transition-y-5" : "opacity-0"
          }`}
          onClick={() => setIsMenuOpen(false)}
        >
          About
        </a>
        <a
          href="#projects"
          className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300 hover:scale-105 ${
            isMenuOpen ? "opacity-100 transition-y-5" : "opacity-0"
          }`}
          onClick={() => setIsMenuOpen(false)}
        >
          Projects
        </a>
        <a
          href="#contact"
          className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300 hover:scale-105 ${
            isMenuOpen ? "opacity-100 transition-y-5" : "opacity-0"
          }`}
          onClick={() => setIsMenuOpen(false)}
        >
          Contact
        </a>
      </div>
    </div>
  );
}

export default MobileMenu;
