export type Lang = 'en' | 'fr';
export type Kind = 'android' | 'ios' | 'windows' | 'web';

export interface AppEntry {
  slug: string;
  name: string;
  initial: string;
  bg: string;
  fg: string;
  kinds: Kind[];
  platform: Record<Lang, string>;
  desc: Record<Lang, string>;
  playUrl?: string;
  appStoreUrl?: string;
  msStoreUrl?: string;
  website?: Record<Lang, string>;
  /** Playable in a web browser at this URL (shown as a button on the app page) */
  webAppUrl?: string;
  /** true = has its own page on galernestudio.com */
  hasPage?: boolean;
  /** true = a content site, not software (not counted as an app) */
  content?: boolean;
}

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;
const appStore = (id: string) => `https://apps.apple.com/app/id${id}`;
const msStore = (id: string) => `https://apps.microsoft.com/detail/${id}`;
const same = (url: string) => ({ en: url, fr: url });

export const apps: AppEntry[] = [
  {
    slug: 'vulcainvpn',
    name: 'VulcainVPN',
    initial: 'V',
    bg: '#43292A',
    fg: '#FFB45C',
    kinds: ['android', 'windows'],
    platform: { en: 'Android · Windows', fr: 'Android · Windows' },
    desc: {
      en: 'A simple, private WireGuard VPN with servers in France.',
      fr: 'Un VPN WireGuard simple et privé, avec des serveurs en France.',
    },
    playUrl: play('com.vulcainvpn.app'),
    website: same('https://www.vulcainvpn.com'),
  },
  {
    slug: 'sideby',
    name: 'Sideby',
    initial: 'S',
    bg: '#1F6B5A',
    fg: '#FFFFFF',
    kinds: ['android', 'ios'],
    platform: { en: 'Android · iOS', fr: 'Android · iOS' },
    desc: {
      en: 'Offline conversation translator. Talk face to face, each in your own language.',
      fr: 'Traducteur de conversation hors ligne. Parlez face à face, chacun dans sa langue.',
    },
    playUrl: play('com.galernestudio.sideby'),
    appStoreUrl: appStore('6841928588'),
    website: same('https://www.sidebytranslator.com'),
  },
  {
    slug: 'topotree',
    name: 'Topotree',
    initial: 'T',
    bg: '#16171C',
    fg: '#FFFFFF',
    kinds: ['windows'],
    platform: { en: 'Windows', fr: 'Windows' },
    desc: {
      en: 'See exactly what is filling your drive. Full-disk scans in seconds, treemap and sunburst views.',
      fr: 'Voyez exactement ce qui remplit votre disque. Analyse complète en quelques secondes, vues treemap et sunburst.',
    },
    msStoreUrl: msStore('9NVT8Q45KNG5'),
    website: same('https://www.topotree.app'),
  },
  {
    slug: 'duplicate-finder',
    name: 'Duplicate Finder',
    initial: 'D',
    bg: '#E8743B',
    fg: '#0E1A24',
    kinds: ['windows'],
    platform: { en: 'Windows', fr: 'Windows' },
    desc: {
      en: 'Find and remove duplicate files fast. 14-day free trial, lifetime license.',
      fr: 'Trouvez et supprimez vos fichiers en double. Essai gratuit 14 jours, licence à vie.',
    },
    msStoreUrl: msStore('9N4QQ50QK0R6'),
    website: { en: 'https://getduplicatefinder.app', fr: 'https://getduplicatefinder.app/fr' },
  },
  {
    slug: 'fidele',
    name: 'Fidèle',
    initial: 'F',
    bg: '#0F2027',
    fg: '#7FE3F5',
    kinds: ['android'],
    platform: { en: 'Android', fr: 'Android' },
    desc: {
      en: 'All your loyalty cards in one wallet, with barcode and QR scanning.',
      fr: 'Toutes vos cartes de fidélité dans un seul portefeuille, avec scan des codes-barres et QR.',
    },
    playUrl: play('app.fidele.wallet'),
    hasPage: true,
  },
  {
    slug: 'kotoba-ciphers',
    name: 'Kotoba Ciphers',
    initial: 'K',
    bg: '#2B3A55',
    fg: '#FFFFFF',
    kinds: ['android'],
    platform: { en: 'Android · Game', fr: 'Android · Jeu' },
    desc: {
      en: 'Decode encrypted quotes from Sun Tzu, Musashi, the Stoics and more, letter by letter.',
      fr: 'Déchiffrez lettre par lettre des citations de Sun Tzu, Musashi, des stoïciens et d’autres.',
    },
    playUrl: play('io.github.ryosaeba35.kotobaciphers'),
    hasPage: true,
  },
  {
    slug: 'flecheo',
    name: 'Fléchéo',
    initial: 'F',
    bg: '#1E3A5F',
    fg: '#FFFFFF',
    kinds: ['android', 'web'],
    platform: { en: 'Android · Web · Game · French only', fr: 'Android · Web · Jeu' },
    desc: {
      en: 'French arrow-word puzzles (mots fléchés): over a thousand grids in three levels, with a daily grid and a keyboard made for the game.',
      fr: 'Des mots fléchés en français : plus de mille grilles en trois niveaux, une grille du jour et un clavier pensé pour le jeu.',
    },
    playUrl: play('com.galernestudio.flecheo'),
    webAppUrl: 'https://games.galernestudio.com/flecheo/',
    hasPage: true,
  },
  {
    slug: 'souffle',
    name: 'Souffle',
    initial: 'S',
    bg: '#1E2A5E',
    fg: '#6FD3BF',
    kinds: ['android'],
    platform: { en: 'Android', fr: 'Android' },
    desc: {
      en: 'Speak in any app, get clean, ready-to-send text. Voice dictation that removes the ums and fixes the punctuation.',
      fr: 'Parlez dans n’importe quelle appli, obtenez un texte propre, prêt à envoyer. La dictée vocale qui enlève les « euh » et corrige la ponctuation.',
    },
    playUrl: play('com.galernestudio.souffle'),
    hasPage: true,
  },
  {
    slug: 'hashi',
    name: 'Hashi',
    initial: 'H',
    bg: '#166A7C',
    fg: '#FFFFFF',
    kinds: ['android'],
    platform: { en: 'Android', fr: 'Android' },
    desc: {
      en: 'An AI interpreter in your pocket: talk face to face in 80+ languages, and translate menus, signs and labels from a photo.',
      fr: 'Un interprète IA dans votre poche : discutez face à face dans plus de 80 langues, et traduisez menus, panneaux et étiquettes en photo.',
    },
    playUrl: play('com.galernestudio.hashi'),
  },
  {
    slug: 'plume',
    name: 'Plume',
    initial: 'P',
    bg: '#15193B',
    fg: '#F4EFE6',
    kinds: ['android', 'ios'],
    platform: { en: 'Android · iOS', fr: 'Android · iOS' },
    desc: {
      en: 'Offline audio transcription. Lectures, meetings, interviews and voice notes turned into text on your phone, never uploaded.',
      fr: 'Transcription audio hors ligne. Cours, réunions, interviews et vocaux transformés en texte sur votre téléphone, sans jamais être envoyés.',
    },
    playUrl: play('com.galernestudio.plume'),
    appStoreUrl: appStore('6844108121'),
    hasPage: true,
  },
  {
    slug: 'kioku',
    name: 'Kioku',
    initial: 'K',
    bg: '#1B2A4A',
    fg: '#F5E6B8',
    kinds: ['android'],
    platform: { en: 'Android · Game', fr: 'Android · Jeu' },
    desc: {
      en: 'Brain training with real tricks for mental math and memory.',
      fr: 'Entraînement cérébral avec de vraies astuces de calcul mental et de mémoire.',
    },
    playUrl: play('com.galernestudio.kioku'),
    hasPage: true,
  },
  {
    slug: 'tallika',
    name: 'Tallika',
    initial: 'T',
    bg: '#D9472F',
    fg: '#FFF6EA',
    kinds: ['android'],
    platform: { en: 'Android', fr: 'Android' },
    desc: {
      en: 'A budget app kept like an account book. Offline, no ads, no account.',
      fr: 'Une appli de budget tenue comme un livre de comptes. Hors ligne, sans pub, sans compte.',
    },
    playUrl: play('com.galernestudio.tallika'),
    hasPage: true,
  },
  {
    slug: 'pintsu',
    name: 'Pintsu',
    initial: 'P',
    bg: '#1B1A1F',
    fg: '#FF5B4E',
    kinds: ['android', 'ios'],
    platform: { en: 'Android · iOS', fr: 'Android · iOS' },
    desc: {
      en: 'Photo collage maker. Up to 12 photos, layouts you resize by dragging the lines, and per-photo edits. Free with ads, no account.',
      fr: 'Créateur de collages photo. Jusqu’à 12 photos, des mises en page à redimensionner en glissant les lignes, et des retouches photo par photo. Gratuit avec pub, sans compte.',
    },
    playUrl: play('com.galernestudio.pintsu'),
    appStoreUrl: appStore('6844682542'),
    hasPage: true,
  },
  {
    slug: 'karui',
    name: 'Karui',
    initial: 'K',
    bg: '#C2411C',
    fg: '#FFF6E9',
    kinds: ['android'],
    // At launch: uncomment playUrl and remove "Coming soon" / "Bientôt" here and in appPages.karui.meta.
    platform: { en: 'Android · Coming soon', fr: 'Android · Bientôt' },
    desc: {
      en: 'File manager and storage cleaner. Find big files, WhatsApp media and lookalike photos, with a trash to change your mind.',
      fr: 'Gestionnaire de fichiers et nettoyeur de stockage. Trouvez les gros fichiers, les médias WhatsApp et les photos en double, avec une corbeille pour changer d’avis.',
    },
    // playUrl: play('com.galernestudio.karui'),
    hasPage: true,
  },
  {
    slug: 'ippo',
    name: 'Ippo',
    initial: 'I',
    bg: '#B33A28',
    fg: '#F7F4EA',
    kinds: ['android', 'ios'],
    // At launch: uncomment the store links and remove "Coming soon" / "Bientôt" here and in appPages.ippo.meta.
    platform: { en: 'Android · iOS · Coming soon', fr: 'Android · iOS · Bientôt' },
    desc: {
      en: 'One 2-minute action a day, drawn from a Japanese principle such as kaizen or wabi-sabi. Pick a goal and take one small step.',
      fr: 'Un geste de 2 minutes par jour, tiré d’un principe japonais comme le kaizen ou le wabi-sabi. Choisissez un objectif et faites un petit pas.',
    },
    // playUrl: play('com.galernestudio.ippo'),
    // appStoreUrl: appStore('APPLE_ID'),
    hasPage: true,
  },
  {
    slug: 'gardien',
    name: 'Gardien',
    initial: 'G',
    bg: '#1F5F4A',
    fg: '#F4F1EA',
    kinds: ['web'],
    platform: { en: 'SaaS · French only', fr: 'SaaS' },
    desc: {
      en: 'Building breakdowns, tracked until they are fixed. Residents report a broken light, door or lift with a photo, and the property manager gets it by email.',
      fr: 'Les pannes de l’immeuble, suivies jusqu’à la réparation. Les résidents signalent une lumière, une porte ou un ascenseur en panne avec une photo, et la régie est prévenue par e-mail.',
    },
    website: same('https://gardien-app.duckdns.org'),
  },
  {
    slug: 'firefly',
    name: 'The Little Firefly',
    initial: 'F',
    bg: '#D15400',
    fg: '#FFFFFF',
    kinds: ['web'],
    platform: { en: 'Web · Guides', fr: 'Web · Guides' },
    desc: {
      en: 'Practical guides for people moving to the UK to study, work or live.',
      fr: 'Des guides pratiques pour s’installer au Royaume-Uni pour étudier, travailler ou vivre.',
    },
    website: same('https://www.thelittlefirefly.co.uk'),
    content: true,
  },
];

