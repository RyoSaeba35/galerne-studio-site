import type { Lang } from './apps';

export interface Section { h: string; id?: string; p?: string[]; ul?: string[] }
export interface Policy { updated: string; sections: Record<Lang, Section[]> }

// Shared blocks -------------------------------------------------------------

const controller = {
  en: {
    h: 'Who is responsible',
    p: [
      'The data controller is Pierre Libran, sole trader (entrepreneur individuel) trading as Galerne Studio, 23 rue Dumenge, 69004 Lyon, France. Contact: contact@galernestudio.com.',
    ],
  },
  fr: {
    h: 'Responsable du traitement',
    p: [
      'Le responsable du traitement est Pierre Libran, entrepreneur individuel exerçant sous le nom commercial Galerne Studio, 23 rue Dumenge, 69004 Lyon, France. Contact : contact@galernestudio.com.',
    ],
  },
};

const rights = {
  en: {
    h: 'Your rights',
    p: [
      'Under the GDPR you have the right to access, correct and delete your personal data, to object to or restrict its processing, to data portability, and to withdraw your consent at any time. Most data stays on your device, so uninstalling the app deletes it.',
      'To exercise your rights, write to contact@galernestudio.com. You can also lodge a complaint with the French data protection authority, the CNIL (www.cnil.fr).',
    ],
  },
  fr: {
    h: 'Vos droits',
    p: [
      'Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité de vos données, ainsi que du droit de retirer votre consentement à tout moment. La plupart des données restent sur votre appareil : désinstaller l’application les supprime.',
      'Pour exercer vos droits, écrivez à contact@galernestudio.com. Vous pouvez aussi introduire une réclamation auprès de la CNIL (www.cnil.fr).',
    ],
  },
};

const ads = {
  en: {
    h: 'Advertising',
    p: [
      'The app shows ads from two sources: Unity LevelPlay, an ad mediation service operated by Unity Technologies that selects ads from several advertising networks, and Galerne Studio’s own ad server, which promotes our apps and partner offers.',
      'When you first open the app, a consent form lets you choose whether ads can be personalised. With your consent, LevelPlay and its partner networks may use your device’s advertising ID, IP address, approximate location, device information and interactions with ads to personalise ads and measure their performance. Without consent, ads are not personalised, and limited data is still used for frequency capping, fraud prevention and aggregated reporting.',
      'Our own ad server receives the app name and ad placement with each request, and sees your IP address as part of the network connection. It counts impressions and clicks per ad and does not build a profile of you. Ad images are downloaded from our storage provider.',
      'The app reads your advertising ID on the device only to recognise our own test devices. It is never sent to us.',
      'You can change your consent choice at any time from the privacy options in the app, and reset or delete your advertising ID in your Android settings. Unity’s privacy policy: unity.com/legal/game-player-and-app-user-privacy-policy.',
    ],
  },
  fr: {
    h: 'Publicité',
    p: [
      'L’application affiche des publicités provenant de deux sources : Unity LevelPlay, un service de médiation publicitaire exploité par Unity Technologies qui sélectionne des annonces auprès de plusieurs régies, et le serveur publicitaire de Galerne Studio, qui fait la promotion de nos applications et d’offres partenaires.',
      'À la première ouverture, un formulaire de consentement vous permet de choisir si les publicités peuvent être personnalisées. Avec votre consentement, LevelPlay et ses régies partenaires peuvent utiliser l’identifiant publicitaire de votre appareil, votre adresse IP, votre localisation approximative, des informations sur l’appareil et vos interactions avec les publicités pour les personnaliser et en mesurer les performances. Sans consentement, les publicités ne sont pas personnalisées, et des données limitées restent utilisées pour plafonner leur fréquence, lutter contre la fraude et produire des statistiques agrégées.',
      'Notre propre serveur publicitaire reçoit, à chaque requête, le nom de l’application et l’emplacement publicitaire, et voit votre adresse IP du fait de la connexion réseau. Il compte les affichages et les clics par publicité et ne constitue aucun profil vous concernant. Les images publicitaires sont téléchargées depuis notre prestataire de stockage.',
      'L’application lit votre identifiant publicitaire sur l’appareil uniquement pour reconnaître nos propres appareils de test. Il ne nous est jamais transmis.',
      'Vous pouvez modifier votre choix à tout moment depuis les options de confidentialité de l’application, et réinitialiser ou supprimer votre identifiant publicitaire dans les réglages Android. Politique de confidentialité de Unity : unity.com/legal/game-player-and-app-user-privacy-policy.',
    ],
  },
};

const changes = {
  en: { h: 'Changes', p: ['If this policy changes, the new version will be published on this page with an updated date.'] },
  fr: { h: 'Modifications', p: ['En cas de modification, la nouvelle version sera publiée sur cette page avec une date mise à jour.'] },
};

// Pintsu runs on Android and iPhone, so its ad section covers both.
const pintsuAds = {
  en: {
    h: 'Advertising',
    id: 'ads',
    p: [
      'Pintsu shows one ad, on the screen that appears after you save a collage. Ads come from two sources: Unity LevelPlay, an ad mediation service operated by Unity Technologies that selects ads from several advertising networks (including Google AdMob, Unity Ads and ironSource Ads), and Galerne Studio’s own ad server, which promotes our apps and partner offers. Ads never see your photos or collages.',
      'When you first open the app in the European Economic Area, the United Kingdom or Switzerland, a consent form from Google lets you choose whether ads can be personalised. With your consent, LevelPlay and its partner networks may use your device’s advertising ID, your IP address, approximate location derived from it, device information and your interactions with ads to personalise ads and measure their performance. Without consent, ads are not personalised, and limited data is still used for frequency capping, fraud prevention and aggregated reporting.',
      'On iPhone, Pintsu shows Apple’s “Allow Pintsu to track your activity” prompt once, after the consent form. If you allow it, the advertising identifier (IDFA) is shared with LevelPlay and its partner networks to personalise ads and measure them across apps and websites of other companies. If you ask Pintsu not to track, the IDFA is not available and ads are not personalised with it. You can change this at any time in Settings > Privacy & Security > Tracking.',
      'Our own ad server receives the app name and ad placement with each request, and sees your IP address as part of the network connection. It counts impressions and clicks per ad and does not build a profile of you. Ad images are downloaded from our storage provider.',
      'To recognise our own test devices, the app reads your advertising ID on Android, or the vendor identifier that iOS gives to our apps on iPhone, and compares it on the device with a built-in list. It is never sent to us.',
      'You can change your consent choice at any time in Pintsu > Settings > Ad privacy choices (shown where the law requires it). On Android you can reset or delete your advertising ID in your device settings. Unity’s privacy policy: unity.com/legal/game-player-and-app-user-privacy-policy. Google’s: policies.google.com/privacy.',
    ],
  },
  fr: {
    h: 'Publicité',
    id: 'ads',
    p: [
      'Pintsu affiche une publicité, sur l’écran qui apparaît après l’enregistrement d’un collage. Les publicités proviennent de deux sources : Unity LevelPlay, un service de médiation publicitaire exploité par Unity Technologies qui sélectionne des annonces auprès de plusieurs régies (dont Google AdMob, Unity Ads et ironSource Ads), et le serveur publicitaire de Galerne Studio, qui fait la promotion de nos applications et d’offres partenaires. Les publicités n’ont jamais accès à vos photos ni à vos collages.',
      'À la première ouverture de l’application dans l’Espace économique européen, au Royaume-Uni ou en Suisse, un formulaire de consentement de Google vous permet de choisir si les publicités peuvent être personnalisées. Avec votre consentement, LevelPlay et ses régies partenaires peuvent utiliser l’identifiant publicitaire de votre appareil, votre adresse IP, la localisation approximative qui en découle, des informations sur l’appareil et vos interactions avec les publicités pour les personnaliser et en mesurer les performances. Sans consentement, les publicités ne sont pas personnalisées, et des données limitées restent utilisées pour plafonner leur fréquence, lutter contre la fraude et produire des statistiques agrégées.',
      'Sur iPhone, Pintsu affiche une fois la demande d’Apple « Autoriser Pintsu à suivre votre activité », après le formulaire de consentement. Si vous l’autorisez, l’identifiant publicitaire (IDFA) est partagé avec LevelPlay et ses régies partenaires pour personnaliser les publicités et les mesurer dans les applications et sites d’autres entreprises. Si vous demandez à Pintsu de ne pas vous suivre, l’IDFA n’est pas accessible et les publicités ne sont pas personnalisées avec lui. Vous pouvez changer ce choix à tout moment dans Réglages > Confidentialité et sécurité > Suivi.',
      'Notre propre serveur publicitaire reçoit, à chaque requête, le nom de l’application et l’emplacement publicitaire, et voit votre adresse IP du fait de la connexion réseau. Il compte les affichages et les clics par publicité et ne constitue aucun profil vous concernant. Les images publicitaires sont téléchargées depuis notre prestataire de stockage.',
      'Pour reconnaître nos propres appareils de test, l’application lit votre identifiant publicitaire sur Android, ou l’identifiant fournisseur qu’iOS attribue à nos applications sur iPhone, et le compare sur l’appareil à une liste intégrée. Il ne nous est jamais transmis.',
      'Vous pouvez modifier votre choix à tout moment dans Pintsu > Réglages > Confidentialité des annonces (affiché lorsque la loi l’exige). Sur Android, vous pouvez réinitialiser ou supprimer votre identifiant publicitaire dans les réglages de l’appareil. Politique de confidentialité de Unity : unity.com/legal/game-player-and-app-user-privacy-policy. Celle de Google : policies.google.com/privacy.',
    ],
  },
};

// Policies ------------------------------------------------------------------

