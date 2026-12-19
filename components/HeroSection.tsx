'use client';

import { motion } from 'motion/react';
import { ArrowDown, Calculator, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '@/lib/business-config';
import { ImageWithFallback } from './ImageWithFallback';

const HERO_HIGHLIGHTS = [
  {
    value: 'Hogar y comercio',
    detail: 'Split, inverter y piso-techo',
  },
  {
    value: 'Automotor',
    detail: 'Autos, camionetas y utilitarios',
  },
  {
    value: 'Instalación matriculada',
    detail: 'Bomba de vacío y prueba de fugas',
  },
  {
    value: BUSINESS_CONFIG.coverage,
    detail: 'Turnos coordinados por WhatsApp',
  },
];

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="inicio"
      className="border-b border-[#1e293b] bg-[#0b1120] pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* WhatsApp primero que todo */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="flex flex-col justify-center lg:col-span-6">
            {/* Botón de WhatsApp como primera acción visible antes que cualquier otro bloque */}
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#16a34a] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#15803d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Escribir por WhatsApp</span>
              </a>

              <a
                href="#calculadora"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#334155] px-5 py-3 text-sm font-medium text-[#e2e8f0] transition-colors duration-150 hover:border-[#38bdf8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120]"
              >
                <Calculator className="h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
                <span>Calcular frigorías</span>
              </a>
            </div>

            <p className="mb-3 text-sm font-medium text-[#94a3b8]">
              {BUSINESS_CONFIG.licenseLabel}
              <span className="mx-2 text-[#475569]" aria-hidden="true">
                ·
              </span>
              {BUSINESS_CONFIG.coverage}
            </p>

            <h1 className="max-w-xl font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#f8fafc] [text-wrap:balance]">
              Aire acondicionado en Río Cuarto y alrededores
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#cbd5e1] sm:text-[17px]">
              Instalación, limpieza profunda y reparación de equipos domésticos,
              comerciales y de aire acondicionado del automotor. Trabajo prolijo,
              diagnóstico real y atención directa con {BUSINESS_CONFIG.name}.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#94a3b8]">
              <a
                href="#servicios"
                className="inline-flex items-center gap-1.5 font-medium text-[#38bdf8] transition-colors hover:text-[#7dd3fc]"
              >
                <span>Ver servicios y qué incluyen</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-[#334155]">
                ·
              </span>
              <span className="tabular-nums">{BUSINESS_CONFIG.hoursSummary}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#1e293b] bg-[#0f172a] lg:h-full lg:min-h-[380px] lg:aspect-auto">
              <ImageWithFallback
                src={BUSINESS_CONFIG.images.hero}
                alt="Equipo de aire acondicionado split instalado en ambiente moderno oscuro en Río Cuarto"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                fallbackLabel="Ymir Refrigeraciones · Climatización"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1120]/80 via-[#0b1120]/15 to-transparent"
              />
              <div className="absolute right-0 bottom-0 left-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-[#cbd5e1]">
                  Climatización residencial y automotor
                  <span className="mx-2 text-[#64748b]" aria-hidden="true">
                    ·
                  </span>
                  {BUSINESS_CONFIG.name}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tira resumen de 4 columnas debajo del split principal */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#1e293b] pt-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.value} className="space-y-1">
              <p className="font-display text-base font-semibold tracking-tight text-[#f8fafc]">
                {item.value}
              </p>
              <p className="text-sm leading-snug text-[#94a3b8]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
