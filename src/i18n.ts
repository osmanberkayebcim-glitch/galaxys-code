export type Lang = 'tr' | 'en';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (p: string) => `${base}/${p.replace(/^\//, '')}`;
/** Dil ve alt dizin farkında bağlantı üretir. */
export const url = (lang: Lang, p = '') =>
  `${base}${lang === 'en' ? '/en' : ''}${p ? `/${p}/` : '/'}`;
/** [...lang] rotaları için ortak yollar */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'tr' as Lang } },
  { params: { lang: 'en' }, props: { lang: 'en' as Lang } },
];

const tr = {
  desc: "Galaxy's Code; web, mobil, yapay zeka ve siber güvenlik alanlarında ölçeklenebilir dijital ürünler geliştiren yazılım stüdyosu.",
  tagline: 'Yazılım, Siber Güvenlik ve Yapay Zeka Stüdyosu',
  skip: 'İçeriğe geç', menu: 'Menü', close: 'Kapat', langLabel: 'Dil', home: 'ana sayfa',
  nav: { '': 'Anasayfa', hakkimizda: 'Hakkımızda', hizmetler: 'Hizmetler', projeler: 'Projeler', referanslar: 'Referanslar', blog: 'Blog', iletisim: 'İletişim' } as Record<string, string>,
  start: 'Projeni Başlat',
  hero: {
    pill: 'Yazılım · Siber Güvenlik · Yapay Zeka',
    lines: ['Fikrinizi', 'galaksiye'], accent: 'taşıyoruz.',
    text: 'Web ve mobil uygulamalardan yapay zekaya, güvenli ve ölçeklenebilir dijital ürünler tasarlıyor, geliştiriyor ve yayında tutuyoruz.',
    second: 'Hizmetleri Keşfet', explore: 'Keşfet',
  },
  stats: [
    { n: 10, s: '+', l: 'Yayındaki ürün' }, { n: 10, s: '', l: 'Uzmanlık alanı' },
    { n: 360, s: '°', l: 'Analizden canlıya' }, { n: 0, s: 'Denizli', l: 'Merkez ofis' },
  ],
  about: {
    eyebrow: 'Hakkımızda',
    scrub: 'Yazılımı yalnızca kod olarak görmüyoruz. Her satırı; işinizi hızlandıran, kullanıcınızı düşünen ve güvenliği en baştan hesaba katan bir ürünün parçası olarak yazıyoruz.',
    text: 'Tasarım, geliştirme ve güvenlik tek masada buluşur. Böylece fikir ile yayın arasında bilgi kaybolmaz, süreç boyunca aynı ekiple konuşursunuz.',
    more: 'Daha fazla bilgi', status: 'Sistem yörüngede',
  },
  services: {
    eyebrow: 'Ne yapıyoruz', title: 'Hizmetlerimiz',
    text: 'Fikrinizi çalışan, güvenli ve büyüyebilen bir ürüne dönüştürmek için gereken her şey.',
    all: 'Tüm hizmetler', ask: 'Bu hizmet için görüşelim',
  },
  projects: {
    eyebrow: 'Seçili işler', title: 'Projelerimiz', all: 'Tüm projeler',
    pageText: 'Fikirden yayına kadar tasarladığımız ve geliştirdiğimiz ürünler.',
    emptyTag: 'Hazırlanıyor', emptyTitle: 'Yeni projeler yörüngeye giriyor',
    emptyText: 'Vitrinimizi özenle hazırlıyoruz. Sıradaki proje sizinki olabilir.',
    cta: 'Projenizi anlatın', visit: 'Siteyi ziyaret et',
    detail: { back: 'Tüm projeler', category: 'Kategori', client: 'Kimler için', role: 'Rolümüz', platform: 'Platform', summary: 'Özet', need: 'İhtiyaç', solution: 'Çözüm', flow: 'Nasıl işliyor', security: 'Altyapı ve güvenlik', result: 'Sonuç', tech: 'Teknolojiler', screens: 'Ekran görüntüleri', mobile: 'Ekip için hazır ekranlar', mobileText: 'Garson telefonundan, mutfak ve kasa kendi ekranından çalışır; hepsi tarayıcıda, kurulum gerektirmez.', demo: 'Demo talep edin', note: 'Ekranlar demo verisiyle hazırlanmıştır.' },
  },
  refs: {
    eyebrow: 'Referanslar', title: 'Birlikte büyüdüğümüz markalar', all: 'Tüm referanslar',
    pageText: 'Birlikte çalıştığımız markaları çok yakında burada paylaşacağız.',
    emptyTag: 'Hazırlanıyor', emptyTitle: 'Referanslarımız çok yakında', emptyText: 'Birlikte çalıştığımız markaları burada paylaşacağız.', cta: 'Birlikte çalışalım',
  },
  vm: [
    { tag: 'Vizyonumuz', a: 'Sınırları zorlayan', g: 'kalıcı dijital ürünler', b: '', t: 'Teknolojiyi karmaşıklaştırmadan, işletmelerin yıllarca güvenle kullanacağı ürünler geliştiren ve yaptığı işin niteliğiyle anılan bir stüdyo olmak.' },
    { tag: 'Misyonumuz', a: 'Doğru problem için', g: 'doğru yazılım', b: '', t: 'Önce ihtiyacı anlamak, sonra en sade çözümü kurmak. Güvenli, ölçülebilir ve sürdürülebilir yazılımlarla müşterilerimizin gerçek sorunlarını çözmek.' },
  ],
  process: {
    eyebrow: 'Nasıl çalışıyoruz', title: 'Fikirden yayına dört adım',
    steps: [
      { t: 'Keşif', d: 'Hedefi, kullanıcıyı ve riskleri birlikte netleştiriyor, kapsamı yazıya döküyoruz.' },
      { t: 'Tasarım', d: 'Arayüzü ve mimariyi, kod yazılmadan önce tıklanabilir hale getiriyoruz.' },
      { t: 'Geliştirme', d: 'Kısa döngülerle ilerliyor, her döngünün sonunda çalışan bir sürüm gösteriyoruz.' },
      { t: 'Yayın ve destek', d: 'Canlıya alıyor, izliyor ve gerçek kullanıma göre iyileştiriyoruz.' },
    ],
  },
  planner: {
    eyebrow: 'Proje planlayıcı', a: 'Projenizi bir dakikada', g: 'şekillendirin',
    text: 'Dört kısa seçim yapın, size özel bir proje özeti oluşsun. İletişim formuna aktarın, ilk görüşmeye hazır başlayalım.',
    points: ['Kayıt gerektirmez', 'Dört kısa soru', 'Özet forma otomatik aktarılır', 'Bağlayıcı değildir'],
    card: 'Proje özeti', sub: "Fikriniz × Galaxy's Code", progress: 'İlerleme',
    hint: 'Seçim yaparak başlayın.', done: 'Özetiniz hazır.', ready: 'Hazır', draft: 'Taslak', cta: 'Özetle devam et',
    rows: [
      { k: 'type', l: 'Proje türü', o: ['Web', 'Mobil', 'Yapay zeka', 'Güvenlik'] },
      { k: 'stage', l: 'Aşama', o: ['Fikir', 'Tasarım hazır', 'Mevcut ürün'] },
      { k: 'priority', l: 'Öncelik', o: ['Hız', 'Güvenlik', 'Ölçek', 'Tasarım'] },
      { k: 'time', l: 'Süre', o: ['1 ay', '1-3 ay', 'Esnek'] },
    ],
  },
  blog: { eyebrow: 'Son yazılar', title: 'Yazılım üzerine notlar', all: 'Tüm yazılar', read: 'Devamını oku', min: 'dk okuma', back: 'Tüm yazılar' },
  cta: { eyebrow: 'Bizimle iletişime geçin', title: 'Bir sonraki büyük fikri birlikte inşa edelim', btn: 'İletişime geç' },
  footer: { head: 'Yolculuğunuza bugün başlayın.', text: 'Güvenli, hızlı ve ölçeklenebilir yazılımlar geliştiren stüdyo.', menu: 'Menü', services: 'Hizmetler', office: 'Denizli Ofisi', contact: 'İletişim', write: 'Bize yazın', privacy: 'Gizlilik', rights: 'Tüm hakları saklıdır.', top: 'Başa dön' },
  aboutPage: {
    title: 'Tek ekip,', g: 'büyük yörünge.',
    text: 'Galaxy’s Code; tasarımcı, geliştirici ve güvenlik bakışını aynı masada buluşturan bir yazılım stüdyosudur.',
    valuesTitle: 'Nasıl düşünüyoruz', valuesEyebrow: 'İlkelerimiz',
    values: [
      { i: 'shield', t: 'Güvenlik baştan', d: 'Güvenliği sona bırakmıyoruz. Yetkilendirme, veri ve altyapı kararları ilk günden tasarımın parçası.' },
      { i: 'eye', t: 'Şeffaf süreç', d: 'Ne yaptığımızı, ne kaldığını ve neyin riskli olduğunu her aşamada açıkça paylaşıyoruz.' },
      { i: 'layers', t: 'Sade mimari', d: 'Bugünün ihtiyacını çözen, yarın büyümeye engel olmayan en yalın yapıyı kuruyoruz.' },
      { i: 'spark', t: 'Ayrıntıya özen', d: 'Hız, erişilebilirlik ve küçük etkileşimler. Ürünü iyi hissettiren şey ayrıntılardır.' },
    ],
  },
  contact: {
    title: 'Projenizi', g: 'konuşalım.', text: 'Aklınızdakini birkaç cümleyle anlatın. Nereden başlayacağımızı birlikte bulalım.',
    name: 'Adınız', email: 'E-posta', topic: 'Konu', pick: 'Bir konu seçin', other: 'Diğer', msg: 'Mesajınız', msgPh: 'Nasıl bir ürün düşünüyorsunuz?',
    send: 'Mesajı gönder', sending: 'Gönderiliyor…', privacy: 'Form bilgileriniz yalnızca size dönüş yapmak için kullanılır.',
    err: { name: 'Adınızı yazın.', email: 'Geçerli bir e-posta adresi yazın.', message: 'En az 10 karakterlik bir mesaj yazın.' },
    ok: 'Mesajınız ulaştı. En kısa sürede dönüş yapacağız.', fail: 'Mesaj gönderilemedi. Lütfen tekrar deneyin.',
    mail: 'E-posta uygulamanız açılıyor.', wa: 'WhatsApp açılıyor.', copy: 'Form henüz bir gelen kutusuna bağlı değil. Mesajınız panoya kopyalandı.', nocopy: 'Form henüz bir gelen kutusuna bağlı değil, mesajınız gönderilmedi.',
    brief: 'Proje özeti', briefNote: 'Planlayıcıdaki seçimleriniz mesaja eklendi.',
    nextTitle: 'Sonra ne olur?', next: ['Mesajınızı okuyup sorularımızı netleştiriyoruz.', 'Kısa bir görüşmede kapsamı konuşuyoruz.', 'Yol haritası ve teklifi yazılı olarak iletiyoruz.'],
  },
  privacy: {
    title: 'Gizlilik', secs: [
      ['Hangi verileri topluyoruz?', 'Yalnızca iletişim formuna kendi isteğinizle yazdığınız ad, e-posta, konu ve mesaj bilgilerini alıyoruz.'],
      ['Ne için kullanıyoruz?', 'Bu bilgileri talebinizi yanıtlamak ve sizinle iletişim kurmak için kullanıyoruz. Pazarlama listelerine eklemiyor ve satmıyoruz.'],
      ['Çerezler', 'Bu sitede analiz veya reklam çerezi bulunmaz. Planlayıcıdaki seçimleriniz yalnızca tarayıcınızda, oturum süresince saklanır.'],
      ['Haklarınız', 'KVKK kapsamında verilerinize erişme, düzeltme ve silinmesini isteme hakkına sahipsiniz. Taleplerinizi iletişim sayfasından iletebilirsiniz.'],
    ],
  },
  nf: { title: 'Bu yörüngede bir şey yok', text: 'Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.', btn: 'Anasayfaya dön' },
};

