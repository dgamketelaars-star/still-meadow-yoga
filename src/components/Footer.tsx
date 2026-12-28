import { navLinks, STUDIO } from "@/data/studio";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <p className="font-display text-2xl">Breathe · Move · Be</p>
      <nav aria-label="Footer">
        <ul className="-ml-2 flex flex-wrap gap-x-2">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-block px-2 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground">{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <div className="container mt-8 flex flex-col gap-2 text-sm text-muted-foreground md:flex-row md:justify-between">
      <p>© {new Date().getFullYear()} {STUDIO}</p>
      <p>Portfolio project · the studio, teacher and reviews are fictional</p>
    </div>
  </footer>
);

export default Footer;
