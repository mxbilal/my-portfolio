import { Contributions, ProjectCard } from "../components";
import { projects } from "../data/projects";

const groups = [
  { id: "own", title: "Apps I’m making" },
  { id: "work", title: "Products I’ve worked on" },
];

const heading = "mb-8 text-sectionHeading font-bold font-fontHeading text-primaryText leading-[1.2]";

const ProjectsPage = () => (
  <div className="mx-auto max-w-[1000px] pt-[150px] pb-[80px]">
    <h1 className="text-clamp2 font-bold font-fontHeading text-primaryText leading-[1.1]">Projects</h1>
    <p className="mt-5 max-w-[60ch] text-secondaryText font-fontParagraph text-lg">
      The free apps I’m making, the products I’ve helped build, and my work on other people’s open
      source projects.
    </p>

    {groups.map(({ id, title }) => (
      <section key={id} className="mt-20">
        <h2 className={heading}>{title}</h2>
        <ul className="list-none m-0 p-0 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects
            .filter((project) => project.group === id)
            .map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
        </ul>
      </section>
    ))}

    <section className="mt-20">
      <h2 className={heading}>Open source contributions</h2>
      <Contributions />
    </section>
  </div>
);

export default ProjectsPage;
