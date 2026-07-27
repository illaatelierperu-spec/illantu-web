export type Locale = "es" | "en";

/** Antepone /en a una ruta cuando el idioma activo es inglés. */
export function localeHref(locale: Locale, path: string): string {
  if (locale === "en") {
    return path === "/" ? "/en" : `/en${path}`;
  }
  return path;
}

export const dictionary = {
  es: {
    nav: {
      productos: "Productos",
      sobreNosotros: "Sobre nosotros",
      proceso: "Proceso artesanal",
      faq: "Preguntas frecuentes",
      contacto: "Contacto",
      carrito: "Ver carrito de compras",
      abrirMenu: "Abrir menú",
      cerrarMenu: "Cerrar menú",
    },
    footer: {
      tagline:
        "Piezas artesanales en cuero natural y fibra de alpaca, inspiradas en Cusco. Producción limitada, hecha a mano.",
      tienda: "Tienda",
      todosProductos: "Todos los productos",
      alpacas: "Alpacas",
      cuyes: "Cuyes",
      llaveros: "Llaveros",
      compania: "Compañía",
      envios: "Envíos internacionales",
      contacto: "Contacto",
      whatsapp: "WhatsApp",
      correo: "Correo",
      derechos: "Todos los derechos reservados.",
      privacidad: "Privacidad",
      terminos: "Términos",
    },
    hero: {
      eyebrow: "Cuero natural · Fibra de alpaca · Cusco",
      titleA: "Piezas que se hacen",
      titleEm: "una a una",
      subtitle:
        "Trabajamos junto a artesanos peruanos, con cuero natural y fibra de alpaca, para hacer menos productos y hacerlos mejor.",
      ctaPrimary: "Ver colección",
      ctaSecondary: "Nuestro proceso",
    },
    historia: {
      eyebrow: "Nuestra historia",
      title: "Somos pocos, a propósito.",
      p1: "ILLANTU nace de un grupo pequeño que decidió trabajar de cerca con artesanos peruanos, en lugar de crecer rápido. Elegimos el cuero natural y la fibra de alpaca porque son materiales que exigen tiempo, y ese tiempo se nota en cada pieza.",
      p2: "No perseguimos el catálogo más grande. Preferimos hacer menos y que cada objeto tenga una razón para existir: sostenerse bien, envejecer bien, acompañar por años.",
      p3: "Queremos que la artesanía inspirada en Cusco llegue a más manos, en Perú y fuera de él. Ese es el camino que estamos construyendo.",
    },
    destacados: {
      eyebrow: "Colección",
      title: "Piezas destacadas",
      verTodo: "Ver todo el catálogo",
    },
    porQueElegirnos: {
      eyebrow: "Por qué elegirnos",
      title: "Lo que no cambia, pieza tras pieza.",
      razones: [
        { title: "Hecho a mano", text: "Cada pieza pasa por manos de artesanos, no por una línea de producción." },
        { title: "Materiales naturales", text: "Cuero natural y fibra de alpaca, elegidos por su calidad y durabilidad." },
        { title: "Producción limitada", text: "Hacemos lotes pequeños. Cuando se agota una pieza, toma tiempo reponerla." },
        { title: "Diseño exclusivo", text: "Formas pensadas para durar en el tiempo, no para seguir una tendencia." },
        { title: "Envíos internacionales", text: "Preparamos cada pedido para que llegue bien, aquí y fuera de Perú." },
        { title: "Compra segura", text: "Un proceso de compra simple y claro, de principio a fin." },
      ],
    },
    proceso: {
      eyebrow: "Proceso artesanal",
      title: "De la materia prima a tus manos.",
      pasos: [
        { n: "Selección", title: "Elegir el material", text: "Cuero natural y fibra de alpaca, revisados antes de empezar cualquier pieza." },
        { n: "Oficio", title: "Trabajo artesanal", text: "Cada figura se corta, arma y viste a mano, sin moldes en serie." },
        { n: "Revisión", title: "Control de calidad", text: "Revisamos costuras, acabados y proporciones antes de aprobar una pieza." },
        { n: "Empaque", title: "Empaque y envío", text: "Preparamos cada pedido para que el viaje no le quite valor a la pieza." },
      ],
    },
    opiniones: {
      eyebrow: "Opiniones",
      title: "Lo que dicen quienes ya tienen una pieza.",
      items: [
        { nombre: "Camila R.", lugar: "Lima, Perú", pais: "🇵🇪", texto: "Tengo la alpaca de 23 cm sobre mi escritorio y todavía me sorprende el acabado del cuero. Se nota que no es una pieza hecha en serie." },
        { nombre: "Daniel M.", lugar: "Toronto, Canadá", pais: "🇨🇦", texto: "Llegó bien empacada y en el tiempo que me dijeron, con todo y aduana. La textura de la fibra de alpaca es increíble al tacto, mejor de lo que esperaba por las fotos." },
        { nombre: "Sofía V.", lugar: "Madrid, España", pais: "🇪🇸", texto: "La compré como regalo de cumpleaños y terminé quedándome con una para mí. El cuy mediano tiene una expresión que enamora, vale cada euro que pagué en envío." },
        { nombre: "Emily K.", lugar: "Austin, Estados Unidos", pais: "🇺🇸", texto: "Pedí la alpaca de 32 cm como pieza central para el estante de mi sala. El detalle de las costuras de cerca fue lo que me convenció, se nota que alguien la hizo a mano de verdad." },
        { nombre: "Lukas B.", lugar: "Berlín, Alemania", pais: "🇩🇪", texto: "El llavero de alpaca suri lo uso a diario desde hace meses y el cuero ha envejecido bien, no se ve maltratado. Voy a pedir el oso artesanal para mi próximo regalo." },
      ],
    },
    cta: {
      title: "Una pieza menos común, para un lugar que lo merece.",
      subtitle: "Producción limitada. Cuando se agota, toma tiempo volver a tenerla.",
      button: "Ver colección completa",
    },
    productActions: {
      comprarAhora: "Comprar ahora",
      anadirCarrito: "Añadir al carrito",
      anadido: "Añadido",
      agotado: "Esta pieza está agotada por el momento. Escríbenos si quieres que te avisemos cuando vuelva.",
    },
    pagos: {
      titulo: "Métodos de pago disponibles",
    },
    productCard: {
      ultimasPiezas: "Últimas piezas",
    },
    categoryFilter: {
      todas: "Todas",
    },
  },
  en: {
    nav: {
      productos: "Shop",
      sobreNosotros: "About us",
      proceso: "Our craft",
      faq: "FAQ",
      contacto: "Contact",
      carrito: "View shopping cart",
      abrirMenu: "Open menu",
      cerrarMenu: "Close menu",
    },
    footer: {
      tagline:
        "Handmade pieces in natural leather and alpaca fiber, inspired by Cusco. Limited production, made by hand.",
      tienda: "Shop",
      todosProductos: "All products",
      alpacas: "Alpacas",
      cuyes: "Guinea pigs",
      llaveros: "Keychains",
      compania: "Company",
      envios: "International shipping",
      contacto: "Contact",
      whatsapp: "WhatsApp",
      correo: "Email",
      derechos: "All rights reserved.",
      privacidad: "Privacy",
      terminos: "Terms",
    },
    hero: {
      eyebrow: "Natural leather · Alpaca fiber · Cusco",
      titleA: "Pieces made",
      titleEm: "one at a time",
      subtitle:
        "We work closely with Peruvian artisans, using natural leather and alpaca fiber, to make fewer products and make them better.",
      ctaPrimary: "View collection",
      ctaSecondary: "Our process",
    },
    historia: {
      eyebrow: "Our story",
      title: "We're a small team, on purpose.",
      p1: "ILLANTU began with a small group who chose to work closely with Peruvian artisans, instead of growing fast. We chose natural leather and alpaca fiber because they're materials that demand time — and that time shows in every piece.",
      p2: "We're not chasing the biggest catalog. We'd rather make less, and make sure every object has a reason to exist: holding up well, aging well, staying with you for years.",
      p3: "We want craftsmanship inspired by Cusco to reach more hands, in Peru and beyond. That's the path we're building.",
    },
    destacados: {
      eyebrow: "Collection",
      title: "Featured pieces",
      verTodo: "View full catalog",
    },
    porQueElegirnos: {
      eyebrow: "Why choose us",
      title: "What stays the same, piece after piece.",
      razones: [
        { title: "Handmade", text: "Every piece passes through an artisan's hands, not a production line." },
        { title: "Natural materials", text: "Natural leather and alpaca fiber, chosen for quality and durability." },
        { title: "Limited production", text: "We make small batches. Once a piece sells out, it takes time to restock." },
        { title: "Exclusive design", text: "Shapes built to last, not to chase a trend." },
        { title: "International shipping", text: "We prepare every order to arrive well, in Peru and abroad." },
        { title: "Secure checkout", text: "A simple, clear buying process, start to finish." },
      ],
    },
    proceso: {
      eyebrow: "Our craft",
      title: "From raw material to your hands.",
      pasos: [
        { n: "Selection", title: "Choosing the material", text: "Natural leather and alpaca fiber, checked before any piece begins." },
        { n: "Craft", title: "Handmade work", text: "Every figure is cut, built, and dressed by hand — no assembly-line molds." },
        { n: "Review", title: "Quality control", text: "We check stitching, finish, and proportions before approving a piece." },
        { n: "Packing", title: "Packing and shipping", text: "We prepare every order so the journey doesn't take away from the piece." },
      ],
    },
    opiniones: {
      eyebrow: "Reviews",
      title: "What people say once they own a piece.",
      items: [
        { nombre: "Camila R.", lugar: "Lima, Peru", pais: "🇵🇪", texto: "I have the 23 cm alpaca on my desk and the leather finish still surprises me. You can tell it's not mass-produced." },
        { nombre: "Daniel M.", lugar: "Toronto, Canada", pais: "🇨🇦", texto: "Arrived well packed and right on the timeline they gave me, customs included. The alpaca fiber texture is incredible to the touch, better than I expected from the photos." },
        { nombre: "Sofía V.", lugar: "Madrid, Spain", pais: "🇪🇸", texto: "I bought it as a birthday gift and ended up keeping one for myself. The medium guinea pig has an expression that just wins you over — worth every euro in shipping." },
        { nombre: "Emily K.", lugar: "Austin, United States", pais: "🇺🇸", texto: "Ordered the 32 cm alpaca as a centerpiece for my living room shelf. The stitching detail up close is what sold me — you can tell someone actually made it by hand." },
        { nombre: "Lukas B.", lugar: "Berlin, Germany", pais: "🇩🇪", texto: "I've used the suri alpaca keychain daily for months and the leather has aged well, no signs of wear. Getting the handmade bear for my next gift." },
      ],
    },
    cta: {
      title: "An uncommon piece, for a place that deserves it.",
      subtitle: "Limited production. Once it sells out, it takes time to bring it back.",
      button: "View full collection",
    },
    productActions: {
      comprarAhora: "Buy now",
      anadirCarrito: "Add to cart",
      anadido: "Added",
      agotado: "This piece is currently sold out. Message us if you'd like to be notified when it's back.",
    },
    pagos: {
      titulo: "Available payment methods",
    },
    productCard: {
      ultimasPiezas: "Almost gone",
    },
    categoryFilter: {
      todas: "All",
    },
  },
} as const;

export function t(locale: Locale) {
  return dictionary[locale];
}
