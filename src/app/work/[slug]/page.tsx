import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft, LuArrowUpRight } from "react-icons/lu";
import ConstrainedBox from "@/Components/core/constrained-box";
import PageBox from "@/Components/core/PageBox";
import Reveal from "@/Components/common/Reveal";
import ConceptDashboard from "@/Components/Work/ConceptDashboard";
import clientProjects, { getClientProject } from "@/data/clientProjects";

const SITE_URL = "https://darshilthummar.vercel.app";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => clientProjects.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const project = getClientProject((await params).slug);
  if (!project) return {};

  const title = `${project.title} | Darshil Thummar`;
  const description =
    "Case study: migrating legacy PHP modules to React.js, with role-based access and reliable data exports, on an IoT platform. A team project at Codewinglet.";
  const url = `${SITE_URL}/work/${project.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Darshil Thummar Portfolio",
      locale: "en_US",
      type: "article",
    },
    twitter: { card: "summary", title, description },
  };
};

const headingClass =
  "font-display text-[28px] leading-[1.15] tracking-[-0.01em] text-primary md:text-[32px]";
const bodyClass = "text-[16px] leading-[26px] text-secondary";

const CaseStudyPage = async ({ params }: PageProps) => {
  const project = getClientProject((await params).slug);
  if (!project) notFound();

  const facts = [
    { label: "My role", value: project.role },
    { label: "Employer", value: project.employer },
    { label: "Client", value: project.client },
    { label: "Engagement", value: project.engagement },
  ];

  return (
    <PageBox>
      <ConstrainedBox classNames="w-full">
        <article className="flex flex-col gap-16 pb-16 pt-28 md:gap-20 md:pb-24 md:pt-32">
          <header className="flex flex-col items-start">
            <Link
              href="/#client-work"
              className="inline-flex min-h-6 items-center gap-2 text-[14px] text-secondary transition-colors duration-150 hover:text-primary"
            >
              <LuArrowLeft size={16} strokeWidth={1.5} />
              Client work
            </Link>
            <h1 className="font-display mt-8 max-w-[52rem] text-balance text-[36px] leading-[1.1] tracking-[-0.01em] text-primary md:text-[52px] md:tracking-[-0.02em]">
              {project.title}
            </h1>
            <p className="mt-6 max-w-[44rem] text-[17px] leading-[28px] text-secondary">
              {project.overview}
            </p>
            {project.publicUrl && (
              <a
                href={project.publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary mt-8"
              >
                Public product page
                <LuArrowUpRight size={16} strokeWidth={1.5} className="text-muted" />
              </a>
            )}
          </header>

          <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
            <ConceptDashboard />
            <dl className="card flex flex-col gap-5 p-6 md:p-8">
              {facts.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <dt className="meta">{label}</dt>
                  <dd className="text-[16px] leading-[24px] text-primary">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Reveal>
            <section className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className={headingClass}>What I worked on</h2>
              <ul className="flex flex-col">
                {project.responsibilities.map((item) => (
                  <li
                    key={item}
                    className={`border-t border-[var(--hairline)] py-4 first:border-t-0 first:pt-0 ${bodyClass}`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className={headingClass}>Technical challenges</h2>
              <div className="mt-8 grid gap-4 lg:grid-cols-3">
                {project.challenges.map(({ title, problem, contribution }) => (
                  <div key={title} className="card flex flex-col p-6 md:p-8">
                    <h3 className="text-[20px] font-medium leading-[28px] text-primary">{title}</h3>
                    <p className="mt-4 text-[15px] leading-[24px] text-secondary">{problem}</p>
                    <h4 className="meta mt-6">my contribution</h4>
                    <p className="mt-2 text-[15px] leading-[24px] text-primary">{contribution}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className={headingClass}>Tech stack</h2>
              <ul className="flex flex-wrap content-start gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
              <h2 className={headingClass}>Team and ownership</h2>
              <div className={`flex flex-col gap-4 ${bodyClass}`}>
                <p>
                  This was a team project completed through {project.employer} I contributed the
                  work described here. I did not build the whole platform, and I hold no rights to
                  it or its intellectual property.
                </p>
                <p>
                  Source code, product screens, architecture details and usage figures are
                  confidential, so none of them appear on this page.
                </p>
              </div>
            </section>
          </Reveal>

          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--hairline)] pt-10">
            <Link href="/#contact" className="btn btn-primary">
              Get in touch
            </Link>
            <Link href="/#projects" className="btn btn-ghost">
              See personal projects
            </Link>
          </div>
        </article>
      </ConstrainedBox>
    </PageBox>
  );
};

export default CaseStudyPage;
