import { motion } from "framer-motion";

export default function TittleContent(props) {
  return (
    <motion.div
      className="z-0 py-14 lg:py-20"
      initial={{ y: -50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="flex justify-between">
        <motion.div
          className="inline-block border-4 border-black dark:border-white
                     bg-white dark:bg-slate-800 shadow-neo-lg
                     px-6 py-3 -rotate-2"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <h3
            className={`text-3xl xl:text-5xl font-black font-mono ${props.variant} dark:text-sky-300`}
          >
            {props.tittletext}
          </h3>
        </motion.div>
        <div></div>
      </div>
    </motion.div>
  );
}
