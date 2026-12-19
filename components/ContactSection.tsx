'use client';

import { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  ServiceItem,
  buildWhatsAppUrl,
} from '@/lib/business-config';

interface ContactSectionProps {
  selectedService: ServiceItem | null;
  onClearSelectedService: () => void;
}

export function ContactSection({
  selectedService,
  onClearSelectedService,
}: ContactSectionProps) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [tipoServicio, setTipoServicio] = useState<'domestico' | 'automotor'>(
    selectedService?.category ?? 'domestico'
  );
  const [equipo, setEquipo] = useState('');
  const [detalle, setDetalle] = useState(
    selectedService ? `Consulta por: ${selectedService.title}. ` : ''
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copiedType, setCopiedType] = useState<'message' | 'phone' | null>(null);

  const composeMessage = () => {
    const lineService =
      tipoServicio === 'automotor'
        ? 'Aire acondicionado automotor'
        : 'Aire acondicionado doméstico / comercial';
    return [
      `Hola ${BUSINESS_CONFIG.name}, quiero pedir presupuesto:`,
      `• Nombre: ${nombre.trim()}`,
      `• Teléfono: ${telefono.trim()}`,
      `• Servicio: ${lineService}`,
      equipo.trim() ? `• Equipo / vehículo: ${equipo.trim()}` : null,
      `• Detalle: ${detalle.trim()}`,
      `• Zona: ${BUSINESS_CONFIG.coverage}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleValidateAndPrepare = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = telefono.replace(/\D/g, '');

    if (nombre.trim().length < 2) {
      setErrorMsg('Ingresá tu nombre para que podamos responderte.');
      return;
    }
    if (cleanPhone.length < 7) {
      setErrorMsg('Ingresá un número de teléfono válido (con característica).');
      return;
    }
    if (detalle.trim().length < 6) {
      setErrorMsg('Contanos brevemente qué problema tiene o qué instalación necesitás.');
      return;
    }

    setErrorMsg(null);
    setPreparedMessage(composeMessage());
  };

  const copyToClipboard = async (text: string, type: 'message' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 2000);
    } catch {
      setErrorMsg('No se pudo copiar automáticamente. Podés usar el botón de WhatsApp.');
    }
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    preparedMessage || BUSINESS_CONFIG.defaultWhatsappMessage
  );

  return (
    <section
      id="contacto"
      className="border-b border-[#1e293b] bg-[#0b1120] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Información directa y cobertura */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-2 text-sm font-medium text-[#38bdf8]">
                Contacto directo
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#f8fafc] [text-wrap:balance]">
                Atención en {BUSINESS_CONFIG.coverage}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
                La forma más rápida de coordinar un turno o pedir presupuesto es
                escribirnos por WhatsApp con el tipo de equipo o vehículo.
              </p>

              {/* WhatsApp primero */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg bg-[#16a34a] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#15803d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Abrir WhatsApp ahora</span>
                </a>

                <button
                  type="button"
                  onClick={() => copyToClipboard(BUSINESS_CONFIG.phoneDisplay, 'phone')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#334155] px-5 py-2.5 text-sm font-medium text-[#e2e8f0] transition-colors hover:border-[#38bdf8] hover:text-white"
                >
                  {copiedType === 'phone' ? (
                    <>
                      <Check className="h-4 w-4 text-[#4ade80]" aria-hidden="true" />
                      <span>Número copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#94a3b8]" aria-hidden="true" />
                      <span className="font-mono tabular-nums">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-10 space-y-4 border-t border-[#1e293b] pt-6 text-sm text-[#cbd5e1]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-medium text-[#f8fafc]">
                    {BUSINESS_CONFIG.streetAddress}
                  </p>
                  <p className="mt-0.5 text-[#94a3b8]">
                    {BUSINESS_CONFIG.coverage} · {BUSINESS_CONFIG.region},{' '}
                    {BUSINESS_CONFIG.countryName}
                  </p>
                  <a
                    href={BUSINESS_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-medium text-[#38bdf8] transition-colors hover:text-[#7dd3fc] hover:underline"
                  >
                    Ver ubicación en Google Maps
                  </a>
                </div>
              </div>
              <p className="text-[#94a3b8]">{BUSINESS_CONFIG.hoursSummary}</p>
              <p className="text-[#94a3b8]">
                {BUSINESS_CONFIG.licenseLabel}
                <span className="mx-2 text-[#475569]" aria-hidden="true">
                  ·
                </span>
                {BUSINESS_CONFIG.licenseDetail}
              </p>
            </div>
          </div>

          {/* Formulario validado para armar mensaje */}
          <div className="rounded-xl border border-[#1e293b] bg-[#0f172a] p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#f8fafc]">
                  Armá tu pedido de presupuesto
                </h3>
                <p className="mt-1 text-sm text-[#94a3b8]">
                  Completá los datos y te generamos el mensaje listo para enviar por
                  WhatsApp.
                </p>
              </div>
              {selectedService && (
                <button
                  type="button"
                  onClick={onClearSelectedService}
                  className="shrink-0 text-xs font-medium text-[#38bdf8] hover:underline"
                >
                  Limpiar servicio
                </button>
              )}
            </div>

            <form onSubmit={handleValidateAndPrepare} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-sm font-medium text-[#e2e8f0]">Nombre</span>
                  <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: Martín Pérez"
                    className="w-full rounded-lg border border-[#334155] bg-[#0b1120] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#64748b] focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/30"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-sm font-medium text-[#e2e8f0]">
                    Teléfono / WhatsApp
                  </span>
                  <input
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="Ej: 358 412-3456"
                    className="w-full rounded-lg border border-[#334155] bg-[#0b1120] px-3.5 py-2.5 font-mono text-sm text-[#f8fafc] placeholder:font-sans placeholder:text-[#64748b] focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/30"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <fieldset className="space-y-1.5">
                  <legend className="text-sm font-medium text-[#e2e8f0]">
                    Tipo de servicio
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setTipoServicio('domestico')}
                      className={`min-h-[42px] rounded-lg border px-3 text-sm font-medium transition-colors ${
                        tipoServicio === 'domestico'
                          ? 'border-[#38bdf8] bg-[#38bdf8]/15 text-[#f8fafc]'
                          : 'border-[#1e293b] bg-[#0b1120] text-[#94a3b8] hover:text-[#f8fafc]'
                      }`}
                    >
                      Doméstico
                    </button>
                    <button
                      type="button"
                      onClick={() => setTipoServicio('automotor')}
                      className={`min-h-[42px] rounded-lg border px-3 text-sm font-medium transition-colors ${
                        tipoServicio === 'automotor'
                          ? 'border-[#38bdf8] bg-[#38bdf8]/15 text-[#f8fafc]'
                          : 'border-[#1e293b] bg-[#0b1120] text-[#94a3b8] hover:text-[#f8fafc]'
                      }`}
                    >
                      Automotor
                    </button>
                  </div>
                </fieldset>

                <label className="block space-y-1.5">
                  <span className="text-sm font-medium text-[#e2e8f0]">
                    {tipoServicio === 'automotor'
                      ? 'Marca / modelo del vehículo'
                      : 'Marca / frigorías del equipo'}
                  </span>
                  <input
                    type="text"
                    value={equipo}
                    onChange={(e) => setEquipo(e.target.value)}
                    placeholder={
                      tipoServicio === 'automotor'
                        ? 'Ej: Toyota Hilux 2019'
                        : 'Ej: Split Inverter 3.000 frig'
                    }
                    className="w-full rounded-lg border border-[#334155] bg-[#0b1120] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#64748b] focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/30"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-sm font-medium text-[#e2e8f0]">
                  ¿Qué necesitás?
                </span>
                <textarea
                  rows={3}
                  value={detalle}
                  onChange={(e) => setDetalle(e.target.value)}
                  placeholder="Ej: Instalar un equipo nuevo en primer piso o revisar por qué no enfría."
                  className="w-full resize-none rounded-lg border border-[#334155] bg-[#0b1120] px-3.5 py-2.5 text-sm text-[#f8fafc] placeholder:text-[#64748b] focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/30"
                />
              </label>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#ef4444]/40 bg-[#ef4444]/10 px-3.5 py-2.5 text-sm text-[#fecaca]"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0284c7] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0369a1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
              >
                Preparar mensaje para WhatsApp
              </button>
            </form>

            {preparedMessage && (
              <div className="mt-6 space-y-4 rounded-lg border border-[#16a34a]/40 bg-[#0b1120] p-4">
                <p className="text-sm font-medium text-[#4ade80]">
                  Mensaje listo para enviar a {BUSINESS_CONFIG.name}
                </p>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#cbd5e1]">
                  {preparedMessage}
                </pre>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#16a34a] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#15803d]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Enviar por WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(preparedMessage, 'message')}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#334155] px-4 py-2 text-sm font-medium text-[#e2e8f0] transition-colors hover:border-[#38bdf8] hover:text-white"
                  >
                    {copiedType === 'message' ? (
                      <>
                        <Check className="h-4 w-4 text-[#4ade80]" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copiar mensaje</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
