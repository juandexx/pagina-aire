/**
 * ============================================================================
 *  CONFIGURACIÓN CENTRAL DE YMIR REFRIGERACIONES
 *  --------------------------------------------------------------------------
 *  Editá únicamente este archivo desde Visual Studio Code para actualizar tu
 *  número real de WhatsApp, matrícula, horarios, servicios y preguntas.
 * ============================================================================
 */

export type ServiceCategory = 'domestico' | 'automotor';

export interface ServiceItem {
  id: string;
  code: string;
  category: ServiceCategory;
  title: string;
  shortTag: string;
  specs: string;
  description: string;
  includes: string[];
  whatsappMessage: string;
  featuredImage?: string;
  imageAlt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS_CONFIG = {
  // Nombre comercial mostrado en toda la web y en Google
  name: 'Ymir Refrigeraciones',

  // Cobertura geográfica y dirección real
  coverage: 'Río Cuarto y alrededores',
  streetAddress: 'Estado de Israel 1070',
  city: 'Río Cuarto',
  region: 'Córdoba',
  country: 'AR',
  countryName: 'Argentina',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Estado+de+Israel+1070%2C+R%C3%ADo+Cuarto%2C+C%C3%B3rdoba%2C+Argentina',

  // Número real de WhatsApp (solo dígitos, usado en wa.me)
  whatsappNumber: '543584010735',

  // Formato legible del teléfono mostrado en la web
  phoneDisplay: '+54 358 401-0735',

  // <-- REEMPLAZÁ CON TU NÚMERO DE MATRÍCULA REAL
  licenseLabel: 'Técnico matriculado',
  licenseDetail: 'Matrícula habilitada (editable en configuración)',

  // <-- REEMPLAZÁ CON TU CORREO O DEJALO VACÍO SI SOLO USÁS WHATSAPP
  email: 'contacto@ymirrefrigeraciones.com.ar',

  // Horarios de atención de referencia
  hoursSummary: 'Lunes a sábados · Turnos programados y urgencias',
  hoursStructured: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:30', closes: '19:30' },
    { days: ['Saturday'], opens: '09:00', closes: '13:30' },
  ],

  // Mensaje predeterminado al tocar cualquier botón principal de WhatsApp
  defaultWhatsappMessage:
    'Hola Ymir Refrigeraciones, te escribo desde la web para pedir un presupuesto de aire acondicionado en Río Cuarto.',

