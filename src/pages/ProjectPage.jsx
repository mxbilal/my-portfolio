import { FiArrowLeft, FiArrowRight, FiDownload, FiExternalLink, FiGithub } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { CameraDemo, Commands } from "../components";
import { manzarDemoImage, projectImages, sectionImages } from "../data/projectImages";
import { findProject, projects } from "../data/projects";

const THEME_BLUE = "#4CC2DF";
const heading = "text-sectionHeading font-bold font-fontHeading text-primaryText leading-[1.2]";
const body = "text-secondaryText font-fontParagraph text-lg leading-relaxed";
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-themeBlue";

const Action = ({ href, icon: Icon, primary, accent, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    style={primary ? { backgroundColor: accent } : undefined}
    className={`inline-flex items-center gap-3 rounded-[4px] px-6 py-3 font-fontHeading text-base font-medium transition-[filter,border-color] duration-200 ${focus} ${
      primary
        ? "text-accentInk hover:brightness-110"
        : "border border-white/20 text-primaryText hover:border-white/50"
    }`}
  >
    <Icon aria-hidden="true" />
    {children}
  </a>
);

const Cover = ({ project, images }) => {
  if (project.slug === "manzar")
    return <CameraDemo image={manzarDemoImage} alt="A recording exported from Manzar: a website on a colourful wallpaper" />;
  if (project.commands) return <Commands title={project.title} commands={project.commands} />;
  if (!images.length) return null;
  return (
    <div className="grid gap-6">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${project.title} screenshot ${i + 1}`}
          loading={i ? "lazy" : undefined}
          className="w-full rounded-lg border border-white/10"
        />
      ))}
    </div>
  );
};

const Section = ({ title, text, items, image, imageAlt, link }) => (
  <section className="mt-24">
    <h2 className={heading}>{title}</h2>
    {text && <p className={`${body} mt-5 max-w-[65ch]`}>{text}</p>}
    {link && (
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-5 inline-flex items-center gap-2 font-fontParagraph text-lg text-primaryText underline decoration-white/30 underline-offset-4 hover:decoration-white ${focus}`}
      >
        {link.label}
        <FiExternalLink aria-hidden="true" className="text-base" />
      </a>
    )}
    {image && (
      <img src={sectionImages[image]} alt={imageAlt} loading="lazy" className="mt-8 w-full rounded-lg" />
    )}
    {items && (
      <dl className="m-0 mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.title}>
            <dt className="font-fontHeading text-lg font-semibold text-primaryText">{item.title}</dt>
            <dd className="m-0 mt-2 font-fontParagraph text-base leading-relaxed text-secondaryText">{item.text}</dd>
          </div>
        ))}
      </dl>
    )}
  </section>
);

const NotFound = () => (
  <div className="mx-auto max-w-[1000px] pt-[180px] pb-[80px]">
    <h1 className="text-clamp2 font-bold font-fontHeading text-primaryText leading-[1.1]">This page doesn’t exist</h1>
    <p className={`${body} mt-5`}>The link may be old, or mistyped.</p>
    <Link to="/projects" className={`mt-8 inline-flex items-center gap-2 text-lg text-themeBlue ${focus}`}>
      <FiArrowLeft aria-hidden="true" />
      See all projects
    </Link>
  </div>
);

const ProjectPage = () => {
  const project = findProject(useParams().slug);
  if (!project) return <NotFound />;

  const { title, tagline, description, facts = [], tags, download, github, demo, sections = [] } = project;
  const images = projectImages[project.slug] ?? [];
  const accent = project.accent ?? THEME_BLUE;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const primary = download ? "download" : demo ? "demo" : "github";

  return (
    <article className="mx-auto max-w-[1000px] pt-[140px] pb-[80px]">
      <Link
        to="/projects"
        className={`inline-flex items-center gap-2 font-fontParagraph text-base text-secondaryText transition-colors duration-200 hover:text-primaryText ${focus}`}
      >
        <FiArrowLeft aria-hidden="true" />
        All projects
      </Link>

      <header className="mt-10">
        <h1 className="text-clamp2 font-bold font-fontHeading leading-[1.1]" style={{ color: accent }}>
          {title}
        </h1>
        <p className="mt-3 max-w-[24ch] text-clamp3 font-bold font-fontHeading text-primaryText leading-[1.15] text-balance">
          {tagline}
        </p>
        <p className={`${body} mt-6 max-w-[62ch]`}>{description}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          {download && (
            <Action href={download} icon={FiDownload} accent={accent} primary={primary === "download"}>
              Download
            </Action>
          )}
          {demo && (
            <Action href={demo} icon={FiExternalLink} accent={accent} primary={primary === "demo"}>
              Open the site
            </Action>
          )}
          {github && (
            <Action href={github} icon={FiGithub} accent={accent} primary={primary === "github"}>
              See the code
            </Action>
          )}
        </div>
      </header>

      <div className="mt-14">
        <Cover key={project.slug} project={project} images={images} />
      </div>

      <dl className="m-0 mt-14 grid gap-x-8 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(160px,1fr))]">
        {[...facts, { label: "Built with", value: tags.join(", ") }].map(({ label, value }) => (
          <div key={label}>
            <dt className="font-fontParagraph text-sm text-secondaryText">{label}</dt>
            <dd className="m-0 mt-1 font-fontParagraph text-base font-semibold text-primaryText">{value}</dd>
          </div>
        ))}
      </dl>

      {sections.map((section) => (
        <Section key={section.title} {...section} />
      ))}

      <Link
        to={`/${next.slug}`}
        className={`group mt-28 flex items-center justify-between gap-6 border-t border-white/10 pt-8 ${focus}`}
      >
        <span>
          <span className="block font-fontParagraph text-sm text-secondaryText">Next project</span>
          <span className="mt-1 block font-fontHeading text-2xl font-bold text-primaryText transition-colors duration-200 group-hover:text-themeBlue">
            {next.title}
          </span>
        </span>
        <FiArrowRight aria-hidden="true" className="shrink-0 text-2xl text-secondaryText" />
      </Link>
    </article>
  );
};

export default ProjectPage;
