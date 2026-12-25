// Mini-quiz at the end of each chapter: 5 questions per chapter, 25 in total, written only from the lesson texts.
// None of them is in the exam bank (questions.ts). Each one comes with a short explanation and the lesson to reread.
import type { Locale } from '@/shared/i18n'
import type { Question } from './questions'

export interface QuizQuestion extends Question {
  /** Global index (0 to 10) of the lesson that holds the answer */
  lesson: number
  /** Explanation shown once the answer is validated, right or wrong */
  why: Record<Locale, string>
}

export const QUIZ_LENGTH = 5

const quizQuestions: QuizQuestion[] = [
  {
    chapter: 0,
    lesson: 0,
    correct: 1,
    text: { en: 'What sets bitcoin apart from a Visa or PayPal payment?', fr: 'Qu’est-ce qui distingue le bitcoin d’un paiement par Visa ou PayPal ?' },
    answers: {
      en: ['The payment is always free', 'No middleman controls the transaction', 'You need a bank account', 'The bank keeps a copy of the payment'],
      fr: ['Le paiement est toujours gratuit', 'Aucun intermédiaire ne contrôle la transaction', 'Il faut un compte bancaire', 'La banque garde une copie du paiement'],
    },
    why: { en: 'When you pay by card, a financial institution sits between you and the shop. With bitcoin, it is out of the loop.', fr: 'Quand vous payez par carte, un établissement financier se place entre vous et le commerce. Avec le bitcoin, il disparaît du circuit.' },
  },
  {
    chapter: 0,
    lesson: 1,
    correct: 2,
    text: { en: 'Why does a transfer sent on Friday evening often arrive on Monday?', fr: 'Pourquoi un virement envoyé le vendredi soir arrive-t-il souvent le lundi ?' },
    answers: {
      en: ['The blockchain is closed at weekends', 'The recipient has to approve it', 'Many bank payments stop at weekends', 'The amount is too high'],
      fr: ['La blockchain est fermée le week-end', 'Le destinataire doit le valider', 'Beaucoup de paiements bancaires s’arrêtent le week-end', 'Le montant est trop élevé'],
    },
    why: { en: 'Many payments stop at night, at weekends and on public holidays. DeFi runs 24 hours a day, 7 days a week.', fr: 'Beaucoup de paiements s’arrêtent la nuit, le week-end et les jours fériés. La DeFi, elle, fonctionne 24 h/24 et 7 j/7.' },
  },
  {
    chapter: 0,
    lesson: 2,
    correct: 3,
    text: { en: 'Why is DeFi said to be transparent?', fr: 'Pourquoi dit-on que la DeFi est transparente ?' },
    answers: {
      en: ['Banks publish their ledgers', 'Your identity is shown to everyone', 'Customer support answers your questions', 'Anyone can check the transactions on the blockchain'],
      fr: ['Les banques publient leurs registres', 'Votre identité est affichée à tous', 'Un service client répond à vos questions', 'Chacun peut vérifier les transactions sur la blockchain'],
    },
    why: { en: 'Every transaction and every smart contract can be checked on the blockchain. A bank only shows you your own statement.', fr: 'Chaque transaction et chaque smart contract peuvent être vérifiés sur la blockchain. Une banque, elle, ne vous montre que votre propre relevé.' },
  },
  {
    chapter: 0,
    lesson: 2,
    correct: 0,
    text: { en: 'You lose your seed phrase. What happens?', fr: 'Vous perdez votre seed phrase. Que se passe-t-il ?' },
    answers: {
      en: ['Your funds are lost', 'Customer support sends you a new one', 'Your bank refunds you', 'Your funds are locked for 5 days'],
      fr: ['Vos fonds sont perdus', 'Le service client vous en envoie une nouvelle', 'Votre banque vous rembourse', 'Vos fonds sont bloqués 5 jours'],
    },
    why: { en: 'DeFi has no deposit guarantee and no customer support. Back up your seed phrase offline and never share it.', fr: 'La DeFi n’a ni garantie des dépôts ni service client. Sauvegardez votre seed phrase hors ligne et ne la partagez jamais.' },
  },
  {
    chapter: 0,
    lesson: 2,
    correct: 1,
    text: { en: 'Which habit protects you from phishing sites?', fr: 'Quel réflexe vous protège des sites d’hameçonnage ?' },
    answers: {
      en: ['Clicking the first sponsored result', 'Using bookmarked links', 'Sharing your seed phrase with a relative', 'Keeping all your funds in a single app'],
      fr: ['Cliquer sur le premier résultat sponsorisé', 'Utiliser des liens enregistrés en favoris', 'Partager votre seed phrase avec un proche', 'Garder tous vos fonds dans une seule application'],
    },
    why: { en: 'A fake site can look like the real one. A bookmark always takes you back to the right address.', fr: 'Un faux site peut ressembler au vrai. Un lien en favori vous ramène toujours à la bonne adresse.' },
  },
  {
    chapter: 1,
    lesson: 3,
    correct: 2,
    text: { en: 'In yield farming, what does a liquidity provider do?', fr: 'Dans le yield farming, que fait un fournisseur de liquidité ?' },
    answers: {
      en: ['Sets the price of tokens', 'Checks the identity of traders', 'Deposits funds into a smart contract', 'Refunds other people’s losses'],
      fr: ['Il fixe le prix des tokens', 'Il vérifie l’identité des traders', 'Il dépose des fonds dans un smart contract', 'Il rembourse les pertes des autres'],
    },
    why: { en: 'Those funds fill the liquidity pool that powers the market. In return, the provider earns a share of the fees.', fr: 'Ses fonds remplissent le pool de liquidité qui fait tourner le marché. En échange, il touche une part des frais.' },
  },
  {
    chapter: 1,
    lesson: 3,
    correct: 0,
    text: { en: 'What does the automated market maker (AMM) replace?', fr: 'Que remplace le teneur de marché automatisé (AMM) ?' },
    answers: {
      en: ['The classic order book', 'The blockchain', 'The wallet', 'Trading fees'],
      fr: ['Le carnet d’ordres classique', 'La blockchain', 'Le wallet', 'Les frais de trading'],
    },
    why: { en: 'An order book gathers buy and sell orders. The AMM replaces it with pools and algorithms.', fr: 'Un carnet d’ordres regroupe les ordres d’achat et de vente. L’AMM le remplace par des pools et des algorithmes.' },
  },
  {
    chapter: 1,
    lesson: 3,
    correct: 3,
    text: { en: 'Why is a displayed yield only an estimate?', fr: 'Pourquoi un rendement affiché n’est-il qu’une estimation ?' },
    answers: {
      en: ['The bank can refuse it', 'It is worked out once a year', 'It only applies to stablecoins', 'It changes with the market and the price of the reward token'],
      fr: ['La banque peut le refuser', 'Il est calculé une fois par an', 'Il ne concerne que les stablecoins', 'Il change avec le marché et le prix du token de récompense'],
    },
    why: { en: 'Many yields are paid in the protocol’s own token. If its price falls, so do your earnings.', fr: 'Beaucoup de rendements sont payés dans le token du protocole. Si son prix baisse, votre gain baisse aussi.' },
  },
  {
    chapter: 1,
    lesson: 4,
    correct: 1,
    text: { en: 'The price of one of the two tokens in your pool rises. What does your share hold afterwards?', fr: 'Le prix d’un des deux tokens de votre pool monte. Que contient votre part ensuite ?' },
    answers: {
      en: ['Exactly the same amounts', 'Less of the token that rose, more of the other', 'Only the token that rose', 'No tokens at all'],
      fr: ['Exactement les mêmes quantités', 'Moins du token qui a monté, plus de l’autre', 'Seulement le token qui a monté', 'Plus aucun token'],
    },
    why: { en: 'Traders rebalance the pool: they buy the token that is rising and leave the other one in its place.', fr: 'Les traders rééquilibrent le pool : ils achètent le token qui monte et laissent l’autre à la place.' },
  },
  {
    chapter: 1,
    lesson: 4,
    correct: 2,
    text: { en: 'Prices return to their level at deposit. What happens to the impermanent loss?', fr: 'Les prix reviennent à leur niveau du dépôt. Que devient la perte impermanente ?' },
    answers: {
      en: ['It doubles', 'It becomes permanent', 'It disappears', 'The protocol refunds it'],
      fr: ['Elle double', 'Elle devient définitive', 'Elle disparaît', 'Elle est remboursée par le protocole'],
    },
    why: { en: 'That is why it is called “impermanent”. It only becomes real if you withdraw your funds before then.', fr: 'C’est pour cela qu’on la dit « impermanente ». Elle ne devient réelle que si vous retirez vos fonds avant ce retour.' },
  },
  {
    chapter: 2,
    lesson: 5,
    correct: 1,
    text: { en: 'What is the main risk of a centralised exchange (CEX)?', fr: 'Quel est le risque principal d’une plateforme centralisée (CEX) ?' },
    answers: {
      en: ['A pricing formula that is too simple', 'The company being hacked or failing', 'The lack of an order book', 'Losing your seed phrase'],
      fr: ['Une formule de prix trop simple', 'Le piratage ou la faillite de l’entreprise', 'L’absence de carnet d’ordres', 'La perte de votre seed phrase'],
    },
    why: { en: 'A centralised exchange holds your funds for you. If it runs into trouble, your funds are exposed.', fr: 'Une plateforme centralisée détient vos fonds à votre place. Si elle a un problème, vos fonds sont exposés.' },
  },
  {
    chapter: 2,
    lesson: 5,
    correct: 3,
    text: { en: 'Who gets the small swap fee on a DEX?', fr: 'À qui vont les petits frais d’échange d’un DEX ?' },
    answers: {
      en: ['Your bank', 'The government', 'The maker of your wallet', 'The people who provide the liquidity'],
      fr: ['À votre banque', 'À l’État', 'Au créateur de votre wallet', 'Aux personnes qui fournissent la liquidité'],
    },
    why: { en: 'The swap fee rewards liquidity providers. The network fee (gas) goes to the validators.', fr: 'Les frais d’échange récompensent les fournisseurs de liquidité. Les frais de réseau (gas), eux, vont aux validateurs.' },
  },
  {
    chapter: 2,
    lesson: 6,
    correct: 0,
    text: { en: 'Your trade is large compared with the size of the pool. What happens?', fr: 'Votre échange est gros par rapport à la taille du pool. Que se passe-t-il ?' },
    answers: {
      en: ['It moves the price more', 'It becomes free', 'It is always refused', 'It goes through a bank'],
      fr: ['Il fait davantage bouger le prix', 'Il devient gratuit', 'Il est toujours refusé', 'Il passe par une banque'],
    },
    why: { en: 'This is price impact. Above 1%, think twice before you confirm.', fr: 'C’est l’impact sur le prix. Au-dessus de 1 %, réfléchissez à deux fois avant de confirmer.' },
  },
  {
    chapter: 2,
    lesson: 6,
    correct: 2,
    text: { en: 'What should you check just before confirming a swap?', fr: 'Que vérifier juste avant de confirmer un échange ?' },
    answers: {
      en: ['The number of users online', 'The colour of the token’s logo', 'The price impact and the minimum received', 'The DEX’s opening hours'],
      fr: ['Le nombre d’utilisateurs connectés', 'La couleur du logo du token', 'L’impact sur le prix et le montant minimum reçu', 'L’heure d’ouverture du DEX'],
    },
    why: { en: 'These two numbers tell you what your swap really costs and the least you will receive.', fr: 'Ces deux chiffres vous disent combien votre échange coûte vraiment et le moins que vous recevrez.' },
  },
  {
    chapter: 2,
    lesson: 6,
    correct: 1,
    text: { en: 'What should you do with token approvals you no longer need?', fr: 'Que faire des autorisations de tokens dont vous n’avez plus besoin ?' },
    answers: {
      en: ['Share them with a friend', 'Revoke them', 'Increase them', 'Ignore them, they expire on their own'],
      fr: ['Les partager avec un ami', 'Les révoquer', 'Les augmenter', 'Les ignorer, elles s’effacent seules'],
    },
    why: { en: 'An approval lets the DEX spend your token. Prefer limited amounts and revoke what you no longer use.', fr: 'Une autorisation laisse le DEX dépenser votre token. Préférez des montants limités et révoquez ce qui ne sert plus.' },
  },
  {
    chapter: 3,
    lesson: 7,
    correct: 3,
    text: { en: 'What does a liquidity provider deposit in an ETH/USDC pool?', fr: 'Que dépose un fournisseur de liquidité dans un pool ETH/USDC ?' },
    answers: {
      en: ['Only ETH', 'Only USDC', 'Euros', 'An equal value of ETH and USDC'],
      fr: ['Seulement de l’ETH', 'Seulement de l’USDC', 'Des euros', 'Une valeur égale d’ETH et d’USDC'],
    },
    why: { en: 'The pool needs both tokens so that traders can swap in either direction.', fr: 'Le pool a besoin des deux tokens pour que les traders puissent échanger dans les deux sens.' },
  },
  {
    chapter: 3,
    lesson: 7,
    correct: 0,
    text: { en: 'A pool holds 10 ETH and 20,000 USDC. What is 1 ETH worth in it, roughly?', fr: 'Un pool contient 10 ETH et 20 000 USDC. Que vaut environ 1 ETH dans ce pool ?' },
    answers: {
      en: ['2,000 USDC', '200 USDC', '10 USDC', '20,000 USDC'],
      fr: ['2 000 USDC', '200 USDC', '10 USDC', '20 000 USDC'],
    },
    why: { en: '20,000 ÷ 10 = 2,000. This is the displayed price; a large purchase would push it up.', fr: '20 000 ÷ 10 = 2 000. C’est le prix affiché ; un gros achat le ferait monter.' },
  },
  {
    chapter: 3,
    lesson: 8,
    correct: 2,
    text: { en: 'What happens to your LP tokens when you withdraw your funds?', fr: 'Que deviennent vos LP tokens quand vous retirez vos fonds ?' },
    answers: {
      en: ['They are given to the next trader', 'They double in value', 'They are burned and you get back your share of the pool', 'They stay locked for a year'],
      fr: ['Ils sont donnés au prochain trader', 'Ils doublent de valeur', 'Ils sont détruits et vous récupérez votre part du pool', 'Ils restent bloqués un an'],
    },
    why: { en: 'LP tokens are your receipt. You hand it back and recover your share of both tokens, fees included.', fr: 'Les LP tokens sont votre reçu. Vous le rendez et récupérez votre part des deux tokens, frais compris.' },
  },
  {
    chapter: 3,
    lesson: 8,
    correct: 1,
    text: { en: 'Which pool usually charges the lowest fees?', fr: 'Quel pool prend en général les frais les plus bas ?' },
    answers: {
      en: ['A very volatile pair', 'A pair of stable tokens', 'A brand-new pool', 'They all charge 1%'],
      fr: ['Une paire très volatile', 'Une paire de tokens stables', 'Un pool tout nouveau', 'Ils prennent tous 1 %'],
    },
    why: { en: 'Some pools charge 0.05% for stable pairs and up to 1% for very volatile ones.', fr: 'Certains pools prennent 0,05 % pour les paires stables et jusqu’à 1 % pour les paires très volatiles.' },
  },
  {
    chapter: 3,
    lesson: 8,
    correct: 3,
    text: { en: 'How can you limit smart contract risk?', fr: 'Comment limiter le risque lié aux smart contracts ?' },
    answers: {
      en: ['By picking the highest yield', 'By depositing everything at once', 'By preferring pools created that day', 'By choosing audited, well-established protocols'],
      fr: ['En choisissant le rendement le plus élevé', 'En déposant tout en une fois', 'En préférant les pools créés le jour même', 'En choisissant des protocoles audités et bien établis'],
    },
    why: { en: 'A bug or a hack can drain a pool. An audit reduces that risk without removing it.', fr: 'Un bug ou un piratage peut vider un pool. Un audit réduit ce risque, sans le supprimer.' },
  },
  {
    chapter: 4,
    lesson: 9,
    correct: 2,
    text: { en: 'What sets the interest rates of a protocol like Aave?', fr: 'Qu’est-ce qui fixe les taux d’intérêt d’un protocole comme Aave ?' },
    answers: {
      en: ['A central bank', 'The largest saver', 'An algorithm, based on how much of the pool is borrowed', 'A vote by your bank'],
      fr: ['Une banque centrale', 'Le plus gros épargnant', 'Un algorithme, selon la part du pool empruntée', 'Un vote de votre banque'],
    },
    why: { en: 'That share is called the utilisation rate. When it changes, so do the rates.', fr: 'Cette part s’appelle le taux d’utilisation. Quand elle change, les taux changent aussi.' },
  },
  {
    chapter: 4,
    lesson: 9,
    correct: 0,
    text: { en: 'Few funds are borrowed from a lending pool. What do rates do?', fr: 'Peu de fonds sont empruntés dans un pool de prêt. Que font les taux ?' },
    answers: {
      en: ['They fall', 'They rise', 'They go to 100%', 'They never move'],
      fr: ['Ils baissent', 'Ils montent', 'Ils passent à 100 %', 'Ils ne bougent jamais'],
    },
    why: { en: 'The less the pool is used, the lower the rates. The opposite happens when almost everything is borrowed.', fr: 'Moins le pool est utilisé, plus les taux baissent. C’est l’inverse quand presque tout est emprunté.' },
  },
  {
    chapter: 4,
    lesson: 10,
    correct: 1,
    text: { en: 'Why borrow rather than sell your crypto?', fr: 'Pourquoi emprunter plutôt que vendre ses cryptos ?' },
    answers: {
      en: ['To avoid depositing any collateral', 'To get cash while keeping your asset', 'To avoid any risk', 'To never pay it back'],
      fr: ['Pour ne déposer aucune garantie', 'Pour obtenir des liquidités tout en gardant son actif', 'Pour éviter tout risque', 'Pour ne jamais rembourser'],
    },
    why: { en: 'Your asset serves as collateral. It stays yours as long as your loan is safe.', fr: 'Votre actif sert de garantie. Il reste à vous tant que votre prêt est en sécurité.' },
  },
  {
    chapter: 4,
    lesson: 10,
    correct: 3,
    text: { en: 'Your health factor is getting close to 1. What should you do?', fr: 'Votre facteur de santé se rapproche de 1. Que faire ?' },
    answers: {
      en: ['Borrow more', 'Wait until it drops below 1', 'Withdraw part of the collateral', 'Repay or add collateral'],
      fr: ['Emprunter davantage', 'Attendre qu’il passe sous 1', 'Retirer une partie de la garantie', 'Rembourser ou ajouter de la garantie'],
    },
    why: { en: 'Act before you reach 1. Below that, part of your collateral can be liquidated.', fr: 'Agissez avant d’atteindre 1. En dessous, une partie de votre garantie peut être liquidée.' },
  },
  {
    chapter: 4,
    lesson: 10,
    correct: 0,
    text: { en: 'In a liquidation, what does the person who repays part of your debt receive?', fr: 'Lors d’une liquidation, que reçoit celui qui rembourse une partie de votre dette ?' },
    answers: {
      en: ['Part of your collateral, at a discount', 'Your whole wallet', 'LP tokens', 'Nothing at all'],
      fr: ['Une partie de votre garantie, avec une remise', 'Votre wallet entier', 'Des LP tokens', 'Rien du tout'],
    },
    why: { en: 'This discount is called the liquidation bonus. The lost collateral does not come back.', fr: 'Cette remise s’appelle le bonus de liquidation. La garantie perdue ne revient pas.' },
  },
]

export function quizOfChapter(chapterIndex: number): QuizQuestion[] {
  return quizQuestions.filter(question => question.chapter === chapterIndex)
}
