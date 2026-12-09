/**
 * Referanslar: şimdilik boş. Kayıt eklendiğinde "hazırlanıyor" alanı
 * otomatik olarak logo ızgarasına dönüşür.
 */
export interface Reference {
  name: string;
  /** public/ altındaki logo, ör: 'referanslar/ornek.svg' */
  logo?: string;
  url?: string;
}

export const references: Reference[] = [];
