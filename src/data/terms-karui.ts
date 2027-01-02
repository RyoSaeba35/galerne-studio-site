import type { Lang } from './apps';
import type { Section } from './privacy';
import { publisher } from './publisher';

/**
 * Terms of use for Karui: a file manager that deletes files at the user's
 * request, with ads, an optional video unlock and a one-time purchase.
 * Keep these numbers in sync with the app (SPEC-PRO-ADS.md) and Play Console.
 */
const l = {
  price: '€4.99',
  priceFr: '4,99 €',
  trashDays: 30,
  unlockDays: 3,
  freeGroups: 3,
};

const p = publisher;

export function karuiTerms(lang: Lang): Section[] {
  if (lang === 'fr') {
    return [
      {
        h: 'Éditeur',
        p: [
          `Karui est éditée par ${p.name}, entrepreneur individuel (micro-entreprise) exerçant sous le nom commercial ${p.trade}, SIRET ${p.siret}, ${p.address}. Contact : ${p.email}.`,
          `${p.trade} agit en qualité de professionnel. Nous nous engageons à ne proposer que des produits et services conformes au droit de l’Union européenne et au droit français.`,
        ],
      },
      {
        h: 'Objet et acceptation',
        p: [
          'Les présentes conditions encadrent l’utilisation de l’application Karui, distribuée sur Google Play, et de Karui Pro. En installant ou en utilisant l’application, vous les acceptez. Si vous ne les acceptez pas, n’utilisez pas Karui.',
          'Les conditions de Google Play s’appliquent également au téléchargement et au paiement. Le traitement de vos données est décrit dans la politique de confidentialité, sur galernestudio.com/fr/privacy/karui.',
          'Karui est destinée aux personnes âgées de 13 ans et plus. Si vous avez moins de 18 ans, utilisez l’application avec l’accord d’un parent ou d’un tuteur, en particulier avant tout achat.',
        ],
      },
      {
        h: 'Le service',
        p: [
          'Karui est un gestionnaire de fichiers pour Android. Elle aide aussi à libérer de l’espace : gros fichiers, médias laissés par les messageries, fichiers identiques, photos et vidéos similaires. L’analyse se fait entièrement sur votre téléphone.',
          'Android interdit à toute application d’accéder au stockage privé des autres. Karui ne peut donc ni voir ni nettoyer ces données, et l’espace récupérable dépend de votre téléphone.',
          'Karui n’est ni affiliée à WhatsApp, WeChat, Telegram, Messenger, Instagram, LINE ou Signal, ni approuvée par eux. Ces noms appartiennent à leurs propriétaires et servent uniquement à indiquer d’où viennent les fichiers.',
        ],
      },
      {
        h: 'Suppression de fichiers',
        id: 'deleting',
        p: [
          'Karui ne déplace un fichier vers la corbeille qu’après votre confirmation. Vérifiez votre sélection avant de confirmer.',
        ],
        ul: [
          `Un fichier mis à la corbeille y reste ${l.trashDays} jours et peut être restauré. Passé ce délai, il est supprimé définitivement à l’ouverture suivante de Karui.`,
          'Vider la corbeille supprime les fichiers définitivement. Ni vous ni nous ne pouvons les récupérer.',
          'Les fichiers « similaires » ne sont pas identiques. La détection est automatique et peut se tromper : comparez les aperçus avant de supprimer.',
          'Supprimer un média de messagerie peut empêcher son ouverture dans la conversation.',
          'La corbeille est un dossier masqué du stockage partagé. Elle reste sur le téléphone si vous désinstallez Karui : restaurez ou videz-la avant.',
        ],
      },
      {
        h: 'Offre gratuite',
        p: [
          `L’offre gratuite comprend le gestionnaire de fichiers, les gros fichiers, les messageries, la corbeille, la sélection manuelle des fichiers identiques et les ${l.freeGroups} premiers groupes de fichiers similaires. Elle est financée par des bannières publicitaires.`,
          `Si vous le souhaitez, regarder une vidéo publicitaire débloque pendant ${l.unlockDays} jours tous les groupes similaires et la sélection de toutes les copies en trop. Cette vidéo est facultative et ne démarre jamais seule. Restaurer, supprimer ou vider la corbeille ne demande jamais de vidéo ni de paiement.`,
          'Nous pouvons faire évoluer l’offre gratuite. Une réduction ne s’applique qu’aux nouvelles versions de l’application et sera indiquée dans ses notes de version.',
        ],
      },
      {
        h: 'Karui Pro : prix et paiement',
        id: 'pro',
        p: [
          `Karui Pro est un achat unique, sans abonnement ni renouvellement, au prix de ${l.priceFr} TTC en France. Il supprime toutes les publicités et débloque sans limite de durée tous les groupes similaires et la sélection de toutes les copies en trop.`,
          'Le prix applicable dans votre pays, taxes comprises, est affiché par Google Play avant la validation. Google Play traite le paiement : nous ne voyons jamais vos coordonnées bancaires.',
          'L’achat donne accès à Karui Pro aussi longtemps que l’application est proposée et reste compatible avec votre téléphone, sur les appareils associés au compte Google utilisé. Après une réinstallation ou sur un nouveau téléphone, utilisez le même compte, puis touchez « Restaurer l’achat » si besoin.',
        ],
      },
      {
        h: 'Droit de rétractation',
        id: 'withdrawal',
        p: [
          'Vous disposez de 14 jours à compter de l’achat de Karui Pro pour vous rétracter, sans avoir à vous justifier. Vous êtes alors remboursé intégralement.',
          `Demandez un remboursement dans Google Play (play.google.com > Historique des commandes) ou envoyez-nous une déclaration claire à ${p.email}, par exemple : « Je vous notifie par la présente ma rétractation du contrat portant sur Karui Pro acheté le [date], numéro de commande Google Play [GPA.…]. » Nous vous remboursons sous 14 jours par le moyen de paiement utilisé.`,
          'Après un remboursement, Karui Pro est désactivée et les publicités reviennent.',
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
          'Nous vous accordons une licence personnelle, non exclusive et non cessible pour utiliser Karui sur vos appareils.',
          'Vous vous engagez à ne pas copier, modifier, décompiler ou redistribuer l’application, sauf dans les cas permis par la loi, à ne pas contourner ses mesures techniques ou publicitaires (y compris la vérification de Karui Pro), et à ne pas l’utiliser à des fins illicites, par exemple pour accéder aux fichiers d’une autre personne sans son accord.',
        ],
      },
      {
        h: 'Vos fichiers',
        p: [
          'Vos fichiers vous appartiennent et restent sur votre téléphone : nous n’y avons pas accès et ne pouvons pas les récupérer pour vous. La corbeille n’est pas une sauvegarde. Conservez une copie de vos fichiers importants ailleurs, surtout avant un grand nettoyage.',
        ],
      },
      {
        h: 'Mises à jour et disponibilité',
        p: [
          'Nous pouvons faire évoluer l’application (corrections, nouvelles fonctions, retrait de fonctions secondaires), notamment si Google ou Android change les règles d’accès aux fichiers. Nous fournissons les mises à jour nécessaires pour qu’elle reste conforme pendant la durée à laquelle vous pouvez raisonnablement vous attendre. Nous ne garantissons pas un fonctionnement ininterrompu ni sur tous les appareils.',
        ],
      },
      {
        h: 'Garanties légales et responsabilité',
        p: [
          'Vous bénéficiez de la garantie légale de conformité applicable aux contenus et services numériques (articles L224-25-12 et suivants du Code de la consommation). En cas de défaut, écrivez-nous : nous chercherons à le corriger dans un délai raisonnable, ou à défaut vous rembourserons.',
          'Sous réserve de ces garanties, notre responsabilité ne peut être engagée pour la suppression de fichiers que vous avez sélectionnés et confirmée, pour une perte de données que vous auriez pu éviter par une sauvegarde, ni pour les dommages indirects. Rien dans ces conditions ne limite notre responsabilité en cas de faute lourde ou intentionnelle, ou lorsque la loi l’interdit.',
        ],
      },
      {
        h: 'Propriété intellectuelle',
        p: [`L’application, son code, son nom, son logo et ses contenus appartiennent à ${p.trade}, sauf mention contraire (logiciels libres, dont les licences sont visibles dans l’application).`],
      },
      {
        h: 'Modification et fin',
        p: [
          'Nous pouvons modifier ces conditions. La nouvelle version est publiée sur cette page avec sa date. Pour un changement important touchant Karui Pro, nous vous prévenons dans l’application au moins 30 jours à l’avance.',
          'Vous pouvez cesser d’utiliser Karui à tout moment en la désinstallant.',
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
        `Karui is published by ${p.name}, sole trader (micro-entreprise) trading as ${p.trade}, SIRET ${p.siret}, ${p.address}. Contact: ${p.email}.`,
        `${p.trade} acts as a trader. We commit to only offer products and services that comply with European Union and French law.`,
      ],
    },
    {
      h: 'Scope and acceptance',
      p: [
        'These terms govern your use of the Karui app, distributed on Google Play, and of Karui Pro. By installing or using the app, you accept them. If you do not accept them, do not use Karui.',
        'Google Play’s terms also apply to the download and to payment. How your data is handled is described in the privacy policy, at galernestudio.com/privacy/karui.',
        'Karui is intended for people aged 13 and over. If you are under 18, use the app with the agreement of a parent or guardian, especially before making a purchase.',
      ],
    },
    {
      h: 'The service',
      p: [
        'Karui is a file manager for Android. It also helps you free up space: big files, media left by messaging apps, identical files, similar photos and videos. All scanning happens on your phone.',
        'Android does not let any app reach the private storage of another. Karui therefore cannot see or clean that data, and how much space you can recover depends on your phone.',
        'Karui is not affiliated with or endorsed by WhatsApp, WeChat, Telegram, Messenger, Instagram, LINE or Signal. These names belong to their owners and are only used to show where files come from.',
      ],
    },
    {
      h: 'Deleting files',
      id: 'deleting',
      p: ['Karui only moves a file to the trash after you confirm. Check your selection before confirming.'],
      ul: [
        `A file in the trash stays there for ${l.trashDays} days and can be restored. After that, it is permanently deleted the next time Karui is opened.`,
        'Emptying the trash deletes files permanently. Neither you nor we can recover them.',
        '“Similar” files are not identical. Detection is automatic and can be wrong: compare the previews before deleting.',
        'Deleting media from a messaging app may stop it from opening in the chat.',
        'The trash is a hidden folder in shared storage. It stays on the phone if you uninstall Karui: restore or empty it first.',
      ],
    },
    {
      h: 'Free plan',
      p: [
        `The free plan includes the file manager, big files, messaging apps, the trash, selecting identical files by hand, and the first ${l.freeGroups} groups of similar files. It is funded by banner ads.`,
        `If you wish, watching a video ad unlocks all similar groups and the selection of all extra copies for ${l.unlockDays} days. The video is optional and never starts by itself. Restoring, deleting or emptying the trash never requires a video or a payment.`,
        'We may change the free plan. A reduction only applies to new versions of the app and will be stated in its release notes.',
      ],
    },
    {
      h: 'Karui Pro: price and payment',
      id: 'pro',
      p: [
        `Karui Pro is a one-time purchase, with no subscription and no renewal, at ${l.price} including VAT in France. It removes all ads and unlocks, with no time limit, all similar groups and the selection of all extra copies.`,
        'The price for your country, taxes included, is shown by Google Play before you confirm. Google Play handles the payment: we never see your payment details.',
        'The purchase gives access to Karui Pro for as long as the app is offered and remains compatible with your phone, on the devices linked to the Google account used. After reinstalling or on a new phone, use the same account, then tap “Restore purchase” if needed.',
      ],
    },
    {
      h: 'Right of withdrawal',
      id: 'withdrawal',
      p: [
        'You have 14 days from buying Karui Pro to withdraw, without giving a reason. You are then refunded in full.',
        `Request a refund in Google Play (play.google.com > Order history) or send us a clear statement at ${p.email}, for example: “I hereby give notice that I withdraw from my contract for Karui Pro bought on [date], Google Play order number [GPA.…].” We refund you within 14 days using the payment method you used.`,
        'After a refund, Karui Pro is switched off and ads return.',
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
        'We grant you a personal, non-exclusive, non-transferable licence to use Karui on your devices.',
        'You agree not to copy, modify, decompile or redistribute the app except where the law allows it, not to bypass its technical or advertising measures (including the Karui Pro check), and not to use it for unlawful purposes, such as accessing another person’s files without their agreement.',
      ],
    },
    {
      h: 'Your files',
      p: [
        'Your files belong to you and stay on your phone: we have no access to them and cannot recover them for you. The trash is not a backup. Keep a copy of important files somewhere else, especially before a big cleanup.',
      ],
    },
    {
      h: 'Updates and availability',
      p: [
        'We may change the app (fixes, new features, removal of secondary features), in particular if Google or Android changes the rules on file access. We provide the updates needed to keep it in conformity for as long as you can reasonably expect. We do not guarantee uninterrupted operation or compatibility with every device.',
      ],
    },
    {
      h: 'Statutory guarantees and liability',
      p: [
        'You benefit from the statutory guarantee of conformity for digital content and services (articles L224-25-12 and following of the French Consumer Code). If something is defective, write to us: we will aim to fix it within a reasonable time, or otherwise refund you.',
        'Subject to these guarantees, we are not liable for the deletion of files you selected and confirmed, for loss of data you could have avoided by making a backup, or for indirect damage. Nothing in these terms limits our liability for gross negligence or wilful misconduct, or where the law does not allow it.',
      ],
    },
    {
      h: 'Intellectual property',
      p: [`The app, its code, name, logo and content belong to ${p.trade} unless stated otherwise (open-source software, whose licences are listed in the app).`],
    },
    {
      h: 'Changes and ending',
      p: [
        'We may change these terms. The new version is published on this page with its date. For a significant change affecting Karui Pro, we will tell you in the app at least 30 days in advance.',
        'You can stop using Karui at any time by uninstalling it.',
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