const en: typeof tr = {
  desc: "Galaxy's Code is a software studio building scalable digital products across web, mobile, AI and cyber security.",
  tagline: 'Software, Cyber Security and AI Studio',
  skip: 'Skip to content', menu: 'Menu', close: 'Close', langLabel: 'Language', home: 'home',
  nav: { '': 'Home', hakkimizda: 'About', hizmetler: 'Services', projeler: 'Projects', referanslar: 'References', iletisim: 'Contact' },
  start: 'Start a Project',
  hero: {
    pill: 'Software · Cyber Security · AI',
    lines: ['We launch', 'ideas into'], accent: 'the galaxy.',
    text: 'From web and mobile apps to AI, we design, build and run secure, scalable digital products.',
    second: 'Explore Services', explore: 'Explore',
  },
  stats: [
    { n: 10, s: '+', l: 'Live products' }, { n: 10, s: '', l: 'Areas of expertise' },
    { n: 360, s: '°', l: 'Analysis to live' }, { n: 0, s: 'Denizli', l: 'Head office' },
  ],
  about: {
    eyebrow: 'About us',
    scrub: 'We never see software as just code. We write every line as part of a product that speeds up your business, respects your users and takes security seriously from day one.',
    text: 'Design, engineering and security sit at the same table. Nothing gets lost between idea and launch, and you talk to the same team throughout.',
    more: 'Learn more', status: 'System in orbit',
  },
  services: {
    eyebrow: 'What we do', title: 'Our services',
    text: 'Everything it takes to turn your idea into a working, secure product that can grow.',
    all: 'All services', ask: 'Talk to us about this',
  },
  projects: {
    eyebrow: 'Selected work', title: 'Our projects', all: 'All projects',
    pageText: 'Products we designed and built, from idea to launch.',
    emptyTag: 'In preparation', emptyTitle: 'New projects are entering orbit',
    emptyText: 'We are carefully preparing our showcase. The next project could be yours.',
    cta: 'Tell us about yours', visit: 'Visit site',
    detail: { back: 'All projects', category: 'Category', client: 'Built for', role: 'Our role', platform: 'Platform', summary: 'Summary', need: 'The need', solution: 'The solution', flow: 'How it works', security: 'Infrastructure and security', result: 'The result', tech: 'Technologies', screens: 'Screenshots', mobile: 'Screens ready for the team', mobileText: 'Waiters work from a phone, the kitchen and till from their own screens. Everything runs in the browser, nothing to install.', demo: 'Request a demo', note: 'Screens show demo data. The interface is in Turkish.' },
  },
  refs: {
    eyebrow: 'References', title: 'Brands we grow with', all: 'All references',
    pageText: 'We will be sharing the brands we work with here very soon.',
    emptyTag: 'In preparation', emptyTitle: 'Our references are coming soon', emptyText: 'We will share the brands we work with here.', cta: 'Work with us',
  },
  vm: [
    { tag: 'Our vision', a: 'Lasting products that', g: 'push the boundaries', b: '', t: 'To be a studio known for the quality of its work, building products businesses can rely on for years without making technology complicated.' },
    { tag: 'Our mission', a: 'The right software for', g: 'the right problem', b: '', t: 'Understand the need first, then build the simplest solution. We solve real problems with secure, measurable and sustainable software.' },
  ],
  process: {
    eyebrow: 'How we work', title: 'Four steps from idea to launch',
    steps: [
      { t: 'Discovery', d: 'We clarify goals, users and risks together and put the scope in writing.' },
      { t: 'Design', d: 'We make the interface and architecture clickable before writing code.' },
      { t: 'Development', d: 'We move in short cycles and show a working version at the end of each one.' },
      { t: 'Launch and support', d: 'We go live, monitor and improve based on real usage.' },
    ],
  },
  planner: {
    eyebrow: 'Project planner', a: 'Shape your project', g: 'in one minute',
    text: 'Make four quick choices and get a tailored project brief. Send it to the contact form and we start the first call prepared.',
    points: ['No sign-up', 'Four short questions', 'Brief fills the form for you', 'No commitment'],
    card: 'Project brief', sub: "Your idea × Galaxy's Code", progress: 'Progress',
    hint: 'Pick an option to begin.', done: 'Your brief is ready.', ready: 'Ready', draft: 'Draft', cta: 'Continue with brief',
    rows: [
      { k: 'type', l: 'Project type', o: ['Web', 'Mobile', 'AI', 'Security'] },
      { k: 'stage', l: 'Stage', o: ['Idea', 'Design ready', 'Live product'] },
      { k: 'priority', l: 'Priority', o: ['Speed', 'Security', 'Scale', 'Design'] },
      { k: 'time', l: 'Timeline', o: ['1 month', '1-3 months', 'Flexible'] },
    ],
  },
  blog: tr.blog,
  cta: { eyebrow: 'Get in touch', title: "Let's build the next big idea together", btn: 'Contact us' },
  footer: { head: 'Start your journey today.', text: 'A studio building secure, fast and scalable software.', menu: 'Menu', services: 'Services', office: 'Denizli Office', contact: 'Contact', write: 'Write to us', privacy: 'Privacy', rights: 'All rights reserved.', top: 'Back to top' },
  aboutPage: {
    title: 'One team,', g: 'big orbit.',
    text: 'Galaxy’s Code is a software studio that brings design, engineering and security thinking to the same table.',
    valuesTitle: 'How we think', valuesEyebrow: 'Our principles',
    values: [
      { i: 'shield', t: 'Security first', d: 'We never leave security for last. Access, data and infrastructure decisions are part of the design from day one.' },
      { i: 'eye', t: 'Open process', d: 'We openly share what is done, what is left and what is risky at every stage.' },
      { i: 'layers', t: 'Simple architecture', d: 'We build the leanest structure that solves today without blocking tomorrow.' },
      { i: 'spark', t: 'Care for detail', d: 'Speed, accessibility and small interactions. Details are what make a product feel good.' },
    ],
  },
  contact: {
    title: "Let's talk about", g: 'your project.', text: 'Tell us what you have in mind in a few sentences. We will work out where to start together.',
    name: 'Your name', email: 'Email', topic: 'Topic', pick: 'Choose a topic', other: 'Other', msg: 'Your message', msgPh: 'What kind of product are you thinking of?',
    send: 'Send message', sending: 'Sending…', privacy: 'We only use your details to get back to you.',
    err: { name: 'Enter your name.', email: 'Enter a valid email address.', message: 'Write at least 10 characters.' },
    ok: 'Your message arrived. We will get back to you soon.', fail: 'The message could not be sent. Please try again.',
    mail: 'Opening your email app.', wa: 'Opening WhatsApp.', copy: 'The form is not connected to an inbox yet. Your message was copied to the clipboard.', nocopy: 'The form is not connected to an inbox yet, so your message was not sent.',
    brief: 'Project brief', briefNote: 'Your planner choices were added to the message.',
    nextTitle: 'What happens next?', next: ['We read your message and clarify our questions.', 'We discuss the scope on a short call.', 'We send a roadmap and proposal in writing.'],
  },
  privacy: {
    title: 'Privacy', secs: [
      ['What do we collect?', 'Only the name, email, topic and message you choose to enter in the contact form.'],
      ['What do we use it for?', 'To answer your request and communicate with you. We do not add you to marketing lists or sell your data.'],
      ['Cookies', 'This site has no analytics or advertising cookies. Your planner choices stay in your browser for the session only.'],
      ['Your rights', 'You may ask to access, correct or delete your data. Send your request through the contact page.'],
    ],
  },
  nf: { title: 'Nothing in this orbit', text: 'The page you are looking for may have moved or never existed.', btn: 'Back to home' },
};

