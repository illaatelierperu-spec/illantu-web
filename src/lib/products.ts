import { Product } from "@/types/product";

/**
 * Catálogo completo de ILLANTU.
 * Para agregar, editar o quitar productos: ver instrucciones en la Parte 3.
 * Precios en soles (PEN), a modo de referencia inicial — ajústalos libremente.
 * Los campos *En son la traducción al inglés (ver Parte 4 — sitio en inglés).
 */
export const products: Product[] = [
  {
    slug: "alpaca-10",
    name: "Alpaca artesanal 10 cm",
    category: "alpaca",
    shortDescription: "El tamaño ideal para un escritorio o una repisa pequeña.",
    description:
      "Una versión compacta de nuestra alpaca artesanal, pensada para espacios pequeños sin renunciar al detalle. Cada pieza conserva la misma atención en el vestido de fibra y el acabado en cuero que las de mayor tamaño.",
    presentation:
      "Una pieza pequeña, trabajada con el mismo cuidado que las de mayor tamaño.",
    characteristics: [
      "Estructura interna resistente",
      "Vestida a mano con fibra de alpaca",
      "Base en cuero natural",
      "Pieza única, con variaciones naturales del material",
    ],
    material: ["Cuero natural", "Fibra de alpaca"],
    care: [
      "Evitar exposición directa y prolongada al sol",
      "Limpiar en seco con un paño suave",
      "Mantener alejada de la humedad",
    ],
    price: 89,
    currency: "PEN",
    size: "10 cm",
    images: ["/images/productos/alpaca-10-1.jpg"],
    stock: 12,

    nameEn: "Handmade alpaca 10 cm",
    shortDescriptionEn: "The ideal size for a desk or a small shelf.",
    descriptionEn:
      "A compact version of our handmade alpaca, made for small spaces without giving up detail. Every piece keeps the same care in the fiber dressing and leather finish as our larger sizes.",
    presentationEn: "A small piece, worked with the same care as our larger ones.",
    characteristicsEn: [
      "Sturdy internal structure",
      "Hand-dressed in alpaca fiber",
      "Natural leather base",
      "One-of-a-kind piece, with natural material variations",
    ],
    careEn: [
      "Avoid direct, prolonged sunlight",
      "Dry-clean with a soft cloth",
      "Keep away from moisture",
    ],
  },
  {
    slug: "alpaca-15",
    name: "Alpaca artesanal 15 cm",
    category: "alpaca",
    shortDescription: "Un punto intermedio entre el detalle de escritorio y la pieza de exhibición.",
    description:
      "Con más presencia que la versión de 10 cm, esta alpaca artesanal funciona tanto como pieza individual como acompañada de otras figuras de la colección.",
    presentation: "Pensada para lucir bien sola o formando parte de un pequeño grupo.",
    characteristics: [
      "Estructura interna resistente",
      "Vestida a mano con fibra de alpaca",
      "Base en cuero natural",
      "Pieza única, con variaciones naturales del material",
    ],
    material: ["Cuero natural", "Fibra de alpaca"],
    care: [
      "Evitar exposición directa y prolongada al sol",
      "Limpiar en seco con un paño suave",
      "Mantener alejada de la humedad",
    ],
    price: 119,
    currency: "PEN",
    size: "15 cm",
    images: ["/images/productos/alpaca-15-1.jpg"],
    stock: 10,

    nameEn: "Handmade alpaca 15 cm",
    shortDescriptionEn: "A middle ground between a desk detail and a display piece.",
    descriptionEn:
      "With more presence than the 10 cm version, this handmade alpaca works well on its own or grouped with other pieces from the collection.",
    presentationEn: "Made to look good alone or as part of a small group.",
    characteristicsEn: [
      "Sturdy internal structure",
      "Hand-dressed in alpaca fiber",
      "Natural leather base",
      "One-of-a-kind piece, with natural material variations",
    ],
    careEn: [
      "Avoid direct, prolonged sunlight",
      "Dry-clean with a soft cloth",
      "Keep away from moisture",
    ],
  },
  {
    slug: "alpaca-23",
    name: "Alpaca artesanal 23 cm",
    category: "alpaca",
    shortDescription: "Tallada y vestida a mano, con la proporción justa para lucir sola sobre un estante.",
    description:
      "Nuestro tamaño más versátil: suficientemente grande para tener presencia propia, suficientemente compacto para cualquier espacio. Es la pieza que más eligen quienes buscan un primer objeto ILLANTU.",
    presentation:
      "Tallada y vestida a mano, con la proporción justa para lucir sola sobre un estante.",
    characteristics: [
      "Estructura interna resistente",
      "Vestida a mano con fibra de alpaca",
      "Base y detalles en cuero natural",
      "Pieza única, con variaciones naturales del material",
    ],
    material: ["Cuero natural", "Fibra de alpaca"],
    care: [
      "Evitar exposición directa y prolongada al sol",
      "Limpiar en seco con un paño suave",
      "Mantener alejada de la humedad",
    ],
    price: 149,
    currency: "PEN",
    size: "23 cm",
    images: ["/images/productos/alpaca-23-1.jpg"],
    stock: 8,
    featured: true,

    nameEn: "Handmade alpaca 23 cm",
    shortDescriptionEn: "Shaped and dressed by hand, sized just right to stand alone on a shelf.",
    descriptionEn:
      "Our most versatile size: big enough to have real presence, compact enough for any space. It's the piece most people choose as their first ILLANTU object.",
    presentationEn: "Shaped and dressed by hand, sized just right to stand alone on a shelf.",
    characteristicsEn: [
      "Sturdy internal structure",
      "Hand-dressed in alpaca fiber",
      "Natural leather base and details",
      "One-of-a-kind piece, with natural material variations",
    ],
    careEn: [
      "Avoid direct, prolonged sunlight",
      "Dry-clean with a soft cloth",
      "Keep away from moisture",
    ],
  },
  {
    slug: "alpaca-32",
    name: "Alpaca artesanal 32 cm",
    category: "alpaca",
    shortDescription: "Nuestra pieza de mayor formato, pensada como objeto de exhibición.",
    description:
      "La versión de mayor tamaño de nuestra alpaca artesanal. Por sus dimensiones, requiere más horas de trabajo manual y suele reservarse como pieza central de una repisa o escritorio.",
    presentation: "Una pieza de mayor formato, pensada como objeto de exhibición.",
    characteristics: [
      "Estructura interna reforzada",
      "Vestida a mano con fibra de alpaca",
      "Base y detalles en cuero natural",
      "Pieza única, con variaciones naturales del material",
    ],
    material: ["Cuero natural", "Fibra de alpaca"],
    care: [
      "Evitar exposición directa y prolongada al sol",
      "Limpiar en seco con un paño suave",
      "Mantener alejada de la humedad",
    ],
    price: 219,
    currency: "PEN",
    size: "32 cm",
    images: ["/images/productos/alpaca-32-1.jpg"],
    stock: 4,

    nameEn: "Handmade alpaca 32 cm",
    shortDescriptionEn: "Our largest piece, made to be a display object.",
    descriptionEn:
      "The largest size of our handmade alpaca. Given its scale, it takes more hours of manual work and is usually reserved as the centerpiece of a shelf or desk.",
    presentationEn: "A larger-format piece, made to be a display object.",
    characteristicsEn: [
      "Reinforced internal structure",
      "Hand-dressed in alpaca fiber",
      "Natural leather base and details",
      "One-of-a-kind piece, with natural material variations",
    ],
    careEn: [
      "Avoid direct, prolonged sunlight",
      "Dry-clean with a soft cloth",
      "Keep away from moisture",
    ],
  },
  {
    slug: "cuy-pequeno",
    name: "Cuy artesanal pequeño",
    category: "cuy",
    shortDescription: "Una figura entrañable en formato reducido.",
    description:
      "Una pieza pequeña con carácter propio. Su tamaño la hace ideal como detalle de regalo o como primera pieza de la colección de cuyes artesanales.",
    presentation: "Una pieza pequeña, con el mismo cuidado en el acabado que el resto de la colección.",
    characteristics: [
      "Estructura interna resistente",
      "Vestido a mano con fibra de alpaca",
      "Base en cuero natural",
    ],
    material: ["Cuero natural", "Fibra de alpaca"],
    care: [
      "Evitar exposición directa y prolongada al sol",
      "Limpiar en seco con un paño suave",
      "Mantener alejada de la humedad",
    ],
    price: 89,
    currency: "PEN",
    images: ["/images/productos/cuy-pequeno-1.jpg"],
    stock: 9,

    nameEn: "Small handmade guinea pig",
    shortDescriptionEn: "An endearing figure in a small format.",
    descriptionEn:
      "A small piece with character of its own. Its size makes it ideal as a gift detail or as a first piece from the guinea pig collection.",
    presentationEn: "A small piece, finished with the same care as the rest of the collection.",
    characteristicsEn: [
      "Sturdy internal structure",
      "Hand-dressed in alpaca fiber",
      "Natural leather base",
    ],
    careEn: [
      "Avoid direct, prolonged sunlight",
      "Dry-clean with a soft cloth",
      "Keep away from moisture",
    ],
  },
  {
    slug: "cuy-mediano",
    name: "Cuy artesanal mediano",
    category: "cuy",
    shortDescription: "Una pieza entrañable, trabajada con el mismo cuidado que las figuras de mayor tamaño.",
    description:
      "Con más volumen que la versión pequeña, este cuy artesanal conserva la expresión y el detalle que caracterizan a toda la colección.",
    presentation: "Una pieza entrañable, trabajada con el mismo cuidado que las figuras de mayor tamaño.",
    characteristics: [
      "Estructura interna resistente",
      "Vestido a mano con fibra de alpaca",
      "Base en cuero natural",
    ],
    material: ["Cuero natural", "Fibra de alpaca"],
    care: [
      "Evitar exposición directa y prolongada al sol",
      "Limpiar en seco con un paño suave",
      "Mantener alejada de la humedad",
    ],
    price: 119,
    currency: "PEN",
    images: ["/images/productos/cuy-mediano-1.jpg"],
    stock: 5,
    featured: true,

    nameEn: "Medium handmade guinea pig",
    shortDescriptionEn: "An endearing piece, made with the same care as our larger figures.",
    descriptionEn:
      "With more volume than the small version, this handmade guinea pig keeps the expression and detail that define the whole collection.",
    presentationEn: "An endearing piece, made with the same care as our larger figures.",
    characteristicsEn: [
      "Sturdy internal structure",
      "Hand-dressed in alpaca fiber",
      "Natural leather base",
    ],
    careEn: [
      "Avoid direct, prolonged sunlight",
      "Dry-clean with a soft cloth",
      "Keep away from moisture",
    ],
  },
  {
    slug: "oso-artesanal",
    name: "Oso artesanal",
    category: "oso",
    shortDescription: "Volumen generoso y textura suave, pensado para acompañar durante años.",
    description:
      "Una de nuestras piezas de mayor volumen. El oso artesanal combina una base sólida en cuero con un vestido completo en fibra de alpaca, logrando una textura especialmente suave al tacto.",
    presentation: "Volumen generoso y textura suave, pensado para acompañar durante años.",
    characteristics: [
      "Estructura interna reforzada",
      "Vestido completo en fibra de alpaca",
      "Base y detalles en cuero natural",
    ],
    material: ["Cuero natural", "Fibra de alpaca"],
    care: [
      "Evitar exposición directa y prolongada al sol",
      "Limpiar en seco con un paño suave",
      "Mantener alejada de la humedad",
    ],
    price: 179,
    currency: "PEN",
    images: ["/images/productos/oso-1.jpg"],
    stock: 4,
    featured: true,

    nameEn: "Handmade bear",
    shortDescriptionEn: "Generous volume and a soft texture, made to last for years.",
    descriptionEn:
      "One of our largest pieces by volume. The handmade bear combines a solid leather base with a full alpaca fiber coat, giving it an especially soft texture to the touch.",
    presentationEn: "Generous volume and a soft texture, made to last for years.",
    characteristicsEn: [
      "Reinforced internal structure",
      "Fully dressed in alpaca fiber",
      "Natural leather base and details",
    ],
    careEn: [
      "Avoid direct, prolonged sunlight",
      "Dry-clean with a soft cloth",
      "Keep away from moisture",
    ],
  },
  {
    slug: "leon-artesanal",
    name: "León artesanal",
    category: "leon",
    shortDescription: "Una pieza de carácter, con una melena trabajada a mano hebra por hebra.",
    description:
      "El león artesanal es una de nuestras piezas más elaboradas: la melena se trabaja a mano, hebra por hebra, lo que hace que cada unidad tenga variaciones propias.",
    presentation: "Una pieza de carácter, con una melena trabajada a mano hebra por hebra.",
    characteristics: [
      "Estructura interna reforzada",
      "Melena trabajada a mano en fibra de alpaca",
      "Base y detalles en cuero natural",
    ],
    material: ["Cuero natural", "Fibra de alpaca"],
    care: [
      "Evitar exposición directa y prolongada al sol",
      "Limpiar en seco con un paño suave",
      "Mantener alejada de la humedad",
    ],
    price: 199,
    currency: "PEN",
    images: ["/images/productos/leon-1.jpg"],
    stock: 3,

    nameEn: "Handmade lion",
    shortDescriptionEn: "A characterful piece, with a mane worked by hand strand by strand.",
    descriptionEn:
      "The handmade lion is one of our most elaborate pieces: the mane is worked by hand, strand by strand, which means every unit has its own variations.",
    presentationEn: "A characterful piece, with a mane worked by hand strand by strand.",
    characteristicsEn: [
      "Reinforced internal structure",
      "Hand-worked mane in alpaca fiber",
      "Natural leather base and details",
    ],
    careEn: [
      "Avoid direct, prolonged sunlight",
      "Dry-clean with a soft cloth",
      "Keep away from moisture",
    ],
  },
  {
    slug: "llavero-alpaca-suri",
    name: "Llavero cabeza de alpaca suri",
    category: "llavero",
    shortDescription: "El detalle diario: una pieza pequeña con el mismo estándar de manufactura.",
    description:
      "Un llavero pensado para el uso diario, con la cabeza de una alpaca suri trabajada en fibra sobre una base de cuero natural. Un buen punto de entrada a la manufactura ILLANTU.",
    presentation: "El detalle diario: una pieza pequeña con el mismo estándar de manufactura.",
    characteristics: [
      "Argolla metálica resistente",
      "Cabeza trabajada en fibra de alpaca suri",
      "Base en cuero natural",
    ],
    material: ["Cuero natural", "Fibra de alpaca suri"],
    care: [
      "Evitar exposición directa y prolongada al sol",
      "Limpiar en seco con un paño suave",
      "Evitar el contacto prolongado con agua",
    ],
    price: 59,
    currency: "PEN",
    images: ["/images/productos/llavero-1.jpg"],
    stock: 20,
    featured: true,

    nameEn: "Suri alpaca head keychain",
    shortDescriptionEn: "The everyday detail: a small piece with the same manufacturing standard.",
    descriptionEn:
      "A keychain made for daily use, with a suri alpaca head worked in fiber over a natural leather base. A great entry point into ILLANTU's craftsmanship.",
    presentationEn: "The everyday detail: a small piece with the same manufacturing standard.",
    characteristicsEn: [
      "Sturdy metal ring",
      "Head worked in suri alpaca fiber",
      "Natural leather base",
    ],
    careEn: [
      "Avoid direct, prolonged sunlight",
      "Dry-clean with a soft cloth",
      "Avoid prolonged contact with water",
    ],
  },
];

export const featuredProducts: Product[] = products.filter((p) => p.featured);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, limit);
}

export const CATEGORIES: { value: Product["category"]; label: string; labelEn: string }[] = [
  { value: "alpaca", label: "Alpacas", labelEn: "Alpacas" },
  { value: "cuy", label: "Cuyes", labelEn: "Guinea pigs" },
  { value: "oso", label: "Osos", labelEn: "Bears" },
  { value: "leon", label: "Leones", labelEn: "Lions" },
  { value: "llavero", label: "Llaveros", labelEn: "Keychains" },
];
