import ButtonLink from "../shared/ButtonLink";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      transition={{ delay: 0.5, duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      id="contact"
      className="px-0 py-[60px] sm:py-[80px] md:py-[100px] max-w-[600px] text-center mt-[0px] mx-auto mb-[50px] md:mb-[0px]"
    >
      <h2 className="mx-0 mt-[10px] mb-[20px] w-full leading-[1.1] block text-themeBlue font-fontParagraph text-lg tracking-wider">
        <span className="text-base relative bottom-0 -mb-[3px] mr-[5px] sm:mr-[10px] sm:mb-0">
          05.
        </span>
        What’s Next?
      </h2>
      <h2 className="font-fontHeading text-primaryText text-clamp3 mb-[10px] font-semibold leading-[1.1]">
        Get In Touch
      </h2>
      <p className="font-sans text-secondaryText text-lg leading-[1.5] tracking-wide">
        I’m open to full stack roles and product collaborations. Whether you
        have a role, a project, or just want to connect, my inbox is open.
        <br />
        Type <code className="font-mono bg-cardBg px-1 rounded">npx mxbilal0</code> in
        your terminal with node installed.
      </p>
      <ButtonLink
        content="Say Hello"
        url="mailto:mxbilal0@gmail.com"
        classNameBox="mt-[50px]"
        classNameBtn="px-7 !py-4 !font-fontHeading tracking-widest"
      />
    </motion.section>
  );
};

export default Contact;
