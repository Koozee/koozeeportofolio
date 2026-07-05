import TittleContent from "../Elements/TittleContent";
import Description from "../Elements/Description";
import image from "/src/image";
import { motion } from "framer-motion";

export default function About(props) {
    return (
        <motion.article
            id="aboutme"
            className="2xl:px-72 xl:px-48 px-5
                       bg-white dark:bg-slate-800
                       border-t-4 border-black dark:border-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <TittleContent variant={"text-black dark:text-white"} tittletext={"😎About Me"} />
            <div className="container flex flex-col-reverse md:flex-row justify-between gap-8">
                <Description />
                {/* Profile image — framed in neo block */}
                <motion.div
                    className="md:w-1/2 xl:w-1/3"
                    initial={{ x: 100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="border-4 border-black dark:border-white
                                    bg-[#A855F7]/20 shadow-neo-lg overflow-hidden
                                    rotate-2
                                    transition-all duration-150
                                    hover:rotate-0 hover:shadow-neo-xl">
                        <img
                            className="w-full"
                            src={image.akudewe}
                            alt="profile_pict"
                        />
                    </div>
                </motion.div>
            </div>
        </motion.article>
    )
}