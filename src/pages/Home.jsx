// src/pages/Home.jsx
import { ArrowRight, Github, Linkedin, MapPin, ExternalLink, Code2, Layers, Database } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile, skills, projects } from '../data'

export function Home() {
  const featured = projects.filter((p) => p.featured)

  return (
    <main className="pt-16">
      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        {/* Subtle background grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#14a800 1px, transparent 1px), linear-gradient(90deg, #14a800 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Green glow top-right */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-5 md:px-8 py-20 w-full">
          <div className="max-w-3xl">
            {/* Available badge */}
            {profile.available && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-50 border border-brand-200 rounded-full mb-8 animate-fade-in">
                <span className="w-2 h-2 bg-brand-500 rounded-full blink" />
                <span className="text-xs font-semibold text-brand-700 font-mono">Available for work</span>
              </div>
            )}

            {/* Name + title */}
            <h1 className="font-display text-5xl md:text-7xl font-bold text-gray-900 leading-none tracking-tight mb-4 animate-fade-up opacity-0-init" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
              Midley<br />
              <span className="text-brand-500">Joseph</span>
            </h1>

            <p className="text-lg md:text-xl font-medium text-gray-500 mb-6 animate-fade-up opacity-0-init" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
              {profile.title} · {profile.location}
            </p>

            {/* Tagline */}
            <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-10 max-w-xl animate-fade-up opacity-0-init whitespace-pre-line" style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}>
              {profile.tagline}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 animate-fade-up opacity-0-init" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors shadow-md shadow-brand-500/20"
              >
                See my work <ArrowRight size={16} />
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-200 hover:border-brand-400 hover:bg-brand-50 text-gray-700 hover:text-brand-700 font-semibold rounded-xl transition-all"
              >
                Hire me
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center border-2 border-gray-200 hover:border-gray-300 rounded-xl text-gray-500 hover:text-gray-800 transition-all">
                <Github size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center border-2 border-gray-200 hover:border-gray-300 rounded-xl text-gray-500 hover:text-gray-800 transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────── */}
      <section className="bg-gray-50 py-20 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-mono font-semibold text-brand-600 uppercase tracking-widest">About me</span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-6 leading-tight">
                Out of the shadows,<br />into production.
              </h2>
              <p className="text-gray-600 leading-relaxed text-base">{profile.bio}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Code2 size={22} className="text-brand-500" />, value: '2+', label: 'Years building' },
                { icon: <Layers size={22} className="text-brand-500" />, value: '6+', label: 'Technologies' },
                { icon: <Database size={22} className="text-brand-500" />, value: '2', label: 'Projects shipped' },
                { icon: <MapPin size={22} className="text-brand-500" />, value: 'HTI', label: 'Based in Haiti' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <div className="mb-3">{stat.icon}</div>
                  <div className="font-display text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ───────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <span className="text-xs font-mono font-semibold text-brand-600 uppercase tracking-widest">Stack</span>
          <h2 className="font-display text-3xl font-bold text-gray-900 mt-3 mb-10">Technologies I use</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((skill) => (
              <div key={skill.name} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:border-brand-200 hover:shadow-md transition-all group">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-gray-800 group-hover:text-brand-700 transition-colors">{skill.name}</span>
                  <span className="text-xs font-mono text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">{skill.category}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-500 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ────────────────────────── */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-xs font-mono font-semibold text-brand-600 uppercase tracking-widest">Work</span>
              <h2 className="font-display text-3xl font-bold text-gray-900 mt-3">Featured projects</h2>
            </div>
            <Link to="/projects" className="hidden md:inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors">
              All projects <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
              All projects <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Got a project in mind?
          </h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            I'm available for freelance work and open to new opportunities. Let's build something together.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold text-base rounded-xl transition-colors shadow-lg shadow-brand-500/25"
          >
            Let's talk <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  )
}

function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-200 transition-all overflow-hidden group">
      {/* Color band */}
      <div className="h-1.5 bg-brand-500" />
      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-700 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-5">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs font-mono px-2.5 py-1 bg-gray-50 border border-gray-100 text-gray-600 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors">
              <ExternalLink size={14} /> Live demo
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">
              <Github size={14} /> Source
            </a>
          )}
          {!project.demo && !project.github && (
            <span className="text-xs text-gray-400 font-mono italic">Links coming soon</span>
          )}
        </div>
      </div>
    </div>
  )
}
