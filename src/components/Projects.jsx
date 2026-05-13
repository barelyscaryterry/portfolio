const projects = [
  {
    title: 'Project Alpha',
    description:
      'A full-stack web application with real-time collaboration features. Built with React, Node.js, and WebSockets.',
    tags: ['React', 'Node.js', 'WebSockets', 'PostgreSQL'],
    github: '#',
    live: '#',
  },
  {
    title: 'Dev Tools CLI',
    description:
      'A command-line toolkit that automates common developer workflows — scaffolding, testing, and deployments.',
    tags: ['TypeScript', 'Node.js', 'CLI'],
    github: '#',
    live: null,
  },
  {
    title: 'Data Dashboard',
    description:
      'An analytics dashboard for visualizing large datasets with interactive charts and filterable views.',
    tags: ['React', 'D3.js', 'Python', 'FastAPI'],
    github: '#',
    live: '#',
  },
  {
    title: 'Open Source Library',
    description:
      'A utility library for common data transformations, published to npm with full TypeScript types.',
    tags: ['TypeScript', 'npm', 'Jest'],
    github: '#',
    live: '#',
  },
]

function ProjectCard({ project }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-4 hover:border-gray-600 transition-colors duration-200">
      <div>
        <h3 className="text-white font-semibold text-lg mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
      </div>
      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-1 bg-indigo-950 text-indigo-300 rounded-md border border-indigo-900"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-3 pt-2 border-t border-gray-800">
        <a
          href={project.github}
          className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
        >
          GitHub →
        </a>
        {project.live && (
          <a
            href={project.live}
            className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
          >
            Live Demo →
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-gray-950">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Projects</h2>
        <p className="text-gray-400 mb-12 max-w-xl">
          A selection of things I've built — personal projects, open-source contributions, and professional work.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
