import { Product } from "@/types/product";
import { Locale } from "@/lib/i18n";

export interface LocalizedProduct {
  name: string;
  shortDescription: string;
  description: string;
  presentation: string;
  characteristics: string[];
  care: string[];
}

/**
 * Devuelve los campos de texto de un producto en el idioma indicado.
 * Si falta la traducción al inglés de algún campo, usa el texto en
 * español como respaldo (para que nunca quede un hueco vacío).
 */
export function localizeProduct(product: Product, locale: Locale): LocalizedProduct {
  if (locale === "es") {
    return {
      name: product.name,
      shortDescription: product.shortDescription,
      description: product.description,
      presentation: product.presentation,
      characteristics: product.characteristics,
      care: product.care,
    };
  }

  return {
    name: product.nameEn ?? product.name,
    shortDescription: product.shortDescriptionEn ?? product.shortDescription,
    description: product.descriptionEn ?? product.description,
    presentation: product.presentationEn ?? product.presentation,
    characteristics: product.characteristicsEn ?? product.characteristics,
    care: product.careEn ?? product.care,
  };
}
