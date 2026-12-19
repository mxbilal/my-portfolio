import { useEffect, useState } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { pageMeta } from "../data/projects";
import Footer from "./Footer";
import Header from "./Header";
import SocialLinks from "./SocialLinks";

const HOME_TITLE = "Muhammad Bilal, Full-Stack Software Engineer";

/** New pages start at the top, /#section links go to their section, Back returns where you were. */
const useScrollAndTitle = () => {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    document.title = pageMeta.find(({ path }) => path === pathname.replace(/\/$/, ""))?.title ?? HOME_TITLE;
  }, [pathname]);

  useEffect(() => {
    const section = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    if (section) section.scrollIntoView();
    else if (navigation !== "POP") window.scrollTo(0, 0);
  }, [pathname, hash, key, navigation]);
};

const Layout = ({ children }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  useScrollAndTitle();

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { scrollTop, scrollLeft } = document.documentElement;
      setPosition({ x: e.clientX + scrollLeft, y: e.clientY + scrollTop });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="flex flex-col w-full h-full bg-mainBg min-h-screen relative">
      <div
        className="pointer-events-none inset-0 z-30 transition duration-300 lg:absolute"
        style={{
          background: `radial-gradient(400px at ${position.x}px ${position.y}px, rgba(76, 194, 223, 0.07), transparent 80%)`,
        }}
      ></div>
      <Header />
      <SocialLinks />
      <div id="content">
        <main className="px-[25px] sm:px-[50px] py-0 md:px-[100px] lg:px-[150px] my-0 mx-auto w-full max-w-[1600px] min-h-screen">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
