import type { Lang } from './apps';
import type { Section } from './privacy';
import { publisher } from './publisher';

/**
 * Terms of use for Ippo: one small daily action, with ads, optional video
 * unlocks, a one-time purchase and optional tips, on Android and iPhone.
 * Keep the unlock rules in sync with the app.
 */
const p = publisher;

export function ippoTerms(lang: Lang): Section[] {
  if (lang === 'fr') {
    return [
      {
        h: 'Éditeur',
        p: [
          `Ippo est éditée par ${p.name}, entrepreneur individuel (micro-entreprise) exerçant sous le nom commercial ${p.trade}, SIRET ${p.siret}, ${p.address}. Contact : ${p.email}.`,
          `${p.trade} agit en qualité de professionnel. Nous nous engageons à ne proposer que des produits et services conformes au droit de l’Union européenne et au droit français.`,
        ],
      },
      {
        h: 'Objet et acceptation',
        p: [
          'Les présentes conditions encadrent l’utilisation de l’application Ippo, distribuée sur Google Play (Android) et sur l’App Store (iPhone), et d’Ippo Premium. En installant ou en utilisant l’application, vous les acceptez. Si vous ne les acceptez pas, n’utilisez pas Ippo.',
          'Les conditions de la boutique d’où vous avez installé Ippo (Google Play, ou l’App Store et le contrat de licence standard d’Apple) s’appliquent aussi au téléchargement et au paiement. Le traitement de vos données est décrit dans la politique de confidentialité, sur galernestudio.com/fr/privacy/ippo.',
          'Ippo est destinée aux personnes âgées de 13 ans et plus. Si vous avez moins de 18 ans, utilisez l’application avec l’accord d’un parent ou d’un tuteur, en particulier avant tout achat.',
        ],
      },
      {
        h: 'Le service',
        p: [
          'Ippo propose chaque jour un petit geste d’environ deux minutes, inspiré d’un principe japonais, avec des rappels facultatifs, des notes, des points et une série de jours.',
          'Les origines des principes sont expliquées dans l’application. Les gestes ont été écrits pour Ippo : ce ne sont pas des pratiques traditionnelles.',
          'Ippo est une application de bien-être et d’habitudes. Elle ne remplace pas l’avis d’un professionnel de santé, d’un psychologue ou d’un conseiller financier. Adaptez ou passez un geste qui ne vous convient pas.',
        ],
      },
      {
        h: 'Offre gratuite',
        p: [
          'L’offre gratuite comprend le geste du jour, le bilan du soir, les rappels, les notes et un principe par objectif. Les autres principes et thèmes s’ouvrent avec votre niveau. Elle est financée par des publicités.',
          'Si vous le souhaitez, regarder une vidéo publicitaire permet :',
        ],
        ul: [
          'd’ouvrir un principe en avance, une fois par semaine ;',
          'd’obtenir un geste de plus dans la journée ;',
          'd’essayer un thème jusqu’au lendemain soir ;',
          'de reprendre une série qui vient de s’arrêter.',
          'Ces vidéos sont facultatives et ne démarrent jamais seules. Le geste du jour, les rappels et vos notes n’en demandent jamais.',
        ],
      },
      {
        h: 'Ippo Premium : prix et paiement',
        id: 'premium',
        p: [
          'Ippo Premium est un achat unique, sans abonnement ni renouvellement. Il supprime toutes les publicités et donne accès, sans vidéo, à tous les principes et à tous les thèmes, au geste de plus et à la reprise d’une série.',
          'Le prix applicable dans votre pays, taxes comprises, est affiché par la boutique avant la validation. Le paiement est traité par Google Play sur Android et par Apple sur iPhone : nous ne voyons jamais vos coordonnées bancaires.',
          'L’achat donne accès à Ippo Premium aussi longtemps que l’application est proposée et reste compatible avec votre téléphone, sur les appareils associés au compte Google ou au compte Apple utilisé. Un achat fait sur Android ne se transfère pas sur iPhone, ni l’inverse, car les deux boutiques sont séparées.',
          'Après une réinstallation ou sur un nouveau téléphone, utilisez le même compte, puis touchez « Restaurer mon achat » si besoin. Restaurer l’achat ne restaure pas votre progression ni vos notes.',
        ],
      },
      {
        h: 'Pourboires',
        p: [
          'Si l’application propose de laisser un pourboire, il est entièrement facultatif et ne débloque rien. Le montant, taxes comprises, est affiché par la boutique avant la validation.',
        ],
      },
      {
        h: 'Droit de rétractation',
        id: 'withdrawal',
        p: [
          'Vous disposez de 14 jours à compter de l’achat d’Ippo Premium pour vous rétracter, sans avoir à vous justifier. Vous êtes alors remboursé intégralement.',
          `Sur Android, demandez un remboursement dans Google Play (play.google.com > Historique des commandes) ou envoyez-nous une déclaration claire à ${p.email}, par exemple : « Je vous notifie par la présente ma rétractation du contrat portant sur Ippo Premium acheté le [date], numéro de commande [numéro]. » Nous vous remboursons sous 14 jours par le moyen de paiement utilisé.`,
          `Sur iPhone, c’est Apple qui encaisse le paiement et effectue les remboursements : demandez-le sur reportaproblem.apple.com. Vous pouvez aussi nous écrire à ${p.email} : nous vous aiderons dans la démarche.`,
          'Après un remboursement, Ippo Premium peut être désactivée et les publicités revenir.',
        ],
      },
      {
        h: 'Publicité',
        p: [
          'La version gratuite affiche des publicités de tiers et de Galerne Studio. Nous ne sommes pas responsables du contenu des sites ou offres de tiers vers lesquels une publicité peut vous diriger. Vous gérez votre consentement à la publicité personnalisée depuis les réglages de l’application, lorsque la loi l’exige.',
        ],
      },
      {
        h: 'Licence d’utilisation',
        p: [
          'Nous vous accordons une licence personnelle, non exclusive et non cessible pour utiliser Ippo sur vos appareils, à des fins privées et non commerciales.',
          'Vous vous engagez à ne pas copier, modifier, décompiler ou redistribuer l’application, sauf dans les cas permis par la loi, à ne pas contourner ses mesures techniques ou publicitaires (y compris la vérification d’Ippo Premium), et à ne pas l’utiliser à des fins illicites.',
        ],
      },
      {
        h: 'Vos notes et votre progression',
        p: [
          'Vos notes vous appartiennent. Elles restent, comme votre progression, sur votre téléphone : nous n’y avons pas accès et ne pouvons pas les récupérer pour vous. Une désinstallation ou un changement de téléphone peut les effacer. Conservez ailleurs ce qui compte pour vous.',
        ],
      },
      {
        h: 'Mises à jour et disponibilité',
        p: [
          'Nous pouvons faire évoluer l’application (corrections, nouveaux contenus, retrait de fonctions secondaires). Nous fournissons les mises à jour nécessaires pour qu’elle reste conforme pendant la durée à laquelle vous pouvez raisonnablement vous attendre. Nous ne garantissons pas un fonctionnement ininterrompu ni sur tous les appareils. Selon les réglages de votre téléphone, un rappel peut arriver en retard ou ne pas s’afficher.',
        ],
      },
      {
        h: 'Garanties légales et responsabilité',
        p: [
          'Vous bénéficiez de la garantie légale de conformité applicable aux contenus et services numériques (articles L224-25-12 et suivants du Code de la consommation). En cas de défaut, écrivez-nous : nous chercherons à le corriger dans un délai raisonnable, ou à défaut vous rembourserons.',
          'Sous réserve de ces garanties, notre responsabilité ne peut être engagée pour une perte de données que vous auriez pu éviter par une copie, ni pour les dommages indirects. Rien dans ces conditions ne limite notre responsabilité en cas de faute lourde ou intentionnelle, ou lorsque la loi l’interdit.',
        ],
      },
      {
        h: 'Propriété intellectuelle',
        p: [`L’application, son code, son nom, son logo, ses textes et ses dessins appartiennent à ${p.trade}, sauf mention contraire (logiciels libres et polices, dont les licences sont visibles dans l’application).`],
      },
      {
        h: 'Modification et fin',
        p: [
          'Nous pouvons modifier ces conditions. La nouvelle version est publiée sur cette page avec sa date. En cas de changement important, nous l’indiquerons dans l’application ou sur sa fiche Google Play ou App Store.',
          'Vous pouvez cesser d’utiliser Ippo à tout moment en la désinstallant.',
        ],
      },
      {
        h: 'Réclamations, médiation et droit applicable',
        p: [
          `Pour toute réclamation, écrivez à ${p.email}. Nous répondons dans les meilleurs délais.`,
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
        `Ippo is published by ${p.name}, sole trader (micro-entreprise) trading as ${p.trade}, SIRET ${p.siret}, ${p.address}. Contact: ${p.email}.`,
        `${p.trade} acts as a trader. We commit to only offer products and services that comply with European Union and French law.`,
      ],
    },
    {
      h: 'Scope and acceptance',
      p: [
        'These terms govern your use of the Ippo app, distributed on Google Play (Android) and on the App Store (iPhone), and of Ippo Premium. By installing or using the app, you accept them. If you do not accept them, do not use Ippo.',
        'The terms of the store you installed Ippo from (Google Play, or the App Store and Apple’s Standard License Agreement) also apply to the download and to payment. How your data is handled is described in the privacy policy, at galernestudio.com/privacy/ippo.',
        'Ippo is intended for people aged 13 and over. If you are under 18, use the app with the agreement of a parent or guardian, especially before making a purchase.',
      ],
    },
    {
      h: 'The service',
      p: [
        'Each day, Ippo suggests one small action of about two minutes, inspired by a Japanese principle, with optional reminders, notes, points and a daily streak.',
        'The app explains where the principles come from. The actions were written for Ippo: they are not traditional practices.',
        'Ippo is a wellbeing and habits app. It does not replace the advice of a health professional, psychologist or financial adviser. Adapt or skip any action that does not suit you.',
      ],
    },
    {
      h: 'Free plan',
      p: [
        'The free plan includes the daily action, the evening review, reminders, notes and one principle per goal. The other principles and themes open as your level rises. It is funded by ads.',
        'If you wish, watching a video ad lets you:',
      ],
      ul: [
        'open a principle ahead of time, once a week;',
        'get one more action that day;',
        'try a theme until the next evening;',
        'recover a streak that has just ended.',
        'These videos are optional and never start by themselves. The daily action, reminders and your notes never require one.',
      ],
    },
    {
      h: 'Ippo Premium: price and payment',
      id: 'premium',
      p: [
        'Ippo Premium is a one-time purchase, with no subscription and no renewal. It removes all ads and gives access, without videos, to every principle and theme, the extra action and streak recovery.',
        'The price for your country, taxes included, is shown by the store before you confirm. Payment is handled by Google Play on Android and by Apple on iPhone: we never see your payment details.',
        'The purchase gives access to Ippo Premium for as long as the app is offered and remains compatible with your phone, on the devices linked to the Google account or Apple Account used. A purchase made on Android does not carry over to iPhone or the other way round, because the two stores are separate.',
        'After reinstalling or on a new phone, use the same account, then tap “Restore my purchase” if needed. Restoring the purchase does not restore your progress or notes.',
      ],
    },
    {
      h: 'Tips',
      p: [
        'If the app offers the option to leave a tip, it is entirely optional and unlocks nothing. The amount, taxes included, is shown by the store before you confirm.',
      ],
    },
    {
      h: 'Right of withdrawal',
      id: 'withdrawal',
      p: [
        'You have 14 days from buying Ippo Premium to withdraw, without giving a reason. You are then refunded in full.',
        `On Android, request a refund in Google Play (play.google.com > Order history) or send us a clear statement at ${p.email}, for example: “I hereby give notice that I withdraw from my contract for Ippo Premium bought on [date], order number [number].” We refund you within 14 days using the payment method you used.`,
        `On iPhone, Apple takes the payment and handles refunds: request it at reportaproblem.apple.com. You can also write to us at ${p.email} and we will help you through it.`,
        'After a refund, Ippo Premium may be switched off and ads may return.',
      ],
    },
    {
      h: 'Advertising',
      p: [
        'The free version shows ads from third parties and from Galerne Studio. We are not responsible for the content of third-party sites or offers an ad may lead you to. Where the law requires it, you manage your consent to personalised ads from the app’s settings.',
      ],
    },
    {
      h: 'Licence',
      p: [
        'We grant you a personal, non-exclusive, non-transferable licence to use Ippo on your devices for private, non-commercial purposes.',
        'You agree not to copy, modify, decompile or redistribute the app except where the law allows it, not to bypass its technical or advertising measures (including the Ippo Premium check), and not to use it for unlawful purposes.',
      ],
    },
    {
      h: 'Your notes and progress',
      p: [
        'Your notes belong to you. Like your progress, they stay on your phone: we have no access to them and cannot recover them for you. Uninstalling the app or changing phones may erase them. Keep a copy elsewhere of anything that matters to you.',
      ],
    },
    {
      h: 'Updates and availability',
      p: [
        'We may change the app (fixes, new content, removal of secondary features). We provide the updates needed to keep it in conformity for as long as you can reasonably expect. We do not guarantee uninterrupted operation or compatibility with every device. Depending on your phone’s settings, a reminder may arrive late or not appear.',
      ],
    },
    {
      h: 'Statutory guarantees and liability',
      p: [
        'You benefit from the statutory guarantee of conformity for digital content and services (articles L224-25-12 and following of the French Consumer Code). If something is defective, write to us: we will aim to fix it within a reasonable time, or otherwise refund you.',
        'Subject to these guarantees, we are not liable for loss of data you could have avoided by keeping a copy, or for indirect damage. Nothing in these terms limits our liability for gross negligence or wilful misconduct, or where the law does not allow it.',
      ],
    },
    {
      h: 'Intellectual property',
      p: [`The app, its code, name, logo, texts and drawings belong to ${p.trade} unless stated otherwise (open-source software and fonts, whose licences are listed in the app).`],
    },
    {
      h: 'Changes and ending',
      p: [
        'We may change these terms. The new version is published on this page with its date. For significant changes, we will say so in the app or on its Google Play or App Store listing.',
        'You can stop using Ippo at any time by uninstalling it.',
      ],
    },
    {
      h: 'Complaints, mediation and governing law',
      p: [
        `For any complaint, write to ${p.email}. We reply as quickly as we can.`,
        `If we cannot resolve it, you can refer the matter free of charge to our consumer mediator: ${p.mediator.name}, ${p.mediator.url}.`,
        'These terms are governed by French law. If you are a consumer in another EU country, you keep the protection of the mandatory rules of your country of residence and may bring a claim before its courts.',
      ],
    },
  ];
}
