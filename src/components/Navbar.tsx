import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, STUDIO } from "@/data/studio";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-button")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500", solid ? "border-border bg-background/95" : "border-transparent")}>
      <nav aria-label="Main" className="container flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="inline-block py-2 font-display text-2xl">
          {STUDIO}
        </a>
        <ul className="hidden items-center gap-2 md:flex">
          {navLinks.slice(0, 3).map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-block px-3 py-3 text-sm font-semibold text-foreground/75 transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#book" className="btn-primary ml-3 min-h-11 px-6 text-sm">Book a class</a>
          </li>
        </ul>
        <button
          id="menu-button"
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background md:hidden">
          <ul className="container flex flex-col py-4">
            {navLinks.slice(0, 3).map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 font-display text-2xl">
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <a href="#book" onClick={() => setOpen(false)} className="btn-primary w-full">Book a class</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
