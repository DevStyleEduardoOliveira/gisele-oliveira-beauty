"use client";

import { useState } from "react";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Experiências", href: "#servicos" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Contato", href: "#contato" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`premium-header ${open ? "is-open" : ""}`}>
      <a
        href="#inicio"
        className="header-brand"
        onClick={() => setOpen(false)}
        aria-label="Gisele Oliveira — início"
      >
        <span className="header-brand__name">Gisele Oliveira</span>
        <span className="header-brand__caption">BEAUTY ARTIST</span>
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>

      <nav className="header-navigation" aria-label="Navegação principal">
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}

        <a
          className="header-booking"
          href="https://wa.me/5551982247250"
          target="_blank"
          rel="noreferrer"
          onClick={() => setOpen(false)}
        >
          Agendar horário <span>↗</span>
        </a>
      </nav>
    </header>
  );
}