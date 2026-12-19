'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { Bookmark, Check, MessageCircle, Trash2 } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/business-config';

type SunExposure = 'baja' | 'media' | 'alta';
type RoomType = 'dormitorio' | 'living' | 'cocina';

interface SavedCalculation {
  id: string;
  label: string;
  areaM2: number;
  frigorias: number;
  recommendedUnit: string;
  largo: number;
  ancho: number;
  altura: number;
  personas: number;
  exposicion: SunExposure;
  tipoAmbiente: RoomType;
  savedAt: string;
}

const STORAGE_KEY = 'ymir_frigorias_history_v1';
const STORAGE_EVENT = 'ymir-frigorias-storage-change';

function subscribeSavedHistory(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getSavedHistorySnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || '[]';
  } catch {
    return '[]';
  }
}

function getSavedHistoryServerSnapshot(): string {
  return '[]';
}

const SUN_OPTIONS: { id: SunExposure; label: string; factor: number }[] = [
  { id: 'baja', label: 'Poca / sombra', factor: 50 },
  { id: 'media', label: 'Media', factor: 55 },
  { id: 'alta', label: 'Sol directo', factor: 62 },
];

const ROOM_OPTIONS: { id: RoomType; label: string; extra: number }[] = [
  { id: 'dormitorio', label: 'Dormitorio', extra: 0 },
  { id: 'living', label: 'Living / estar', extra: 250 },
  { id: 'cocina', label: 'Cocina / comercio', extra: 650 },
];

function getRecommendedCommercialUnit(frigorias: number): string {
  if (frigorias <= 2350) return 'Split 2.250 frigorías (9.000 BTU)';
  if (frigorias <= 3150) return 'Split 3.000 frigorías (12.000 BTU)';
  if (frigorias <= 3750) return 'Split 3.500 frigorías (14.000 BTU)';
  if (frigorias <= 4750) return 'Split 4.500 frigorías (18.000 BTU)';
  if (frigorias <= 5750) return 'Split 5.500 frigorías (22.000 BTU)';
  if (frigorias <= 6500) return 'Split 6.000 frigorías (24.000 BTU)';
  return 'Equipo de 6.000+ frigorías o piso-techo';
}

function sanitizeNumber(value: string, min: number, max: number, fallback: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
}

