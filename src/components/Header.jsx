import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/logo.png";
import { navLinks, resumeUrl } from "../utilities/constants";
import ButtonLink from "./shared/ButtonLink";

const Header = () => {
  const [open, setOpen] = useState(false);
  const { key } = useLocation();

  useEffect(() => setOpen(false), [key]);

  return (
    <header
      className={`fixed top-0 w-full backdrop-blur-md ${open ? "z-50 bg-mainBg" : "z-20 bg-mainBg/75"}`}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="flex h-[100px] items-center justify-between px-4 text-primaryText md:px-12">
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
          className="w-14 cursor-pointer transition-all hover:-translate-x-[4px] hover:-translate-y-[4px]"
        >
          <Link to="/" aria-label="Home">
            <img
              src={Logo}
              alt="Muhammad Bilal logo"
              className="h-full w-full transition-all hover:drop-shadow-buttonShadow"
            />
          </Link>
        </motion.div>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden items-center lg:flex">
          <ol className="m-0 flex list-none items-center p-0">
            {navLinks.map(({ url, name }, idx) => (
              <motion.li
                key={name}
                initial={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.3 + idx / 10, duration: 0.5 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mx-1 p-[10px]"
              >
                <span className="mr-1 text-sm text-themeBlue">0{idx + 1}.</span>
                <Link to={url} className="text-base transition-all duration-200 hover:text-themeBlue">
                  {name}
                </Link>
              </motion.li>
            ))}
          </ol>
          <ButtonLink content="Resume" url={resumeUrl} classNameBox="ml-[15px]" />
        </nav>

        {/* Phone and tablet */}
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-[10px] text-2xl text-primaryText transition-colors duration-150 hover:bg-cardBg lg:hidden"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="menu"
          aria-label="Main"
          className="grid gap-1 border-t border-white/10 px-2 pb-6 pt-3 text-primaryText md:px-10 lg:hidden"
        >
          {navLinks.map(({ url, name }) => (
            <Link
              key={name}
              to={url}
              className="flex h-11 items-center rounded-[10px] px-3 text-lg font-bold transition-colors duration-150 hover:bg-cardBg"
            >
              {name}
            </Link>
          ))}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-3 mt-3 flex h-11 items-center justify-center rounded-[10px] border border-themeBlue text-base font-bold text-themeBlue transition-colors duration-150 hover:bg-themeBlue/10"
          >
            Resume
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
