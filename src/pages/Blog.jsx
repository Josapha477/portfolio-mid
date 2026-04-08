// src/pages/Blog.jsx
import { Clock, Tag, ArrowRight } from 'lucide-react'
import { blogPosts } from '../data'

export function Blog() {
  return (
    <main className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <span className="text-xs font-mono font-semibold text-brand-600 uppercase tracking-widest">Writing</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-3">Blog</h1>
        <p className="text-gray-500 mb-12 max-w-xl">Thoughts on development, tools, and the self-taught journey.</p>

        <div className="space-y-4">
          {blogPosts.map((post) => (
            <article key={post.id} className={`bg-white rounded-2xl border shadow-sm transition-all overflow-hidden ${
              post.published
                ? 'border-gray-100 hover:border-brand-200 hover:shadow-md cursor-pointer group'
                : 'border-gray-100 opacity-70'
            }`}>
              <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  {/* Date + read time */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-mono text-gray-400">{post.date}</span>
                    <span className="text-gray-200">·</span>
                    <span className="text-xs font-mono text-gray-400 flex items-center gap-1">
                      <Clock size={11} /> {post.readTime}
                    </span>
                    {!post.published && (
                      <span className="text-xs font-mono px-2 py-0.5 bg-amber-50 text-amber-600 border border-amber-200 rounded-full">
                        Coming soon
                      </span>
                    )}
                  </div>

                  <h2 className={`font-display text-xl font-bold mb-2 transition-colors ${
                    post.published ? 'text-gray-900 group-hover:text-brand-700' : 'text-gray-700'
                  }`}>
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{post.excerpt}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-xs font-mono px-2 py-0.5 bg-gray-50 border border-gray-100 text-gray-500 rounded-full flex items-center gap-1">
                        <Tag size={9} /> {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {post.published && (
                  <div className="shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600 group-hover:bg-brand-500 group-hover:text-white transition-all">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
