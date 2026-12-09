/**
 * Projeler. Her kayıt ana sayfada ve /projeler sayfasında kart, /projeler/<slug>
 * adresinde detay sayfası olur. Liste boşsa "hazırlanıyor" alanı gösterilir.
 *
 * Görseller public/projeler/<slug>/ altındadır ve uzantısız yazılır:
 *   masaüstü → <ad>.webp (1440 px) ve <ad>-sm.webp (800 px), 16:10
 *   mobil    → <ad>.webp (520 px), 430:932
 */
import type { Lang } from '../i18n';

type Text = Record<Lang, string>;
interface Shot { src: string; alt: Text; caption: Text }
interface Item { icon: string; t: string; d: string }
interface Content {
  intro: string;
  need: string[];
  solution: string;
  modules: Item[];
  /** İsteğe bağlı: öne çıkan mobil alan; mobile listesindeki ilk iki görseli kullanır */
  spot?: { eyebrow: string; title: string; accent: string; text: string; steps: { t: string; d: string }[] };
  /** İsteğe bağlı: ödeme bölümü */
  pay?: { title: string; text: string; points: string[] };
  /** İsteğe bağlı: online sipariş kanalları bölümü */
  channels?: { title: string; text: string; names: string[]; points: string[] };
  flow: { t: string; d: string }[];
  security: string[];
  result: string;
}
export interface Project {
  slug: string;
  name: string;
  /** Tarayıcı çerçevesinde gösterilen ad veya alan adı */
  label: string;
  category: Text;
  tagline: Text;
  summary: Text;
  client: Text;
  role: Text;
  platform: Text;
  cover: { desktop: string; mobile: string; alt: Text };
  desktop: Shot[];
  mobile: Shot[];
  tech: string[];
  /** Yayındaysa site adresi */
  url?: string;
  content: Record<Lang, Content>;
}

