import { motion } from "framer-motion"
import { CLIENT_REACH, SERVICES } from "../constants"

const ease = [0.22, 1, 0.36, 1]

const Services = () => (
    <section id="services" className="sec-cobalt scroll-mt-16 py-24 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.15fr]">
            <motion.header
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease }}
                className="lg:sticky lg:top-28 lg:self-start"
            >
                <h2 className="h-sec">
                    One developer,
                    <br />
                    idea to
                    <br />
                    <span className="mark mark-lime">first order.</span>
                </h2>
                <p className="mt-6 max-w-sm text-[17px] text-white/80">
                    No hand-offs between agencies. The person who builds your store is the person who automates it.
                </p>
                <div className="mt-8">
                    <p className="mono text-xs text-white/60">Remote-first · working with</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {CLIENT_REACH.map((l) => (
                            <span key={l} className="mono rounded-full border border-white/25 px-3 py-1 text-xs text-white">
                                {l}
                            </span>
                        ))}
                    </div>
                </div>
            </motion.header>

            <ol className="border-t border-white/20">
                {SERVICES.map((s, i) => (
                    <motion.li
                        key={s.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease }}
                        className="grid grid-cols-[44px_1fr] gap-4 border-b border-white/20 py-9"
                    >
                        <span className="mono pt-3 text-xs text-white/60">{String(i + 1).padStart(2, "0")}</span>
                        <div>
                            <h3 className="text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold leading-tight tracking-[-0.03em]">{s.title}</h3>
                            <p className="mt-3 max-w-md text-[15px] text-white/80">{s.text}</p>
                        </div>
                    </motion.li>
                ))}
            </ol>
        </div>
    </section>
)

export default Services
