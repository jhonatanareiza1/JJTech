// ==========================================
// JJ TECH - SEED DATA (PRODUCTOS, SERVICIOS Y ANALÍTICA FINANCIERA)
// ==========================================

export const INITIAL_PRODUCTS = [
  {
    "id": "prod-cort-01",
    "name": "Motor Tubular WiFi Inteligente para Persianas",
    "category": "cortinas",
    "brand": "JJ Tech Automation",
    "price": 680000,
    "cost": 340000,
    "stock": 24,
    "rating": 4.9,
    "image": "/assets/products/cortinas-onda-serena-motorizadas.jpg",
    "shortDesc": "Motor silencioso de 35mm para automatización de persianas enrollables y romanas.",
    "features": [
      "Control por app Tuya / Smart Life",
      "Compatible con Alexa y Google Assistant",
      "Finales de carrera electrónicos ajustables",
      "Capacidad de carga hasta 25kg"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 1
  },
  {
    "id": "prod-cort-02",
    "name": "Cortina Blackout Motorizada Premium a la Medida",
    "category": "cortinas",
    "brand": "JJ Tech & Taluha Home",
    "price": 1350000,
    "cost": 675000,
    "stock": 15,
    "rating": 5,
    "image": "/assets/images/master-bedroom-night.jpg",
    "shortDesc": "Tejido 100% oscurecimiento con riel motorizado ultra silencioso.",
    "features": [
      "Aislamiento térmico y acústico",
      "Control remoto por radiofrecuencia y app",
      "Automatización programable de amanecer/atardecer",
      "Tejido ignífugo de textura europea"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 2
  },
  {
    "id": "prod-cort-03",
    "name": "Persiana Sheer Elegance Motorizada Dúo",
    "category": "cortinas",
    "brand": "Taluha Home",
    "price": 1580000,
    "cost": 790000,
    "stock": 10,
    "rating": 4.8,
    "image": "/assets/images/installation-technician.jpg",
    "shortDesc": "Diseño moderno con bandas de tela translúcida y blackout para graduación precisa de luz.",
    "features": [
      "Motorización a batería recargable con panel solar opcional",
      "Control de inclinación micrométrica",
      "Compatible con asistentes de voz",
      "Acabado de alta gama para salas y dormitorios"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 2
  },
  {
    "id": "prod-cort-04",
    "name": "Sistema de Cortinas en Onda Serena Motorizadas (Ripple Fold)",
    "category": "cortinas",
    "brand": "JJ Tech & Taluha Home",
    "price": 1850000,
    "cost": 925000,
    "stock": 18,
    "rating": 5,
    "image": "/assets/products/cortinas-onda-serena-motorizadas.jpg",
    "shortDesc": "Riel motorizado de ultra precisión para cortinas con caída continua piso a techo en áreas sociales.",
    "features": [
      "Riel de aluminio anodizado con rodamientos silenciosos (<28 dB)",
      "Caída de onda serena continua de alto impacto visual",
      "Accionamiento suave por control remoto, voz o app móvil",
      "Función Touch Motion: tira suavemente de la tela y abre sola"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 2
  },
  {
    "id": "prod-ent-01",
    "name": "Sistema Home Theater 7.2 Dolby Atmos Klipsch Reference",
    "category": "entretenimiento",
    "brand": "Klipsch",
    "price": 9450000,
    "cost": 4725000,
    "stock": 6,
    "rating": 5,
    "image": "/assets/images/banners-domotica-cinema.jpg",
    "shortDesc": "Sonido envolvente cinematográfico de alta fidelidad con calibración acústica profesional.",
    "features": [
      "2 Torres frontales de alta definición",
      "2 Subwoofers activos de 12 pulgadas",
      "4 Altavoces de efectos y techos Atmos",
      "Receptor AV multizona 8K/4K 120Hz"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 5
  },
  {
    "id": "prod-ent-02",
    "name": "Sillón Reclinable Cinema VIP Taluha Home",
    "category": "entretenimiento",
    "brand": "Taluha Home",
    "price": 3200000,
    "cost": 1600000,
    "stock": 12,
    "rating": 4.9,
    "image": "/assets/images/brand-moodboard-services.jpg",
    "shortDesc": "Mobiliario ergonómico premium para salas de cine privadas con posavasos e iluminación LED.",
    "features": [
      "Reclinación eléctrica motorizada suave",
      "Tapizado en cuero sintético de microfibra de alto tráfico",
      "Puerto de carga USB integrado",
      "Soporte lumbar ergonómico"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 1
  },
  {
    "id": "prod-ent-03",
    "name": "Proyector Láser 4K Ultra HD Samsung The Premiere",
    "category": "entretenimiento",
    "brand": "Samsung",
    "price": 14800000,
    "cost": 7400000,
    "stock": 4,
    "rating": 5,
    "image": "/assets/images/hero-smart-home.jpg",
    "shortDesc": "Tiro ultracorto para pantallas de hasta 130 pulgadas a centímetros de la pared.",
    "features": [
      "Resolución 4K nativa con tecnología láser triple",
      "2800 lúmenes ANSI para visualización con luz",
      "Audio potente de 40W 4.2Ch integrado",
      "Smart TV Tizen con apps de streaming"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 3
  },
  {
    "id": "prod-ent-04",
    "name": "Set Gaming Room VIP con Iluminación Dinámica RGB",
    "category": "entretenimiento",
    "brand": "JJ Tech Gaming",
    "price": 3800000,
    "cost": 1900000,
    "stock": 8,
    "rating": 5,
    "image": "/assets/products/gaming-room-rgb-playstation.jpg",
    "shortDesc": "Ambientación lumínica y organizadores retroiluminados para salas gamer, streaming y consolas.",
    "features": [
      "Repisas y estanterías con tiras LED direccionables ARGB por zonas",
      "Sincronización de luces con pantalla de juego y música",
      "Estación central para PlayStation, mandos y figuras coleccionables",
      "Control de escenas 'Gaming', 'Chill' y 'Competitivo' por voz"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 3
  },
  {
    "id": "prod-ent-05",
    "name": "Sala de Cine Acogedora & Bias Lighting Acústico",
    "category": "entretenimiento",
    "brand": "JJ Tech & Taluha Home",
    "price": 6200000,
    "cost": 3100000,
    "stock": 5,
    "rating": 4.9,
    "image": "/assets/products/home-theater-gaming-cozy.jpg",
    "shortDesc": "Centro multimedia con retroiluminación cálida de relajación visual y sonido cinematográfico.",
    "features": [
      "Bias lighting perimetral detrás de pantalla (CRI >95 para cero fatiga visual)",
      "Barra de sonido de alta fidelidad con subwoofer inalámbrico calibrado",
      "Mueble modular en madera rústica curada con gestión oculta de cableado",
      "Encendido cinemático automático al reproducir películas o juegos"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 4
  },
  {
    "id": "prod-ent-06",
    "name": "Mueble Centro de Entretenimiento Flotante a la Medida",
    "category": "entretenimiento",
    "brand": "JJ Tech Carpintería",
    "price": 4500000,
    "cost": 2250000,
    "stock": 10,
    "rating": 4.9,
    "image": "/assets/products/mueble-centro-entretenimiento-tv.jpg",
    "shortDesc": "Carpintería arquitectónica a medida con compartimentos para receptores A/V y lamas decorativas.",
    "features": [
      "Diseño a medida según las dimensiones exactas de tu sala o alcoba",
      "Canaletas internas ocultas para cableado de energía, HDMI y red",
      "Cajoneras con rieles de extracción total y cierre suave (soft-close)",
      "Paneles hidrófugos de alta resistencia al rayado y humedad"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 3
  },
  {
    "id": "prod-ent-07",
    "name": "Parlante Arquitectónico Empotrado en Techo (Audio Multiroom)",
    "category": "entretenimiento",
    "brand": "JJ Tech Audio Pro",
    "price": 890000,
    "cost": 445000,
    "stock": 22,
    "rating": 5,
    "image": "/assets/products/audio-empotrado-techo-multiroom.jpg",
    "shortDesc": "Altavoz circular coaxial de alta fidelidad con rejilla magnética ultraplana pintable.",
    "features": [
      "Woofer de Kevlar de 6.5 pulgadas y tweeter orientable de cúpula de seda",
      "Rejilla magnética sin marco que se camufla con el cielo raso",
      "Transmisión de audio multiroom por WiFi, AirPlay 2 y Spotify Connect",
      "Diseño resistente a humedad apto para interiores y terrazas cubiertas"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 1
  },
  {
    "id": "prod-dom-01",
    "name": "Kit Tira LED COB Smart RGB+CCT 24V (5 Metros)",
    "category": "domotica",
    "brand": "JJ Tech",
    "price": 395000,
    "cost": 197500,
    "stock": 45,
    "rating": 4.9,
    "image": "/assets/products/penthouse-domotica-iluminacion-03.jpg",
    "shortDesc": "Iluminación lineal continua sin puntos visibles para techos, cortineros y cabeceros.",
    "features": [
      "Densidad de 528 LEDs por metro sin sombras",
      "16 millones de colores y blancos ajustables (2700K - 6500K)",
      "Control por app, control remoto y voz",
      "Sincronización con música y escenas de cine"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 1
  },
  {
    "id": "prod-dom-02",
    "name": "Interruptor Táctil Inteligente Triple Cristal Templado",
    "category": "domotica",
    "brand": "JJ Tech",
    "price": 185000,
    "cost": 92500,
    "stock": 60,
    "rating": 4.8,
    "image": "/assets/images/banners-domotica-cinema.jpg",
    "shortDesc": "Control táctil de lujo con retroiluminación LED tenue para la noche.",
    "features": [
      "Conexión WiFi directa sin hub requerido",
      "Panel de cristal templado anti-rayas",
      "Configuración de temporizadores y automatizaciones",
      "Compatible con Alexa y Google Home"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 1
  },
  {
    "id": "prod-dom-03",
    "name": "Pantalla Táctil de Pared Central Smart Home 8\"",
    "category": "domotica",
    "brand": "JJ Tech",
    "price": 1980000,
    "cost": 990000,
    "stock": 8,
    "rating": 5,
    "image": "/assets/images/hero-smart-home.jpg",
    "shortDesc": "Panel de control centralizado para toda la vivienda con interfaz personalizada.",
    "features": [
      "Pantalla IPS HD de 8 pulgadas con sensor de proximidad",
      "Intercomunicador de video bidireccional",
      "Control de iluminación, clima, cortinas y seguridad",
      "Altavoces y micrófonos con cancelación de ruido"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 3
  },
  {
    "id": "prod-dom-04",
    "name": "Pack Domótica Confort Penthouse (Iluminación & Clima)",
    "category": "domotica",
    "brand": "JJ Tech Smart Living",
    "price": 3450000,
    "cost": 1725000,
    "stock": 14,
    "rating": 5,
    "image": "/assets/products/penthouse-domotica-iluminacion-01.jpg",
    "shortDesc": "Automatización de iluminación lineal cálida en cielo raso, chimenea y termostatos con escenas de bienvenida.",
    "features": [
      "Control de gargantas de luz indirecta y ojos de buey regulables",
      "Integración de chimenea de bioetanol/eléctrica al sistema domótico",
      "Creación de macros: 'Bienvenida', 'Cena', 'Noche' y 'Ausente'",
      "Control desde smartphone, Apple Watch o comando de voz"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 3
  },
  {
    "id": "prod-dom-05",
    "name": "Sistema de Automatización de Escenas Residenciales",
    "category": "domotica",
    "brand": "JJ Tech",
    "price": 2850000,
    "cost": 1425000,
    "stock": 12,
    "rating": 4.9,
    "image": "/assets/products/penthouse-domotica-iluminacion-02.jpg",
    "shortDesc": "Configuración integral de escenas de iluminación, música y privacidad con activación en un solo toque.",
    "features": [
      "Controlador central inalámbrico de alto alcance Zigbee 3.0 / WiFi",
      "Control desde app intuitiva en smartphone para toda la familia",
      "Sensores de presencia para apagado automático de luces al salir",
      "Integración con cerraduras y persianas existentes"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 2
  },
  {
    "id": "prod-seg-01",
    "name": "Cámara de Seguridad Inteligente JJ Tech Signature",
    "category": "seguridad",
    "brand": "JJ Tech Security",
    "price": 620000,
    "cost": 310000,
    "stock": 35,
    "rating": 5,
    "image": "/assets/products/jjtech-brand-security-slate.jpg",
    "shortDesc": "Cámara inteligente de alta gama con integración arquitectónica y control móvil integral.",
    "features": [
      "Resolución 2K QHD con visión nocturna infrarroja de largo alcance",
      "Diseño cilíndrico minimalista para muro o cielo raso",
      "Detección inteligente de personas y vehículos por IA",
      "Integración completa con la aplicación móvil y panel JJ Tech"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 1
  },
  {
    "id": "prod-seg-02",
    "name": "Kit CCTV 4K ColorVu Hikvision 8 Cámaras + NVR",
    "category": "seguridad",
    "brand": "Hikvision",
    "price": 4850000,
    "cost": 2425000,
    "stock": 12,
    "rating": 4.9,
    "image": "/assets/images/installation-technician.jpg",
    "shortDesc": "Vigilancia en color 24/7 con inteligencia artificial y detección de personas y vehículos.",
    "features": [
      "8 Cámaras bala/domo metálicas IP67 para exterior",
      "Visión nocturna a todo color en oscuridad absoluta",
      "Disco duro 4TB Western Digital Purple para grabación continua",
      "Notificaciones en tiempo real a tu celular"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 8
  },
  {
    "id": "prod-seg-03",
    "name": "Cámara PTZ 360° WiFi Ezviz H6c Pro 1080P",
    "category": "seguridad",
    "brand": "Ezviz",
    "price": 240000,
    "cost": 120000,
    "stock": 40,
    "rating": 4.9,
    "image": "/assets/products/camara-ptz-ezviz-h6c.jpg",
    "shortDesc": "Cámara de seguridad interior con rotación 360°, seguimiento de movimiento y audio bidireccional.",
    "features": [
      "Cobertura visual de 360° con giro horizontal e inclinación motorizada",
      "Resolución Full HD 1080P con visión nocturna clara hasta 10m",
      "Seguimiento inteligente de personas y alertas instantáneas al celular",
      "Modo de privacidad con oscurecimiento de lente en un toque"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 1
  },
  {
    "id": "prod-seg-04",
    "name": "Kit Integral de Seguridad & Alarma Colnova + Google Nest",
    "category": "seguridad",
    "brand": "Colnova & Google",
    "price": 2490000,
    "cost": 1245000,
    "stock": 15,
    "rating": 5,
    "image": "/assets/products/kit-seguridad-colnova-nest.jpg",
    "shortDesc": "Central de alarma táctil con botón SOS, pantalla Google Nest Hub, timbre con cámara y sensores inalámbricos.",
    "features": [
      "Central de alarma Colnova con botón SOS y teclado táctil iluminado",
      "Pantalla inteligente Google Nest Hub interactiva con asistente por voz",
      "Timbre con videocámara HD Google Nest Doorbell para atención a visitas",
      "Sensores magnéticos de puertas/ventanas, sensor PIR y cámara Ezviz incluidos"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 3
  },
  {
    "id": "prod-seg-05",
    "name": "Central de Alarma Táctil Colnova SOS & Control de Acceso",
    "category": "seguridad",
    "brand": "Colnova",
    "price": 1150000,
    "cost": 575000,
    "stock": 20,
    "rating": 4.9,
    "image": "/assets/products/kit-alarma-colnova-keypad.jpg",
    "shortDesc": "Panel de pared con botón SOS de emergencia, teclado numérico capacitivo y enlace a celular.",
    "features": [
      "Botón de pánico SOS de alta visibilidad para emergencias médicas o de seguridad",
      "Teclado táctil en cristal templado con lector de tarjetas RFID",
      "Sirena disuasoria integrada de alta potencia sonora",
      "Conexión dual WiFi y GSM con notificación instantánea al celular"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 2
  },
  {
    "id": "prod-seg-06",
    "name": "Cerradura Biométrica Inteligente JJ Tech SmartPro",
    "category": "seguridad",
    "brand": "JJ Tech",
    "price": 1290000,
    "cost": 645000,
    "stock": 18,
    "rating": 5,
    "image": "/assets/images/brand-moodboard-services.jpg",
    "shortDesc": "Seguridad máxima con 5 métodos de apertura: huella, PIN virtual, tarjeta, app y llave mecánica.",
    "features": [
      "Lector de huella dactilar semiconductor 3D (0.3s)",
      "Generación de claves temporales para visitas o personal",
      "Cámara timbre visor con captura automática de fotos",
      "Alarma anti-manipulación y bloqueo automático"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 2
  },
  {
    "id": "prod-comp-01",
    "name": "Servidor NAS Synology 4 Bahías para CCTV y Cloud Privada",
    "category": "computo",
    "brand": "Synology",
    "price": 3890000,
    "cost": 1945000,
    "stock": 8,
    "rating": 4.9,
    "image": "/assets/images/brand-moodboard-services.jpg",
    "shortDesc": "Almacenamiento masivo privado y seguro para grabaciones de cámaras y copias de seguridad.",
    "features": [
      "Capacidad escalable hasta 72TB con protección RAID",
      "Servidor de medios Plex 4K y nube personal sin mensualidades",
      "Acceso remoto encriptado desde cualquier lugar del mundo",
      "Licencias para gestión de cámaras IP integradas"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 4
  },
  {
    "id": "prod-comp-02",
    "name": "Estación de Trabajo JJ Tech Render 3D & Simulación",
    "category": "computo",
    "brand": "JJ Tech Workstations",
    "price": 8900000,
    "cost": 4450000,
    "stock": 5,
    "rating": 5,
    "image": "/assets/images/master-bedroom-night.jpg",
    "shortDesc": "Potencia bruta para diseño arquitectónico, modelado BIM y renderizado en tiempo real.",
    "features": [
      "Procesador multinúcleo de última generación para cálculo intensivo",
      "Tarjeta gráfica profesional con núcleos RT para renderizado acelerado",
      "64GB RAM DDR5 de alta frecuencia y SSD NVMe Gen4 ultrarrápido",
      "Refrigeración líquida silenciosa optimizada para trabajo 24/7"
    ],
    "inQuoteCalculator": true,
    "installationLaborPoints": 3
  }
];

export const MAINTENANCE_SERVICES = [
  {
    id: "serv-mant-01",
    name: "Mantenimiento Preventivo de Cómputo & Redes",
    price: 160000,
    durationHours: 2,
    description: "Limpieza física profunda, pasta térmica premium, optimización de sistema operativo, eliminación de malware y diagnóstico de discos y memorias."
  },
  {
    id: "serv-mant-02",
    name: "Mantenimiento & Calibración de Domótica Residencial",
    price: 240000,
    durationHours: 3,
    description: "Revisión de conexiones de interruptores, actualización de firmware de actuadores, optimización de malla Zigbee/WiFi y verificación de escenas."
  },
  {
    id: "serv-mant-03",
    name: "Mantenimiento Preventivo de CCTV y Seguridad",
    price: 220000,
    durationHours: 3,
    description: "Limpieza y calibración de lentes de cámaras, ajuste de enfoques, verificación de grabación continua de NVR/DVR y pruebas de alarma."
  },
  {
    id: "serv-mant-04",
    name: "Visita Técnica de Diagnóstico y Levantamiento 3D",
    price: 120000,
    durationHours: 1.5,
    description: "Inspección profesional in situ en Medellín o municipios para cálculo de materiales, cableado y renderizado 3D previo. ¡100% deducible al contratar el proyecto!"
  }
];

// Métricas Financieras y Moodboard de Control (Tiempo Real)
export const INITIAL_FINANCIAL_METRICS = {
  totalRevenue: 184200000,
  operatingExpenses: 88000000,
  netProfit: 96200000,
  profitMarginPercentage: 52.2,
  completedProjects: 48,
  activeQuotations: 19,
  technicalVisitsScheduled: 26,
  conversionRatePercent: 84.6,

  // Desglose de Gastos Operativos por Categoría
  costBreakdown: [
    { category: "Materiales y Equipos", amount: 48500000, percentage: 55.1, color: "#0070F3" },
    { category: "Mano de Obra Especializada", amount: 24200000, percentage: 27.5, color: "#00E5FF" },
    { category: "Viáticos de Desplazamiento", amount: 6800000, percentage: 7.7, color: "#38BDF8" },
    { category: "Comisiones y Operación", amount: 8500000, percentage: 9.7, color: "#94A3B8" }
  ],

  // Ingresos por Línea de Negocio / Producto
  revenueByLine: [
    { line: "Centros de Entretenimiento (Taluha Home)", revenue: 54800000, color: "#00E5FF", count: 14 },
    { line: "Domótica & Confort", revenue: 42100000, color: "#0070F3", count: 21 },
    { line: "Seguridad & CCTV", revenue: 38400000, color: "#38BDF8", count: 28 },
    { line: "Cortinas & Persianas Motorizadas", revenue: 32600000, color: "#60A5FA", count: 18 },
    { line: "Mantenimientos & Cómputo", revenue: 16300000, color: "#93C5FD", count: 35 }
  ],

  // Evolución mensual 2026 (Pesos Colombianos)
  monthlyTrend: [
    { month: "Ene", revenue: 18500000, expenses: 9100000, profit: 9400000 },
    { month: "Feb", revenue: 21200000, expenses: 10200000, profit: 11000000 },
    { month: "Mar", revenue: 24800000, expenses: 11800000, profit: 13000000 },
    { month: "Abr", revenue: 19900000, expenses: 9600000, profit: 10300000 },
    { month: "May", revenue: 26500000, expenses: 12400000, profit: 14100000 },
    { month: "Jun", revenue: 23100000, expenses: 11000000, profit: 12100000 },
    { month: "Jul", revenue: 28700000, expenses: 13400000, profit: 15300000 },
    { month: "Ago", revenue: 31500000, expenses: 14500000, profit: 17000000 }
  ]
};

// Cotizaciones de muestra iniciales
export const INITIAL_QUOTES = [
  {
    id: "COT-2026-0089",
    customerName: "Carlos Restrepo",
    customerEmail: "carlos.restrepo@grupo-inversion.co",
    customerPhone: "+57 311 456 7890",
    date: "2026-08-28",
    status: "Aprobada",
    locationCity: "Guatapé (Casa Campestre Lago)",
    materialsTotal: 16800000,
    laborTotal: 3400000,
    marginAmount: 10100000,
    travelCost: 220000,
    technicalVisitCost: 250000,
    visitDiscount: 250000,
    grandTotal: 30270000,
    itemsCount: 12
  },
  {
    id: "COT-2026-0092",
    customerName: "Mariana Gómez Valencia",
    customerEmail: "mariana.gomez@arqmedellin.com",
    customerPhone: "+57 300 890 1234",
    date: "2026-09-01",
    status: "En Negociación",
    locationCity: "Medellín - El Poblado (Penthouse)",
    materialsTotal: 8900000,
    laborTotal: 1800000,
    marginAmount: 5350000,
    travelCost: 0,
    technicalVisitCost: 120000,
    visitDiscount: 120000,
    grandTotal: 16050000,
    itemsCount: 7
  },
  {
    id: "COT-2026-0095",
    customerName: "Empresas Antioquia S.A.S.",
    customerEmail: "gerencia@antioquiatech.com",
    customerPhone: "+57 315 789 4321",
    date: "2026-09-03",
    status: "Pendiente Visita",
    locationCity: "Rionegro - Llanogrande",
    materialsTotal: 12400000,
    laborTotal: 2600000,
    marginAmount: 7500000,
    travelCost: 120000,
    technicalVisitCost: 190000,
    visitDiscount: 190000,
    grandTotal: 22620000,
    itemsCount: 9
  }
];

// Citas de mantenimiento agendadas iniciales
export const INITIAL_BOOKINGS = [
  {
    id: "CIT-0041",
    name: "Alejandro Zuleta",
    phone: "+57 310 998 7766",
    city: "Medellín - Laureles",
    address: "Circular 4ta # 72-15 Apto 802",
    serviceType: "Mantenimiento & Calibración de Domótica Residencial",
    date: "2026-09-06",
    time: "10:00 AM",
    status: "Confirmado",
    notes: "Cortinas de la sala no responden al comando de voz con Alexa."
  },
  {
    id: "CIT-0042",
    name: "Daniela Londoño",
    phone: "+57 301 223 3445",
    city: "Envigado",
    address: "Calle 38 Sur # 43A-20",
    serviceType: "Mantenimiento Preventivo de CCTV y Seguridad",
    date: "2026-09-08",
    time: "02:30 PM",
    status: "Pendiente",
    notes: "Limpieza y calibración de 6 cámaras exteriores tras remodelación de fachada."
  }
];

// Obras Reales en Antioquia
export const INITIAL_PROJECTS = [
  {
    "id": "proj-01",
    "title": "Penthouse Torre Cristal - Confort & Iluminación Lineal",
    "location": "Medellín - El Poblado",
    "zone": "poblado",
    "category": "domotica",
    "categoryLabel": "Domótica & Climatización",
    "investmentCOP": 38500000,
    "image": "/assets/products/penthouse-domotica-iluminacion-04.jpg",
    "headline": "Automatización Integral de Penthouse con Escenas de Iluminación Lineal y Chimenea",
    "description": "Integración completa de iluminación indirecta en cielo raso, chimenea de bioetanol, climatización y control centralizado desde smartphone y asistentes de voz.",
    "equipmentList": [
      "Iluminación lineal cálida en cielo raso (cove lighting) sin sombras",
      "Integración de chimenea de confort al sistema domótico",
      "Control de clima automatizado por zonas a 22°C",
      "Creación de escenas personalizadas: Bienvenida, Cena y Noche"
    ]
  },
  {
    "id": "proj-02",
    "title": "Residencia El Poblado - Seguridad Colnova con Google Nest",
    "location": "Medellín - El Poblado",
    "zone": "poblado",
    "category": "seguridad",
    "categoryLabel": "Seguridad & Alarma Colnova",
    "investmentCOP": 18200000,
    "image": "/assets/products/kit-seguridad-colnova-nest.jpg",
    "headline": "Central de Alarma Táctil con Botón SOS, Videotimbre Google Nest y CCTV",
    "description": "Protección perimetral e interior con teclado inteligente Colnova, sensores magnéticos de intrusión, cámaras WiFi Ezviz y monitoreo centralizado en pantalla Google Nest Hub.",
    "equipmentList": [
      "Central de alarma Colnova con botón SOS de emergencia",
      "Pantalla táctil Google Nest Hub interactiva para monitoreo",
      "Timbre con videocámara Google Nest Doorbell HD",
      "Sensores magnéticos de apertura en accesos principales y sensor PIR"
    ]
  },
  {
    "id": "proj-03",
    "title": "Apartamento Campestre - Cortinas en Onda Serena Motorizadas",
    "location": "Rionegro - Llanogrande",
    "zone": "rionegro",
    "category": "cortinas",
    "categoryLabel": "Cortinas & Persianas Motorizadas",
    "investmentCOP": 14500000,
    "image": "/assets/products/cortinas-onda-serena-motorizadas.jpg",
    "headline": "Rieles Motorizados Silenciosos con Caída Continua en Comedor Principal",
    "description": "Instalación de cortinas en onda serena de piso a techo con apertura central sincronizada, accionamiento por radiofrecuencia y programación de apertura solar automática.",
    "equipmentList": [
      "Rieles motorizados ultra silenciosos (<28 dB) a la medida",
      "Tela europea en onda serena con caída continua de piso a techo",
      "Control por control remoto de pared y smartphone",
      "Automatización programada según horario de sol"
    ]
  },
  {
    "id": "proj-04",
    "title": "Espacio Gamer VIP & Iluminación Dinámica RGB",
    "location": "Envigado, Antioquia",
    "zone": "envigado",
    "category": "cine",
    "categoryLabel": "Gaming & Salas de Cine",
    "investmentCOP": 16800000,
    "image": "/assets/products/gaming-room-rgb-playstation.jpg",
    "headline": "Espacio Gamer Profesional con Retroiluminación Dinámica RGB y Centro Multimedia",
    "description": "Ambientación lumínica sincrónica por zonas para consolas PlayStation, repisas exhibidoras retroiluminadas y audio envolvente calibrado.",
    "equipmentList": [
      "Repisas exhibidoras con iluminación ARGB direccionable por zonas",
      "Sincronización de luces con pantalla y mandos PlayStation",
      "Centro de consolas y periféricos con gestión oculta de cables",
      "Control de escenas de juego y descanso visual por voz"
    ]
  },
  {
    "id": "proj-05",
    "title": "Residencia Las Palmas - Audio Multiroom Empotrado en Techo",
    "location": "Medellín - Vía Las Palmas",
    "zone": "oriente",
    "category": "cine",
    "categoryLabel": "Audio de Alta Fidelidad",
    "investmentCOP": 21500000,
    "image": "/assets/products/audio-empotrado-techo-multiroom.jpg",
    "headline": "Altavoces Arquitectónicos Coaxiales con Transmisión Inalámbrica AirPlay/Spotify",
    "description": "Sonido ambiental de alta fidelidad distribuido en sala, comedor y terraza con rejillas magnéticas al ras del cielo raso y control independiente por zonas.",
    "equipmentList": [
      "Parlantes arquitectónicos coaxiales de 6.5\" embutidos a ras",
      "Rejillas magnéticas ultraplanas pintadas al tono del cielo raso",
      "Amplificación multizona con AirPlay 2 y Spotify Connect",
      "Control independiente de volumen y reproducción desde el celular"
    ]
  },
  {
    "id": "proj-06",
    "title": "Sala de Cine Acogedora & Centro Acústico Multimedia",
    "location": "Sabaneta, Antioquia",
    "zone": "sabaneta",
    "category": "cine",
    "categoryLabel": "Salas de Cine Privadas",
    "investmentCOP": 19800000,
    "image": "/assets/products/home-theater-gaming-cozy.jpg",
    "headline": "Bias Lighting Perimetral de Confort Visual con Sonido Envolvente",
    "description": "Sala de entretenimiento acústica con retroiluminación cálida trasera sin deslumbramiento, barra de sonido de alta fidelidad y mueble modular curado.",
    "equipmentList": [
      "Bias lighting perimetral de alta reproducción cromática CRI>95",
      "Barra de sonido de alta fidelidad con subwoofer inalámbrico",
      "Mueble centro de entretenimiento a medida con gestión oculta",
      "Control de encendido de cine en un solo toque"
    ]
  }
];

export const INITIAL_USERS = [
  {
    id: 'user-jhonatan-founder',
    email: 'jjtechnotogy0702@gmail.com',
    displayName: 'Jhonatan Areiza (Fundador Propietario JJ Tech)',
    phone: '302 576 9589',
    city: 'Medellín',
    role: 'admin',
    createdAt: '2026-01-01T08:00:00.000Z',
    lastLoginAt: '2026-01-01T08:00:00.000Z'
  },
  {
    id: 'user-jhonatan-backup',
    email: 'jhonatanareiza1@hotmail.com',
    displayName: 'Jhonatan Areiza (Propietario)',
    phone: '302 576 9589',
    city: 'Medellín',
    role: 'admin',
    createdAt: '2026-01-01T08:00:00.000Z',
    lastLoginAt: '2026-01-01T08:00:00.000Z'
  },
  {
    id: 'user-admin-system',
    email: 'admin@jjtech.com',
    displayName: 'Ingeniero Administrador JJ Tech',
    phone: '302 576 9589',
    city: 'Medellín',
    role: 'admin',
    createdAt: '2026-01-01T08:00:00.000Z',
    lastLoginAt: '2026-01-01T08:00:00.000Z'
  }
];

