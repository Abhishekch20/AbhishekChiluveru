import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { FEATURED_PROJECTS } from "../constants"

const ease = [0.22, 1, 0.36, 1]

const BrowserFrame = ({ project }) => (
    <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-xl border border-white/10 bg-[#1b1b1b] shadow-2xl"
        aria-label={`Open ${project.title} live site`}
    >
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
            <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="mono ml-3 truncate rounded-md bg-white/5 px-3 py-1 text-[11px] text-white/60">
                🔒 {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </span>
        </div>
        <div className="aspect-[16/10] overflow-hidden bg-[#111]">
            <img
                src={project.image}
                alt={`${project.title} homepage`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]"
            />
        </div>
    </a>
)

const Details = ({ project, index }) => (
    <div>
        <p className="mono text-[13px] text-volt">
            {String(index + 1).padStart(2, "0")} — {project.kind}
        </p>
        <h3 className="mt-3 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-paper">
            {project.title}
        </h3>
        <p className="mt-4 text-lg text-paper/80">{project.summary}</p>
        <ul className="mt-6 divide-y divide-white/10 border-y border-white/10 text-[15px] text-paper/65">
            {project.points.map((p) => (
                <li key={p} className="py-3">{p}</li>
            ))}
        </ul>
        <div className="mono mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-paper/50">
            {project.technologies.map((t) => (
                <span key={t}>{t}</span>
            ))}
        </div>
        <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mono mt-6 inline-block text-sm text-volt underline-offset-4 hover:underline"
        >
            Visit the live site →
        </a>
    </div>
)

// Panels alternate: frame left / details right, then details left / frame right.
const Panel = ({ project, index }) => {
    const flip = index % 2 === 1
    return (
        <article className="grid w-full items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
            <div className={flip ? "lg:order-2" : ""}>
                <BrowserFrame project={project} />
            </div>
            <div className={flip ? "lg:order-1" : ""}>
                <Details project={project} index={index} />
            </div>
        </article>
    )
}

const useIsDesktop = () => {
    const [desktop, setDesktop] = useState(false)
    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)")
        const update = () => setDesktop(mq.matches)
        update()
        mq.addEventListener("change", update)
        return () => mq.removeEventListener("change", update)
    }, [])
    return desktop
}

const Heading = () => (
    <h2 className="h-sec text-paper">
        Live sites, <span className="mark mark-blue">real businesses.</span>
    </h2>
)

const Work = () => {
    const desktop = useIsDesktop()
    const trackRef = useRef(null)
    const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] })
    const count = FEATURED_PROJECTS.length
    const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${(count - 1) * 100}vw`])
    const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

    if (!desktop) {
        return (
            <section id="work" className="sec-ink scroll-mt-16 py-24">
                <div className="wrap">
                    <Heading />
                    <div className="mt-14 space-y-20">
                        {FEATURED_PROJECTS.map((p, i) => (
                            <motion.div
                                key={p.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.8, ease }}
                            >
                                <Panel project={p} index={i} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        )
    }

    return (
        <section id="work" className="sec-ink scroll-mt-16">
            <div ref={trackRef} style={{ height: `${count * 100}vh` }} className="relative">
                <div className="sticky top-0 flex h-screen flex-col overflow-hidden pt-24">
                    <div className="wrap">
                        <Heading />
                        <div className="mt-6 h-[2px] w-40 bg-white/10">
                            <motion.div className="h-full bg-volt" style={{ width: bar }} />
                        </div>
                    </div>
                    <motion.div style={{ x }} className="flex flex-1 items-center">
                        {FEATURED_PROJECTS.map((p, i) => (
                            <div key={p.title} className="w-screen shrink-0">
                                <div className="wrap">
                                    <Panel project={p} index={i} />
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Work
