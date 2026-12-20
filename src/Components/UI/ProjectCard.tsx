"use client";

import { RepoType, type IProjectItem } from "@/interfaces";
import Image from "next/image";
import { motion } from "framer-motion";
import { LuArrowUpRight, LuGithub } from "react-icons/lu";

interface ProjectCardProps {
  project: IProjectItem;
  index: number;
}

const hostOf = (url?: string) => {
  if (!url) return "github.com";
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const reversed = index % 2 === 1;
  const host = hostOf(project.url);

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
    >
      {/* Text */}
      <div className={`flex flex-col ${reversed ? "lg:order-2" : ""}`}>
        <p className="meta">
          {project.repoType === RepoType.Private ? "private repo" : "public repo"} · {host}
        </p>
        <h3 className="font-display mt-3 text-balance text-[28px] leading-[1.15] tracking-[-0.01em] text-primary md:text-[32px]">
          {project.title}
        </h3>
        <p className="mt-4 text-[16px] leading-[26px] text-secondary">{project.description}</p>

        {project.tags && project.tags.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              title={`Open the live site of ${project.title}`}
            >
              Live site
              <LuArrowUpRight size={16} strokeWidth={1.5} className="text-muted" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              title={`Open the ${project.title} repository on GitHub`}
            >
              <LuGithub size={16} strokeWidth={1.5} />
              Source
            </a>
          )}
        </div>
      </div>

      {/* Browser frame with the real screenshot */}
      <a
        href={project.url ?? project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title}`}
        className={`group block overflow-hidden rounded-[14px] border border-[var(--hairline-strong)] bg-[var(--surface)] transition-colors duration-150 hover:border-[rgba(239,233,222,0.24)] ${
          reversed ? "lg:order-1" : ""
        }`}
      >
        <div className="flex h-9 items-center gap-3 border-b border-[var(--hairline)] bg-[var(--raised)] px-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(239,233,222,0.14)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(239,233,222,0.14)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(239,233,222,0.14)]" />
          </div>
          <span className="meta mx-auto max-w-[60%] truncate">{host}</span>
          <span className="w-[42px]" aria-hidden />
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-deep)]">
          {project.screenshots && project.screenshots.length > 0 ? (
            <Image
              src={project.screenshots[0]}
              alt={`${project.title} screenshot`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <Image src={project.icon} alt="" width={64} height={64} className="opacity-70" />
            </div>
          )}
        </div>
      </a>
    </motion.article>
  );
};

export default ProjectCard;
