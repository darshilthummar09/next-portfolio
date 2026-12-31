import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import type { IClientProject } from "@/interfaces";
import Reveal from "../common/Reveal";
import ConceptDashboard from "./ConceptDashboard";

const ClientProjectCard = ({ project }: { project: IClientProject }) => {
  const href = `/work/${project.slug}`;

  return (
    <Reveal>
      <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col">
          <p className="meta">team project · via {project.employer}</p>
          <h3 className="font-display mt-3 text-balance text-[28px] leading-[1.15] tracking-[-0.01em] text-primary md:text-[32px]">
            {project.title}
          </h3>
          <p className="mt-2 text-[14px] leading-[20px] text-secondary">{project.role}</p>
          <p className="mt-4 text-[16px] leading-[26px] text-secondary">{project.summary}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href={href}
              className="btn btn-secondary"
              aria-label={`Read the case study: ${project.title}`}
            >
              Read the case study
              <LuArrowRight size={16} strokeWidth={1.5} className="text-muted" />
            </Link>
          </div>
        </div>

        <ConceptDashboard />
      </article>
    </Reveal>
  );
};

export default ClientProjectCard;
