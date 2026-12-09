/**
 * Projeler: şimdilik boş. Bir kayıt eklendiğinde ana sayfa ve /projeler
 * sayfasındaki "hazırlanıyor" alanı otomatik olarak kartlara dönüşür.
 */
export interface Project {
  name: string;
  category: string;
  summary: { tr: string; en: string };
  /** public/ altındaki görsel, ör: 'projeler/ornek.webp' */
  image?: string;
  url?: string;
}

export const projects: Project[] = [];
