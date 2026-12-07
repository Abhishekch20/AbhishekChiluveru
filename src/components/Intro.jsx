import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FiSearch } from "react-icons/fi"

const QUERY = "abhishek chiluveru"

// Search-engine style intro: types the name, shows a results line, then reveals the site.
const Intro = () => {
    const [show, setShow] = useState(() => {
        try {
            return !sessionStorage.getItem("introSeen")
        } catch {
            return true
        }
    })
    const [typed, setTyped] = useState("")

    useEffect(() => {
        if (!show) return
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (reduce) {
            setShow(false)
            return
        }
        document.body.style.overflow = "hidden"
        let i = 0
        const typer = setInterval(() => {
            i += 1
            setTyped(QUERY.slice(0, i))
            if (i >= QUERY.length) clearInterval(typer)
        }, 70)
        const done = setTimeout(() => setShow(false), 70 * QUERY.length + 1100)
        return () => {
            clearInterval(typer)
            clearTimeout(done)
            document.body.style.overflow = ""
        }
    }, [show])

    useEffect(() => {
        if (!show) {
            document.body.style.overflow = ""
            try {
                sessionStorage.setItem("introSeen", "1")
            } catch {
                /* storage unavailable */
            }
        }
    }, [show])

    const finished = typed.length === QUERY.length

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    key="intro"
                    onClick={() => setShow(false)}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#0e0e0e] px-6"
                >
                    <div className="w-full max-w-xl">
                        <div className="flex items-center gap-4 rounded-full border border-white/10 bg-white/[0.02] px-5 py-3.5">
                            <FiSearch className="text-neutral-400" />
                            <span className="mono text-xl font-medium text-white sm:text-2xl">
                                {typed}
                                <span className="caret ml-1 inline-block h-[1.1em] w-[3px] translate-y-[3px] bg-volt" />
                            </span>
                        </div>
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: typed.length / QUERY.length }}
                            className="mt-3 h-[2px] origin-left bg-volt"
                        />
                        <p className={`mono mt-4 text-xs text-neutral-400 transition-opacity duration-300 ${finished ? "opacity-100" : "opacity-0"}`}>
                            About 13 results <span className="text-neutral-600">(0.38 seconds)</span>
                        </p>
                    </div>
                    <p className="mono absolute bottom-6 text-[11px] text-neutral-600">click to skip</p>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default Intro
