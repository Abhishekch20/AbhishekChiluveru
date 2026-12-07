import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FiPlus } from "react-icons/fi"
import { FAQS } from "../constants"

const ease = [0.22, 1, 0.36, 1]

const Faq = () => {
    const [open, setOpen] = useState(0)
    return (
        <section className="wrap grid gap-10 pb-24 md:pb-32 lg:grid-cols-[1fr_1.6fr]">
            <h2 className="h-sec">Questions.</h2>
            <ul className="border-t border-line">
                {FAQS.map((f, i) => (
                    <li key={f.q} className="border-b border-line">
                        <button
                            type="button"
                            onClick={() => setOpen(open === i ? null : i)}
                            aria-expanded={open === i}
                            className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium tracking-tight sm:text-xl"
                        >
                            {f.q}
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-soft">
                                <FiPlus className={`transition-transform duration-300 ${open === i ? "rotate-45" : ""}`} />
                            </span>
                        </button>
                        <AnimatePresence initial={false}>
                            {open === i && (
                                <motion.p
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.4, ease }}
                                    className="overflow-hidden pr-10 text-[15px] leading-relaxed text-muted"
                                >
                                    <span className="block pb-6">{f.a}</span>
                                </motion.p>
                            )}
                        </AnimatePresence>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Faq
