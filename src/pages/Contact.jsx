// src/pages/Contact.jsx
import { Mail, Github, Linkedin, MapPin, Send } from 'lucide-react'
import { profile } from '../data'

export function Contact() {
  return (
    <main className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <span className="text-xs font-mono font-semibold text-brand-600 uppercase tracking-widest">Contact</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-3">Let's work together</h1>
        <p className="text-gray-500 mb-14 max-w-lg">
          Have a project in mind? Looking for a developer? I'm available and ready to build something great.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: info */}
          <div className="space-y-5">
            <ContactRow icon={<Mail size={18} className="text-brand-500" />} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <ContactRow icon={<Github size={18} className="text-brand-500" />} label="GitHub" value="github.com/midley" href={profile.github} />
            <ContactRow icon={<Linkedin size={18} className="text-brand-500" />} label="LinkedIn" value="linkedin.com/in/midley" href={profile.linkedin} />
            <ContactRow icon={<MapPin size={18} className="text-brand-500" />} label="Location" value="Haiti 🇭🇹 · Remote worldwide" />

            <div className="pt-4 p-5 bg-brand-50 border border-brand-100 rounded-2xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 bg-brand-500 rounded-full blink" />
                <span className="text-sm font-semibold text-brand-700">Currently available</span>
              </div>
              <p className="text-sm text-brand-600">
                Open to freelance projects, part-time work, and full-time remote positions.
              </p>
            </div>
          </div>

          {/* Right: simple mailto form */}
          <div className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm">
            <h2 className="font-display text-xl font-bold text-gray-900 mb-6">Send me a message</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Your name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10 text-sm placeholder:text-gray-300 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Your email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10 text-sm placeholder:text-gray-300 transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your project…"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10 text-sm placeholder:text-gray-300 transition resize-none"
                />
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-xl transition-colors shadow-md shadow-brand-500/20"
              >
                <Send size={15} /> Send via email
              </a>
              <p className="text-xs text-gray-400 text-center">
                This opens your email client with the message ready to send.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function ContactRow({ icon, label, value, href }) {
  const inner = (
    <div className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:border-brand-200 transition-all group">
      <div className="w-10 h-10 bg-brand-50 rounded-lg flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-400 font-mono">{label}</p>
        <p className="text-sm font-semibold text-gray-800 group-hover:text-brand-700 transition-colors">{value}</p>
      </div>
    </div>
  )

  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
  }
  return <div>{inner}</div>
}
