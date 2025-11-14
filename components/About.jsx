import Link from "next/link";
import { motion } from "framer-motion";
import { socials } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
// import EmailIcon from "./../public/assets/icons/email.svg";
import Image from "next/image";
import profileImg from "./../public/assets/profile/my.jpg"; // <-- Add your professional image here

function About() {
  return (
    <section
      className="md:my-36 md:w-2/3 w-full h-full xl:ml-36 lg:ml-12 p-8 md:mt-[40svh] xl:mt-[150px]"
      id="about"
    >
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <p className="sectionSubText text-gray-300">Introduction</p>
        <h2 className="sectionHeadText text-white">Overview.</h2>
      </motion.div>

      <div className="flex flex-col md:flex-row justify-between items-start gap-10 w-full">
        
        {/* ---------- LEFT SIDE (TEXT) ---------- */}
        <motion.div
          variants={fadeIn("", "", 0.1, 1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-4 dark:text-ctnSecondaryDark text-gray-300 text-[17px] w-full leading-[30px] flex flex-col justify-between gap-6"
        >
          <div>
            I am a dedicated Frontend & Full-Stack Developer focused on
            building high-performance, user-centric, and visually polished
            digital experiences. My work emphasizes clean architecture,
            scalable design patterns, accessibility, and modern development
            workflows. I regularly work with technologies like React,
            Next.js, Node.js, PHP, MySQL, and version control tools such as Git.
            <br />
            <br />
            I am committed to delivering efficient, maintainable, and
            production-ready solutions that align with modern industry
            standards.
          </div>

          {/* <div className="w-fit break-words">
            <Link
              href="mailto:your-email@example.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary flex items-center gap-2 hover:-translate-y-2 transition-all duration-100 ease-in"
            >
              <EmailIcon className="w-[30px] h-[30px]" />
              <span>Email</span>
            </Link>
          </div> */}

          <div className="flex gap-5 items-center">
            {socials.map((social) => (
              <Link
                href={social.link}
                target="_blank"
                key={social.id}
                className="w-8 h-8 hover:-translate-y-2 ease-in transition-all duration-100 cursor-pointer"
              >
                {social.icon}
              </Link>
            ))}
          </div>

          <Link
            href="/document/Priyanshu-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="w-fit"
          >
            <div className="btn w-fit bg-tertiary text-white px-7 py-2 rounded-md overflow-hidden relative cursor-pointer">
              <div className="original bg-primary text-white px-7 py-2">
                Resume
              </div>
              <div className="letters">
                <span>R</span>
                <span>e</span>
                <span>s</span>
                <span>u</span>
                <span>m</span>
                <span>e</span>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* ---------- RIGHT SIDE IMAGE ---------- */}
        <motion.div
          variants={fadeIn("right", "spring", 0.2, 1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="w-full md:w-[40%] flex justify-center items-center"
        >
          <Image
            src={profileImg}
            alt="Professional"
            className="rounded-xl shadow-lg object-cover w-[280px] h-[280px] md:w-[330px] md:h-[330px]"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default About;
