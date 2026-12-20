import { IExperienceItem } from "../../interfaces";
import Image from "next/image";
import { LuArrowUpRight } from "react-icons/lu";

interface ExperienceCardProps {
  data: IExperienceItem[];
}

const isCurrentRole = (item: IExperienceItem) =>
  item.isCurrentJob || item.endDate?.toLowerCase() === "present";

const ExperienceRow = ({ item }: { item: IExperienceItem }) => {
  const current = isCurrentRole(item);
  const description = Array.isArray(item.description)
    ? item.description.join(" ")
    : item.description;

  return (
    <article className="card grid gap-6 p-6 md:grid-cols-[200px_1fr] md:gap-10 md:p-8">
      <div className="flex items-start gap-4 md:flex-col md:gap-4">
        {item.companyLogo && (
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[10px] bg-white">
            <Image
              src={item.companyLogo}
              alt={`${item.company} logo`}
              fill
              sizes="48px"
              className="object-contain p-1.5"
            />
          </div>
        )}
        <div className="flex flex-col gap-1">
          <p className="meta tabular-nums">
            {item.startDate} – {current ? "present" : item.endDate}
          </p>
          {current && (
            <p className="meta flex items-center gap-2 text-[var(--primaryColor)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--primaryColor)]" aria-hidden />
              current role
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-[20px] font-medium leading-[28px] text-primary">
            {item.position}
          </h3>
          <p className="flex flex-wrap items-center gap-x-2 text-[14px] leading-[20px] text-secondary">
            {item.companyLink ? (
              <a
                href={item.companyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-primary"
              >
                {item.company}
                <LuArrowUpRight size={14} strokeWidth={1.5} className="text-muted" />
              </a>
            ) : (
              item.company
            )}
            {item.location && (
              <>
                <span className="text-muted" aria-hidden>·</span>
                <span className="text-muted">{item.location}</span>
              </>
            )}
          </p>
        </div>
        <p className="max-w-[44rem] text-[15px] leading-[24px] text-secondary">
          {description}
        </p>
      </div>
    </article>
  );
};

const ExperienceCard = ({ data }: ExperienceCardProps) => {
  // Most recent first: the current role leads.
  const ordered = [...data].sort(
    (a, b) => Number(isCurrentRole(b)) - Number(isCurrentRole(a))
  );
  return (
    <div className="flex flex-col gap-4">
      {ordered.map((item) => (
        <ExperienceRow key={`${item.company}-${item.startDate}`} item={item} />
      ))}
    </div>
  );
};

export default ExperienceCard;
