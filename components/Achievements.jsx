import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import Image from "next/image";
import { fadeIn, textVariant } from "../utils/motion";

// 🏆 Achievements Data
const achievements = [
  {
    title: "Web Development Certificate",
    organization: "MakeIndias",
    image: "/assets/achievements/make.jpg",
  },
  {
    title: "Full Stack Developer Internship",
    organization: "Internshala",
    image: "/assets/achievements/intern.png",
  },
  {
    title: "Hackathon",
    organization: "Lovely Professional University",
    image: "/assets/achievements/tech.png",
  },
  {
    title: "Hackathon",
    organization: "UNstop",
    image: "/assets/achievements/unstop.png",
  },
  {
    title: "Frontend Developer Training",
    organization: "EventEye",
    image: "/assets/achievements/eventeye_0.jpg",
  },
  {
    title: "24-Hour Hackathon",
    organization: "EventEye",
    image: "/assets/achievements/eventeye_1.png",
  },
  {
    title: "24-Hour Hackathon",
    organization: "EventEye",
    image: "/assets/achievements/eventeye_2.png",
  },
//   {
//     title: "24-Hour Hackathon",
//     organization: "EventEye",
//     image: "/assets/achievements/eventeye_3.png",
//   },
  {
    title: "Hackathon",
    organization: "EventView",
    image: "/assets/achievements/eventview.png",
  },
  {
    title: "Full Stack Developer Internship",
    organization: "Internshala",
    image: "/assets/achievements/intern_2.png",
  },
];

// 🪄 Achievement Card Component
function AchievementCard({ index, title, organization, image }) {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.5, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <Tilt
        tiltMaxAngleX="10"
        tiltMaxAngleY="10"
        className="dark:bg-bgSecondaryDark bg-bgSecondaryLight p-5 rounded-2xl sm:w-[320px] w-full h-fit min-h-[420px] shadow-sm shadow-primary"
      >
        <div className="relative w-full h-[230px]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover rounded-2xl"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 20vw"
          />
        </div>

        <div className="mt-5">
          <h3 className="dark:text-ctnPrimaryDark text-ctnPrimaryLight font-bold text-[20px]">
            {title}
          </h3>
          <p className="mt-2 dark:text-ctnSecondaryDark text-ctnSecondaryLight text-[15px]">
            {organization}
          </p>
        </div>
      </Tilt>
    </motion.div>
  );
}

// 🏅 Achievements Section
function Achievements() {
  return (
    <section className="xl:my-36 md:mx-36 p-8" id="achievements">
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <p className="sectionSubText">My Milestones</p>
        <h2 className="sectionHeadText">Achievements.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 dark:text-ctnSecondaryDark text-ctnSecondaryLight text-[17px] max-w-3xl leading-[30px]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          These achievements highlight my technical growth, creative
          collaborations, and participation in professional training and hackathons
          that helped me sharpen my full-stack development skills.
        </motion.p>
      </div>

      <div className="md:mt-20 mt-10 flex justify-center flex-wrap gap-7">
        {achievements.map((achievement, index) => (
          <AchievementCard key={`achievement-${index}`} index={index} {...achievement} />
        ))}
      </div>
    </section>
  );
}

export default Achievements;
