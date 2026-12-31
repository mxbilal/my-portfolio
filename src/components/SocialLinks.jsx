import { social_links } from "../utilities/constants";
import { motion } from "framer-motion";

const SocialLinks = () => {
  return (
    <>
      <motion.div
        className="w-[40px] hidden fixed bottom-0 md:block left-[20px] right-auto lg:left-[40px] z-40 text-primaryText"
        initial={{ opacity: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <ul className="flex flex-col items-center m-0 p-0 list-none">
          {social_links &&
            social_links.map(({ url, icon, name }, idx) => (
              <li
                key={idx}
                className="p-[10px] text-secondaryText"
                style={{ animationDelay: `${idx * 0.45}s` }}
              >
                <a
                  href={url}
                  target="_blank"
                  aria-label={name}
                  rel="noopener noreferrer"
                  className="inline-flex animate-socialFocus transition-colors duration-300 hover:!text-themeBlue hover:scale-110"
                  style={{ animationDelay: `${idx * 0.45}s` }}
                >
                  {icon}
                </a>
              </li>
            ))}
        </ul>
        <div className="block w-[1px] h-[90px] mx-auto my-0 mt-[15px] bg-secondaryText"></div>
      </motion.div>

      <motion.div
        className="w-[40px] hidden fixed bottom-0 md:block left-auto right-[20px] lg:right-[40px] z-40 text-primaryText"
        initial={{ opacity: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-col items-center relative">
          <a
            href="mailto:mxbilal0@gmail.com"
            rel="noopener noreferrer"
            target="_blank"
            className="font-fontParagraph text-sm my-[20px] mx-auto p-[10px] tracking-widest transition hover:-translate-y-[3px] duration-300 text-secondaryText hover:text-themeBlue"
            style={{ writingMode: "vertical-rl" }}
          >
            mxbilal0@gmail.com
          </a>
        </div>

        <div className="block w-[1px] h-[90px] mx-auto my-0 bg-secondaryText"></div>
      </motion.div>
    </>
  );
};

export default SocialLinks;
