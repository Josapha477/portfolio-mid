// src/components/Footer.jsx
import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data'

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white mt-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} <span className="font-semibold text-gray-600">Midley Joseph</span> — Built with React + Vite
        </p>
        <div className="flex items-center gap-3">
          <SocialLink href={profile.github}   icon={<Github size={17} />}   label="GitHub" />
          <SocialLink href={profile.linkedin} icon={<Linkedin size={17} />} label="LinkedIn" />
          <SocialLink href={`mailto:${profile.email}`} icon={<Mail size={17} />} label="Email" />
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
    >
      {icon}
    </a>
  )
}