/** Flagship apps, shown first and in the home page strip */
export const featured = ['vulcainvpn', 'sideby', 'duplicate-finder', 'souffle'];

const software = apps.filter((a) => !a.content);

export const counts = {
  total: software.length,
  android: apps.filter((a) => a.kinds.includes('android')).length,
  ios: apps.filter((a) => a.kinds.includes('ios')).length,
  windows: apps.filter((a) => a.kinds.includes('windows')).length,
};

export interface AppPageData {
  tagline: Record<Lang, string>;
  meta: Record<Lang, string>;
  features: { icon: 'scan' | 'cards' | 'lock' | 'book' | 'hint' | 'trophy' | 'calc' | 'globe' | 'mic' | 'sparkle' | 'play' | 'clock' | 'grid' | 'share'; title: Record<Lang, string>; body: Record<Lang, string> }[];
  supportHint: Record<Lang, string>;
  /** Optional text for the privacy card (defaults to the ads-and-consent one) */
  privacyBlurb?: Record<Lang, string>;
  /** Optional screenshots placed in /public/screenshots/<slug>/ */
  screenshots: string[];
  iconBg: string;
  iconFg: string;
  /** schema.org applicationCategory */
  category: string;
  /** Languages the app is available in (BCP 47) */
  languages: string[];
  /** Optional 1200x630 social image in /public, defaults to the studio image */
  ogImage?: string;
}

