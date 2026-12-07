import { useEffect, useState } from "react"
import { FiMenu, FiX } from "react-icons/fi"

const navLinks = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
]

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight
            setProgress(max > 0 ? window.scrollY / max : 0)
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-md">
            <div className="wrap flex h-16 items-center justify-between">
                <a href="#home" className="flex items-center gap-2.5 font-semibold tracking-tight" onClick={() => setOpen(false)}>
                    <span className="grid h-7 w-7 place-items-center rounded-[6px] border-2 border-ink bg-volt text-[13px] font-bold leading-none">
                        A
                    </span>
                    <span className="text-[17px]">abhishek</span>
                </a>

                <nav className="hidden items-center gap-7 text-[15px] md:flex">
                    {navLinks.map((l) => (
                        <a key={l.label} href={l.href} className="text-ink/80 transition hover:text-ink">
                            {l.label}
                        </a>
                    ))}
                    <a href="#contact" className="btn btn-blue !py-2.5">Hire me</a>
                </nav>

                <button
                    type="button"
                    className="grid h-10 w-10 place-items-center rounded-lg border border-line text-xl md:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                >
                    {open ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {open && (
                <nav className="wrap flex flex-col gap-1 pb-5 md:hidden">
                    {navLinks.map((l) => (
                        <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 text-lg hover:bg-soft">
                            {l.label}
                        </a>
                    ))}
                    <a href="#contact" onClick={() => setOpen(false)} className="btn btn-blue mt-2 w-fit">Hire me</a>
                </nav>
            )}

            <div className="absolute bottom-[-1px] left-0 h-[2px] bg-cobalt" style={{ width: `${progress * 100}%` }} />
        </header>
    )
}

export default Navbar
