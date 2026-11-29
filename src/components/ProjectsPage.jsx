import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  ExternalLink, 
  Github, 
  ArrowUpRight, 
  Sparkles,
  Layers,
  Code2
} from 'lucide-react';
import { BRAND, PROJECTS_DATA } from '../data/portfolioData';

export default function ProjectsPage({ onBackToHome }) {
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter categories
  const categories = ['All', 'AI Applications', 'Full-Stack', 'Frontend', 'MERN'];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'AI Applications') {
      return (
        project.badge.toLowerCase().includes('ai') || 
        project.title.toLowerCase().includes('resumeiq') ||
        project.title.toLowerCase().includes('threatlens') ||
        project.technologies.some(t => 
          t.toLowerCase().includes('api') || 
          t.toLowerCase().includes('gemini') || 
          t.toLowerCase().includes('groq') || 
          t.toLowerCase().includes('threat') || 
          t.toLowerCase().includes('python') ||
          t.toLowerCase().includes('ai')
        )
      );
    }
    if (filter === 'Full-Stack') {
      return project.badge.toLowerCase().includes('full-stack') || project.technologies.some(t => t.includes('Node') || t.includes('Express') || t.includes('Mongo'));
    }
    if (filter === 'Frontend') {
      return project.technologies.some(t => t.includes('React') || t.includes('Tailwind') || t.includes('GSAP') || t.includes('HTML'));
    }
    if (filter === 'MERN') {
      return project.technologies.some(t => t.includes('Mongo') || t.includes('Express') || t.includes('Node'));
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#130D12] text-[#F5EFF2] font-sans selection:bg-[#A85D78] selection:text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#130D12]/90 border-b border-[#3A2934]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 flex items-center justify-between">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-[#D9A7B8] hover:text-[#B6FF59] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </button>

          <a href="#" onClick={onBackToHome} className="font-heading font-bold text-lg text-[#F5EFF2]">
            Amna Jameel
          </a>

          <a
            href="mailto:i.amnajameel@gmail.com"
            className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 rounded-lg bg-[#A85D78] text-white text-xs font-heading font-semibold hover:bg-[#8D4660] transition-colors"
          >
            Contact
          </a>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16">
        {/* Page Title */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#211720] border border-[#3A2934] text-xs font-mono text-[#B6FF59] mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Archive &amp; Showcase</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tight text-[#F5EFF2] mb-3">
            All Projects.
          </h1>
          <p className="text-sm sm:text-base text-[#A99BA3] font-sans leading-relaxed">
            A comprehensive catalog of applications, web platforms, prototypes, and open-source explorations crafted with modern engineering practices.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-[#B6FF59] text-[#130D12] font-bold shadow-md shadow-[#B6FF59]/20'
                    : 'bg-[#211720] text-[#A99BA3] border border-[#3A2934] hover:text-white hover:border-[#A85D78]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl bg-[#211720] border border-[#3A2934] hover:border-[#A85D78]/70 transition-all duration-300 shadow-xl hover:shadow-[#A85D78]/10 overflow-hidden"
            >
              <div>
                {/* Visual Image Preview */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#130D12] border-b border-[#3A2934]/60">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                      <Code2 className="w-8 h-8 text-[#A85D78] mb-2" />
                      <h4 className="font-heading font-bold text-sm text-[#F5EFF2]">{project.title}</h4>
                      <p className="text-[11px] font-mono text-[#D9A7B8]">{project.tagline}</p>
                    </div>
                  )}

                  {/* Top floating badge */}
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#130D12]/90 border border-[#3A2934] text-[#B6FF59] backdrop-blur-sm">
                      {project.badge}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <div className="text-[11px] font-mono font-bold text-[#B6FF59] mb-1">
                    PROJECT // {project.num}
                  </div>
                  <h3 className="text-xl font-heading font-bold text-[#F5EFF2] mb-1 group-hover:text-[#D9A7B8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-[#D9A7B8] mb-3">
                    {project.tagline}
                  </p>
                  <p className="text-xs text-[#A99BA3] leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.technologies.slice(0, 5).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#130D12] border border-[#3A2934] text-[#D9A7B8]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 text-[#A99BA3]">
                        +{project.technologies.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="px-5 sm:px-6 py-3.5 border-t border-[#3A2934] flex items-center justify-between gap-3 bg-[#1A1219]/40">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#B6FF59] hover:underline"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-[#A99BA3]/60">Demo Available on Request</span>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-[#D9A7B8] hover:text-white"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#3A2934] py-8 text-center text-xs font-mono text-[#A99BA3]">
        <div className="max-w-7xl mx-auto px-4">
          © {new Date().getFullYear()} <span className="text-[#F5EFF2]">Amna Jameel</span>. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
