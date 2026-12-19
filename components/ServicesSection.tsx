'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  SERVICES,
  ServiceCategory,
  ServiceItem,
  buildWhatsAppUrl,
} from '@/lib/business-config';
import { ImageWithFallback } from './ImageWithFallback';

type FilterOption = 'todos' | ServiceCategory;

interface ServicesSectionProps {
  onSelectServiceForQuote: (service: ServiceItem) => void;
}

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'domestico', label: 'Doméstico y comercial' },
  { id: 'automotor', label: 'Automotor' },
];

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('todos');

  const filteredServices =
    filter === 'todos'
      ? SERVICES
      : SERVICES.filter((service) => service.category === filter);

  return (
    <section
      id="servicios"
      className="border-b border-[#1e293b] bg-[#0f172a] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 text-sm font-medium text-[#38bdf8]">Servicios técnicos</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#f8fafc] [text-wrap:balance]">
              Instalación y reparación para tu hogar y tu vehículo
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#cbd5e1]">
              Cada trabajo se realiza con instrumental adecuado, diagnóstico honesto y
              coordinación directa en Río Cuarto y alrededores.
            </p>
          </div>

          {/* Controles de filtro interactivos */}
          <div
            role="tablist"
            aria-label="Filtrar servicios por categoría"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#1e293b] bg-[#0b1120] p-1"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.id)}
                  className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                    isActive
                      ? 'bg-[#1e293b] text-[#f8fafc]'
                      : 'text-[#94a3b8] hover:text-[#f8fafc]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grilla editorial asimétrica */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12">
          {filteredServices.map((service, index) => {
            const isPrimaryWide =
              filter === 'todos' && index === 0 && Boolean(service.featuredImage);
            const whatsappUrl = buildWhatsAppUrl(service.whatsappMessage);

            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col overflow-hidden rounded-xl border border-[#1e293b] bg-[#131c31] ${
                  isPrimaryWide ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                {service.featuredImage && (
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden bg-[#0b1120] ${
                      isPrimaryWide ? 'md:col-span-6 md:aspect-auto md:min-h-[320px]' : ''
                    }`}
                  >
                    <ImageWithFallback
                      src={service.featuredImage}
                      alt={service.imageAlt || service.title}
                      sizes={
                        isPrimaryWide
                          ? '(max-width: 768px) 100vw, 50vw'
                          : '(max-width: 768px) 100vw, 50vw'
                      }
                      className="object-cover"
                      fallbackLabel={service.title}
                    />
                  </div>
                )}

                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                    isPrimaryWide ? 'md:col-span-6 md:p-8' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#94a3b8]">
                      <span className="font-mono text-[#38bdf8] tabular-nums">
                        {service.code}
                      </span>
                      <span className="mx-2 text-[#475569]" aria-hidden="true">
                        ·
                      </span>
                      <span>{service.shortTag}</span>
                      <span className="mx-2 text-[#475569]" aria-hidden="true">
                        ·
                      </span>
                      <span>{service.specs}</span>
                    </p>

                    <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#f8fafc] sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-relaxed text-[#cbd5e1]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#1e293b] pt-4 text-sm text-[#cbd5e1]">
                      {service.includes.map((point) => (
                        <li key={point} className="leading-snug">
                          <span className="mr-2 text-[#38bdf8]" aria-hidden="true">
                            —
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#16a34a] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#15803d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Consultar por WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(service)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-[#cbd5e1] transition-colors duration-150 hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                    >
                      <span>Armar pedido</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
