import type { Lang } from './data/apps';

export const site = {
  name: 'Galerne Studio',
  email: 'contact@galernestudio.com',
  x: 'https://x.com/galernestudio',
  firefly: 'https://www.thelittlefirefly.co.uk',
  /** Cloudflare Turnstile site key for the project form (Cloudflare > Turnstile > Add widget). Leave empty to disable. */
  turnstileSiteKey: '',
  /** Umami (self-hosted, cookieless). Paste the website ID from Umami > Edit > Tracking code. */
  umami: {
    src: 'https://stats.galernestudio.com/script.js',
    websiteId: 'f9d115c4-134f-4395-90e0-47655ec1229c',
  },
};

/** Path for a page in a given language. `path` is the English path, e.g. "/apps/fidele". */
export function localePath(lang: Lang, path: string): string {
  const clean = path === '/' ? '' : path.replace(/\/$/, '');
  return lang === 'fr' ? `/fr${clean}` || '/fr' : clean || '/';
}

/** French “de”, or “d’” before a vowel (d’Ippo). */
const de = (name: string) => (/^[aeiouyéèêà]/i.test(name) ? `d’${name}` : `de ${name}`);

export const t = {
  en: {
    metaDesc: 'Galerne Studio is an independent software studio in Lyon, France, building focused apps for Android, iOS and Windows.',
    nav: { apps: 'Apps', about: 'About', work: 'Work with us', contact: 'Contact', switchLabel: 'Version française', switchText: 'FR', toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
    hero: {
      eyebrow: 'Independent software studio in Lyon, France',
      shelf: 'Popular apps',
      title: 'Small apps that do one thing well.',
      sub: 'Galerne Studio builds focused, privacy-minded apps for Android, iOS and Windows. No bloat, no dark patterns, just tools that work.',
      cta1: 'Browse the apps',
      cta2: 'Get in touch',
      stats: ['apps shipped', 'on Google Play', 'for Windows'],
    },
    apps: {
      title: 'Our apps',
      sub: (n: number, a: number, i: number, w: number) => `${n} apps we build and maintain ourselves: ${a} on Android, ${i} on iOS, ${w} on Windows, the rest on the web.`,
      filters: { all: 'All', android: 'Android', ios: 'iOS', windows: 'Windows', web: 'Web' },
      filterLabel: 'Filter apps by platform',
      details: 'Details',
      website: 'Website',
      play: 'Google Play',
      appStore: 'App Store',
      opensIn: (name: string) => `${name} website`,
      showAll: (n: number) => `Show ${n} more`,
      showLess: 'Show fewer',
    },
    about: {
      title: 'Named after a wind.',
      body: 'The galerne is the northwest wind that sweeps the French Atlantic coast: sudden, clear and cold. Galerne Studio is a small, independent studio in Lyon building software with the same spirit: light, fast and honest.',
      values: [
        { icon: 'clock', title: 'Focused', body: 'Each app solves one problem and gets out of your way.' },
        { icon: 'lock', title: 'Privacy-minded', body: 'We collect as little data as we can, and say clearly what we do collect.' },
        { icon: 'pin', title: 'Made in France', body: 'Designed, built and supported from Lyon.' },
      ],
    },
    contact: {
      title: 'Questions, bugs or ideas?',
      sub: 'Every message is read by the people who build the apps.',
      copy: 'Copy',
      copied: 'Copied',
      copyLabel: 'Copy the email address',
    },
    work: {
      eyebrow: 'Work with us',
      title: 'Need an app, a website or a SaaS?',
      sub: 'We build for clients too: Android and iOS apps, websites, SaaS products, desktop tools and backends. Tell us about your project and we will come back with a price estimate and next steps.',
      points: ['Fixed quote before any work starts', 'Code and accounts belong to you', 'Built and supported from Lyon, France'],
      name: 'Name',
      email: 'Email',
      company: 'Company (optional)',
      type: 'Project type',
      types: ['Mobile app', 'Website', 'SaaS / web app', 'Desktop software', 'Other'],
      timeline: 'Timeline (optional)',
      timelines: ['Flexible', 'Within a month', '1 to 3 months', '3 months or more'],
      message: 'Tell us about your project',
      messageHint: 'What should it do, who is it for, and anything that already exists (designs, an existing app, a deadline).',
      choose: 'Choose…',
      consent: 'Your details are only used to reply to your request and are never shared.',
      send: 'Send request',
      sending: 'Sending…',
      ok: 'Thanks! Your request has been sent. We will reply by email shortly.',
      error: 'Sorry, the message could not be sent. Please email us directly at',
    },
    footer: { legal: 'Legal notice', privacy: 'Privacy policies', rights: 'Lyon, France' },
    appPage: {
      breadcrumb: 'Apps',
      getPlay: 'Get it on Google Play',
      getAppStore: 'Download on the App Store',
      playWeb: 'Play in your browser',
      what: 'What it does',
      privacyTitle: 'Privacy',
      privacyBody: (name: string) => `How ${name} handles your data, ads and consent.`,
      privacyLink: 'Read the privacy policy',
      termsLink: 'Terms of use',
      supportTitle: 'Support',
    },
    privacy: {
      title: 'Privacy policies',
      intro: 'Each Galerne Studio app has its own privacy policy. Apps with their own website publish it there.',
      updated: 'Last updated',
      policyFor: (name: string) => `${name} privacy policy`,
    },
    terms: { termsFor: (name: string) => `${name} terms of use` },
    legal: { title: 'Legal notice' },
    notFound: { title: 'Page not found', body: 'This page does not exist or has moved.', back: 'Back to home' },
  },
  fr: {
    metaDesc: 'Galerne Studio est un studio de logiciels indépendant basé à Lyon, qui crée des applications simples et efficaces pour Android, iOS et Windows.',
    nav: { apps: 'Applications', about: 'À propos', work: 'Travailler avec nous', contact: 'Contact', switchLabel: 'English version', switchText: 'EN', toDark: 'Passer au thème sombre', toLight: 'Passer au thème clair' },
    hero: {
      eyebrow: 'Studio de logiciels indépendant à Lyon',
      shelf: 'Applis phares',
      title: 'Des applis qui vont à l’essentiel.',
      sub: 'Galerne Studio crée des applications simples et respectueuses de la vie privée pour Android, iOS et Windows. Sans superflu, sans pièges, juste des outils qui marchent.',
      cta1: 'Voir les applications',
      cta2: 'Nous contacter',
      stats: ['applications publiées', 'sur Google Play', 'pour Windows'],
    },
    apps: {
      title: 'Nos applications',
      sub: (n: number, a: number, i: number, w: number) => `${n} applications que nous développons et maintenons nous-mêmes : ${a} sur Android, ${i} sur iOS, ${w} sur Windows, les autres sur le web.`,
      filters: { all: 'Toutes', android: 'Android', ios: 'iOS', windows: 'Windows', web: 'Web' },
      filterLabel: 'Filtrer les applications par plateforme',
      details: 'Détails',
      website: 'Site web',
      play: 'Google Play',
      appStore: 'App Store',
      opensIn: (name: string) => `Site web ${de(name)}`,
      showAll: (n: number) => `Afficher ${n} de plus`,
      showLess: 'Afficher moins',
    },
    about: {
      title: 'Le nom d’un vent.',
      body: 'La galerne est le vent de nord-ouest qui balaie la côte atlantique : soudain, clair et froid. Galerne Studio est un petit studio indépendant, à Lyon, qui conçoit des logiciels dans le même esprit : légers, rapides et honnêtes.',
      values: [
        { icon: 'clock', title: 'Simples', body: 'Chaque appli résout un problème, puis se fait oublier.' },
        { icon: 'lock', title: 'Respect de la vie privée', body: 'Nous collectons le moins de données possible, et disons clairement lesquelles.' },
        { icon: 'pin', title: 'Fait en France', body: 'Conçu, développé et maintenu depuis Lyon.' },
      ],
    },
    contact: {
      title: 'Une question, un bug, une idée ?',
      sub: 'Chaque message est lu par ceux qui développent les applications.',
      copy: 'Copier',
      copied: 'Copié',
      copyLabel: 'Copier l’adresse e-mail',
    },
    work: {
      eyebrow: 'Travailler avec nous',
      title: 'Besoin d’une appli, d’un site ou d’un SaaS ?',
      sub: 'Nous développons aussi pour nos clients : applications Android et iOS, sites web, produits SaaS, logiciels de bureau et backends. Décrivez votre projet et nous revenons vers vous avec une estimation de prix et les prochaines étapes.',
      points: ['Devis ferme avant tout démarrage', 'Le code et les comptes vous appartiennent', 'Conçu et maintenu depuis Lyon'],
      name: 'Nom',
      email: 'E-mail',
      company: 'Entreprise (facultatif)',
      type: 'Type de projet',
      types: ['Application mobile', 'Site web', 'SaaS / application web', 'Logiciel de bureau', 'Autre'],
      timeline: 'Délai (facultatif)',
      timelines: ['Flexible', 'Sous un mois', '1 à 3 mois', '3 mois ou plus'],
      message: 'Parlez-nous de votre projet',
      messageHint: 'Ce qu’il doit faire, pour qui, et ce qui existe déjà (maquettes, appli existante, échéance).',
      choose: 'Choisir…',
      consent: 'Vos informations servent uniquement à répondre à votre demande et ne sont jamais partagées.',
      send: 'Envoyer la demande',
      sending: 'Envoi…',
      ok: 'Merci ! Votre demande a bien été envoyée. Nous vous répondons par e-mail très vite.',
      error: 'Désolé, le message n’a pas pu être envoyé. Écrivez-nous directement à',
    },
    footer: { legal: 'Mentions légales', privacy: 'Politiques de confidentialité', rights: 'Lyon, France' },
    appPage: {
      breadcrumb: 'Applications',
      getPlay: 'Disponible sur Google Play',
      getAppStore: 'Télécharger dans l’App Store',
      playWeb: 'Jouer dans le navigateur',
      what: 'Ce que fait l’appli',
      privacyTitle: 'Confidentialité',
      privacyBody: (name: string) => `Comment ${name} traite vos données, la publicité et votre consentement.`,
      privacyLink: 'Lire la politique de confidentialité',
      termsLink: 'Conditions d’utilisation',
      supportTitle: 'Assistance',
    },
    privacy: {
      title: 'Politiques de confidentialité',
      intro: 'Chaque application Galerne Studio a sa propre politique de confidentialité. Les applis qui ont leur propre site la publient sur celui-ci.',
      updated: 'Dernière mise à jour',
      policyFor: (name: string) => `Politique de confidentialité ${de(name)}`,
    },
    terms: { termsFor: (name: string) => `Conditions d’utilisation ${de(name)}` },
    legal: { title: 'Mentions légales' },
    notFound: { title: 'Page introuvable', body: 'Cette page n’existe pas ou a été déplacée.', back: 'Retour à l’accueil' },
  },
} as const;

export type Strings = (typeof t)['en'];
