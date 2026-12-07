import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ABOUT_LEAD, ABOUT_TEXT } from "../constants"

// Each word fades from faint to full ink as the paragraph scrolls through the viewport.
const Word = ({ children, progress, range }) => {
    const opacity = useTransform(progress, range, [0.15, 1])
    return (
        <motion.span style={{ opacity }} className="inline-block">
            {children}&nbsp;
        </motion.span>
    )
}

const About = () => {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] })
    const words = ABOUT_LEAD.split(" ")

    return (
        <section id="about" className="wrap scroll-mt-20 py-24 md:py-36">
            <div className="mx-auto max-w-4xl">
                <p className="mono text-sm text-cobalt">About.</p>
                <p ref={ref} className="mt-6 text-[clamp(1.9rem,4.2vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
                    {words.map((w, i) => (
                        <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                            {w}
                        </Word>
                    ))}
                </p>
                <div className="mt-12 grid gap-6 text-[17px] leading-relaxed text-muted md:grid-cols-2">
                    {ABOUT_TEXT.split("\n\n").map((p) => (
                        <p key={p.slice(0, 20)}>{p}</p>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default About
