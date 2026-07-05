import { motion } from "framer-motion";

export default function JourneyText(props) {
    const paddingClass = props.isEven ? "lg:pr-16 lg:pl-0" : "lg:pl-16 lg:pr-0";
    return (
        <motion.div
            className={`text-wrap w-full lg:w-1/2 py-5 flex flex-col justify-center ${paddingClass}`}
            initial={{ x: props.isEven ? 100 : -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            {/* Date badge — prominent block */}
            <div className="inline-flex mb-4">
                <span className="border-2 border-black dark:border-white
                                 bg-black dark:bg-white
                                 text-white dark:text-black
                                 font-mono font-bold text-sm
                                 px-3 py-1">
                    {props.journeytime}
                </span>
            </div>

            {/* Journey content block */}
            <div className="border-4 border-black dark:border-white
                            bg-white dark:bg-slate-700
                            shadow-neo p-5">
                <p className="text-black dark:text-white text-start text-lg lg:text-2xl 2xl:text-3xl font-black font-mono">
                    <span className={`${props.rankcolor} font-black`}>{props.rank}</span>
                    {props.journeyname}
                </p>
                <p className="text-black dark:text-slate-200 pt-3 text-start lg:text-base text-sm leading-relaxed">
                    {props.journeydesc}
                </p>
            </div>
        </motion.div>
    )
}