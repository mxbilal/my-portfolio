import { FiExternalLink } from "react-icons/fi";
import { contributions } from "../../data/projects";

const Contributions = () => (
  <ul className="list-none m-0 p-0 border-t border-white/10">
    {contributions.map(({ project, title, status, url }) => (
      <li key={url} className="border-b border-white/10">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[170px_1fr_auto] sm:items-baseline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-themeBlue"
        >
          <span className="font-fontHeading font-semibold text-primaryText">{project}</span>
          <span className="font-fontParagraph text-secondaryText transition-colors duration-200 group-hover:text-primaryText">
            {title}
          </span>
          <span className="inline-flex items-center gap-2 font-fontParagraph text-[13px] text-secondaryText transition-colors duration-200 group-hover:text-themeBlue">
            {status}
            <FiExternalLink aria-hidden="true" />
          </span>
        </a>
      </li>
    ))}
  </ul>
);

export default Contributions;
