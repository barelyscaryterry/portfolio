export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-gray-950">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Get in Touch</h2>
        <p className="text-gray-400 mb-10 leading-relaxed">
          I'm open to new opportunities and interesting projects. Drop me a message
          and I'll get back to you.
        </p>
        <a
          href="mailto:terrencepmoran@gmail.com"
          className="inline-block px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors duration-200 text-lg"
        >
          terrencepmoran@gmail.com
        </a>
        <div className="flex justify-center gap-6 mt-10">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
          >
            LinkedIn
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
          >
            Twitter
          </a>
        </div>
      </div>
    </section>
  )
}
