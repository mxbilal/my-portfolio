import { FiExternalLink, FiGithub } from "react-icons/fi";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const MainProjectCard = ({
  project: { title, description, tags, demo, github, image, images },
  idx,
  length,
}) => {
  const hasDemo = Boolean(demo);
  const hasGithub = Boolean(github);
  const slides = images?.length ? images : image ? [image] : [];

  return (
    <motion.li
      initial={{ opacity: 0, y: 25 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group/card relative grid gap-[10px] grid-cols-12 items-center ${
        idx !== length - 1 ? "mb-[70px] md:mb-[100px]" : ""
      } transition-all duration-200 shadow-aboutShadow md:shadow-none`}
    >
      <div
        className={`p-[25px] pb-[20px] !col-full ${
          idx % 2 === 0
            ? "md:!col-mdScreenRev lg:!col-lgScreen md:text-right"
            : "md:!col-mdScreen lg:!col-lgContent"
        } sm:p-[40px] sm:pb-[30px]  flex flex-col justify-center h-full z-[5] md:block md:h-auto relative`}
        style={{
          gridArea: "1 / 1 / -1 / 7",
        }}
      >
        <p className="my-[10px] text-themeBlue font-mono text-sm font-semibold tracking-wider">
          Featured Project
        </p>

        <h3 className="text-primaryText font-bold leading-[1.1] text-sectionHeading transition-all duration-200 hover:text-themeBlue font-fontHeading md:mb-[20px]">
          {hasDemo ? (
            <a href={demo} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>

        <div className="shadow-none md:shadow-aboutShadow transition-all duration-200 relative z-[2] py-[20px] md:p-[25px] rounded text-secondaryText text-base bg-transparent md:bg-[#141416] font-fontParagraph md:hover:shadow-bigShadow">
          <p>{description}</p>
        </div>

        <ul
          className={`flex flex-wrap ${
            idx % 2 === 0 && "md:justify-end"
          } relative z-[2] my-[10px] md:mt-[25px] md:mb-[10px] p-0 list-none`}
        >
          {tags.map((tag, i) => (
            <li
              key={i}
              className="font-mono whitespace-nowrap text-sm text-secondaryText mr-[10px] mb-[5px] md:mr-[20px] md:mb-[5px]"
            >
              {tag}
            </li>
          ))}
        </ul>

        {(hasGithub || hasDemo) && (
          <div
            className={`flex items-center relative mt-[10px] ml-[10px] ${
              idx % 2 === 0 && "md:justify-end md:ml-0 md:mr-[10px]"
            } text-primaryText text-[22px]`}
          >
            {hasGithub && (
              <a
                href={github}
                className="flex justify-center items-center p-[10px] transition-all duration-200 hover:text-themeBlue"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} GitHub`}
              >
                <FiGithub />
              </a>
            )}
            {hasDemo && (
              <a
                href={demo}
                className="flex justify-center items-center p-[10px] transition-all duration-200 hover:text-themeBlue"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} live site`}
              >
                <FiExternalLink />
              </a>
            )}
          </div>
        )}
      </div>

      <div
        className={`!col-full h-full opacity-25 ${
          idx % 2 === 0
            ? "md:!col-lgScreenRev"
            : "md:!col-lgScreen lg:!col-lgImage"
        } md:h-auto md:opacity-100 shadow-aboutShadow transition-all duration-200 relative`}
        style={{
          gridArea: "1 / 6 / -1 / -1",
        }}
      >
        {hasDemo ? (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="h-full block"
          >
            <ProjectThumb title={title} slides={slides} />
          </a>
        ) : (
          <div className="h-full">
            <ProjectThumb title={title} slides={slides} />
          </div>
        )}
      </div>
    </motion.li>
  );
};

// Auto-advancing screenshot carousel with the original duotone tint, which
// clears when the whole project row is hovered (group/card).
const SLIDE_MS = 3500;

const ProjectThumb = ({ title, slides }) => {
  const [active, setActive] = useState(0);
  const count = slides.length;

  useEffect(() => {
    if (count < 2) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % count), SLIDE_MS);
    return () => clearInterval(id);
  }, [count]);

  return (
    <div className="w-full relative max-w-[700px] h-full">
      <div className="relative w-full h-full min-h-[400px] overflow-hidden rounded-lg shadow-aboutShadow bg-themeBlue mix-blend-screen transition-all duration-500 group-hover/card:mix-blend-normal">
        {count ? (
          slides.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${title} screenshot ${i + 1}`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover object-left-top transition-all duration-700 mix-blend-multiply grayscale contrast-[70%] brightness-50 md:brightness-95 group-hover/card:mix-blend-normal group-hover/card:filter-none ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#1c1c1f] to-themeBlue/40">
            <span className="font-fontHeading font-bold text-6xl text-primaryText/90">
              {title.charAt(0)}
            </span>
          </div>
        )}

        {count > 1 && (
          <div className="absolute bottom-3 left-1/2 z-[3] flex -translate-x-1/2 gap-2">
            {slides.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Show ${title} screenshot ${i + 1}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActive(i);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-5 bg-themeBlue" : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MainProjectCard;
