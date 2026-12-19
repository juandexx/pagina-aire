'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/business-config';

const SEO_STEPS = [
  {
    title: '1. Completá opcionalmente tu matrícula y correo',
    detail:
      'Tu número de WhatsApp (+54 358 401-0735) y tu dirección (Estado de Israel 1070) ya están cargados. Si querés sumar tu número de matrícula o correo, editalos en lib/business-config.ts desde VS Code.',
  },
  {
    title: '2. Creá tu Perfil de Negocio en Google (Google Maps)',
    detail:
      'Es el paso más importante para salir primero en "aire acondicionado Río Cuarto". Cargá el nombre exacto "Ymir Refrigeraciones", categoría principal de climatización, cobertura en Río Cuarto y alrededores, y subí fotos reales de tus trabajos.',
  },
  {
    title: '3. Pedí reseñas de clientes locales',
    detail:
      'Al terminar cada instalación o carga de gas, pasale a tu cliente el link de reseña de Google Maps. Las opiniones reales con palabras como "aire acondicionado" o "Río Cuarto" te suben rápido al top 3.',
  },
  {
    title: '4. Dominio .com.ar y Google Search Console',
    detail:
      'Cuando publiques esta web en internet, conectá tu dominio (por ejemplo ymirrefrigeraciones.com.ar) y enviá tu /sitemap.xml en Google Search Console para acelerar la indexación.',
  },
];

export function Footer() {
  const [seoOpen, setSeoOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#0b1120] py-10 text-sm text-[#94a3b8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-[#f8fafc]">
              {BUSINESS_CONFIG.name}
            </p>
            <p>
              {BUSINESS_CONFIG.licenseLabel}
              <span className="mx-2 text-[#475569]" aria-hidden="true">
                ·
              </span>
              {BUSINESS_CONFIG.streetAddress}
              <span className="mx-2 text-[#475569]" aria-hidden="true">
                ·
              </span>
              {BUSINESS_CONFIG.coverage}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#servicios" className="hover:text-[#f8fafc]">
              Servicios
            </a>
            <a href="#calculadora" className="hover:text-[#f8fafc]">
              Calculadora
            </a>
            <a href="#fallas" className="hover:text-[#f8fafc]">
              Fallas
            </a>
            <a href="#contacto" className="hover:text-[#f8fafc]">
              Contacto
            </a>
            <button
              type="button"
              onClick={() => setSeoOpen(true)}
              className="text-[#38bdf8] hover:underline"
            >
              Guía SEO titular
            </button>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-6xl border-t border-[#1e293b] px-4 pt-5 text-xs text-[#64748b] sm:px-6 lg:px-8">
          © {new Date().getFullYear()} {BUSINESS_CONFIG.name}. Todos los derechos
          reservados.
        </div>
      </footer>

      {seoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="seo-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl rounded-xl border border-[#1e293b] bg-[#0f172a] p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="seo-guide-title"
                  className="font-display text-xl font-bold text-[#f8fafc]"
                >
                  Pasos para posicionar primero en Río Cuarto
                </h2>
                <p className="mt-1 text-sm text-[#94a3b8]">
                  La web ya incluye metadatos, Schema.org, sitemap.xml y robots.txt.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSeoOpen(false)}
                aria-label="Cerrar guía SEO"
                className="rounded-lg border border-[#1e293b] p-2 text-[#94a3b8] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {SEO_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="border-t border-[#1e293b] pt-4 first:border-t-0 first:pt-0"
                >
                  <h3 className="text-sm font-semibold text-[#f8fafc]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#cbd5e1]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSeoOpen(false)}
                className="min-h-[40px] rounded-lg bg-[#0284c7] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0369a1]"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
