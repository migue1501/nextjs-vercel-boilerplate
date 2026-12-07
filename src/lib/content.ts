export type Lang = "es" | "en";

export const LANGS: Lang[] = ["es", "en"];

export const SITE = {
  name: "NSAT Computers",
  domain: "nsatcomputers.infinityfreeapp.com",
  url: "https://nsatwebdesign.vercel.app",
  portfolio: "https://nsat-portfolio.vercel.app",
  mainSite: "https://nsatcomputers.infinityfreeapp.com",
  whatsapp: "https://wa.me/584123591181",
  phone: "+58 412-3591181",
  phoneHref: "tel:+584123591181",
  email: "nsatcomputers@gmail.com",
  address: "Porlamar, Nueva Esparta, Venezuela",
  hours: {
    es: "Lunes a viernes: 8:00 a 17:00 · Sábados: 8:00 a 12:00",
    en: "Monday to Friday: 8:00 to 17:00 · Saturdays: 8:00 to 12:00",
  },
};

/* ------------------------------------------------------------------ */
/*  Imágenes (Pixabay — descargadas y re-hospedadas en /public/images) */
/* ------------------------------------------------------------------ */
export const IMAGES = {
  hero: { src: "/images/hero-code.jpg", alt: "Código en pantalla", credit: "by Pexels via Pixabay" },
  coding: { src: "/images/coding-macbook.jpg", alt: "Programando en un MacBook", credit: "by StockSnap via Pixabay" },
  tecnico: { src: "/images/tecnico.jpg", alt: "Técnico reparando un equipo", credit: "by JESHOOTS-com via Pixabay" },
  servidores: { src: "/images/servidores.jpg", alt: "Servidores y red", credit: "by Tho-Ge via Pixabay" },
  escritorio: { src: "/images/escritorio.jpg", alt: "Espacio de trabajo", credit: "by lukasbieri via Pixabay" },
  ingeniero: { src: "/images/ingeniero.jpg", alt: "Ingeniero trabajando", credit: "by This_is_Engineering via Pixabay" },
} as const;

export const STACK = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP",
  "Framer Motion", "WordPress", "Vercel", "Node.js", "REST APIs",
];

export const DEMOS = [
  { slug: "kinesis-studio", name: "Kinesis Studio", sector: { es: "Agencia de video", en: "Video agency" } },
  { slug: "velocita-auto", name: "Velocita Auto", sector: { es: "Concesionario premium", en: "Premium car dealer" } },
  { slug: "aura-belleza", name: "Aura Belleza", sector: { es: "Salón & Spa", en: "Salon & Spa" } },
  { slug: "meridian-brand", name: "Meridian Brand", sector: { es: "Agencia creativa", en: "Creative agency" } },
  { slug: "terra-arch", name: "Terra Arquitectura", sector: { es: "Arquitectura", en: "Architecture" } },
  { slug: "terravista-realty", name: "Terravista Realty", sector: { es: "Inmobiliaria", en: "Real estate" } },
  { slug: "eduardo-aloy", name: "Eduardo Aloy", sector: { es: "Cliente real", en: "Real client" } },
];

/* Seis destacadas (2 por categoría) que se muestran en la home.
   Sus demos en vivo viven en nsat-portfolio.vercel.app/demos/<slug>/. */
export const FEATURED = [
  {
    slug: "remodeling",
    name: "CasaNueva Remodelaciones",
    category: { es: "Construcción & Servicios", en: "Construction & Services" },
    desc: {
      es: "Reformas y remodelación con hero dividido, banda de datos animada y galería en mosaico. Tema oscuro pizarra con granate.",
      en: "Remodeling and renovations with a split hero, animated stats band and mosaic gallery. Dark slate theme with garnet.",
    },
    tags: ["HTML", "CSS", "JS"],
  },
  {
    slug: "restaurant",
    name: "Doña Elvira Cocina de Hogar",
    category: { es: "Gastronomía", en: "Gastronomy" },
    desc: {
      es: "Cocina tradicional con menú por pestañas y precios, marco dorado y tipografía serif editorial. Tema claro crema y vino.",
      en: "Home-style cooking with a tabbed menu and prices, golden frame and editorial serif type. Light cream and wine theme.",
    },
    tags: ["HTML", "CSS", "JS"],
  },
  {
    slug: "dental",
    name: "Clínica Sonrisa Clara",
    category: { es: "Salud & Bienestar", en: "Health & Wellness" },
    desc: {
      es: "Clínica dental con hero claro, servicios, testimonios, FAQ y formulario. Paleta turquesa y blanco.",
      en: "Dental clinic with a light hero, services, testimonials, FAQ and contact form. Turquoise and white palette.",
    },
    tags: ["HTML", "CSS", "JS"],
  },
  {
    slug: "pool",
    name: "AquaCheck Detectores",
    category: { es: "Construcción & Servicios", en: "Construction & Services" },
    desc: {
      es: "Detección de fugas de piscinas con franja de contadores animados, foto ancha con tarjeta y galería con leyendas. Tema claro aqua.",
      en: "Pool leak detection with an animated counters strip, wide photo with overlay card and captioned gallery. Light aqua theme.",
    },
    tags: ["HTML", "CSS", "JS"],
  },
  {
    slug: "gym",
    name: "Forja Fit Gym",
    category: { es: "Salud & Bienestar", en: "Health & Wellness" },
    desc: {
      es: "Gimnasio con hero asimétrico en diagonal, planes con precios y galería mosaico. Tema oscuro lima y negro.",
      en: "Gym with a diagonal asymmetric hero, priced plans and mosaic gallery. Dark lime and black theme.",
    },
    tags: ["HTML", "CSS", "JS"],
  },
  {
    slug: "software",
    name: "Nortec Software House",
    category: { es: "Corporativos", en: "Corporate" },
    desc: {
      es: "Software house con hero centrado, ventana de código mecanografiada y chips de tecnología. Tema oscuro índigo y cian.",
      en: "Software house with a centered hero, typed code window and tech chips. Dark indigo and cyan theme.",
    },
    tags: ["Next.js", "React", "JS"],
  },
];

