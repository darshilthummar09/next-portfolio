import type { ISkillListItem } from "@/interfaces";
import Image from "next/image";

const SkillCard = ({ data }: { data: ISkillListItem }) => {
  if (data.items.length === 0) return null;
  return (
    <div className="grid gap-3 border-t border-[var(--hairline)] py-5 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[220px_1fr] md:items-center md:gap-8">
      <h3 className="text-[15px] font-medium leading-[22px] text-primary">{data.title}</h3>
      <ul className="flex flex-wrap gap-2">
        {data.items.map((skill) => (
          <li key={skill.title} className="tag">
            {skill.icon?.startsWith("/skills/") && (
              <Image
                src={skill.icon}
                alt=""
                width={14}
                height={14}
                className="h-3.5 w-3.5 object-contain"
              />
            )}
            {skill.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillCard;
