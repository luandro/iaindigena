import { Link } from "@tanstack/react-router";
import { Globe2, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/content/i18n";
import { enabledLocales } from "@/content/locales";
export function Header({ home = false }: { home?: boolean }) {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const nav = [
    ["about", t.nav.about],
    ["chapters", t.nav.chapters],
    ["method", t.nav.method],
    ["readings", t.nav.readings],
  ];
  return (
    <>
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>
      <header className="site-header">
        <Link to="/" className="wordmark" aria-label="Portal sem Porteiras">
          <span className="brand-symbol" aria-hidden="true">
            p<span>sp</span>
          </span>
          <span>
            portal sem
            <br />
            porteiras
          </span>
        </Link>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label={t.nav.chapters}>
          {home &&
            nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          <Link to="/blog" onClick={() => setOpen(false)}>
            {t.nav.blog}
          </Link>
        </nav>
        <label className="language-control">
          <Globe2 size={15} aria-hidden="true" />
          <span className="sr-only">{t.nav.language}</span>
          <select
            aria-label={t.nav.language}
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            {enabledLocales().map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        {home && (
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        )}
      </header>
    </>
  );
}