export const projects: Project[] = [
  {
    slug: 'cosmospos',
    name: 'CosmosPos',
    label: 'CosmosPos',
    category: { tr: 'Restoran · POS · SaaS', en: 'Restaurant · POS · SaaS' },
    tagline: { tr: 'Restoranınızı tek ekrandan yönetin', en: 'Run your restaurant from a single screen' },
    summary: {
      tr: 'QR menüden online siparişe, mutfaktan kasaya, stoktan kâr raporuna kadar restoranın bütün işleyişini tek panelde birleştiren restoran yönetim platformu.',
      en: 'A restaurant management platform that brings the whole operation together, from QR menu to online orders, from kitchen to till, from stock to profit reports.',
    },
    client: { tr: 'Restoran ve kafe işletmeleri', en: 'Restaurants and cafes' },
    role: { tr: 'Ürün, tasarım ve geliştirme', en: 'Product, design and development' },
    platform: { tr: 'Web · Tablet · Mobil', en: 'Web · Tablet · Mobile' },
    cover: {
      desktop: 'kasa', mobile: 'm-menu',
      alt: { tr: 'CosmosPos kasa ekranı: açık adisyonlar, seçili masanın hesabı ve tahsilat alanı, telefonda QR menü', en: 'CosmosPos till screen with the selected table’s bill and payment area, and the QR menu on a phone' },
    },
    desktop: [
      { src: 'mutfak', alt: { tr: 'CosmosPos mutfak ekranı, istasyonlara bölünmüş sipariş fişleri', en: 'CosmosPos kitchen screen with tickets split by station' }, caption: { tr: 'Mutfak ekranı: siparişler istasyonlara bölünür, süresi ve notuyla görünür.', en: 'Kitchen screen: orders are split by station, with timers and notes.' } },
      { src: 'stok', alt: { tr: 'CosmosPos stok ekranı, malzeme miktarları ve stok değeri', en: 'CosmosPos stock screen with ingredient quantities and stock value' }, caption: { tr: 'Stok: malzemeler her satışta reçeteye göre kendiliğinden düşer.', en: 'Stock: ingredients are deducted by recipe with every sale.' } },
    ],
    mobile: [
      { src: 'm-menu', alt: { tr: 'CosmosPos QR menü, kategoriler ve ürünler', en: 'CosmosPos QR menu with categories and products' }, caption: { tr: 'QR menü', en: 'QR menu' } },
      { src: 'm-urun', alt: { tr: 'CosmosPos QR menüde ürün detayı ve ekstra seçenekleri', en: 'Product details and extras in the CosmosPos QR menu' }, caption: { tr: 'Ürün ve ekstralar', en: 'Product and extras' } },
      { src: 'm-garson', alt: { tr: 'CosmosPos garson ekranı, masaların durumu', en: 'CosmosPos waiter screen with table statuses' }, caption: { tr: 'Garson ekranı', en: 'Waiter screen' } },
      { src: 'm-masa', alt: { tr: 'CosmosPos garson ekranında servis bekleyen ürünler', en: 'Items waiting to be served on the CosmosPos waiter screen' }, caption: { tr: 'Masa detayı', en: 'Table details' } },
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Docker', 'Playwright'],
    content: {
      tr: {
        intro: 'CosmosPos, <strong>Galaxy’s Code tarafından geliştirilen</strong> bulut tabanlı bir restoran yönetim platformu. Tek şubeli bir kafeden çok şubeli bir zincire kadar her işletme aynı altyapıyı kullanır; her çalışan yalnızca kendi işine ait ekranı görür.',
        need: [
          'Bir restoranda menü, sipariş, mutfak, kasa ve stok çoğu zaman birbirinden habersiz araçlarda ya da kâğıt üzerinde yürür. Sipariş mutfağa geç ulaşır, hazır olan tabak bekler, gün sonunda kasa tutmaz.',
          'En önemli soru ise cevapsız kalır: hangi ürün gerçekten kazandırıyor? CosmosPos bu kopukluğu ortadan kaldırmak için tasarlandı.',
        ],
        solution: 'Birbirine bağlı çalışan altı ana alan:',
        modules: [
          { icon: 'phone', t: 'QR menü ve sipariş', d: 'Misafir uygulama indirmeden menüyü açar, içeriği ve alerjenleri görür, siparişini verir ve masadan online öder.' },
          { icon: 'layers', t: 'Mutfak ekranı', d: 'Siparişler sıcak, soğuk, bar ve tatlı istasyonlarına bölünür. Geciken fişler renkle öne çıkar, hazır ürün garsona bildirilir.' },
          { icon: 'target', t: 'Garson ekranı', d: 'Telefondan masa durumu, hazır ürünler ve çağrılar. Masada sipariş alma, masa taşıma ve hesap birleştirme.' },
          { icon: 'lock', t: 'Kasa ve ödemeler', d: 'Adisyon, hesap bölme, kısmi ödeme, gerekçeli indirim ve iade, hızlı satış ve sayım farkını gösteren gün sonu.' },
          { icon: 'loop', t: 'Stok ve reçete', d: 'Her satışta malzeme reçeteye göre düşer. Kritik stok, fire, sayım, şubeler arası transfer ve tedarikçi carisi.' },
          { icon: 'chart', t: 'Raporlar ve kârlılık', d: 'Gelir, gider ve kâr; gıda maliyeti, en çok satanlar, saatlik yoğunluk ve personel performansı.' },
        ],
        spot: {
          eyebrow: 'QR menü', title: 'Menü masada,', accent: 'sipariş cepte',
          text: 'Misafir masadaki QR kodu telefonuyla okutur, menü saniyeler içinde açılır. Uygulama indirmek veya üye olmak gerekmez.',
          steps: [
            { t: 'Okut', d: 'Her masanın kendine özel QR kodu vardır; sipariş doğru masaya işlenir.' },
            { t: 'İncele', d: 'Fiyat, porsiyon, içindekiler ve alerjenler tek ekranda.' },
            { t: 'Sipariş ver', d: 'Ekstra seçer, istemediğini çıkarır, notunu yazar; sipariş mutfağa gider.' },
            { t: 'Online öde', d: 'Siparişi verirken kartıyla masadan öder; dilerse hesabı isteyip kasada öder.' },
          ],
        },
        pay: {
          title: 'Masadan online, panelden kolay ödeme',
          text: 'Misafir, QR menüden sipariş verirken <strong>masadan kalkmadan online ödeme</strong> yapabilir. Diğer ödemeler ayrı bir programa gerek kalmadan <strong>doğrudan CosmosPos panelinden</strong> alınır. Masayı seçin, yöntemi belirleyin, tahsil edin; adisyon kapanır ve masa boşalır.',
          points: [
            '<strong>Masadan online ödeme:</strong> Misafir sepetini onaylarken kartıyla öder; kasada beklemez, hesap istemesi gerekmez.',
            '<strong>Nakit, kart ve diğer yöntemler:</strong> Nakitte para üstü hesaplanır; kartla POS cihazından çekilen tutar adisyona işlenir.',
            '<strong>Hesap bölme:</strong> Tutar kişi sayısına bölünür veya farklı yöntemlerle parça parça ödenir.',
            '<strong>İndirim, bahşiş ve iade:</strong> Yetkiye bağlı ve gerekçesiyle kayıt altında.',
            '<strong>Gün sonu:</strong> Bütün tahsilatlar yönteme göre özetlenir, kasa farkı anında görünür.',
          ],
        },
        channels: {
          title: 'Online sipariş entegrasyonu',
          text: 'Yemek platformlarından gelen paket siparişler, masadaki siparişlerle <strong>aynı ekranda</strong> yönetilir. Resmî platform bağlantıları, platformların onay süreçleri tamamlandıkça devreye alınır.',
          names: ['Yemeksepeti', 'Getir Yemek', 'Uber Eats Trendyol Go', 'Migros Yemek'],
          points: [
            '<strong>Tek sipariş ekranı:</strong> Gelen siparişler tek listede toplanır, kabul veya ret tek dokunuşla yapılır.',
            '<strong>Doğrudan mutfağa:</strong> Kabul edilen sipariş ilgili istasyona düşer, hazır olunca kuryeye teslim edilir.',
            '<strong>Ürün eşleştirme:</strong> Platformdaki ürünler menünüzdeki ürünlerle eşleşir; stok reçeteye göre düşer.',
            '<strong>Şube bazlı kanallar:</strong> Her şube kendi platform bağlantılarını ayrı yönetir.',
            '<strong>Gelir takibi:</strong> Platformda ödenen tutar teslimatla birlikte gelire ve raporlara işlenir.',
            '<strong>Güvenli bağlantı:</strong> Siparişler imzayla doğrulanır; aynı siparişin iki kez düşmesi engellenir.',
          ],
        },
        flow: [
          { t: 'Misafir sipariş verir', d: 'Masadaki QR kodu okutur ya da garson siparişi telefonundan girer.' },
          { t: 'Mutfak hazırlar', d: 'Fiş doğru istasyona düşer, ekstra ve notlar görünür, süre işlemeye başlar.' },
          { t: 'Garson servis eder', d: 'Hazır olan ürün garsonun ekranına düşer, teslim alınıp masaya götürülür.' },
          { t: 'Kasa tahsil eder', d: 'Ödeme kaydedilir, masa boşalır; stok ve raporlar kendiliğinden güncellenir.' },
        ],
        security: [
          '<strong>Ayrılmış işletme verisi:</strong> Her işletmenin kaydı veritabanı düzeyinde yalıtılır.',
          '<strong>Yetki ve denetim:</strong> Rol ve şube bazlı erişim, iki adımlı doğrulama, silinemeyen denetim kaydı.',
          '<strong>Finansal bütünlük:</strong> Ödeme ve stok kayıtları sonradan değiştirilemez; düzeltme karşı kayıtla yapılır.',
          '<strong>Test edilmiş akışlar:</strong> Siparişten gün sonuna uzanan 20 uçtan uca kabul testi, yük testi ve yedekten dönüş tatbikatı.',
        ],
        result: 'Siparişin masadan rapora kadar olan yolculuğu tek sistemde. İşletme sahibi günün cirosunu, maliyetini ve kârını aynı ekranda görür; ekip ise yalnızca misafire odaklanır.',
      },
      en: {
        intro: 'CosmosPos is a cloud-based restaurant management platform <strong>built by Galaxy’s Code</strong>. From a single cafe to a multi-branch chain, every business runs on the same foundation, and each team member only sees the screen they need.',
        need: [
          'In most restaurants the menu, orders, kitchen, till and stock live in separate tools or on paper. Orders reach the kitchen late, finished plates wait, and the till does not add up at the end of the day.',
          'The most important question goes unanswered: which product actually makes money? CosmosPos was designed to close that gap.',
        ],
        solution: 'Six core areas that work together:',
        modules: [
          { icon: 'phone', t: 'QR menu and ordering', d: 'Guests open the menu without an app, check ingredients and allergens, order and pay online at the table.' },
          { icon: 'layers', t: 'Kitchen screen', d: 'Orders split into hot, cold, bar and dessert stations. Late tickets stand out by colour and waiters are told when food is ready.' },
          { icon: 'target', t: 'Waiter screen', d: 'Table status, ready items and calls on the phone. Take orders at the table, move tables and merge bills.' },
          { icon: 'lock', t: 'Till and payments', d: 'Checks, split bills, partial payments, reasoned discounts and refunds, quick sale and an end-of-day count.' },
          { icon: 'loop', t: 'Stock and recipes', d: 'Every sale deducts ingredients by recipe. Critical levels, waste, counts, branch transfers and supplier accounts.' },
          { icon: 'chart', t: 'Reports and profit', d: 'Income, expenses and profit, food cost, best sellers, hourly load and staff performance.' },
        ],
        spot: {
          eyebrow: 'QR menu', title: 'The menu on the table,', accent: 'the order in hand',
          text: 'Guests scan the QR code on the table and the menu opens in seconds. No app to install, no account to create.',
          steps: [
            { t: 'Scan', d: 'Every table has its own QR code, so orders always reach the right table.' },
            { t: 'Browse', d: 'Price, portion, ingredients and allergens on one screen.' },
            { t: 'Order', d: 'Pick extras, leave out ingredients, add a note; the order goes to the kitchen.' },
            { t: 'Pay online', d: 'Pay by card at the table while ordering, or ask for the bill and pay at the till.' },
          ],
        },
        pay: {
          title: 'Pay online at the table or at the till',
          text: 'Guests can <strong>pay online without leaving the table</strong> while ordering from the QR menu. Other payments are taken <strong>directly in the CosmosPos panel</strong>, with no separate software. Pick the table, choose the method and collect; the check closes and the table is freed.',
          points: [
            '<strong>Online payment at the table:</strong> Guests pay by card as they confirm the order, with no queue and no bill to ask for.',
            '<strong>Cash, card and other methods:</strong> Change is calculated for cash, and card amounts charged on the POS device are recorded on the check.',
            '<strong>Split bills:</strong> Divide the total by guests or pay in parts with different methods.',
            '<strong>Discounts, tips and refunds:</strong> Permission based and recorded with a reason.',
            '<strong>End of day:</strong> All payments summarised by method, with any cash difference shown at once.',
          ],
        },
        channels: {
          title: 'Online ordering integration',
          text: 'Delivery orders from food platforms are managed on the <strong>same screen</strong> as dine-in orders. Official platform connections go live as each platform completes its approval.',
          names: ['Yemeksepeti', 'Getir Yemek', 'Uber Eats Trendyol Go', 'Migros Yemek'],
          points: [
            '<strong>One order screen:</strong> Incoming orders land in a single list and are accepted or rejected with one tap.',
            '<strong>Straight to the kitchen:</strong> Accepted orders go to the right station and are handed to the courier when ready.',
            '<strong>Product matching:</strong> Platform items map to your own menu, so stock is deducted by recipe.',
            '<strong>Channels per branch:</strong> Each branch manages its own platform connections.',
            '<strong>Revenue tracking:</strong> Amounts prepaid on the platform flow into income and reports on delivery.',
            '<strong>Secure connection:</strong> Orders are verified by signature, and duplicates are blocked.',
          ],
        },
        flow: [
          { t: 'The guest orders', d: 'They scan the QR code on the table, or the waiter enters the order on a phone.' },
          { t: 'The kitchen prepares', d: 'The ticket lands at the right station with extras and notes, and the timer starts.' },
          { t: 'The waiter serves', d: 'Ready items appear on the waiter’s screen to be picked up and served.' },
          { t: 'The till collects', d: 'Payment is recorded, the table is freed, and stock and reports update themselves.' },
        ],
        security: [
          '<strong>Separated business data:</strong> Each business is isolated at database level.',
          '<strong>Access and audit:</strong> Role and branch based access, two-step verification and an append-only audit log.',
          '<strong>Financial integrity:</strong> Payment and stock records cannot be altered; corrections are made with counter entries.',
          '<strong>Tested flows:</strong> 20 end-to-end acceptance tests from order to end of day, load testing and a restore drill.',
        ],
        result: 'An order’s whole journey, from table to report, in one system. Owners see the day’s revenue, cost and profit on a single screen while the team focuses on the guest.',
      },
    },
  },
];
