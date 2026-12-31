import { Link } from "react-router-dom";
import { projectImages } from "../../data/projectImages";
import Commands from "./Commands";

const ProjectCard = ({ project }) => {
  const { slug, title, description, tags, commands } = project;
  const cover = projectImages[slug]?.[0];

  return (
    <li className="group relative flex flex-col">
      <div className="aspect-[16/10] overflow-hidden rounded-lg bg-cardBg">
        {cover ? (
          <img
            src={cover}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover object-left-top opacity-90 transition-opacity duration-200 group-hover:opacity-100"
          />
        ) : (
          commands && <Commands title={title} commands={commands.slice(0, 3)} />
        )}
      </div>
      <h3 className="mt-5 text-xl font-bold font-fontHeading text-primaryText transition-colors duration-200 group-hover:text-themeBlue">
        <Link
          to={`/${slug}`}
          className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-themeBlue"
        >
          {title}
        </Link>
      </h3>
      <p className="mt-2 text-secondaryText font-fontParagraph text-base">{description}</p>
      <p className="mt-3 font-fontParagraph text-[13px] leading-6 text-secondaryText">{tags.join(", ")}</p>
    </li>
  );
};

export default ProjectCard;
