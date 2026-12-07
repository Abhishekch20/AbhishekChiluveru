import { motion } from "framer-motion"
import { RiReactjsLine, RiTailwindCssFill } from "react-icons/ri"
import { FaNodeJs, FaCss3Alt, FaJsSquare, FaBootstrap, FaPython, FaGitAlt, FaGithub } from "react-icons/fa"
import { FaHtml5 } from "react-icons/fa6"
import { SiMysql, SiMongodb, SiExpress, SiTensorflow, SiGooglecolab, SiJupyter, SiScikitlearn, SiShopify, SiWoocommerce } from "react-icons/si"
import { IoLogoFigma, IoLogoWordpress } from "react-icons/io5"
import { VscVscode } from "react-icons/vsc"
import { HIGHLIGHTS } from "../constants"

const ease = [0.22, 1, 0.36, 1]

const stack = [
    { label: "Shopify", icon: SiShopify, color: "#5e8e3e" },
    { label: "WordPress", icon: IoLogoWordpress, color: "#21759b" },
    { label: "WooCommerce", icon: SiWoocommerce, color: "#7f54b3" },
    { label: "React.js", icon: RiReactjsLine, color: "#149eca" },
    { label: "JavaScript", icon: FaJsSquare, color: "#e8c200" },
    { label: "HTML", icon: FaHtml5, color: "#e34f26" },
    { label: "CSS", icon: FaCss3Alt, color: "#1572b6" },
    { label: "Tailwind CSS", icon: RiTailwindCssFill, color: "#06b6d4" },
    { label: "Bootstrap", icon: FaBootstrap, color: "#7952b3" },
    { label: "Node.js", icon: FaNodeJs, color: "#5fa04e" },
    { label: "Express.js", icon: SiExpress, color: "#0d0d0d" },
    { label: "MongoDB", icon: SiMongodb, color: "#47a248" },
    { label: "MySQL", icon: SiMysql, color: "#4479a1" },
    { label: "Python", icon: FaPython, color: "#3776ab" },
    { label: "TensorFlow", icon: SiTensorflow, color: "#ff6f00" },
    { label: "Scikit-Learn", icon: SiScikitlearn, color: "#f7931e" },
    { label: "Jupyter", icon: SiJupyter, color: "#f37626" },
    { label: "Google Colab", icon: SiGooglecolab, color: "#f9ab00" },
    { label: "Figma", icon: IoLogoFigma, color: "#a259ff" },
    { label: "Git", icon: FaGitAlt, color: "#f05032" },
    { label: "GitHub", icon: FaGithub, color: "#0d0d0d" },
    { label: "VS Code", icon: VscVscode, color: "#007acc" },
]

const Technologies = () => (
    <section id="stack" className="wrap scroll-mt-20 pb-24 md:pb-32">
        <motion.header
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease }}
        >
            <h2 className="h-sec">
                Hiring a developer?
                <br />
                <span className="text-muted">Here&apos;s the short version.</span>
            </h2>
            <p className="mono mt-5 text-sm text-muted">Freelance projects · full-stack, Shopify and WordPress roles</p>
        </motion.header>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map((h, i) => (
                <motion.article
                    key={h.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: i * 0.06, ease }}
                    className="rounded-2xl border border-line bg-white p-7 transition-transform duration-500 ease-out hover:-translate-y-1"
                >
                    <p className="mono text-xs text-cobalt">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-5 text-2xl font-semibold tracking-tight">{h.title}</h3>
                    <p className="mt-2 text-[15px] text-muted">{h.text}</p>
                </motion.article>
            ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
            {stack.map(({ label, icon: Icon, color }) => (
                <span key={label} className="chip">
                    <Icon style={{ color }} size={14} />
                    {label}
                </span>
            ))}
        </div>
    </section>
)

export default Technologies
