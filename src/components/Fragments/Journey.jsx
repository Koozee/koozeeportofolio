import TittleContent from "../Elements/TittleContent";
import image from "/src/image";
import JourneyText from "../Elements/JourneyText";
import SeparatorStar from "../Elements/SeparatorStar";
import { motion } from "framer-motion";

export default function Journey() {
  const journeyColors = [
    "bg-[#A855F7]/20",  // Purple tint
    "bg-[#22C55E]/20",  // Green tint
    "bg-[#FFDE4D]",     // Yellow
    "bg-[#FF6B6B]/20",  // Coral tint
    "bg-white",         // White
    "bg-[#FFDE4D]/40",  // Light yellow
  ];

  return (
    <motion.section
      id="journey"
      className="2xl:px-72 xl:px-48 px-5 py-16
                 bg-white dark:bg-slate-900
                 border-t-4 border-black dark:border-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <TittleContent variant={"text-black dark:text-white"} tittletext={"💫My Journey"} />

      {/* Description block */}
      <motion.div
        className="border-4 border-black dark:border-white bg-[#22C55E] dark:bg-slate-700
                   shadow-neo px-6 py-4 mb-12 max-w-2xl"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h3 className="text-black dark:text-white text-lg font-bold font-mono leading-relaxed">
          This is the journey and experience that I have carried out while being a
          front end web developer
        </h3>
      </motion.div>

      <div className="container py-10 relative">
        {/* Vertical timeline line — thick solid black, centered exactly */}
        <div className="absolute left-1/2 top-0 bottom-0 hidden lg:block transform -translate-x-1/2 z-0">
          <div className="h-full bg-black dark:bg-white w-[4px]"></div>
        </div>

        <section className="flex flex-col gap-16 relative">
          {/* Row 1 */}
          <div className="flex flex-col lg:flex-row-reverse relative items-center lg:items-stretch">
            <motion.div
              className={`w-full lg:w-1/2 py-5 lg:pl-16`}
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className={`border-4 border-black dark:border-white shadow-neo overflow-hidden ${journeyColors[0]}`}>
                <img className="w-full" src={image.journey6} alt="j6" />
              </div>
            </motion.div>
            <SeparatorStar />
            <JourneyText
              isEven={true}
              rankcolor={"text-black dark:text-slate-300"}
              journeyname={"Intership at SEAL as a Frontend Developer"}
              journeydesc={
                "For five months, I gained valuable experience as a Frontend Developer Intern at SEAL and PIS. My team and I collaborated on the development of the Dashboard Ekraf Sultra project's. My role included translating designs from Figma into code (slicing) and collaborating with the team to integrate APIs. This collaboration ensured that the final product not only functioned well but also had an attractive and user-friendly interface."
              }
              journeytime={"February 2025 – June 2025"}
            />
          </div>

          {/* Row 2 */}
          <div className="flex flex-col lg:flex-row relative items-center lg:items-stretch">
            <motion.div
              className={`w-full lg:w-1/2 py-5 lg:pr-16`}
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className={`border-4 border-black dark:border-white shadow-neo overflow-hidden ${journeyColors[1]}`}>
                <img className="w-full" src={image.journey5} alt="j5" />
              </div>
            </motion.div>
            <SeparatorStar />
            <JourneyText
              isEven={false}
              rank={"1st "}
              rankcolor={"text-[#FFDE4D]"}
              journeyname={"Winner Web Development Competition 2025"}
              journeydesc={`Together with the Gedang Goreng MIS team, I won the Web Design Competition (WDC) 2025 at iFest#14 Atma Jaya University Yogyakarta. Our project, Beli Ga'ya, is a web platform that raises the issue of sustainable fashion, in line with the theme "Stitchloop: Where Every Thread Tells A New Story". Through Beli Ga'ya, we invite users to be more aware of the stories, values, and environmental impacts of every fashion choice they make.`}
              journeytime={"April 2025"}
            />
          </div>

          {/* Row 3 */}
          <div className="flex flex-col lg:flex-row-reverse relative items-center lg:items-stretch">
            <motion.div
              className={`w-full lg:w-1/2 py-5 lg:pl-16`}
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className={`border-4 border-black dark:border-white shadow-neo overflow-hidden ${journeyColors[2]}`}>
                <img className="w-full" src={image.journey4} alt="j4" />
              </div>
            </motion.div>
            <SeparatorStar />
            <JourneyText
              isEven={true}
              rankcolor={"text-black dark:text-slate-300"}
              journeyname={"AWS Certification | Full Stack Cloud Engineering "}
              journeydesc={
                "I am a participant in MSIB Batch 7 in the field of AWS Certification | Full Stack Cloud Engineering at the Social Economic Accelerator Lab (SEAL). At MSIB I learned a lot about DevOps and also Cloud Computing, namely AWS. After studying for 3 months, I as DevOps Lead and Full Stack Programmer with the team succeeded in creating a web app called Pasar Malangan which was built on AWS infrastructure and used MERN Stack technology."
              }
              journeytime={"September 2024 – December 2024"}
            />
          </div>

          {/* Row 4 */}
          <div className="flex flex-col lg:flex-row relative items-center lg:items-stretch">
            <motion.div
              className={`w-full lg:w-1/2 py-5 lg:pr-16`}
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className={`border-4 border-black dark:border-white shadow-neo overflow-hidden ${journeyColors[3]}`}>
                <img className="w-full" src={image.journey1} alt="j1" />
              </div>
            </motion.div>
            <SeparatorStar />
            <JourneyText
              isEven={false}
              journeyname={
                "Lab Assistant Basic Web Programming and Advanced Programming"
              }
              journeydesc={
                "I am a part-time worker at PGRI Kanjuruhan University, Malang as a Lab Assistant for basic web programming and advanced programming. For basic web programming, there is material about the basics of creating web displays, namely HTML, CSS, and JS. Meanwhile, for advanced programming, the material provided is the Python programming language OOP."
              }
              journeytime={"April - June 2024"}
            />
          </div>

          {/* Row 5 */}
          <div className="flex flex-col lg:flex-row-reverse relative items-center lg:items-stretch">
            <motion.div
              className={`w-full lg:w-1/2 py-5 lg:pl-16`}
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className={`border-4 border-black dark:border-white shadow-neo overflow-hidden ${journeyColors[4]}`}>
                <img className="w-full" src={image.journey2} alt="j2" />
              </div>
            </motion.div>
            <SeparatorStar />
            <JourneyText
              isEven={true}
              rank={"4th "}
              rankcolor={"text-black dark:text-slate-300"}
              journeyname={"Winner IOT General"}
              journeydesc={
                "I took part in the IMRO 2024 competition at STKIP Modern Ngawi in the general IoT category as a Front End Web Developer. My task in the team is to create a web application interface for our team's IoT product, namely smart mirror, the framework that our team uses for web application development is Laravel because it is easy and fast to develop."
              }
              journeytime={"October 2023"}
            />
          </div>

          {/* Row 6 */}
          <div className="flex flex-col lg:flex-row relative items-center lg:items-stretch">
            <motion.div
              className={`w-full lg:w-1/2 py-5 lg:pr-16`}
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className={`border-4 border-black dark:border-white shadow-neo overflow-hidden ${journeyColors[5]}`}>
                <img className="w-full" src={image.journey3} alt="j3" />
              </div>
            </motion.div>
            <SeparatorStar />
            <JourneyText
              isEven={false}
              rank={"1st "}
              rankcolor={"text-[#FFDE4D]"}
              journeyname={"Winner Web Design Competition"}
              journeydesc={`I created a landing page web design using HTML, TailwindCSS and JavaScript technology with the theme "Entrepreneurship and Health" and I gave the web title the name HealthTech. This is my first project as a front end web developer and I am trying to submit it to a competition at Widya Husada University Semarang for Indonesia's 78th anniversary.`}
              journeytime={"August 2023"}
            />
          </div>
        </section>
      </div>
    </motion.section>
  );
}
