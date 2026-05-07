"use client";

import { useAppStore, templates } from "@/lib/store";

export default function PreviewPanel() {
  const portfolioData = useAppStore((s) => s.portfolioData);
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

  const template = templates.find((t) => t.id === templateId);

  const renderContent = () => {
    if (templateId === "modern" || templateId === "dark") {
      return renderModernLayout();
    }
    if (templateId === "creative") {
      return renderCreativeLayout();
    }
    return renderMinimalLayout();
  };

  const renderMinimalLayout = () => (
    <div className="min-h-full bg-white">
      {/* Header */}
      <div className="text-center py-8 px-4">
        <div
          className="w-16 h-16 rounded-full mx-auto mb-3"
          style={{ backgroundColor: accentColor }}
        />
        <h1
          className="text-lg font-bold"
          style={{ color: name ? "inherit" : "#9ca3af" }}
        >
          {name || "Your Name"}
        </h1>
        <p className="text-xs mt-0.5" style={{ color: accentColor }}>
          {title}
        </p>
      </div>

      {/* Bio */}
      <div className="px-4 pb-4">
        <p className="text-[10px] text-gray-500 text-center leading-relaxed">
          {bio}
        </p>
      </div>

      {/* Links */}
      {(email || website || github || linkedin) && (
        <div className="flex justify-center gap-3 px-4 pb-4">
          {email && <span className="text-[9px] text-gray-400">{email}</span>}
          {github && (
            <span className="text-[9px]" style={{ color: accentColor }}>
              GitHub
            </span>
          )}
          {linkedin && (
            <span className="text-[9px]" style={{ color: accentColor }}>
              LinkedIn
            </span>
          )}
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="px-4 pb-4">
          <div className="flex flex-wrap justify-center gap-1">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 text-[9px] rounded-full border"
                style={{
                  borderColor: accentColor + "40",
                  color: accentColor,
                  backgroundColor: accentColor + "10",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="px-4 pb-6">
          <h2 className="text-xs font-semibold mb-3">Projects</h2>
          <div className="space-y-2">
            {projects.map((project, i) => (
              <div key={i} className="border rounded-lg p-3">
                <h3 className="text-[11px] font-semibold">{project.title || "Untitled"}</h3>
                <p className="text-[9px] text-gray-500 mt-1">
                  {project.description}
                </p>
                {project.tech && (
                  <p className="text-[9px] mt-1" style={{ color: accentColor }}>
                    {project.tech}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="px-4 pb-6">
          <h2 className="text-xs font-semibold mb-3">Experience</h2>
          <div className="space-y-3">
            {experience.map((exp, i) => (
              <div key={i} className="flex gap-3">
                <div
                  className="w-1 rounded-full shrink-0"
                  style={{ backgroundColor: accentColor }}
                />
                <div>
                  <h3 className="text-[11px] font-semibold">
                    {exp.role || "Role"}
                  </h3>
                  <p className="text-[9px] text-gray-500">
                    {exp.company} {exp.period && `· ${exp.period}`}
                  </p>
                  <p className="text-[9px] text-gray-400 mt-0.5">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderModernLayout = () => {
    const isDark = templateId === "dark";
    const bgColor = isDark ? "#1a1a2e" : "#ffffff";
    const textColor = isDark ? "#e0e0e0" : "#1f2937";
    const subtextColor = isDark ? "#9ca3af" : "#6b7280";

    return (
      <div className="min-h-full" style={{ backgroundColor: bgColor }}>
        {/* Sidebar-style header */}
        <div
          className="p-4"
          style={{
            background: isDark
              ? `linear-gradient(135deg, #2d1b69, #1a1a2e)`
              : `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20" />
            <div>
              <h1 className="text-sm font-bold text-white">
                {name || "Your Name"}
              </h1>
              <p className="text-[10px] text-white/80">{title}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Bio */}
          <p className="text-[10px] leading-relaxed" style={{ color: subtextColor }}>
            {bio}
          </p>

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-[11px] font-semibold mb-2" style={{ color: textColor }}>
                Skills
              </h2>
              <div className="flex flex-wrap gap-1">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-0.5 text-[9px] rounded font-medium"
                    style={{
                      backgroundColor: isDark ? accentColor + "30" : accentColor + "15",
                      color: accentColor,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div>
              <h2 className="text-[11px] font-semibold mb-2" style={{ color: textColor }}>
                Projects
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {projects.map((project, i) => (
                  <div
                    key={i}
                    className="rounded-lg p-2.5"
                    style={{
                      backgroundColor: isDark ? "#2a2a4a" : "#f9fafb",
                      border: `1px solid ${isDark ? "#3a3a5a" : "#f3f4f6"}`,
                    }}
                  >
                    <h3 className="text-[10px] font-semibold" style={{ color: textColor }}>
                      {project.title || "Untitled"}
                    </h3>
                    <p className="text-[8px] mt-1" style={{ color: subtextColor }}>
                      {project.description}
                    </p>
                    {project.tech && (
                      <div className="flex flex-wrap gap-0.5 mt-1.5">
                        {project.tech.split(",").map((t, j) => (
                          <span
                            key={j}
                            className="px-1 py-0.5 text-[7px] rounded"
                            style={{
                              backgroundColor: accentColor + "15",
                              color: accentColor,
                            }}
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

          {/* Experience */}
          {experience.length > 0 && (
            <div>
              <h2 className="text-[11px] font-semibold mb-2" style={{ color: textColor }}>
                Experience
              </h2>
              <div className="space-y-2">
                {experience.map((exp, i) => (
                  <div
                    key={i}
                    className="rounded-lg p-2.5"
                    style={{
                      backgroundColor: isDark ? "#2a2a4a" : "#f9fafb",
                      border: `1px solid ${isDark ? "#3a3a5a" : "#f3f4f6"}`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-[10px] font-semibold" style={{ color: textColor }}>
                        {exp.role || "Role"}
                      </h3>
                      <span className="text-[8px]" style={{ color: accentColor }}>
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-[9px]" style={{ color: subtextColor }}>
                      {exp.company}
                    </p>
                    <p className="text-[8px] mt-1" style={{ color: subtextColor }}>
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderCreativeLayout = () => (
    <div className="min-h-full bg-white">
      {/* Bold header */}
      <div
        className="p-6 text-white"
        style={{
          background: `linear-gradient(135deg, ${accentColor}, ${accentColor}dd)`,
        }}
      >
        <h1 className="text-2xl font-black tracking-tight">
          {name || "Your Name"}
        </h1>
        <p className="text-sm mt-1 font-medium opacity-90">{title}</p>
        <div className="w-8 h-0.5 bg-white/40 mt-3" />
      </div>

      <div className="p-4 space-y-5">
        {/* Bio */}
        <p className="text-[10px] text-gray-500 leading-relaxed">{bio}</p>

        {/* Skills - bold tags */}
        {skills.length > 0 && (
          <div>
            <h2 className="text-[11px] font-black uppercase tracking-wider mb-2">
              Skills
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 text-[9px] rounded-sm font-bold"
                  style={{
                    backgroundColor: accentColor,
                    color: "white",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Projects - asymmetric */}
        {projects.length > 0 && (
          <div>
            <h2 className="text-[11px] font-black uppercase tracking-wider mb-2">
              Work
            </h2>
            <div className="space-y-2">
              {projects.map((project, i) => (
                <div
                  key={i}
                  className="rounded-lg overflow-hidden"
                  style={{ borderLeft: `3px solid ${accentColor}` }}
                >
                  <div className="p-3 bg-gray-50">
                    <h3 className="text-[11px] font-bold">
                      {project.title || "Untitled"}
                    </h3>
                    <p className="text-[9px] text-gray-500 mt-1">
                      {project.description}
                    </p>
                    {project.tech && (
                      <p className="text-[9px] mt-1 font-medium" style={{ color: accentColor }}>
                        {project.tech}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div>
            <h2 className="text-[11px] font-black uppercase tracking-wider mb-2">
              Journey
            </h2>
            <div className="relative pl-4 border-l-2 space-y-3" style={{ borderColor: accentColor + "30" }}>
              {experience.map((exp, i) => (
                <div key={i} className="relative">
                  <div
                    className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white"
                    style={{ backgroundColor: accentColor }}
                  />
                  <h3 className="text-[11px] font-bold">
                    {exp.role || "Role"}
                  </h3>
                  <p className="text-[9px] text-gray-500">
                    {exp.company} · {exp.period}
                  </p>
                  <p className="text-[8px] text-gray-400 mt-0.5">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex-1 bg-gray-100 overflow-auto p-4 md:p-6">
      {/* Browser frame */}
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border-b">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 flex justify-center">
            <div className="bg-white rounded-md border border-gray-200 px-4 py-1 text-[10px] text-gray-400 w-48 text-center truncate">
              {name ? `${name.toLowerCase().replace(/\s/g, "")}.folio.ai` : "yourname.folio.ai"}
            </div>
          </div>
        </div>

        {/* Preview content */}
        <div className="overflow-y-auto max-h-[calc(100vh-220px)] md:max-h-[calc(100vh-180px)]">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
