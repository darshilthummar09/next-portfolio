import ConstrainedBox from "../core/constrained-box";
import ResponsiveBox from "../core/ResponsiveBox";
import SectionTitle from "../common/SectionTitle";
import ProjectList from "../UI/ProjectList";
import projects from "@/data/projects";

const ProjectSection = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox classNames="section-padding" id={id}>
      <ConstrainedBox classNames="w-full">
        <SectionTitle description="Personal projects I designed, built and deployed">
          Projects
        </SectionTitle>
        <div className="mt-12 md:mt-16">
          <ProjectList projects={projects} />
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default ProjectSection;