  // Rutas de imágenes generadas en /public/images/
  images: {
    hero: '/images/hero_hvac_dark_1797702477830.jpg',
    domesticInstall: '/images/service_domestic_install_1797702478353.jpg',
    autoService: '/images/service_auto_ac_1797702477733.jpg',
    condenserNight: '/images/equipment_condenser_night_1797702479578.jpg',
  },
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'instalacion-split',
    code: '01',
    category: 'domestico',
    title: 'Instalación de split e inverter matriculada',
    shortTag: 'Doméstico y comercial',
    specs: 'R410A / R32 · Vacío y prueba de estanqueidad',
    description:
      'Montaje prolijo de unidades interiores y exteriores respetando las especificaciones del fabricante para cuidar la garantía del equipo y lograr el máximo rendimiento.',
    includes: [
      'Presurización y verificación de cañerías de cobre',
      'Vacío profundo con bomba de vacío antes de liberar el gas',
      'Drenaje pendiente, ménsulas reforzadas y terminación limpia',
    ],
    whatsappMessage:
      'Hola Ymir Refrigeraciones, quiero presupuestar la instalación de un aire acondicionado split / inverter en Río Cuarto.',
    featuredImage: BUSINESS_CONFIG.images.domesticInstall,
    imageAlt: 'Técnico realizando vacío y medición con manómetros en aire acondicionado split',
  },
  {
    id: 'ac-automotor',
    code: '02',
    category: 'automotor',
    title: 'Aire acondicionado del automotor y utilitarios',
    shortTag: 'Automotor',
    specs: 'R134a / R1234yf · Control de fugas y presiones',
    description:
      'Diagnóstico integral de enfriamiento para autos, camionetas y vehículos de trabajo. Controlamos presiones, fugas, electroventiladores, compresor y rendimiento en cabina.',
    includes: [
      'Prueba de hermeticidad y detección de pérdidas',
      'Vacío y recarga precisa de gas refrigerante según ficha técnica',
      'Medición de temperatura en salida de toberas y cambio de filtro',
    ],
    whatsappMessage:
      'Hola Ymir Refrigeraciones, quiero consultar por diagnóstico o carga de aire acondicionado para mi vehículo en Río Cuarto.',
    featuredImage: BUSINESS_CONFIG.images.autoService,
    imageAlt: 'Diagnóstico de aire acondicionado automotor con manómetros digitales en taller oscuro',
  },
  {
    id: 'mantenimiento-domestico',
    code: '03',
    category: 'domestico',
    title: 'Limpieza profunda y mantenimiento preventivo',
    shortTag: 'Doméstico y comercial',
    specs: 'Reducción de consumo · Mejora de caudal',
    description:
      'Limpieza técnica de unidad interior y condensadora exterior antes de la temporada de calor o frío para evitar malos olores, goteos y sobrecarga eléctrica.',
    includes: [
      'Lavado de serpentinas, turbina y desagote sin dañar la pared',
      'Medición de amperaje, salto térmico y presiones de trabajo',
      'Control de borneras eléctricas y aislación térmica de caños',
    ],
    whatsappMessage:
      'Hola Ymir Refrigeraciones, necesito coordinar una limpieza y mantenimiento de mi aire acondicionado.',
    featuredImage: BUSINESS_CONFIG.images.condenserNight,
    imageAlt: 'Unidad condensadora exterior instalada con cañerías aisladas sobre muro oscuro',
  },
  {
    id: 'reparacion-domestico',
    code: '04',
    category: 'domestico',
    title: 'Reparación, desinstalación y carga de gas',
    shortTag: 'Doméstico y comercial',
    specs: 'Diagnóstico de fallas · Repuestos confiables',
    description:
      'Solución de equipos que no enfrían, pierden agua, arrojan códigos de error o necesitan mudanza con recuperación adecuada de refrigerante.',
    includes: [
      'Reemplazo de capacitores, sensores, forzadores y placas',
      'Localización y sellado de fugas en virolas y soldaduras',
      'Desinstalación con recuperación de gas para traslado seguro',
    ],
    whatsappMessage:
      'Hola Ymir Refrigeraciones, mi aire acondicionado domiciliario tiene una falla y necesito revisión técnica.',
  },
  {
    id: 'reparacion-auto',
    code: '05',
    category: 'automotor',
    title: 'Reparación de circuitos y compresores automotrices',
    shortTag: 'Automotor',
    specs: 'Mangueras · Condensadores · Embragues',
    description:
      'Cuando el aire del auto deja de rendir incluso después de cargarlo, revisamos la causa raíz para evitar recargas repetidas e innecesarias.',
    includes: [
      'Reparación o reemplazo de caños, válvulas de servicio y condensador',
      'Revisión de bobina, rulemán y embrague del compresor',
      'Limpieza de circuito ante contaminación o fallas previas',
    ],
    whatsappMessage:
      'Hola Ymir Refrigeraciones, el aire acondicionado de mi auto no enfría o pierde gas y quiero revisarlo.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'zona-cobertura',
    question: '¿Dónde realizan trabajos de aire acondicionado?',
    answer:
      'Atendemos en Río Cuarto y alrededores, tanto en domicilios particulares y comercios para equipos split/inverter como para servicio de aire acondicionado del automotor. Coordinamos turnos directamente por WhatsApp.',
  },
  {
    id: 'por-que-matriculado',
    question: '¿Por qué conviene instalar el split con un técnico matriculado?',
    answer:
      'La mayoría de las marcas exigen instalación matriculada para validar la garantía oficial. Además, realizar vacío con bomba, prueba de estanqueidad y respetar el largo mínimo de cañería evita pérdidas prematuras, rotura de compresor y mayor consumo eléctrico.',
  },
  {
    id: 'split-no-enfria',
    question: '¿Por qué mi aire acondicionado enfría poco o tira aire tibio?',
    answer:
      'Las causas más comunes son filtros y serpentina sucios, capacitor agotado, pérdida de gas refrigerante o unidad exterior bloqueada por suciedad. Antes de cargar gas siempre verificamos el estado real del equipo y buscamos la causa.',
  },
  {
    id: 'auto-carga-gas',
    question: '¿El aire acondicionado del auto se gasta solo o hay una fuga?',
    answer:
      'Un circuito de aire acondicionado automotor es sellado: si pierde rendimiento, suele existir una microfuga en válvulas, o-rings, mangueras o condensador. Realizamos prueba de estanqueidad antes de recargar para que la solución dure.',
  },
  {
    id: 'inverter-frigorias',
    question: '¿Cómo sé cuántas frigorías necesito para mi ambiente en Río Cuarto?',
    answer:
      'Depende del volumen del espacio, la cantidad de personas, el tipo de ambiente y la exposición al sol en verano. Podés usar nuestra calculadora gratuita en esta misma página y enviarnos el resultado por WhatsApp para confirmarlo antes de comprar el equipo.',
  },
  {
    id: 'como-pedir-presupuesto',
    question: '¿Cómo pido presupuesto o turno rápido?',
    answer:
      'Tocá el botón de WhatsApp en la parte superior de la página e indicanos si es un aire doméstico o del automotor, la marca/modelo aproximado y qué necesitás. Respondemos lo antes posible para coordinar día y horario.',
  },
];

export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = BUSINESS_CONFIG.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(
    message?.trim() || BUSINESS_CONFIG.defaultWhatsappMessage
  );
  return `https://wa.me/${cleanNumber}?text=${text}`;
}
