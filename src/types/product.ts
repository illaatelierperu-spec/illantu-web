export interface Product {
  slug: string;
  name: string;
  category: "alpaca" | "cuy" | "oso" | "leon" | "llavero";
  shortDescription: string;
  description: string;
  presentation: string; // texto breve de presentación de la pieza (sin afirmar historia no verificable)
  characteristics: string[];
  material: string[];
  care: string[];
  price: number;
  currency: "PEN" | "USD";
  size?: string;
  images: string[];
  stock: number;
  featured?: boolean;

  // Campos en inglés (opcionales). Si faltan, se usa el texto en español como respaldo.
  nameEn?: string;
  shortDescriptionEn?: string;
  descriptionEn?: string;
  presentationEn?: string;
  characteristicsEn?: string[];
  careEn?: string[];
}
