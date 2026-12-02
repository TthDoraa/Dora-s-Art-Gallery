import { Artwork, ExhibitionItem, Language, LocalizedText, ServiceItem } from '../types/gallery';
import imgCsizma from '../assets/artworks/csizma_98e8bed1.jpg';
import imgHarmas from '../assets/artworks/harmas_cbe4abc9.jpg';
import imgKanna from '../assets/artworks/kanna_96b0fd22.jpg';
import imgCsizma2 from '../assets/artworks/csizma2_d04a4bd2.jpg';
import imgKotli from '../assets/artworks/kotli_aa9d7727.jpg';
import imgHalas from '../assets/artworks/halas_29d23898.jpg';
import imgMansAbstract from '../assets/artworks/mans_abstract_57672c78.jpg';
import imgPortre from '../assets/artworks/portre_72a168c8.jpg';

export const ARTWORKS: Artwork[] = [
  {
    id: 1,
    accession: 'DAG-2026-01',
    wide: false,
    cat: 'stilllife',
    imageSrc: imgCsizma,
    catTxt: { hu: 'Csendélet', en: 'Still Life' },
    title: { hu: 'Fűzős bakancs', en: 'Lace-Up Boots' },
    medium: { hu: 'Pasztell, papír', en: 'Pastel on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Színes pasztellfestmény fűzős bőrbakancsról meleg okker és zöld tónusokkal.',
      en: 'Original pastel painting of lace-up boots with warm ochre and green tones.',
    },
  },
  {
    id: 2,
    accession: 'DAG-2026-02',
    wide: true,
    cat: 'series',
    imageSrc: imgHarmas,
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
    imageSrc: imgKanna,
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
    imageSrc: imgCsizma2,
    catTxt: { hu: 'Csendélet', en: 'Still Life' },
    title: { hu: 'Két csizma', en: 'Two Boots' },
    medium: { hu: 'Pasztell és szén, papír', en: 'Pastel & charcoal on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Két magas szárú csizma sárga kontúrfénnyel és meleg tónusokkal.',
      en: 'Tall boots rendered in pastel and charcoal with warm highlights.',
    },
  },
  {
    id: 5,
    accession: 'DAG-2026-05',
    wide: false,
    cat: 'stilllife',
    imageSrc: imgKotli,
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
    imageSrc: imgHalas,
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
    imageSrc: imgMansAbstract,
    catTxt: { hu: 'Figurális', en: 'Figurative' },
    title: { hu: 'Várakozás — Két alak', en: 'Waiting — Two Figures' },
    medium: { hu: 'Olajpasztell, papír', en: 'Oil pastel on paper' },
    price: { hu: 'Méret és technika alapján', en: 'Varies by size & technique' },
    desc: {
      hu: 'Két álló alak dinamikus ecset- és krétakezeléssel.',
      en: 'Two standing figures in expressive oil pastel strokes.',
    },
  },
  {
    id: 8,
    accession: 'DAG-2026-08',
    wide: false,
    cat: 'figurative',
    imageSrc: imgPortre,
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
      en: 'Prices vary depending on the size, technique and artist',
    },
    desc: {
      hu: 'Galériánk tehetséges művészek által készített, egyedi, eredeti festményeket kínál. Minden alkotás megismételhetetlen, és segít kreativitást és szépséget vinni otthonába.',
      en: 'Our gallery offers unique, original paintings created by talented artists. Each artwork is one of a kind and helps customers bring creativity and beauty into their homes.',
    },
  },
  {
    num: '02',
    type: 'Art Exhibitions',
    title: { hu: 'Művészeti kiállítások', en: 'Art Exhibitions' },
    price: {
      hu: 'Ingyenes belépés vagy jegyes rendezvények.',
      en: 'Free entry or ticket-based events.',
    },
    desc: {
      hu: 'Művészeti kiállításokat szervezünk, ahol a látogatók különböző művészeti stílusokat fedezhetnek fel, találkozhatnak az alkotókkal, és kreatív élményekkel gazdagodhatnak.',
      en: 'We organize art exhibitions where visitors can discover different artistic styles, meet artists and enjoy creative experiences.',
    },
  },
  {
    num: '03',
    type: 'Custom Artwork',
    title: { hu: 'Egyedi műalkotás rendelésre', en: 'Custom Artwork' },
    price: {
      hu: 'Egyedi árajánlat az ügyfél kérése alapján',
      en: 'Individual quotation based on the customer’s request',
    },
    desc: {
      hu: 'Ügyfeleink személyre szabott festményeket rendelhetnek saját elképzeléseik, ízlésük vagy különleges alkalom alapján. Minden alkotás gondossággal és kreativitással készül.',
      en: 'Customers can order personalized paintings based on their ideas, preferences or special occasion. Each artwork is made with care and creativity.',
    },
  },
];

