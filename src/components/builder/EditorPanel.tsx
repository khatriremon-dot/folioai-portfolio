"use client";

import { useState, type KeyboardEvent } from "react";
import {
  User,
  FolderOpen,
  Briefcase,
  Tags,
  Settings,
  Plus,
  X,
  Trash2,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { useAppStore, templates } from "@/lib/store";

export default function EditorPanel() {
  const portfolioData = useAppStore((s) => s.portfolioData);
  const updatePortfolioData = useAppStore((s) => s.updatePortfolioData);
  const [skillInput, setSkillInput] = useState("");

  const updateField = (field: string, value: string) => {
    updatePortfolioData({ [field]: value });
  };

  const updateProject = (
    index: number,
    field: string,
    value: string
  ) => {
    const newProjects = [...portfolioData.projects];
    newProjects[index] = { ...newProjects[index], [field]: value };
    updatePortfolioData({ projects: newProjects });
  };

  const addProject = () => {
    updatePortfolioData({
      projects: [
        ...portfolioData.projects,
        { title: "", description: "", tech: "", link: "" },
      ],
    });
  };

  const removeProject = (index: number) => {
    const newProjects = portfolioData.projects.filter((_, i) => i !== index);
    updatePortfolioData({ projects: newProjects });
  };

  const updateExperience = (
    index: number,
    field: string,
    value: string
  ) => {
    const newExp = [...portfolioData.experience];
    newExp[index] = { ...newExp[index], [field]: value };
    updatePortfolioData({ experience: newExp });
  };

  const addExperience = () => {
    updatePortfolioData({
      experience: [
        ...portfolioData.experience,
        { company: "", role: "", period: "", description: "" },
      ],
    });
  };

  const removeExperience = (index: number) => {
    const newExp = portfolioData.experience.filter((_, i) => i !== index);
    updatePortfolioData({ experience: newExp });
  };

  const addSkill = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && skillInput.trim()) {
      e.preventDefault();
      if (!portfolioData.skills.includes(skillInput.trim())) {
        updatePortfolioData({
          skills: [...portfolioData.skills, skillInput.trim()],
        });
      }
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    updatePortfolioData({
      skills: portfolioData.skills.filter((s) => s !== skill),
    });
  };

  const accentColors = [
    { name: "Violet", value: "#7c3aed" },
    { name: "Rose", value: "#e11d48" },
    { name: "Emerald", value: "#059669" },
    { name: "Amber", value: "#d97706" },
    { name: "Slate", value: "#475569" },
  ];

  return (
    <div className="w-full lg:w-[380px] xl:w-[420px] border-r bg-white flex flex-col h-full shrink-0">
      <Tabs defaultValue="personal" className="flex flex-col h-full">
        <TabsList className="mx-3 mt-3 w-auto flex flex-wrap gap-0.5">
          <TabsTrigger value="personal" className="gap-1 text-xs px-2">
            <User className="size-3" />
            <span className="hidden xl:inline">Personal</span>
          </TabsTrigger>
          <TabsTrigger value="projects" className="gap-1 text-xs px-2">
            <FolderOpen className="size-3" />
            <span className="hidden xl:inline">Projects</span>
          </TabsTrigger>
          <TabsTrigger value="experience" className="gap-1 text-xs px-2">
            <Briefcase className="size-3" />
            <span className="hidden xl:inline">Experience</span>
          </TabsTrigger>
          <TabsTrigger value="skills" className="gap-1 text-xs px-2">
            <Tags className="size-3" />
            <span className="hidden xl:inline">Skills</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-1 text-xs px-2">
            <Settings className="size-3" />
            <span className="hidden xl:inline">Settings</span>
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {/* Personal Tab */}
          <TabsContent value="personal" className="p-4 space-y-4">
            <div>
              <Label htmlFor="name" className="text-xs font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={portfolioData.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="title" className="text-xs font-medium">
                Professional Title
              </Label>
              <Input
                id="title"
                placeholder="Full Stack Developer"
                value={portfolioData.title}
                onChange={(e) => updateField("title", e.target.value)}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="bio" className="text-xs font-medium">
                Bio
              </Label>
              <Textarea
                id="bio"
                placeholder="Tell us about yourself..."
                value={portfolioData.bio}
                onChange={(e) => updateField("bio", e.target.value)}
                className="mt-1.5 min-h-[100px]"
              />
            </div>
            <Separator />
            <div className="space-y-3">
              <Label className="text-xs font-medium">Links</Label>
              <div>
                <Label htmlFor="email" className="text-xs text-muted-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  placeholder="john@example.com"
                  type="email"
                  value={portfolioData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="website" className="text-xs text-muted-foreground">
                  Website
                </Label>
                <Input
                  id="website"
                  placeholder="https://johndoe.com"
                  value={portfolioData.website}
                  onChange={(e) => updateField("website", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="github" className="text-xs text-muted-foreground">
                  GitHub
                </Label>
                <Input
                  id="github"
                  placeholder="github.com/johndoe"
                  value={portfolioData.github}
                  onChange={(e) => updateField("github", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="linkedin" className="text-xs text-muted-foreground">
                  LinkedIn
                </Label>
                <Input
                  id="linkedin"
                  placeholder="linkedin.com/in/johndoe"
                  value={portfolioData.linkedin}
                  onChange={(e) => updateField("linkedin", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="p-4 space-y-4">
            {portfolioData.projects.map((project, index) => (
              <div
                key={index}
                className="p-3 border rounded-lg space-y-3 bg-gray-50/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">
                    Project {index + 1}
                  </span>
                  {portfolioData.projects.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-7 text-muted-foreground hover:text-destructive"
                      onClick={() => removeProject(index)}
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  )}
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Title</Label>
                  <Input
                    placeholder="Project Name"
                    value={project.title}
                    onChange={(e) =>
                      updateProject(index, "title", e.target.value)
                    }
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Description
                  </Label>
                  <Textarea
                    placeholder="What does this project do?"
                    value={project.description}
                    onChange={(e) =>
                      updateProject(index, "description", e.target.value)
                    }
                    className="mt-1 min-h-[60px]"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Technologies
                  </Label>
                  <Input
                    placeholder="React, Node.js, PostgreSQL"
                    value={project.tech}
                    onChange={(e) =>
                      updateProject(index, "tech", e.target.value)
                    }
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Link</Label>
                  <Input
                    placeholder="https://github.com/..."
                    value={project.link}
                    onChange={(e) =>
                      updateProject(index, "link", e.target.value)
                    }
                    className="mt-1"
                  />
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={addProject}
              className="w-full"
            >
              <Plus className="size-4 mr-1.5" />
              Add Project
            </Button>
          </TabsContent>

          {/* Experience Tab */}
          <TabsContent value="experience" className="p-4 space-y-4">
            {portfolioData.experience.map((exp, index) => (
              <div
                key={index}
                className="p-3 border rounded-lg space-y-3 bg-gray-50/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">
                    Position {index + 1}
                  </span>
                  {portfolioData.experience.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-7 text-muted-foreground hover:text-destructive"
                      onClick={() => removeExperience(index)}
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Company
                    </Label>
                    <Input
                      placeholder="Company Name"
                      value={exp.company}
                      onChange={(e) =>
                        updateExperience(index, "company", e.target.value)
                      }
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Role</Label>
                    <Input
                      placeholder="Job Title"
                      value={exp.role}
                      onChange={(e) =>
                        updateExperience(index, "role", e.target.value)
                      }
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">Period</Label>
                  <Input
                    placeholder="2023 - Present"
                    value={exp.period}
                    onChange={(e) =>
                      updateExperience(index, "period", e.target.value)
                    }
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground">
                    Description
                  </Label>
                  <Textarea
                    placeholder="Describe your responsibilities..."
                    value={exp.description}
                    onChange={(e) =>
                      updateExperience(index, "description", e.target.value)
                    }
                    className="mt-1 min-h-[60px]"
                  />
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              onClick={addExperience}
              className="w-full"
            >
              <Plus className="size-4 mr-1.5" />
              Add Experience
            </Button>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="p-4 space-y-4">
            <div>
              <Label className="text-xs font-medium">Add Skill</Label>
              <Input
                placeholder="Type a skill and press Enter..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={addSkill}
                className="mt-1.5"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {portfolioData.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                >
                  {skill}
                  <button
                    onClick={() => removeSkill(skill)}
                    className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                    aria-label={`Remove ${skill}`}
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
            </div>
            {portfolioData.skills.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No skills added yet. Type above and press Enter.
              </p>
            )}
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="p-4 space-y-6">
            <div>
              <Label className="text-xs font-medium">Template</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() =>
                      updatePortfolioData({ templateId: template.id })
                    }
                    className={`rounded-lg border-2 overflow-hidden transition-all ${
                      portfolioData.templateId === template.id
                        ? "border-primary shadow-sm"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`h-12 bg-gradient-to-br ${template.thumbnail}`}
                    />
                    <div className="px-2 py-1.5 text-[10px] font-medium text-center truncate">
                      {template.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <Label className="text-xs font-medium">Accent Color</Label>
              <div className="flex gap-3 mt-2">
                {accentColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() =>
                      updatePortfolioData({ accentColor: color.value })
                    }
                    className={`size-8 rounded-full border-2 transition-all ${
                      portfolioData.accentColor === color.value
                        ? "border-foreground scale-110 shadow-md"
                        : "border-gray-200 hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                    aria-label={`Set accent color to ${color.name}`}
                  />
                ))}
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
