import { motion } from "framer-motion"

const ease = [0.22, 1, 0.36, 1]

const BuildArt = () => (
    <div className="flex h-full flex-col justify-center gap-3 p-6">
        <div className="flex gap-1.5">
            <i className="h-2 w-2 rounded-full" style={{ background: "rgba(13,13,13,0.2)" }} />
            <i className="h-2 w-2 rounded-full" style={{ background: "rgba(13,13,13,0.2)" }} />
            <i className="h-2 w-2 rounded-full" style={{ background: "rgba(13,13,13,0.2)" }} />
        </div>
        <div className="h-3 w-4/5 rounded" style={{ background: "var(--ink)" }} />
        <div className="h-16 rounded-md" style={{ background: "#fff", border: "1px solid var(--line)" }} />
        <div className="flex gap-2">
            <div className="h-5 w-24 rounded" style={{ background: "var(--blue)" }} />
            <div className="h-5 w-16 rounded" style={{ background: "#fff" }} />
        </div>
    </div>
)

const SellArt = () => (
    <div className="flex h-full items-center justify-center p-6">
        <div className="w-full max-w-[240px] rounded-xl border border-line bg-white p-4 shadow-sm">
            <p className="mono text-[10px] text-muted">yourstore.com/checkout</p>
            <div className="mt-3 flex items-center justify-between text-sm">
                <span>2 × Product</span>
                <span className="font-semibold">₹1,998</span>
            </div>
            <div className="name-badge mt-3 rounded-md py-2 text-center text-xs font-medium">Pay now</div>
            <p className="mono mt-3 text-[10px]" style={{ color: "var(--blue)" }}>✓ Order #1042 confirmed</p>
        </div>
    </div>
)

const AutomateArt = () => (
    <div className="flex h-full flex-col justify-center gap-2.5 p-6">
        <div className="name-badge self-end rounded-2xl rounded-br-sm px-3.5 py-2 text-xs">Is my order shipped?</div>
        <div className="max-w-[85%] self-start rounded-2xl rounded-bl-sm border border-line bg-white px-3.5 py-2 text-xs text-ink/75">
            <span className="card-volt px-1">Yes!</span> It left the warehouse today. Track it here →
        </div>
        <p className="mono self-start text-[10px] text-muted">auto-reply · WhatsApp bot</p>
    </div>
)

const steps = [
    { title: "Build", text: "A fast, responsive site or store that says clearly what you sell.", Art: BuildArt },
    { title: "Sell", text: "Products, payments and checkout set up so orders actually come in.", Art: SellArt },
    { title: "Automate", text: "WhatsApp flows, chatbots and calling bots that answer while you work.", Art: AutomateArt },
]

const Process = () => (
    <section className="wrap py-24 md:py-32">
        <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease }}
            className="h-sec max-w-4xl"
        >
            A website is the start.
            <br />
            <span style={{ color: "var(--blue)" }}>Running the business</span> is the point.
        </motion.h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map(({ title, text, Art }, i) => (
                <motion.article
                    key={title}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease }}
                >
                    <div className="h-56 overflow-hidden rounded-2xl" style={{ background: "var(--soft)" }}>
                        <Art />
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold tracking-tight">{title}</h3>
                    <p className="mt-2 text-[15px] text-muted">{text}</p>
                </motion.article>
            ))}
        </div>
    </section>
)

export default Process
