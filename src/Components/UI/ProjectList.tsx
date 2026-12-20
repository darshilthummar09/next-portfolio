import { IProjectItem } from "@/interfaces";
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects }: Readonly<{ projects: IProjectItem[] }>) => {
  return (
    <div className="flex flex-col gap-20 md:gap-24">
      {projects.map((project, index) => (
        <ProjectCard key={project.id || project.title} project={project} index={index} />
      ))}
    </div>
  );
};

export default ProjectList;
