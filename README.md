# Galaxy's Code

Galaxy's Code yazılım stüdyosunun kurumsal web sitesi. Astro ile statik olarak üretilir, Türkçe ve İngilizce.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/
npm run check    # tip denetimi
```

## Düzenlenecek yerler

| Ne | Nerede |
| --- | --- |
| E-posta, telefon, WhatsApp, form adresi, sosyal medya | `src/data/site.ts` |
| Projeler ve detay sayfaları | `src/data/projects.ts`, görseller `public/projeler/` |
| Referanslar (şimdilik boş) | `src/data/references.ts` |
| Metinler ve hizmetler (TR/EN) | `src/i18n.ts` |
| Blog yazıları | `src/content/blog/*.md` |
| Renkler | `src/styles/global.css` (`:root`) |


## Yayın

`SITE=https://alanadi.com npm run build` ile derleyin, `dist/` klasörünü yayınlayın. Alt dizin için `BASE=/alt-dizin` ekleyin.
