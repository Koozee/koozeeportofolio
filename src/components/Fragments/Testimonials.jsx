import { motion } from "framer-motion";
import TittleContent from "../Elements/TittleContent";
import CardTestimonial from "../Elements/CardTestimonial";

export default function Testimonials() {

    const testimonials = [
        {
            name: "Sil.K.Z",
            quote:
                "Niko delivered high-quality frontend work throughout our internship program. His ability to translate Figma designs into pixel-perfect code, and his collaborative spirit in API integration, made him a standout contributor to the Dashboard Ekraf Sultra project.",
        },
        {
            name: "Shin.D.A",
            quote:
                "Working with Niko on Smart Mirror Web Control was a great experience. He took full ownership of the web interface, building a responsive Laravel app under tight competition deadlines. Very reliable and technically sharp.",
        },
        {
            name: "Nesy.F.P.A",
            quote:
                "As a lab assistant, Niko showed exceptional patience and clarity when teaching students about HTML, CSS, and JavaScript fundamentals. He can break down complex concepts into digestible explanations.",
        },
        {
            name: "Arnel.D.Y",
            quote:
                "Niko was the backbone of our WDC 2025 winning team. His frontend work on Beli Ga'ya — from the UI design to interactive features — was a key reason we took first place at iFest#14 Atma Jaya Yogyakarta.",
        },
    ];

    return (
        <motion.section
            id="testimonials"
            className="2xl:px-72 xl:px-48 px-5 pb-16 pt-20
                       bg-white dark:bg-slate-900
                       border-t-4 border-black dark:border-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <TittleContent
                variant={"text-black dark:text-white"}
                tittletext={"💬Testimonials"}
            />

            {/* Description block */}
            <motion.div
                className="border-4 border-black dark:border-white
                           bg-white dark:bg-slate-700
                           shadow-neo px-6 py-4 mb-12 max-w-2xl"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
            >
                <p className="text-black dark:text-white font-bold font-mono text-lg leading-relaxed">
                    What they said about their experience working with me!
                </p>
            </motion.div>

            {/* Testimonials Grid — 3 columns on desktop, 2 on tablet, 1 on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                {testimonials.map((t, index) => (
                    <CardTestimonial
                        key={index}
                        index={index}
                        name={t.name}
                        quote={t.quote}
                    />
                ))}
            </div>
        </motion.section>
    );
}
