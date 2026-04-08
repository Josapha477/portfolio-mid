// src/pages/Projects.jsx
import { ExternalLink, Github } from 'lucide-react'
import { projects } from '../data'

export function Projects() {
  return (
    <main className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <span className="text-xs font-mono font-semibold text-brand-600 uppercase tracking-widest">Portfolio</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-3">My projects</h1>
        <p className="text-gray-500 mb-12 max-w-xl">Things I've built — from side projects to real-world solutions.</p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-200 transition-all overflow-hidden group">
              <div className="h-1.5 bg-brand-500" />
              <div className="p-7">
                <h2 className="font-display text-2xl font-bold text-gray-900 mb-3 group-hover:text-brand-700 transition-colors">
                  {project.title}
                </h2>
                <p className="text-gray-500 leading-relaxed mb-6 text-sm">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono px-2.5 py-1 bg-gray-50 border border-gray-100 text-gray-600 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-lg transition-colors">
                      <ExternalLink size={14} /> Live demo
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-900 text-sm font-medium rounded-lg transition-colors">
                      <Github size={14} /> GitHub
                    </a>
                  )}
                  {!project.demo && !project.github && (
                    <span className="text-xs text-gray-400 font-mono italic">Links coming soon</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
