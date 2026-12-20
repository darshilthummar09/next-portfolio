import ConstrainedBox from "../core/constrained-box";
import ResponsiveBox from "../core/ResponsiveBox";
import SectionTitle from "../common/SectionTitle";
import SkillCard from "../UI/SkillCard";
import skills from "../../data/skills";

const SkillSection = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox classNames="section-padding" id={id}>
      <ConstrainedBox classNames="w-full">
        <SectionTitle>Skills</SectionTitle>
        <div className="card mt-10 p-6 md:p-8">
          {skills.map((skill) => (
            <SkillCard key={skill.title} data={skill} />
          ))}
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default SkillSection;
