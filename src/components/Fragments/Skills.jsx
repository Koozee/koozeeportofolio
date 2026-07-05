import TittleContent from "../Elements/TittleContent";
import image from "/src/image";
import CardSkills from "../Elements/CardSkills";
import { motion } from "framer-motion";

export default function Skills() {
    // Variasi animasi untuk card skills
    const cardVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: (i) => ({
            y: 0,
            opacity: 1,
            transition: {
                delay: i * 0.1,
                duration: 0.5,
                ease: "easeOut"
            }
        })
    };

    // Neobrutalism alternating bg colors for skill tiles
    const skillBgColors = [
        "bg-[#FF6B6B]",          // Coral
        "bg-[#FFDE4D]",          // Yellow
        "bg-[#22C55E]",          // Green
        "bg-[#A855F7] text-white", // Purple
        "bg-white",              // White
        "bg-[#FF6B6B]",          // Coral
        "bg-[#FFDE4D]",          // Yellow
        "bg-[#22C55E]",          // Green
    ];

    const skills = [
        { skills: image.htmllogo, skillName: "HTML" },
        { skills: image.csslogo, skillName: "CSS" },
        { skills: image.jslogo, skillName: "JavaScript" },
        { skills: image.tailwindlogo, skillName: "Tailwind" },
        { skills: image.bootstraplogo, skillName: "Bootstrap" },
        { skills: image.reactlogo, skillName: "React" },
        { skills: image.vuelogo, skillName: "Vue.js" },
        { skills: image.laravellogo, skillName: "Laravel" },
    ];

    return (
        <motion.section
            className="2xl:px-72 xl:px-48 px-5
                       bg-white dark:bg-slate-900
                       border-t-4 border-black dark:border-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <TittleContent variant={"text-black dark:text-white"} tittletext={"📚Skills"} />

            {/* Description block */}
            <motion.div
                className="border-4 border-black dark:border-white bg-[#A855F7]
                           dark:bg-[#A855F7]
                           shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]
                           dark:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                           px-6 py-4 max-w-2xl"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <p className="text-white text-lg font-bold font-mono leading-relaxed">
                    As a Web Developer I have several technologies and tools to create engaging and responsive experiences
                </p>
            </motion.div>

            {/* Skills grid — compact badge/tile layout */}
            <motion.div
                className="container mx-auto w-full
                           grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6
                           py-16 lg:py-24"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                {skills.map((item, i) => (
                    <motion.div
                        key={i}
                        custom={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={cardVariants}
                    >
                        <CardSkills
                            skills={item.skills}
                            skillName={item.skillName}
                            bgColor={skillBgColors[i % skillBgColors.length]}
                        />
                    </motion.div>
                ))}
            </motion.div>
        </motion.section>
    )
}