export const EXHIBITIONS: ExhibitionItem[] = [
  {
    num: '01',
    dateRange: { hu: '2026. Ősz – Tél', en: 'Autumn – Winter 2026' },
    location: { hu: 'Petőfi utca 6., Hódmezővásárhely', en: 'Petőfi street 6, Hódmezővásárhely' },
    status: { hu: 'Ingyenes / Jegyes rendezvény', en: 'Free entry / Ticketed' },
    title: {
      hu: 'Nyitó kiállítás — Pasztellek és Szénrajzok',
      en: 'Opening Exhibition — Pastels & Charcoal',
    },
    desc: {
      hu: 'Tóth Enikő Dóra válogatott munkái Hódmezővásárhelyen (Petőfi utca 6.). Találkozzon személyesen az alkotóval.',
      en: 'Selected works by Tóth Enikő Dóra in Hódmezővásárhely (Petőfi street 6). Meet the artist in person.',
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
      hu: 'Különböző művészeti stílusok bemutatója és kötetlen beszélgetés az alkotókkal.',
      en: 'Discover diverse artistic styles and enjoy creative experiences with visiting artists.',
    },
  },
];

export interface TeamMember {
  num: string;
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    num: '01',
    name: 'Tóth Enikő Dóra',
    role: { hu: 'Alapító és vezető alkotó', en: 'Founder & Lead Artist' },
    bio: {
      hu: 'A galéria művészeti irányát vezeti, eredeti pasztell-, olajpasztell- és szénrajzokat, valamint egyedi megrendeléseket készít.',
      en: 'Guides the artistic direction of the gallery and creates original pastel, oil pastel, and charcoal works as well as bespoke commissions.',
    },
  },
  {
    num: '02',
    name: 'Kiss Barnabás',
    role: { hu: 'Kurátor és kiállításszervező', en: 'Curator & Exhibition Coordinator' },
    bio: {
      hu: 'A szezonális kiállítások megszervezéséért, a vendégalkotók koordinálásáért és a galériás eseményekért felel.',
      en: 'Organizes seasonal exhibitions, coordinates visiting artists, and curates welcoming gallery events for guests.',
    },
  },
  {
    num: '03',
    name: 'Nagy Eszter',
    role: { hu: 'Ügyfélkapcsolat és egyedi rendelések', en: 'Collector Relations & Custom Orders' },
    bio: {
      hu: 'Segíti a látogatókat a műalkotásokkal kapcsolatos kérdésekben, keretezési tanácsadásban és egyedi árajánlatok készítésében.',
      en: 'Assists visitors with artwork inquiries, framing advice, and individual quotations for custom-made paintings.',
    },
  },
];

export const TRANSLATIONS: Record<
  Language,
  {
    menuBtn: string;
    closeMenu: string;
    themeDark: string;
    themeLight: string;
    navHome: string;
    navAbout: string;
    navGallery: string;
    navExhibitions: string;
    navContact: string;
    navCta: string;
    navPrivacy: string;
    navTerms: string;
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
    mvvHeading: string;
    mvv1T: string;
    mvv1D: string;
    mvv2T: string;
    mvv2D: string;
    mvv3T: string;
    mvv3D: string;
    teamHeading: string;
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
    privTitle: string;
    privLead: string;
    privH1: string;
    privP1: string;
    privH2: string;
    privP2: string;
    privH3: string;
    privP3: string;
    termsTitle: string;
    termsLead: string;
    termsH1: string;
    termsP1: string;
    termsH2: string;
    termsP2: string;
    termsH3: string;
    termsP3: string;
  }