export const policies: Record<string, Policy> = {
  fidele: {
    updated: '2026-10-25',
    sections: {
      en: [
        controller.en,
        {
          h: 'Your cards stay on your phone',
          p: ['Fidèle has no account and no server. The cards you add (store name, card number, barcode format, colour, photo and store website) are stored only on your device. We never receive them.'],
        },
        {
          h: 'Camera',
          p: ['The camera is used only to scan barcodes and QR codes, and to take a card photo if you choose to. Scanning happens on the device. Photos are stored locally with the card.'],
        },
        {
          h: 'Store logos',
          p: ['When you enter a store’s website, the app downloads its logo from Google’s favicon service. This request sends the website name and your IP address to Google. No card number or other card data is sent.'],
        },
        ads.en,
        {
          h: 'Backups',
          p: ['The export feature creates a backup file of your cards and opens your phone’s share menu. Where that file goes is your choice; we never receive it.'],
        },
        {
          h: 'Children',
          p: ['Fidèle is not directed at children.'],
        },
        rights.en,
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'Vos cartes restent sur votre téléphone',
          p: ['Fidèle n’a ni compte ni serveur. Les cartes que vous ajoutez (nom de l’enseigne, numéro, format du code-barres, couleur, photo et site de l’enseigne) sont stockées uniquement sur votre appareil. Nous ne les recevons jamais.'],
        },
        {
          h: 'Appareil photo',
          p: ['L’appareil photo sert uniquement à scanner les codes-barres et QR codes, et à photographier une carte si vous le souhaitez. Le scan est réalisé sur l’appareil. Les photos sont stockées localement avec la carte.'],
        },
        {
          h: 'Logos des enseignes',
          p: ['Lorsque vous indiquez le site web d’une enseigne, l’application télécharge son logo via le service de favicons de Google. Cette requête transmet le nom du site et votre adresse IP à Google. Aucun numéro de carte ni autre donnée de carte n’est envoyé.'],
        },
        ads.fr,
        {
          h: 'Sauvegardes',
          p: ['La fonction d’export crée un fichier de sauvegarde de vos cartes et ouvre le menu de partage du téléphone. Vous choisissez où envoyer ce fichier ; nous ne le recevons jamais.'],
        },
        {
          h: 'Enfants',
          p: ['Fidèle ne s’adresse pas aux enfants.'],
        },
        rights.fr,
        changes.fr,
      ],
    },
  },
  'kotoba-ciphers': {
    updated: '2026-11-14',
    sections: {
      en: [
        controller.en,
        {
          h: 'Gameplay data',
          p: ['Kotoba Ciphers has no account. Your progress, scores, best times, achievements and settings are stored only on your device. Puzzles work offline and we never receive your game data.'],
        },
        {
          h: 'Puzzle server',
          p: ['The app downloads new puzzles and the daily challenge from our server. Our server sees your IP address as part of the network connection. It appears only in short-lived technical logs, used for security and troubleshooting and automatically overwritten.'],
        },
        {
          h: 'Notifications',
          p: [
            'If you allow notifications, the app sends our server a notification token created by Firebase Cloud Messaging (a Google service), together with your puzzle language, your platform (Android or iOS) and your time zone. The server also records when you last opened the app and when you last completed the daily challenge.',
            'We use this only to send the daily challenge, streak reminders and occasional reminders to come back, at a sensible local time. The legal basis is your consent, which you can withdraw at any time by turning notifications off in your phone settings.',
            'The token does not identify you by name. It is deleted from our server as soon as Firebase reports it is no longer valid, for example after you uninstall the app.',
          ],
        },
        {
          h: 'Service providers',
          ul: [
            'Oracle (Oracle Cloud Infrastructure): hosting of the Kotoba Ciphers server and database, in Marseille, France.',
            'Google (Firebase Cloud Messaging): delivery of notifications.',
            'Unity Technologies (LevelPlay) and its partner networks: advertising, see below.',
          ],
        },
        ads.en,
        {
          h: 'Children',
          p: ['Kotoba Ciphers is not directed at children under 13.'],
        },
        rights.en,
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'Données de jeu',
          p: ['Kotoba Ciphers n’a pas de compte. Votre progression, vos scores, meilleurs temps, succès et réglages sont stockés uniquement sur votre appareil. Les énigmes fonctionnent hors ligne et nous ne recevons jamais vos données de jeu.'],
        },
        {
          h: 'Serveur des énigmes',
          p: ['L’application télécharge les nouvelles énigmes et le défi du jour depuis notre serveur. Notre serveur voit votre adresse IP du fait de la connexion réseau. Elle n’apparaît que dans des journaux techniques de courte durée, utilisés pour la sécurité et le dépannage et écrasés automatiquement.'],
        },
        {
          h: 'Notifications',
          p: [
            'Si vous autorisez les notifications, l’application envoie à notre serveur un jeton de notification créé par Firebase Cloud Messaging (un service de Google), ainsi que la langue des énigmes, votre plateforme (Android ou iOS) et votre fuseau horaire. Le serveur enregistre aussi la date de votre dernière ouverture de l’application et celle de votre dernier défi du jour terminé.',
            'Nous les utilisons uniquement pour vous envoyer le défi du jour, des rappels de série et, de temps en temps, une invitation à revenir, à une heure locale raisonnable. La base légale est votre consentement, que vous pouvez retirer à tout moment en désactivant les notifications dans les réglages de votre téléphone.',
            'Le jeton ne vous identifie pas par votre nom. Il est supprimé de notre serveur dès que Firebase indique qu’il n’est plus valide, par exemple après la désinstallation de l’application.',
          ],
        },
        {
          h: 'Prestataires',
          ul: [
            'Oracle (Oracle Cloud Infrastructure) : hébergement du serveur et de la base de données de Kotoba Ciphers, à Marseille, en France.',
            'Google (Firebase Cloud Messaging) : envoi des notifications.',
            'Unity Technologies (LevelPlay) et ses régies partenaires : publicité, voir ci-dessous.',
          ],
        },
        ads.fr,
        {
          h: 'Enfants',
          p: ['Kotoba Ciphers ne s’adresse pas aux enfants de moins de 13 ans.'],
        },
        rights.fr,
        changes.fr,
      ],
    },
  },
  flecheo: {
    updated: '2026-12-18',
    sections: {
      en: [
        controller.en,
        {
          h: 'Two versions',
          p: ['Fléchéo exists as an Android app and as a web version at games.galernestudio.com/flecheo. The Android app has no account. The web version requires an account, so that your progress follows you from one device to another. This policy covers both; where they differ, it says so.'],
        },
        {
          h: 'Gameplay data in the Android app',
          p: ['In the Android app, your grids in progress, completed grids, times, hints used, daily streak, statistics and settings are stored only on your device. We never receive them.'],
        },
        {
          h: 'Your account on the web version',
          p: [
            'To create an account we ask for your email address and a password. The password is stored only as a one-way hash (bcrypt): nobody, including us, can read it.',
            'While you play, we store your progress on each grid (letters typed, time, hints used, whether it is finished), the last grid you played, and your signed-in sessions (browser type and date of last use), so that you can find your progress on any device.',
            'Legal basis: the performance of the service you sign up for (Article 6(1)(b) GDPR).',
            'Retention: your data is kept as long as your account exists. You can delete your account at any time in Mon compte > Supprimer mon compte: the account, its progress and its sessions are deleted immediately. A session that has not been used for a year stops working.',
          ],
        },
        {
          h: 'Password reset emails',
          p: ['If you use “Mot de passe oublié”, we send you an email with a link valid for 30 minutes. The email is sent through Google’s Gmail service, which therefore processes your email address and the message. Google may process data outside the European Union under appropriate safeguards (EU-US Data Privacy Framework and standard contractual clauses).'],
        },
        {
          h: 'Cookies and browser storage (web version)',
          p: [
            'The web version uses a single cookie, flecheo_session, which keeps you signed in for up to one year. It is strictly necessary for the service and is not used for anything else.',
            'Your browser’s local storage keeps your settings, a copy of your progress, the list of grids already seen (to show new grids) and a counter used to space out ads. This data stays in your browser.',
            'There are no tracking, analytics or advertising cookies, which is why no consent banner is shown.',
          ],
        },
        {
          h: 'Grid server',
          p: ['Both versions download grid packs from our server. Our server sees your IP address as part of the network connection. It appears only in short-lived technical logs, used for security and troubleshooting and automatically overwritten.'],
        },
        {
          h: 'Service providers',
          ul: [
            'Oracle (Oracle Cloud Infrastructure): hosting of our grid, account and ad servers, in France.',
            'Wasabi: storage of our own ad images.',
            'Google (Gmail): sending of password reset emails, web version only.',
            'Unity Technologies (LevelPlay) and its partner networks: advertising in the Android app, see below.',
          ],
        },
        ads.en,
        {
          h: 'Advertising on the web version',
          p: [
            'The web version shows only ads from Galerne Studio’s own ad server: no advertising network, no advertising ID and no personalisation. The ad server receives the name of the app and the ad placement, and sees your IP address as part of the network connection. It counts impressions and clicks per ad and does not build a profile of you.',
            'We keep a short list of email addresses whose accounts see no ads (for example our testers). It is used for nothing else.',
          ],
        },
        {
          h: 'Children',
          p: ['Fléchéo is not directed at children under 13.'],
        },
        rights.en,
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'Deux versions',
          p: ['Fléchéo existe en application Android et en version web sur games.galernestudio.com/flecheo. L’application Android n’a pas de compte. La version web nécessite un compte, pour que votre progression vous suive d’un appareil à l’autre. Cette politique couvre les deux ; quand elles diffèrent, elle le précise.'],
        },
        {
          h: 'Données de jeu dans l’application Android',
          p: ['Dans l’application Android, vos grilles en cours, grilles terminées, temps, indices utilisés, série de grilles du jour, statistiques et réglages sont stockés uniquement sur votre appareil. Nous ne les recevons jamais.'],
        },
        {
          h: 'Votre compte sur la version web',
          p: [
            'Pour créer un compte, nous vous demandons votre adresse email et un mot de passe. Le mot de passe n’est conservé que sous forme d’empreinte irréversible (bcrypt) : personne, nous compris, ne peut le lire.',
            'Pendant que vous jouez, nous enregistrons votre progression sur chaque grille (lettres saisies, temps, indices utilisés, grille terminée ou non), la dernière grille jouée et vos sessions de connexion (type de navigateur et date de dernière utilisation), afin que vous retrouviez votre progression sur tous vos appareils.',
            'Base légale : l’exécution du service auquel vous vous inscrivez (article 6.1.b du RGPD).',
            'Durée de conservation : vos données sont conservées tant que votre compte existe. Vous pouvez supprimer votre compte à tout moment dans Mon compte > Supprimer mon compte : le compte, sa progression et ses sessions sont supprimés immédiatement. Une session inutilisée pendant un an cesse de fonctionner.',
          ],
        },
        {
          h: 'Emails de réinitialisation du mot de passe',
          p: ['Si vous utilisez « Mot de passe oublié », nous vous envoyons un email contenant un lien valable 30 minutes. L’email est envoyé par le service Gmail de Google, qui traite donc votre adresse email et le message. Google peut traiter des données hors de l’Union européenne avec des garanties appropriées (cadre de protection des données UE-États-Unis et clauses contractuelles types).'],
        },
        {
          h: 'Cookies et stockage du navigateur (version web)',
          p: [
            'La version web utilise un seul cookie, flecheo_session, qui vous garde connecté jusqu’à un an. Il est strictement nécessaire au service et ne sert à rien d’autre.',
            'Le stockage local de votre navigateur conserve vos réglages, une copie de votre progression, la liste des grilles déjà vues (pour signaler les nouvelles grilles) et un compteur servant à espacer les publicités. Ces données restent dans votre navigateur.',
            'Il n’y a aucun cookie de suivi, de mesure d’audience ou de publicité, c’est pourquoi aucun bandeau de consentement n’est affiché.',
          ],
        },
        {
          h: 'Serveur des grilles',
          p: ['Les deux versions téléchargent les paquets de grilles depuis notre serveur. Notre serveur voit votre adresse IP du fait de la connexion réseau. Elle n’apparaît que dans des journaux techniques de courte durée, utilisés pour la sécurité et le dépannage et écrasés automatiquement.'],
        },
        {
          h: 'Prestataires',
          ul: [
            'Oracle (Oracle Cloud Infrastructure) : hébergement de nos serveurs de grilles, de comptes et de publicités, en France.',
            'Wasabi : stockage des images de nos propres publicités.',
            'Google (Gmail) : envoi des emails de réinitialisation du mot de passe, version web uniquement.',
            'Unity Technologies (LevelPlay) et ses régies partenaires : publicité dans l’application Android, voir ci-dessous.',
          ],
        },
        ads.fr,
        {
          h: 'Publicité sur la version web',
          p: [
            'La version web n’affiche que des publicités de notre propre serveur publicitaire : aucune régie, aucun identifiant publicitaire, aucune personnalisation. Le serveur reçoit le nom de l’application et l’emplacement publicitaire, et voit votre adresse IP du fait de la connexion réseau. Il compte les affichages et les clics par publicité et ne constitue aucun profil vous concernant.',
            'Nous tenons une courte liste d’adresses email dont les comptes ne voient pas de publicité (par exemple nos testeurs). Elle ne sert à rien d’autre.',
          ],
        },
        {
          h: 'Enfants',
          p: ['Fléchéo ne s’adresse pas aux enfants de moins de 13 ans.'],
        },
        rights.fr,
        changes.fr,
      ],
    },
  },
  hashi: {
    updated: '2026-12-31',
    sections: {
      en: [
        controller.en,
        {
          h: 'In short',
          ul: [
            'Hashi listens only while you hold or turn on the microphone, and takes photos only when you press the shutter.',
            'Your voice, your texts and your photos are never stored on our server, never written to our logs, and never used to train AI models.',
            'Your conversation history stays on your phone.',
            'We keep only what an account needs: your Google or Apple account ID, your email address, your plan and minute counters.',
            'No ads, no analytics, no tracking in the app.',
            'You can delete your account and its data at any time from the app.',
          ],
        },
        {
          h: 'What Hashi does',
          p: [
            'Hashi is an interpreter app. It translates conversations between two people who speak different languages, typed text, and the text on photos (menus, signs, labels). It works online: what you say, type or photograph is sent to the Hashi servers, which use AI services to recognise speech and to translate, and the translation comes back to your phone. The translation is read aloud by your phone’s own text-to-speech voice.',
          ],
        },
        {
          h: 'Your account',
          p: [
            'You sign in with your Google account or, on iPhone, with your Apple Account. Google or Apple sends us your account ID and your email address. With Sign in with Apple, you can choose to hide your email: we then receive only a relay address made by Apple. We store them, together with your plan (Free, Standard or Pro), the end date of your paid period, the day of the month your minutes renew, the language of your phone, the last time you used Hashi, and a random billing identifier that links Google Play or App Store purchases to your account. We never receive your Google or Apple password.',
            'Each phone where you are signed in has a session. We store a fingerprint (SHA-256 hash) of its session token, never the token itself, the type of device (Android or iPhone) and the last time it was used.',
            'With Sign in with Apple, we also keep, encrypted, a token given by Apple. It is used for one thing only: telling Apple to end the link with Hashi when you delete your account.',
          ],
        },
        {
          h: 'Device identifier (free minutes)',
          id: 'device',
          p: [
            'The free minutes are counted per phone, so that creating several accounts on one phone does not give more free minutes. When you sign in, the app sends a SHA-256 hash of an identifier; the identifier itself never leaves your phone. On Android, it is the app-specific identifier given by Android. On iPhone, it is a random number created by Hashi and kept in the iPhone’s Keychain. Our server stores only a keyed hash (HMAC) of that value with your session, and a counter of free minutes used on that phone each week.',
            'This value cannot be used to identify you or your phone outside Hashi, is different for every app, and changes after a factory reset. On iPhone, the random number stays in the Keychain when you uninstall Hashi, so that reinstalling the app does not give new free minutes; it is not synced to your other devices. It is used only to prevent abuse of the free plan. Weekly counters per phone are deleted after 5 weeks.',
          ],
        },
        {
          h: 'Your conversations, texts and photos',
          p: [
            'Voice: when you speak, the app detects the end of each sentence on your phone and sends that sentence (a short audio recording), the two languages of the conversation and the tone you chose to the Hashi server. The server sends the recording to Groq for speech recognition, then the recognised text to the Gemini API from Google for translation, together with the last three exchanges of the conversation so that the translation follows the context.',
            'Text: when you type a message, it is sent to the server and translated by the Gemini API in the same way.',
            'Photos: when you take a photo with Hashi’s camera or pick one from your gallery, the app straightens and shrinks it on your phone, then sends it to the server, which sends it to the Gemini API to read and translate the text on it. Photo translation is available on paid plans.',
            'None of this is stored on our server. Recordings, texts and photos only pass through the server’s memory for the few seconds of the request. They are not written to our logs or our database. For each request we only count its length (seconds of speech, number of characters, number of photos), to apply your plan’s minutes, and we record AI costs per day for all users together, without any personal data.',
            'Your conversation history (the sentences and their translations) is stored only on your phone, in the app’s own storage. You can delete it from the History tab, and it is deleted when you uninstall Hashi. It is left out of your phone’s backups (Google or iCloud).',
            'On iPhone, before anything is sent, Hashi tells you which AI services are used and asks for your permission. You can withdraw it at any time by signing out: Hashi asks again at the next sign-in.',
          ],
        },
        {
          h: 'Microphone and camera',
          p: [
            'The microphone is used only while Hashi is listening in a conversation, which the screen always shows. The camera is used only on Hashi’s camera screen, after you tap “Take a photo”. Your phone asks for your permission the first time; you can withdraw it at any time in its settings. Hashi never records or takes photos in the background.',
          ],
        },
        {
          h: 'Paid plans and payments',
          p: [
            'Hashi Standard and Hashi Pro are sold as subscriptions through Google Play on Android and the App Store on iPhone, which handle the payment. We never see your payment details.',
            'Google Play: we receive the purchase token, the product, the subscription state, the renewal date and whether it will renew, and check them with Google to unlock your plan.',
            'App Store: we receive the transaction signed by Apple (transaction number, product, purchase and expiry dates) and Apple’s notices of renewal, cancellation, payment problem or refund.',
            'The store’s privacy policy applies to the payment: policies.google.com/privacy or apple.com/legal/privacy.',
          ],
        },
        {
          h: 'What we log',
          id: 'logging',
          p: ['Like every web server, ours keeps technical logs to keep the service running and secure. They contain:'],
          ul: [
            'Application logs: the time, the address called, the response code, the processing time, a random request number and, for each spoken sentence, its duration, the two language codes and how long each step took. They never contain your email address, recordings, texts, translations or photos.',
            'The web proxy in front of the servers also records the IP address, the time, the address called, the response code and the technical description sent by the phone (user agent), to block attacks.',
            'Logs are kept for a short time only: they are overwritten automatically as new ones are written.',
          ],
        },
        {
          h: 'Who processes your data',
          p: ['We do not sell or share your data. These providers process it on our behalf, only to run Hashi:'],
          ul: [
            'Oracle (Oracle Cloud Infrastructure): hosting of the Hashi servers and database, in Marseille, France.',
            'Groq, Inc. (United States): speech recognition of your spoken sentences. Groq does not keep recordings or transcripts after processing.',
            'Google (Gemini API, paid service): translation of texts and photos. Google does not use this data to improve its products; it keeps it for a limited period only to detect abuse and meet legal obligations.',
            'Google (Sign in with Google, Google Play): sign-in and subscription payments, under Google’s own privacy policy.',
            'Apple (Sign in with Apple, App Store), on iPhone: sign-in and subscription payments, under Apple’s own privacy policy.',
            'Wasabi Technologies: storage of the nightly database backups, in Paris, France. Backups are encrypted on our server before they are sent, so Wasabi cannot read them.',
          ],
        },
        {
          h: 'Transfers outside the EU',
          p: [
            'Groq, Google and Apple may process data in the United States. These transfers rely on the European Commission’s standard contractual clauses and, where the provider is certified, on the EU-U.S. Data Privacy Framework. You can ask us for a copy of the safeguards.',
          ],
        },
        {
          h: 'Why we process your data (legal bases)',
          ul: [
            'To provide the service you asked for (account, translation, paid plan): performance of our contract with you.',
            'Minute counters, free minutes per phone, security logs and abuse prevention: our legitimate interest in keeping Hashi working, secure and affordable.',
            'Keeping purchase records when the law requires it: legal obligation.',
          ],
        },
        {
          h: 'How long we keep it',
          ul: [
            'Recordings, texts and photos: not kept (deleted as soon as the translation is done).',
            'Account (Google or Apple ID, email, plan): until you delete it, or automatically after 24 months without any use, unless a paid plan is still active.',
            'Sessions: until you sign out, or after 90 days without use.',
            'Minute counters: 13 months. Free-minute counters per phone: 5 weeks.',
            'Subscription records: as long as the account exists, and at most 13 months after the subscription ended.',
            'Logs: a short time only, see above.',
            'Backups: the database is backed up every night; each backup is kept 14 days, then deleted.',
          ],
        },
        {
          h: 'Security',
          p: [
            'All traffic between the app and the servers is encrypted (HTTPS). Session tokens are stored only as hashes. The keys of our AI providers stay on the servers and are never in the app. Access to the servers is limited to the publisher.',
          ],
        },
        {
          h: 'Delete your account',
          id: 'delete-account',
          p: ['You can delete your Hashi account and its data at any time:'],
          ul: [
            'In the app: Settings > Delete my account. Your account, sessions, minute counters and subscription records are deleted immediately from our database.',
            'Without the app: write to contact@galernestudio.com from the email address of your Hashi account, with the subject “Delete my Hashi account”. We delete it within 30 days and confirm by email.',
            'Deleting your account does not cancel a subscription: cancel it first in Google Play (Payments & subscriptions > Subscriptions) or, on iPhone, in Settings > [your name] > Subscriptions.',
            'If you used Sign in with Apple, we also ask Apple to end the link between Hashi and your Apple Account.',
            'Your history and settings stored on your phone are deleted when you uninstall Hashi.',
          ],
        },
        {
          h: 'Children',
          p: ['Hashi is not intended for children under 15.'],
        },
        {
          h: 'Your rights',
          p: [
            'Under the GDPR you have the right to access, correct and delete your personal data, to receive it in a portable format, to object to or restrict its processing, and to give instructions on what happens to it after your death. Deleting your account from the app is immediate.',
            'To exercise your rights, write to contact@galernestudio.com from your account’s email address. We reply within one month. You can also lodge a complaint with the French data protection authority, the CNIL (www.cnil.fr).',
          ],
        },
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'En bref',
          ul: [
            'Hashi n’écoute que lorsque le micro est activé, et ne prend une photo que lorsque vous appuyez sur le déclencheur.',
            'Votre voix, vos textes et vos photos ne sont jamais conservés sur notre serveur, jamais écrits dans nos journaux, et ne servent jamais à entraîner des modèles d’IA.',
            'L’historique de vos conversations reste sur votre téléphone.',
            'Nous gardons seulement ce qu’un compte exige : votre identifiant Google ou Apple, votre adresse e-mail, votre offre et des compteurs de minutes.',
            'Aucune publicité, aucune mesure d’audience, aucun pistage dans l’application.',
            'Vous pouvez supprimer votre compte et ses données à tout moment depuis l’application.',
          ],
        },
        {
          h: 'Ce que fait Hashi',
          p: [
            'Hashi est une application d’interprète. Elle traduit les conversations entre deux personnes qui ne parlent pas la même langue, le texte écrit, et le texte présent sur des photos (menus, panneaux, étiquettes). Elle fonctionne en ligne : ce que vous dites, écrivez ou photographiez est envoyé aux serveurs Hashi, qui utilisent des services d’IA pour reconnaître la parole et traduire, puis la traduction revient sur votre téléphone. Elle est lue à voix haute par la voix de synthèse de votre téléphone.',
          ],
        },
        {
          h: 'Votre compte',
          p: [
            'Vous vous connectez avec votre compte Google ou, sur iPhone, avec votre compte Apple. Google ou Apple nous transmet votre identifiant de compte et votre adresse e-mail. Avec Se connecter avec Apple, vous pouvez masquer votre e-mail : nous ne recevons alors qu’une adresse relais créée par Apple. Nous les conservons, avec votre offre (Gratuite, Standard ou Pro), la date de fin de votre période payante, le jour du mois où vos minutes se renouvellent, la langue de votre téléphone, la date de votre dernière utilisation et un identifiant de facturation aléatoire qui relie vos achats Google Play ou App Store à votre compte. Nous ne recevons jamais votre mot de passe Google ou Apple.',
            'Chaque téléphone connecté dispose d’une session. Nous conservons une empreinte (hachage SHA-256) de son jeton de session, jamais le jeton lui-même, le type d’appareil (Android ou iPhone) et sa date de dernière utilisation.',
            'Avec Se connecter avec Apple, nous conservons aussi, sous forme chiffrée, un jeton fourni par Apple. Il ne sert qu’à une chose : demander à Apple de rompre le lien avec Hashi quand vous supprimez votre compte.',
          ],
        },
        {
          h: 'Identifiant de l’appareil (minutes gratuites)',
          id: 'device',
          p: [
            'Les minutes gratuites sont comptées par téléphone, pour que créer plusieurs comptes sur un même téléphone ne donne pas plus de minutes gratuites. À la connexion, l’application envoie le hachage SHA-256 d’un identifiant ; l’identifiant lui-même ne quitte jamais votre téléphone. Sur Android, c’est celui qu’Android attribue à l’application. Sur iPhone, c’est un nombre aléatoire créé par Hashi et conservé dans le trousseau de l’iPhone. Notre serveur ne conserve qu’un hachage à clé (HMAC) de cette valeur avec votre session, et un compteur des minutes gratuites utilisées sur ce téléphone chaque semaine.',
            'Cette valeur ne permet pas de vous identifier, ni votre téléphone, en dehors de Hashi ; elle est différente pour chaque application et change après une réinitialisation d’usine. Sur iPhone, le nombre aléatoire reste dans le trousseau quand vous désinstallez Hashi, pour que réinstaller l’application ne redonne pas de minutes gratuites ; il n’est pas synchronisé avec vos autres appareils. Elle sert uniquement à empêcher les abus de l’offre gratuite. Les compteurs hebdomadaires par téléphone sont supprimés après 5 semaines.',
          ],
        },
        {
          h: 'Vos conversations, textes et photos',
          p: [
            'Voix : quand vous parlez, l’application détecte la fin de chaque phrase sur votre téléphone et envoie cette phrase (un court enregistrement audio), les deux langues de la conversation et le ton choisi au serveur Hashi. Le serveur envoie l’enregistrement à Groq pour la reconnaissance vocale, puis le texte reconnu à l’API Gemini de Google pour la traduction, avec les trois derniers échanges de la conversation pour que la traduction tienne compte du contexte.',
            'Texte : quand vous écrivez un message, il est envoyé au serveur et traduit par l’API Gemini de la même façon.',
            'Photos : quand vous prenez une photo avec l’appareil photo de Hashi ou en choisissez une dans votre galerie, l’application la redresse et la réduit sur votre téléphone, puis l’envoie au serveur, qui la transmet à l’API Gemini pour lire et traduire le texte qu’elle contient. La traduction de photos est disponible avec les offres payantes.',
            'Rien de tout cela n’est conservé sur notre serveur. Les enregistrements, les textes et les photos ne font que passer dans la mémoire du serveur le temps de la requête, quelques secondes. Ils ne sont écrits ni dans nos journaux ni dans notre base de données. Pour chaque requête, nous comptons seulement sa taille (secondes de parole, nombre de caractères, nombre de photos), pour appliquer les minutes de votre offre, et nous enregistrons le coût de l’IA par jour pour l’ensemble des utilisateurs, sans aucune donnée personnelle.',
            'L’historique de vos conversations (les phrases et leurs traductions) n’est conservé que sur votre téléphone, dans l’espace de stockage de l’application. Vous pouvez l’effacer depuis l’onglet Historique, et il est supprimé quand vous désinstallez Hashi. Il est exclu des sauvegardes de votre téléphone (Google ou iCloud).',
            'Sur iPhone, avant tout envoi, Hashi vous indique quels services d’IA sont utilisés et vous demande votre autorisation. Vous pouvez la retirer à tout moment en vous déconnectant : Hashi vous la redemande à la connexion suivante.',
          ],
        },
        {
          h: 'Micro et appareil photo',
          p: [
            'Le micro n’est utilisé que lorsque Hashi écoute pendant une conversation, ce que l’écran indique toujours. L’appareil photo n’est utilisé que sur l’écran photo de Hashi, après avoir touché « Prendre une photo ». Votre téléphone vous demande votre autorisation la première fois ; vous pouvez la retirer à tout moment dans ses réglages. Hashi n’enregistre jamais et ne prend jamais de photo en arrière-plan.',
          ],
        },
        {
          h: 'Offres payantes et paiements',
          p: [
            'Hashi Standard et Hashi Pro sont vendus sous forme d’abonnements via Google Play sur Android et l’App Store sur iPhone, qui gèrent le paiement. Nous ne voyons jamais vos données de paiement.',
            'Google Play : nous recevons le jeton d’achat, le produit, l’état de l’abonnement, la date de renouvellement et s’il sera renouvelé, et les vérifions auprès de Google pour activer votre offre.',
            'App Store : nous recevons la transaction signée par Apple (numéro de transaction, produit, dates d’achat et d’expiration) et les avis d’Apple en cas de renouvellement, résiliation, problème de paiement ou remboursement.',
            'La politique de confidentialité de la boutique s’applique au paiement : policies.google.com/privacy ou apple.com/fr/legal/privacy.',
          ],
        },
        {
          h: 'Ce que nous journalisons',
          id: 'logging',
          p: ['Comme tout serveur web, le nôtre conserve des journaux techniques pour assurer le fonctionnement et la sécurité du service. Ils contiennent :'],
          ul: [
            'Journaux de l’application : l’heure, l’adresse appelée, le code de réponse, le temps de traitement, un numéro de requête aléatoire et, pour chaque phrase dite, sa durée, les codes des deux langues et la durée de chaque étape. Ils ne contiennent jamais votre adresse e-mail, ni enregistrements, textes, traductions ou photos.',
            'Le proxy web placé devant les serveurs enregistre aussi l’adresse IP, l’heure, l’adresse appelée, le code de réponse et la description technique envoyée par le téléphone (user agent), pour bloquer les attaques.',
            'Les journaux ne sont conservés que peu de temps : ils sont automatiquement remplacés au fur et à mesure que de nouveaux sont écrits.',
          ],
        },
        {
          h: 'Qui traite vos données',
          p: ['Nous ne vendons ni ne partageons vos données. Ces prestataires les traitent pour notre compte, uniquement pour faire fonctionner Hashi :'],
          ul: [
            'Oracle (Oracle Cloud Infrastructure) : hébergement des serveurs et de la base de données Hashi, à Marseille, France.',
            'Groq, Inc. (États-Unis) : reconnaissance vocale de vos phrases. Groq ne conserve ni les enregistrements ni les transcriptions après traitement.',
            'Google (API Gemini, service payant) : traduction des textes et des photos. Google n’utilise pas ces données pour améliorer ses produits ; il ne les conserve que pour une durée limitée, afin de détecter les abus et de respecter ses obligations légales.',
            'Google (Se connecter avec Google, Google Play) : connexion et paiement des abonnements, selon la politique de confidentialité de Google.',
            'Apple (Se connecter avec Apple, App Store), sur iPhone : connexion et paiement des abonnements, selon la politique de confidentialité d’Apple.',
            'Wasabi Technologies : stockage des sauvegardes nocturnes de la base de données, à Paris, en France. Les sauvegardes sont chiffrées sur notre serveur avant leur envoi : Wasabi ne peut pas les lire.',
          ],
        },
        {
          h: 'Transferts hors de l’UE',
          p: [
            'Groq, Google et Apple peuvent traiter des données aux États-Unis. Ces transferts reposent sur les clauses contractuelles types de la Commission européenne et, lorsque le prestataire est certifié, sur le cadre de protection des données UE-États-Unis (Data Privacy Framework). Vous pouvez nous demander une copie de ces garanties.',
          ],
        },
        {
          h: 'Pourquoi nous traitons vos données (bases légales)',
          ul: [
            'Fournir le service demandé (compte, traduction, offre payante) : exécution du contrat qui nous lie.',
            'Compteurs de minutes, minutes gratuites par téléphone, journaux de sécurité et prévention des abus : notre intérêt légitime à garder Hashi fonctionnel, sûr et abordable.',
            'Conservation des justificatifs d’achat lorsque la loi l’exige : obligation légale.',
          ],
        },
        {
          h: 'Durées de conservation',
          ul: [
            'Enregistrements, textes et photos : non conservés (supprimés dès la traduction terminée).',
            'Compte (identifiant Google ou Apple, e-mail, offre) : jusqu’à sa suppression, ou automatiquement après 24 mois sans utilisation, sauf offre payante encore active.',
            'Sessions : jusqu’à la déconnexion, ou après 90 jours sans utilisation.',
            'Compteurs de minutes : 13 mois. Compteurs de minutes gratuites par téléphone : 5 semaines.',
            'Données d’abonnement : tant que le compte existe, et au plus 13 mois après la fin de l’abonnement.',
            'Journaux : peu de temps, voir ci-dessus.',
            'Sauvegardes : la base de données est sauvegardée chaque nuit ; chaque sauvegarde est conservée 14 jours, puis supprimée.',
          ],
        },
        {
          h: 'Sécurité',
          p: [
            'Tous les échanges entre l’application et les serveurs sont chiffrés (HTTPS). Les jetons de session ne sont conservés que sous forme de hachage. Les clés de nos prestataires d’IA restent sur les serveurs et ne sont jamais dans l’application. L’accès aux serveurs est réservé à l’éditeur.',
          ],
        },
        {
          h: 'Supprimer votre compte',
          id: 'delete-account',
          p: ['Vous pouvez supprimer votre compte Hashi et ses données à tout moment :'],
          ul: [
            'Dans l’application : Réglages > Supprimer mon compte. Votre compte, vos sessions, vos compteurs de minutes et vos données d’abonnement sont immédiatement supprimés de notre base de données.',
            'Sans l’application : écrivez à contact@galernestudio.com depuis l’adresse e-mail de votre compte Hashi, avec l’objet « Supprimer mon compte Hashi ». Nous le supprimons sous 30 jours et vous le confirmons par e-mail.',
            'Supprimer votre compte ne résilie pas un abonnement : résiliez-le d’abord dans Google Play (Paiements et abonnements > Abonnements) ou, sur iPhone, dans Réglages > [votre nom] > Abonnements.',
            'Si vous avez utilisé Se connecter avec Apple, nous demandons aussi à Apple de rompre le lien entre Hashi et votre compte Apple.',
            'L’historique et les réglages conservés sur votre téléphone sont supprimés quand vous désinstallez Hashi.',
          ],
        },
        {
          h: 'Enfants',
          p: ['Hashi n’est pas destinée aux enfants de moins de 15 ans.'],
        },
        {
          h: 'Vos droits',
          p: [
            'Conformément au RGPD, vous disposez d’un droit d’accès, de rectification et d’effacement de vos données, d’un droit à la portabilité, d’un droit d’opposition et de limitation, et du droit de définir des directives sur leur sort après votre décès. La suppression du compte depuis l’application est immédiate.',
            'Pour exercer vos droits, écrivez à contact@galernestudio.com depuis l’adresse e-mail de votre compte. Nous répondons sous un mois. Vous pouvez aussi introduire une réclamation auprès de la CNIL (www.cnil.fr).',
          ],
        },
        changes.fr,
      ],
    },
  },
  souffle: {
    updated: '2026-11-10',
    sections: {
      en: [
        controller.en,
        {
          h: 'In short',
          ul: [
            'Your voice is recorded only after you tap the capsule, and at most for 2 minutes.',
            'Your recordings and texts are never stored: not on our server, not in our logs, and they are never used to train AI models.',
            'We keep only what an account needs: your Google account ID, your email address, your plan and a weekly word counter.',
            'No ads, no analytics, no tracking in the app.',
            'You can delete your account and its data at any time from the app.',
          ],
        },
        {
          h: 'What Souffle does',
          p: [
            'Souffle is a voice dictation app. When you tap the Souffle capsule while typing in another app, it records your voice, sends the recording to the Souffle server, which turns it into clean text with two AI services (speech recognition, then light editing), and types the result into the text field you are using.',
          ],
        },
        {
          h: 'Your account',
          p: [
            'You sign in with your Google account. Google sends us your Google account ID and your email address. We store them, together with your plan (Free or Pro), the end date of your Pro period and a random billing identifier that links Google Play purchases to your account. We never receive your Google password.',
            'Each phone where you are signed in has a session. We store a fingerprint (SHA-256 hash) of its session token, never the token itself, and the last time it was used.',
          ],
        },
        {
          h: 'Your dictations',
          p: [
            'When you dictate, the app sends to the Souffle server: the recording, the language you chose (if any), your dictionary words (if any), and the package name of the app you are typing in (for example com.google.android.gm). The package name is only used to adapt the layout: an email is laid out as an email, a chat message stays short.',
            'The server sends the recording to Groq for speech recognition, then sends the resulting text, your dictionary words and the type of destination (email, chat or AI prompt) to the Gemini API from Google for clean-up. The clean text comes back to your phone and is typed into the field.',
            'Neither the recording nor any text is stored. The recording exists only as a temporary file for the few seconds of the request, on your phone and on the server, and is then deleted. Texts only pass through the server’s memory. None of this is written to our logs or our database.',
            'For each dictation we only count the number of words and the length of the recording, to apply the weekly limits.',
          ],
        },
        {
          h: 'The Accessibility service',
          id: 'accessibility',
          p: [
            'Souffle uses Android’s Accessibility service. It is the only way an app can show a button over other apps’ keyboards and type text into their fields. Souffle asks for it with an explanation screen, and you turn it on yourself in Android’s settings.',
            'With this service, Souffle:',
          ],
          ul: [
            'detects when a text field is selected and the keyboard is open, to show the capsule at the right place;',
            'reads which app and which keyboard are on screen, to place the capsule and adapt the layout of the text;',
            'types your dictated text into the selected field; when an app does not accept typing, Souffle reads that field’s current content on your phone only, to insert the text at the cursor;',
            'never works in password fields, never reads the rest of your screen, and never sends or stores what is on your screen or what you have typed.',
          ],
        },
        {
          h: 'Microphone and notifications',
          p: [
            'The microphone is used only while the capsule is recording, after you tap it. A notification shows that Souffle is listening. Notifications also tell you when you reach your weekly limit.',
          ],
        },
        {
          h: 'Souffle Pro and payments',
          p: [
            'Souffle Pro is sold as a subscription through Google Play, which handles the payment. We receive the purchase token, the product, the subscription state, the renewal date and whether it will renew, and check them with Google to unlock Pro. We never see your payment details. Google’s privacy policy applies to the payment: policies.google.com/privacy.',
          ],
        },
        {
          h: 'What we log',
          id: 'logging',
          p: [
            'Like every web server, ours keeps technical logs to keep the service running and secure. They contain:',
          ],
          ul: [
            'Application logs: the time, the address called (for example /v1/dictate), the response code, the processing time and a random request number. They never contain your IP address, your email address, recordings, texts, dictionary words or the app you are typing in.',
            'The web proxy in front of the server also records the IP address, the time, the address called, the response code and the technical description sent by the phone (user agent: Android version and phone model), to block attacks.',
            'All logs are deleted after 7 days at most.',
          ],
        },
        {
          h: 'Who processes your data',
          p: ['We do not sell or share your data. These providers process it on our behalf, only to run Souffle:'],
          ul: [
            'Oracle (Oracle Cloud Infrastructure): hosting of the Souffle server and database, in Marseille, France.',
            'Wasabi Technologies: storage of the nightly database backups, in Paris, France. Backups are encrypted on our server before they are sent, so Wasabi cannot read them.',
            'Groq, Inc. (United States): speech recognition of your recordings. We have enabled Groq’s zero data retention: Groq does not keep recordings or transcripts after processing.',
            'Google (Gemini API, paid service): clean-up of the transcribed text. Google does not use this data to improve its products; it keeps it for a limited period only to detect abuse and meet legal obligations.',
            'Google (Sign in with Google, Google Play): sign-in and subscription payments, under Google’s own privacy policy.',
          ],
        },
        {
          h: 'Transfers outside the EU',
          p: [
            'Groq and Google may process data in the United States. These transfers rely on the European Commission’s standard contractual clauses and, where the provider is certified, on the EU-U.S. Data Privacy Framework. You can ask us for a copy of the safeguards.',
          ],
        },
        {
          h: 'Why we process your data (legal bases)',
          ul: [
            'To provide the service you asked for (account, dictation, Pro subscription): performance of our contract with you.',
            'Weekly limits, fair use, security logs and abuse prevention: our legitimate interest in keeping Souffle working, secure and affordable.',
            'Keeping purchase records when the law requires it: legal obligation.',
          ],
        },
        {
          h: 'How long we keep it',
          ul: [
            'Recordings and texts: not kept (deleted as soon as the dictation is done).',
            'Account (Google ID, email, plan): until you delete it, or automatically after 24 months without any use, unless a Pro subscription is still active.',
            'Sessions: until you sign out, or after 12 months without use.',
            'Weekly word and audio counters: 13 weeks.',
            'Subscription records: as long as the account exists, and at most 13 months after the subscription ended.',
            'Logs: 7 days at most.',
            'Encrypted database backups (account, sessions, counters, subscriptions; never recordings or texts): 14 days.',
          ],
        },
        {
          h: 'Security',
          p: [
            'All traffic between the app and the server is encrypted (HTTPS). Session tokens are stored only as hashes. The keys of our AI providers stay on the server and are never in the app. Access to the server is limited to the publisher.',
          ],
        },
        {
          h: 'Delete your account',
          id: 'delete-account',
          p: ['You can delete your Souffle account and its data at any time:'],
          ul: [
            'In the app: Settings > Delete account. Your account, sessions, counters and subscription records are deleted immediately from our database. Logs disappear within 7 days, and encrypted backups within 14 days.',
            'Without the app: write to contact@galernestudio.com from the email address of your Souffle account, with the subject “Delete my Souffle account”. We delete it within 30 days and confirm by email.',
            'Deleting your account does not cancel a Souffle Pro subscription: cancel it first in Google Play (Payments & subscriptions > Subscriptions).',
            'Settings stored on your phone (language, dictionary, capsule position) are deleted when you uninstall Souffle.',
          ],
        },
        {
          h: 'Children',
          p: ['Souffle is not intended for children under 15.'],
        },
        {
          h: 'Your rights',
          p: [
            'Under the GDPR you have the right to access, correct and delete your personal data, to receive it in a portable format, to object to or restrict its processing, and to give instructions on what happens to it after your death. Deleting your account from the app is immediate.',
            'To exercise your rights, write to contact@galernestudio.com from your account’s email address. We reply within one month. You can also lodge a complaint with the French data protection authority, the CNIL (www.cnil.fr).',
          ],
        },
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'En bref',
          ul: [
            'Votre voix n’est enregistrée qu’après avoir touché la capsule, 2 minutes au maximum.',
            'Vos enregistrements et vos textes ne sont jamais conservés : ni sur notre serveur, ni dans nos journaux, et ils ne servent jamais à entraîner des modèles d’IA.',
            'Nous gardons seulement ce qu’un compte exige : votre identifiant Google, votre adresse e-mail, votre offre et un compteur de mots par semaine.',
            'Aucune publicité, aucune mesure d’audience, aucun pistage dans l’application.',
            'Vous pouvez supprimer votre compte et ses données à tout moment depuis l’application.',
          ],
        },
        {
          h: 'Ce que fait Souffle',
          p: [
            'Souffle est une application de dictée vocale. Quand vous touchez la capsule Souffle pendant que vous écrivez dans une autre application, elle enregistre votre voix, envoie l’enregistrement au serveur Souffle, qui le transforme en texte propre grâce à deux services d’IA (reconnaissance vocale, puis mise en forme légère), et saisit le résultat dans le champ de texte que vous utilisez.',
          ],
        },
        {
          h: 'Votre compte',
          p: [
            'Vous vous connectez avec votre compte Google. Google nous transmet votre identifiant de compte Google et votre adresse e-mail. Nous les conservons, avec votre offre (Gratuite ou Pro), la date de fin de votre période Pro et un identifiant de facturation aléatoire qui relie vos achats Google Play à votre compte. Nous ne recevons jamais votre mot de passe Google.',
            'Chaque téléphone connecté dispose d’une session. Nous conservons une empreinte (hachage SHA-256) de son jeton de session, jamais le jeton lui-même, et sa date de dernière utilisation.',
          ],
        },
        {
          h: 'Vos dictées',
          p: [
            'Quand vous dictez, l’application envoie au serveur Souffle : l’enregistrement, la langue choisie (le cas échéant), les mots de votre dictionnaire (le cas échéant) et le nom technique de l’application dans laquelle vous écrivez (par exemple com.google.android.gm). Ce nom sert uniquement à adapter la mise en forme : un e-mail est présenté comme un e-mail, un message de discussion reste court.',
            'Le serveur envoie l’enregistrement à Groq pour la reconnaissance vocale, puis le texte obtenu, les mots de votre dictionnaire et le type de destination (e-mail, discussion ou prompt d’IA) à l’API Gemini de Google pour la mise en forme. Le texte propre revient sur votre téléphone et est saisi dans le champ.',
            'Ni l’enregistrement ni aucun texte n’est conservé. L’enregistrement n’existe que sous forme de fichier temporaire pendant les quelques secondes de la requête, sur votre téléphone et sur le serveur, puis il est supprimé. Les textes ne font que transiter par la mémoire du serveur. Rien de tout cela n’est écrit dans nos journaux ni dans notre base de données.',
            'Pour chaque dictée, nous comptons seulement le nombre de mots et la durée de l’enregistrement, pour appliquer les limites hebdomadaires.',
          ],
        },
        {
          h: 'Le service d’accessibilité',
          id: 'accessibility',
          p: [
            'Souffle utilise le service d’accessibilité d’Android. C’est la seule façon pour une application d’afficher un bouton sur le clavier des autres applications et de saisir du texte dans leurs champs. Souffle le demande avec un écran d’explication, et c’est vous qui l’activez dans les paramètres d’Android.',
            'Grâce à ce service, Souffle :',
          ],
          ul: [
            'détecte quand un champ de texte est sélectionné et que le clavier est ouvert, pour afficher la capsule au bon endroit ;',
            'lit quelle application et quel clavier sont à l’écran, pour placer la capsule et adapter la mise en forme du texte ;',
            'saisit votre texte dicté dans le champ sélectionné ; quand une application refuse la saisie directe, Souffle lit le contenu actuel de ce champ, sur votre téléphone uniquement, pour insérer le texte au niveau du curseur ;',
            'ne fonctionne jamais dans les champs de mot de passe, ne lit jamais le reste de votre écran, et n’envoie ni ne conserve jamais ce qui est affiché ou ce que vous avez tapé.',
          ],
        },
        {
          h: 'Micro et notifications',
          p: [
            'Le micro n’est utilisé que pendant que la capsule enregistre, après que vous l’avez touchée. Une notification indique que Souffle écoute. Les notifications vous préviennent aussi quand vous atteignez votre limite de la semaine.',
          ],
        },
        {
          h: 'Souffle Pro et paiements',
          p: [
            'Souffle Pro est vendu sous forme d’abonnement via Google Play, qui gère le paiement. Nous recevons le jeton d’achat, le produit, l’état de l’abonnement, la date de renouvellement et s’il sera renouvelé, et nous les vérifions auprès de Google pour activer Pro. Nous ne voyons jamais vos informations de paiement. La politique de confidentialité de Google s’applique au paiement : policies.google.com/privacy.',
          ],
        },
        {
          h: 'Ce que nous journalisons',
          id: 'logging',
          p: [
            'Comme tout serveur web, le nôtre tient des journaux techniques pour assurer le fonctionnement et la sécurité du service. Ils contiennent :',
          ],
          ul: [
            'Journaux de l’application : l’heure, l’adresse appelée (par exemple /v1/dictate), le code de réponse, le temps de traitement et un numéro de requête aléatoire. Ils ne contiennent jamais votre adresse IP, votre adresse e-mail, d’enregistrement, de texte, les mots de votre dictionnaire ni l’application dans laquelle vous écrivez.',
            'Le proxy web placé devant le serveur enregistre aussi l’adresse IP, l’heure, l’adresse appelée, le code de réponse et la description technique envoyée par le téléphone (user agent : version d’Android et modèle du téléphone), pour bloquer les attaques.',
            'Tous les journaux sont supprimés au bout de 7 jours au maximum.',
          ],
        },
        {
          h: 'Qui traite vos données',
          p: ['Nous ne vendons ni ne partageons vos données. Ces prestataires les traitent pour notre compte, uniquement pour faire fonctionner Souffle :'],
          ul: [
            'Oracle (Oracle Cloud Infrastructure) : hébergement du serveur et de la base de données Souffle, à Marseille, en France.',
            'Wasabi Technologies : stockage des sauvegardes nocturnes de la base de données, à Paris, en France. Les sauvegardes sont chiffrées sur notre serveur avant leur envoi : Wasabi ne peut pas les lire.',
            'Groq, Inc. (États-Unis) : reconnaissance vocale de vos enregistrements. Nous avons activé la « conservation zéro » de Groq : Groq ne garde ni les enregistrements ni les transcriptions après traitement.',
            'Google (API Gemini, service payant) : mise en forme du texte transcrit. Google n’utilise pas ces données pour améliorer ses produits ; il les conserve pendant une durée limitée, uniquement pour détecter les abus et respecter ses obligations légales.',
            'Google (Se connecter avec Google, Google Play) : connexion et paiement des abonnements, selon la politique de confidentialité de Google.',
          ],
        },
        {
          h: 'Transferts hors de l’Union européenne',
          p: [
            'Groq et Google peuvent traiter des données aux États-Unis. Ces transferts reposent sur les clauses contractuelles types de la Commission européenne et, lorsque le prestataire est certifié, sur le cadre de protection des données UE-États-Unis (Data Privacy Framework). Vous pouvez nous demander une copie de ces garanties.',
          ],
        },
        {
          h: 'Pourquoi nous traitons vos données (bases légales)',
          ul: [
            'Fournir le service que vous demandez (compte, dictée, abonnement Pro) : exécution du contrat qui nous lie.',
            'Limites hebdomadaires, usage raisonnable, journaux de sécurité et prévention des abus : notre intérêt légitime à garder Souffle fonctionnel, sûr et abordable.',
            'Conservation des justificatifs d’achat lorsque la loi l’exige : obligation légale.',
          ],
        },
        {
          h: 'Durées de conservation',
          ul: [
            'Enregistrements et textes : non conservés (supprimés dès la fin de la dictée).',
            'Compte (identifiant Google, e-mail, offre) : jusqu’à sa suppression, ou automatiquement après 24 mois sans aucune utilisation, sauf abonnement Pro encore actif.',
            'Sessions : jusqu’à la déconnexion, ou après 12 mois sans utilisation.',
            'Compteurs hebdomadaires de mots et de durée audio : 13 semaines.',
            'Données d’abonnement : tant que le compte existe, et au plus 13 mois après la fin de l’abonnement.',
            'Journaux : 7 jours au maximum.',
            'Sauvegardes chiffrées de la base de données (compte, sessions, compteurs, abonnements ; jamais d’enregistrement ni de texte) : 14 jours.',
          ],
        },
        {
          h: 'Sécurité',
          p: [
            'Tous les échanges entre l’application et le serveur sont chiffrés (HTTPS). Les jetons de session ne sont conservés que sous forme de hachage. Les clés de nos prestataires d’IA restent sur le serveur et ne figurent jamais dans l’application. L’accès au serveur est réservé à l’éditeur.',
          ],
        },
        {
          h: 'Supprimer votre compte',
          id: 'delete-account',
          p: ['Vous pouvez supprimer votre compte Souffle et ses données à tout moment :'],
          ul: [
            'Dans l’application : Paramètres > Supprimer le compte. Votre compte, vos sessions, vos compteurs et vos données d’abonnement sont immédiatement supprimés de notre base de données. Les journaux disparaissent sous 7 jours, et les sauvegardes chiffrées sous 14 jours.',
            'Sans l’application : écrivez à contact@galernestudio.com depuis l’adresse e-mail de votre compte Souffle, avec l’objet « Supprimer mon compte Souffle ». Nous le supprimons sous 30 jours et vous le confirmons par e-mail.',
            'Supprimer votre compte ne résilie pas un abonnement Souffle Pro : résiliez-le d’abord dans Google Play (Paiements et abonnements > Abonnements).',
            'Les réglages enregistrés sur votre téléphone (langue, dictionnaire, position de la capsule) sont supprimés quand vous désinstallez Souffle.',
          ],
        },
        {
          h: 'Enfants',
          p: ['Souffle ne s’adresse pas aux enfants de moins de 15 ans.'],
        },
        {
          h: 'Vos droits',
          p: [
            'Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement et de portabilité de vos données, d’un droit d’opposition et de limitation, ainsi que du droit de définir des directives sur leur sort après votre décès. La suppression du compte depuis l’application est immédiate.',
            'Pour exercer vos droits, écrivez à contact@galernestudio.com depuis l’adresse e-mail de votre compte. Nous répondons sous un mois. Vous pouvez aussi introduire une réclamation auprès de la CNIL (www.cnil.fr).',
          ],
        },
        changes.fr,
      ],
    },
  },
  kioku: {
    updated: '2026-10-29',
    sections: {
      en: [
        controller.en,
        {
          h: 'Your progress stays on your phone',
          p: ['Kioku has no account and no server for game data. Your progress, scores, statistics and settings (such as your language) are stored only on your device. We never receive them. Kioku never asks for your name, email address or any other personal information.'],
        },
        {
          h: 'Permissions',
          p: ['Kioku only needs internet access, to load ads. It does not use the camera, microphone, contacts, photos or location.'],
        },
        {
          h: 'Advertising',
          p: [
            'The app shows ads from two sources: Unity LevelPlay, an ad mediation service operated by Unity Technologies that selects ads from several advertising networks, and Galerne Studio’s own ad server, which promotes our apps and partner offers.',
            'When you first open the app, a consent form lets you choose whether ads can be personalised. With your consent, LevelPlay and its partner networks may use your device’s advertising ID, IP address, approximate location, device information and interactions with ads to personalise ads and measure their performance. Without consent, ads are not personalised, and limited data is still used for frequency capping, fraud prevention and aggregated reporting.',
            'Our own ad server receives the app name and ad placement with each request, and sees your IP address as part of the network connection. It counts impressions and clicks per ad and does not build a profile of you. Ad images are downloaded from our storage provider.',
            'You can change your consent choice at any time in Settings, under Ad privacy choices, and reset or delete your advertising ID in your Android settings. Unity’s privacy policy: unity.com/legal/game-player-and-app-user-privacy-policy.',
          ],
        },
        {
          h: 'Tips',
          p: ['You can choose to leave a tip to support the app. Payments are handled entirely by Google Play under Google’s privacy policy. We only receive confirmation that the purchase went through; we never see your payment details.'],
        },
        {
          h: 'Delete your data',
          id: 'delete-data',
          p: ['Kioku has no account, so there is nothing to close. To delete your Kioku data:'],
          ul: [
            'Game data (progress, scores, statistics, settings): uninstall Kioku, or go to Android Settings > Apps > Kioku > Storage > Clear data. It is deleted immediately and we keep no copy.',
            'Advertising data: open Android Settings > Google > Ads (or Privacy > Ads) and delete your advertising ID. To ask Unity to delete data linked to your device, use the request form in Unity’s privacy policy.',
            'Data seen by our own ad server: write to contact@galernestudio.com with the subject “Kioku data deletion”. We only keep aggregated counts of impressions and clicks that cannot identify you; server logs containing IP addresses are deleted within 30 days.',
            'Tips: purchase records are kept by Google Play under Google’s rules. Manage them from your Google account.',
          ],
        },
        {
          h: 'Children',
          p: ['Kioku is not directed at children under 13.'],
        },
        rights.en,
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'Votre progression reste sur votre téléphone',
          p: ['Kioku n’a ni compte ni serveur pour les données de jeu. Votre progression, vos scores, vos statistiques et vos réglages (comme la langue) sont enregistrés uniquement sur votre appareil. Nous ne les recevons jamais. Kioku ne demande jamais votre nom, votre adresse e-mail ni aucune autre information personnelle.'],
        },
        {
          h: 'Autorisations',
          p: ['Kioku a seulement besoin d’un accès à Internet, pour charger les publicités. L’application n’utilise ni l’appareil photo, ni le micro, ni les contacts, ni les photos, ni la localisation.'],
        },
        {
          h: 'Publicité',
          p: [
            'L’application affiche des publicités provenant de deux sources : Unity LevelPlay, un service de médiation publicitaire exploité par Unity Technologies qui sélectionne des annonces auprès de plusieurs régies, et le serveur publicitaire de Galerne Studio, qui fait la promotion de nos applications et d’offres partenaires.',
            'À la première ouverture, un formulaire de consentement vous permet de choisir si les publicités peuvent être personnalisées. Avec votre consentement, LevelPlay et ses régies partenaires peuvent utiliser l’identifiant publicitaire de votre appareil, votre adresse IP, votre localisation approximative, des informations sur l’appareil et vos interactions avec les publicités pour les personnaliser et en mesurer les performances. Sans consentement, les publicités ne sont pas personnalisées, et des données limitées restent utilisées pour plafonner leur fréquence, lutter contre la fraude et produire des statistiques agrégées.',
            'Notre propre serveur publicitaire reçoit, à chaque requête, le nom de l’application et l’emplacement publicitaire, et voit votre adresse IP du fait de la connexion réseau. Il compte les affichages et les clics par publicité et ne constitue aucun profil vous concernant. Les images publicitaires sont téléchargées depuis notre prestataire de stockage.',
            'Vous pouvez modifier votre choix à tout moment dans les Réglages, rubrique Choix de confidentialité publicitaire, et réinitialiser ou supprimer votre identifiant publicitaire dans les réglages Android. Politique de confidentialité de Unity : unity.com/legal/game-player-and-app-user-privacy-policy.',
          ],
        },
        {
          h: 'Pourboires',
          p: ['Vous pouvez choisir de laisser un pourboire pour soutenir l’application. Les paiements sont entièrement gérés par Google Play, selon la politique de confidentialité de Google. Nous recevons uniquement la confirmation de l’achat ; nous ne voyons jamais vos informations de paiement.'],
        },
        {
          h: 'Supprimer vos données',
          id: 'delete-data',
          p: ['Kioku n’a pas de compte, il n’y a donc rien à clôturer. Pour supprimer vos données Kioku :'],
          ul: [
            'Données de jeu (progression, scores, statistiques, réglages) : désinstallez Kioku, ou allez dans Paramètres Android > Applications > Kioku > Stockage > Effacer les données. Elles sont supprimées immédiatement et nous n’en gardons aucune copie.',
            'Données publicitaires : ouvrez Paramètres Android > Google > Annonces (ou Confidentialité > Annonces) et supprimez votre identifiant publicitaire. Pour demander à Unity de supprimer les données liées à votre appareil, utilisez le formulaire indiqué dans la politique de confidentialité de Unity.',
            'Données vues par notre serveur publicitaire : écrivez à contact@galernestudio.com avec l’objet « Suppression données Kioku ». Nous ne conservons que des totaux agrégés d’affichages et de clics qui ne permettent pas de vous identifier ; les journaux serveur contenant des adresses IP sont supprimés sous 30 jours.',
            'Pourboires : les reçus d’achat sont conservés par Google Play selon les règles de Google. Gérez-les depuis votre compte Google.',
          ],
        },
        {
          h: 'Enfants',
          p: ['Kioku ne s’adresse pas aux enfants de moins de 13 ans.'],
        },
        rights.fr,
        changes.fr,
      ],
    },
  },
  plume: {
    updated: '2026-12-08',
    sections: {
      en: [
        controller.en,
        {
          h: 'In short',
          ul: [
            'Plume (called Kikitori in Japanese, Korean and Chinese) transcribes audio entirely on your phone. Your recordings and transcripts are never sent to us or to anyone else.',
            'No account, no server of ours, no ads, no analytics, no tracking.',
            'The internet is used only to download the speech models and to buy Plume Pro through Google Play or the App Store.',
            'Uninstalling the app deletes everything it stored.',
          ],
        },
        {
          h: 'Your recordings and transcripts stay on your phone',
          p: [
            'When you record or import an audio or video file, Plume converts it into an audio file in the app’s private storage on your phone and transcribes it there, with a speech recognition model that runs on the device. The audio file, the transcript, its title and any edits you make are stored only in that private storage. Other apps cannot read it, and we never receive it.',
            'When you import a file, Plume reads only the file you picked in your phone’s file or photo picker, or sent to the app. It does not browse your other files or your photo library.',
            'On Android, when you import a video, Plume keeps a link to it (not a copy) so it can play it next to the transcript and add subtitles to it. On iPhone, Plume copies the file you picked into its private storage for the same purpose. Either way, the video stays on your phone and is never sent anywhere.',
            'Your settings (app language, theme, chosen model, spoken language) are also stored only on your phone.',
            'On iPhone, recordings, transcripts and settings are included in your iCloud or computer backups if you have turned those on. Apple makes these backups under your Apple Account; we have no access to them. The speech models are left out of backups.',
          ],
        },
        {
          h: 'When files leave the app',
          p: ['A file leaves Plume only when you ask for it:'],
          ul: [
            'Export or share: the transcript file (TXT, SRT, VTT or DOCX) is handed to the app you choose in your phone’s share menu, under that app’s own privacy policy.',
            'Save recording: on Android, the audio file is copied to your phone’s Downloads folder. On iPhone, the share menu opens and you choose where to save it, for example in Files.',
            'Video with subtitles: the new video is made on your phone, then saved to your Movies/Plume folder (Android) or your photo library (iPhone), or handed to the app you choose.',
            'Copy text: the transcript is placed on your phone’s clipboard.',
          ],
        },
        {
          h: 'Permissions',
          ul: [
            'Microphone: used only on the Record screen, while you are recording. Android shows a notification, and iPhone a recording indicator, while Plume records.',
            'Notifications and running in the background: to show the progress of a transcription or recording and let it continue while the screen is off or you use another app. On Android, the app also keeps the processor awake during this time.',
            'Photos, add only (iPhone): to save the videos with subtitles you create. Plume cannot see the photos and videos already in your library.',
            'Internet: to download speech models and for Google Play or App Store purchases.',
          ],
        },
        {
          h: 'Speech model downloads',
          p: [
            'The speech recognition models, and the speaker labelling models, are downloaded once, when you choose them, from Hugging Face (huggingface.co) and GitHub (github.com). As with any download, these services see your IP address and technical details sent by the phone (user agent). The app sends them nothing else: no recording, no transcript, no identifier.',
          ],
        },
        {
          h: 'Plume Pro and payments',
          p: [
            'Plume Pro is sold as a monthly or yearly subscription, or as a one-time lifetime purchase, through Google Play on Android and the App Store on iPhone. The store handles the payment. The app asks the store on your phone whether you own Pro; we run no server for this. We never see your payment details.',
            'For accounting, Google Play gives us an order record for each purchase (order number, product, date, price, country), and Apple gives us sales reports (product, date, price, country). We do not receive your name or email address from them. The store’s privacy policy applies to the payment: policies.google.com/privacy or apple.com/legal/privacy.',
          ],
        },
        {
          h: 'Feedback and support',
          p: [
            'If you write to contact@galernestudio.com, for example with the “Send feedback” button, we receive your email address and your message. We use them only to answer you.',
          ],
        },
        {
          h: 'Who processes your data',
          p: ['We do not sell or share your data. Apart from you, only these parties can see anything:'],
          ul: [
            'Google (Google Play) on Android and Apple (App Store) on iPhone: installation, updates and payments, under their own privacy policies.',
            'Hugging Face, Inc. and GitHub, Inc. (United States): they see your IP address when the app downloads a speech model.',
            'Our email provider: messages you send to contact@galernestudio.com.',
          ],
        },
        {
          h: 'Transfers outside the EU',
          p: [
            'Google, Apple, Hugging Face and GitHub may process IP addresses and order records in the United States. These transfers rely on the European Commission’s standard contractual clauses and, where the provider is certified, on the EU-U.S. Data Privacy Framework.',
          ],
        },
        {
          h: 'Why we process your data (legal bases)',
          ul: [
            'Downloading models, providing Pro and answering your messages: performance of our contract with you, or steps you asked us to take.',
            'Keeping order records: legal obligation (French accounting rules).',
          ],
        },
        {
          h: 'How long we keep it',
          ul: [
            'Recordings, transcripts and settings: on your phone only, until you delete them or uninstall the app. We have no copy.',
            'Order records: 10 years, as required by French accounting law.',
            'Support emails: up to 3 years after our last exchange.',
          ],
        },
        {
          h: 'Delete your data',
          id: 'delete-data',
          p: ['Plume has no account, so there is nothing to close.'],
          ul: [
            'Delete a transcript and its audio from the transcript screen (menu > Delete).',
            'Delete everything on Android: uninstall Plume, or go to Settings > Apps > Plume > Storage > Clear data.',
            'Delete everything on iPhone: touch and hold the Plume icon > Remove App > Delete App, or go to Settings > General > iPhone Storage > Plume > Delete App. Copies in your iCloud backups go as Apple replaces old backups, or delete them in Settings > [your name] > iCloud.',
            'It is deleted immediately and we keep no copy. Files you exported, saved to Downloads or Files, or saved to your photo library are outside the app: delete them where you saved them.',
            'Support emails: ask us at contact@galernestudio.com and we will delete them.',
          ],
        },
        {
          h: 'Children',
          p: ['Plume is not directed at children under 13.'],
        },
        rights.en,
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'En bref',
          ul: [
            'Plume (appelée Kikitori en japonais, coréen et chinois) transcrit l’audio entièrement sur votre téléphone. Vos enregistrements et transcriptions ne sont jamais envoyés, ni à nous ni à personne.',
            'Pas de compte, pas de serveur chez nous, pas de publicité, pas de statistiques d’usage, pas de pistage.',
            'Internet sert uniquement à télécharger les modèles de reconnaissance vocale et à acheter Plume Pro via Google Play ou l’App Store.',
            'Désinstaller l’application supprime tout ce qu’elle a enregistré.',
          ],
        },
        {
          h: 'Vos enregistrements et transcriptions restent sur votre téléphone',
          p: [
            'Quand vous enregistrez ou importez un fichier audio ou vidéo, Plume le convertit en fichier audio dans le stockage privé de l’application, sur votre téléphone, et le transcrit sur place avec un modèle de reconnaissance vocale qui fonctionne sur l’appareil. Le fichier audio, la transcription, son titre et vos modifications sont enregistrés uniquement dans ce stockage privé. Les autres applications ne peuvent pas y accéder et nous ne les recevons jamais.',
            'Quand vous importez un fichier, Plume lit uniquement le fichier choisi dans le sélecteur de fichiers ou de photos de votre téléphone, ou envoyé vers l’application. Elle ne parcourt ni vos autres fichiers ni votre photothèque.',
            'Sur Android, quand vous importez une vidéo, Plume garde un lien vers elle (pas une copie) pour la lire à côté de la transcription et y ajouter des sous-titres. Sur iPhone, Plume copie le fichier choisi dans son stockage privé dans le même but. Dans les deux cas, la vidéo reste sur votre téléphone et n’est jamais envoyée.',
            'Vos réglages (langue de l’application, thème, modèle choisi, langue parlée) sont eux aussi enregistrés uniquement sur votre téléphone.',
            'Sur iPhone, enregistrements, transcriptions et réglages figurent dans vos sauvegardes iCloud ou sur ordinateur si vous les avez activées. Ces sauvegardes sont faites par Apple, sous votre compte Apple ; nous n’y avons pas accès. Les modèles de reconnaissance vocale sont exclus des sauvegardes.',
          ],
        },
        {
          h: 'Quand des fichiers sortent de l’application',
          p: ['Un fichier ne sort de Plume que si vous le demandez :'],
          ul: [
            'Exporter ou partager : le fichier de transcription (TXT, SRT, VTT ou DOCX) est transmis à l’application que vous choisissez dans le menu de partage de votre téléphone, selon sa propre politique de confidentialité.',
            'Sauvegarder l’enregistrement : sur Android, le fichier audio est copié dans le dossier Téléchargements de votre téléphone. Sur iPhone, le menu de partage s’ouvre et vous choisissez où l’enregistrer, par exemple dans Fichiers.',
            'Vidéo sous-titrée : la nouvelle vidéo est créée sur votre téléphone, puis enregistrée dans votre dossier Movies/Plume (Android) ou votre photothèque (iPhone), ou transmise à l’application que vous choisissez.',
            'Copier le texte : la transcription est placée dans le presse-papiers de votre téléphone.',
          ],
        },
        {
          h: 'Autorisations',
          ul: [
            'Micro : utilisé uniquement sur l’écran Enregistrer, pendant l’enregistrement. Android affiche une notification, et l’iPhone un indicateur d’enregistrement, tant que Plume enregistre.',
            'Notifications et fonctionnement en arrière-plan : pour afficher la progression d’une transcription ou d’un enregistrement et lui permettre de continuer écran éteint ou pendant que vous utilisez une autre application. Sur Android, l’application maintient aussi le processeur actif pendant ce temps.',
            'Photos, ajout uniquement (iPhone) : pour enregistrer les vidéos sous-titrées que vous créez. Plume ne peut pas voir les photos et vidéos déjà présentes dans votre photothèque.',
            'Internet : pour télécharger les modèles de reconnaissance vocale et pour les achats Google Play ou App Store.',
          ],
        },
        {
          h: 'Téléchargement des modèles',
          p: [
            'Les modèles de reconnaissance vocale, ainsi que ceux d’identification des intervenants, sont téléchargés une seule fois, quand vous les choisissez, depuis Hugging Face (huggingface.co) et GitHub (github.com). Comme pour tout téléchargement, ces services voient votre adresse IP et les informations techniques envoyées par le téléphone (user agent). L’application ne leur envoie rien d’autre : aucun enregistrement, aucune transcription, aucun identifiant.',
          ],
        },
        {
          h: 'Plume Pro et paiements',
          p: [
            'Plume Pro est vendu sous forme d’abonnement mensuel ou annuel, ou d’achat unique à vie, via Google Play sur Android et l’App Store sur iPhone. La boutique gère le paiement. L’application lui demande, sur votre téléphone, si vous possédez Pro ; nous n’utilisons aucun serveur pour cela. Nous ne voyons jamais vos informations de paiement.',
            'Pour notre comptabilité, Google Play nous fournit un relevé de chaque commande (numéro de commande, produit, date, prix, pays), et Apple des rapports de ventes (produit, date, prix, pays). Ils ne contiennent ni votre nom ni votre adresse e-mail. La politique de confidentialité de la boutique s’applique au paiement : policies.google.com/privacy ou apple.com/fr/legal/privacy.',
          ],
        },
        {
          h: 'Retours et assistance',
          p: [
            'Si vous écrivez à contact@galernestudio.com, par exemple avec le bouton « Envoyer un avis », nous recevons votre adresse e-mail et votre message. Nous les utilisons uniquement pour vous répondre.',
          ],
        },
        {
          h: 'Qui traite vos données',
          p: ['Nous ne vendons ni ne partageons vos données. En dehors de vous, seuls ces acteurs peuvent voir quelque chose :'],
          ul: [
            'Google (Google Play) sur Android et Apple (App Store) sur iPhone : installation, mises à jour et paiements, selon leurs propres politiques de confidentialité.',
            'Hugging Face, Inc. et GitHub, Inc. (États-Unis) : ils voient votre adresse IP quand l’application télécharge un modèle.',
            'Notre fournisseur d’e-mail : les messages que vous envoyez à contact@galernestudio.com.',
          ],
        },
        {
          h: 'Transferts hors de l’UE',
          p: [
            'Google, Apple, Hugging Face et GitHub peuvent traiter les adresses IP et les relevés de commande aux États-Unis. Ces transferts reposent sur les clauses contractuelles types de la Commission européenne et, lorsque le prestataire est certifié, sur le cadre de protection des données UE-États-Unis (Data Privacy Framework).',
          ],
        },
        {
          h: 'Pourquoi nous traitons vos données (bases légales)',
          ul: [
            'Téléchargement des modèles, fourniture de Pro et réponse à vos messages : exécution de notre contrat avec vous, ou mesures prises à votre demande.',
            'Conservation des relevés de commande : obligation légale (règles comptables françaises).',
          ],
        },
        {
          h: 'Durées de conservation',
          ul: [
            'Enregistrements, transcriptions et réglages : uniquement sur votre téléphone, jusqu’à ce que vous les supprimiez ou désinstalliez l’application. Nous n’en avons aucune copie.',
            'Relevés de commande : 10 ans, comme l’exige le droit comptable français.',
            'E-mails d’assistance : jusqu’à 3 ans après notre dernier échange.',
          ],
        },
        {
          h: 'Supprimer vos données',
          id: 'delete-data',
          p: ['Plume n’a pas de compte, il n’y a donc rien à clôturer.'],
          ul: [
            'Supprimez une transcription et son audio depuis l’écran de la transcription (menu > Supprimer).',
            'Tout supprimer sur Android : désinstallez Plume, ou allez dans Paramètres > Applications > Plume > Stockage > Effacer les données.',
            'Tout supprimer sur iPhone : maintenez l’icône de Plume > Supprimer l’app > Supprimer l’app, ou allez dans Réglages > Général > Stockage iPhone > Plume > Supprimer l’app. Les copies dans vos sauvegardes iCloud disparaissent quand Apple remplace les anciennes sauvegardes, ou supprimez-les dans Réglages > [votre nom] > iCloud.',
            'Tout est supprimé immédiatement et nous n’en gardons aucune copie. Les fichiers exportés, enregistrés dans Téléchargements ou Fichiers, ou dans votre photothèque, sont hors de l’application : supprimez-les là où vous les avez enregistrés.',
            'E-mails d’assistance : demandez-le-nous à contact@galernestudio.com et nous les supprimerons.',
          ],
        },
        {
          h: 'Enfants',
          p: ['Plume ne s’adresse pas aux enfants de moins de 13 ans.'],
        },
        rights.fr,
        changes.fr,
      ],
    },
  },
  tallika: {
    updated: '2026-12-01',
    sections: {
      en: [
        controller.en,
        {
          h: 'In short',
          ul: [
            'Tallika keeps your budget entirely on your phone. Your accounts, transactions and categories are never sent to us or to anyone else.',
            'No account, no server of ours, no ads, no analytics, no tracking.',
            'The app does not use the internet. It only opens other apps when you ask it to (share menu, browser, email, Google Play).',
            'Uninstalling the app deletes everything it stored.',
          ],
        },
        {
          h: 'Your budget stays on your phone',
          p: [
            'The accounts, balances, transactions, payees, notes, categories and monthly budget you enter are stored in a database in the app’s private storage on your phone. Other apps cannot read it, and we never receive it.',
            'Your settings (language, main currency, home screen, whether amounts are hidden) are also stored only on your phone.',
          ],
        },
        {
          h: 'Backups',
          id: 'backups',
          p: [
            'A copy of your data leaves Tallika only when you ask for it. “Back up” creates a copy of the database and hands it to the app you choose in Android’s share menu (for example Google Drive, an email app or Files), under that app’s own privacy policy. The backup file is not encrypted, so keep it somewhere you trust.',
            '“Restore a backup” reads only the file you pick in Android’s file picker, either a Tallika backup or a backup from another budget app, and replaces the data in Tallika with it. Tallika does not browse your other files.',
          ],
        },
        {
          h: 'Links to other apps',
          p: [
            'The Share, Leave a review, Privacy policy and Contact buttons open another app on your phone (the share menu, Google Play, your browser or your email app). Tallika sends nothing itself; what you then do in those apps is covered by their own privacy policies.',
          ],
        },
        {
          h: 'Permissions',
          p: [
            'Tallika asks for no special permission. It does not access your contacts, location, camera, microphone or the internet.',
          ],
        },
        {
          h: 'Feedback and support',
          p: [
            'If you write to contact@galernestudio.com, for example with the Contact button, we receive your email address and your message. We use them only to answer you.',
          ],
        },
        {
          h: 'Who processes your data',
          p: ['We do not sell or share your data. Apart from you, only these parties can see anything:'],
          ul: [
            'Google (Google Play): installation and updates, under Google’s privacy policy.',
            'Our email provider: messages you send to contact@galernestudio.com.',
            'The app you choose to receive a backup, if you make one.',
          ],
        },
        {
          h: 'Transfers outside the EU',
          p: [
            'Google may process data related to installs and updates in the United States, under the European Commission’s standard contractual clauses and the EU-U.S. Data Privacy Framework.',
          ],
        },
        {
          h: 'Why we process your data (legal bases)',
          ul: ['Answering your messages: steps you asked us to take, or our legitimate interest in supporting the app.'],
        },
        {
          h: 'How long we keep it',
          ul: [
            'Budget data and settings: on your phone only, until you delete them or uninstall the app. We have no copy.',
            'Support emails: up to 3 years after our last exchange.',
          ],
        },
        {
          h: 'Delete your data',
          id: 'delete-data',
          p: ['Tallika has no account, so there is nothing to close.'],
          ul: [
            'Delete a transaction by swiping it left, or an account from its edit screen.',
            'Delete everything: uninstall Tallika, or go to Android Settings > Apps > Tallika > Storage > Clear data. It is deleted immediately and we keep no copy.',
            'Backup files you shared or saved are outside the app: delete them where you put them (Drive, email, Files).',
            'Support emails: ask us at contact@galernestudio.com and we will delete them.',
          ],
        },
        {
          h: 'Children',
          p: ['Tallika is not directed at children under 13.'],
        },
        rights.en,
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'En bref',
          ul: [
            'Tallika garde votre budget entièrement sur votre téléphone. Vos comptes, opérations et catégories ne sont jamais envoyés, ni à nous ni à personne.',
            'Pas de compte, pas de serveur chez nous, pas de publicité, pas de statistiques d’usage, pas de pistage.',
            'L’application n’utilise pas internet. Elle ouvre seulement d’autres applications quand vous le demandez (menu de partage, navigateur, e-mail, Google Play).',
            'Désinstaller l’application supprime tout ce qu’elle a enregistré.',
          ],
        },
        {
          h: 'Votre budget reste sur votre téléphone',
          p: [
            'Les comptes, soldes, opérations, bénéficiaires, notes, catégories et le budget mensuel que vous saisissez sont enregistrés dans une base de données, dans le stockage privé de l’application sur votre téléphone. Les autres applications ne peuvent pas y accéder et nous ne les recevons jamais.',
            'Vos réglages (langue, devise principale, écran d’accueil, montants masqués ou non) sont eux aussi enregistrés uniquement sur votre téléphone.',
          ],
        },
        {
          h: 'Sauvegardes',
          id: 'backups',
          p: [
            'Une copie de vos données ne sort de Tallika que si vous le demandez. « Sauvegarder » crée une copie de la base de données et la transmet à l’application que vous choisissez dans le menu de partage d’Android (par exemple Google Drive, une application d’e-mail ou Fichiers), selon sa propre politique de confidentialité. Le fichier de sauvegarde n’est pas chiffré : conservez-le dans un endroit de confiance.',
            '« Restaurer une sauvegarde » lit uniquement le fichier choisi dans le sélecteur de fichiers d’Android, une sauvegarde Tallika ou celle d’une autre application de budget, et remplace par son contenu les données de Tallika. Tallika ne parcourt pas vos autres fichiers.',
          ],
        },
        {
          h: 'Liens vers d’autres applications',
          p: [
            'Les boutons Partager, Laisser un avis, Politique de confidentialité et Contact ouvrent une autre application de votre téléphone (menu de partage, Google Play, navigateur ou application d’e-mail). Tallika n’envoie rien elle-même ; ce que vous faites ensuite dans ces applications relève de leur propre politique de confidentialité.',
          ],
        },
        {
          h: 'Autorisations',
          p: [
            'Tallika ne demande aucune autorisation particulière. Elle n’accède ni à vos contacts, ni à votre position, ni à l’appareil photo, ni au micro, ni à internet.',
          ],
        },
        {
          h: 'Retours et assistance',
          p: [
            'Si vous écrivez à contact@galernestudio.com, par exemple avec le bouton Contact, nous recevons votre adresse e-mail et votre message. Nous les utilisons uniquement pour vous répondre.',
          ],
        },
        {
          h: 'Qui traite vos données',
          p: ['Nous ne vendons ni ne partageons vos données. En dehors de vous, seuls ces acteurs peuvent voir quelque chose :'],
          ul: [
            'Google (Google Play) : installation et mises à jour, selon la politique de confidentialité de Google.',
            'Notre fournisseur d’e-mail : les messages que vous envoyez à contact@galernestudio.com.',
            'L’application que vous choisissez pour recevoir une sauvegarde, si vous en faites une.',
          ],
        },
        {
          h: 'Transferts hors de l’UE',
          p: [
            'Google peut traiter aux États-Unis des données liées aux installations et aux mises à jour, sur la base des clauses contractuelles types de la Commission européenne et du cadre de protection des données UE-États-Unis (Data Privacy Framework).',
          ],
        },
        {
          h: 'Pourquoi nous traitons vos données (bases légales)',
          ul: ['Réponse à vos messages : mesures prises à votre demande, ou notre intérêt légitime à assurer l’assistance de l’application.'],
        },
        {
          h: 'Durées de conservation',
          ul: [
            'Données de budget et réglages : uniquement sur votre téléphone, jusqu’à ce que vous les supprimiez ou désinstalliez l’application. Nous n’en avons aucune copie.',
            'E-mails d’assistance : jusqu’à 3 ans après notre dernier échange.',
          ],
        },
        {
          h: 'Supprimer vos données',
          id: 'delete-data',
          p: ['Tallika n’a pas de compte, il n’y a donc rien à clôturer.'],
          ul: [
            'Supprimez une opération en la faisant glisser vers la gauche, ou un compte depuis son écran de modification.',
            'Tout supprimer : désinstallez Tallika, ou allez dans Paramètres Android > Applications > Tallika > Stockage > Effacer les données. Tout est supprimé immédiatement et nous n’en gardons aucune copie.',
            'Les fichiers de sauvegarde partagés ou enregistrés sont hors de l’application : supprimez-les là où vous les avez mis (Drive, e-mail, Fichiers).',
            'E-mails d’assistance : demandez-le-nous à contact@galernestudio.com et nous les supprimerons.',
          ],
        },
        {
          h: 'Enfants',
          p: ['Tallika ne s’adresse pas aux enfants de moins de 13 ans.'],
        },
        rights.fr,
        changes.fr,
      ],
    },
  },
  pintsu: {
    updated: '2026-12-16',
    sections: {
      en: [
        controller.en,
        {
          h: 'In short',
          ul: [
            'Pintsu makes collages entirely on your phone. Your photos and collages are never sent to us or to anyone else.',
            'No account and no analytics. The app shows ads (see Advertising); on iPhone, ads are personalised only if you allow tracking.',
            'The app uses the internet only for ads. Sharing opens other apps only when you ask (share menu).',
            'Uninstalling the app deletes everything it stored.',
          ],
        },
        {
          h: 'Your photos',
          p: [
            'Pintsu only sees the photos you pick in the system photo picker. It does not browse the rest of your library.',
            'To let you reopen a collage later, Pintsu keeps a copy of the photos you used, your layout and edits, and a small preview in the app’s private storage on your phone. Other apps cannot read it, and we never receive it.',
            'When you tap Save, the finished collage is added to your photo library (Photos on iPhone, Gallery on Android). Pintsu asks for permission to add photos only for this.',
          ],
        },
        {
          h: 'Sharing',
          p: [
            'The Share button hands the finished collage to the app you choose in your phone’s share menu. Pintsu sends nothing itself; what you then do in that app is covered by its own privacy policy.',
          ],
        },
        {
          h: 'Permissions',
          ul: [
            'Photos: to pick the photos for a collage (system picker) and to save the finished collage to your library.',
            'Internet: only to load ads.',
            'Advertising ID (Android) and Tracking (iPhone, only if you allow it): used by the ad networks, see Advertising.',
            'Pintsu does not access your contacts, precise location, camera or microphone.',
          ],
        },
        {
          h: 'Backups',
          p: [
            'On iPhone, your saved collages may be included in your iCloud or computer backups if you have turned those on. On Android, they may be included in your Google device backup. These backups are made by Apple or Google under your account; we have no access to them.',
          ],
        },
        {
          h: 'Feedback and support',
          p: [
            'If you write to contact@galernestudio.com, we receive your email address and your message. We use them only to answer you.',
          ],
        },
        {
          h: 'Who processes your data',
          p: ['We do not sell or share your data. Apart from you, only these parties can see anything:'],
          ul: [
            'Google (Google Play) on Android and Apple (App Store) on iPhone: installation and updates, under their own privacy policies.',
            'Unity Technologies (LevelPlay) and its partner networks, including Google AdMob: advertising and consent management, see Advertising.',
            'Oracle (Oracle Cloud Infrastructure): hosting of our ad server, in France.',
            'Wasabi: storage of our own ad images.',
            'Our email provider: messages you send to contact@galernestudio.com.',
            'The app you choose to share a collage with, if you share one.',
          ],
        },
        {
          h: 'Transfers outside the EU',
          p: [
            'Google, Apple, Unity and its advertising partners may process data in the United States and other countries outside the EU, under the European Commission’s standard contractual clauses and, where applicable, the EU-U.S. Data Privacy Framework.',
          ],
        },
        {
          h: 'Why we process your data (legal bases)',
          ul: [
            'Personalised ads and, on iPhone, tracking: your consent, which you can withdraw at any time.',
            'Non-personalised ads, our own ads, ad measurement and fraud prevention: our legitimate interest in funding a free app.',
            'Answering your messages: steps you asked us to take, or our legitimate interest in supporting the app.',
          ],
        },
        {
          h: 'How long we keep it',
          ul: [
            'Photos, collages and settings: on your phone only, until you delete them or uninstall the app. We have no copy.',
            'Our ad server: counts of impressions and clicks per ad, with no identifier. IP addresses appear only in short-lived technical logs, automatically overwritten.',
            'Ad networks: according to their own privacy policies.',
            'Support emails: up to 3 years after our last exchange.',
          ],
        },
        {
          h: 'Delete your data',
          id: 'delete-data',
          p: ['Pintsu has no account, so there is nothing to close.'],
          ul: [
            'Delete a saved collage from the Recent list on the home screen.',
            'Delete everything on iPhone: touch and hold the Pintsu icon > Remove App > Delete App. On Android: Settings > Apps > Pintsu > Storage > Clear data, or uninstall. It is deleted immediately and we keep no copy.',
            'Collages saved to your photo library or shared with other apps stay there: delete them in Photos, Gallery or the app you shared them with.',
            'Support emails: ask us at contact@galernestudio.com and we will delete them.',
          ],
        },
        pintsuAds.en,
        {
          h: 'Children',
          p: ['Pintsu is not directed at children under 13.'],
        },
        rights.en,
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'En bref',
          ul: [
            'Pintsu crée vos collages entièrement sur votre téléphone. Vos photos et vos collages ne sont jamais envoyés, ni à nous ni à personne.',
            'Pas de compte et pas de statistiques d’usage. L’application affiche des publicités (voir Publicité) ; sur iPhone, elles ne sont personnalisées que si vous autorisez le suivi.',
            'L’application utilise internet uniquement pour les publicités. Le partage ouvre d’autres applications seulement quand vous le demandez (menu de partage).',
            'Désinstaller l’application supprime tout ce qu’elle a enregistré.',
          ],
        },
        {
          h: 'Vos photos',
          p: [
            'Pintsu voit uniquement les photos que vous choisissez dans le sélecteur de photos du système. Elle ne parcourt pas le reste de votre photothèque.',
            'Pour vous permettre de rouvrir un collage plus tard, Pintsu conserve une copie des photos utilisées, votre mise en page et vos retouches, ainsi qu’un petit aperçu, dans le stockage privé de l’application sur votre téléphone. Les autres applications ne peuvent pas y accéder et nous ne les recevons jamais.',
            'Quand vous touchez Enregistrer, le collage terminé est ajouté à votre photothèque (Photos sur iPhone, Galerie sur Android). Pintsu demande l’autorisation d’ajouter des photos uniquement pour cela.',
          ],
        },
        {
          h: 'Partage',
          p: [
            'Le bouton Partager transmet le collage terminé à l’application que vous choisissez dans le menu de partage de votre téléphone. Pintsu n’envoie rien elle-même ; ce que vous faites ensuite dans cette application relève de sa propre politique de confidentialité.',
          ],
        },
        {
          h: 'Autorisations',
          ul: [
            'Photos : pour choisir les photos d’un collage (sélecteur du système) et enregistrer le collage terminé dans votre photothèque.',
            'Internet : uniquement pour charger les publicités.',
            'Identifiant publicitaire (Android) et Suivi (iPhone, seulement si vous l’autorisez) : utilisés par les régies, voir Publicité.',
            'Pintsu n’accède ni à vos contacts, ni à votre position précise, ni à l’appareil photo, ni au micro.',
          ],
        },
        {
          h: 'Sauvegardes',
          p: [
            'Sur iPhone, vos collages enregistrés peuvent être inclus dans vos sauvegardes iCloud ou sur ordinateur si vous les avez activées. Sur Android, ils peuvent être inclus dans la sauvegarde Google de l’appareil. Ces sauvegardes sont réalisées par Apple ou Google sous votre compte ; nous n’y avons pas accès.',
          ],
        },
        {
          h: 'Retours et assistance',
          p: [
            'Si vous écrivez à contact@galernestudio.com, nous recevons votre adresse e-mail et votre message. Nous les utilisons uniquement pour vous répondre.',
          ],
        },
        {
          h: 'Qui traite vos données',
          p: ['Nous ne vendons ni ne partageons vos données. En dehors de vous, seuls ces acteurs peuvent voir quelque chose :'],
          ul: [
            'Google (Google Play) sur Android et Apple (App Store) sur iPhone : installation et mises à jour, selon leurs propres politiques de confidentialité.',
            'Unity Technologies (LevelPlay) et ses régies partenaires, dont Google AdMob : publicité et gestion du consentement, voir Publicité.',
            'Oracle (Oracle Cloud Infrastructure) : hébergement de notre serveur publicitaire, en France.',
            'Wasabi : stockage des images de nos propres publicités.',
            'Notre fournisseur d’e-mail : les messages que vous envoyez à contact@galernestudio.com.',
            'L’application avec laquelle vous partagez un collage, si vous en partagez un.',
          ],
        },
        {
          h: 'Transferts hors de l’UE',
          p: [
            'Google, Apple, Unity et ses partenaires publicitaires peuvent traiter des données aux États-Unis et dans d’autres pays hors de l’UE, sur la base des clauses contractuelles types de la Commission européenne et, le cas échéant, du cadre de protection des données UE-États-Unis (Data Privacy Framework).',
          ],
        },
        {
          h: 'Pourquoi nous traitons vos données (bases légales)',
          ul: [
            'Publicités personnalisées et, sur iPhone, suivi : votre consentement, que vous pouvez retirer à tout moment.',
            'Publicités non personnalisées, nos propres publicités, mesure des publicités et lutte contre la fraude : notre intérêt légitime à financer une application gratuite.',
            'Réponse à vos messages : mesures prises à votre demande, ou notre intérêt légitime à assurer l’assistance de l’application.',
          ],
        },
        {
          h: 'Durées de conservation',
          ul: [
            'Photos, collages et réglages : uniquement sur votre téléphone, jusqu’à ce que vous les supprimiez ou désinstalliez l’application. Nous n’en avons aucune copie.',
            'Notre serveur publicitaire : nombre d’affichages et de clics par publicité, sans identifiant. Les adresses IP n’apparaissent que dans des journaux techniques de courte durée, écrasés automatiquement.',
            'Régies publicitaires : selon leurs propres politiques de confidentialité.',
            'E-mails d’assistance : jusqu’à 3 ans après notre dernier échange.',
          ],
        },
        {
          h: 'Supprimer vos données',
          id: 'delete-data',
          p: ['Pintsu n’a pas de compte, il n’y a donc rien à clôturer.'],
          ul: [
            'Supprimez un collage enregistré depuis la liste Récents de l’écran d’accueil.',
            'Tout supprimer sur iPhone : maintenez l’icône Pintsu > Supprimer l’app > Supprimer l’app. Sur Android : Paramètres > Applications > Pintsu > Stockage > Effacer les données, ou désinstallez. Tout est supprimé immédiatement et nous n’en gardons aucune copie.',
            'Les collages enregistrés dans votre photothèque ou partagés avec d’autres applications y restent : supprimez-les dans Photos, Galerie ou l’application concernée.',
            'E-mails d’assistance : demandez-le-nous à contact@galernestudio.com et nous les supprimerons.',
          ],
        },
        pintsuAds.fr,
        {
          h: 'Enfants',
          p: ['Pintsu ne s’adresse pas aux enfants de moins de 13 ans.'],
        },
        rights.fr,
        changes.fr,
      ],
    },
  },
  ippo: {
    updated: '2027-01-02',
    sections: {
      en: [
        controller.en,
        {
          h: 'In short',
          ul: [
            'No account. Your goal, notes, progress and settings stay on your phone and are never sent to us.',
            'No analytics.',
            'The free version shows ads, which use the internet (see Advertising). Ippo Premium, a one-time purchase, removes them.',
          ],
        },
        {
          h: 'What Ippo stores on your phone',
          id: 'notes',
          p: [
            'In the app’s private storage: the goal you chose, the actions you did, your evening reviews, the notes you write, your points, streak and unlocked content, your reminder times, theme and language, and whether you own Ippo Premium.',
            'You are free to write what you like in your notes, or nothing at all. We cannot read them, and they are never given to the ad networks.',
            'This data may be included in your Google device backup on Android, or in your iCloud or computer backups on iPhone, if you have turned those on. These backups are made by Google or Apple under your account; we have no access to them.',
          ],
        },
        {
          h: 'Reminders',
          p: [
            'Reminders are off until you turn them on. They are scheduled by your phone itself: no server of ours is involved. You can change the times or turn them off in the app, or block notifications in your phone’s settings.',
          ],
        },
        {
          h: 'Ippo Premium and tips',
          p: [
            'Ippo Premium, and tips where offered, are bought through Google Play on Android and the App Store on iPhone. The store handles the payment under its own privacy policy, and we never see your payment details. The app asks the store, on your phone, whether you own Premium; we run no server for this.',
            'For refunds and accounting, Google Play gives us an order record for each purchase (order number, product, date, price, country, status), and Apple gives us sales reports (product, date, price, country).',
            'Once the app knows you own Ippo Premium, it no longer starts the advertising services: no ads, no consent form and no use of your advertising ID.',
          ],
        },
        {
          h: 'Advertising',
          id: 'ads',
          p: [
            'The free version shows a banner at the bottom of the screen and, only if you choose to watch one, a video that unlocks content. Ads come from two sources: Unity LevelPlay, an ad mediation service operated by Unity Technologies that selects ads from several advertising networks (including Google AdMob, Unity Ads and ironSource Ads), and Galerne Studio’s own ad server, which promotes our apps and partner offers. Ippo never gives them your goal, notes or progress.',
            'In the European Economic Area, the United Kingdom and Switzerland, a consent form from Google lets you choose whether ads can be personalised. It appears after you choose your first goal. With your consent, LevelPlay and its partner networks may use your device’s advertising ID, your IP address, approximate location derived from it, device information and your interactions with ads to personalise ads and measure their performance. Without consent, ads are not personalised, and limited data is still used for frequency capping, fraud prevention and aggregated reporting.',
            'On iPhone, Ippo may show Apple’s “Allow Ippo to track your activity” prompt once, after the consent form. If you allow it, the advertising identifier (IDFA) is shared with LevelPlay and its partner networks to personalise ads and measure them across apps and websites of other companies. If you ask Ippo not to track, the IDFA is not available and ads are not personalised with it. You can change this at any time in Settings > Privacy & Security > Tracking.',
            'Our own ad server receives the app name and ad placement with each request, and sees your IP address as part of the network connection. It counts impressions and clicks per ad and does not build a profile of you. Ad images are downloaded from our storage provider.',
            'To recognise our own test devices, the app reads your advertising ID on Android, or the vendor identifier that iOS gives to our apps on iPhone, and compares it on the device with a built-in list. It is never sent to us.',
            'You can change your consent choice at any time in Ippo > Settings > Personalised ads (shown where the law requires it). On Android you can reset or delete your advertising ID in your device settings. Unity’s privacy policy: unity.com/legal/game-player-and-app-user-privacy-policy. Google’s: policies.google.com/privacy.',
          ],
        },
        {
          h: 'Permissions',
          ul: [
            'Notifications: only for your reminders, if you turn them on.',
            'Start at boot (Android): to keep your reminders after the phone restarts.',
            'Internet and network state: for ads and for store purchases.',
            'Advertising ID (Android) and tracking (iPhone): used by the ad networks, see Advertising.',
            'Ippo does not access your contacts, photos, precise location, camera or microphone.',
          ],
        },
        {
          h: 'Sharing, rating and support',
          p: [
            'When you share Ippo, the app only hands a short text and a link to the app you choose. Ratings are handled by Google Play or the App Store, under their own privacy policies.',
            'If you write to us, we receive your email address, your message and, when you use the button in the app, the version of Ippo. We use this only to answer you.',
          ],
        },
        {
          h: 'Who processes your data',
          p: ['We do not sell your data. Only these parties can see anything:'],
          ul: [
            'Google (Google Play) on Android and Apple (App Store) on iPhone: installation, updates, reviews and payments, under their own privacy policies.',
            'Unity Technologies (LevelPlay) and its partner networks, including Google AdMob: advertising, in the free version only. Google also provides the consent form.',
            'Oracle (Oracle Cloud Infrastructure): hosting of our ad server, in France.',
            'Wasabi: storage of our own ad images.',
            'Our email provider: messages you send us.',
          ],
        },
        {
          h: 'Transfers outside the EU',
          p: [
            'Google, Apple, Unity and its advertising partners may process data in the United States and other countries outside the EU, under the European Commission’s standard contractual clauses and, where applicable, the EU-U.S. Data Privacy Framework.',
          ],
        },
        {
          h: 'Why we process your data (legal bases)',
          ul: [
            'Personalised ads: your consent, which you can withdraw at any time.',
            'Non-personalised ads, our own ads, ad measurement and fraud prevention: our legitimate interest in funding a free app.',
            'Ippo Premium and tips: performance of the contract, and our legal accounting obligations.',
            'Answering your messages: steps you asked us to take, or our legitimate interest in supporting the app.',
          ],
        },
        {
          h: 'How long we keep it',
          ul: [
            'Notes, progress and settings: on your phone only, until you delete them or uninstall the app. We have no copy.',
            'Our ad server: counts of impressions and clicks per ad, with no identifier. IP addresses appear only in short-lived technical logs, automatically overwritten.',
            'Ad networks: according to their own privacy policies.',
            'Orders: 10 years for accounting records, as French law requires.',
            'Support emails: up to 3 years after our last exchange.',
          ],
        },
        {
          h: 'Delete your data',
          id: 'delete-data',
          p: ['Ippo has no account, so there is nothing to close.'],
          ul: [
            'Delete one note: in Ippo, open your notes and tap the delete button next to it.',
            'Delete everything on Android: uninstall Ippo, or go to Settings > Apps > Ippo > Storage > Clear data.',
            'Delete everything on iPhone: touch and hold the Ippo icon > Remove App > Delete App. Copies in your iCloud backups go as Apple replaces old backups, or delete them in Settings > [your name] > iCloud.',
            'Support emails: ask us at contact@galernestudio.com and we will delete them.',
          ],
        },
        {
          h: 'Children',
          p: ['Ippo is not directed at children under 13.'],
        },
        rights.en,
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'En bref',
          ul: [
            'Pas de compte. Votre objectif, vos notes, votre progression et vos réglages restent sur votre téléphone et ne nous sont jamais envoyés.',
            'Pas de statistiques d’usage.',
            'La version gratuite affiche des publicités, qui utilisent internet (voir Publicité). Ippo Premium, un achat unique, les supprime.',
          ],
        },
        {
          h: 'Ce qu’Ippo enregistre sur votre téléphone',
          id: 'notes',
          p: [
            'Dans le stockage privé de l’application : l’objectif choisi, les gestes faits, vos bilans du soir, les notes que vous écrivez, vos points, votre série et les contenus débloqués, les heures de vos rappels, le thème et la langue, et le fait que vous possédez ou non Ippo Premium.',
            'Vous êtes libre d’écrire ce que vous voulez dans vos notes, ou de ne rien écrire. Nous ne pouvons pas les lire, et elles ne sont jamais transmises aux régies publicitaires.',
            'Ces données peuvent être incluses dans la sauvegarde Google de l’appareil sur Android, ou dans vos sauvegardes iCloud ou sur ordinateur sur iPhone, si vous les avez activées. Ces sauvegardes sont réalisées par Google ou Apple sous votre compte ; nous n’y avons pas accès.',
          ],
        },
        {
          h: 'Rappels',
          p: [
            'Les rappels sont désactivés tant que vous ne les activez pas. C’est votre téléphone qui les programme, sans passer par un serveur. Vous pouvez changer les heures ou les désactiver dans l’application, ou bloquer les notifications dans les réglages du téléphone.',
          ],
        },
        {
          h: 'Ippo Premium et pourboires',
          p: [
            'Ippo Premium, et les pourboires lorsqu’ils sont proposés, s’achètent via Google Play sur Android et l’App Store sur iPhone. La boutique traite le paiement selon sa propre politique de confidentialité, et nous ne voyons jamais vos coordonnées bancaires. L’application lui demande, sur votre téléphone, si vous possédez Premium ; nous n’utilisons aucun serveur pour cela.',
            'Pour les remboursements et la comptabilité, Google Play nous fournit un relevé de chaque commande (numéro de commande, produit, date, prix, pays, état), et Apple des rapports de ventes (produit, date, prix, pays).',
            'Une fois que l’application sait que vous possédez Ippo Premium, elle ne démarre plus les services publicitaires : pas de publicité, pas de formulaire de consentement et aucune utilisation de votre identifiant publicitaire.',
          ],
        },
        {
          h: 'Publicité',
          id: 'ads',
          p: [
            'La version gratuite affiche une bannière en bas de l’écran et, seulement si vous choisissez d’en regarder une, une vidéo qui débloque du contenu. Les publicités proviennent de deux sources : Unity LevelPlay, un service de médiation publicitaire exploité par Unity Technologies qui sélectionne des annonces auprès de plusieurs régies (dont Google AdMob, Unity Ads et ironSource Ads), et le serveur publicitaire de Galerne Studio, qui fait la promotion de nos applications et d’offres partenaires. Ippo ne leur transmet jamais votre objectif, vos notes ni votre progression.',
            'Dans l’Espace économique européen, au Royaume-Uni et en Suisse, un formulaire de consentement de Google vous permet de choisir si les publicités peuvent être personnalisées. Il s’affiche après le choix de votre premier objectif. Avec votre consentement, LevelPlay et ses régies partenaires peuvent utiliser l’identifiant publicitaire de votre appareil, votre adresse IP, la localisation approximative qui en découle, des informations sur l’appareil et vos interactions avec les publicités pour les personnaliser et en mesurer les performances. Sans consentement, les publicités ne sont pas personnalisées, et des données limitées restent utilisées pour plafonner leur fréquence, lutter contre la fraude et produire des statistiques agrégées.',
            'Sur iPhone, Ippo peut afficher une fois la demande d’Apple « Autoriser Ippo à suivre votre activité », après le formulaire de consentement. Si vous l’autorisez, l’identifiant publicitaire (IDFA) est partagé avec LevelPlay et ses régies partenaires pour personnaliser les publicités et les mesurer dans les applications et sites d’autres entreprises. Si vous demandez à Ippo de ne pas vous suivre, l’IDFA n’est pas accessible et les publicités ne sont pas personnalisées avec lui. Vous pouvez changer ce choix à tout moment dans Réglages > Confidentialité et sécurité > Suivi.',
            'Notre propre serveur publicitaire reçoit, à chaque requête, le nom de l’application et l’emplacement publicitaire, et voit votre adresse IP du fait de la connexion réseau. Il compte les affichages et les clics par publicité et ne constitue aucun profil vous concernant. Les images publicitaires sont téléchargées depuis notre prestataire de stockage.',
            'Pour reconnaître nos propres appareils de test, l’application lit votre identifiant publicitaire sur Android, ou l’identifiant fournisseur qu’iOS attribue à nos applications sur iPhone, et le compare sur l’appareil à une liste intégrée. Il ne nous est jamais transmis.',
            'Vous pouvez modifier votre choix à tout moment dans Ippo > Réglages > Publicité personnalisée (affiché lorsque la loi l’exige). Sur Android, vous pouvez réinitialiser ou supprimer votre identifiant publicitaire dans les réglages de l’appareil. Politique de confidentialité de Unity : unity.com/legal/game-player-and-app-user-privacy-policy. Celle de Google : policies.google.com/privacy.',
          ],
        },
        {
          h: 'Autorisations',
          ul: [
            'Notifications : uniquement pour vos rappels, si vous les activez.',
            'Lancement au démarrage (Android) : pour garder vos rappels après un redémarrage du téléphone.',
            'Internet et état du réseau : pour les publicités et les achats via la boutique.',
            'Identifiant publicitaire (Android) et suivi (iPhone) : utilisés par les régies, voir Publicité.',
            'Ippo n’accède ni à vos contacts, ni à vos photos, ni à votre position précise, ni à l’appareil photo, ni au micro.',
          ],
        },
        {
          h: 'Partage, avis et assistance',
          p: [
            'Quand vous partagez Ippo, l’application transmet seulement un court texte et un lien à l’application que vous choisissez. Les avis sont gérés par Google Play ou l’App Store, selon leurs propres politiques de confidentialité.',
            'Si vous nous écrivez, nous recevons votre adresse e-mail, votre message et, si vous utilisez le bouton de l’application, la version d’Ippo. Nous utilisons ces informations uniquement pour vous répondre.',
          ],
        },
        {
          h: 'Qui traite vos données',
          p: ['Nous ne vendons pas vos données. Seuls ces acteurs peuvent voir quelque chose :'],
          ul: [
            'Google (Google Play) sur Android et Apple (App Store) sur iPhone : installation, mises à jour, avis et paiements, selon leurs propres politiques de confidentialité.',
            'Unity Technologies (LevelPlay) et ses régies partenaires, dont Google AdMob : publicité, dans la version gratuite uniquement. Google fournit aussi le formulaire de consentement.',
            'Oracle (Oracle Cloud Infrastructure) : hébergement de notre serveur publicitaire, en France.',
            'Wasabi : stockage des images de nos propres publicités.',
            'Notre fournisseur d’e-mail : les messages que vous nous envoyez.',
          ],
        },
        {
          h: 'Transferts hors de l’UE',
          p: [
            'Google, Apple, Unity et ses partenaires publicitaires peuvent traiter des données aux États-Unis et dans d’autres pays hors de l’UE, sur la base des clauses contractuelles types de la Commission européenne et, le cas échéant, du cadre de protection des données UE-États-Unis (Data Privacy Framework).',
          ],
        },
        {
          h: 'Pourquoi nous traitons vos données (bases légales)',
          ul: [
            'Publicités personnalisées : votre consentement, que vous pouvez retirer à tout moment.',
            'Publicités non personnalisées, nos propres publicités, mesure des publicités et lutte contre la fraude : notre intérêt légitime à financer une application gratuite.',
            'Ippo Premium et pourboires : exécution du contrat, et nos obligations comptables légales.',
            'Réponse à vos messages : mesures prises à votre demande, ou notre intérêt légitime à assurer l’assistance de l’application.',
          ],
        },
        {
          h: 'Durées de conservation',
          ul: [
            'Notes, progression et réglages : uniquement sur votre téléphone, jusqu’à ce que vous les supprimiez ou désinstalliez l’application. Nous n’en avons aucune copie.',
            'Notre serveur publicitaire : nombre d’affichages et de clics par publicité, sans identifiant. Les adresses IP n’apparaissent que dans des journaux techniques de courte durée, écrasés automatiquement.',
            'Régies publicitaires : selon leurs propres politiques de confidentialité.',
            'Commandes : 10 ans pour les pièces comptables, comme l’exige la loi française.',
            'E-mails d’assistance : jusqu’à 3 ans après notre dernier échange.',
          ],
        },
        {
          h: 'Supprimer vos données',
          id: 'delete-data',
          p: ['Ippo n’a pas de compte, il n’y a donc rien à clôturer.'],
          ul: [
            'Supprimer une note : dans Ippo, ouvrez vos notes et touchez le bouton de suppression à côté.',
            'Tout supprimer sur Android : désinstallez Ippo, ou allez dans Paramètres > Applications > Ippo > Stockage > Effacer les données.',
            'Tout supprimer sur iPhone : maintenez l’icône d’Ippo > Supprimer l’app > Supprimer l’app. Les copies dans vos sauvegardes iCloud disparaissent quand Apple remplace les anciennes sauvegardes, ou supprimez-les dans Réglages > [votre nom] > iCloud.',
            'E-mails d’assistance : demandez-le-nous à contact@galernestudio.com et nous les supprimerons.',
          ],
        },
        {
          h: 'Enfants',
          p: ['Ippo ne s’adresse pas aux enfants de moins de 13 ans.'],
        },
        rights.fr,
        changes.fr,
      ],
    },
  },
  karui: {
    updated: '2027-01-02',
    sections: {
      en: [
        controller.en,
        {
          h: 'In short',
          ul: [
            'Karui needs access to all your files to manage them, but your files, their names and your photos never leave your phone. Scanning and comparing happen entirely on the device.',
            'No account, no server of ours for your files, no analytics.',
            'The free version shows ads, which use the internet (see Advertising). Karui Pro, a one-time purchase, removes them.',
            'Nothing is deleted without your action and your confirmation, apart from files that have been in the trash for 30 days.',
          ],
        },
        {
          h: 'Access to your files',
          id: 'files',
          p: [
            'Karui is a file manager, so it asks for Android’s “All files access” permission. It uses it to show, search, open, move, copy, rename and delete your files, and to find what takes up space. You can withdraw it at any time in your Android settings; Karui can then no longer work.',
            'To do this, Karui reads on your phone:',
          ],
          ul: [
            'File and folder names, sizes, dates and locations.',
            'The content of files that may be identical, to compare them.',
            'Photos and some frames of videos, with the date they were taken, to find similar ones. Karui does not recognise faces, people or places.',
            'Media that messaging apps (such as WhatsApp) leave in shared folders. Karui never opens your messages, chat databases or chat backups. It also checks whether those apps are installed, to offer a shortcut to their Android settings.',
          ],
        },
        {
          h: 'What Karui stores on your phone',
          p: [
            'In its private storage, which other apps cannot read: digital fingerprints of files so the next scan is faster, your settings, whether you own Karui Pro and how long a video unlock lasts. Your settings may be included in your Google device backup, if you have turned it on.',
            'Files you delete are moved to a hidden trash folder in shared storage, with their original location and the date, so they can be restored. Like the rest of your shared storage, other apps you have allowed to access all files can read this folder.',
          ],
        },
        {
          h: 'Sharing and opening files',
          p: [
            'When you share or open a file, Karui hands it to the app you choose. What you then do in that app is covered by its own privacy policy.',
          ],
        },
        {
          h: 'Karui Pro',
          p: [
            'Karui Pro is bought through Google Play, which handles the payment under its own privacy policy. We never see your payment details. The app asks Google Play, on your phone, whether you own Pro. In our Google Play account, we see the order number, date, country, amount and status of each order, which we need for refunds and accounting.',
            'With Karui Pro, the advertising services are not started: no ads, no consent form and no use of your advertising ID.',
          ],
        },
        {
          h: 'Advertising',
          id: 'ads',
          p: [
            'The free version shows banner ads and, only if you choose to watch one, a video that unlocks features for a few days. Ads come from two sources: Unity LevelPlay, an ad mediation service operated by Unity Technologies that selects ads from several advertising networks (including Google AdMob, Unity Ads and ironSource Ads), and Galerne Studio’s own ad server, which promotes our apps and partner offers. Karui never gives them your files, file names or photos.',
            'When you first open the app in the European Economic Area, the United Kingdom or Switzerland, a consent form from Google lets you choose whether ads can be personalised. With your consent, LevelPlay and its partner networks may use your device’s advertising ID, your IP address, approximate location derived from it, device information and your interactions with ads to personalise ads and measure their performance. Without consent, ads are not personalised, and limited data is still used for frequency capping, fraud prevention and aggregated reporting.',
            'Our own ad server receives the app name and ad placement with each request, and sees your IP address as part of the network connection. It counts impressions and clicks per ad and does not build a profile of you. Ad images are downloaded from our storage provider.',
            'To recognise our own test devices, the app reads your advertising ID and compares it on the device with a built-in list. It is never sent to us.',
            'You can change your consent choice at any time in Karui’s settings (shown where the law requires it), and reset or delete your advertising ID in your Android settings. Unity’s privacy policy: unity.com/legal/game-player-and-app-user-privacy-policy. Google’s: policies.google.com/privacy.',
          ],
        },
        {
          h: 'Permissions',
          ul: [
            'All files access: to manage your files and find what takes up space.',
            'Internet and network state: only for ads and for buying or checking Karui Pro.',
            'Advertising ID: used by the ad networks, see Advertising.',
            'Google Play billing: to buy Karui Pro.',
            'Karui does not access your contacts, messages, precise location, camera or microphone.',
          ],
        },
        {
          h: 'Feedback and support',
          p: [
            'If you write to contact@galernestudio.com, we receive your email address, your message and, when you use the button in the app, the version of Karui and of Android. Karui never adds file names. We use this only to answer you.',
          ],
        },
        {
          h: 'Who processes your data',
          p: ['We do not sell your data. Only these parties can see anything:'],
          ul: [
            'Google (Google Play): installation, updates, reviews and payment, under Google’s privacy policy.',
            'Unity Technologies (LevelPlay) and its partner networks, including Google AdMob: advertising and consent management, in the free version only.',
            'Oracle (Oracle Cloud Infrastructure): hosting of our ad server, in France.',
            'Wasabi: storage of our own ad images.',
            'Our email provider: messages you send to contact@galernestudio.com.',
            'The app you choose to share or open a file with.',
          ],
        },
        {
          h: 'Transfers outside the EU',
          p: [
            'Google, Unity and its advertising partners may process data in the United States and other countries outside the EU, under the European Commission’s standard contractual clauses and, where applicable, the EU-U.S. Data Privacy Framework.',
          ],
        },
        {
          h: 'Why we process your data (legal bases)',
          ul: [
            'Personalised ads: your consent, which you can withdraw at any time.',
            'Non-personalised ads, our own ads, ad measurement and fraud prevention: our legitimate interest in funding a free app.',
            'Karui Pro: performance of the contract, and our legal accounting obligations.',
            'Answering your messages: steps you asked us to take, or our legitimate interest in supporting the app.',
          ],
        },
        {
          h: 'How long we keep it',
          ul: [
            'File fingerprints and settings: on your phone only, until you clear the app’s data or uninstall it. We have no copy.',
            'Files in the trash: 30 days, then deleted the next time Karui is opened, or sooner if you empty the trash.',
            'Our ad server: counts of impressions and clicks per ad, with no identifier. IP addresses appear only in short-lived technical logs, automatically overwritten.',
            'Ad networks: according to their own privacy policies.',
            'Karui Pro orders: 10 years for accounting records, as French law requires.',
            'Support emails: up to 3 years after our last exchange.',
          ],
        },
        {
          h: 'Delete your data',
          id: 'delete-data',
          p: ['Karui has no account, so there is nothing to close.'],
          ul: [
            'Before uninstalling, restore the files you want to keep, then empty the trash: this folder stays on the phone after Karui is uninstalled.',
            'Delete fingerprints and settings: uninstall Karui, or go to Android Settings > Apps > Karui > Storage > Clear data. We keep no copy. Your other files are not affected.',
            'Support emails: ask us at contact@galernestudio.com and we will delete them.',
          ],
        },
        {
          h: 'Children',
          p: ['Karui is not directed at children under 13.'],
        },
        rights.en,
        changes.en,
      ],
      fr: [
        controller.fr,
        {
          h: 'En bref',
          ul: [
            'Karui a besoin d’accéder à tous vos fichiers pour les gérer, mais vos fichiers, leurs noms et vos photos ne quittent jamais votre téléphone. L’analyse et la comparaison se font entièrement sur l’appareil.',
            'Pas de compte, pas de serveur chez nous pour vos fichiers, pas de statistiques d’usage.',
            'La version gratuite affiche des publicités, qui utilisent internet (voir Publicité). Karui Pro, un achat unique, les supprime.',
            'Rien n’est supprimé sans votre action et votre confirmation, à part les fichiers restés 30 jours dans la corbeille.',
          ],
        },
        {
          h: 'Accès à vos fichiers',
          id: 'files',
          p: [
            'Karui est un gestionnaire de fichiers : elle demande donc l’autorisation Android « Accès à tous les fichiers ». Elle s’en sert pour afficher, rechercher, ouvrir, déplacer, copier, renommer et supprimer vos fichiers, et pour trouver ce qui prend de la place. Vous pouvez la retirer à tout moment dans les paramètres Android ; Karui ne peut alors plus fonctionner.',
            'Pour cela, Karui lit sur votre téléphone :',
          ],
          ul: [
            'Les noms, tailles, dates et emplacements des fichiers et dossiers.',
            'Le contenu des fichiers susceptibles d’être identiques, pour les comparer.',
            'Les photos et quelques images des vidéos, avec leur date de prise de vue, pour trouver celles qui se ressemblent. Karui ne reconnaît ni les visages, ni les personnes, ni les lieux.',
            'Les médias que les messageries (comme WhatsApp) laissent dans des dossiers partagés. Karui n’ouvre jamais vos messages, ni les bases de données ou sauvegardes de vos conversations. Elle vérifie aussi si ces applications sont installées, pour proposer un raccourci vers leurs paramètres Android.',
          ],
        },
        {
          h: 'Ce que Karui enregistre sur votre téléphone',
          p: [
            'Dans son stockage privé, que les autres applications ne peuvent pas lire : des empreintes numériques de fichiers pour accélérer l’analyse suivante, vos réglages, le fait que vous possédez ou non Karui Pro et la durée d’un déblocage par vidéo. Vos réglages peuvent être inclus dans la sauvegarde Google de l’appareil, si vous l’avez activée.',
            'Les fichiers que vous supprimez sont déplacés dans un dossier corbeille masqué du stockage partagé, avec leur emplacement d’origine et la date, pour pouvoir être restaurés. Comme le reste du stockage partagé, ce dossier peut être lu par les autres applications que vous avez autorisées à accéder à tous les fichiers.',
          ],
        },
        {
          h: 'Partager et ouvrir des fichiers',
          p: [
            'Quand vous partagez ou ouvrez un fichier, Karui le transmet à l’application que vous choisissez. Ce que vous faites ensuite dans cette application relève de sa propre politique de confidentialité.',
          ],
        },
        {
          h: 'Karui Pro',
          p: [
            'Karui Pro s’achète via Google Play, qui traite le paiement selon sa propre politique de confidentialité. Nous ne voyons jamais vos coordonnées bancaires. L’application demande à Google Play, sur votre téléphone, si vous possédez Pro. Dans notre compte Google Play, nous voyons le numéro, la date, le pays, le montant et l’état de chaque commande, nécessaires aux remboursements et à la comptabilité.',
            'Avec Karui Pro, les services publicitaires ne sont pas démarrés : pas de publicité, pas de formulaire de consentement et aucune utilisation de votre identifiant publicitaire.',
          ],
        },
        {
          h: 'Publicité',
          id: 'ads',
          p: [
            'La version gratuite affiche des bannières publicitaires et, seulement si vous choisissez d’en regarder une, une vidéo qui débloque des fonctions pendant quelques jours. Les publicités proviennent de deux sources : Unity LevelPlay, un service de médiation publicitaire exploité par Unity Technologies qui sélectionne des annonces auprès de plusieurs régies (dont Google AdMob, Unity Ads et ironSource Ads), et le serveur publicitaire de Galerne Studio, qui fait la promotion de nos applications et d’offres partenaires. Karui ne leur transmet jamais vos fichiers, leurs noms ni vos photos.',
            'À la première ouverture de l’application dans l’Espace économique européen, au Royaume-Uni ou en Suisse, un formulaire de consentement de Google vous permet de choisir si les publicités peuvent être personnalisées. Avec votre consentement, LevelPlay et ses régies partenaires peuvent utiliser l’identifiant publicitaire de votre appareil, votre adresse IP, la localisation approximative qui en découle, des informations sur l’appareil et vos interactions avec les publicités pour les personnaliser et en mesurer les performances. Sans consentement, les publicités ne sont pas personnalisées, et des données limitées restent utilisées pour plafonner leur fréquence, lutter contre la fraude et produire des statistiques agrégées.',
            'Notre propre serveur publicitaire reçoit, à chaque requête, le nom de l’application et l’emplacement publicitaire, et voit votre adresse IP du fait de la connexion réseau. Il compte les affichages et les clics par publicité et ne constitue aucun profil vous concernant. Les images publicitaires sont téléchargées depuis notre prestataire de stockage.',
            'Pour reconnaître nos propres appareils de test, l’application lit votre identifiant publicitaire et le compare sur l’appareil à une liste intégrée. Il ne nous est jamais transmis.',
            'Vous pouvez modifier votre choix à tout moment dans les réglages de Karui (option affichée lorsque la loi l’exige), et réinitialiser ou supprimer votre identifiant publicitaire dans les paramètres Android. Politique de confidentialité de Unity : unity.com/legal/game-player-and-app-user-privacy-policy. Celle de Google : policies.google.com/privacy.',
          ],
        },
        {
          h: 'Autorisations',
          ul: [
            'Accès à tous les fichiers : pour gérer vos fichiers et trouver ce qui prend de la place.',
            'Internet et état du réseau : uniquement pour les publicités et pour acheter ou vérifier Karui Pro.',
            'Identifiant publicitaire : utilisé par les régies, voir Publicité.',
            'Facturation Google Play : pour acheter Karui Pro.',
            'Karui n’accède ni à vos contacts, ni à vos messages, ni à votre position précise, ni à l’appareil photo, ni au micro.',
          ],
        },
        {
          h: 'Retours et assistance',
          p: [
            'Si vous écrivez à contact@galernestudio.com, nous recevons votre adresse e-mail, votre message et, si vous utilisez le bouton de l’application, la version de Karui et celle d’Android. Karui n’ajoute jamais de noms de fichiers. Nous utilisons ces informations uniquement pour vous répondre.',
          ],
        },
        {
          h: 'Qui traite vos données',
          p: ['Nous ne vendons pas vos données. Seuls ces acteurs peuvent voir quelque chose :'],
          ul: [
            'Google (Google Play) : installation, mises à jour, avis et paiement, selon la politique de confidentialité de Google.',
            'Unity Technologies (LevelPlay) et ses régies partenaires, dont Google AdMob : publicité et gestion du consentement, dans la version gratuite uniquement.',
            'Oracle (Oracle Cloud Infrastructure) : hébergement de notre serveur publicitaire, en France.',
            'Wasabi : stockage des images de nos propres publicités.',
            'Notre fournisseur d’e-mail : les messages que vous envoyez à contact@galernestudio.com.',
            'L’application avec laquelle vous choisissez de partager ou d’ouvrir un fichier.',
          ],
        },
        {
          h: 'Transferts hors de l’UE',
          p: [
            'Google, Unity et ses partenaires publicitaires peuvent traiter des données aux États-Unis et dans d’autres pays hors de l’UE, sur la base des clauses contractuelles types de la Commission européenne et, le cas échéant, du cadre de protection des données UE-États-Unis (Data Privacy Framework).',
          ],
        },
        {
          h: 'Pourquoi nous traitons vos données (bases légales)',
          ul: [
            'Publicités personnalisées : votre consentement, que vous pouvez retirer à tout moment.',
            'Publicités non personnalisées, nos propres publicités, mesure des publicités et lutte contre la fraude : notre intérêt légitime à financer une application gratuite.',
            'Karui Pro : exécution du contrat, et nos obligations comptables légales.',
            'Réponse à vos messages : mesures prises à votre demande, ou notre intérêt légitime à assurer l’assistance de l’application.',
          ],
        },
        {
          h: 'Durées de conservation',
          ul: [
            'Empreintes de fichiers et réglages : uniquement sur votre téléphone, jusqu’à ce que vous effaciez les données de l’application ou la désinstalliez. Nous n’en avons aucune copie.',
            'Fichiers dans la corbeille : 30 jours, puis suppression à l’ouverture suivante de Karui, ou plus tôt si vous videz la corbeille.',
            'Notre serveur publicitaire : nombre d’affichages et de clics par publicité, sans identifiant. Les adresses IP n’apparaissent que dans des journaux techniques de courte durée, écrasés automatiquement.',
            'Régies publicitaires : selon leurs propres politiques de confidentialité.',
            'Commandes Karui Pro : 10 ans pour les pièces comptables, comme l’exige la loi française.',
            'E-mails d’assistance : jusqu’à 3 ans après notre dernier échange.',
          ],
        },
        {
          h: 'Supprimer vos données',
          id: 'delete-data',
          p: ['Karui n’a pas de compte, il n’y a donc rien à clôturer.'],
          ul: [
            'Avant de désinstaller, restaurez les fichiers que vous voulez garder, puis videz la corbeille : ce dossier reste sur le téléphone après la désinstallation de Karui.',
            'Supprimer les empreintes et les réglages : désinstallez Karui, ou allez dans Paramètres Android > Applications > Karui > Stockage > Effacer les données. Nous n’en gardons aucune copie. Vos autres fichiers ne sont pas touchés.',
            'E-mails d’assistance : demandez-le-nous à contact@galernestudio.com et nous les supprimerons.',
          ],
        },
        {
          h: 'Enfants',
          p: ['Karui ne s’adresse pas aux enfants de moins de 13 ans.'],
        },
        rights.fr,
        changes.fr,
      ],
    },
  },
};
