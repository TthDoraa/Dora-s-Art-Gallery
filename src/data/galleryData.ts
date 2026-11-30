import { Artwork, ExhibitionItem, Language, ServiceItem } from '../types/gallery';

export const ARTWORKS: Artwork[] = [
  {
    id: 1,
    accession: 'DAG-2026-01',
    wide: false,
    cat: 'stilllife',
    imageSrc: '/assets/aistudio/csizma_98e8bed1.jpg',
    catTxt: { hu: 'Csendélet', en: 'Still Life' },
    title: { hu: 'Fűzős bakancs', en: 'Lace-Up Boots' },
    medium: { hu: 'Pasztell, papír', en: 'Pastel on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Színes pasztellfestmény fűzős bőrbakancsról meleg okker és zöld tónusokkal.',
      en: 'Original pastel painting of lace-up leather boots with warm ochre and green tones.',
    },
  },
  {
    id: 2,
    accession: 'DAG-2026-02',
    wide: true,
    cat: 'series',
    imageSrc: '/assets/aistudio/harmas_cbe4abc9.jpg',
    catTxt: { hu: 'Sorozat', en: 'Series' },
    title: { hu: 'Háromrészes csendélet-sorozat', en: 'Three-Part Still Life Series' },
    medium: { hu: 'Pasztell, papír (3 db)', en: 'Pastel on paper (3 pcs)' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Ónkancsó, fémvödör és kék viharlámpa — összetartozó 3 darabos csendélet-sorozat.',
      en: 'Pewter pitcher, silver bucket, and blue storm lantern — a cohesive 3-piece series.',
    },
  },
  {
    id: 3,
    accession: 'DAG-2026-03',
    wide: true,
    cat: 'stilllife',
    imageSrc: '/assets/aistudio/kanna_96b0fd22.jpg',
    catTxt: { hu: 'Csendélet', en: 'Still Life' },
    title: { hu: 'Zöld kanna és tölcsér', en: 'Green Canister & Funnel' },
    medium: { hu: 'Pasztell, papír', en: 'Pastel on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Zöld fémkanna és ezüst tölcsér kifejező árnyékjátékkal.',
      en: 'Vintage green canister and silver funnel with bold cast shadows.',
    },
  },
  {
    id: 4,
    accession: 'DAG-2026-04',
    wide: false,
    cat: 'stilllife',
    imageSrc: '/assets/aistudio/csizma2_d04a4bd2.jpg',
    catTxt: { hu: 'Csendélet', en: 'Still Life' },
    title: { hu: 'Két csizma', en: 'Two Boots' },
    medium: { hu: 'Pasztell és szén, papír', en: 'Pastel & charcoal on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Két magas szárú csizma sárga kontúrfénnyel és meleg tónusokkal.',
      en: 'Tall boots rendered in pastel and charcoal with warm rim highlights.',
    },
  },
  {
    id: 5,
    accession: 'DAG-2026-05',
    wide: false,
    cat: 'stilllife',
    imageSrc: '/assets/aistudio/kotli_aa9d7727.jpg',
    catTxt: { hu: 'Csendélet', en: 'Still Life' },
    title: { hu: 'Piros zománclábasok', en: 'Red Enamel Pots' },
    medium: { hu: 'Szárazpasztell, papír', en: 'Soft pastel on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Egymásba tett piros zománclábasok sötét faasztalon, aranysárga háttérrel.',
      en: 'Nested red enamel pots on a dark wooden table against warm yellow light.',
    },
  },
  {
    id: 6,
    accession: 'DAG-2026-06',
    wide: false,
    cat: 'figurative',
    imageSrc: '/assets/aistudio/halas_29d23898.jpg',
    catTxt: { hu: 'Portré', en: 'Portrait' },
    title: { hu: 'Szemüveges portré', en: 'Portrait with Glasses' },
    medium: { hu: 'Olajpasztell, papír', en: 'Oil pastel on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Élénk színű, kifejező portré szemüvegét igazító férfiról.',
      en: 'Vibrant, expressive oil pastel portrait of a man adjusting his glasses.',
    },
  },
  {
    id: 7,
    accession: 'DAG-2026-07',
    wide: false,
    cat: 'figurative',
    imageSrc: '/assets/aistudio/mans_abstract_57672c78.jpg',
    catTxt: { hu: 'Figurális', en: 'Figurative' },
    title: { hu: 'Várakozás — Két alak', en: 'Waiting — Two Figures' },
    medium: { hu: 'Olajpasztell, papír', en: 'Oil pastel on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Két álló alak dinamikus kréta- és színkezeléssel.',
      en: 'Two standing figures rendered in expressive oil pastel strokes.',
    },
  },
  {
    id: 8,
    accession: 'DAG-2026-08',
    wide: false,
    cat: 'figurative',
    imageSrc: '/assets/aistudio/portre_72a168c8.jpg',
    catTxt: { hu: 'Portré', en: 'Portrait' },
    title: { hu: 'Kettős portré', en: 'Double Portrait' },
    medium: { hu: 'Szénrajz, papír', en: 'Charcoal on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Két egymásba fonódó arckifejezés drámai szénrajzban.',
      en: 'Dramatic double portrait drawn in charcoal from two overlapping angles.',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    type: 'Original Paintings',
    title: { hu: 'Eredeti festmények', en: 'Original Paintings' },
    price: {
      hu: 'Az árak a mérettől, technikától és az alkotótól függően változnak',
      en: 'Prices vary depending on size, technique, and artist',
    },
    desc: {
      hu: 'Galériánk tehetséges művészek által készített, egyedi, eredeti festményeket kínál. Minden alkotás megismételhetetlen, és segít kreativitást és szépséget vinni otthonába.',
      en: 'Our gallery offers unique, original paintings created by talented artists. Each artwork is one of a kind and helps bring creativity and beauty into your home.',
    },
  },
  {
    num: '02',
    type: 'Art Exhibitions',
    title: { hu: 'Művészeti kiállítások', en: 'Art Exhibitions' },
    price: {
      hu: 'Ingyenes belépés vagy jegyes rendezvények',
      en: 'Free entry or ticket-based events',
    },
    desc: {
      hu: 'Művészeti kiállításokat szervezünk, ahol a látogatók különböző művészeti stílusokat fedezhetnek fel, találkozhatnak az alkotókkal, és kreatív élményekkel gazdagodhatnak.',
      en: 'We organize art exhibitions where visitors can discover different artistic styles, meet artists in person, and enjoy creative experiences.',
    },
  },
  {
    num: '03',
    type: 'Custom Artwork',
    title: { hu: 'Egyedi műalkotás rendelésre', en: 'Custom Artwork' },
    price: {
      hu: 'Egyedi árajánlat az ügyfél kérése alapján',
      en: 'Individual quotation based on request',
    },
    desc: {
      hu: 'Ügyfeleink személyre szabott festményeket rendelhetnek saját elképzeléseik, ízlésük vagy különleges alkalom alapján. Minden alkotás gondossággal és kreativitással készül.',
      en: 'Customers can commission personalized paintings based on their ideas, aesthetic preferences, or special occasions. Each piece is crafted with care and dedication.',
    },
  },
];

export const EXHIBITIONS: ExhibitionItem[] = [
  {
    num: '01',
    dateRange: { hu: '2026. Ősz – Tél', en: 'Autumn – Winter 2026' },
    location: { hu: 'Petőfi utca 6., Hódmezővásárhely', en: 'Petőfi street 6, Hódmezővásárhely' },
    status: { hu: 'Ingyenes / Jegyes rendezvény', en: 'Free Entry / Ticketed' },
    title: {
      hu: 'Nyitó kiállítás — Pasztellek és Szénrajzok',
      en: 'Opening Exhibition — Pastels & Charcoal',
    },
    desc: {
      hu: 'Tóth Enikő Dóra válogatott munkái Hódmezővásárhelyen (Petőfi utca 6.). Találkozzon személyesen az alkotóval, ismerje meg a pasztell- és széntanulmányok születését.',
      en: 'Selected works by Tóth Enikő Dóra in Hódmezővásárhely (Petőfi street 6). Meet the artist in person and explore the studio process behind each pastel and charcoal study.',
    },
  },
  {
    num: '02',
    dateRange: { hu: '2027. Tavasz', en: 'Spring 2027' },
    location: { hu: 'Dora’s Art Gallery, Hódmezővásárhely', en: 'Dora’s Art Gallery, Hódmezővásárhely' },
    status: { hu: 'Közelgő esemény', en: 'Upcoming Event' },
    title: {
      hu: 'Tavaszi művészeti találkozó',
      en: 'Spring Art Showcase',
    },
    desc: {
      hu: 'Különböző művészeti stílusok bemutatója és kötetlen beszélgetés az alkotókkal — fókuszban a kortárs csendélet és a portrérajz.',
      en: 'Discover diverse artistic styles and enjoy intimate conversations with visiting artists, focusing on contemporary still life and portraiture.',
    },
  },
];

export const TRANSLATIONS: Record<
  Language,
  {
    menuBtn: string;
    closeMenu: string;
    navHome: string;
    navAbout: string;
    navGallery: string;
    navExhibitions: string;
    navContact: string;
    navCta: string;
    heroKicker: string;
    heroTitleLead: string;
    heroTitleAccent: string;
    heroDesc: string;
    heroBtn1: string;
    heroBtn2: string;
    heroHours: string;
    visionQuote: string;
    visionSig: string;
    visionP1: string;
    visionP2: string;
    visionLink: string;
    featTitle: string;
    featBtn: string;
    srvTitle: string;
    srvBtn: string;
    aboutLead: string;
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    aboutCap: string;
    aboutCta: string;
    coName: string;
    coForm: string;
    coFormV: string;
    coFounder: string;
    coDate: string;
    coTax: string;
    coWeb: string;
    galLead: string;
    catAll: string;
    catStill: string;
    catFig: string;
    catSeries: string;
    exLead: string;
    exBtn: string;
    conLead: string;
    conSub: string;
    conAddr: string;
    conAddrV: string;
    conHours: string;
    conHoursV: string;
    conEmail: string;
    conPhone: string;
    fName: string;
    fEmail: string;
    fType: string;
    fSubj: string;
    fMsg: string;
    fSend: string;
    opt1: string;
    opt2: string;
    opt3: string;
    eName: string;
    eEmail: string;
    eMsg: string;
    sTitle: string;
    sMail: string;
    sNew: string;
    mAccession: string;
    mArtist: string;
    mTech: string;
    mPrice: string;
    mBtn: string;
    mPrev: string;
    mNext: string;
    inqShort: string;
    emptyGallery: string;
  }
> = {
  hu: {
    menuBtn: 'Menü',
    closeMenu: 'Bezárás',
    navHome: 'Kezdőlap',
    navAbout: 'Rólunk',
    navGallery: 'Galéria',
    navExhibitions: 'Kiállítások',
    navContact: 'Kapcsolat',
    navCta: 'Ajánlatkérés',
    heroKicker: 'Hódmezővásárhely · Petőfi utca 6.',
    heroTitleLead: 'Csendes tárgyak, őszinte vonalak,',
    heroTitleAccent: 'élő színek.',
    heroDesc:
      'Üdvözöljük a Dora’s Art Gallery-ben. Hódmezővásárhelyi műhelyünkben és galériánkban eredeti pasztellek, szénrajzok és személyre szabott festmények várják azokat, akik valódi kézzel készült műalkotást keresnek otthonukba.',
    heroBtn1: 'Alkotások megtekintése',
    heroBtn2: 'Egyedi kérés',
    heroHours: 'Nyitva: H–P 8:00–17:00 · Eredeti pasztellek & portrék',
    visionQuote:
      '„A művészet nézőpont kérdése, és jelentése sosem ugyanaz mindenki számára. Amit az egyik ember szépségnek lát, azt a másik másként élheti meg. A Dora’s Art Gallery-ben hiszünk abban, hogy a művészet valódi értéke abban rejlik, hogy képes különböző érzelmeket, gondolatokat és értelmezéseket ébreszteni.”',
    visionSig: 'Dora’s Art Gallery · Tóth Enikő Dóra',
    visionP1:
      'A Dora’s Art Gallery egy kis, független művészeti térként indult azzal a szándékkal, hogy teret adjon a gondosan megfigyelt hétköznapi tárgyaknak, a karakteres portréknak és az anyag tiszteletének — legyen szó porpasztellről, olajpasztellről vagy szénről.',
    visionP2:
      'Nálunk minden műalkotás egyszeri darab. A kiállításokon személyesen is találkozhatunk, beszélgethetünk a képek születéséről, és ha egy adott hangulatot, emléket vagy teret szeretne viszontlátni vásznon vagy papíron, örömmel készítünk egyedi alkotást is.',
    visionLink: 'A galéria története',
    featTitle: 'Jelenleg kiemelt művek',
    featBtn: 'Teljes gyűjtemény (8)',
    srvTitle: 'Kínálatunk és szolgáltatások',
    srvBtn: 'Érdeklődés',
    aboutLead:
      'Tóth Enikő Dóra által alapított művészeti galéria Hódmezővásárhelyen — az egyedi festmények, kiállítások és személyre szabott alkotások otthona.',
    aboutTitle: 'Dora’s Art Gallery',
    aboutP1:
      'Galériánk tehetséges alkotók egyedi, eredeti festményeit, pasztellmunkáit és szénrajzait kínálja. Minden alkotás egyszeri és megismételhetetlen, és segít kreativitást és szépséget vinni otthonába.',
    aboutP2:
      'Emellett művészeti kiállításokat szervezünk, ahol a látogatók különböző művészeti stílusokat fedezhetnek fel és találkozhatnak az alkotókkal, valamint személyre szabott festmények rendelésére is van lehetőség.',
    aboutCap: 'Kettős portré · Szénrajz, papír',
    aboutCta: 'Kapcsolatfelvétel',
    coName: 'Hivatalos név',
    coForm: 'Vállalkozási forma',
    coFormV: 'Egyéni vállalkozás',
    coFounder: 'Alapító',
    coDate: 'Alapítás dátuma',
    coTax: 'Nyilvántartási / Adószám',
    coWeb: 'Weboldal',
    galLead:
      'Eladó és referencia művek. Kattintson bármelyik képre a nagyításhoz vagy az érdeklődéshez.',
    catAll: 'Mind (8)',
    catStill: 'Csendélet',
    catFig: 'Portré & Figurális',
    catSeries: 'Sorozat',
    exLead:
      'Művészeti kiállításainkon a látogatók különböző stílusokat fedezhetnek fel, találkozhatnak az alkotókkal és kreatív élményekkel gazdagodhatnak.',
    exBtn: 'Jelentkezés',
    conLead:
      'Érdeklődjön festményeinkről, kiállításainkról, vagy kérjen egyedi árajánlatot személyre szabott műalkotásra.',
    conSub: 'Keressen minket e-mailben, telefonon vagy személyesen.',
    conAddr: 'Cím',
    conAddrV: '6800 Hódmezővásárhely, Petőfi utca 6.',
    conHours: 'Nyitvatartás',
    conHoursV: 'Hétfő – Péntek: 8:00 – 17:00',
    conEmail: 'E-mail',
    conPhone: 'Telefon',
    fName: 'Név *',
    fEmail: 'E-mail cím *',
    fType: 'Téma',
    fSubj: 'Kiválasztott kép / megjegyzés',
    fMsg: 'Üzenet *',
    fSend: 'Üzenet küldése',
    opt1: 'Eredeti festmények',
    opt2: 'Művészeti kiállítások',
    opt3: 'Egyedi műalkotás rendelése',
    eName: 'Kérjük, adja meg a nevét.',
    eEmail: 'Érvényes e-mail címet adjon meg.',
    eMsg: 'Írjon legalább néhány szavas üzenetet.',
    sTitle: 'Köszönjük az üzenetet!',
    sMail: 'Megnyitás e-mailben',
    sNew: 'Új üzenet',
    mAccession: 'Katalógusszám',
    mArtist: 'Alkotó',
    mTech: 'Technika',
    mPrice: 'Árazás',
    mBtn: 'Érdeklődés / Vásárlás',
    mPrev: 'Előző mű',
    mNext: 'Következő mű',
    inqShort: 'Érdeklődés',
    emptyGallery: 'Ebben a kategóriában jelenleg nincs megjeleníthető mű.',
  },
  en: {
    menuBtn: 'Menu',
    closeMenu: 'Close',
    navHome: 'Home',
    navAbout: 'About Us',
    navGallery: 'Gallery',
    navExhibitions: 'Exhibitions',
    navContact: 'Contact',
    navCta: 'Inquire',
    heroKicker: 'Hódmezővásárhely · Petőfi street 6',
    heroTitleLead: 'Quiet objects, honest lines,',
    heroTitleAccent: 'living color.',
    heroDesc:
      'Welcome to Dora’s Art Gallery. In our Hódmezővásárhely studio and gallery, original pastels, charcoal studies, and bespoke paintings await those seeking authentic handmade art for their home.',
    heroBtn1: 'View Works',
    heroBtn2: 'Custom Request',
    heroHours: 'Hours: Mon–Fri 8:00–17:00 · Original Pastels & Portraits',
    visionQuote:
      '“Art is a matter of perspective, and its meaning is never the same for everyone. What one person sees as beauty, another may see differently. At Dora’s Art Gallery, we believe that the true value of art lies in its ability to evoke different emotions, thoughts and interpretations.”',
    visionSig: 'Dora’s Art Gallery · Tóth Enikő Dóra',
    visionP1:
      'Dora’s Art Gallery began as an intimate, independent space devoted to closely observed everyday objects, expressive portraits, and respect for raw materials—whether soft pastel, oil pastel, or charcoal.',
    visionP2:
      'Every piece here is one of a kind. At our exhibitions we welcome visitors to meet the artists in person, and if you wish to see a personal memory or mood translated onto paper or canvas, we gladly accept custom commissions.',
    visionLink: 'About the gallery',
    featTitle: 'Featured Works',
    featBtn: 'Full Collection (8)',
    srvTitle: 'Our Offerings',
    srvBtn: 'Inquire',
    aboutLead:
      'Art gallery founded by Tóth Enikő Dóra in Hódmezővásárhely — a home for original paintings, exhibitions, and custom artwork.',
    aboutTitle: 'Dora’s Art Gallery',
    aboutP1:
      'Our gallery offers unique, original paintings, pastels, and charcoal drawings created by talented artists. Each artwork is one of a kind and helps bring creativity and beauty into your home.',
    aboutP2:
      'We also organize art exhibitions where visitors can discover different artistic styles and meet artists, as well as personalized custom paintings based on your ideas or special occasions.',
    aboutCap: 'Double Portrait · Charcoal on paper',
    aboutCta: 'Contact Us',
    coName: 'Official Name',
    coForm: 'Legal Structure',
    coFormV: 'Sole Proprietorship',
    coFounder: 'Founder',
    coDate: 'Founded',
    coTax: 'Registration / Tax ID',
    coWeb: 'Website',
    galLead:
      'Available works and portfolio references. Click any artwork to view details or send an inquiry.',
    catAll: 'All (8)',
    catStill: 'Still Life',
    catFig: 'Portraits & Figures',
    catSeries: 'Series',
    exLead:
      'We organize art exhibitions where visitors can discover different artistic styles, meet artists and enjoy creative experiences.',
    exBtn: 'Inquire',
    conLead:
      'Inquire about available paintings, exhibitions, or request an individual quotation for custom artwork.',
    conSub: 'Feel free to contact us by email, phone, or in person.',
    conAddr: 'Address',
    conAddrV: 'Hungary, 6800 Hódmezővásárhely, Petőfi street 6',
    conHours: 'Hours',
    conHoursV: 'Monday – Friday: 8:00 – 17:00',
    conEmail: 'Email',
    conPhone: 'Phone',
    fName: 'Name *',
    fEmail: 'Email *',
    fType: 'Topic',
    fSubj: 'Selected artwork / note',
    fMsg: 'Message *',
    fSend: 'Send Message',
    opt1: 'Original Paintings',
    opt2: 'Art Exhibitions',
    opt3: 'Custom Artwork',
    eName: 'Please enter your name.',
    eEmail: 'Please enter a valid email.',
    eMsg: 'Please write a short message.',
    sTitle: 'Thank you for your message!',
    sMail: 'Open in Email App',
    sNew: 'New Message',
    mAccession: 'Catalog ID',
    mArtist: 'Artist',
    mTech: 'Technique',
    mPrice: 'Pricing',
    mBtn: 'Inquire / Buy',
    mPrev: 'Previous work',
    mNext: 'Next work',
    inqShort: 'Inquire',
    emptyGallery: 'No artworks found in this category.',
  },
};
