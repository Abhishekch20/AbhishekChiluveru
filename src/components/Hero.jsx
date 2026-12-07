import { motion } from "framer-motion"
import { FiArrowRight, FiDownload } from "react-icons/fi"
import { HERO_CONTENT } from "../constants"
import portrait from "../assets/abhi-linkedin.webp"
import resumeFile from "../assets/Abhishek_Chiluveru.Resume.pdf"

const ease = [0.22, 1, 0.36, 1]

const rise = (delay) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
})

const tags = [
    { label: "Shopify", className: "left-[3%] top-[30%]", delay: 0 },
    { label: "WordPress", className: "right-[2%] top-[13%]", delay: 0.5 },
    { label: "Custom websites", className: "right-[0%] top-[40%]", style: "float-tag-cobalt", delay: 1 },
    { label: "Mobile apps", className: "left-[0%] top-[50%]", style: "float-tag-ink", delay: 1.5 },
    { label: "Next.js", className: "right-[5%] top-[63%]", delay: 2 },
    { label: "React Native", className: "left-[2%] top-[72%]", delay: 2.5 },
]

const Hero = () => {
    return (
        <section id="home" className="wrap scroll-mt-20 pb-10 pt-24 md:pt-28">
            <motion.div {...rise(0)} className="mb-6 flex justify-center">
                <span className="mono inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 text-xs text-paper">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" />
                    Available for projects
                </span>
            </motion.div>

            <div className="card-volt relative overflow-hidden rounded-[28px]">
                <div className="grid items-end lg:grid-cols-[1.1fr_1fr]">
                    <div className="relative z-10 px-6 pb-10 pt-12 sm:px-10 lg:px-14 lg:pb-16 lg:pt-20">
                        <motion.h1 {...rise(0.1)} className="display text-[clamp(2.5rem,5.4vw,4.6rem)]">
                            <span className="sm:whitespace-nowrap">Stores that <span className="mark mark-ink">sell.</span></span>
                            <br />
                            <span className="sm:whitespace-nowrap">Websites that <span className="mark mark-blue">work.</span></span>
                        </motion.h1>

                        <motion.p {...rise(0.25)} className="mt-7 max-w-[34rem] text-[17px] leading-relaxed text-ink/80 sm:text-lg">
                            {HERO_CONTENT}
                        </motion.p>

                        <motion.div {...rise(0.4)} className="mt-8 flex flex-wrap gap-3">
                            <a href="#contact" className="btn btn-ink">
                                Start a project <FiArrowRight />
                            </a>
                            <a href="#work" className="btn btn-ghost">See the work</a>
                            <a href={resumeFile} download className="btn btn-ghost">
                                <FiDownload /> Resume
                            </a>
                        </motion.div>
                    </div>

                    <div className="relative mx-auto h-[400px] w-full max-w-[540px] overflow-hidden sm:h-[480px] lg:h-[580px]">
                        <motion.span
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, delay: 0.2, ease }}
                            className="pointer-events-none absolute inset-x-0 top-6 select-none text-center text-[clamp(5.5rem,12vw,10.5rem)] font-extrabold leading-none tracking-[-0.06em] text-ink"
                            aria-hidden="true"
                        >
                            abhi
                        </motion.span>

                        <motion.img
                            src={portrait}
                            alt="Abhishek Chiluveru"
                            initial={{ opacity: 0, y: 40, x: "-50%" }}
                            animate={{ opacity: 1, y: 0, x: "-50%" }}
                            transition={{ duration: 1, delay: 0.35, ease }}
                            className="absolute bottom-0 left-1/2 h-[76%] w-auto max-w-[105%] object-contain object-bottom"
                        />

                        {tags.map((t) => (
                            <motion.span
                                key={t.label}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: 0.8 + t.delay * 0.25, ease }}
                                className={`absolute z-10 ${t.className}`}
                            >
                                <span className={`bob float-tag ${t.style || ""}`} style={{ animationDelay: `${t.delay}s` }}>
                                    {t.label}
                                </span>
                            </motion.span>
                        ))}

                        <div className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 name-badge rounded-xl whitespace-nowrap px-5 py-2.5 text-center shadow-lg">
                            <p className="text-[15px] font-semibold leading-tight">Abhishek Chiluveru</p>
                            <p className="mono name-badge-sub text-[11px]">freelance developer · remote worldwide</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
