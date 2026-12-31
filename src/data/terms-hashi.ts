import type { Lang } from './apps';
import type { Section } from './privacy';
import { publisher as p } from './publisher';

/**
 * Terms of use for Hashi: an account, a free weekly allowance and two paid monthly
 * subscriptions (Hashi Standard and Hashi Pro, sold through Google Play and the App Store). Keep the numbers in
 * sync with the server and the gateway (FREE_WEEKLY_SECONDS, STANDARD_MONTHLY_SECONDS,
 * PRO_MONTHLY_SECONDS, TEXT_CHARS_PER_MINUTE, PHOTO_SECONDS).
 */
export const hashiLimits = {
  freeMinutes: '5',
  standardMinutes: '500',
  proMinutes: '1,200',
  proMinutesFr: '1 200',
  standardPrice: '€6.99',
  standardPriceFr: '6,99 €',
  proPrice: '€14.99',
  proPriceFr: '14,99 €',
  charsPerMinute: '1,000',
  charsPerMinuteFr: '1 000',
};

const l = hashiLimits;

export function hashiTerms(lang: Lang): Section[] {
  if (lang === 'fr') {
    return [
      {
        h: 'Éditeur',
        p: [
          `Hashi est éditée par ${p.name}, entrepreneur individuel (micro-entreprise) exerçant sous le nom commercial ${p.trade}, SIRET ${p.siret}, ${p.address}. Contact : ${p.email}.`,
          `${p.trade} agit en qualité de professionnel. Nous nous engageons à ne proposer que des produits et services conformes au droit de l’Union européenne et au droit français.`,
        ],
      },
      {
        h: 'Objet et acceptation',
        p: [
          'Les présentes conditions encadrent l’utilisation de l’application Hashi et de son service de traduction en ligne, ainsi que les abonnements Hashi Standard et Hashi Pro. En créant un compte, vous les acceptez. Si vous ne les acceptez pas, n’utilisez pas Hashi.',
          'Les conditions de la boutique d’où vous avez installé Hashi (Google Play, ou l’App Store et le contrat de licence standard d’Apple) s’appliquent aussi au téléchargement et au paiement. Pour la licence d’utilisation, les présentes conditions complètent celles d’Apple sans les écarter. Le traitement de vos données est décrit dans la politique de confidentialité de Hashi, sur galernestudio.com/fr/privacy/hashi.',
        ],
      },
      {
        h: 'Le service',
        p: [
          'Hashi traduit des conversations à voix haute, du texte écrit et le texte présent sur des photos. Le service fonctionne en ligne : ce que vous dites, écrivez ou photographiez est envoyé à nos serveurs et traité par des services d’intelligence artificielle (reconnaissance vocale et traduction). Il nécessite une connexion internet, l’accès au micro et, pour les photos, à l’appareil photo. La traduction est lue par la voix de synthèse de votre téléphone, quand une voix est installée pour la langue concernée.',
          'La reconnaissance vocale et la traduction automatiques peuvent comporter des erreurs ou des contresens. Hashi aide à se comprendre, mais ne remplace pas un interprète ou un traducteur professionnel. Ne vous fiez pas à Hashi seul lorsqu’une erreur pourrait avoir des conséquences graves : urgences, santé, allergies et composition des aliments, documents juridiques ou administratifs, sécurité.',
        ],
      },
      {
        h: 'Votre compte',
        p: [
          'Un compte Hashi est créé avec votre compte Google ou, sur iPhone, avec votre compte Apple. Se connecter avec Google et avec Apple crée deux comptes distincts, chacun avec son offre : utilisez toujours le même pour retrouver votre abonnement. Votre compte est personnel : vous ne pouvez ni le partager ni le revendre. Vous êtes responsable de l’accès à vos appareils connectés.',
          'Vous pouvez supprimer votre compte à tout moment depuis l’application (Réglages > Supprimer mon compte). La suppression du compte ne résilie pas un abonnement en cours : résiliez-le d’abord dans Google Play ou dans les réglages de votre compte Apple.',
        ],
      },
      {
        h: 'Les minutes',
        id: 'minutes',
        p: ['Chaque offre comprend des minutes, utilisées par tout ce que vous traduisez :'],
        ul: [
          'la voix : la durée de chaque phrase dite, avec un minimum de 3 secondes par phrase ;',
          `le texte écrit : ${l.charsPerMinuteFr} caractères = 1 minute ;`,
          'les photos (offres payantes) : 1 photo = 1 minute.',
        ],
      },
      {
        h: 'Offre gratuite',
        p: [
          `L’offre gratuite comprend ${l.freeMinutes} minutes par semaine, pour la voix et le texte (sans photos). Le compteur repart à zéro chaque lundi à 00 h 00 UTC. Les minutes gratuites sont comptées par téléphone : plusieurs comptes connectés sur le même téléphone les partagent.`,
          'Pour que le service reste gratuit et disponible, l’offre gratuite peut être mise en pause jusqu’au lendemain lorsque la demande est trop forte ; les offres payantes ne sont pas concernées. Nous pouvons faire évoluer l’offre gratuite. Toute réduction sera annoncée dans l’application au moins 30 jours à l’avance.',
        ],
      },
      {
        h: 'Hashi Standard et Hashi Pro',
        p: [
          `Hashi Standard (${l.standardMinutes} minutes par mois, ${l.standardPriceFr} par mois TTC en France) et Hashi Pro (${l.proMinutesFr} minutes par mois, ${l.proPriceFr} par mois TTC en France) sont des abonnements mensuels, qui comprennent la traduction de photos. Le prix applicable dans votre pays, taxes comprises, est affiché par la boutique avant la validation.`,
          'Les minutes se renouvellent chaque mois à la date anniversaire de l’abonnement. Les minutes non utilisées ne sont pas reportées sur le mois suivant. Quand elles sont épuisées, la traduction est en pause jusqu’au renouvellement, ou jusqu’à ce que vous passiez à une offre supérieure.',
          'Le paiement est traité par Google Play sur Android, et par Apple sur iPhone, avec le moyen de paiement de votre compte Apple. L’abonnement se renouvelle automatiquement chaque mois, au même prix, jusqu’à ce que vous le résiliiez ; sur iPhone, résiliez au moins 24 heures avant la fin de la période pour éviter le renouvellement. Vous pouvez le résilier à tout moment, en quelques clics, dans Google Play (Paiements et abonnements > Abonnements), sur iPhone dans Réglages > [votre nom] > Abonnements, ou depuis le bouton Gérer de l’application. La résiliation prend effet à la fin de la période déjà payée : l’offre reste active jusque-là, et aucun mois entamé n’est remboursé, sauf dans les cas prévus par la loi ou par la boutique.',
          'Un abonnement se modifie et se résilie dans la boutique où il a été souscrit. Votre offre reste utilisable sur vos autres téléphones, Android ou iPhone, avec le même compte Hashi.',
          'Si le paiement échoue, la boutique peut vous laisser quelques jours pour mettre à jour votre moyen de paiement, pendant lesquels votre offre peut rester active.',
          'En cas de hausse de prix, vous serez prévenu à l’avance par la boutique, qui vous demandera votre accord ou vous permettra de résilier sans frais avant son application. Des offres de lancement ou d’essai peuvent être proposées ; leurs conditions sont affichées avant l’achat.',
        ],
      },
      {
        h: 'Droit de rétractation',
        id: 'withdrawal',
        p: [
          'Vous disposez de 14 jours à compter de la souscription pour vous rétracter, sans avoir à vous justifier. En souscrivant, vous demandez que l’abonnement commence immédiatement. Si vous vous rétractez, vous êtes remboursé, déduction faite d’un montant proportionnel à la période déjà écoulée (article L221-25 du Code de la consommation).',
          `Pour vous rétracter, demandez un remboursement dans Google Play (play.google.com > Historique des commandes) ou, sur iPhone, à Apple (reportaproblem.apple.com), ou envoyez-nous une déclaration claire à ${p.email}, par exemple : « Je vous notifie par la présente ma rétractation du contrat portant sur l’abonnement Hashi souscrit le [date], compte [adresse e-mail], numéro de commande [Google Play ou Apple]. » Pour un achat Google Play, nous vous remboursons sous 14 jours par le moyen de paiement utilisé.`,
          `Sur iPhone, c’est Apple qui encaisse le paiement et effectue les remboursements. Si vous nous écrivez à ${p.email}, nous vous aiderons dans la démarche.`,
        ],
      },
      {
        h: 'Utilisation acceptable',
        p: ['Vous vous engagez à ne pas :'],
        ul: [
          'accéder au service autrement que par l’application Hashi (scripts, robots, appels directs à nos serveurs) ;',
          'partager, revendre ou louer votre compte ou votre abonnement ;',
          'contourner les limites, les mesures de sécurité ou les mesures techniques de l’application, ni la copier, la modifier ou la décompiler ;',
          'enregistrer ou traduire une personne à son insu, ou utiliser Hashi pour produire des contenus illicites, ou pour harceler, menacer ou tromper autrui.',
        ],
      },
      {
        h: 'Vos contenus',
        p: [
          'Ce que vous dites, écrivez ou photographiez vous appartient. Nous ne le conservons pas, et nous ne l’utilisons que le temps de le traduire pour vous. Vous restez responsable de ce que vous traduisez et de l’usage que vous faites des traductions. Lorsque vous traduisez une conversation, prévenez votre interlocuteur que Hashi l’écoute.',
        ],
      },
      {
        h: 'Disponibilité et évolutions',
        p: [
          'Hashi dépend d’internet, de Google Play, de l’App Store et de nos prestataires d’IA. Nous faisons notre possible pour que le service soit disponible, sans pouvoir garantir un fonctionnement ininterrompu, la prise en charge de chaque langue avec la même qualité, ni la présence d’une voix de synthèse pour chaque langue sur votre téléphone. Une interruption prolongée d’une offre payante par notre faute donne droit, sur demande, à un geste proportionné.',
          'Nous pouvons faire évoluer Hashi (corrections, nouvelles fonctions, changement de prestataire) et fournissons les mises à jour nécessaires pour qu’il reste conforme pendant la durée de votre abonnement.',
        ],
      },
      {
        h: 'Garanties légales et responsabilité',
        p: [
          'Vous bénéficiez de la garantie légale de conformité applicable aux contenus et services numériques (articles L224-25-12 et suivants du Code de la consommation). En cas de défaut, écrivez-nous : nous chercherons à le corriger dans un délai raisonnable, ou à défaut vous rembourserons.',
          'Sous réserve de ces garanties, notre responsabilité ne peut être engagée pour une décision prise sur la seule base d’une traduction automatique ni pour les dommages indirects. Rien dans ces conditions ne limite notre responsabilité en cas de faute lourde ou intentionnelle, ou lorsque la loi l’interdit.',
        ],
      },
      {
        h: 'Suspension et fin',
        p: [
          'Vous pouvez cesser d’utiliser Hashi à tout moment et supprimer votre compte depuis l’application.',
          'En cas de manquement grave à ces conditions (accès automatisé, revente, fraude, contournement des limites), nous pouvons suspendre ou fermer le compte, après vous avoir prévenu par e-mail et laissé l’occasion de répondre, sauf urgence pour la sécurité du service. La partie non utilisée d’un abonnement vous est remboursée si la fermeture ne découle pas d’un tel manquement.',
        ],
      },
      {
        h: 'Propriété intellectuelle',
        p: [`L’application, son code, son nom, son logo et ses contenus appartiennent à ${p.trade}, sauf mention contraire (licences de logiciels libres, visibles dans les Réglages de l’application).`],
      },
      {
        h: 'Modification des conditions',
        p: [
          'Nous pouvons modifier ces conditions. La nouvelle version est publiée sur cette page avec sa date. Pour un changement important touchant les offres payantes, nous vous prévenons dans l’application au moins 30 jours à l’avance ; vous pouvez alors résilier sans frais.',
        ],
      },
      {
        h: 'Réclamations, médiation et droit applicable',
        p: [
          `Pour toute réclamation, écrivez à ${p.email}. Nous répondons sous 7 jours ouvrés.`,
          `Si aucune solution n’est trouvée, vous pouvez recourir gratuitement au médiateur de la consommation : ${p.mediator.name}, ${p.mediator.url}.`,
          'Ces conditions sont soumises au droit français. Si vous êtes consommateur dans un autre pays de l’Union européenne, vous conservez la protection des règles impératives de votre pays de résidence et pouvez saisir ses tribunaux.',
        ],
      },
    ];
  }

  return [
    {
      h: 'Publisher',
      p: [
        `Hashi is published by ${p.name}, sole trader (micro-entreprise) trading as ${p.trade}, SIRET ${p.siret}, ${p.address}. Contact: ${p.email}.`,
        `${p.trade} acts as a trader. We commit to only offer products and services that comply with European Union and French law.`,
      ],
    },
    {
      h: 'Scope and acceptance',
      p: [
        'These terms govern your use of the Hashi app and its online translation service, and the Hashi Standard and Hashi Pro subscriptions. By creating an account, you accept them. If you do not accept them, do not use Hashi.',
        'The terms of the store you installed Hashi from (Google Play, or the App Store and Apple’s Standard License Agreement) also apply to the download and to payment. For the licence to use the app, these terms supplement Apple’s and do not set them aside. How your data is handled is described in Hashi’s privacy policy, at galernestudio.com/privacy/hashi.',
      ],
    },
    {
      h: 'The service',
      p: [
        'Hashi translates spoken conversations, typed text and the text on photos. The service works online: what you say, type or photograph is sent to our servers and processed by artificial intelligence services (speech recognition and translation). It needs an internet connection, access to the microphone and, for photos, to the camera. Translations are read aloud by your phone’s text-to-speech voice, when a voice is installed for that language.',
        'Automatic speech recognition and translation can make mistakes or get the meaning wrong. Hashi helps people understand each other, but does not replace a professional interpreter or translator. Do not rely on Hashi alone where a mistake could have serious consequences: emergencies, health, allergies and food ingredients, legal or official documents, safety.',
      ],
    },
    {
      h: 'Your account',
      p: [
        'A Hashi account is created with your Google account or, on iPhone, with your Apple Account. Signing in with Google and with Apple creates two separate accounts, each with its own plan: always use the same one to find your subscription. Your account is personal: you may not share or resell it. You are responsible for access to the devices you are signed in on.',
        'You can delete your account at any time from the app (Settings > Delete my account). Deleting your account does not cancel a running subscription: cancel it first in Google Play or in your Apple Account settings.',
      ],
    },
    {
      h: 'Minutes',
      id: 'minutes',
      p: ['Every plan includes minutes, used by everything you translate:'],
      ul: [
        'voice: the length of each spoken sentence, with a minimum of 3 seconds per sentence;',
        `typed text: ${l.charsPerMinute} characters = 1 minute;`,
        'photos (paid plans): 1 photo = 1 minute.',
      ],
    },
    {
      h: 'Free plan',
      p: [
        `The free plan includes ${l.freeMinutes} minutes per week, for voice and text (no photos). The counter resets every Monday at 00:00 UTC. Free minutes are counted per phone: accounts signed in on the same phone share them.`,
        'To keep the service free and available, the free plan may be paused until the next day when demand is too high; paid plans are not affected. We may change the free plan. Any reduction will be announced in the app at least 30 days in advance.',
      ],
    },
    {
      h: 'Hashi Standard and Hashi Pro',
      p: [
        `Hashi Standard (${l.standardMinutes} minutes per month, ${l.standardPrice} per month including VAT in France) and Hashi Pro (${l.proMinutes} minutes per month, ${l.proPrice} per month including VAT in France) are monthly subscriptions that include photo translation. The price for your country, taxes included, is shown by the store before you confirm.`,
        'Minutes renew every month on the day you subscribed. Unused minutes do not carry over to the next month. When they run out, translation pauses until the renewal, or until you upgrade.',
        'Payment is handled by Google Play on Android, and by Apple on iPhone, charged to your Apple Account. The subscription renews automatically every month at the same price until you cancel; on iPhone, cancel at least 24 hours before the end of the period to avoid the renewal. You can cancel at any time, in a few taps, in Google Play (Payments & subscriptions > Subscriptions), on iPhone in Settings > [your name] > Subscriptions, or from the Manage button in the app. Cancellation takes effect at the end of the period already paid: your plan stays active until then, and a started month is not refunded, except where the law or the store provide otherwise.',
        'A subscription is changed and cancelled in the store where you bought it. Your plan also works on your other phones, Android or iPhone, with the same Hashi account.',
        'If a payment fails, the store may give you a few days to update your payment method, during which your plan may stay active.',
        'If the price goes up, the store will tell you in advance and ask for your agreement, or let you cancel at no cost before it applies. Launch or trial offers may be available; their conditions are shown before purchase.',
      ],
    },
    {
      h: 'Right of withdrawal',
      id: 'withdrawal',
      p: [
        'You have 14 days from subscribing to withdraw, without giving a reason. By subscribing, you ask for the subscription to start immediately. If you withdraw, you are refunded, minus an amount proportionate to the period already elapsed (article L221-25 of the French Consumer Code).',
        `To withdraw, request a refund in Google Play (play.google.com > Order history) or, on iPhone, from Apple (reportaproblem.apple.com), or send us a clear statement at ${p.email}, for example: “I hereby give notice that I withdraw from my contract for the Hashi subscription taken out on [date], account [email address], order number [Google Play or Apple].” For a Google Play purchase, we refund you within 14 days using the payment method you used.`,
        `On iPhone, Apple takes the payment and handles refunds. If you write to us at ${p.email}, we will help you through it.`,
      ],
    },
    {
      h: 'Acceptable use',
      p: ['You agree not to:'],
      ul: [
        'access the service other than through the Hashi app (scripts, bots, direct calls to our servers);',
        'share, resell or rent your account or subscription;',
        'bypass the limits, security measures or technical measures of the app, or copy, modify or decompile it;',
        'record or translate someone without their knowledge, or use Hashi to produce unlawful content, or to harass, threaten or deceive others.',
      ],
    },
    {
      h: 'Your content',
      p: [
        'What you say, type or photograph belongs to you. We do not keep it, and we only use it for the time needed to translate it for you. You remain responsible for what you translate and for how you use the translations. When you translate a conversation, let the other person know that Hashi is listening.',
      ],
    },
    {
      h: 'Availability and changes',
      p: [
        'Hashi depends on the internet, Google Play, the App Store and our AI providers. We do our best to keep the service available, but cannot guarantee uninterrupted operation, the same quality in every language, or that your phone has a text-to-speech voice for every language. A prolonged outage of a paid plan caused by us entitles you, on request, to a proportionate gesture.',
        'We may change Hashi (fixes, new features, change of provider) and provide the updates needed to keep it in conformity for the duration of your subscription.',
      ],
    },
    {
      h: 'Statutory guarantees and liability',
      p: [
        'You benefit from the statutory guarantee of conformity for digital content and services (articles L224-25-12 and following of the French Consumer Code). If something is defective, write to us: we will aim to fix it within a reasonable time, or otherwise refund you.',
        'Subject to these guarantees, we are not liable for a decision made solely on the basis of an automatic translation or for indirect damage. Nothing in these terms limits our liability for gross negligence or wilful misconduct, or where the law does not allow it.',
      ],
    },
    {
      h: 'Suspension and ending',
      p: [
        'You can stop using Hashi at any time and delete your account from the app.',
        'In case of a serious breach of these terms (automated access, resale, fraud, bypassing the limits), we may suspend or close the account, after warning you by email and giving you a chance to respond, except in an emergency for the security of the service. The unused part of a subscription is refunded if the closure does not result from such a breach.',
      ],
    },
    {
      h: 'Intellectual property',
      p: [`The app, its code, name, logo and content belong to ${p.trade} unless stated otherwise (open-source licences, listed in the app’s Settings).`],
    },
    {
      h: 'Changes to these terms',
      p: [
        'We may change these terms. The new version is published on this page with its date. For a significant change affecting the paid plans, we will tell you in the app at least 30 days in advance; you can then cancel at no cost.',
      ],
    },
    {
      h: 'Complaints, mediation and governing law',
      p: [
        `For any complaint, write to ${p.email}. We reply within 7 working days.`,
        `If we cannot resolve it, you can refer the matter free of charge to our consumer mediator: ${p.mediator.name}, ${p.mediator.url}.`,
        'These terms are governed by French law. If you are a consumer in another EU country, you keep the protection of the mandatory rules of your country of residence and may bring a claim before its courts.',
      ],
    },
  ];
}
