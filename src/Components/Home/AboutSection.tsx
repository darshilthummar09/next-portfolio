import ResponsiveBox from "../core/ResponsiveBox";
import ConstrainedBox from "../core/constrained-box";
import SectionTitle from "../common/SectionTitle";
import education from "../../data/education";
import Education from "../UI/Education";
import Image from "next/image";
import { LuDownload } from "react-icons/lu";

const techStack = [
  { name: "MongoDB", icon: "/skills/mongodb.svg" },
  { name: "Express", icon: "/skills/express.svg" },
  { name: "React", icon: "/skills/react.svg" },
  { name: "Node.js", icon: "/skills/nodejs.svg" },
  { name: "TypeScript", icon: "/skills/typescript.svg" },
  { name: "Firebase", icon: "/skills/firebase.svg" },
];

const AboutSection = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox classNames="section-padding" id={id}>
      <ConstrainedBox classNames="w-full">
        <SectionTitle>About</SectionTitle>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <article className="card flex flex-col p-6 md:p-8">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[var(--hairline-strong)]">
                <Image
                  src="/darshilthummar.JPG"
                  alt="Darshil Thummar"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-[20px] font-medium leading-[28px] text-primary">
                  Darshil Thummar
                </h3>
                <p className="text-[14px] leading-[20px] text-secondary">
                  Full stack developer
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-4 text-[16px] leading-[26px] text-secondary">
              <p>
                I&apos;m a full stack developer who builds web products with a
                clear architecture and a fast interface. I care about careful
                design, solid APIs and code that stays easy to change.
              </p>
              <p>
                Day to day I work with MongoDB, Express, React, Node.js and
                TypeScript, and I aim for apps that feel smooth and dependable.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {techStack.map(({ name, icon }) => (
                <span key={name} className="tag">
                  <Image src={icon} alt="" width={14} height={14} />
                  {name}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <a
                className="btn btn-secondary"
                href="/Darshil-Thummar-Resume.pdf"
                download="Darshil_Thummar_Resume.pdf"
              >
                <LuDownload size={16} strokeWidth={1.5} className="text-muted" />
                Download resume
              </a>
            </div>
          </article>

          <aside className="card p-6 md:p-8">
            <h3 className="text-[20px] font-medium leading-[28px] text-primary">
              Education
            </h3>
            <div className="mt-4">
              {education.map((edu, i) => (
                <Education key={`education-${i}`} data={edu} />
              ))}
            </div>
          </aside>
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default AboutSection;
