import type { IconType } from "react-icons";
import { LuArrowUpRight, LuBriefcase, LuGithub, LuLink, LuLinkedin, LuTwitter } from "react-icons/lu";

const iconFor: Record<string, IconType> = {
  GitHub: LuGithub,
  LinkedIn: LuLinkedin,
  Twitter: LuTwitter,
  Upwork: LuBriefcase,
};

type ContactButtonProps = {
  name?: string;
  text: string;
  url: string;
};

const ContactButton = ({ name, text, url }: ContactButtonProps) => {
  const Icon = (name && iconFor[name]) || LuLink;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-14 items-center gap-3 rounded-[10px] px-3 transition-colors duration-150 hover:bg-[var(--raised)]"
    >
      <Icon size={18} strokeWidth={1.5} className="shrink-0 text-muted" />
      <span className="w-20 shrink-0 text-[15px] text-primary">{name}</span>
      <span className="meta min-w-0 truncate">{text}</span>
      <LuArrowUpRight
        size={16}
        strokeWidth={1.5}
        className="ml-auto shrink-0 text-muted transition-colors duration-150 group-hover:text-primary"
      />
    </a>
  );
};

export default ContactButton;
