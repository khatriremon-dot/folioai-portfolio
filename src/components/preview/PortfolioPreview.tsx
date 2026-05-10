"use client";

import { ArrowLeft, Edit, ExternalLink, Mail, Github, Linkedin, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useAppStore, templates } from "@/lib/store";

export default function PortfolioPreview() {
  const portfolioData = useAppStore((s) => s.portfolioData);
  const setView = useAppStore((s) => s.setView);
  const {
    name,
    title,
    bio,
    skills,
    projects,
    experience,
    templateId,
    accentColor,
    email,
    website,
    github,
    linkedin,
  } = portfolioData;

  const displayName = name || "Your Name";
  const template = templates.find((t) => t.id === templateId);

  const renderMinimalTemplate = () => (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <header className="pt-20 pb-16 px-4 text-center">
        <div
          className="w-24 h-24 rounded-full mx-auto mb-6"
          style={{ backgroundColor: accentColor }}
        />
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          {displayName}
        </h1>
        <p className="text-lg mt-2" style={{ color: accentColor }}>
          {title}
        </p>
        {bio && (
          <p className="max-w-xl mx-auto mt-4 text-gray-500 leading-relaxed">
            {bio}
          </p>
        )}
        <div className="flex justify-center gap-4 mt-6">
          {email && (
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <Mail className="size-4" />
              {email}
            </a>
          )}
          {github && (
            <a
              href={github.startsWith("http") ? github : `https://${github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <Github className="size-4" />
              GitHub
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin.startsWith("http") ? linkedin : `https://${linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <Linkedin className="size-4" />
              LinkedIn
            </a>
          )}
          {website && (
            <a
              href={website.startsWith("http") ? website : `https://${website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <Globe className="size-4" />
              Website
            </a>
          )}
        </div>
      </header>

      {/* Skills */}
      {skills.length > 0 && (
        <section className="py-12 px-4 border-t">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-6">
              Skills
            </h2>
            <div className="flex flex-wrap justify-center gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-sm font-medium border"
                  style={{
                    borderColor: accentColor + "40",
                    color: accentColor,
                    backgroundColor: accentColor + "08",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="py-12 px-4 border-t">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-8 text-center">
              Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {projects.map((project, i) => (
                <div key={i} className="border rounded-xl p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {project.title || "Untitled Project"}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                  {project.tech && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tech.split(",").map((t, j) => (
                        <Badge
                          key={j}
                          variant="secondary"
                          className="text-xs"
                        >
                          {t.trim()}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {project.link && (
                    <a
                      href={project.link.startsWith("http") ? project.link : `https://${project.link}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm mt-3 font-medium hover:underline"
                      style={{ color: accentColor }}
                    >
                      View Project <ExternalLink className="size-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="py-12 px-4 border-t">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-8 text-center">
              Experience
            </h2>
            <div className="space-y-8">
              {experience.map((exp, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-3 h-3 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: accentColor }}
                    />
                    {i < experience.length - 1 && (
                      <div
                        className="w-0.5 flex-1 mt-1"
                        style={{ backgroundColor: accentColor + "20" }}
                      />
                    )}
                  </div>
                  <div className="pb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {exp.role || "Role"}
                    </h3>
                    <p className="text-sm" style={{ color: accentColor }}>
                      {exp.company}
                      {exp.period && (
                        <span className="text-gray-400 ml-2">{exp.period}</span>
                      )}
                    </p>
                    {exp.description && (
                      <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                        {exp.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t py-8 px-4 text-center">
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} {displayName}. Built with{" "}
          <span className="font-medium" style={{ color: accentColor }}>
            FolioAI
          </span>
        </p>
      </footer>
    </div>
  );

  const renderModernTemplate = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header with sidebar style */}
      <div
        className="py-16 px-4 sm:px-8 text-white"
        style={{
          background: `linear-gradient(135deg, ${accentColor}, ${accentColor}dd)`,
        }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-white/20 flex-shrink-0" />
          <div className="text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-bold">{displayName}</h1>
            <p className="text-lg mt-1 text-white/80">{title}</p>
            {bio && (
              <p className="max-w-lg mt-3 text-white/70 leading-relaxed text-sm">
                {bio}
              </p>
            )}
            <div className="flex flex-wrap gap-4 mt-4 justify-center sm:justify-start">
              {email && (
                <a href={`mailto:${email}`} className="text-sm text-white/70 hover:text-white">
                  <Mail className="size-4 inline mr-1" />
                  {email}
                </a>
              )}
              {github && (
                <a
                  href={github.startsWith("http") ? github : `https://${github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white"
                >
                  <Github className="size-4 inline mr-1" />
                  GitHub
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.startsWith("http") ? linkedin : `https://${linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white"
                >
                  <Linkedin className="size-4 inline mr-1" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <section className="py-10 px-4 bg-white border-b">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">
              Technical Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-sm rounded-lg font-medium"
                  style={{
                    backgroundColor: accentColor + "12",
                    color: accentColor,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 py-12">
          {/* Projects */}
          {projects.length > 0 && (
            <div className="lg:col-span-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-6">
                Projects
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {projects.map((project, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-xl border p-5 hover:shadow-md transition-shadow"
                  >
                    <div
                      className="w-full h-2 rounded-full mb-4"
                      style={{
                        background: `linear-gradient(90deg, ${accentColor}, ${accentColor}60)`,
                      }}
                    />
                    <h3 className="font-semibold text-gray-900">
                      {project.title || "Untitled"}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">{project.description}</p>
                    {project.tech && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {project.tech.split(",").map((t, j) => (
                          <span
                            key={j}
                            className="px-1.5 py-0.5 text-[11px] rounded bg-gray-100 text-gray-600"
                          >
                            {t.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experience sidebar */}
          {experience.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-6">
                Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp, i) => (
                  <div key={i} className="bg-white rounded-xl border p-4">
                    <div
                      className="w-full h-1 rounded-full mb-3"
                      style={{ backgroundColor: accentColor + "30" }}
                    />
                    <h3 className="font-semibold text-sm text-gray-900">
                      {exp.role || "Role"}
                    </h3>
                    <p className="text-xs font-medium" style={{ color: accentColor }}>
                      {exp.company}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{exp.period}</p>
                    {exp.description && (
                      <p className="text-xs text-gray-500 mt-2">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="border-t py-6 px-4 text-center bg-white">
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} {displayName}. Built with{" "}
          <span className="font-medium" style={{ color: accentColor }}>
            FolioAI
          </span>
        </p>
      </footer>
    </div>
  );

  const renderCreativeTemplate = () => (
    <div className="min-h-screen bg-white">
      {/* Bold header */}
      <header className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${accentColor}, ${accentColor}bb, ${accentColor}88)`,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_0%,transparent_70%)] opacity-10" />
        <div className="relative py-20 sm:py-28 px-4 text-white">
          <div className="max-w-4xl mx-auto">
            <div className="w-16 h-1 bg-white/40 mb-6" />
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-none">
              {displayName}
            </h1>
            <p className="text-xl sm:text-2xl mt-3 font-medium text-white/80">
              {title}
            </p>
            {bio && (
              <p className="max-w-xl mt-4 text-white/60 leading-relaxed">
                {bio}
              </p>
            )}
            <div className="flex flex-wrap gap-4 mt-8">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm hover:bg-white/20 transition-colors"
                >
                  <Mail className="size-4 inline mr-1.5" />
                  {email}
                </a>
              )}
              {github && (
                <a
                  href={github.startsWith("http") ? github : `https://${github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm hover:bg-white/20 transition-colors"
                >
                  <Github className="size-4 inline mr-1.5" />
                  GitHub
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.startsWith("http") ? linkedin : `https://${linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm hover:bg-white/20 transition-colors"
                >
                  <Linkedin className="size-4 inline mr-1.5" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Skills */}
      {skills.length > 0 && (
        <section className="py-14 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-6">
              What I Work With
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm rounded-sm font-bold text-white"
                  style={{ backgroundColor: accentColor }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="py-14 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
              Selected Work
            </h2>
            <div className="space-y-6">
              {projects.map((project, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden border hover:shadow-lg transition-shadow"
                  style={{ borderLeft: `4px solid ${accentColor}` }}
                >
                  <div className="p-6 sm:p-8 bg-gray-50">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-gray-900">
                        {project.title || "Untitled Project"}
                      </h3>
                      {project.link && (
                        <a
                          href={project.link.startsWith("http") ? project.link : `https://${project.link}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="size-4 text-gray-400 hover:text-gray-600" />
                        </a>
                      )}
                    </div>
                    <p className="text-gray-500 mt-2 leading-relaxed">
                      {project.description}
                    </p>
                    {project.tech && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.tech.split(",").map((t, j) => (
                          <span
                            key={j}
                            className="px-2 py-0.5 text-xs rounded font-medium"
                            style={{
                              backgroundColor: accentColor + "12",
                              color: accentColor,
                            }}
                          >
                            {t.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="py-14 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
              My Journey
            </h2>
            <div className="relative pl-8">
              <div
                className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full"
                style={{ backgroundColor: accentColor + "20" }}
              />
              <div className="space-y-10">
                {experience.map((exp, i) => (
                  <div key={i} className="relative">
                    <div
                      className="absolute -left-8 top-1 w-4 h-4 rounded-full border-[3px] border-white"
                      style={{ backgroundColor: accentColor }}
                    />
                    <h3 className="text-lg font-bold text-gray-900">
                      {exp.role || "Role"}
                    </h3>
                    <p className="text-sm font-medium" style={{ color: accentColor }}>
                      {exp.company} · {exp.period}
                    </p>
                    {exp.description && (
                      <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className="border-t py-8 px-4 text-center">
        <p className="text-sm text-gray-400">
          &copy; {new Date().getFullYear()} {displayName}. Built with{" "}
          <span className="font-medium" style={{ color: accentColor }}>
            FolioAI
          </span>
        </p>
      </footer>
    </div>
  );

  const renderDarkTemplate = () => (
    <div className="min-h-screen" style={{ backgroundColor: "#0f172a" }}>
      {/* Dark header */}
      <div
        className="py-16 px-4 sm:px-8 text-white"
        style={{
          background: `linear-gradient(135deg, #1e1b4b, #312e81, #4338ca)`,
        }}
      >
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-white/10 flex-shrink-0 border border-white/20" />
          <div className="text-center sm:text-left">
            <h1 className="text-3xl sm:text-4xl font-bold">{displayName}</h1>
            <p className="text-lg mt-1 text-white/70">{title}</p>
            {bio && (
              <p className="max-w-lg mt-3 text-white/50 leading-relaxed text-sm">{bio}</p>
            )}
            <div className="flex flex-wrap gap-4 mt-4 justify-center sm:justify-start">
              {email && (
                <a href={`mailto:${email}`} className="text-sm text-white/50 hover:text-white/80">
                  <Mail className="size-4 inline mr-1" />{email}
                </a>
              )}
              {github && (
                <a href={github.startsWith("http") ? github : `https://${github}`} target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-white/80">
                  <Github className="size-4 inline mr-1" />GitHub
                </a>
              )}
              {linkedin && (
                <a href={linkedin.startsWith("http") ? linkedin : `https://${linkedin}`} target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-white/80">
                  <Linkedin className="size-4 inline mr-1" />LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <section className="py-10 px-4 border-b border-white/10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="px-3 py-1 text-sm rounded-lg font-medium bg-white/10 text-white/80">{skill}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.length > 0 && (
            <div className="lg:col-span-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-6">Projects</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {projects.map((project, i) => (
                  <div key={i} className="bg-white/5 rounded-xl border border-white/10 p-5 hover:bg-white/10 transition-colors">
                    <h3 className="font-semibold text-white">{project.title || "Untitled"}</h3>
                    <p className="text-sm text-white/40 mt-1">{project.description}</p>
                    {project.tech && (
                      <div className="flex flex-wrap gap-1 mt-3">
                        {project.tech.split(",").map((t, j) => (
                          <span key={j} className="px-1.5 py-0.5 text-[11px] rounded bg-white/10 text-white/50">{t.trim()}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          {experience.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-6">Experience</h2>
              <div className="space-y-4">
                {experience.map((exp, i) => (
                  <div key={i} className="bg-white/5 rounded-xl border border-white/10 p-4">
                    <h3 className="font-semibold text-sm text-white">{exp.role || "Role"}</h3>
                    <p className="text-xs text-white/40">{exp.company}</p>
                    <p className="text-xs text-white/20 mt-0.5">{exp.period}</p>
                    {exp.description && <p className="text-xs text-white/30 mt-2">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <footer className="border-t border-white/10 py-6 px-4 text-center">
        <p className="text-sm text-white/20">&copy; {new Date().getFullYear()} {displayName}. Built with <span className="text-white/40">FolioAI</span></p>
      </footer>
    </div>
  );

  const renderBoldTemplate = () => (
    <div className="min-h-screen bg-white">
      {/* Bold hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${accentColor}, ${accentColor}bb, ${accentColor}88)` }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_0%,transparent_70%)] opacity-10" />
        <div className="relative py-20 sm:py-28 px-4 text-white">
          <div className="max-w-4xl mx-auto">
            <div className="w-16 h-1 bg-white/40 mb-6" />
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-none">{displayName}</h1>
            <p className="text-xl sm:text-2xl mt-3 font-medium text-white/80">{title}</p>
            {bio && <p className="max-w-xl mt-4 text-white/60 leading-relaxed">{bio}</p>}
            <div className="flex flex-wrap gap-4 mt-8">
              {email && (
                <a href={`mailto:${email}`} className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm hover:bg-white/20 transition-colors">
                  <Mail className="size-4 inline mr-1.5" />{email}
                </a>
              )}
              {github && (
                <a href={github.startsWith("http") ? github : `https://${github}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm hover:bg-white/20 transition-colors">
                  <Github className="size-4 inline mr-1.5" />GitHub
                </a>
              )}
              {linkedin && (
                <a href={linkedin.startsWith("http") ? linkedin : `https://${linkedin}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm hover:bg-white/20 transition-colors">
                  <Linkedin className="size-4 inline mr-1.5" />LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Skills */}
      {skills.length > 0 && (
        <section className="py-14 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-6">What I Work With</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="px-4 py-2 text-sm rounded-sm font-bold text-white" style={{ backgroundColor: accentColor }}>{skill}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="py-14 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-8">Selected Work</h2>
            <div className="space-y-6">
              {projects.map((project, i) => (
                <div key={i} className="rounded-xl overflow-hidden border hover:shadow-lg transition-shadow" style={{ borderLeft: `4px solid ${accentColor}` }}>
                  <div className="p-6 sm:p-8 bg-gray-50">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-gray-900">{project.title || "Untitled Project"}</h3>
                      {project.link && (
                        <a href={project.link.startsWith("http") ? project.link : `https://${project.link}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="size-4 text-gray-400 hover:text-gray-600" />
                        </a>
                      )}
                    </div>
                    <p className="text-gray-500 mt-2 leading-relaxed">{project.description}</p>
                    {project.tech && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.tech.split(",").map((t, j) => (
                          <span key={j} className="px-2 py-0.5 text-xs rounded font-medium" style={{ backgroundColor: accentColor + "12", color: accentColor }}>{t.trim()}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="py-14 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-8">My Journey</h2>
            <div className="relative pl-8">
              <div className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full" style={{ backgroundColor: accentColor + "20" }} />
              <div className="space-y-10">
                {experience.map((exp, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-8 top-1 w-4 h-4 rounded-full border-[3px] border-white" style={{ backgroundColor: accentColor }} />
                    <h3 className="text-lg font-bold text-gray-900">{exp.role || "Role"}</h3>
                    <p className="text-sm font-medium" style={{ color: accentColor }}>{exp.company} · {exp.period}</p>
                    {exp.description && <p className="text-sm text-gray-500 mt-2 leading-relaxed">{exp.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className="border-t py-8 px-4 text-center">
        <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} {displayName}. Built with <span className="font-medium" style={{ color: accentColor }}>FolioAI</span></p>
      </footer>
    </div>
  );

  const renderElegantTemplate = () => (
    <div className="min-h-screen" style={{ backgroundColor: "#faf9f7" }}>
      {/* Elegant header */}
      <header className="pt-20 pb-16 px-4 text-center">
        <div className="w-24 h-24 rounded-full mx-auto mb-6 border-2" style={{ borderColor: accentColor, backgroundColor: accentColor + "10" }} />
        <h1 className="text-3xl sm:text-4xl font-light tracking-wide text-gray-900">{displayName}</h1>
        <p className="text-base mt-2 font-light tracking-wider uppercase" style={{ color: accentColor }}>{title}</p>
        <div className="w-12 h-[1px] mx-auto mt-4" style={{ backgroundColor: accentColor + "40" }} />
        {bio && <p className="max-w-lg mx-auto mt-4 text-gray-500 leading-relaxed italic">{bio}</p>}
        <div className="flex justify-center gap-4 mt-6">
          {email && (
            <a href={`mailto:${email}`} className="text-sm text-gray-400 hover:text-gray-600 transition-colors"><Mail className="size-4 inline mr-1" />{email}</a>
          )}
          {github && (
            <a href={github.startsWith("http") ? github : `https://${github}`} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-gray-600 transition-colors"><Github className="size-4 inline mr-1" />GitHub</a>
          )}
          {linkedin && (
            <a href={linkedin.startsWith("http") ? linkedin : `https://${linkedin}`} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-gray-600 transition-colors"><Linkedin className="size-4 inline mr-1" />LinkedIn</a>
          )}
          {website && (
            <a href={website.startsWith("http") ? website : `https://${website}`} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-gray-600 transition-colors"><Globe className="size-4 inline mr-1" />Website</a>
          )}
        </div>
      </header>

      {/* Skills */}
      {skills.length > 0 && (
        <section className="py-10 px-4 border-t" style={{ borderColor: accentColor + "15" }}>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xs font-light uppercase tracking-[0.2em] text-gray-400 mb-5">Expertise</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {skills.map((skill) => (
                <span key={skill} className="px-3 py-1.5 rounded-full text-sm font-light border" style={{ borderColor: accentColor + "30", color: accentColor, backgroundColor: "transparent" }}>{skill}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xs font-light uppercase tracking-[0.2em] text-gray-400 mb-8 text-center">Projects</h2>
            <div className="space-y-4">
              {projects.map((project, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-medium text-gray-900">{project.title || "Untitled Project"}</h3>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">{project.description}</p>
                  {project.tech && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {project.tech.split(",").map((t, j) => (
                        <Badge key={j} variant="secondary" className="text-xs">{t.trim()}</Badge>
                      ))}
                    </div>
                  )}
                  {project.link && (
                    <a href={project.link.startsWith("http") ? project.link : `https://${project.link}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm mt-3 font-light hover:underline" style={{ color: accentColor }}>
                      View Project <ExternalLink className="size-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="py-12 px-4 border-t" style={{ borderColor: accentColor + "15" }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xs font-light uppercase tracking-[0.2em] text-gray-400 mb-8 text-center">Experience</h2>
            <div className="space-y-6">
              {experience.map((exp, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{exp.role || "Role"}</h3>
                      <p className="text-sm font-light" style={{ color: accentColor }}>{exp.company}</p>
                    </div>
                    <span className="text-xs text-gray-400">{exp.period}</span>
                  </div>
                  {exp.description && <p className="text-sm text-gray-500 mt-2 leading-relaxed">{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="border-t py-8 px-4 text-center" style={{ borderColor: accentColor + "15" }}>
        <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} {displayName}. Built with <span className="font-light" style={{ color: accentColor }}>FolioAI</span></p>
      </footer>
    </div>
  );

  const renderTemplate = () => {
    const layout = template?.layout;
    if (layout === "modern" && templateId !== "dark") return renderModernTemplate();
    if (templateId === "dark") return renderDarkTemplate();
    if (layout === "creative") return renderCreativeTemplate();
    if (templateId === "bold") return renderBoldTemplate();
    if (templateId === "elegant") return renderElegantTemplate();
    return renderMinimalTemplate();
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b">
        <div className="mx-auto max-w-7xl px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView("builder")}
              className="text-muted-foreground"
            >
              <Edit className="size-4 mr-1.5" />
              Edit Portfolio
            </Button>
            <Separator orientation="vertical" className="h-5" />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setView("landing")}
              className="text-muted-foreground"
            >
              <ArrowLeft className="size-4 mr-1.5" />
              Home
            </Button>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="hidden sm:inline">Preview Mode</span>
            <span className="inline-flex h-2 w-2 rounded-full bg-green-500" />
          </div>
        </div>
      </div>

      {/* Template content */}
      <div className="pt-12 flex-1">
        {renderTemplate()}
      </div>
    </div>
  );
}