export const dict = { tr, en };

type S = { id: string; icon: string; tr: [string, string, string[]]; en: [string, string, string[]] };
export const services: S[] = [
  { id: 'web', icon: 'code', tr: ['Web Uygulamaları ve SaaS', 'Kurumsal sitelerden abonelikli platformlara, hızlı ve yönetilebilir web ürünleri.', ['Kurumsal web siteleri', 'SaaS ve yönetim panelleri', 'API ve entegrasyonlar']], en: ['Web Apps and SaaS', 'Fast, manageable web products, from company sites to subscription platforms.', ['Company websites', 'SaaS and admin panels', 'APIs and integrations']] },
  { id: 'mobil', icon: 'phone', tr: ['Mobil Uygulama', 'iOS ve Android için akıcı, tek kod tabanından yönetilen uygulamalar.', ['iOS ve Android', 'Bildirim ve çevrimdışı kullanım', 'Mağaza yayın süreci']], en: ['Mobile Apps', 'Fluid iOS and Android apps managed from a single codebase.', ['iOS and Android', 'Push and offline support', 'Store release process']] },
  { id: 'pentest', icon: 'shield', tr: ['Sızma Testi', 'Sistemlerinizi saldırgan gözüyle inceliyor, açıkları kanıt ve çözüm önerisiyle raporluyoruz.', ['Web, API ve ağ testleri', 'Önceliklendirilmiş rapor', 'Düzeltme sonrası doğrulama']], en: ['Penetration Testing', 'We examine your systems like an attacker and report flaws with proof and fixes.', ['Web, API and network tests', 'Prioritised report', 'Post-fix verification']] },
  { id: 'ai', icon: 'spark', tr: ['Yapay Zeka', 'Asistanlardan belge analizine, iş akışınıza gerçekten oturan yapay zeka çözümleri.', ['Asistan ve sohbet botları', 'Belge ve içerik analizi', 'Mevcut sisteme entegrasyon']], en: ['Artificial Intelligence', 'AI that truly fits your workflow, from assistants to document analysis.', ['Assistants and chatbots', 'Document analysis', 'Integration with your systems']] },
  { id: 'otomasyon', icon: 'loop', tr: ['Otomasyon', 'Tekrar eden işleri yazılıma devredip ekibinize zaman kazandırıyoruz.', ['İş akışı otomasyonu', 'CRM ve ERP bağlantıları', 'Raporlama ve bildirim']], en: ['Automation', 'We hand repetitive work to software and give your team its time back.', ['Workflow automation', 'CRM and ERP connections', 'Reporting and alerts']] },
  { id: 'bulut', icon: 'cloud', tr: ['Bulut ve DevOps', 'Kesintisiz dağıtım, izleme ve yedekleme ile her an ayakta altyapılar.', ['Sunucu kurulumu ve bakım', 'CI/CD ve konteyner', 'İzleme ve yedekleme']], en: ['Cloud and DevOps', 'Infrastructure that stays up, with continuous delivery, monitoring and backups.', ['Server setup and care', 'CI/CD and containers', 'Monitoring and backups']] },
  { id: 'web-guvenligi', icon: 'lock', tr: ['Web Güvenliği', 'Yayındaki sitenizi sertleştiriyor, saldırılara karşı korumayı sürekli hale getiriyoruz.', ['Güvenlik sertleştirme', 'WAF ve bot koruması', 'Zararlı temizliği']], en: ['Web Security', 'We harden your live site and make protection against attacks continuous.', ['Hardening', 'WAF and bot protection', 'Malware clean-up']] },
  { id: 'goruntu', icon: 'eye', tr: ['Görüntü İşleme', 'Kamera ve görsellerden anlamlı veri çıkaran, gerçek zamanlı sistemler.', ['Nesne ve yüz tanıma', 'OCR ve belge okuma', 'Kalite kontrol']], en: ['Computer Vision', 'Real-time systems that extract meaningful data from cameras and images.', ['Object and face recognition', 'OCR and document reading', 'Quality control']] },
  { id: 'veri', icon: 'chart', tr: ['Veri Analizi', 'Dağınık verinizi karar aldıran sade panellere dönüştürüyoruz.', ['Veri modelleme', 'Etkileşimli paneller', 'Tahminleme']], en: ['Data Analytics', 'We turn scattered data into clear dashboards that drive decisions.', ['Data modelling', 'Interactive dashboards', 'Forecasting']] },
  { id: 'danismanlik', icon: 'bulb', tr: ['Teknoloji Danışmanlığı', 'Doğru teknoloji, doğru bütçe, doğru sıra. Kararlarınızı birlikte sağlamlaştırıyoruz.', ['Teknoloji seçimi', 'Mimari ve kod incelemesi', 'Yol haritası']], en: ['Technology Consulting', 'The right technology, budget and order. We strengthen your decisions together.', ['Technology selection', 'Architecture and code review', 'Roadmapping']] },
];
