import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { FiSearch, FiCornerDownLeft } from "react-icons/fi"
import { CONTACT, WEB3FORMS_KEY } from "../constants"

const ease = [0.22, 1, 0.36, 1]
const QUESTION = "how do I hire abhishek?"
const NEEDS = ["Mobile apps", "Shopify stores", "WordPress site", "WooCommerce", "Automation", "Voice agent"]

const SearchCard = () => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, amount: 0.6 })
    const [typed, setTyped] = useState("")
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        if (!inView) return
        let i = 0
        const t = setInterval(() => {
            i += 1
            setTyped(QUESTION.slice(0, i))
            if (i >= QUESTION.length) clearInterval(t)
        }, 45)
        return () => clearInterval(t)
    }, [inView])

    const done = typed.length === QUESTION.length

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
        } catch {
            window.location.href = `mailto:${CONTACT.email}`
        }
    }

    return (
        <div ref={ref}>
            <div className="flex items-center gap-3 rounded-full border border-line bg-white px-5 py-3.5 shadow-sm">
                <FiSearch className="text-muted" />
                <span className="flex-1 text-lg">
                    {typed}
                    {!done && <span className="caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-ink" />}
                </span>
                <FiCornerDownLeft className="text-muted" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={done ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease }}
                className="mt-3 rounded-2xl border border-line bg-white p-6"
            >
                <p className="mono text-xs text-cobalt">✦ Overview</p>
                <p className="mt-3 text-xl leading-snug tracking-tight">
                    Send a short brief about your business and what you need by email at{" "}
                    <span className="bg-volt px-1">{CONTACT.email}</span>.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                    <a href={`mailto:${CONTACT.email}`} className="btn btn-ghost !py-2.5 text-sm">Email</a>
                    <button type="button" onClick={copy} className="btn btn-ghost !py-2.5 text-sm">
                        {copied ? "Copied ✓" : "Copy email"}
                    </button>
                </div>
            </motion.div>
        </div>
    )
}

const Field = ({ label, ...props }) => (
    <label className="block">
        <span className="text-sm text-ink/80">{label}</span>
        <input {...props} className="mt-1.5 w-full rounded-lg border border-line bg-soft/60 px-3.5 py-3 text-[15px] outline-none transition focus:border-ink focus:bg-white" />
    </label>
)

const BriefForm = () => {
    const [form, setForm] = useState({ name: "", email: "", message: "" })
    const [need, setNeed] = useState(NEEDS[0])
    const [status, setStatus] = useState("")
    const [loading, setLoading] = useState(false)

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    // If the form service can't be reached, open the visitor's email app with the brief filled in,
    // so an enquiry is never lost.
    const openMailFallback = () => {
        const subject = encodeURIComponent(`Project enquiry: ${need} from ${form.name}`)
        const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nNeed: ${need}\n\n${form.message}`)
        window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
    }

    const onSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setStatus("")
        try {
            if (!WEB3FORMS_KEY) throw new Error("Web3Forms access key is not set")
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    access_key: WEB3FORMS_KEY,
                    subject: `New portfolio enquiry: ${need} from ${form.name}`,
                    from_name: "Portfolio contact form",
                    replyto: form.email,
                    name: form.name,
                    email: form.email,
                    need,
                    message: form.message,
                    botcheck: "",
                }),
            })
            const data = await res.json().catch(() => ({}))
            if (!res.ok || !data.success) throw new Error(data.message || `Request failed (${res.status})`)
            setStatus("Message sent. I'll get back to you soon.")
            setForm({ name: "", email: "", message: "" })
        } catch (err) {
            console.error("Contact form error:", err)
            setStatus("Couldn't send through the form, so your email app is opening with the message ready to send.")
            openMailFallback()
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <p className="mono text-xs text-cobalt">Quick brief · takes 30 seconds</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Your name" name="name" value={form.name} onChange={onChange} required autoComplete="name" />
                <Field label="Email" type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" />
            </div>

            <p className="mt-6 text-sm text-ink/80">What do you need?</p>
            <div className="mt-2 flex flex-wrap gap-2">
                {NEEDS.map((n) => (
                    <button
                        key={n}
                        type="button"
                        onClick={() => setNeed(n)}
                        aria-pressed={need === n}
                        className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                            need === n ? "name-badge border-transparent" : "border-line hover:border-ink"
                        }`}
                    >
                        {n}
                    </button>
                ))}
            </div>

            <label className="mt-6 block">
                <span className="text-sm text-ink/80">Tell me about the project</span>
                <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    required
                    rows={4}
                    className="mt-1.5 w-full resize-none rounded-lg border border-line bg-soft/60 px-3.5 py-3 text-[15px] outline-none transition focus:border-ink focus:bg-white"
                />
            </label>

            <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" disabled={loading} className="btn btn-blue disabled:opacity-60">
                    {loading ? "Sending…" : "Send brief →"}
                </button>
                {status && <p className="text-sm text-muted">{status}</p>}
            </div>
        </form>
    )
}

const Contact = () => (
    <section id="contact" className="wrap scroll-mt-20 pb-20">
        <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease }}
            className="h-sec"
        >
            Your turn to <span className="mark mark-lime">search.</span>
        </motion.h2>
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1fr_1.15fr]">
            <SearchCard />
            <BriefForm />
        </div>
    </section>
)

export default Contact
