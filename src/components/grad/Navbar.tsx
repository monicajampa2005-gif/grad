import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoImg from "@/assets/logo.png";

type NavLink = readonly [label: string, href: string];

export function Navbar({ links, login, cta }: { links: readonly NavLink[]; login: NavLink; cta: NavLink }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="navbar">
      <nav aria-label="Main" className="flex items-center justify-between px-4 py-3 sm:px-6">
        <a href="#home" className="flex items-center" aria-label="Super AI Academy – home">
          <img src={logoImg} alt="Super AI Academy" width={595} height={162} className="h-9 w-auto" />
        </a>
        <ul className="hidden items-center gap-4 whitespace-nowrap text-sm lg:flex min-[72rem]:gap-7 min-[72rem]:text-[0.95rem]">
          {links.map(([l, h]) => <li key={h}><a href={h} className="navbar-link">{l}</a></li>)}
        </ul>
        <div className="hidden items-center gap-3 whitespace-nowrap lg:flex">
          <a href={login[1]} target="_blank" rel="noopener noreferrer" className="navbar-cta navbar-login">{login[0]}</a>
          <a href={cta[1]} className="navbar-cta">{cta[0]}</a>
        </div>
        <button className="p-1 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <ul className="flex flex-col gap-1 border-t border-border px-4 pb-5 pt-3 sm:px-6 lg:hidden">
          {links.map(([l, h]) => <li key={h}><a onClick={close} href={h} className="block py-2 text-foreground/90">{l}</a></li>)}
          <li><a onClick={close} href={login[1]} target="_blank" rel="noopener noreferrer" className="navbar-cta navbar-login mt-2 block text-center">{login[0]}</a></li>
          <li><a onClick={close} href={cta[1]} className="navbar-cta mt-2 block text-center">{cta[0]}</a></li>
        </ul>
      )}
    </header>
  );
}
