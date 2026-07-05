export default function Footer() {

    return (
        <footer className="2xl:px-72 xl:px-48 px-5
                           bg-black dark:bg-slate-900
                           border-t-4 border-black dark:border-white">
            <div className="container py-10">
                <div className="border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]
                                bg-[#A855F7] px-6 py-4 mb-6 inline-block
                                -rotate-1">
                    <p className="text-white font-black font-mono text-4xl">Koozee</p>
                </div>

                <p className="text-white font-black font-mono text-2xl py-4">Follow Me</p>

                <div className="flex gap-4 pb-6">
                    <a
                        href="https://www.facebook.com/niko.achmad.3/?locale=id_ID"
                        className="border-2 border-white bg-[#FFDE4D] text-black
                                   w-12 h-12 flex items-center justify-center
                                   shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]
                                   transition-all duration-150
                                   hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]
                                   active:translate-y-0 active:shadow-none"
                        target="_blank"
                    >
                        <ion-icon size="large" name="logo-facebook"></ion-icon>
                    </a>
                    <a
                        href="https://www.instagram.com/nikoachmad_koo/"
                        className="border-2 border-white bg-[#FF6B6B] text-black
                                   w-12 h-12 flex items-center justify-center
                                   shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]
                                   transition-all duration-150
                                   hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]
                                   active:translate-y-0 active:shadow-none"
                        target="_blank"
                    >
                        <ion-icon size="large" name="logo-instagram"></ion-icon>
                    </a>
                    <a
                        href="https://github.com/Koozee"
                        className="border-2 border-white bg-white text-black
                                   w-12 h-12 flex items-center justify-center
                                   shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]
                                   transition-all duration-150
                                   hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]
                                   active:translate-y-0 active:shadow-none"
                        target="_blank"
                    >
                        <ion-icon size="large" name="logo-github"></ion-icon>
                    </a>
                    <a
                        href="https://www.youtube.com/@achmadxniko"
                        className="border-2 border-white bg-[#22C55E] text-black
                                   w-12 h-12 flex items-center justify-center
                                   shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]
                                   transition-all duration-150
                                   hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]
                                   active:translate-y-0 active:shadow-none"
                        target="_blank"
                    >
                        <ion-icon size="large" name="logo-youtube"></ion-icon>
                    </a>
                </div>

                {/* Divider — thick solid line */}
                <div className="border-t-4 border-white"></div>

                <p className="text-white font-bold font-mono pt-4 text-lg">
                    © Niko Achmad 2026
                </p>
            </div>
        </footer>
    )
}