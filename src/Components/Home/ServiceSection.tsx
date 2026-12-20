import Image from "next/image";
import ConstrainedBox from "../core/constrained-box";
import ResponsiveBox from "../core/ResponsiveBox";
import SectionTitle from "../common/SectionTitle";
import services from "@/data/services";

const ServiceSection = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox classNames="section-padding" id={id}>
      <ConstrainedBox classNames="w-full">
        <SectionTitle description="Full stack work that moves from planning to a shipped product, with a clean interface and a reliable backend">
          Services
        </SectionTitle>

        <ul className="mt-10 border-t border-[var(--hairline)]">
          {services.map((item) => {
            // Only real technology logos; decorative pictograms are left out.
            const logos = item.icons.filter((src) => src.startsWith("/skills/"));
            return (
              <li
                key={item.id}
                className="grid gap-3 border-b border-[var(--hairline)] py-8 md:grid-cols-[260px_1fr_140px] md:items-start md:gap-10"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="text-[20px] font-medium leading-[28px] text-primary">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[20px] text-muted">
                    {item.shortDescription}
                  </p>
                </div>
                <p className="text-[16px] leading-[26px] text-secondary">
                  {item.description}
                </p>
                <div className="flex items-center gap-3 pt-1 md:justify-end">
                  {logos.map((src) => (
                    <Image
                      key={src}
                      src={src}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 object-contain opacity-80"
                    />
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default ServiceSection;
