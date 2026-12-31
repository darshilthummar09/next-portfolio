import ConstrainedBox from "../core/constrained-box";
import ResponsiveBox from "../core/ResponsiveBox";
import SectionTitle from "../common/SectionTitle";
import ClientProjectCard from "../Work/ClientProjectCard";
import clientProjects from "@/data/clientProjects";

const ClientWorkSection = ({ id }: { id: string }) => {
  return (
    <ResponsiveBox classNames="section-padding" id={id}>
      <ConstrainedBox classNames="w-full">
        <SectionTitle description="Professional projects delivered with a team, through my employer">
          Client work
        </SectionTitle>
        <div className="mt-12 flex flex-col gap-20 md:mt-16 md:gap-24">
          {clientProjects.map((project) => (
            <ClientProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </ConstrainedBox>
    </ResponsiveBox>
  );
};

export default ClientWorkSection;