export const appPages: Record<string, AppPageData> = {
  ippo: {
    tagline: {
      en: 'Ippo means “one step” in Japanese. Each day, one 2-minute action drawn from a Japanese principle, to feel calmer, keep a habit or spend better.',
      fr: 'Ippo veut dire « un pas » en japonais. Chaque jour, un geste de 2 minutes tiré d’un principe japonais, pour trouver du calme, tenir une habitude ou mieux dépenser.',
    },
    meta: { en: 'Coming soon · Free with ads · Premium paid once · Android · iOS · 12 languages', fr: 'Bientôt · Gratuit avec pub · Premium en un seul achat · Android · iOS · 12 langues' },
    iconBg: '#B33A28',
    iconFg: '#F7F4EA',
    category: 'LifestyleApplication',
    languages: ['en', 'fr', 'es', 'pt-BR', 'zh-Hans', 'ja', 'ko', 'vi', 'th', 'hi', 'ar', 'bn'],
    screenshots: [],
    supportHint: {
      en: 'A reminder that doesn’t arrive, an odd translation, or a principle you would like to see? Write to us.',
      fr: 'Un rappel qui n’arrive pas, une traduction étrange, ou un principe que vous aimeriez voir ? Écrivez-nous.',
    },
    privacyBlurb: {
      en: 'No account, and your goal, notes and progress never leave your phone unless you back it up. The free version shows ads, personalised only if you agree, and Ippo Premium removes them. Read exactly what Ippo does with your data.',
      fr: 'Pas de compte, et votre objectif, vos notes et votre progression ne quittent jamais votre téléphone, sauf si vous le sauvegardez. La version gratuite affiche des publicités, personnalisées seulement si vous l’acceptez, et Ippo Premium les supprime. Découvrez précisément ce qu’Ippo fait de vos données.',
    },
    features: [
      {
        icon: 'clock',
        title: { en: 'Two minutes a day', fr: 'Deux minutes par jour' },
        body: {
          en: 'Choose calm, discipline, money, tidiness or relationships. Ippo gives you one small action a day, and adjusts it if it was too hard or too easy.',
          fr: 'Choisissez calme, discipline, argent, rangement ou relations. Ippo vous donne un petit geste par jour, et l’adapte s’il était trop dur ou trop facile.',
        },
      },
      {
        icon: 'book',
        title: { en: 'Principles with their real story', fr: 'Des principes et leur vraie histoire' },
        body: {
          en: 'Kaizen, kakeibo, danshari, omoiyari… Eleven principles, each with its origin explained and seven actions written for the app.',
          fr: 'Kaizen, kakeibo, danshari, omoiyari… Onze principes, chacun avec son origine expliquée et sept gestes écrits pour l’application.',
        },
      },
      {
        icon: 'hint',
        title: { en: 'Write it to remember it', fr: 'Écrire pour s’en souvenir' },
        body: {
          en: 'Some actions invite you to write a line: the habit you choose, the person you thank. Ippo shows it again when you need it.',
          fr: 'Certains gestes invitent à écrire une ligne : l’habitude choisie, la personne à remercier. Ippo vous la remontre au bon moment.',
        },
      },
      {
        icon: 'trophy',
        title: { en: 'Progress without pressure', fr: 'Progresser sans pression' },
        body: {
          en: 'Points, levels and a daily streak open new principles and themes. One rest day a week never breaks your streak.',
          fr: 'Des points, des niveaux et une série ouvrent de nouveaux principes et thèmes. Un jour de repos par semaine ne casse jamais votre série.',
        },
      },
      {
        icon: 'lock',
        title: { en: 'Your notes stay yours', fr: 'Vos notes restent chez vous' },
        body: {
          en: 'No account. Your goal, notes and progress stay on your phone, and reminders work without any server.',
          fr: 'Pas de compte. Votre objectif, vos notes et votre progression restent sur votre téléphone, et les rappels fonctionnent sans serveur.',
        },
      },
      {
        icon: 'sparkle',
        title: { en: 'Premium, paid once', fr: 'Premium, payé une seule fois' },
        body: {
          en: 'No ads, every principle and every theme. Or stay free and watch a short video when you want to open something early.',
          fr: 'Aucune pub, tous les principes et tous les thèmes. Ou restez en gratuit et regardez une courte vidéo pour ouvrir un contenu en avance.',
        },
      },
    ],
  },
  karui: {
    tagline: {
      en: 'Make room on your phone, and stay in control of what goes. Karui finds big files, WhatsApp media and lookalike photos, and lets you check everything before it is deleted.',
      fr: 'Faites de la place sur votre téléphone en gardant la main. Karui trouve les gros fichiers, les médias WhatsApp et les photos qui se ressemblent, et vous laisse tout vérifier avant de supprimer.',
    },
    meta: { en: 'Coming soon · Free with ads · Pro €4.99 once · Android', fr: 'Bientôt · Gratuit avec pub · Pro 4,99 € une fois · Android' },
    iconBg: '#F0603A',
    iconFg: '#FFF6E9',
    category: 'UtilitiesApplication',
    languages: ['en', 'fr'],
    screenshots: [],
    supportHint: {
      en: 'A file you can’t find, a wrong match, or a messaging app that is missing? Write to us.',
      fr: 'Un fichier introuvable, une mauvaise correspondance, ou une messagerie qui manque ? Écrivez-nous.',
    },
    privacyBlurb: {
      en: 'Karui needs access to your files to manage them, but your files, their names and your photos never leave your phone. The free version shows ads, personalised only if you agree, and Karui Pro removes them. Read exactly what Karui does with your data.',
      fr: 'Karui a besoin d’accéder à vos fichiers pour les gérer, mais vos fichiers, leurs noms et vos photos ne quittent jamais votre téléphone. La version gratuite affiche des publicités, personnalisées seulement si vous l’acceptez, et Karui Pro les supprime. Découvrez précisément ce que Karui fait de vos données.',
    },
    features: [
      {
        icon: 'book',
        title: { en: 'A real file manager', fr: 'Un vrai gestionnaire de fichiers' },
        body: {
          en: 'Browse your phone and SD card, search, sort, move, copy, rename and share. Big files are listed first when you need space.',
          fr: 'Parcourez votre téléphone et votre carte SD, recherchez, triez, déplacez, copiez, renommez et partagez. Les plus gros fichiers d’abord quand il faut de la place.',
        },
      },
      {
        icon: 'cards',
        title: { en: 'Duplicates and lookalikes', fr: 'Doublons et photos similaires' },
        body: {
          en: 'Karui finds identical files, and photos or videos that look the same, such as your original and the compressed copy WhatsApp keeps.',
          fr: 'Karui trouve les fichiers identiques, et les photos ou vidéos qui se ressemblent, comme votre original et la copie compressée que garde WhatsApp.',
        },
      },
      {
        icon: 'share',
        title: { en: 'Messaging apps, sorted', fr: 'Les messageries, triées' },
        body: {
          en: 'See what WhatsApp, Telegram and others left in your shared folders, largest first. Chat databases and backups are never touched.',
          fr: 'Voyez ce que WhatsApp, Telegram et d’autres ont laissé dans vos dossiers partagés, du plus gros au plus petit. Les bases de données et sauvegardes de conversations ne sont jamais touchées.',
        },
      },
      {
        icon: 'clock',
        title: { en: '30 days to change your mind', fr: '30 jours pour changer d’avis' },
        body: {
          en: 'Karui always asks before deleting, then keeps files in a trash for 30 days. Restoring is always free.',
          fr: 'Karui demande toujours avant de supprimer, puis garde les fichiers 30 jours dans une corbeille. Restaurer est toujours gratuit.',
        },
      },
      {
        icon: 'lock',
        title: { en: 'Your files stay yours', fr: 'Vos fichiers restent chez vous' },
        body: {
          en: 'No account. Everything is scanned and compared on your phone, and no file or file name is ever uploaded.',
          fr: 'Pas de compte. Tout est analysé et comparé sur votre téléphone, et aucun fichier ni nom de fichier n’est envoyé.',
        },
      },
      {
        icon: 'sparkle',
        title: { en: 'Pro, paid once', fr: 'Pro, payé une seule fois' },
        body: {
          en: 'No ads, every group of similar photos, and all extra copies selected in one tap. Or watch a short video to unlock the cleaning tools for 3 days.',
          fr: 'Aucune pub, tous les groupes de photos similaires, et toutes les copies en trop sélectionnées en un geste. Ou regardez une courte vidéo pour débloquer les outils de nettoyage pendant 3 jours.',
        },
      },
    ],
  },
  pintsu: {
    tagline: {
      en: 'Turn your photos into clean, balanced collages in seconds. Pick up to 12 photos, drag the lines to resize, tap a photo to edit it.',
      fr: 'Transformez vos photos en collages nets et équilibrés en quelques secondes. Choisissez jusqu’à 12 photos, glissez les lignes pour redimensionner, touchez une photo pour la retoucher.',
    },
    meta: { en: 'Free with ads · Android · iOS', fr: 'Gratuit avec pub · Android · iOS' },
    iconBg: '#1B1A1F',
    iconFg: '#FF5B4E',
    category: 'PhotographyApplication',
    languages: ['en'],
    screenshots: [],
    supportHint: {
      en: 'A layout you would like, a bug, or a photo that won’t load? Write to us.',
      fr: 'Une mise en page qui vous manque, un bug, ou une photo qui ne se charge pas ? Écrivez-nous.',
    },
    privacyBlurb: {
      en: 'No account, and your photos and collages never leave your phone unless you share them yourself. Pintsu is free thanks to one ad after you save a collage, personalised only if you agree. Read exactly what Pintsu does with your data.',
      fr: 'Pas de compte, et vos photos et vos collages ne quittent jamais votre téléphone, sauf si vous les partagez vous-même. Pintsu est gratuite grâce à une publicité après l’enregistrement d’un collage, personnalisée seulement si vous l’acceptez. Découvrez précisément ce que Pintsu fait de vos données.',
    },
    features: [
      {
        icon: 'grid',
        title: { en: 'Layouts that adapt', fr: 'Des mises en page qui s’adaptent' },
        body: {
          en: 'Grids, big + small and strips for 1 to 12 photos, in 1:1, 4:5, 3:4, 9:16, 2:3, 4:3 or 3:2. Drag the dividers to resize each part freely.',
          fr: 'Grilles, grande + petites et bandes pour 1 à 12 photos, en 1:1, 4:5, 3:4, 9:16, 2:3, 4:3 ou 3:2. Glissez les séparateurs pour redimensionner chaque zone librement.',
        },
      },
      {
        icon: 'sparkle',
        title: { en: 'Edit each photo', fr: 'Retouchez chaque photo' },
        body: {
          en: 'Zoom, reposition, rotate and flip. Seven filters, brightness, contrast and saturation. Add text in your own font and color, and swap or replace a photo in one tap.',
          fr: 'Zoom, recadrage, rotation et symétrie. Sept filtres, luminosité, contraste et saturation. Ajoutez du texte avec la police et la couleur de votre choix, et échangez ou remplacez une photo en un geste.',
        },
      },
      {
        icon: 'share',
        title: { en: 'Save and share', fr: 'Enregistrez et partagez' },
        body: {
          en: 'Spacing, rounded corners, border and background color, then a high resolution export to your photos or any app. Recent collages stay editable.',
          fr: 'Espacement, coins arrondis, bordure et couleur de fond, puis un export haute résolution vers vos photos ou n’importe quelle appli. Les collages récents restent modifiables.',
        },
      },
      {
        icon: 'lock',
        title: { en: 'Private by design', fr: 'Privé par conception' },
        body: {
          en: 'No account. Pintsu only sees the photos you pick, and your photos and collages are never uploaded.',
          fr: 'Pas de compte. Pintsu ne voit que les photos que vous choisissez, et vos photos et collages ne sont jamais envoyés.',
        },
      },
    ],
  },
  tallika: {
    tagline: {
      en: 'Keep count of every cent. Tallika is a budget app kept like an account book: note an expense in two taps, see where your money goes, and keep everything on your phone.',
      fr: 'Comptez chaque centime. Tallika est une appli de budget tenue comme un livre de comptes : notez une dépense en deux gestes, voyez où va votre argent, et gardez tout sur votre téléphone.',
    },
    meta: { en: 'Free · No ads · Android · 14 languages', fr: 'Gratuit · Sans pub · Android · 14 langues' },
    iconBg: '#D9472F',
    iconFg: '#FFF6EA',
    category: 'FinanceApplication',
    languages: ['en', 'fr', 'de', 'es', 'it', 'pt-PT', 'pt-BR', 'nl', 'pl', 'el', 'ja', 'ko', 'zh-Hans', 'zh-Hant'],
    screenshots: [],
    supportHint: {
      en: 'A bug, a backup that won’t restore, or a feature you miss? Write to us.',
      fr: 'Un bug, une sauvegarde qui ne se restaure pas, ou une fonction qui vous manque ? Écrivez-nous.',
    },
    privacyBlurb: {
      en: 'Tallika works offline. No account, no ads, no tracking: your accounts and transactions never leave your phone unless you share a backup yourself. Read exactly what Tallika does with your data.',
      fr: 'Tallika fonctionne hors ligne. Pas de compte, pas de publicité, pas de pistage : vos comptes et vos opérations ne quittent jamais votre téléphone, sauf si vous partagez vous-même une sauvegarde. Découvrez précisément ce que Tallika fait de vos données.',
    },
    features: [
      {
        icon: 'calc',
        title: { en: 'Note it in two taps', fr: 'Notez en deux gestes' },
        body: {
          en: 'Type the amount on the keypad, tap one of your usual categories, done. Transfers, payees and notes when you need them.',
          fr: 'Tapez le montant sur le pavé, touchez une de vos catégories habituelles, c’est noté. Virements, bénéficiaires et notes quand vous en avez besoin.',
        },
      },
      {
        icon: 'book',
        title: { en: 'An account book, not a spreadsheet', fr: 'Un livre de comptes, pas un tableur' },
        body: {
          en: 'Your month at a glance with a monthly budget, a summary month by month, and categories compared with the previous period.',
          fr: 'Votre mois d’un coup d’œil avec un budget mensuel, un résumé mois par mois, et des catégories comparées à la période précédente.',
        },
      },
      {
        icon: 'lock',
        title: { en: 'Offline and private', fr: 'Hors ligne et privé' },
        body: {
          en: 'No account, no ads, no tracking. Back up to Drive, email or Files with one tap, and restore on any phone.',
          fr: 'Pas de compte, pas de publicité, pas de pistage. Sauvegardez vers Drive, par e-mail ou dans Fichiers en un geste, et restaurez sur n’importe quel téléphone.',
        },
      },
      {
        icon: 'globe',
        title: { en: 'Every currency, 14 languages', fr: 'Toutes les devises, 14 langues' },
        body: {
          en: 'One account per bank, card or wallet, each in its own currency, with totals in your main one.',
          fr: 'Un compte par banque, carte ou portefeuille, chacun dans sa devise, avec des totaux dans votre devise principale.',
        },
      },
    ],
  },
  souffle: {
    tagline: {
      en: 'Speak in any app, Souffle writes it for you. Clean, punctuated, ready-to-send text in WhatsApp, Gmail, ChatGPT and everywhere else, with the keyboard you already use.',
      fr: 'Parlez dans n’importe quelle appli, Souffle l’écrit pour vous. Un texte propre, ponctué, prêt à envoyer dans WhatsApp, Gmail, ChatGPT et partout ailleurs, avec le clavier que vous utilisez déjà.',
    },
    meta: { en: 'Free · Pro €5.99/month · Android · 9 languages', fr: 'Gratuit · Pro 5,99 €/mois · Android · 9 langues' },
    iconBg: '#1E2A5E',
    iconFg: '#6FD3BF',
    category: 'ProductivityApplication',
    languages: ['en', 'fr', 'es', 'de', 'it', 'pt-BR', 'ja', 'ko', 'zh-Hans'],
    screenshots: [],
    supportHint: {
      en: 'A word Souffle keeps getting wrong, or an app where the capsule misbehaves? Write to us.',
      fr: 'Un mot que Souffle écrit toujours mal, ou une appli où la capsule se comporte mal ? Écrivez-nous.',
    },
    privacyBlurb: {
      en: 'Your voice is recorded only when you tap the capsule, and neither recordings nor texts are ever stored. Read exactly what Souffle processes, who processes it and for how long.',
      fr: 'Votre voix n’est enregistrée que lorsque vous touchez la capsule, et ni les enregistrements ni les textes ne sont conservés. Découvrez précisément ce que Souffle traite, par qui et combien de temps.',
    },
    features: [
      {
        icon: 'mic',
        title: { en: 'Dictate anywhere', fr: 'Dictez partout' },
        body: {
          en: 'A small capsule appears on your keyboard in every app. Tap, speak, tap again: the text is typed for you.',
          fr: 'Une petite capsule apparaît sur votre clavier dans toutes les applis. Touchez, parlez, touchez à nouveau : le texte est saisi pour vous.',
        },
      },
      {
        icon: 'sparkle',
        title: { en: 'Clean text, not a transcript', fr: 'Un texte propre, pas une transcription' },
        body: {
          en: 'Hesitations removed, punctuation and paragraphs added, self-corrections applied. Emails come out as emails.',
          fr: 'Hésitations supprimées, ponctuation et paragraphes ajoutés, corrections prises en compte. Les e-mails sortent comme des e-mails.',
        },
      },
      {
        icon: 'lock',
        title: { en: 'Nothing kept', fr: 'Rien n’est conservé' },
        body: {
          en: 'Recordings and texts are never stored or used to train AI. 2,000 words a week free, unlimited with Pro.',
          fr: 'Enregistrements et textes ne sont jamais conservés ni utilisés pour entraîner une IA. 2 000 mots par semaine gratuits, illimité avec Pro.',
        },
      },
    ],
  },
  plume: {
    tagline: {
      en: 'Turn lectures, meetings, interviews and voice notes into text, right on your phone. Plume transcribes offline: your audio is never uploaded.',
      fr: 'Transformez cours, réunions, interviews et vocaux en texte, directement sur votre téléphone. Plume transcrit hors ligne : votre audio n’est jamais envoyé.',
    },
    meta: { en: 'Free · Pro from €3.99/month · Android · iOS · 14 languages', fr: 'Gratuit · Pro dès 3,99 €/mois · Android · iOS · 14 langues' },
    iconBg: '#15193B',
    iconFg: '#F4EFE6',
    category: 'ProductivityApplication',
    languages: ['en', 'fr', 'it', 'es', 'de', 'nl', 'nb', 'pl', 'sv', 'fi', 'pt', 'ja', 'ko', 'zh-Hans'],
    screenshots: [],
    supportHint: {
      en: 'A word Plume keeps getting wrong, or a file that won’t import? Write to us.',
      fr: 'Un mot que Plume transcrit toujours mal, ou un fichier qui ne s’importe pas ? Écrivez-nous.',
    },
    privacyBlurb: {
      en: 'Transcription runs entirely on your phone. No account, no ads, no tracking, and your recordings and transcripts are never sent anywhere. Read exactly what Plume does with your data.',
      fr: 'La transcription se fait entièrement sur votre téléphone. Pas de compte, pas de publicité, pas de pistage, et vos enregistrements et transcriptions ne sont jamais envoyés. Découvrez précisément ce que Plume fait de vos données.',
    },
    features: [
      {
        icon: 'mic',
        title: { en: 'Record or import', fr: 'Enregistrez ou importez' },
        body: {
          en: 'Record with the screen off, import any audio or video file, or send a voice note to Plume from WhatsApp or any app.',
          fr: 'Enregistrez écran éteint, importez n’importe quel fichier audio ou vidéo, ou envoyez un vocal vers Plume depuis WhatsApp ou une autre appli.',
        },
      },
      {
        icon: 'lock',
        title: { en: 'Offline and private', fr: 'Hors ligne et privé' },
        body: {
          en: 'Speech recognition runs on the device. Works on a plane, in a lecture hall without Wi-Fi, anywhere.',
          fr: 'La reconnaissance vocale tourne sur l’appareil. Ça marche en avion, dans un amphi sans Wi-Fi, partout.',
        },
      },
      {
        icon: 'globe',
        title: { en: 'Many languages', fr: 'De nombreuses langues' },
        body: {
          en: 'Fast models for English and 24 European languages, for Chinese, Japanese and Korean, and Whisper for 99 languages.',
          fr: 'Des modèles rapides pour le français, l’anglais et 23 autres langues européennes, pour le chinois, le japonais et le coréen, et Whisper pour 99 langues.',
        },
      },
      {
        icon: 'book',
        title: { en: 'Text you can use', fr: 'Un texte exploitable' },
        body: {
          en: 'Timestamps you tap to listen, quick edits, search, and export to TXT, SRT and VTT subtitles or Word.',
          fr: 'Des horodatages à toucher pour réécouter, des corrections rapides, la recherche, et l’export en TXT, sous-titres SRT et VTT ou Word.',
        },
      },
      {
        icon: 'sparkle',
        title: { en: 'Who said what', fr: 'Qui a dit quoi' },
        body: {
          en: 'With Pro, Plume tells the speakers apart in meetings and interviews. Rename them once, and the names follow into every export. Still 100% on your phone.',
          fr: 'Avec Pro, Plume distingue les intervenants dans vos réunions et interviews. Renommez-les une fois, les noms suivent dans tous les exports. Toujours 100 % sur votre téléphone.',
        },
      },
      {
        icon: 'play',
        title: { en: 'Subtitles in your video', fr: 'Des sous-titres dans votre vidéo' },
        body: {
          en: 'With Pro, export your video with the subtitles burned in, in 1080p or 720p, ready for TikTok, Reels or YouTube. Preview them first, made on your phone, never uploaded.',
          fr: 'Avec Pro, exportez votre vidéo avec les sous-titres incrustés, en 1080p ou 720p, prête pour TikTok, Reels ou YouTube. Aperçu avant export, créée sur votre téléphone, jamais envoyée.',
        },
      },
      {
        icon: 'clock',
        title: { en: 'Live as you speak', fr: 'En direct pendant que vous parlez' },
        body: {
          en: 'While you record, each sentence appears as you finish it. Stop, and the transcript is ready. Bookmark key moments and find any word with search.',
          fr: 'Pendant l’enregistrement, chaque phrase s’affiche dès que vous la terminez. Arrêtez, la transcription est prête. Marquez les moments clés et retrouvez n’importe quel mot.',
        },
      },
    ],
  },
  fidele: {
    tagline: {
      en: 'All your loyalty cards in one place. Scan once, show the barcode at checkout, leave the plastic at home.',
      fr: 'Toutes vos cartes de fidélité au même endroit. Scannez une fois, présentez le code-barres en caisse, laissez le plastique à la maison.',
    },
    meta: { en: 'Free · Android', fr: 'Gratuit · Android' },
    iconBg: '#0F2027',
    iconFg: '#4DD9C8',
    category: 'LifestyleApplication',
    languages: ['en', 'fr'],
    screenshots: [],
    supportHint: {
      en: 'Found a bug or a card that won’t scan? Write to us.',
      fr: 'Un bug ou une carte qui ne se scanne pas ? Écrivez-nous.',
    },
    features: [
      {
        icon: 'scan',
        title: { en: 'Scan any card', fr: 'Scannez toutes vos cartes' },
        body: {
          en: 'Point the camera at a barcode or QR code, or type the number and pick the format.',
          fr: 'Visez le code-barres ou le QR code, ou saisissez le numéro et choisissez le format.',
        },
      },
      {
        icon: 'cards',
        title: { en: 'Swipe between cards', fr: 'Passez d’une carte à l’autre' },
        body: {
          en: 'Each card in its own color with the store logo. Turn the phone for a bigger barcode.',
          fr: 'Chaque carte a sa couleur et le logo de l’enseigne. Tournez le téléphone pour agrandir le code.',
        },
      },
      {
        icon: 'lock',
        title: { en: 'Your data, your phone', fr: 'Vos données restent sur votre téléphone' },
        body: {
          en: 'Cards are stored on the device. Export and import them as a backup file anytime.',
          fr: 'Les cartes sont stockées sur l’appareil. Exportez-les et importez-les en sauvegarde à tout moment.',
        },
      },
    ],
  },
  'kotoba-ciphers': {
    tagline: {
      en: 'Decode hidden wisdom, letter by letter. A word cipher puzzle game built on quotes from great thinkers.',
      fr: 'Déchiffrez la sagesse cachée, lettre par lettre. Un jeu de cryptogrammes construit sur les citations de grands penseurs.',
    },
    meta: { en: 'Free with ads · Android · EN / FR / JA', fr: 'Gratuit avec publicités · Android · EN / FR / JA' },
    iconBg: '#2B3A55',
    iconFg: '#FFFFFF',
    category: 'GameApplication',
    languages: ['en', 'fr', 'ja'],
    screenshots: [],
    supportHint: {
      en: 'Spotted a typo in a quote or a bug? Write to us.',
      fr: 'Une coquille dans une citation ou un bug ? Écrivez-nous.',
    },
    features: [
      {
        icon: 'book',
        title: { en: 'Timeless quotes', fr: 'Des citations intemporelles' },
        body: {
          en: 'Sun Tzu, Lao-Tzu, Confucius, Musashi, Bashō, Marcus Aurelius, Seneca and more.',
          fr: 'Sun Tzu, Lao-Tseu, Confucius, Musashi, Bashō, Marc Aurèle, Sénèque et d’autres.',
        },
      },
      {
        icon: 'hint',
        title: { en: 'Levels and hints', fr: 'Niveaux et indices' },
        body: {
          en: 'Several difficulty levels and a hint system when a puzzle resists.',
          fr: 'Plusieurs niveaux de difficulté et des indices quand une énigme résiste.',
        },
      },
      {
        icon: 'trophy',
        title: { en: 'Track your progress', fr: 'Suivez votre progression' },
        body: {
          en: 'Points, completion rate, best times and achievements. Play in English, French or Japanese.',
          fr: 'Points, taux de réussite, meilleurs temps et succès. Jouez en anglais, français ou japonais.',
        },
      },
    ],
  },
  flecheo: {
    tagline: {
      en: 'French arrow words, made for your phone. Over a thousand grids, a daily grid and a keyboard built for the game.',
      fr: 'Les mots fléchés, pensés pour le téléphone. Plus de mille grilles, une grille du jour et un clavier fait pour le jeu.',
    },
    meta: { en: 'Free with ads · Android and web browser · French', fr: 'Gratuit avec publicités · Android et navigateur · Français' },
    iconBg: '#1E3A5F',
    iconFg: '#FFFFFF',
    category: 'GameApplication',
    languages: ['fr'],
    screenshots: [],
    supportHint: {
      en: 'A wrong clue or a bug? Write to us.',
      fr: 'Une définition fausse ou un bug ? Écrivez-nous.',
    },
    features: [
      {
        icon: 'grid',
        title: { en: 'Three levels', fr: 'Trois niveaux' },
        body: {
          en: 'Easy, medium and hard grids, with new grids added regularly.',
          fr: 'Des grilles faciles, moyennes et difficiles, avec de nouvelles grilles ajoutées régulièrement.',
        },
      },
      {
        icon: 'clock',
        title: { en: 'Daily grid', fr: 'Grille du jour' },
        body: {
          en: 'A new grid every day, with your streak and stats saved on your phone.',
          fr: 'Une nouvelle grille chaque jour, avec votre série et vos statistiques enregistrées sur votre téléphone.',
        },
      },
      {
        icon: 'hint',
        title: { en: 'A keyboard for the game', fr: 'Un clavier pour le jeu' },
        body: {
          en: 'AZERTY, QWERTY or ABC, with direction, check and hint keys. Works on phones and tablets.',
          fr: 'AZERTY, QWERTY ou ABC, avec touches de direction, de vérification et d’indice. Sur téléphone et tablette.',
        },
      },
    ],
  },
  kioku: {
    tagline: {
      en: 'Train your brain with tricks you can actually use. Mental math and memory techniques, taught through science and history.',
      fr: 'Entraînez votre cerveau avec des astuces vraiment utiles. Calcul mental et techniques de mémoire, à travers la science et l’histoire.',
    },
    meta: { en: 'Free with ads · Android · 13 languages', fr: 'Gratuit avec publicités · Android · 13 langues' },
    iconBg: '#1B2A4A',
    iconFg: '#F5E6B8',
    category: 'GameApplication',
    languages: ['en', 'fr', 'de', 'es', 'it', 'pt-PT', 'pt-BR', 'nl', 'pl', 'el', 'ja', 'zh-Hans', 'zh-Hant'],
    screenshots: [],
    supportHint: {
      en: 'Found a bug or a mistake in a lesson? Write to us.',
      fr: 'Un bug ou une erreur dans une leçon ? Écrivez-nous.',
    },
    features: [
      {
        icon: 'calc',
        title: { en: 'Mental math', fr: 'Calcul mental' },
        body: {
          en: 'Real calculation tricks for everyday life, one new technique per lesson.',
          fr: 'De vraies astuces de calcul pour la vie de tous les jours, une nouvelle technique par leçon.',
        },
      },
      {
        icon: 'book',
        title: { en: 'Memory techniques', fr: 'Techniques de mémoire' },
        body: {
          en: 'Learn to memorise with inventions, dates and stories from Europe and Asia.',
          fr: 'Apprenez à mémoriser avec des inventions, des dates et des histoires d’Europe et d’Asie.',
        },
      },
      {
        icon: 'globe',
        title: { en: 'In 13 languages', fr: 'En 13 langues' },
        body: {
          en: 'Worlds of 10 lessons, with progress and stats saved on your phone.',
          fr: 'Des mondes de 10 leçons, avec progression et statistiques enregistrées sur votre téléphone.',
        },
      },
    ],
  },
};
