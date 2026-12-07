import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FiPlus } from "react-icons/fi"
import { MORE_PROJECTS } from "../constants"

const ease = [0.22, 1, 0.36, 1]

const statusClass = {
    Live: "bg-volt text-ink",
    Built: "bg-soft text-ink",
    Research: "bg-cobalt/10 text-cobalt",
}

const Row = ({ project, open, onToggle }) => (
    <li className="border-b border-line">
        <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            className="grid w-full grid-cols-[1fr_auto] items-center gap-4 py-5 text-left md:grid-cols-[110px_1.1fr_1.4fr_110px_24px]"
        >
            <span className="mono hidden text-xs text-muted md:block">{project.type}</span>
            <span className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-semibold tracking-[-0.03em]">{project.title}</span>
            <span className="hidden text-[15px] text-muted md:block">{project.tagline}</span>
            <span className={`mono hidden w-fit rounded-md px-2 py-1 text-[11px] md:block ${statusClass[project.status] || "bg-soft"}`}>
                {project.status}
            </span>
            <FiPlus className={`text-lg transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
        </button>

        <AnimatePresence initial={false}>
            {open && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                    className="overflow-hidden"
                >
                    <div className="grid gap-6 pb-8 md:grid-cols-[110px_1fr_1fr]">
                        <span className="hidden md:block" />
                        <div className="overflow-hidden rounded-xl border border-line bg-soft">
                            {project.image ? (
                                <img src={project.image} alt={project.title} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                            ) : (
                                <div className="card-volt flex aspect-[16/10] w-full flex-col items-center justify-center gap-2">
                                    <span className="text-[clamp(1.8rem,4vw,2.8rem)] font-semibold tracking-[-0.04em]">{project.title}</span>
                                    <span className="mono rounded-full bg-ink px-3 py-1 text-[11px] text-paper">{project.tagline}</span>
                                </div>
                            )}
                        </div>
                        <div>
                            <p className="mono text-xs text-muted md:hidden">{project.type} · {project.tagline}</p>
                            <p className="mt-2 text-[15px] leading-relaxed text-ink/80 md:mt-0">{project.description}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.technologies.map((t) => (
                                    <span key={t} className="chip">{t}</span>
                                ))}
                            </div>
                            <div className="mt-5 flex flex-wrap gap-4 text-sm">
                                {project.url && (
                                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="mono text-cobalt underline-offset-4 hover:underline">
                                        Live site →
                                    </a>
                                )}
                                {project.playStore && (
                                    <a href={project.playStore} target="_blank" rel="noopener noreferrer" className="mono text-cobalt underline-offset-4 hover:underline">
                                        Google Play →
                                    </a>
                                )}
                                {project.appStore && (
                                    <a href={project.appStore} target="_blank" rel="noopener noreferrer" className="mono text-cobalt underline-offset-4 hover:underline">
                                        App Store →
                                    </a>
                                )}
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="mono text-ink underline-offset-4 hover:underline">
                                        GitHub →
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </li>
)

const MoreProjects = () => {
    const [open, setOpen] = useState(null)
    return (
        <section className="wrap py-24 md:py-32">
            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease }}
                className="h-sec"
            >
                More projects.
            </motion.h2>
            <ul className="mt-12 border-t border-line">
                {MORE_PROJECTS.map((p, i) => (
                    <Row key={p.title} project={p} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
                ))}
            </ul>
        </section>
    )
}

export default MoreProjects
