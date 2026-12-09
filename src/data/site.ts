/**
 * Firma bilgileri: yayına almadan önce doldurun.
 * Boş bırakılan alanlar sitede hiç gösterilmez.
 */
export const mapUrl = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

export const site = {
  name: "Galaxy's Code",
  email: 'info@galaxyscode.com',
  phone: '0543 622 19 07',
  /** Ülke koduyla, yalnızca rakam. Ör: 905xxxxxxxxx */
  whatsapp: '',
  address: 'Zeytinköy Mahallesi, Barbaros Bulvarı No: 40B, Denizli',
  /** Formspree, Web3Forms vb. JSON POST kabul eden bir adres. */
  formEndpoint: '',
  social: { x: '', instagram: '', linkedin: '', github: '' },
};
