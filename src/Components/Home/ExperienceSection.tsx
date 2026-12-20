import ExperienceCard from "../UI/ExperienceCard";
import experiences from "@/data/experience";
import ConstrainedBox from "../core/constrained-box";
import SectionTitle from "../common/SectionTitle";
import ResponsiveBox from "../core/ResponsiveBox";

const ExperienceSection = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox classNames="section-padding" id={id}>
      <ConstrainedBox classNames="w-full">
        <SectionTitle description="Roles where I shipped production web products, APIs and interfaces">
          Experience
        </SectionTitle>
        <div className="mt-10">
          <ExperienceCard data={experiences} />
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default ExperienceSection;