export function FrigoriasCalculator() {
  const [largo, setLargo] = useState('4');
  const [ancho, setAncho] = useState('3.5');
  const [altura, setAltura] = useState('2.6');
  const [personas, setPersonas] = useState('2');
  const [exposicion, setExposicion] = useState<SunExposure>('media');
  const [tipoAmbiente, setTipoAmbiente] = useState<RoomType>('dormitorio');
  const [justSaved, setJustSaved] = useState(false);

  const rawSavedList = useSyncExternalStore(
    subscribeSavedHistory,
    getSavedHistorySnapshot,
    getSavedHistoryServerSnapshot
  );

  const savedList = useMemo<SavedCalculation[]>(() => {
    try {
      const parsed = JSON.parse(rawSavedList) as SavedCalculation[];
      return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
    } catch {
      return [];
    }
  }, [rawSavedList]);

  const result = useMemo(() => {
    const l = sanitizeNumber(largo, 1, 30, 4);
    const a = sanitizeNumber(ancho, 1, 30, 3.5);
    const h = sanitizeNumber(altura, 2, 6, 2.6);
    const p = Math.round(sanitizeNumber(personas, 1, 30, 2));

    const areaM2 = l * a;
    const volumenM3 = areaM2 * h;
    const sunFactor =
      SUN_OPTIONS.find((opt) => opt.id === exposicion)?.factor ?? 55;
    const roomExtra =
      ROOM_OPTIONS.find((opt) => opt.id === tipoAmbiente)?.extra ?? 0;

    // Fórmula práctica orientada a veranos cálidos de Río Cuarto
    const peopleLoad = Math.max(0, p - 1) * 140;
    const rawFrigorias = Math.round(volumenM3 * sunFactor + peopleLoad + roomExtra);
    const roundedFrigorias = Math.ceil(rawFrigorias / 50) * 50;
    const btu = Math.round(roundedFrigorias * 3.968);
    const kw = (roundedFrigorias / 860).toFixed(1);
    const recommendedUnit = getRecommendedCommercialUnit(roundedFrigorias);

    return {
      l,
      a,
      h,
      p,
      areaM2: Number(areaM2.toFixed(1)),
      volumenM3: Number(volumenM3.toFixed(1)),
      frigorias: roundedFrigorias,
      btu,
      kw,
      recommendedUnit,
    };
  }, [largo, ancho, altura, personas, exposicion, tipoAmbiente]);

  const roomLabel =
    ROOM_OPTIONS.find((opt) => opt.id === tipoAmbiente)?.label ?? 'Ambiente';
  const sunLabel =
    SUN_OPTIONS.find((opt) => opt.id === exposicion)?.label ?? 'Media';

  const whatsappMessage = `Hola Ymir Refrigeraciones, calculé un ${roomLabel.toLowerCase()} de ${result.l}m × ${result.a}m (${result.areaM2} m², altura ${result.h}m, ${result.p} personas, sol: ${sunLabel.toLowerCase()}). El cálculo dio ~${result.frigorias.toLocaleString('es-AR')} frigorías (${result.recommendedUnit}). ¿Me asesorás e informás presupuesto de instalación en Río Cuarto?`;

  const handleSave = () => {
    const newEntry: SavedCalculation = {
      id: `${Date.now()}`,
      label: roomLabel,
      areaM2: result.areaM2,
      frigorias: result.frigorias,
      recommendedUnit: result.recommendedUnit,
      largo: result.l,
      ancho: result.a,
      altura: result.h,
      personas: result.p,
      exposicion,
      tipoAmbiente,
      savedAt: new Date().toLocaleDateString('es-AR', {
        day: '2-digit',
        month: '2-digit',
      }),
    };

    const next = [newEntry, ...savedList].slice(0, 3);
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignorar si almacenamiento está bloqueado
    }
  };

  const handleLoadSaved = (item: SavedCalculation) => {
    setLargo(String(item.largo));
    setAncho(String(item.ancho));
    setAltura(String(item.altura));
    setPersonas(String(item.personas));
    setExposicion(item.exposicion);
    setTipoAmbiente(item.tipoAmbiente);
  };

  const handleDeleteSaved = (id: string) => {
    const next = savedList.filter((item) => item.id !== id);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignorar
    }
  };

  return (
    <section
      id="calculadora"
      className="border-b border-[#1e293b] bg-[#0b1120] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-2 text-sm font-medium text-[#38bdf8]">
            Herramienta gratuita
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#f8fafc] [text-wrap:balance]">
            Calculadora de frigorías para tu ambiente
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#cbd5e1]">
            Estimá la capacidad recomendada antes de comprar o instalar tu equipo en
            Río Cuarto y alrededores.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Controles */}
          <div className="space-y-6 rounded-xl border border-[#1e293b] bg-[#0f172a] p-6 sm:p-7 lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-sm font-medium text-[#e2e8f0]">Largo (m)</span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  step="0.1"
                  value={largo}
                  onChange={(e) => setLargo(e.target.value)}
                  className="w-full rounded-lg border border-[#334155] bg-[#0b1120] px-3.5 py-2.5 font-mono text-base text-[#f8fafc] tabular-nums focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/30"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-[#e2e8f0]">Ancho (m)</span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  step="0.1"
                  value={ancho}
                  onChange={(e) => setAncho(e.target.value)}
                  className="w-full rounded-lg border border-[#334155] bg-[#0b1120] px-3.5 py-2.5 font-mono text-base text-[#f8fafc] tabular-nums focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/30"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-[#e2e8f0]">Altura (m)</span>
                <input
                  type="number"
                  min={2}
                  max={6}
                  step="0.1"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  className="w-full rounded-lg border border-[#334155] bg-[#0b1120] px-3.5 py-2.5 font-mono text-base text-[#f8fafc] tabular-nums focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/30"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-[#e2e8f0]">
                  Personas habituales
                </span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  step="1"
                  value={personas}
                  onChange={(e) => setPersonas(e.target.value)}
                  className="w-full rounded-lg border border-[#334155] bg-[#0b1120] px-3.5 py-2.5 font-mono text-base text-[#f8fafc] tabular-nums focus:border-[#38bdf8] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]/30"
                />
              </label>
            </div>

            <div className="space-y-2.5">
              <p className="text-sm font-medium text-[#e2e8f0]">Exposición al sol</p>
              <div className="grid grid-cols-3 gap-2">
                {SUN_OPTIONS.map((opt) => {
                  const active = exposicion === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setExposicion(opt.id)}
                      className={`min-h-[42px] rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                        active
                          ? 'border-[#38bdf8] bg-[#38bdf8]/15 text-[#f8fafc]'
                          : 'border-[#1e293b] bg-[#0b1120] text-[#94a3b8] hover:border-[#334155] hover:text-[#f8fafc]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-sm font-medium text-[#e2e8f0]">Tipo de ambiente</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {ROOM_OPTIONS.map((opt) => {
                  const active = tipoAmbiente === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTipoAmbiente(opt.id)}
                      className={`min-h-[42px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'border-[#38bdf8] bg-[#38bdf8]/15 text-[#f8fafc]'
                          : 'border-[#1e293b] bg-[#0b1120] text-[#94a3b8] hover:border-[#334155] hover:text-[#f8fafc]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#94a3b8]">
              Estimación orientativa considerando amplitud térmica de verano. Antes de
              definir la compra final podés confirmarla con nosotros por WhatsApp.
            </p>
          </div>

          {/* Resultado */}
          <div className="space-y-6 rounded-xl border border-[#1e293b] bg-[#131c31] p-6 sm:p-7 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#94a3b8]">
                Capacidad estimada
              </p>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-mono text-4xl font-semibold tracking-tight text-[#f8fafc] tabular-nums sm:text-5xl">
                  {result.frigorias.toLocaleString('es-AR')}
                </span>
                <span className="text-base font-medium text-[#94a3b8]">
                  frigorías
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-[#38bdf8]">
                {result.recommendedUnit}
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-y border-[#1e293b] py-4 text-left">
              <div>
                <dt className="text-xs text-[#94a3b8]">Superficie</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-[#f8fafc] tabular-nums">
                  {result.areaM2} m²
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#94a3b8]">Equivalente</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-[#f8fafc] tabular-nums">
                  {result.btu.toLocaleString('es-AR')} BTU
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#94a3b8]">Potencia</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-[#f8fafc] tabular-nums">
                  {result.kw} kW
                </dd>
              </div>
            </dl>

            {/* WhatsApp primero en el panel de resultados */}
            <div className="flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#16a34a] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#15803d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Enviar este cálculo por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleSave}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#334155] px-4 py-2 text-sm font-medium text-[#cbd5e1] transition-colors hover:border-[#38bdf8] hover:text-white"
              >
                {justSaved ? (
                  <>
                    <Check className="h-4 w-4 text-[#4ade80]" aria-hidden="true" />
                    <span>Guardado en este dispositivo</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                    <span>Guardar cálculo para comparar</span>
                  </>
                )}
              </button>
            </div>

            {savedList.length > 0 && (
              <div className="border-t border-[#1e293b] pt-4">
                <p className="mb-2.5 text-xs font-medium text-[#94a3b8]">
                  Últimos cálculos guardados
                </p>
                <ul className="space-y-2">
                  {savedList.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-lg bg-[#0b1120] px-3 py-2 text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => handleLoadSaved(item)}
                        className="min-w-0 flex-1 text-left transition-colors hover:text-[#38bdf8]"
                      >
                        <span className="font-medium text-[#f8fafc]">
                          {item.label}
                        </span>
                        <span className="mx-1.5 text-[#475569]" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-[#cbd5e1] tabular-nums">
                          {item.areaM2} m² · {item.frigorias.toLocaleString('es-AR')} frig
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSaved(item.id)}
                        aria-label={`Eliminar cálculo de ${item.label}`}
                        className="p-1 text-[#64748b] transition-colors hover:text-[#f87171]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
