import DTMark from "./DTMark";

const links = [
  { label: "GitHub", href: "https://github.com/darshilthummar09", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/darshil-thummar-50bb8b216", external: true },
  { label: "Resume", href: "/Darshil-Thummar-Resume.pdf", download: true },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[var(--hairline)]" role="contentinfo">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <DTMark className="h-6 w-6 text-[var(--primaryColor)]" />
          <span className="text-[14px] text-secondary">
            © {currentYear} Darshil Thummar
          </span>
        </div>
        <nav aria-label="Footer">
          <ul className="flex gap-6 text-[14px]">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(link.download ? { download: true } : {})}
                  className="text-secondary transition-colors duration-150 hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
