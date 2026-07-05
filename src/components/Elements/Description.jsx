import { motion } from "framer-motion";

export default function Description() {
    return (
        <motion.div
            className="xl:w-2/3 xl:pr-20"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="border-4 border-black dark:border-white
                            bg-white dark:bg-slate-700
                            shadow-neo-lg p-6">
                <p className="text-black dark:text-white font-bold text-lg lg:text-xl 2xl:text-2xl leading-relaxed">
                    I'm Niko Achmad, a web developer from Malang, Indonesia. As an Informatics Engineering student at Universitas PGRI Kanjuruhan Malang, I'm passionate about building modern, interactive web applications. My journey in programming is driven by curiosity and a love for solving complex problems. I specialize in JavaScript, leveraging its versatility to create seamless user experiences across different platforms.
                </p>
                <p className="text-black dark:text-white font-bold text-lg lg:text-xl 2xl:text-2xl leading-relaxed pt-5">
                    Outside of coding, I enjoy exploring new technologies, playing games, and connecting with the developer community. I'm always open to collaboration and excited to contribute to innovative projects that push the boundaries of web development.
                </p>
            </div>
        </motion.div>
    )
}