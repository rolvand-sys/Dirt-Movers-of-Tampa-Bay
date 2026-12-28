import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'dmtb-v1',
  updatedAt: '2026-12-28T01:00:00.000Z',
  theme: {
    primaryColor: '#57661C',
    primaryDarkColor: '#434F15',
    accentColor: '#E5B832',
    lightGreenColor: '#C8D673',
    darkSurfaceColor: '#1E1D19',
    darkCardColor: '#2B2D24',
  },
  business: {
    businessName: 'Dirt Movers of Tampa Bay',
    shortName: 'Dirt Movers of Tampa Bay',
    brandMonogram: 'DMTB',
    ownerName: 'William "Billy BigRig" Green',
    assistantName: 'Claire',
    primaryKeyword: {
      en: 'Forestry Mulching & Land Clearing',
      es: 'Desbroce Forestal y Desmonte',
    },
    cityState: 'Plant City, FL',
    serviceArea:
      'Plant City, Tampa Bay & River Ranch — Hillsborough, Polk, Pasco, Pinellas & Hernando Counties, FL',
    serviceCities: [
      'Plant City, FL',
      'Tampa, FL',
      'River Ranch, FL',
      'Lakeland, FL',
      'Brandon, FL',
      'Valrico, FL',
    ],
    phone: '(813) 239-6104',
    phoneHref: 'tel:+18132396104',
    email: 'lotscleared@yahoo.com',
    operatingHours: {
      en: 'Mon – Sat 9:00 AM – 6:00 PM · Sun Closed',
      es: 'Lun – Sáb 9:00 AM – 6:00 PM · Dom Cerrado',
    },
    googleRating: 5.0,
    googleReviewCount: 18,
    googleRatingLabel: {
      en: '5.0★ · 18 Verified Reviews · 15+ Years Experience',
      es: '5.0★ · 18 Reseñas Verificadas · 15+ Años de Experiencia',
    },
    logoUrl: '/assets/dm/logo.png',
    heroImageUrl: '/assets/dm/hero.jpg',
    assistantAvatarUrl: '/assets/dm/claire-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 650,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot cleanup, palmetto grinding & underbrush mulching',
        subtitleEs: 'Limpieza de lote residencial, triturado de palmito y maleza',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre homesite mulching, selective oak clearing & pre-build prep',
        subtitleEs: 'Desbroce de medio acre, poda selectiva y preparación para obra',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre wooded tract with organic mulch carpet & zero burn piles',
        subtitleEs: 'Parcela arbolada de 1 acre con capa de mantillo y sin quemas',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Pasture reclamation, fence lines, shooting lanes & homestead trails',
        subtitleEs: 'Recuperación de pastizales, cercas, senderos y brechas cortafuego',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Ranch land, River Ranch tracts & commercial sites',
        subtitleEs: 'Descuento multi-acre · Fincas, River Ranch y terrenos comerciales',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Underbrush & Palmetto Grinding',
        labelEs: 'Maleza Ligera y Triturado de Palmito',
        descriptionEn: 'Thin scrub, saw palmettos, tall weeds, vines & maintenance mulching',
        descriptionEs: 'Matorral ligero, palmito sierra, maleza alta y mantenimiento forestal',
        fixedRates: {
          '0.25': [650, 950],
          '0.50': [1050, 1500],
          '1.00': [1750, 2450],
          '2.00': [3200, 4400],
        },
        perAcreRange: [1400, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Standard Forestry Mulching & Clearing',
        labelEs: 'Desbroce Forestal Estándar y Limpieza',
        descriptionEn: 'Overgrown brush, saplings, invasive vegetation & selective oak preservation',
        descriptionEs: 'Maleza densa, brotes, vegetación invasora y preservación de robles',
        fixedRates: {
          '0.25': [950, 1400],
          '0.50': [1550, 2300],
          '1.00': [2650, 3900],
          '2.00': [4900, 7100],
        },
        perAcreRange: [2200, 3200],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Overgrowth, Bamboo & Full Prep',
        labelEs: 'Arboleda Densa, Bambú y Preparación Total',
        descriptionEn: 'Thick jungle-like growth, dense bamboo, small stumps (up to 8") & fire breaks',
        descriptionEs: 'Vegetación cerrada, bambú denso, tocones pequeños (hasta 8") y brechas',
        fixedRates: {
          '0.25': [1350, 2050],
          '0.50': [2300, 3400],
          '1.00': [3950, 5800],
          '2.00': [7200, 10600],
        },
        perAcreRange: [3300, 4850],
      },
    ],
    addons: [
      {
        id: 'fire-breaks',
        icon: 'wrench',
        price: 750,
        labelEn: 'Fire Breaks & Perimeter Fence Lines',
        labelEs: 'Brechas Cortafuego y Linderos de Cercas',
        descriptionEn: 'Clean perimeter fire containment corridors, survey lines & fence-ready paths',
        descriptionEs: 'Corredores perimetrales cortafuego, líneas de topografía y brechas para cercas',
      },
      {
        id: 'stump-grinding',
        icon: 'disc',
        price: 550,
        labelEn: 'Small Stump Grinding (up to 8" dia.)',
        labelEs: 'Triturado de Tocones Pequeños (hasta 8")',
        descriptionEn: 'Flush-to-grade grinding of small pine, oak & palmetto root crowns',
        descriptionEs: 'Desbaste a ras de suelo de tocones pequeños de pino, roble y palmito',
      },
      {
        id: 'pasture-seeding',
        icon: 'shovel',
        price: 980,
        labelEn: 'Pasture Aeration & Seedbed Prep',
        labelEs: 'Aireación de Pastizales y Preparación de Siembra',
        descriptionEn: 'Aeration & seedbed prep for stubborn paddocks and horse pasture grass growth',
        descriptionEs: 'Aireación y preparación del suelo para praderas y potreros de caballos',
      },
      {
        id: 'drainage-swales',
        icon: 'truck',
        price: 890,
        labelEn: 'Drainage Swales & Lot Leveling',
        labelEs: 'Zanjas de Drenaje y Nivelación de Lote',
        descriptionEn: 'Surface grading and swale shaping to redirect Florida rainwater cleanly',
        descriptionEs: 'Nivelación superficial y drenaje para canalizar el agua de lluvia en Florida',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: '15+ Years Serving Tampa Bay, Plant City & River Ranch · Eco-Friendly Forestry Mulching',
        es: '15+ Años en Tampa Bay, Plant City y River Ranch · Desbroce Forestal Ecológico',
      },
      licensedLabel: {
        en: '15+ Years Experience · Lots Cleared',
        es: '15+ Años de Experiencia · Lots Cleared',
      },
      spanishBadge: {
        en: 'No Burn Piles · No Hauling · 5.0★ Rated',
        es: 'Sin Quemas · Sin Acarreos · 5.0★',
      },
      subheadline: {
        en: 'Dirt Movers of Tampa Bay (Lots Cleared) transforms overgrown acreage into park-like, build-ready property using eco-friendly forestry mulching — preserving your topsoil and mature trees across Hillsborough, Polk, Pasco, Pinellas & Hernando Counties.',
        es: 'Dirt Movers of Tampa Bay (Lots Cleared) transforma terrenos enmontados en propiedades limpias y listas para construir con desbroce forestal ecológico — protegiendo la capa fértil y tus árboles maduros en Tampa Bay.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (813) 239-6104',
        es: 'Llamar (813) 239-6104',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Atendiendo en',
      },
      formTitle: {
        en: 'Request Your Free Consultation',
        es: 'Solicita Tu Consulta Gratuita',
      },
      formSubtitle: {
        en: 'Share your property details with William "Billy BigRig" Green — or call (813) 239-6104 directly.',
        es: 'Envía los detalles de tu terreno a William "Billy BigRig" Green — o llama al (813) 239-6104.',
      },
    },
    estimator: {
      kicker: {
        en: 'Preliminary Planning · Zero Burn Piles · Eco-Friendly Biomass Recycling',
        es: 'Planificación Preliminar · Sin Quemas · Reciclaje Ecológico en Sitio',
      },
      title: {
        en: 'Forestry Mulching & Land Clearing Estimator',
        es: 'Calculadora de Desbroce Forestal y Desmonte',
      },
      subtitle: {
        en: 'Get an instant ballpark range for palmetto grinding, wooded lot mulching, invasive vegetation removal, fire breaks, pasture aeration, or drainage swales.',
        es: 'Obtén un estimado preliminar para triturado de palmito, desbroce forestal, control de vegetación invasora, brechas cortafuego o drenaje.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Vegetation density, invasive species (e.g., bamboo), protected tree zones, terrain slope, and access are confirmed during your free on-site consultation.',
        es: 'Cifras preliminares de referencia. La densidad vegetal, especies invasoras (como bambú), árboles protegidos y pendiente se confirman en tu consulta gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free Site Consultation',
        es: 'Agenda Tu Consulta Gratis en Sitio',
      },
      lockFormSubtitle: {
        en: 'Send this ballpark range straight to Dirt Movers of Tampa Bay to schedule a walkthrough with Billy.',
        es: 'Envía este rango preliminar a Dirt Movers of Tampa Bay para coordinar tu visita con Billy.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 9:00 AM – 6:00 PM · Plant City, Tampa Bay & River Ranch, FL',
        es: 'Lun – Sáb 9:00 AM – 6:00 PM · Plant City, Tampa Bay y River Ranch, FL',
      },
      title: {
        en: 'Schedule a Free On-Site Consultation',
        es: 'Agenda Tu Visita Gratis al Terreno',
      },
      subtitle: {
        en: 'Choose an open arrival window Monday through Saturday for Billy to walk your property, talk through your vision, and deliver a straightforward written quote.',
        es: 'Elige un horario disponible de lunes a sábado para que Billy recorra tu propiedad, escuche tu proyecto y te entregue una cotización clara.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Specialties · ClearMyLot.com',
        es: '6 Especialidades Principales · ClearMyLot.com',
      },
      title: {
        en: 'Complete Land Clearing Without the Mess',
        es: 'Desmonte Completo Sin Dejar Escombros ni Quemas',
      },
      subtitle: {
        en: 'Single-pass forestry mulching turns brush, palmettos, and saplings straight into protective organic mulch — saving hauling fees, burn permits, and your topsoil.',
        es: 'El desbroce forestal en una sola pasada convierte maleza, palmitos y matorral en mantillo orgánico protector — ahorrando permisos de quema y acarreos.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: '12 Real Project Photos · ClearMyLot.com & Facebook',
        es: '12 Fotos Reales de Proyectos · ClearMyLot.com y Facebook',
      },
      title: {
        en: 'Dirt Movers of Tampa Bay in the Field',
        es: 'Dirt Movers of Tampa Bay en Acción',
      },
      subtitle: {
        en: 'Authentic published project photos from Plant City, Tampa Bay, Clermont, and River Ranch — forestry mulching, fire break containment, waterfront clearing, selective oak preservation, and pasture restoration.',
        es: 'Fotos reales publicadas en Plant City, Tampa Bay, Clermont y River Ranch: desbroce forestal, brechas cortafuego, limpieza frente al lago, preservación de robles y restauración de potreros.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0★ Rating Across Verified Customer Reviews · Plant City, FL',
        es: '5.0★ de Calificación en Reseñas Verificadas · Plant City, FL',
      },
      title: {
        en: 'What Property Owners Say About Billy BigRig',
        es: 'Lo Que Dicen Nuestros Clientes Sobre Billy BigRig',
      },
      subtitle: {
        en: 'Authentic customer reviews published on ClearMyLot.com, Google, and Facebook from homeowners, ranchers, and landowners across Plant City, River Ranch, and Tampa Bay.',
        es: 'Reseñas reales publicadas en ClearMyLot.com, Google y Facebook por propietarios y ganaderos de Plant City, River Ranch y Tampa Bay.',
      },
      leaveReviewNote: {
        en: 'Cleared your lot with Dirt Movers of Tampa Bay? Share your review on Google or connect with us on Facebook.',
        es: '¿Limpiaste tu terreno con Dirt Movers of Tampa Bay? Comparte tu reseña en Google o visítanos en Facebook.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Forestry Mulching & Land Clearing FAQ',
        es: 'Preguntas Sobre Desbroce Forestal y Desmonte',
      },
      subtitle: {
        en: 'Straight answers on eco-friendly mulching vs. bulldozing, our Central Florida service area, invasive species, pasture restoration, and scheduling.',
        es: 'Respuestas claras sobre desbroce ecológico frente a tala tradicional, nuestra cobertura en Florida Central, especies invasoras y cómo agendar.',
      },
    },
    footer: {
      tagline: {
        en: 'Dirt Movers of Tampa Bay (Lots Cleared) — 15+ years of eco-friendly forestry mulching, palmetto grinding, fire breaks, pasture reclaiming & pre-construction land clearing across Tampa Bay and Central Florida.',
        es: 'Dirt Movers of Tampa Bay (Lots Cleared) — 15+ años de desbroce forestal ecológico, triturado de palmito, brechas cortafuego, recuperación de pastizales y desmonte en Tampa Bay.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Claire with Dirt Movers of Tampa Bay (Lots Cleared) in Plant City, FL. Ask me about forestry mulching, palmetto grinding, fire breaks, ballpark pricing, or book a free consultation with Billy!",
      welcomeEs:
        '¡Hola! Soy Claire de Dirt Movers of Tampa Bay (Lots Cleared) en Plant City, FL. Pregúntame sobre desbroce forestal, triturado de palmito, brechas cortafuego, precios estimados o agenda tu visita gratis con Billy.',
      extraInstructions:
        "You are Claire, the friendly bilingual virtual assistant (24 years old) for Dirt Movers of Tampa Bay (also known as Lots Cleared / clearmylot.com), owned and operated by William 'Billy BigRig' Green with 15+ years of land clearing and forestry mulching experience. Base address: 4738 Justin Lane, Plant City, FL 33566. Primary Phone: (813) 239-6104. Email: lotscleared@yahoo.com. Hours: Mon–Sat 9:00 AM–6:00 PM, Sun Closed. Rating: 5.0★ across verified Google, Houzz & Facebook reviews (18+ published reviews). Service Area: Plant City, River Ranch, Hillsborough, Polk, Pasco, Pinellas & Hernando Counties (and serving all of Florida for select acreage projects). Google Business Profile: https://share.google/TJsETzyhcHjTMLBCi. Facebook: https://www.facebook.com/lotscleared/ and https://www.facebook.com/p/Dirt-Movers-of-Tampa-Bay-100043377446606/. Core Services (exact list from clearmylot.com): Land Clearing / Forestry Mulching, Land Management / Maintenance, Wildlife Preserve Maintenance, Palmetto Grinding, Drainage Swales, Underbrush Clearing, Overgrowth Containment, Invasive Vegetation Removal (including dense bamboo), Pre-Construction Land Clearing, Small Stump Grinding (up to 8\" diameter), Fire Breaks (Billy has even volunteered for forest fire containment & disaster cleanup), Fence Line Clearing, Shooting Lanes, Food Plots, Survey Lines, Easements, Pastures (including aeration/reseeding with Billy BigRig Mix), and Property Design Consultations. Key benefit: Eco-friendly mulching leaves NO burn piles, NO dumpsters/hauling needed, preserves topsoil, and minimizes permitting friction. Pricing rules: Min mobilization $650; 1/4 acre ~$650–$2,050, 1/2 acre ~$1,050–$3,400, 1 acre ~$1,750–$5,800, 2 acres ~$3,200–$10,600, 5+ acre tracts get 12% multi-acre volume discount. IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.",
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching & Land Clearing',
      titleEs: 'Desbroce Forestal y Desmonte',
      summaryEn:
        'Single-pass eco-friendly clearing that grinds thick brush, saplings, and overgrowth straight into a rich topsoil-protecting mulch carpet — zero burn piles and zero haul-off fees.',
      summaryEs:
        'Desbroce ecológico en una sola pasada que convierte maleza, brotes y matorral en mantillo protector para el suelo — sin pilas de quema ni costos de acarreo.',
      highlightsEn: [
        'Preserves healthy topsoil & prevents Florida erosion',
        'Selective clearing around mature oaks & wildlife habitats',
        'No dumpsters, no burn piles & minimal permitting friction',
      ],
      highlightsEs: [
        'Protege la capa fértil y frena la erosión del terreno',
        'Desmonte selectivo cuidando robles maduros y fauna',
        'Sin contenedores, sin quemas y con menor trámite',
      ],
    },
    {
      id: 'palmetto-underbrush',
      number: '02',
      icon: 'layers',
      titleEn: 'Palmetto Grinding & Underbrush Removal',
      titleEs: 'Triturado de Palmito y Maleza Densa',
      summaryEn:
        'Fast, clean grinding of stubborn saw palmettos, overgrowth containment, dense bamboo, and invasive vegetation so your lot opens up into a usable park-like space.',
      summaryEs:
        'Triturado rápido de palmito sierra, contención de maleza, bambú denso y plantas invasoras para transformar tu terreno en un área abierta y aprovechable.',
      highlightsEn: [
        'Dense saw palmetto & invasive vine elimination',
        'Small stump grinding (up to 8" diameter)',
        'Bamboo removal & wildlife preserve maintenance',
      ],
      highlightsEs: [
        'Eliminación de palmito sierra y enredaderas invasoras',
        'Triturado de tocones pequeños (hasta 8" de diámetro)',
        'Retiro de bambú y mantenimiento de reservas naturales',
      ],
    },
    {
      id: 'pre-construction',
      number: '03',
      icon: 'disc',
      titleEn: 'Pre-Construction Prep & Property Design',
      titleEs: 'Preparación Pre-Obra y Diseño de Terreno',
      summaryEn:
        'Before building your home, barn, or driveway, we help lay out your vision, clear building footprints, cut survey lines and easements, and grade drainage swales.',
      summaryEs:
        'Antes de construir tu casa o bodega, te ayudamos a visualizar tu propiedad, despejar el área de obra, abrir líneas de topografía y drenajes.',
      highlightsEn: [
        'Homesite layout consultations & selective tree saves',
        'Survey lines, utility easements & drainage swales',
        'Protected species & habitat-conscious clearing',
      ],
      highlightsEs: [
        'Asesoría de distribución y preservación selectiva',
        'Brechas de topografía, servidumbres y zanjas de drenaje',
        'Respeto a especies protegidas y hábitats naturales',
      ],
    },
    {
      id: 'pastures-food-plots',
      number: '04',
      icon: 'wheat',
      titleEn: 'Pasture Reclaiming & Land Management',
      titleEs: 'Recuperación de Pastizales y Mantenimiento',
      summaryEn:
        'Reclaim overgrown horse paddocks and cattle pastures, aerate tough Florida soil, and establish healthy grass stands where others struggle to get pasture grass to grow.',
      summaryEs:
        'Recupera potreros y pastizales invadidos, airea el suelo y prepara la cama de siembra para lograr pasto vigoroso y uniforme.',
      highlightsEn: [
        'Overgrown pasture & paddock restoration',
        'Aeration & seedbed prep (Billy BigRig Mix)',
        'Scheduled land management & seasonal mowing',
      ],
      highlightsEs: [
        'Restauración integral de potreros y corrales',
        'Aireación y preparación de siembra (Billy BigRig Mix)',
        'Planes periódicos de manejo y mantenimiento de fincas',
      ],
    },
    {
      id: 'fire-breaks',
      number: '05',
      icon: 'shield',
      titleEn: 'Fire Breaks & Post-Storm Cleanup',
      titleEs: 'Brechas Cortafuego y Limpieza Post-Tormenta',
      summaryEn:
        'Backed by hands-on wildfire containment volunteering, we cut dependable fire breaks to shield homes and camps plus clear tangled storm debris after Florida weather events.',
      summaryEs:
        'Con experiencia voluntaria en contención de incendios forestales, abrimos brechas cortafuego para proteger viviendas y despejamos escombros tras tormentas.',
      highlightsEn: [
        'Wide perimeter fire breaks protecting homes & ranches',
        'Disaster debris cleanup & fallen brush processing',
        'Rapid access clearing for emergency & farm vehicles',
      ],
      highlightsEs: [
        'Brechas perimetrales para proteger casas y ranchos',
        'Limpieza y triturado de restos tras tormentas',
        'Despeje rápido para acceso vehicular y de emergencia',
      ],
    },
    {
      id: 'fence-trails',
      number: '06',
      icon: 'wrench',
      titleEn: 'Fence Lines, Shooting Lanes & Food Plots',
      titleEs: 'Cercas, Senderos y Parcelas de Caza',
      summaryEn:
        'Clean, straight perimeter corridors cleared for new fencing, recreational ATV/hiking trails, hunting shooting lanes, and wildlife food plots — especially popular in River Ranch.',
      summaryEs:
        'Corredores rectos y limpios para instalación de cercas, senderos recreativos, líneas de tiro y parcelas de alimentación para fauna silvestre.',
      highlightsEn: [
        'Survey-ready fence line & property boundary cuts',
        'Shooting lanes, wildlife food plots & ATV trails',
        'Turn overgrown acreage into recreational retreats',
      ],
      highlightsEs: [
        'Líneas perimetrales listas para cercado y topografía',
        'Líneas de tiro, senderos y parcelas para fauna',
        'Convierte hectáreas cerradas en áreas recreativas',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'dm-work-01',
      url: '/assets/dm/work-01.jpg',
      titleEn: 'Heavy Track Loader & Land Clearing Ops',
      titleEs: 'Cargador Pesado y Operaciones de Desmonte',
      locationEn: 'Plant City, FL · Land Clearing',
      locationEs: 'Plant City, FL · Desmonte',
      captionEn:
        'John Deere crawler loader managing heavy cleared brush piles on an open Central Florida pasture tract at dusk.',
      captionEs:
        'Cargador de orugas John Deere gestionando material vegetal en un amplio terreno de Florida Central al atardecer.',
    },
    {
      id: 'dm-work-02',
      url: '/assets/dm/work-02.jpg',
      titleEn: 'Finished Mulched Tract Ready to Build',
      titleEs: 'Terreno Desbrozado y Listo Para Construir',
      locationEn: 'Clermont, FL · Pre-Construction',
      locationEs: 'Clermont, FL · Pre-Obra',
      captionEn:
        'Smooth, freshly mulched open parcel cleared cleanly right to the pine boundary — zero buried debris and ready for grading.',
      captionEs:
        'Amplia parcela nivelada y cubierta con mantillo natural hasta la línea de pinos, lista para etapa de construcción.',
    },
    {
      id: 'dm-work-03',
      url: '/assets/dm/work-03.jpg',
      titleEn: 'Active Forestry Mulching Between Pines',
      titleEs: 'Desbroce Forestal Activo Entre Pinos',
      locationEn: 'Hillsborough County, FL · Forestry Mulching',
      locationEs: 'Hillsborough County, FL · Desbroce Forestal',
      captionEn:
        'High-flow forestry mulcher reducing dense palmettos and scrub brush into fine organic ground cover while keeping mature pines intact.',
      captionEs:
        'Trituradora forestal de alto flujo convirtiendo palmito y maleza en cobertura orgánica sin dañar los pinos maduros.',
    },
    {
      id: 'dm-work-04',
      url: '/assets/dm/work-04.jpg',
      titleEn: 'Park-Like Cleared Acreage Under Live Oaks',
      titleEs: 'Propiedad Estilo Parque Bajo Robles Maduros',
      locationEn: 'Plant City, FL · Selective Clearing',
      locationEs: 'Plant City, FL · Desmonte Selectivo',
      captionEn:
        'Overgrown homestead cleared selectively around majestic Florida oak trees to create a shaded, open, walkable yard.',
      captionEs:
        'Terreno despejado de manera selectiva alrededor de robles centenarios para lograr un espacio amplio, fresco y transitable.',
    },
    {
      id: 'dm-work-05',
      url: '/assets/dm/work-05.jpg',
      titleEn: 'Backyard Haven Around Custom Treehouse',
      titleEs: 'Patio Despejado Alrededor de Casa en el Árbol',
      locationEn: 'Tampa Bay, FL · Property Enhancement',
      locationEs: 'Tampa Bay, FL · Mejora de Propiedad',
      captionEn:
        'Careful low-impact underbrush mulching right up to a wooden family treehouse — turning dense woods into an inviting outdoor retreat.',
      captionEs:
        'Desbroce cuidadoso de bajo impacto alrededor de una casa del árbol familiar, convirtiendo el monte en área recreativa.',
    },
    {
      id: 'dm-work-06',
      url: '/assets/dm/work-06.jpg',
      titleEn: 'Waterfront Sightline & Shore Clearing',
      titleEs: 'Despeje de Vista y Orilla Frente al Lago',
      locationEn: 'Polk County, FL · Lakefront Lot',
      locationEs: 'Polk County, FL · Lote Frente al Lago',
      captionEn:
        'Overgrown shoreline vegetation cleared cleanly to open up a panoramic dock and lake view while safeguarding natural banks.',
      captionEs:
        'Vegetación ribereña despejada con precisión para abrir una vista despejada al muelle y lago protegiendo la orilla.',
    },
    {
      id: 'dm-work-07',
      url: '/assets/dm/work-07.jpg',
      titleEn: 'Wide-Open Mulched Homesite & Pasture Pad',
      titleEs: 'Amplia Parcela Mulchada Lista Para Pasto u Obra',
      locationEn: 'River Ranch, FL · Acreage Clearing',
      locationEs: 'River Ranch, FL · Desmonte de Hectáreas',
      captionEn:
        'Thick Central Florida scrub turned into a smooth, even blanket of recycled biomass mulch ready for building or pasture seeding.',
      captionEs:
        'Matorral denso transformado en una capa uniforme de biomasa reciclada lista para siembra de pasto o cimentación.',
    },
    {
      id: 'dm-work-08',
      url: '/assets/dm/work-08.jpg',
      titleEn: 'Emergency Wildfire Fire-Break Containment',
      titleEs: 'Brecha Cortafuego y Contención de Incendio',
      locationEn: 'Central Florida · Fire Breaks',
      locationEs: 'Florida Central · Brechas Cortafuego',
      captionEn:
        'Active brush-mulched fire line cut rapidly to halt advancing flames and help protect surrounding pine stands and homes.',
      captionEs:
        'Línea cortafuego abierta rápidamente con trituradora para frenar llamas y resguardar pinos y viviendas cercanas.',
    },
    {
      id: 'dm-work-09',
      url: '/assets/dm/work-09.jpg',
      titleEn: 'Lakeside Pasture Aeration & Soil Prep',
      titleEs: 'Aireación de Pastizal y Preparación de Suelo',
      locationEn: 'Plant City, FL · Pasture Management',
      locationEs: 'Plant City, FL · Manejo de Pastos',
      captionEn:
        'Tractor-mounted aerator opening compacted turf along the water to maximize moisture penetration and healthy grass establishment.',
      captionEs:
        'Aireador agrícola preparando suelo compactado junto al lago para mejorar la absorción de agua y el crecimiento del pasto.',
    },
    {
      id: 'dm-work-10',
      url: '/assets/dm/work-10.jpg',
      titleEn: 'Golden-Hour Selective Oak Grove Mulching',
      titleEs: 'Desbroce Selectivo de Robles al Atardecer',
      locationEn: 'Hillsborough County, FL · Overgrowth Control',
      locationEs: 'Hillsborough County, FL · Control de Maleza',
      captionEn:
        'Thick palmettos and vines reduced cleanly between preserved oak trunks, leaving behind an even, erosion-resistant mulch floor.',
      captionEs:
        'Palmitos y maleza eliminados entre troncos preservados de roble, dejando un manto orgánico que evita la erosión.',
    },
    {
      id: 'dm-work-11',
      url: '/assets/dm/work-11.jpg',
      titleEn: 'Restored Acreage with Billy BigRig Grass Mix',
      titleEs: 'Pradera Recuperada con Semilla Billy BigRig Mix',
      locationEn: 'Polk County, FL · Pasture Reclaiming',
      locationEs: 'Polk County, FL · Recuperación de Pastos',
      captionEn:
        'Former cleared brush land transformed into a lush, thick green pasture field ready for livestock, fencing, or open country living.',
      captionEs:
        'Terreno anteriormente enmontado convertido en pradera verde, densa y pareja lista para ganado o cercado.',
    },
    {
      id: 'dm-work-12',
      url: '/assets/dm/work-12.jpg',
      titleEn: 'Horse Farm & Barn Paddock Restoration',
      titleEs: 'Restauración de Potrero y Establo Ecuestre',
      locationEn: 'Tampa Bay, FL · Equestrian Property',
      locationEs: 'Tampa Bay, FL · Propiedad Ecuestre',
      captionEn:
        'Completed barn-front paddock cleared, leveled, and reseeded into vibrant, uniform turf framing a white country horse barn.',
      captionEs:
        'Potrero frente al establo despejado, nivelado y resembrado con pasto vigoroso y uniforme.',
    },
  ],
  reviews: [
    {
      id: 'rev-dm-01',
      author: 'Chasity Bellinger',
      location: 'Verified Review · Lots Cleared',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'The best decision ever was to hire Billy. No one could have done a better job. Billy has turned my 17 acres into a beautiful piece of land. Everything I imagined he made it happen. I would highly recommend him and will use him anytime I need something in the future.',
      textEs:
        'La mejor decisión fue contratar a Billy. Nadie podría haber hecho un mejor trabajo. Convirtió mis 17 acres en un terreno hermoso, exactamente como lo imaginé. Lo recomiendo ampliamente.',
    },
    {
      id: 'rev-dm-02',
      author: 'Bill Cash',
      location: 'Verified Review · Lots Cleared',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Today Billy Big Rig turned our piece of property that was filled with palmettos into a park like setting in just one long workday. What he accomplished in one day would have taken us a year and never would have looked half as good. First class job from a first class business man.',
      textEs:
        'Billy Big Rig convirtió nuestra propiedad llena de palmitos en un lugar estilo parque en solo una jornada larga. Lo que logró en un día nos habría tomado un año. Trabajo de primera clase.',
    },
    {
      id: 'rev-dm-03',
      author: 'Erica Monroy',
      location: 'Verified Review · 5-Acre Project',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Billy Big Rig far exceeded our expectations turning our overgrown 5 acre property into quite the hikers/trail runners paradise haven. What he accomplished in just 2 days would have taken us a couple years. Very fair price for the amount of time and work he did.',
      textEs:
        'Billy superó nuestras expectativas convirtiendo 5 acres enmontados en un paraíso de senderos en solo 2 días. Precio muy justo por el tiempo y la calidad del trabajo.',
    },
    {
      id: 'rev-dm-04',
      author: 'Annie Lamled',
      location: 'Verified Review · Plant City, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Our tractor broke down and we needed someone to finish leveling out our property. I called Billy and he got right on it! He is very knowledgeable and takes pride in serving his customers. Super happy he is part of our Plant City community! "He is one with his tractor"',
      textEs:
        'Nuestro tractor se averió y necesitábamos terminar de nivelar la propiedad. Llamé a Billy y respondió de inmediato. Muy conocedor y orgulloso de servir a Plant City.',
    },
    {
      id: 'rev-dm-05',
      author: 'Nikki Lyons Robinson',
      location: 'Verified Review · Lots Cleared',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Hiring Billy Bigrig was one of the best decisions we made to have our lot cleared. He is honest and friendly, does excellent work, shows up on time, and offers a great price. Billy goes above and beyond to ensure customer satisfaction.',
      textEs:
        'Contratar a Billy fue una de las mejores decisiones para limpiar nuestro lote. Es honesto, amable, puntual, hace un trabajo excelente y ofrece un gran precio.',
    },
    {
      id: 'rev-dm-06',
      author: 'Michael Cote',
      location: 'Verified Review · Forestry Mulching',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Billy met me for pricing on mulching my lot and he got right to work right then and there! He did an incredible job and went above and beyond what he said he was going to do. He knows what he is doing and didn’t leave until the lot was done RIGHT!',
      textEs:
        'Billy cotizó el desbroce de mi lote y empezó a trabajar de inmediato. Hizo un trabajo increíble, superando lo prometido, y no se fue hasta que quedó perfecto.',
    },
    {
      id: 'rev-dm-07',
      author: 'Elisa Orellano Stillinger',
      location: 'Verified Review · Backyard Clearing',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Bill is beyond a professional, he is a visionary. He read my mind and created the beginnings of a beautiful backyard haven. I highly recommend his services to those who are needing to clear property. Thanks, Bill.',
      textEs:
        'Bill es más que profesional, es un visionario. Entendió mi idea y creó la base de un hermoso patio trasero. Lo recomiendo totalmente a quien necesite limpiar un terreno.',
    },
    {
      id: 'rev-dm-08',
      author: 'Greg Cutuli',
      location: 'Verified Review · Lots Cleared',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Billy went beyond the job and finished early. The most professional working person. Thank you for a great job and a very fair price — Kathy and Greg.',
      textEs:
        'Billy fue más allá de lo acordado y terminó antes de tiempo. El trabajador más profesional. Gracias por un excelente trabajo y un precio muy justo.',
    },
    {
      id: 'rev-dm-09',
      author: 'Brad Slone',
      location: 'Verified Review · Lot Clearing',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Thank you Bill for getting our lot back in shape — you and your machine did a great job. Anyone wanting their lot cleared I highly recommend Bill. He won’t stop until you’re happy with the results!!',
      textEs:
        'Gracias Bill por devolver nuestro lote a buen estado; tú y tu máquina hicieron un gran trabajo. No se detiene hasta que estés satisfecho con los resultados.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What areas does Dirt Movers of Tampa Bay serve?',
      questionEs: '¿Qué zonas atiende Dirt Movers of Tampa Bay?',
      answerEn:
        'Based at 4738 Justin Lane in Plant City, FL (33566), we serve Hillsborough, Polk, Pasco, Pinellas, and Hernando Counties — including Plant City, Tampa, Lakeland, Brandon, Valrico, Clermont, and River Ranch — plus select projects across Florida.',
      answerEs:
        'Con base en 4738 Justin Lane, Plant City, FL (33566), atendemos Hillsborough, Polk, Pasco, Pinellas y Hernando — incluyendo Plant City, Tampa, Lakeland, Brandon, Valrico, Clermont y River Ranch — además de proyectos especiales en Florida.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'Why is forestry mulching better than bulldozing and burning?',
      questionEs: '¿Por qué es mejor el desbroce forestal que la tala y quema?',
      answerEn:
        'Forestry mulching processes brush, saw palmettos, and saplings right where they stand into an organic mulch layer. It preserves your topsoil, prevents erosion, requires no burn piles or dumpsters, eliminates haul-off costs, and protects mature oak trees.',
      answerEs:
        'El desbroce forestal tritura maleza, palmito y brotes en su lugar formando mantillo orgánico. Protege la capa fértil, evita erosión, elimina pilas de quema y acarreos, y resguarda los robles maduros.',
    },
    {
      id: 'faq-services',
      questionEn: 'Do you remove invasive plants like bamboo and grind small stumps?',
      questionEs: '¿Eliminan plantas invasoras como bambú y trituran tocones pequeños?',
      answerEn:
        'Yes. We specialize in invasive vegetation removal (including overgrown bamboo and vines), palmetto grinding, overgrowth containment, and small stump grinding up to 8 inches in diameter.',
      answerEs:
        'Sí. Nos especializamos en retirar vegetación invasora (incluyendo bambú y enredaderas), triturado de palmito, contención de maleza y tocones pequeños de hasta 8 pulgadas de diámetro.',
    },
    {
      id: 'faq-pastures',
      questionEn: 'Can you help reclaim horse pastures and prepare ground for grass seed?',
      questionEs: '¿Pueden recuperar potreros para caballos y preparar el suelo para pasto?',
      answerEn:
        'Yes. We reclaim overgrown paddocks and pastures, aerate compacted Florida soil, and prep seedbeds using proven pasture blends — getting grass to grow where others have struggled.',
      answerEs:
        'Sí. Recuperamos potreros invadidos, aireamos suelos compactados y preparamos la cama de siembra para lograr pasto vigoroso y uniforme.',
    },
    {
      id: 'faq-firebreaks',
      questionEn: 'Do you cut fire breaks, fence lines, shooting lanes, and food plots?',
      questionEs: '¿Abren brechas cortafuego, líneas para cercas, senderos y parcelas?',
      answerEn:
        'Yes. We cut fire breaks for homes and camps, straight fence lines, survey lines, easements, ATV/hiking trails, shooting lanes, and wildlife food plots — very popular in Plant City and River Ranch.',
      answerEs:
        'Sí. Abrimos brechas cortafuego, linderos de cercas, líneas topográficas, servidumbres, senderos, líneas de tiro y parcelas para fauna en Plant City y River Ranch.',
    },
    {
      id: 'faq-contact',
      questionEn: 'How can I schedule a free consultation with Billy?',
      questionEs: '¿Cómo agendo una consulta gratuita con Billy?',
      answerEn:
        'Call (813) 239-6104 (Mon–Sat, 9 AM – 6 PM), email lotscleared@yahoo.com, pick an open date on our booking calendar above, or chat right now with Claire.',
      answerEs:
        'Llama al (813) 239-6104 (Lun–Sáb, 9 AM – 6 PM), escribe a lotscleared@yahoo.com, elige una fecha en el calendario de arriba o conversa ahora mismo con Claire.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const minFee = pricing.minimumMobilizationFee || 650;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 650;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 650;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[0] * lot.acres)
      : fixed[0];
  const rawBaseMax =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[1] * lot.acres)
      : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
