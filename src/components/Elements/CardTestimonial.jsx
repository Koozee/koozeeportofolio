import { motion } from "framer-motion";

export default function CardTestimonial({ name, role, quote, bgColor, index }) {
    return (
        <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            className={`h-full border-4 border-black dark:border-white
                        ${bgColor || "bg-white dark:bg-slate-700"}
                        shadow-neo
                        transition-all duration-150 cursor-default
                        hover:-translate-x-1 hover:-translate-y-1 hover:shadow-neo-lg
                        flex flex-col p-6 gap-4`}
        >
            {/* Quote mark */}
            <span className="font-black font-mono text-6xl leading-none text-black/20 dark:text-white/20 select-none -mt-2">
                "
            </span>

            {/* Quote text */}
            <p className="text-black dark:text-white font-bold text-base leading-relaxed flex-1 -mt-6">
                {quote}
            </p>

            {/* Divider */}
            <div className="border-t-2 border-black dark:border-white" />

            {/* Author info */}
            <div className="flex items-center gap-3">
                <div className="flex flex-col">
                    <span className="font-black font-mono text-black dark:text-white text-sm">
                        {name}
                    </span>
                    <span className="font-mono text-xs text-black/70 dark:text-white/70">
                        {role}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
