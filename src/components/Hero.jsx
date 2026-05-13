export default function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gray-950"
    >
      <div className="max-w-3xl">
        <p className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-4">
          Hello, I'm
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold text-white leading-tight mb-6">
          Terrence Moran
        </h1>
        <p className="text-xl sm:text-2xl text-gray-400 mb-10 leading-relaxed">
          Software engineer building thoughtful, performant applications.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors duration-200"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white font-medium rounded-lg transition-colors duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
