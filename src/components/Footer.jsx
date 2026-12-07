import { SOCIALS } from "../constants"

const links = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
]

const Footer = () => {
    return (
        <footer className="overflow-hidden">
            <div className="wrap flex flex-col gap-5 border-t border-line py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
                <p>© {new Date().getFullYear()} Abhishek Chiluveru</p>
                <nav className="flex flex-wrap gap-x-5 gap-y-2">
                    {links.map((l) => (
                        <a key={l.label} href={l.href} className="hover:text-ink">{l.label}</a>
                    ))}
                    {SOCIALS.map((s) => (
                        <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-ink">{s.label}</a>
                    ))}
                </nav>
                <p className="mono text-xs">Available worldwide · remote</p>
            </div>
            <p
                aria-hidden="true"
                className="select-none whitespace-nowrap text-center text-[22vw] font-bold leading-[0.78] tracking-[-0.07em] text-ink"
            >
                abhishek
            </p>
        </footer>
    )
}

export default Footer
