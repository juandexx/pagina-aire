'use client';

import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '@/lib/business-config';

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#calculadora', label: 'Calculadora' },
  { href: '#fallas', label: 'Fallas' },
  { href: '#contacto', label: 'Contacto' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 border-b border-[#1e293b] bg-[#0b1120]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zona 1: Wordmark único */}
        <a
          href="#inicio"
          className="whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-[#f8fafc] transition-colors hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]"
        >
          {BUSINESS_CONFIG.name}
        </a>

        {/* Zona 2: Enlaces de navegación de una línea */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#cbd5e1] transition-colors duration-150 hover:text-[#f8fafc] hover:underline hover:decoration-[#38bdf8] hover:underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Acción principal (WhatsApp) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#16a34a] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#15803d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1e293b] text-[#cbd5e1] transition-colors hover:border-[#334155] hover:text-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Menú móvil"
          className="border-t border-[#1e293b] bg-[#0f172a] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#e2e8f0] transition-colors hover:bg-[#131c31] hover:text-[#38bdf8]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
