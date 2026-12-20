import ResponsiveBox from "../core/ResponsiveBox";
import ConstrainedBox from "../core/constrained-box";
import ContactButton from "../UI/ContactButton";
import socialLinks from "../../data/importantLinks";

const ContactSection = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox classNames="section-padding" id={id}>
      <ConstrainedBox classNames="w-full">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="flex flex-col">
            <h2 className="font-display text-balance text-[40px] leading-[1.08] tracking-[-0.02em] text-primary md:text-[56px] md:tracking-[-0.03em]">
              Have a product in mind? Let&apos;s talk
            </h2>
            <p className="mt-6 max-w-[34rem] text-[17px] leading-[28px] text-secondary">
              I&apos;m open to freelance projects, full-time roles and
              collaborations. Send me a message on any of these and tell me what
              you want to build.
            </p>
          </div>

          <div className="card p-2">
            {socialLinks.map((link) => (
              <ContactButton key={link.url} name={link.name} text={link.text} url={link.url} />
            ))}
          </div>
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default ContactSection;
