import { motion } from "framer-motion";
import ButtonContactHero from "../Elements/ButtonContactHero";
import image from "/src/image";
export default function Hero() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      id="home"
      className="flex min-h-screen bg-[#FFDE4D] dark:bg-slate-800 px-5 pt-28 pb-16 z-0"
    >
      <div className="container m-auto flex flex-col justify-center items-center w-max gap-y-5 lg:gap-y-4 2xl:gap-y-6">
        {/* Greeting badge */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="border-4 border-black dark:border-white bg-white dark:bg-slate-700 
                     shadow-neo px-6 py-3 inline-block
                     -rotate-2"
        >
          <h1 className="text-4xl 2xl:text-5xl text-black dark:text-white font-black font-mono">
            Hello Guys👋,
          </h1>
        </motion.div>

        {/* Name — asymmetric block */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="border-4 border-black dark:border-white bg-[#A855F7] 
                     shadow-neo-lg px-8 py-4 inline-block
                     rotate-1"
        >
          <h2 className="text-4xl md:text-5xl 2xl:text-7xl text-white font-black">
            I am Niko Achmad
          </h2>
        </motion.div>

        {/* "Web Developer" label — stacked blocks */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex gap-x-3 xl:gap-x-4 justify-center items-center"
        >
          <div
            className="border-4 border-black dark:border-white bg-[#22C55E] 
                        shadow-neo px-6 py-3 inline-block
                        -rotate-3
                        transition-all duration-150
                        hover:-translate-y-1 hover:shadow-neo-lg"
          >
            <h3 className="text-4xl md:text-5xl 2xl:text-7xl font-black text-black">
              Web
            </h3>
          </div>
          <div
            className="border-4 border-black dark:border-white bg-[#FF6B6B] 
                        shadow-neo px-6 py-3 inline-block
                        rotate-2
                        transition-all duration-150
                        hover:-translate-y-1 hover:shadow-neo-lg"
          >
            <h3 className="text-4xl md:text-5xl 2xl:text-7xl font-black text-black">
              Developer
            </h3>
          </div>
        </motion.div>

        {/* Description block */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="border-4 border-black dark:border-white bg-white dark:bg-slate-700 
                     shadow-neo-lg px-8 py-5 mt-2
                     max-w-2xl"
        >
          <p className="font-bold font-mono text-black dark:text-white text-lg 2xl:text-xl text-center leading-relaxed">
            Information engineering student from Malang who has an interest in
            web development
          </p>
        </motion.div>

        {/* Contact buttons */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="2xl:mt-8 lg:mt-6 mt-8 grid grid-cols-3 gap-6 lg:gap-10"
        >
          <ButtonContactHero
            linkgoto={"mailto:koozeedev@gmail.com"}
            logo={image.logogmail}
          />
          <ButtonContactHero
            linkgoto={"https://github.com/Koozee"}
            logo={image.logogithub}
          />
          <ButtonContactHero
            linkgoto={"https://www.linkedin.com/in/niko-achmad-705233115/"}
            logo={image.logolinkin}
          />
        </motion.div>
      </div>
    </motion.main>
  );
}
