import TittleContent from "../Elements/TittleContent";
import CardProjects from "../Elements/CardProjects";
import image from "/src/image";
import { motion } from "framer-motion";

export default function Projects() {
  // Alternating Neobrutalism background colors for Bento Grid cards
  const bentoBgColors = [
    "bg-[#FFDE4D]",                              // Yellow
    "bg-white dark:bg-slate-700",                 // White
    "bg-[#A855F7]/20 dark:bg-[#A855F7]/30",      // Light purple
    "bg-[#22C55E]/20 dark:bg-[#22C55E]/30",      // Light green
    "bg-[#FF6B6B]/20 dark:bg-[#FF6B6B]/30",      // Light coral
    "bg-[#FFDE4D]/40",                            // Light yellow
  ];

  const projects = [
    {
      imgproject: image.project1,
      techs: [image.htmllogo, image.tailwindlogo, image.jslogo],
      techNames: ["HTML", "TailwindCSS", "JavaScript"],
      projectname: "Health Tech",
      projectdesc:
        "This is my first project as a web end web developer. A landing page themed around entrepreneurship and health. I created this project using HTML, TailwindCSS, and JavaScript.",
    },
    {
      imgproject: image.project2,
      techs: [image.laravellogo, image.tailwindlogo, image.mysqllogo],
      techNames: ["Laravel", "TailwindCSS", "MySQL"],
      projectname: "Smart Mirror Web Control",
      projectdesc:
        "Web application created using the laravel framework, this web functions to control an IoT device called Smart Mirror. This project was created by the Indo Asia Intertech team to compete in IMRO 2023 in Ngawi.",
    },
    {
      imgproject: image.project3,
      techs: [image.htmllogo, image.tailwindlogo, image.jslogo],
      techNames: ["HTML", "TailwindCSS", "JavaScript"],
      projectname: "Beli Ga'Ya (Gaya Baru Tanpa Baru)",
      projectdesc:
        "Beli Ga'Ya is an eco-friendly fashion platform that invites users to swap clothes, buy and sell sustainable fashion, take part in eco-lifestyle challenges, and share inspiration, so that every style choice also contributes to the earth.",
    },
    {
      imgproject: image.project4,
      techs: [image.nextjslogo, image.tailwindlogo, image.mongodblogo],
      techNames: ["Next.js", "TailwindCSS", "MongoDB"],
      projectname: "Jatrip Explore Jatim",
      projectdesc:
        "Jatrip is a web application to help users explore East Java. Starting from tourism, culture, culinary and others. Also equipped with a chatbot that is an online assistant for users. This project is still in the development stage using NextJS.",
    },
    {
      imgproject: image.project5,
      techs: [image.awslogo, image.mongodblogo, image.expresslogo, image.reactlogo, image.nodejslogo],
      techNames: ["AWS", "MongoDB", "Express", "React", "Node.js"],
      projectname: "Pasar Malangan",
      projectdesc:
        "MERN stack based web app that supports UMKM in Malang by managing and connecting their products to external marketplaces such as Shopee and Tokopedia without a payment gateway feature. Built on AWS infrastructure and designed to provide a scalable and efficient experience for users.",
    },
    {
      imgproject: image.project6,
      techs: [image.adonislogo, image.reactlogo, image.nodejslogo],
      techNames: ["AdonisJS", "React", "Node.js"],
      projectname: "Dashboard Ekraf Sultra",
      projectdesc:
        "Dashboard Ekraf is a digital platform for creative economy actors in Southeast Sulawesi. Its main objective is to empower creative economy actors by providing digital tools to effectively monitor and analyze the performance of their businesses. The data collected automatically helps them make better strategic decisions. This project was developed as part of a professional internship program organized by the Social Economy Accelerator Lab (SEAL) and Profile Image Studio (PIS).",
    },
  ];

  return (
    <motion.section
      id="projects"
      className="2xl:px-72 xl:px-48 px-5 py-10
                 bg-white dark:bg-slate-800
                 border-t-4 border-black dark:border-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <TittleContent
        variant={"text-black dark:text-white"}
        tittletext={"🚀Amazing Project"}
      />

      {/* Description block */}
      <motion.div
        className="border-4 border-black dark:border-white bg-[#FFDE4D] dark:bg-slate-700
                   shadow-neo px-6 py-4 mb-12 max-w-3xl"
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h3 className="text-black dark:text-white text-lg xl:text-xl font-bold font-mono leading-relaxed">
          As a web developer, I have worked on various projects that
          showcase my skills and creativity. Explore my work and see how I turn
          ideas into amazing web experiences.
        </h3>
      </motion.div>

      {/* Bento Grid Layout */}
      <motion.div
        className="container mt-8"
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
            >
              <CardProjects
                imgproject={project.imgproject}
                techs={project.techs}
                techNames={project.techNames}
                projectname={project.projectname}
                projectdesc={project.projectdesc}
                bgColor={bentoBgColors[index % bentoBgColors.length]}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
