import MainProjectCard from "../MainProjectCard";
import OtherProjectCard from "../OtherProjectCard";
import Contributions from "../project/Contributions";
import { projects } from "../../data/projects";
import { projectImages } from "../../data/projectImages";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const mainProjects = projects
  .filter((project) => project.featured)
  .map((project) => ({ ...project, images: projectImages[project.slug] }));
const otherProjects = projects.filter((project) => !project.featured);

const Projects = () => {
  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        transition={{ delay: 0.5, duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        id="projects"
        className="my-[100px] md:my-0 mx-auto py-[100px] md:mx-0"
      >
        <div className="flex items-center justify-start relative mt-[10px] mb-[40px] mx-0 w-full whitespace-nowrap text-sectionHeading text-primaryText font-bold">
          <span className="relative -bottom-1 text-themeBlue font-fontParagraph text-smallSize font-semibold mr-[10px]">
            04.
          </span>
          <h2 className="text-sectionHeading">Some Things I’ve Built</h2>
          <div className="block sm:hidden w-full h-[1px] bg-white/10 relative top-[5px] ml-[10px] "></div>
          <div className="hidden sm:block w-full md:w-[200px] lg:w-[300px] h-[1px] bg-white/10 relative top-[5px] ml-[20px]"></div>
        </div>

        <ul className="list-none p-0 m-0 w-full">
          {mainProjects &&
            mainProjects.map((project, idx) => (
              <MainProjectCard
                key={idx}
                project={project}
                idx={idx}
                length={mainProjects.length}
              />
            ))}
        </ul>
      </motion.section>

      <motion.section
        className="flex flex-col items-center py-[60px] px-0 sm:py-[80px] sm:px-0 my-0 mx-auto max-w-[1000px]"
        initial={{ opacity: 0, y: 25 }}
        transition={{ delay: 0.5, duration: 1 }}
        viewport={{ once: true }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-sectionHeading m-0 mb-[10px] font-bold text-primaryText leading-[1.1]">
          Other Noteworthy Projects
        </h2>

        <ul className="list-none p-0 mt-[50px] grid grid-cols-otherProjectsSmaller lg:grid-cols-otherProjects gap-[15px] relative">
          {otherProjects &&
            otherProjects.map((project, idx) => (
              <OtherProjectCard project={project} key={idx} />
            ))}
        </ul>

        <div className="mt-[90px] w-full">
          <h2 className="text-sectionHeading m-0 mb-[30px] font-bold text-primaryText leading-[1.1]">
            Open Source Contributions
          </h2>
          <Contributions />
        </div>

        <Link
          to="/projects"
          className="mt-[50px] inline-flex items-center gap-3 font-fontParagraph text-[14px] text-themeBlue border border-themeBlue rounded-[4px] py-[14px] px-6 transition-colors duration-200 hover:bg-themeBlue/10"
        >
          See all projects
          <FiArrowRight aria-hidden="true" />
        </Link>
      </motion.section>
    </>
  );
};

export default Projects;