export type Copy = (typeof COPY)["es"];

/** Service card — only the first one carries an outbound link. */
export type ServiceItem = {
  icon: string;
  title: string;
  text: string;
  link?: { label: string; href: string };
};

export const COPY = {
  es: {
    meta: {
      title: "Desarrollo Web Profesional",
      description:
        "NSAT Computers: sitios web rápidos, bilingües y modernos en Next.js — tiendas, portafolios y páginas corporativas en Porlamar, Nueva Esparta.",
    },
    nav: {
      servicios: "Servicios",
      proceso: "Proceso",
      portafolio: "Portafolio",
      nosotros: "Nosotros",
      faq: "FAQ",
      precios: "Precios",
      contacto: "Contacto",
      cta: "Cotizar",
      lang: "EN",
      langLabel: "Switch to English",
      menu: "Menú",
      close: "Cerrar",
    },
    hero: {
      badge: "Desarrollo web a medida",
      title1: "Tu negocio,",
      title2: "compilado",
      title3: "para crecer.",
      subtitle:
        "Diseñamos y desarrollamos sitios web modernos, rápidos y bilingües con Next.js: tiendas, portafolios y páginas que convierten. Porlamar, Nueva Esparta.",
      ctaPrimary: "Cotizar mi web",
      ctaSecondary: "Ver el portafolio",
      terminalTitle: "nsat — instalador",
      stats: [
        { value: "7", label: "demos en producción" },
        { value: "95+", label: "Lighthouse" },
        { value: "48h", label: "primera versión" },
        { value: "ES/EN", label: "100% bilingüe" },
      ],
      scroll: "Desliza",
    },
    marquee: { label: "Construido con" },
    services: {
      kicker: "// servicios",
      title: "Todo lo que tu web necesita",
      subtitle:
        "Desde la primera idea hasta el sitio en línea. Cada proyecto empieza con un alcance claro y una cotización sin sorpresas.",
      items: [
        {
          icon: "globe",
          title: "Desarrollo Web",
          text: "Sitios modernos en Next.js y WordPress: tiendas, portafolios, páginas corporativas e integraciones a medida.",
          link: { label: "Ver detalles", href: "https://nsatcomputers.infinityfreeapp.com/desarrollo-web/" },
        },
        { icon: "cart", title: "Tiendas online", text: "E-commerce con catálogo, carrito, pagos y envíos, listo para vender desde el primer día." },
        { icon: "search", title: "SEO y rendimiento", text: "Velocidad, posicionamiento técnico y datos estructurados para que te encuentren en Google." },
        { icon: "cpu", title: "Aplicaciones a medida", text: "Portales y paneles con bases de datos, usuarios y accesos seguros para tu operación." },
        { icon: "shield", title: "Mantenimiento web", text: "Actualizaciones, respaldos y mejoras periódicas para que tu sitio nunca caiga." },
        { icon: "spark", title: "Automatización", text: "Formularios, pagos y flujos automáticos que conectan tu web con tus procesos internos." },
      ] as ServiceItem[],
      credit: "Fotos: Pixabay",
    },
    process: {
      kicker: "// proceso",
      title: "Cómo trabajamos",
      subtitle: "Cuatro pasos, cero sorpresas. Siempre sabes qué sigue, cuánto cuesta y cuándo entrega.",
      steps: [
        { title: "Cuéntanos", text: "Nos escribes por WhatsApp o correo describiendo qué necesitas: tienda, portafolio, página de servicios o integración." },
        { title: "Propuesta", text: "Entendemos el uso, el público y el objetivo. Recibes alcance, tiempos y costo, sin compromiso." },
        { title: "Construcción", text: "Empezamos con una estructura base y revisamos juntos antes de seguir. Trabajas sobre un link de preview." },
        { title: "Entrega + soporte", text: "Publicamos el sitio con instrucciones para gestionarlo. Los cambios posteriores se coordinan por WhatsApp." },
      ],
    },
    why: {
      kicker: "// por qué nsat",
      title: "Trabajo claro, sin tecnicismos",
      subtitle: "Creemos que un buen trabajo no termina cuando el sitio se publica: termina cuando entiendes cómo funciona.",
      items: [
        { title: "Alcance honesto", text: "Antes de escribir una línea de código te explicamos las opciones y qué implica cada una, sin sorpresas." },
        { title: "Confidencialidad", text: "Accedemos solo a lo necesario y no conservamos copias de tus archivos o datos." },
        { title: "Respuesta ágil", text: "La primera versión llega en el menor tiempo posible, con un link de preview para que la revises." },
        { title: "Atención cercana", text: "Hogares, profesionales y empresas con el mismo nivel de cuidado, en español y en inglés." },
      ],
      imageAlt: "Espacio de trabajo de NSAT Computers",
    },
    portfolio: {
      kicker: "// portafolio",
      title: "Seis demos destacadas. Seis industrias.",
      subtitle:
        "Cada demo es una página completa y funcional corriendo en producción real sobre Vercel, con sus propias animaciones e imágenes royalty-free. Abre cualquier demo en vivo con un clic y recorre todo el catálogo en el portafolio.",
      cta: "Ver todo el portafolio",
      demo: "VER DEMO",
      note: "Incluye reformas, gastronomía, salud, gimnasio y software — más los proyectos Kinesis, Velocita, Aura, Meridian, Terra, Terravista y Eduardo Aloy.",
      built: "Construido con Next.js, Framer Motion y GSAP",
      imageAlt: "Código de un proyecto web",
    },
    about: {
      kicker: "// nosotros",
      title: "NSAT Computers",
      subtitle:
        "Equipo de desarrollo web e ingeniería informática con base en Porlamar, Nueva Esparta. Trabajamos con hogares, profesionales y empresas que necesitan una presencia en línea que funcione, sin complicaciones.",
      misionTitle: "Misión",
      mision: "Brindar desarrollo web confiable y accesible, combinando código claro, herramientas actuales y acompañamiento cercano.",
      visionTitle: "Visión",
      vision: "Ser la referencia local en desarrollo web para hogares y pequeñas empresas, reconocida por su transparencia y calidad.",
      valoresTitle: "Valores",
      valores: "Honestidad, responsabilidad, confidencialidad y respeto por el tiempo y el presupuesto de cada cliente.",
      bullets: [
        "Alcance claro antes de empezar.",
        "Cotización por escrito y sin sorpresas.",
        "Confidencialidad sobre archivos y datos.",
        "Buenas prácticas de velocidad y seguridad.",
        "Seguimiento después de la entrega.",
      ],
      imageAlt: "Ingeniero trabajando en un proyecto web",
    },
    faq: {
      kicker: "// faq",
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Cuánto tarda un sitio web?", a: "Una landing o página de servicios: entre 3 y 7 días. Un sitio completo con tienda o múltiples secciones: 2 a 3 semanas, según alcance y contenido." },
        { q: "¿Cuánto cuesta?", a: "Cada proyecto se cotiza según alcance, pero trabajamos con precios accesibles para pymes y profesionales independientes. Recibes alcance, tiempos y costo por escrito antes de autorizar." },
        { q: "¿El sitio queda en español e inglés?", a: "Sí. Todos los proyectos bilingües se entregan con las dos versiones completas, conmetadatos y URLs propias para cada idioma." },
        { q: "¿Dónde queda hospedado el sitio?", a: "Se despliega en Vercel, con HTTPS, dominio propio y CDN global. Puede ir a tu cuenta o a la nuestra según el plan de soporte." },
        { q: "¿Puedo editar el contenido yo mismo?", a: "Sí. Integramos un CMS o un sistema sencillo para que actualices textos e imágenes sin tocar código, y te dejamos instrucciones al entregar." },
        { q: "¿Ofrecen soporte después de la entrega?", a: "Sí. Coordinamos cambios, mantenimiento y mejoras por WhatsApp, de forma puntual o con plan periódico." },
        { q: "¿En qué tecnologías trabajan?", a: "Next.js y React para sitios modernos y rápidos, y WordPress cuando prefieres administrarlo tú mismo. Recomendamos la opción según tu caso." },
      ],
    },
    pricing: {
      kicker: "// precios",
      title: "Precios a partir de",
      subtitle:
        "Cada proyecto es distinto. Estos son los precios base de partida según el tipo de sitio; el alcance final define el costo exacto y recibes cotización por escrito antes de empezar.",
      plans: [
        {
          name: "Landing page",
          price: "$199",
          label: "desde",
          text: "Una página enfocada en vender un servicio o captar contactos: hero, propuesta, prueba social y contacto directo.",
          features: [
            "Una página, diseño a medida",
            "Versiones en español e inglés",
            "Formulario o botón de WhatsApp",
            "SEO técnico y alta velocidad",
            "Entrega en 3 a 7 días",
          ],
        },
        {
          name: "Página web",
          price: "$349",
          label: "desde",
          text: "Sitio corporativo de varias secciones: inicio, servicios, portafolio, nosotros, preguntas frecuentes y contacto.",
          features: [
            "Hasta 6 secciones",
            "Versiones en español e inglés",
            "Portafolio o galería de trabajos",
            "SEO técnico y datos estructurados",
            "Entrega en 1 a 2 semanas",
          ],
        },
        {
          name: "Tienda online (WooCommerce)",
          price: "$599",
          label: "desde",
          text: "Tienda con catálogo, carrito, pagos y envíos sobre WordPress y WooCommerce, lista para vender desde el primer día.",
          features: [
            "Catálogo y fichas de producto",
            "Carrito y pagos en línea",
            "Envíos y zonas de entrega",
            "Panel para gestionar pedidos",
            "Entrega en 2 a 3 semanas",
          ],
          highlight: true,
        },
        {
          name: "Tienda elaborada",
          price: "$999",
          label: "desde",
          text: "Tienda a medida con cinco secciones y funciones personalizadas: filtros, cuentas de usuario, integraciones y más.",
          features: [
            "Cinco secciones a medida",
            "Cuentas y perfiles de usuario",
            "Integraciones de pagos y envíos",
            "Panel de administración propio",
            "Soporte después de la entrega",
          ],
        },
      ],
      note:
        "Precios en dólares (USD), desde. Dominio, hosting e IVA no incluidos. La cotización final depende del alcance de cada proyecto.",
      cta: "Cotizar mi proyecto",
    },
    chat: {
      teaser:
        "Hola 👋 ¿En qué puedo ayudarte hoy? ¿Quieres saber los precios o cuánto cuesta una página web?",
      teaserCta: "Toca para chatear →",
      greet: "¡Hola! 👋 Soy el asistente de NSAT Web Design. Elige una opción o escribe tu pregunta.",
      placeholder: "Escribe tu mensaje…",
      send: "Enviar",
      close: "Cerrar chat",
      launch: "Abrir chat de NSAT Web Design",
      sub: "Respuesta inmediata",
      quick: [
        { id: "precios", label: "Ver precios" },
        { id: "servicios", label: "Servicios" },
        { id: "portafolio", label: "Portafolio" },
        { id: "contacto", label: "Hablar con un humano" },
      ],
      answers: {
        precios: {
          text: "Así empiezan nuestros precios: Landing page desde $199, Página web desde $349, Tienda WooCommerce desde $599 y Tienda elaborada desde $999. Cada proyecto es distinto y antes de empezar recibes tu cotización por escrito.",
          link: { href: "#precios", label: "Ver la sección de precios ↓", external: false },
        },
        servicios: {
          text: "Hacemos landings, páginas corporativas y tiendas online en WooCommerce: diseño a medida, en español e inglés, optimizadas para celular y listas para aparecer en Google.",
          link: { href: "#servicios", label: "Ver servicios ↓", external: false },
        },
        portafolio: {
          text: "Puedes ver demos reales que ya corren en producción en nuestro portafolio completo, con el catálogo entero y demos en vivo.",
          link: { href: "https://nsat-portfolio.vercel.app/es/portafolio", label: "Ver portafolio ↗", external: true },
        },
        contacto: {
          text: "Con gusto te atiende una persona real. Escríbenos por WhatsApp y respondemos lo antes posible (lunes a sábado).",
          link: {
            href: `${SITE.whatsapp}?text=${encodeURIComponent("Hola 👋 Vengo del chat de nsatwebdesign.vercel.app. Quiero una cotización para mi proyecto web.")}`,
            label: "Abrir WhatsApp ↗",
            external: true,
          },
        },
        default: {
          text: "No estoy seguro de entender 😅. Prueba con una de estas opciones:",
          showQuick: true,
        },
      },
      keywords: [
        { id: "precios", words: ["precio", "precios", "cuánto", "cuanto", "costo", "coste", "cotización", "cotizacion", "presupuesto", "cuesta", "sale", "barato"] },
        { id: "servicios", words: ["servicio", "servicios", "página", "pagina", "web", "sitio", "desarrollo", "tienda", "woo", "landing"] },
        { id: "portafolio", words: ["portafolio", "portfolio", "demos", "demo", "trabajos", "proyectos"] },
        { id: "contacto", words: ["contacto", "whatsapp", "humano", "persona", "hablar", "teléfono", "telefono", "ayuda"] },
      ],
    },
    contact: {
      kicker: "// contacto",
      title: "¿Empezamos tu proyecto?",
      subtitle: "Cuéntanos qué necesitas y te respondemos con propuesta, tiempo y costo. Sin compromiso.",
      form: {
        name: "Nombre",
        email: "Email",
        message: "Mensaje",
        messagePlaceholder: "Cuéntanos qué necesitas: tienda, portafolio, página de servicios…",
        submit: "Enviar mensaje",
        sending: "Enviando…",
        ok: "¡Recibido! Te contactamos pronto.",
        error: "No se pudo enviar. Escríbenos por WhatsApp.",
        whatsapp: "Escribir por WhatsApp",
      },
      infoTitle: "O directamente",
      hoursLabel: "Horario",
      addressLabel: "Ubicación",
      emailLabel: "Email",
      phoneLabel: "Teléfono",
      imageAlt: "Proyecto web de NSAT Computers",
    },
    footer: {
      tagline: "Desarrollo web, tiendas online, automatización y mantenimiento web para hogares y empresas.",
      linksTitle: "Enlaces",
      legalTitle: "Legal",
      servicesTitle: "Servicios",
      privacy: "Política de privacidad",
      terms: "Términos y condiciones",
      mainSite: "Sitio principal",
      portfolio: "NSAT Portfolios",
      rights: "Todos los derechos reservados.",
      made: "Hecho con Next.js y Vercel",
      langLink: "English version",
      credits: "Fotografías de Pixabay",
    },
    privacy: {
      title: "Política de privacidad",
      lead: "Cómo recopilamos, usamos y protegemos los datos de clientes y visitantes.",
      intro:
        "Esta política explica qué datos recopilamos cuando visitas este sitio o solicitas un servicio, para qué los usamos y cómo puedes ejercer tus derechos. Última actualización: octubre de 2026.",
      back: "Volver al inicio",
      sections: [
        {
          title: "Responsable del tratamiento",
          body: [
            "NSAT Computers, con domicilio en Porlamar, Nueva Esparta, Venezuela. Para consultas sobre privacidad puedes usar estos canales:",
            "Teléfono: +58 412-3591181 · Correo: nsatcomputers@gmail.com · Horario: lunes a viernes de 8:00 a 17:00 y sábados de 8:00 a 12:00.",
          ],
        },
        {
          title: "Datos que recopilamos",
          body: [
            "Datos de contacto que nos proporcionas: nombre, teléfono, correo y mensaje.",
            "Datos necesarios para una compra: dirección de entrega, datos de facturación y detalles del pedido.",
            "Datos técnicos del equipo cuando contratas un servicio, limitados a lo necesario para el diagnóstico.",
            "Datos de navegación técnicos generados por el servidor, como dirección IP, navegador y páginas visitadas.",
            "En este sitio, el formulario de contacto envía tu nombre, correo electrónico y mensaje a nuestro servidor mediante el proveedor de correo Resend, exclusivamente para responder tu consulta.",
          ],
        },
        {
          title: "Para qué los usamos",
          body: [
            "Responder consultas y cotizaciones.",
            "Prestar y dar seguimiento a servicios técnicos.",
            "Procesar pedidos, pagos y entregas de la tienda.",
            "Cumplir obligaciones legales y contables.",
            "Mejorar la seguridad y el funcionamiento del sitio.",
          ],
        },
        {
          title: "Base legal",
          body: [
            "Tratamos los datos con tu consentimiento al enviarnos una consulta, para ejecutar un contrato cuando compras o contratas un servicio, y para cumplir obligaciones legales aplicables.",
          ],
        },
        {
          title: "Cookies",
          body: [
            "El sitio puede usar cookies técnicas necesarias para su funcionamiento, como las que recuerdan tu idioma preferido o tu consentimiento de cookies.",
            "No utilizamos cookies de publicidad comportamental de terceros. Puedes bloquear o eliminar cookies desde tu navegador, aunque algunas funciones podrían dejar de funcionar.",
            "En el sitio principal de NSAT Computers, WordPress y WooCommerce emplean cookies técnicas de carrito y sesión. El aviso de cookies de ese sitio se gestiona con el plugin Complianz.",
          ],
        },
        {
          title: "Terceros",
          body: [
            "Podemos compartir datos con proveedores de alojamiento, pasarelas de pago, servicios de mensajería y transporte, únicamente para prestar el servicio.",
            "Este sitio utiliza Vercel para el alojamiento y Resend para el envío de correos de contacto.",
            "WhatsApp y Google Maps tienen sus propias políticas de privacidad cuando decides abrir sus enlaces.",
          ],
        },
        {
          title: "Conservación",
          body: [
            "Conservamos los datos de contacto mientras sean necesarios para atender la solicitud y los datos de compras durante el tiempo exigido por obligaciones fiscales y contables. La información técnica se conserva por periodos limitados.",
          ],
        },
        {
          title: "Seguridad",
          body: [
            "Aplicamos medidas razonables de seguridad técnica y organizativa para proteger la información. Ningún sistema es completamente infalible; si detectamos un incidente relevante, actuaremos para contenerlo y notificaremos cuando corresponda.",
          ],
        },
        {
          title: "Tus derechos",
          body: [
            "Puedes solicitar acceso, corrección, actualización o eliminación de tus datos, así como oponerte a determinados tratamientos.",
            "Escríbenos con el asunto “Privacidad” a nsatcomputers@gmail.com y verificaremos tu identidad antes de responder.",
          ],
        },
        {
          title: "Cambios",
          body: [
            "Podemos actualizar esta política para reflejar cambios legales o de funcionamiento. La fecha de la última actualización aparece al inicio de la página.",
          ],
        },
      ],
    },
  },

  en: {
    meta: {
      title: "Web Development",
      description:
        "NSAT Computers: fast, bilingual, modern websites built with Next.js — stores, portfolios and corporate pages in Porlamar, Nueva Esparta.",
    },
    nav: {
      servicios: "Services",
      proceso: "Process",
      portafolio: "Portfolio",
      nosotros: "About",
      faq: "FAQ",
      precios: "Pricing",
      contacto: "Contact",
      cta: "Get a quote",
      lang: "ES",
      langLabel: "Cambiar a español",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      badge: "Custom web development",
      title1: "Your business,",
      title2: "compiled",
      title3: "to grow.",
      subtitle:
        "We design and build modern, fast, bilingual websites with Next.js: stores, portfolios and pages that convert. Porlamar, Nueva Esparta.",
      ctaPrimary: "Get my quote",
      ctaSecondary: "See the portfolio",
      terminalTitle: "nsat — setup",
      stats: [
        { value: "7", label: "demos in production" },
        { value: "95+", label: "Lighthouse" },
        { value: "48h", label: "first version" },
        { value: "ES/EN", label: "fully bilingual" },
      ],
      scroll: "Scroll",
    },
    marquee: { label: "Built with" },
    services: {
      kicker: "// services",
      title: "Everything your website needs",
      subtitle:
        "From the first idea to the live site. Every project starts with clear scope and a surprise-free quote.",
      items: [
        {
          icon: "globe",
          title: "Web Development",
          text: "Modern sites in Next.js and WordPress: stores, portfolios, corporate pages and custom integrations.",
          link: { label: "See details", href: "https://nsatcomputers.infinityfreeapp.com/desarrollo-web/" },
        },
        { icon: "cart", title: "Online stores", text: "E-commerce with catalogue, cart, payments and shipping, ready to sell from day one." },
        { icon: "search", title: "SEO & performance", text: "Speed, technical SEO and structured data so people can find you on Google." },
        { icon: "cpu", title: "Custom apps", text: "Portals and dashboards with databases, user accounts and secure access for your operation." },
        { icon: "shield", title: "Web maintenance", text: "Updates, backups and periodic improvements so your site never goes down." },
        { icon: "spark", title: "Automation", text: "Forms, payments and automated flows that connect your site with your internal processes." },
      ] as ServiceItem[],
      credit: "Photos: Pixabay",
    },
    process: {
      kicker: "// process",
      title: "How we work",
      subtitle: "Four steps, zero surprises. You always know what's next, what it costs and when it ships.",
      steps: [
        { title: "Tell us", text: "Message us on WhatsApp or email describing what you need: a store, a portfolio, a services page or an integration." },
        { title: "Proposal", text: "We understand the use, the audience and the goal. You get scope, timeline and cost, with no strings attached." },
        { title: "Build", text: "We start from a base structure and review it together before moving on. You work on a live preview link." },
        { title: "Launch + support", text: "We publish the site with instructions to manage it. Later changes are coordinated over WhatsApp." },
      ],
    },
    why: {
      kicker: "// why nsat",
      title: "Clear work, no jargon",
      subtitle: "We believe a good job doesn't end when the site goes live: it ends when you understand how it works.",
      items: [
        { title: "Honest scope", text: "Before writing a single line of code we explain your options and what each one involves, with no surprises." },
        { title: "Confidentiality", text: "We access only what's needed and never keep copies of your files or data." },
        { title: "Fast response", text: "The first version arrives as quickly as possible, with a preview link for you to review." },
        { title: "Close attention", text: "Homes, professionals and businesses get the same level of care, in Spanish and in English." },
      ],
      imageAlt: "NSAT Computers workspace",
    },
    portfolio: {
      kicker: "// portfolio",
      title: "Six featured demos. Six industries.",
      subtitle:
        "Every demo is a complete, functional page running in real production on Vercel, with its own animations and royalty-free imagery. Open any live demo with one click and browse the full catalog on the portfolio.",
      cta: "View full portfolio",
      demo: "VIEW DEMO",
      note: "Includes remodeling, gastronomy, health, gym and software — plus the Kinesis, Velocita, Aura, Meridian, Terra, Terravista and Eduardo Aloy projects.",
      built: "Built with Next.js, Framer Motion and GSAP",
      imageAlt: "Code from a web project",
    },
    about: {
      kicker: "// about",
      title: "NSAT Computers",
      subtitle:
        "A web development and IT engineering team based in Porlamar, Nueva Esparta. We work with homes, professionals and businesses that need an online presence that works, without the hassle.",
      misionTitle: "Mission",
      mision: "Provide reliable and accessible web development, combining clean code, current tools and close guidance.",
      visionTitle: "Vision",
      vision: "To be the local reference in web development for homes and small businesses, recognised for transparency and quality.",
      valoresTitle: "Values",
      valores: "Honesty, responsibility, confidentiality and respect for every client's time and budget.",
      bullets: [
        "Clear scope before we start.",
        "A written quote with no surprises.",
        "Confidentiality over your files and data.",
        "Solid speed and security practices.",
        "Follow-up after launch.",
      ],
      imageAlt: "Engineer working on a web project",
    },
    faq: {
      kicker: "// faq",
      title: "Frequently asked questions",
      items: [
        { q: "How long does a website take?", a: "A landing or services page: 3 to 7 days. A full site with a store or multiple sections: 2 to 3 weeks, depending on scope and content." },
        { q: "How much does it cost?", a: "Every project is quoted based on scope, but we work with SMB-friendly prices. You get scope, timeline and cost in writing before authorising anything." },
        { q: "Does the site come in Spanish and English?", a: "Yes. Bilingual projects ship with both complete versions, plus metadata and their own URL for each language." },
        { q: "Where is the site hosted?", a: "It deploys on Vercel with HTTPS, a custom domain and a global CDN. It can live on your account or ours, depending on the support plan." },
        { q: "Can I edit the content myself?", a: "Yes. We integrate a CMS or a simple system so you can update text and images without touching code, and we leave instructions at handover." },
        { q: "Do you offer support after launch?", a: "Yes. We handle changes, maintenance and improvements over WhatsApp, either ad hoc or on a periodic plan." },
        { q: "Which technologies do you use?", a: "Next.js and React for modern, fast sites, and WordPress when you'd rather manage it yourself. We recommend the option that fits your case." },
      ],
    },
    pricing: {
      kicker: "// pricing",
      title: "Starting prices",
      subtitle:
        "Every project is different. These are the base starting prices by site type; the final scope defines the exact cost, and you get a written quote before we start.",
      plans: [
        {
          name: "Landing page",
          price: "$199",
          label: "from",
          text: "A single focused page built to sell a service or capture contacts: hero, offer, social proof and direct contact.",
          features: [
            "One page, custom design",
            "Spanish and English versions",
            "Contact form or WhatsApp button",
            "Technical SEO and high speed",
            "Delivered in 3 to 7 days",
          ],
        },
        {
          name: "Business website",
          price: "$349",
          label: "from",
          text: "A multi-section corporate site: home, services, portfolio, about, FAQ and contact.",
          features: [
            "Up to 6 sections",
            "Spanish and English versions",
            "Portfolio or gallery",
            "Technical SEO and structured data",
            "Delivered in 1 to 2 weeks",
          ],
        },
        {
          name: "Online store (WooCommerce)",
          price: "$599",
          label: "from",
          text: "A store with catalogue, cart, payments and shipping on WordPress and WooCommerce, ready to sell from day one.",
          features: [
            "Catalogue and product pages",
            "Cart and online payments",
            "Shipping and delivery zones",
            "Admin panel to manage orders",
            "Delivered in 2 to 3 weeks",
          ],
          highlight: true,
        },
        {
          name: "Custom store",
          price: "$999",
          label: "from",
          text: "A custom store with five sections and tailored features: filters, user accounts, integrations and more.",
          features: [
            "Five custom sections",
            "User accounts and profiles",
            "Payment and shipping integrations",
            "Own admin dashboard",
            "Post-launch support",
          ],
        },
      ],
      note:
        "Prices in US dollars (USD), starting from. Domain, hosting and taxes not included. The final quote depends on each project's scope.",
      cta: "Get my quote",
    },
    chat: {
      teaser:
        "Hi 👋 How can I help you today? Would you like to know the pricing or how much a website costs?",
      teaserCta: "Tap to chat →",
      greet: "Hi! 👋 I'm the NSAT Web Design assistant. Pick an option or type your question.",
      placeholder: "Type your message…",
      send: "Send",
      close: "Close chat",
      launch: "Open NSAT Web Design chat",
      sub: "Instant replies",
      quick: [
        { id: "precios", label: "See pricing" },
        { id: "servicios", label: "Services" },
        { id: "portafolio", label: "Portfolio" },
        { id: "contacto", label: "Talk to a human" },
      ],
      answers: {
        precios: {
          text: "Here's where our pricing starts: Landing page from $199, Business website from $349, WooCommerce store from $599 and Custom store from $999. Every project is different and you get a written quote before we start.",
          link: { href: "#precios", label: "See pricing section ↓", external: false },
        },
        servicios: {
          text: "We build landing pages, corporate sites and WooCommerce online stores: custom design, in Spanish and English, optimized for mobile and ready to rank on Google.",
          link: { href: "#servicios", label: "See services ↓", external: false },
        },
        portafolio: {
          text: "You can see real demos already running in production on our full portfolio, with the entire catalog and live demos.",
          link: { href: "https://nsat-portfolio.vercel.app/en/portafolio", label: "View portfolio ↗", external: true },
        },
        contacto: {
          text: "A real person will be happy to help. Message us on WhatsApp and we reply as soon as possible (Monday to Saturday).",
          link: {
            href: `${SITE.whatsapp}?text=${encodeURIComponent("Hi 👋 I came from the nsatwebdesign.vercel.app chat. I'd like a quote for my web project.")}`,
            label: "Open WhatsApp ↗",
            external: true,
          },
        },
        default: {
          text: "Not sure I understand 😅. Try one of these options:",
          showQuick: true,
        },
      },
      keywords: [
        { id: "precios", words: ["price", "pricing", "how much", "cost", "quote", "budget", "charge", "cheap"] },
        { id: "servicios", words: ["service", "services", "website", "web", "page", "site", "development", "store", "woo", "landing"] },
        { id: "portafolio", words: ["portfolio", "demos", "demo", "work", "projects"] },
        { id: "contacto", words: ["contact", "whatsapp", "human", "person", "talk", "phone", "help"] },
      ],
    },
    contact: {
      kicker: "// contact",
      title: "Shall we start your project?",
      subtitle: "Tell us what you need and we'll reply with a proposal, timeline and cost. No strings attached.",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        messagePlaceholder: "Tell us what you need: store, portfolio, services page…",
        submit: "Send message",
        sending: "Sending…",
        ok: "Got it! We'll be in touch soon.",
        error: "Couldn't send. Message us on WhatsApp instead.",
        whatsapp: "Chat on WhatsApp",
      },
      infoTitle: "Or straight to us",
      hoursLabel: "Hours",
      addressLabel: "Location",
      emailLabel: "Email",
      phoneLabel: "Phone",
      imageAlt: "NSAT Computers web project",
    },
    footer: {
      tagline: "Web development, online stores, automation and web maintenance for homes and businesses.",
      linksTitle: "Links",
      legalTitle: "Legal",
      servicesTitle: "Services",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      mainSite: "Main site",
      portfolio: "NSAT Portfolios",
      rights: "All rights reserved.",
      made: "Built with Next.js and Vercel",
      langLink: "Versión en español",
      credits: "Photography from Pixabay",
    },
    privacy: {
      title: "Privacy Policy",
      lead: "How we collect, use and protect client and visitor data.",
      intro:
        "This policy explains what data we collect when you visit this site or request a service, what we use it for and how you can exercise your rights. Last updated: October 2026.",
      back: "Back to home",
      sections: [
        {
          title: "Data controller",
          body: [
            "NSAT Computers, located in Porlamar, Nueva Esparta, Venezuela. For privacy enquiries you can use these channels:",
            "Phone: +58 412-3591181 · Email: nsatcomputers@gmail.com · Hours: Monday to Friday 8:00–17:00 and Saturday 8:00–12:00.",
          ],
        },
        {
          title: "Data we collect",
          body: [
            "Contact details you provide: name, phone, email and message.",
            "Data required for a purchase: delivery address, billing details and order information.",
            "Device data when you contract a service, limited to what is necessary for diagnosis.",
            "Technical navigation data generated by the server, such as IP address, browser and pages visited.",
            "On this site, the contact form sends your name, email and message to our server through the email provider Resend, solely to answer your enquiry.",
          ],
        },
        {
          title: "How we use it",
          body: [
            "To answer enquiries and quotes.",
            "To provide and follow up on technical services.",
            "To process orders, payments and store deliveries.",
            "To meet legal and accounting obligations.",
            "To improve the security and operation of the site.",
          ],
        },
        {
          title: "Legal basis",
          body: [
            "We process data with your consent when you send us an enquiry, to perform a contract when you buy or contract a service, and to comply with applicable legal obligations.",
          ],
        },
        {
          title: "Cookies",
          body: [
            "The site may use technical cookies required for its operation, such as remembering your preferred language or your cookie consent.",
            "We do not use third-party behavioural advertising cookies. You can block or delete cookies from your browser, although some features may stop working.",
            "On the main NSAT Computers site, WordPress and WooCommerce use technical cart and session cookies. That site's cookie notice is handled with the Complianz plugin.",
          ],
        },
        {
          title: "Third parties",
          body: [
            "We may share data with hosting providers, payment gateways, messaging and courier services, only in order to deliver the service.",
            "This site uses Vercel for hosting and Resend to deliver contact emails.",
            "WhatsApp and Google Maps have their own privacy policies when you choose to open their links.",
          ],
        },
        {
          title: "Retention",
          body: [
            "We keep contact data for as long as needed to handle the request, and purchase data for the period required by tax and accounting obligations. Technical information is kept for limited periods.",
          ],
        },
        {
          title: "Security",
          body: [
            "We apply reasonable technical and organisational security measures to protect the information. No system is completely infallible; if we detect a relevant incident we will act to contain it and notify where appropriate.",
          ],
        },
        {
          title: "Your rights",
          body: [
            "You may request access, correction, update or deletion of your data, as well as object to certain processing.",
            "Email us with the subject “Privacy” at nsatcomputers@gmail.com and we will verify your identity before replying.",
          ],
        },
        {
          title: "Changes",
          body: [
            "We may update this policy to reflect legal or operational changes. The date of the last update appears at the top of the page.",
          ],
        },
      ],
    },
  },
};

/**
 * Compile-time guard: `en` must expose exactly the same shape as `es`,
 * so a missing translation fails the build instead of shipping a hole.
 */
const _parity: Record<Lang, Copy> = COPY;
void _parity;

export function getCopy(lang: Lang): Copy {
  return COPY[lang];
}