> = {
  en: {
    menuBtn: 'Menu',
    closeMenu: 'Close',
    themeDark: 'Dark',
    themeLight: 'Light',
    navHome: 'Home',
    navAbout: 'About Us',
    navGallery: 'Gallery',
    navExhibitions: 'Exhibitions',
    navContact: 'Contact',
    navCta: 'Inquire',
    navPrivacy: 'Privacy Policy',
    navTerms: 'Terms / Legal Notice',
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
    mvvHeading: 'Mission, Vision & Values',
    mvv1T: 'Mission',
    mvv1D:
      'To bring original, handcrafted artworks closer to everyday spaces and connect visitors directly with the people behind the paintings.',
    mvv2T: 'Vision',
    mvv2D:
      'To foster an open gallery space in Hódmezővásárhely where every viewer discovers their own personal emotion and meaning in art.',
    mvv3T: 'Values',
    mvv3D:
      'Authenticity, unhurried craftsmanship, respect for materials, and welcoming personal dialogue with every guest.',
    teamHeading: 'Our Team (Fictional Roles)',
    galLead:
      'Available works and portfolio references. Click any artwork to view details or send an inquiry.',
    catAll: 'All (8)',
    catStill: 'Still Life',
    catFig: 'Portraits & Figures',
    catSeries: 'Series',
    exLead:
      'We organize art exhibitions where visitors can discover different artistic styles, meet artists and enjoy creative experiences. (Free entry or ticket-based events.)',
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
    eEmail: 'Please enter a valid email address.',
    eMsg: 'Please write a message (at least 5 characters).',
    sTitle: 'Demo Confirmation',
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
    privTitle: 'Privacy Policy',
    privLead: 'Information on how this educational demonstration website handles visitor input.',
    privH1: '1. Educational Demo Notice',
    privP1:
      'This website for Dora’s Art Gallery is created strictly as an educational and portfolio demonstration project. It does not collect, process, track, transmit, or store real personal visitor data.',
    privH2: '2. Contact Form Handling',
    privP2:
      'The contact form operates exclusively in your local browser for demonstration purposes. Entered names, email addresses, and messages are validated client-side to show a sample confirmation and are never sent to a server or saved in a database.',
    privH3: '3. Cookies & Analytics',
    privP3:
      'No advertising cookies, third-party analytics, or behavioral tracking tools are used on this website.',
    termsTitle: 'Terms / Legal Notice',
    termsLead:
      'Fictional corporate details, sample terms, and educational disclaimer for Dora’s Art Gallery.',
    termsH1: '1. Corporate Information (Fictional Demo)',
    termsP1:
      'Official name: Dora’s Art Gallery · Legal structure: Sole Proprietorship · Founder: Tóth Enikő Dóra · Founding date: 2026.11.24 · Address: Hungary, 6800 Hódmezővásárhely, Petőfi street 6 · Registration / Tax ID: HU2026112413 · Website: dorasartgaallery.vercel.app · Email: doras.art.gallery@gmail.com · Mock Phone: 0640450541.',
    termsH2: '2. Sample Offerings & Terms',
    termsP2:
      'Original paintings are priced individually based on size, technique, and artist. Art exhibitions are held either with free entry or as ticket-based events. Custom artwork commissions are quoted individually according to customer specifications.',
    termsH3: '3. Educational Disclaimer & Artwork Rights',
    termsP3:
      'All displayed company registration numbers, mock telephone lines, and sample commercial terms are fictional and presented solely for educational demonstration. Original artwork photographs remain the intellectual property of Tóth Enikő Dóra.',
  },
  hu: {
    menuBtn: 'Menü',
    closeMenu: 'Bezárás',
    themeDark: 'Sötét',
    themeLight: 'Világos',
    navHome: 'Kezdőlap',
    navAbout: 'Rólunk',
    navGallery: 'Galéria',
    navExhibitions: 'Kiállítások',
    navContact: 'Kapcsolat',
    navCta: 'Ajánlatkérés',
    navPrivacy: 'Adatvédelem',
    navTerms: 'Jogi nyilatkozat',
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
    mvvHeading: 'Küldetés, Vízió és Értékek',
    mvv1T: 'Küldetés',
    mvv1D:
      'Hogy kézzel készült, eredeti műalkotásokat vigyünk közel a mindennapi terekhez, és közvetlen kapcsolatot teremtsünk a látogatók és az alkotók között.',
    mvv2T: 'Vízió',
    mvv2D:
      'Egy olyan nyitott hódmezővásárhelyi galéria fenntartása, ahol minden néző megtalálja a saját érzéseit és gondolatait a képekben.',
    mvv3T: 'Értékek',
    mvv3D:
      'Hitelesség, elmélyült kézműves munka, az anyagok tisztelete és nyitott, személyes párbeszéd minden vendéggel.',
    teamHeading: 'Csapatunk (Kitalált szerepkörök)',
    galLead:
      'Eladó és referencia művek. Kattintson bármelyik képre a nagyításhoz vagy az érdeklődéshez.',
    catAll: 'Mind (8)',
    catStill: 'Csendélet',
    catFig: 'Portré & Figurális',
    catSeries: 'Sorozat',
    exLead:
      'Művészeti kiállításainkon a látogatók különböző stílusokat fedezhetnek fel, találkozhatnak az alkotókkal és kreatív élményekkel gazdagodhatnak. (Ingyenes vagy jegyes rendezvények.)',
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
    eMsg: 'Írjon legalább 5 karakteres üzenetet.',
    sTitle: 'Demó visszaigazolás',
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
    privTitle: 'Adatvédelmi nyilatkozat',
    privLead: 'Tájékoztató arról, hogyan kezeli ez az oktatási demó weboldal a látogatói adatokat.',
    privH1: '1. Oktatási demó tájékoztató',
    privP1:
      'A Dora’s Art Gallery jelen weboldala kizárólag oktatási és portfólió bemutatási céllal készült. Nem gyűjt, nem dolgoz fel, nem továbbít és nem tárol valós személyes látogatói adatokat.',
    privH2: '2. Kapcsolatfelvételi űrlap működése',
    privP2:
      'A kapcsolatfelvételi űrlap kizárólag helyben, a böngészőben fut bemutató jelleggel. A beírt nevek, e-mail címek és üzenetek ellenőrzése a böngészőben történik egy minta-visszaigazolás megjelenítéséhez; valós szerverre vagy adatbázisba nem kerülnek elküldésre.',
    privH3: '3. Sütik és nyomkövetés',
    privP3:
      'A weboldal nem használ hirdetési sütiket, külső analitikát vagy látogatókövető eszközöket.',
    termsTitle: 'Jogi nyilatkozat és Feltételek',
    termsLead:
      'Kitalált vállalati adatok, minta feltételek és oktatási nyilatkozat a Dora’s Art Gallery számára.',
    termsH1: '1. Vállalati adatok (Kitalált demó)',
    termsP1:
      'Hivatalos név: Dora’s Art Gallery · Vállalkozási forma: Egyéni vállalkozás · Alapító: Tóth Enikő Dóra · Alapítás dátuma: 2026.11.24 · Cím: 6800 Hódmezővásárhely, Petőfi utca 6. · Nyilvántartási / Adószám: HU2026112413 · Weboldal: dorasartgaallery.vercel.app · E-mail: doras.art.gallery@gmail.com · Demó telefon: 0640450541.',
    termsH2: '2. Minta szolgáltatások és feltételek',
    termsP2:
      'Az eredeti festmények ára a mérettől, technikától és az alkotótól függ. A művészeti kiállítások ingyenes belépéssel vagy jegyes rendezvényként kerülnek megrendezésre. Az egyedi műalkotások árazása személyre szabott árajánlat alapján történik.',
    termsH3: '3. Oktatási nyilatkozat és szerzői jogok',
    termsP3:
      'A megjelenített cégjegyzékszámok, bemutató telefonszámok és minta feltételek kizárólag oktatási célú bemutatóként szerepelnek. Az eredeti műalkotások fotói Tóth Enikő Dóra szellemi tulajdonát képezik.',
  },
};
