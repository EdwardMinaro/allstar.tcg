const STATS=["Force","Vitesse","Technique","Charisme"];
const MAX_HAND_SIZE=7;
const TAGS_PER_MATCH=2;
let G;
let onlineApplyingRemote=false;
let onlineDirty=false;
let onlinePublishTimer=null;
let onlineLastSnapshotHash="";
let onlineLastAppliedVersion=0;
let onlineChoiceToken=0;
let activeOnlineChoice=null;
let deferredOnlineRoomSnapshot=null;
let onlineLastPinEventId="";
let onlineLastRevealEventId="";
let onlineOpeningRpsSubmitting=false;
let onlineLastOpeningRpsResolvedId="";
let onlineWheelRerollSubmitting=false;
let onlineLastWheelRerollPromptId="";
let onlineLastWheelRerollResumeId="";
const CARD_DATA = [
  {
    "key": "legende_catcheurs_adam_frost",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Adam Frost",
    "stats": {
      "Force": 6,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "1/Tour : votre adversaire perd 2 points sur une statistique aléatoire. Cumulable 3 fois.",
    "ability": "turnEnemyRandomPermanent2Max3",
    "renderArt": "assets/card_renders/legende_catcheurs_adam_frost.png",
    "musicId": "adam_frost"
  },
  {
    "key": "legende_catcheurs_alex_ezio",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Alex Ezio",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 9
    },
    "effect": "Si ce catcheur est joué au Round 1, il gagne +1 en Charisme, en Technique et en Force",
    "ability": "firstRoundForceCharTech",
    "renderArt": "assets/card_renders/legende_catcheurs_alex_ezio.png",
    "musicId": "alex_ezio"
  },
  {
    "key": "legende_catcheurs_andre_levissieux",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "André Levissieux",
    "stats": {
      "Force": 7,
      "Vitesse": 4,
      "Technique": 8,
      "Charisme": 9
    },
    "effect": "S'il remporte un combat, le prochain catcheur adverse commence avec -3 Technique.",
    "ability": "winNextEnemyTechniqueMinus3",
    "renderArt": "assets/card_renders/legende_catcheurs_andre_levissieux.png",
    "musicId": "andre_levissieux"
  },
  {
    "key": "legende_catcheurs_baadshah_pehalwan_khan",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Baadshah Pehalwan Khan",
    "stats": {
      "Force": 7,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "S'il gagne, piochez deux cartes.",
    "ability": "drawOnWin2",
    "renderArt": "assets/card_renders/legende_catcheurs_baadshah_pehalwan_khan.png",
    "musicId": "baadshah_pehalwan_khan"
  },
  {
    "key": "legende_catcheurs_big_sam",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Big Sam",
    "stats": {
      "Force": 10,
      "Vitesse": 3,
      "Technique": 7,
      "Charisme": 8
    },
    "effect": "+20 Tombé et -10 Tombé adverse.",
    "ability": "pinDual20Shield10",
    "renderArt": "assets/card_renders/legende_catcheurs_big_sam.png",
    "musicId": "big_sam"
  },
  {
    "key": "legende_catcheurs_black_sam",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Black Sam",
    "stats": {
      "Force": 10,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "Arrivée : prochain tombé adverse -20.",
    "ability": "pinShield20",
    "renderArt": "assets/card_renders/legende_catcheurs_black_sam.png",
    "musicId": "black_sam"
  },
  {
    "key": "legende_catcheurs_cameron_merchant",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Cameron Merchant",
    "stats": {
      "Force": 9,
      "Vitesse": 5,
      "Technique": 9,
      "Charisme": 5
    },
    "effect": "1x/tour : -2 Force adverse.",
    "ability": "turnEnemyForceMinus2",
    "renderArt": "assets/card_renders/legende_catcheurs_cameron_merchant.png",
    "musicId": "cameron_merchant"
  },
  {
    "key": "legende_catcheurs_car_crash_gonzo",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Car Crash Gonzo",
    "stats": {
      "Force": 5,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "Si vous jouez en premier ce tour : +2 Vitesse et +2 Technique.",
    "ability": "starterSpeedTechnique2",
    "renderArt": "assets/card_renders/legende_catcheurs_car_crash_gonzo.png",
    "musicId": "car_crash_gonzo"
  },
  {
    "key": "legende_catcheurs_coda_reznov",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Coda Reznov",
    "stats": {
      "Force": 8,
      "Vitesse": 6,
      "Technique": 7,
      "Charisme": 7
    },
    "effect": "Apparition : Choisissez une statistique, gagnez +3 sur la statistique choisie.",
    "renderArt": "assets/card_renders/legende_catcheurs_coda_reznov.png",
    "musicId": "coda_reznov",
    "ability": "entryStatChoice3"
  },
  {
    "key": "legende_catcheurs_drix",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Drix",
    "stats": {
      "Force": 7,
      "Vitesse": 6,
      "Technique": 9,
      "Charisme": 6
    },
    "effect": "Round 1 : +3 Vitesse et +3 Charisme.",
    "ability": "firstRoundSpeedCharisma3",
    "renderArt": "assets/card_renders/legende_catcheurs_drix.png",
    "musicId": "drix"
  },
  {
    "key": "legende_catcheurs_ethan_riley",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Ethan Riley",
    "stats": {
      "Force": 9,
      "Vitesse": 6,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Victoire : choisissez la statistique du prochain duel.",
    "ability": "sameStatNext",
    "renderArt": "assets/card_renders/legende_catcheurs_ethan_riley.png",
    "musicId": "ethan_riley"
  },
  {
    "key": "legende_catcheurs_georges_chevalier",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Georges Chevalier",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 10
    },
    "effect": "Chaque tour : perd 1 Charisme et gagne +3 dans une statistique aléatoire.",
    "ability": "turnCharismaMinus1Random3",
    "renderArt": "assets/card_renders/legende_catcheurs_georges_chevalier.png",
    "musicId": "georges_chevalier"
  },
  {
    "key": "legende_catcheurs_griff",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Griff",
    "stats": {
      "Force": 6,
      "Vitesse": 8,
      "Technique": 8,
      "Charisme": 6
    },
    "effect": "Si un objet lui est équipé : +2 Vitesse et +2 Charisme.",
    "ability": "objectOwnedSpeedCharisma2",
    "renderArt": "assets/card_renders/legende_catcheurs_griff.png"
  },
  {
    "key": "legende_catcheurs_heracles",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Héraclès",
    "stats": {
      "Force": 10,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "À l'arrivée : choisissez un bonus et un objet dans le deck et ajoutez-les à votre main.",
    "ability": "tutorManagerObjectFromDeck",
    "renderArt": "assets/card_renders/legende_catcheurs_heracles.png"
  },
  {
    "key": "legende_catcheurs_jaydon_ross",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Jaydon Ross",
    "stats": {
      "Force": 4,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 10
    },
    "effect": "Si ce catcheur perd son premier round, le catcheur suivant gagne +2 en Vitesse sur son premier round",
    "ability": "nextSpeedOnFirstLoss2",
    "renderArt": "assets/card_renders/legende_catcheurs_jaydon_ross.png",
    "musicId": "jaydon_ross"
  },
  {
    "key": "legende_catcheurs_jet_kid",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Jet Kid",
    "stats": {
      "Force": 5,
      "Vitesse": 10,
      "Technique": 8,
      "Charisme": 5
    },
    "effect": "Sur son premier round, la roulette a 50% de chance de tomber sur Vitesse.",
    "ability": "speedWheel50",
    "renderArt": "assets/card_renders/legende_catcheurs_jet_kid.png",
    "musicId": "jet_kid"
  },
  {
    "key": "legende_catcheurs_kevin_valdez",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Kevin Valdez",
    "stats": {
      "Force": 10,
      "Vitesse": 5,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "Round 1 : +2 Technique et +2 Vitesse.",
    "ability": "firstRoundSpeedTechnique2",
    "renderArt": "assets/card_renders/legende_catcheurs_kevin_valdez.png",
    "musicId": "kevin_valdez"
  },
  {
    "key": "legende_catcheurs_kyle_hoxton",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Kyle Hoxton",
    "stats": {
      "Force": 7,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Chaque tour, gagne +3 dans une stat aléatoire.",
    "ability": "turnCatRandom3",
    "renderArt": "assets/card_renders/legende_catcheurs_kyle_hoxton.png",
    "musicId": "kyle_hoxton"
  },
  {
    "key": "legende_catcheurs_lucas_menil",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Lucas Menil",
    "stats": {
      "Force": 7,
      "Vitesse": 6,
      "Technique": 8,
      "Charisme": 7
    },
    "effect": "Chaque tour : +2 dans une stat aléatoire, cumulable 3 fois.",
    "ability": "turnCatRandomPermanent2Max3",
    "musicId": "lucas_menil",
    "renderArt": "assets/card_renders/legende_catcheurs_lucas_menil.png"
  },
  {
    "key": "legende_catcheurs_mareck",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Mareck",
    "stats": {
      "Force": 8,
      "Vitesse": 5,
      "Technique": 8,
      "Charisme": 7
    },
    "effect": "Apparition : Récupérez dans votre main ou jouez une carte objet depuis votre vestiaire.",
    "ability": "recoverOrPlayObjectGrave",
    "renderArt": "assets/card_renders/legende_catcheurs_mareck.png",
    "musicId": "mareck"
  },
  {
    "key": "legende_catcheurs_matheo_navarro",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Matheo Navarro",
    "stats": {
      "Force": 5,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "S'il est joué au premier round : +2 Vitesse et +2 Force.",
    "ability": "firstRoundForceSpeed2",
    "musicId": "matheo_navarro",
    "renderArt": "assets/card_renders/legende_catcheurs_matheo_navarro.png"
  },
  {
    "key": "legende_catcheurs_maxime_cuadrado",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Maxime Cuadrado",
    "stats": {
      "Force": 6,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 10
    },
    "effect": "Adversaire à 2 KO : tombé +40.",
    "ability": "pinBonus40",
    "renderArt": "assets/card_renders/legende_catcheurs_maxime_cuadrado.png",
    "musicId": "maxime_cuadrado"
  },
  {
    "key": "legende_catcheurs_nilsn",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "NILS'N",
    "stats": {
      "Force": 5,
      "Vitesse": 9,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "Premier round : Gagnez 5 points de statistiques aléatoires.",
    "renderArt": "assets/card_renders/legende_catcheurs_nilsn.png",
    "musicId": "nilsn",
    "ability": "firstRoundRandomStats5"
  },
  {
    "key": "legende_catcheurs_peter_fischer",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Peter Fischer",
    "stats": {
      "Force": 8,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Sur son premier tour, la roulette possède 50% de chance en plus de tomber sur Force.",
    "renderArt": "assets/card_renders/legende_catcheurs_peter_fischer.png",
    "musicId": "peter_fischer",
    "ability": "forceWheel50"
  },
  {
    "key": "legende_catcheurs_s_m_s",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "S.M.S",
    "stats": {
      "Force": 3,
      "Vitesse": 6,
      "Technique": 9,
      "Charisme": 10
    },
    "effect": "Une fois par match, apparition : Regagnez deux tag.",
    "renderArt": "assets/card_renders/legende_catcheurs_s_m_s.png",
    "musicId": "s_m_s",
    "ability": "smsRecoverTags2"
  },
  {
    "key": "legende_catcheurs_saitovic",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Saitovic",
    "stats": {
      "Force": 5,
      "Vitesse": 7,
      "Technique": 7,
      "Charisme": 9
    },
    "effect": "Apparition : Récupérez une carte de votre vestiaire. et votre adversaire défausse aléatoirement une carte.",
    "renderArt": "assets/card_renders/legende_catcheurs_saitovic.png",
    "musicId": "saitovic",
    "ability": "recoverGraveDiscard1"
  },
  {
    "key": "legende_catcheurs_shawn_olsen",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Shawn Olsen",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 10
    },
    "effect": "1x/match : annule sa 1re défaite, puis +1 Force, Vitesse et Technique.",
    "ability": "firstLossDeck",
    "renderArt": "assets/card_renders/legende_catcheurs_shawn_olsen.png",
    "musicId": "shawn_olsen"
  },
  {
    "key": "legende_catcheurs_tlb",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "TLB",
    "stats": {
      "Force": 7,
      "Vitesse": 10,
      "Technique": 4,
      "Charisme": 7
    },
    "effect": "S'il remporte un combat, le prochaine catcheur apparaît avec -3 Vitesse.",
    "renderArt": "assets/card_renders/legende_catcheurs_tlb.png",
    "musicId": "tlb",
    "ability": "winNextEnemySpeedMinus3"
  },
  {
    "key": "legende_catcheurs_tony_trivaldo",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Tony Trivaldo",
    "stats": {
      "Force": 10,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "Sur son premier round, la roulette a 50% de chance de tomber sur Force.",
    "renderArt": "assets/card_renders/legende_catcheurs_tony_trivaldo.png",
    "musicId": "tony_trivaldo",
    "ability": "forceWheel50"
  },
  {
    "key": "legende_catcheurs_tyson_briggs",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Tyson Briggs",
    "stats": {
      "Force": 9,
      "Vitesse": 6,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "S'il gagne son premier duel : +1 dans toutes les stats.",
    "ability": "firstWinAll1",
    "renderArt": "assets/card_renders/legende_catcheurs_tyson_briggs.png",
    "musicId": "tyson_briggs"
  },
  {
    "key": "legende_catcheurs_yann_skoric",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Yann Skoric",
    "stats": {
      "Force": 6,
      "Vitesse": 7,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "Apparition : Piochez 3 cartes.",
    "renderArt": "assets/card_renders/legende_catcheurs_yann_skoric.png",
    "musicId": "yann_skoric",
    "ability": "drawOnEntry3"
  },
  {
    "key": "legende_catcheurs_zaeken",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Zaeken",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 10,
      "Charisme": 7
    },
    "effect": "Apparition : Piochez deux cartes.",
    "ability": "drawOnEntry2",
    "renderArt": "assets/card_renders/legende_catcheurs_zaeken.png",
    "musicId": "zaeken"
  },
  {
    "key": "rare_catcheurs_ace_angel",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Ace Angel",
    "stats": {
      "Force": 6,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 4
    },
    "effect": "Apparition : révélez un objet dans votre main, gagnez +2 Charisme et +1 Vitesse.",
    "ability": "revealObjectHandCharSpeed",
    "musicId": "ace_angel",
    "renderArt": "assets/card_renders/rare_catcheurs_ace_angel.png"
  },
  {
    "key": "rare_catcheurs_adam_frost",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Adam Frost",
    "stats": {
      "Force": 5,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 7
    },
    "effect": "1/Tour : votre adversaire perd 1 point sur une statistique aléatoire. Cumulable 5 fois.",
    "ability": "turnEnemyRandomPermanent1Max5",
    "renderArt": "assets/card_renders/rare_catcheurs_adam_frost.png",
    "musicId": "adam_frost"
  },
  {
    "key": "rare_catcheurs_adrian_maccio",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Adrian Maccio",
    "stats": {
      "Force": 8,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 4
    },
    "effect": "Si cette carte perd, renvoyez la carte catcheur adverse dans la main de l'adversaire.",
    "renderArt": "assets/card_renders/rare_catcheurs_adrian_maccio.png",
    "musicId": "adrian_maccio",
    "ability": "lossReturnEnemyWrestlerToHand"
  },
  {
    "key": "rare_catcheurs_alex_ezio",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Alex Ezio",
    "stats": {
      "Force": 6,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "Si ce catcheur est joué au Round 1, il gagne +1 en Charisme et en Technique",
    "ability": "firstRoundCharTech",
    "renderArt": "assets/card_renders/rare_catcheurs_alex_ezio.png",
    "musicId": "alex_ezio"
  },
  {
    "key": "rare_catcheurs_alex_kiss",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Alex Kiss",
    "stats": {
      "Force": 5,
      "Vitesse": 9,
      "Technique": 4,
      "Charisme": 6
    },
    "effect": "Si cette carte est dans votre vestiaire, vos cartes El Amnesico gagne +1 à toutes les stats. Cet effet ne peut pas se cumuler.",
    "renderArt": "assets/card_renders/rare_catcheurs_alex_kiss.png",
    "musicId": "alex_kiss",
    "ability": "graveElAmnesicoAll1"
  },
  {
    "key": "rare_catcheurs_andre_levissieux",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "André Levissieux",
    "stats": {
      "Force": 6,
      "Vitesse": 3,
      "Technique": 7,
      "Charisme": 8
    },
    "effect": "S'il remporte un combat, le prochain catcheur adverse commence avec -2 Technique.",
    "ability": "winNextEnemyTechniqueMinus2",
    "renderArt": "assets/card_renders/rare_catcheurs_andre_levissieux.png",
    "musicId": "andre_levissieux"
  },
  {
    "key": "rare_catcheurs_angelo_folena",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Angelo Folena",
    "stats": {
      "Force": 7,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Premier round : +1 Force et +1 Technique.",
    "ability": "firstRoundForceTechnique",
    "renderArt": "assets/card_renders/rare_catcheurs_angelo_folena.png",
    "musicId": "angelo_folena"
  },
  {
    "key": "rare_catcheurs_baadshah_pehalwan_khan",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Baadshah Pehalwan Khan",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "S'il gagne, piochez une carte.",
    "ability": "drawOnWin1",
    "renderArt": "assets/card_renders/rare_catcheurs_baadshah_pehalwan_khan.png",
    "musicId": "baadshah_pehalwan_khan"
  },
  {
    "key": "rare_catcheurs_ben_damage",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Ben Damage",
    "stats": {
      "Force": 8,
      "Vitesse": 3,
      "Technique": 4,
      "Charisme": 9
    },
    "effect": "Apparition : Annulez les modifications de statistique sur la carte de votre adversaire.",
    "ability": "entryResetEnemyStatMods",
    "renderArt": "assets/card_renders/rare_catcheurs_ben_damage.png",
    "musicId": "ben_damage"
  },
  {
    "key": "rare_catcheurs_bernardot",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Bernardot",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Une fois par tour, si la roulette s'arrête sur Charisme, il gagne +3 dans une statistique aléatoire en cas de victoire.",
    "renderArt": "assets/card_renders/rare_catcheurs_bernardot.png",
    "musicId": "bernardot",
    "ability": "charismaWinRandom3"
  },
  {
    "key": "rare_catcheurs_big_sam",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Big Sam",
    "stats": {
      "Force": 10,
      "Vitesse": 2,
      "Technique": 5,
      "Charisme": 7
    },
    "effect": "+20 Tombé et -10 Tombé adverse.",
    "ability": "pinDual20Shield10",
    "renderArt": "assets/card_renders/rare_catcheurs_big_sam.png",
    "musicId": "big_sam"
  },
  {
    "key": "rare_catcheurs_black_sam",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Black Sam",
    "stats": {
      "Force": 9,
      "Vitesse": 3,
      "Technique": 5,
      "Charisme": 7
    },
    "effect": "Arrivée : prochain tombé adverse -10.",
    "ability": "pinShield",
    "renderArt": "assets/card_renders/rare_catcheurs_black_sam.png",
    "musicId": "black_sam"
  },
  {
    "key": "rare_catcheurs_caiman_jr",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Caïman Jr",
    "stats": {
      "Force": 8,
      "Vitesse": 7,
      "Technique": 6,
      "Charisme": 3
    },
    "effect": "Chaque tour : -1 Vitesse adverse.",
    "ability": "turnEnemySpeedMinus1",
    "renderArt": "assets/card_renders/rare_catcheurs_caiman_jr.png"
  },
  {
    "key": "rare_catcheurs_cameron_merchant",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Cameron Merchant",
    "stats": {
      "Force": 8,
      "Vitesse": 4,
      "Technique": 8,
      "Charisme": 4
    },
    "effect": "1x/tour : -1 Force adverse.",
    "ability": "turnEnemyForceMinus1",
    "renderArt": "assets/card_renders/rare_catcheurs_cameron_merchant.png",
    "musicId": "cameron_merchant"
  },
  {
    "key": "rare_catcheurs_camus",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Camus",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Si vous jouez en premier : +1 en Technique et +1 en Charisme.",
    "renderArt": "assets/card_renders/rare_catcheurs_camus.png",
    "musicId": "camus",
    "ability": "starterTechniqueCharisma1"
  },
  {
    "key": "rare_catcheurs_car_crash_gonzo",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Car Crash Gonzo",
    "stats": {
      "Force": 4,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "Si vous jouez en premier ce tour : +2 Vitesse.",
    "ability": "starterSpeed2",
    "renderArt": "assets/card_renders/rare_catcheurs_car_crash_gonzo.png",
    "musicId": "car_crash_gonzo"
  },
  {
    "key": "rare_catcheurs_charlie_bergson",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Charlie Bergson",
    "stats": {
      "Force": 3,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 10
    },
    "effect": "Apparition : Si vous avez Trevor Mayden dans votre vestiaire : +1 en Force, en Technique et en Vitesse.",
    "ability": "entryIfTrevorInGraveFTV1",
    "renderArt": "assets/card_renders/rare_catcheurs_charlie_bergson.png",
    "musicId": "charlie_bergson"
  },
  {
    "key": "rare_catcheurs_christophe_cassagne",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Christophe Cassagne",
    "stats": {
      "Force": 9,
      "Vitesse": 2,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Apparition : -2 Force adverse.",
    "ability": "entryEnemyForceMinus2",
    "renderArt": "assets/card_renders/rare_catcheurs_christophe_cassagne.png",
    "musicId": "christophe_cassagne"
  },
  {
    "key": "rare_catcheurs_coda_reznov",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Coda Reznov",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Apparition : gagnez +3 sur une statistique aléatoire.",
    "renderArt": "assets/card_renders/rare_catcheurs_coda_reznov.png",
    "musicId": "coda_reznov",
    "ability": "entryRandomStat3"
  },
  {
    "key": "rare_catcheurs_dadou_bazooka",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Dadou Bazooka",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 4,
      "Charisme": 8
    },
    "effect": "S'il a une carte bonus d'équipée, +2 en Force et +2 en Vitesse.",
    "ability": "bonusEquippedForceSpeed2",
    "renderArt": "assets/card_renders/rare_catcheurs_dadou_bazooka.png",
    "musicId": "dadou_bazooka"
  },
  {
    "key": "rare_catcheurs_dan_nocas",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Dan Nocas",
    "stats": {
      "Force": 5,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 8
    },
    "effect": "À l'arrivée, si The Butcher Zerk est en main : l'adversaire défausse 1 carte.",
    "ability": "entryIfZerkInHandDiscard1",
    "renderArt": "assets/card_renders/rare_catcheurs_dan_nocas.png"
  },
  {
    "key": "rare_catcheurs_dario_murro",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Dario Murro",
    "stats": {
      "Force": 8,
      "Vitesse": 6,
      "Technique": 5,
      "Charisme": 5
    },
    "effect": "À l'arrivée : piochez 1 carte.",
    "ability": "drawOnEntry1",
    "renderArt": "assets/card_renders/rare_catcheurs_dario_murro.png"
  },
  {
    "key": "rare_catcheurs_delacroix",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Delacroix",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Apparition : l'adversaire choisit une carte de sa main et la défausse.",
    "ability": "opponentDiscardChoice1",
    "renderArt": "assets/card_renders/rare_catcheurs_delacroix.png",
    "musicId": "delacroix"
  },
  {
    "key": "rare_catcheurs_dirty_dau_si",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Dirty Dau Si",
    "stats": {
      "Force": 6,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 7
    },
    "effect": "Apparition : -2 Technique adverse.",
    "ability": "entryEnemyTechniqueMinus2",
    "renderArt": "assets/card_renders/rare_catcheurs_dirty_dau_si.png",
    "musicId": "dirty_dau_si"
  },
  {
    "key": "rare_catcheurs_dorian_garcia",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Dorian Garcia",
    "stats": {
      "Force": 4,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "S'il gagne un duel : +1 Vitesse et +1 Charisme.",
    "ability": "winSpeedCharisma1",
    "renderArt": "assets/card_renders/rare_catcheurs_dorian_garcia.png",
    "musicId": "dorian_garcia"
  },
  {
    "key": "rare_catcheurs_drix",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Drix",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 8,
      "Charisme": 5
    },
    "effect": "Round 1 : +3 Technique.",
    "ability": "techniqueRound1",
    "renderArt": "assets/card_renders/rare_catcheurs_drix.png",
    "musicId": "drix"
  },
  {
    "key": "rare_catcheurs_eddy_marston",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Eddy Marston",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Lorsqu'une carte objet lui est équipée, elle dure deux tours.",
    "renderArt": "assets/card_renders/rare_catcheurs_eddy_marston.png",
    "musicId": "eddy_marston",
    "ability": "objectExtra1"
  },
  {
    "key": "rare_catcheurs_el_amnesico",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "El Amnesico",
    "stats": {
      "Force": 4,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Tant que cette carte est sur le terrain, 20% de chance que la roulette se relance automatiquement.",
    "ability": "wheelAutoReroll20",
    "musicId": "el_amnesico",
    "renderArt": "assets/card_renders/rare_catcheurs_el_amnesico.png"
  },
  {
    "key": "rare_catcheurs_elionis",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Elionis",
    "stats": {
      "Force": 8,
      "Vitesse": 3,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Apparition : Votre adversaire défausse une carte de son choix.",
    "renderArt": "assets/card_renders/rare_catcheurs_elionis.png",
    "musicId": "elionis",
    "ability": "opponentDiscardChoice1"
  },
  {
    "key": "rare_catcheurs_erik_inoa",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Erik Inoa",
    "stats": {
      "Force": 6,
      "Vitesse": 3,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "Round 1 : +1 dans toutes les statistiques.",
    "ability": "matchRoundOneAll1",
    "renderArt": "assets/card_renders/rare_catcheurs_erik_inoa.png"
  },
  {
    "key": "rare_catcheurs_ethan_riley",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Ethan Riley",
    "stats": {
      "Force": 8,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 5
    },
    "effect": "Victoire : prochain duel sur la même statistique.",
    "ability": "sameStatNextFixed",
    "renderArt": "assets/card_renders/rare_catcheurs_ethan_riley.png",
    "musicId": "ethan_riley"
  },
  {
    "key": "rare_catcheurs_fenrir_strom",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Fenrir Strom",
    "stats": {
      "Force": 8,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 4
    },
    "effect": "Round 4 : +1 / Stats.",
    "renderArt": "assets/card_renders/rare_catcheurs_fenrir_strom.png",
    "musicId": "fenrir_strom",
    "ability": "round4All1"
  },
  {
    "key": "rare_catcheurs_georges_chevalier",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Georges Chevalier",
    "stats": {
      "Force": 5,
      "Vitesse": 4,
      "Technique": 5,
      "Charisme": 10
    },
    "effect": "Chaque tour : perd 1 Charisme et gagne +2 dans une statistique aléatoire.",
    "ability": "turnCharismaMinus1Random2",
    "renderArt": "assets/card_renders/rare_catcheurs_georges_chevalier.png",
    "musicId": "georges_chevalier"
  },
  {
    "key": "rare_catcheurs_griff",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Griff",
    "stats": {
      "Force": 5,
      "Vitesse": 7,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Si un objet lui est équipé : +2 Vitesse.",
    "ability": "objectOwnedSpeed2",
    "renderArt": "assets/card_renders/rare_catcheurs_griff.png"
  },
  {
    "key": "rare_catcheurs_hedi_silver",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Hedi Silver",
    "stats": {
      "Force": 5,
      "Vitesse": 7,
      "Technique": 4,
      "Charisme": 8
    },
    "effect": "Une fois par round : jouez à pierre-feuille-ciseaux avec votre adversaire avant la roulette. Si vous gagnez, vous gagnez +1 dans toutes vos statistiques pendant ce round.",
    "ability": "roundRpsAll1",
    "renderArt": "assets/card_renders/rare_catcheurs_hedi_silver.png"
  },
  {
    "key": "rare_catcheurs_heracles",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Héraclès",
    "stats": {
      "Force": 10,
      "Vitesse": 4,
      "Technique": 5,
      "Charisme": 5
    },
    "effect": "À l'arrivée : choisissez un bonus dans le deck et ajoutez-le à votre main.",
    "ability": "tutorManagerFromDeck",
    "renderArt": "assets/card_renders/rare_catcheurs_heracles.png"
  },
  {
    "key": "rare_catcheurs_jafar_jordan",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Jafar Jordan",
    "stats": {
      "Force": 6,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Round 1 : +2 Technique et +2 Charisme.",
    "renderArt": "assets/card_renders/rare_catcheurs_jafar_jordan.png",
    "musicId": "jafar_jordan",
    "ability": "firstRoundCharTech2"
  },
  {
    "key": "rare_catcheurs_jaydon_ross",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Jaydon Ross",
    "stats": {
      "Force": 3,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 9
    },
    "effect": "Si ce catcheur perd son premier round, le catcheur suivant gagne +1 en Vitesse sur son premier round",
    "ability": "nextSpeedOnFirstLoss1",
    "renderArt": "assets/card_renders/rare_catcheurs_jaydon_ross.png",
    "musicId": "jaydon_ross"
  },
  {
    "key": "rare_catcheurs_jet_kid",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Jet Kid",
    "stats": {
      "Force": 4,
      "Vitesse": 9,
      "Technique": 7,
      "Charisme": 4
    },
    "effect": "Sur son premier round, la roulette a 25% de chance de tomber sur Vitesse.",
    "ability": "speedWheel25",
    "renderArt": "assets/card_renders/rare_catcheurs_jet_kid.png",
    "musicId": "jet_kid"
  },
  {
    "key": "rare_catcheurs_joe_cobra",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Joe Cobra",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "Apparition : choisissez une statistique adverse. Le catcheur adverse perd 1 point dans cette statistique.",
    "renderArt": "assets/card_renders/rare_catcheurs_joe_cobra.png",
    "musicId": "joe_cobra",
    "ability": "entryEnemyStatChoiceMinus1"
  },
  {
    "key": "rare_catcheurs_john_gage",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "John Gage",
    "stats": {
      "Force": 8,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Apparition : Si vous avez plus de catcheurs que votre adversaire au vestiaire, gagnez 5 points aléatoirement sur vos statistiques.",
    "renderArt": "assets/card_renders/rare_catcheurs_john_gage.png",
    "musicId": "john_gage",
    "ability": "entryRandomStats5IfMoreWrestlersGrave"
  },
  {
    "key": "rare_catcheurs_jose_moreno",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Jose Moreno",
    "stats": {
      "Force": 4,
      "Vitesse": 9,
      "Technique": 4,
      "Charisme": 7
    },
    "effect": "Premier tour : votre adversaire envoie la carte au-dessus de son deck au vestiaire.",
    "ability": "firstRoundOpponentMill1",
    "musicId": "jose_moreno",
    "renderArt": "assets/card_renders/rare_catcheurs_jose_moreno.png"
  },
  {
    "key": "rare_catcheurs_julius_trajan",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Julius Trajan",
    "stats": {
      "Force": 6,
      "Vitesse": 6,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Apparition : choisissez The World, Drix, Kyle Hoxton ou Saitovic dans votre deck et ajoutez cette carte à votre main.",
    "renderArt": "assets/card_renders/rare_catcheurs_julius_trajan.png",
    "musicId": "julius_trajan",
    "ability": "entryRecoverFactionDeck"
  },
  {
    "key": "rare_catcheurs_kev_lagadec",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Kev Lagadec",
    "stats": {
      "Force": 5,
      "Vitesse": 7,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Si une carte bonus ou objet, de rareté \"rare\" maximum, lui est équipée, doublez son effet",
    "renderArt": "assets/card_renders/rare_catcheurs_kev_lagadec.png",
    "musicId": "kev_lagadec",
    "ability": "doubleEquippedSupportUpToRare"
  },
  {
    "key": "rare_catcheurs_kevin_avanti",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Kevin Avanti",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Si vous jouez en second : +2 Technique et +2 Charisme.",
    "renderArt": "assets/card_renders/rare_catcheurs_kevin_avanti.png",
    "musicId": "kevin_avanti",
    "ability": "secondPlayerTechniqueCharisma2"
  },
  {
    "key": "rare_catcheurs_kevin_valdez",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Kevin Valdez",
    "stats": {
      "Force": 9,
      "Vitesse": 4,
      "Technique": 4,
      "Charisme": 7
    },
    "effect": "Round 1 : +1 Technique et +1 Vitesse.",
    "ability": "firstRoundSpeedTechnique1",
    "renderArt": "assets/card_renders/rare_catcheurs_kevin_valdez.png",
    "musicId": "kevin_valdez"
  },
  {
    "key": "rare_catcheurs_koro",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Koro",
    "stats": {
      "Force": 4,
      "Vitesse": 8,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Apparition : Piochez une carte.",
    "renderArt": "assets/card_renders/rare_catcheurs_koro.png",
    "musicId": "koro",
    "ability": "drawOnEntry1"
  },
  {
    "key": "rare_catcheurs_kyle_hoxton",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Kyle Hoxton",
    "stats": {
      "Force": 6,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 6
    },
    "effect": "Chaque tour, gagne +2 dans une stat aléatoire.",
    "ability": "turnCatRandom2",
    "renderArt": "assets/card_renders/rare_catcheurs_kyle_hoxton.png",
    "musicId": "kyle_hoxton"
  },
  {
    "key": "rare_catcheurs_kyler_o_connor",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Kyler O'Connor",
    "stats": {
      "Force": 8,
      "Vitesse": 4,
      "Technique": 4,
      "Charisme": 8
    },
    "effect": "Insensible aux effets des autres cartes.",
    "ability": "immuneOtherCardEffects",
    "renderArt": "assets/card_renders/rare_catcheurs_kyler_o_connor.png",
    "musicId": "kyler_o_connor"
  },
  {
    "key": "rare_catcheurs_leon",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Léon",
    "stats": {
      "Force": 8,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "À l'arrivée : récupérez un objet depuis votre vestiaire.",
    "ability": "recoverObjectGrave",
    "musicId": "leon",
    "renderArt": "assets/card_renders/rare_catcheurs_leon.png"
  },
  {
    "key": "rare_catcheurs_lior_divine",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Lior Divine",
    "stats": {
      "Force": 3,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "Apparition : choisissez une carte Bonus ou Objet dans votre vestiaire et posez-la directement sur le terrain.",
    "renderArt": "assets/card_renders/rare_catcheurs_lior_divine.png",
    "musicId": "lior_divine",
    "ability": "entryPlaySupportFromGrave"
  },
  {
    "key": "rare_catcheurs_lucas_menil",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Lucas Menil",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Chaque tour : +1 dans une stat aléatoire, cumulable 5 fois.",
    "ability": "turnCatRandomPermanent1Max5",
    "musicId": "lucas_menil",
    "renderArt": "assets/card_renders/rare_catcheurs_lucas_menil.png"
  },
  {
    "key": "rare_catcheurs_lucas_thoumazet",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Lucas Thoumazet",
    "stats": {
      "Force": 7,
      "Vitesse": 6,
      "Technique": 5,
      "Charisme": 6
    },
    "effect": "Tour 1 : + 1 en Force, Charisme, et en Vitesse",
    "renderArt": "assets/card_renders/rare_catcheurs_lucas_thoumazet.png",
    "musicId": "lucas_thoumazet",
    "ability": "firstRoundForceSpeedCharisma1"
  },
  {
    "key": "rare_catcheurs_lux_strahl",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Lux Strahl",
    "stats": {
      "Force": 8,
      "Vitesse": 5,
      "Technique": 4,
      "Charisme": 7
    },
    "effect": "Chaque tour : l'adversaire défausse 1 carte.",
    "ability": "turnOpponentDiscard1",
    "renderArt": "assets/card_renders/rare_catcheurs_lux_strahl.png"
  },
  {
    "key": "rare_catcheurs_maffa",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Maffa",
    "stats": {
      "Force": 10,
      "Vitesse": 4,
      "Technique": 5,
      "Charisme": 5
    },
    "effect": "Apparition : Prochain tombé +20",
    "renderArt": "assets/card_renders/rare_catcheurs_maffa.png",
    "musicId": "maffa",
    "ability": "entryPinBonus20"
  },
  {
    "key": "rare_catcheurs_marcus_jaw",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Marcus Jaw",
    "stats": {
      "Force": 3,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 10
    },
    "effect": "Victoire : gagnez un tag (max : 2)",
    "renderArt": "assets/card_renders/rare_catcheurs_marcus_jaw.png",
    "musicId": "marcus_jaw",
    "ability": "winTag1Max2"
  },
  {
    "key": "rare_catcheurs_mareck",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Mareck",
    "stats": {
      "Force": 7,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Apparition : Récupérez une carte de votre vestiaire. et votre adversaire défausse aléatoirement une carte.",
    "renderArt": "assets/card_renders/rare_catcheurs_mareck.png",
    "musicId": "mareck",
    "ability": "recoverGraveDiscard1"
  },
  {
    "key": "rare_catcheurs_matheo_navarro",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Matheo Navarro",
    "stats": {
      "Force": 4,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "S'il est joué au premier round : +3 Vitesse.",
    "ability": "firstRoundSpeed3",
    "musicId": "matheo_navarro",
    "renderArt": "assets/card_renders/rare_catcheurs_matheo_navarro.png"
  },
  {
    "key": "rare_catcheurs_max_corleone",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Max Corleone",
    "stats": {
      "Force": 7,
      "Vitesse": 6,
      "Technique": 5,
      "Charisme": 6
    },
    "effect": "S'il possède un bonus : +1 Technique, Force et Vitesse.",
    "ability": "managerOwnedTechForceSpeed1",
    "renderArt": "assets/card_renders/rare_catcheurs_max_corleone.png",
    "musicId": "max_corleone"
  },
  {
    "key": "rare_catcheurs_maxime_cuadrado",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Maxime Cuadrado",
    "stats": {
      "Force": 5,
      "Vitesse": 5,
      "Technique": 5,
      "Charisme": 9
    },
    "effect": "Adversaire à 2 KO : tombé +20.",
    "ability": "pinBonus",
    "renderArt": "assets/card_renders/rare_catcheurs_maxime_cuadrado.png",
    "musicId": "maxime_cuadrado"
  },
  {
    "key": "rare_catcheurs_melusine",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Melusine",
    "stats": {
      "Force": 10,
      "Vitesse": 1,
      "Technique": 4,
      "Charisme": 9
    },
    "effect": "Apparition : Gagnez +1 de Vitesse et +1 de Technique par carte \"Melusine\" ou \"Melusine Aconit\" dans votre vestiaire.",
    "renderArt": "assets/card_renders/rare_catcheurs_melusine.png",
    "musicId": "melusine",
    "ability": "entryMelusineGraveSpeedTechnique1Each"
  },
  {
    "key": "rare_catcheurs_nilsn",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Nils'N",
    "stats": {
      "Force": 4,
      "Vitesse": 8,
      "Technique": 5,
      "Charisme": 7
    },
    "effect": "Premier round : +2 Vitesse.",
    "ability": "firstRoundSpeed2",
    "renderArt": "assets/card_renders/rare_catcheurs_nilsn.png",
    "musicId": "nilsn"
  },
  {
    "key": "rare_catcheurs_osvaldo",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Osvaldo",
    "stats": {
      "Force": 5,
      "Vitesse": 7,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Premier round : +1 Vitesse et +1 Force.",
    "ability": "firstRoundForceSpeed1",
    "musicId": "osvaldo",
    "renderArt": "assets/card_renders/rare_catcheurs_osvaldo.png"
  },
  {
    "key": "rare_catcheurs_paul_meunier",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Paul Meunier",
    "stats": {
      "Force": 6,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 6
    },
    "effect": "Une fois par match : relancez la roulette.",
    "ability": "rerollStat",
    "renderArt": "assets/card_renders/rare_catcheurs_paul_meunier.png",
    "musicId": "paul_meunier"
  },
  {
    "key": "rare_catcheurs_pauline",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Pauline",
    "stats": {
      "Force": 3,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "Si cette carte est équipé d'une carte objet : Choisissez une stat et obtenez +2 sur cette stat.",
    "renderArt": "assets/card_renders/rare_catcheurs_pauline.png",
    "musicId": "pauline",
    "ability": "objectOwnedStatChoice2"
  },
  {
    "key": "rare_catcheurs_queen_phoenixia",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Queen Phoenixia",
    "stats": {
      "Force": 5,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Apparition : Récupérez une carte bonus depuis votre deck.",
    "renderArt": "assets/card_renders/rare_catcheurs_queen_phoenixia.png",
    "musicId": "queen_phoenixia",
    "ability": "recoverBonusDeck"
  },
  {
    "key": "rare_catcheurs_r_man",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "R-MAN",
    "stats": {
      "Force": 5,
      "Vitesse": 3,
      "Technique": 9,
      "Charisme": 7
    },
    "effect": "Une fois par match : +1 à toutes les stats du catcheur suivant.",
    "ability": "nextEntryAll1",
    "renderArt": "assets/card_renders/rare_catcheurs_r_man.png",
    "musicId": "r_man"
  },
  {
    "key": "rare_catcheurs_rafael_belmont",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Rafael BELMONT",
    "stats": {
      "Force": 7,
      "Vitesse": 3,
      "Technique": 7,
      "Charisme": 7
    },
    "effect": "Apparition : Si vous perdez, vous pouvez défaussez une carte. Si vous le faites, relancez la roulette.",
    "renderArt": "assets/card_renders/rare_catcheurs_rafael_belmont.png",
    "musicId": "rafael_belmont",
    "ability": "lossDiscardReroll"
  },
  {
    "key": "rare_catcheurs_rayen_gurzil",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Rayen Gurzil",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 5,
      "Charisme": 7
    },
    "effect": "Round 2 : +3 dans la statistique du duel.",
    "ability": "round2ActiveStat3",
    "renderArt": "assets/card_renders/rare_catcheurs_rayen_gurzil.png",
    "musicId": "rayen_gurzil"
  },
  {
    "key": "rare_catcheurs_rocky_j",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Rocky J",
    "stats": {
      "Force": 7,
      "Vitesse": 6,
      "Technique": 5,
      "Charisme": 6
    },
    "effect": "Round 2 : + 1 en Force, en Vitesse et en Charisme",
    "renderArt": "assets/card_renders/rare_catcheurs_rocky_j.png",
    "musicId": "rocky_j",
    "ability": "round2ForceSpeedCharisma1"
  },
  {
    "key": "rare_catcheurs_romain_lestrange",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Romain Lestrange",
    "stats": {
      "Force": 8,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Si vous jouez en second : +1 Force et +1 Charisme.",
    "renderArt": "assets/card_renders/rare_catcheurs_romain_lestrange.png",
    "musicId": "romain_lestrange",
    "ability": "secondPlayerForceCharisma1"
  },
  {
    "key": "rare_catcheurs_rukasu",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "RUKASU",
    "stats": {
      "Force": 6,
      "Vitesse": 6,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "S'il perd : -2 Technique adverse.",
    "ability": "lossEnemyTechniqueMinus2",
    "renderArt": "assets/card_renders/rare_catcheurs_rukasu.png",
    "musicId": "rukasu"
  },
  {
    "key": "rare_catcheurs_ryu_kaizaru",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Ryu Kaizaru",
    "stats": {
      "Force": 4,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Round 1 : +2 Technique et +1 Vitesse.",
    "renderArt": "assets/card_renders/rare_catcheurs_ryu_kaizaru.png",
    "musicId": "ryu_kaizaru",
    "ability": "firstRoundSpeed1Technique2"
  },
  {
    "key": "rare_catcheurs_s_m_s",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "S.M.S",
    "stats": {
      "Force": 2,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 10
    },
    "effect": "Une fois par match, apparition : Regagnez deux tag.",
    "renderArt": "assets/card_renders/rare_catcheurs_s_m_s.png",
    "musicId": "s_m_s",
    "ability": "smsRecoverTags2"
  },
  {
    "key": "rare_catcheurs_saitovic",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Saitovic",
    "stats": {
      "Force": 4,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "Apparition : Récupérez une carte de votre vestiaire.",
    "renderArt": "assets/card_renders/rare_catcheurs_saitovic.png",
    "musicId": "saitovic",
    "ability": "recoverGrave"
  },
  {
    "key": "rare_catcheurs_shawn_olsen",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Shawn Olsen",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 4,
      "Charisme": 9
    },
    "effect": "1x/match : annule sa 1re défaite.",
    "ability": "firstLossDeck",
    "renderArt": "assets/card_renders/rare_catcheurs_shawn_olsen.png",
    "musicId": "shawn_olsen"
  },
  {
    "key": "rare_catcheurs_stan_corey",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Stan Corey",
    "stats": {
      "Force": 5,
      "Vitesse": 6,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Si vous jouez en second : +2 Technique.",
    "renderArt": "assets/card_renders/rare_catcheurs_stan_corey.png",
    "musicId": "stan_corey",
    "ability": "secondPlayerTechnique2"
  },
  {
    "key": "rare_catcheurs_the_butcher_zerk",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "The Butcher Zerk",
    "stats": {
      "Force": 10,
      "Vitesse": 2,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Chaque tour, si Dan Nocas est en main : +2 Technique et +2 Vitesse.",
    "ability": "revealDanEachRoundTechSpeed2",
    "musicId": "the_butcher_zerk",
    "renderArt": "assets/card_renders/rare_catcheurs_the_butcher_zerk.png"
  },
  {
    "key": "rare_catcheurs_thomas_sabia",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Thomas Sabia",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Apparition : Votre adversaire doit vous montrer sa main.",
    "renderArt": "assets/card_renders/rare_catcheurs_thomas_sabia.png",
    "musicId": "thomas_sabia",
    "ability": "revealOpponentHand"
  },
  {
    "key": "rare_catcheurs_tlb",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "TLB",
    "stats": {
      "Force": 6,
      "Vitesse": 9,
      "Technique": 3,
      "Charisme": 6
    },
    "effect": "S'il remporte un combat, le prochaine catcheur apparaît avec -2 Vitesse.",
    "renderArt": "assets/card_renders/rare_catcheurs_tlb.png",
    "musicId": "tlb",
    "ability": "winNextEnemySpeedMinus2"
  },
  {
    "key": "rare_catcheurs_tom_evans",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Tom Evans",
    "stats": {
      "Force": 7,
      "Vitesse": 8,
      "Technique": 5,
      "Charisme": 4
    },
    "effect": "Apparition : récupérez un Jaydon Ross ou un Fenrir Strom depuis votre deck ou vestiaire.",
    "ability": "recoverJaydonOrFenrir",
    "musicId": "tom_evans",
    "renderArt": "assets/card_renders/rare_catcheurs_tom_evans.png"
  },
  {
    "key": "rare_catcheurs_trevor_mayden",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Trevor Mayden",
    "stats": {
      "Force": 8,
      "Vitesse": 6,
      "Technique": 3,
      "Charisme": 7
    },
    "effect": "Une fois par tour, Révélez Charlie Bergson dans votre main : + 1 force et + 20 tombé",
    "ability": "revealCharlieEachRoundForcePin",
    "renderArt": "assets/card_renders/rare_catcheurs_trevor_mayden.png",
    "musicId": "trevor_mayden"
  },
  {
    "key": "rare_catcheurs_tyson_briggs",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Tyson Briggs",
    "stats": {
      "Force": 8,
      "Vitesse": 5,
      "Technique": 4,
      "Charisme": 7
    },
    "effect": "S'il gagne son premier duel : +1 dans toutes les stats.",
    "ability": "firstWinAll1",
    "renderArt": "assets/card_renders/rare_catcheurs_tyson_briggs.png",
    "musicId": "tyson_briggs"
  },
  {
    "key": "rare_catcheurs_yann_skoric",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Yann Skoric",
    "stats": {
      "Force": 5,
      "Vitesse": 6,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "Apparition : Piochez 1 carte.",
    "renderArt": "assets/card_renders/rare_catcheurs_yann_skoric.png",
    "musicId": "yann_skoric",
    "ability": "drawOnEntry1"
  },
  {
    "key": "rare_catcheurs_zaeken",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Zaeken",
    "stats": {
      "Force": 4,
      "Vitesse": 4,
      "Technique": 10,
      "Charisme": 6
    },
    "effect": "Apparition : Piochez une carte.",
    "ability": "drawOnEntry1",
    "renderArt": "assets/card_renders/rare_catcheurs_zaeken.png",
    "musicId": "zaeken"
  },
  {
    "key": "standard_catcheurs_alex_ezio",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Alex Ezio",
    "stats": {
      "Force": 6,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_alex_ezio.png",
    "musicId": "alex_ezio"
  },
  {
    "key": "standard_catcheurs_angelo_folena",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Angelo Folena",
    "stats": {
      "Force": 7,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_angelo_folena.png",
    "musicId": "angelo_folena"
  },
  {
    "key": "standard_catcheurs_ben_damage",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Ben Damage",
    "stats": {
      "Force": 8,
      "Vitesse": 3,
      "Technique": 4,
      "Charisme": 9
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_ben_damage.png",
    "musicId": "ben_damage"
  },
  {
    "key": "standard_catcheurs_black_sam",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Black Sam",
    "stats": {
      "Force": 9,
      "Vitesse": 3,
      "Technique": 5,
      "Charisme": 7
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_black_sam.png",
    "musicId": "black_sam"
  },
  {
    "key": "standard_catcheurs_boume",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Boumé",
    "stats": {
      "Force": 3,
      "Vitesse": 5,
      "Technique": 10,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_boume.png"
  },
  {
    "key": "standard_catcheurs_car_crash_gonzo",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Car Crash Gonzo",
    "stats": {
      "Force": 4,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_car_crash_gonzo.png",
    "musicId": "car_crash_gonzo"
  },
  {
    "key": "standard_catcheurs_christophe_cassagne",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Christophe Cassagne",
    "stats": {
      "Force": 9,
      "Vitesse": 2,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_christophe_cassagne.png",
    "musicId": "christophe_cassagne"
  },
  {
    "key": "standard_catcheurs_dario_murro",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Dario Murro",
    "stats": {
      "Force": 8,
      "Vitesse": 6,
      "Technique": 5,
      "Charisme": 5
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_dario_murro.png"
  },
  {
    "key": "standard_catcheurs_delacroix",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Delacroix",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_delacroix.png",
    "musicId": "delacroix"
  },
  {
    "key": "standard_catcheurs_dirty_dau_si",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Dirty Dau Si",
    "stats": {
      "Force": 6,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 7
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_dirty_dau_si.png",
    "musicId": "dirty_dau_si"
  },
  {
    "key": "standard_catcheurs_dorian_garcia",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Dorian Garcia",
    "stats": {
      "Force": 4,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_dorian_garcia.png",
    "musicId": "dorian_garcia"
  },
  {
    "key": "standard_catcheurs_drix",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Drix",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 8,
      "Charisme": 5
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_drix.png",
    "musicId": "drix"
  },
  {
    "key": "standard_catcheurs_el_amnesico",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "El Amnesico",
    "stats": {
      "Force": 4,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "musicId": "el_amnesico",
    "renderArt": "assets/card_renders/standard_catcheurs_el_amnesico.png"
  },
  {
    "key": "standard_catcheurs_elionis",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Elionis",
    "stats": {
      "Force": 8,
      "Vitesse": 3,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_elionis.png",
    "musicId": "elionis"
  },
  {
    "key": "standard_catcheurs_erik_inoa",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Erik Inoa",
    "stats": {
      "Force": 6,
      "Vitesse": 3,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_erik_inoa.png"
  },
  {
    "key": "standard_catcheurs_ethan_riley",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Ethan Riley",
    "stats": {
      "Force": 8,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 5
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_ethan_riley.png",
    "musicId": "ethan_riley"
  },
  {
    "key": "standard_catcheurs_fenrir_strom",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Fenrir Strom",
    "stats": {
      "Force": 8,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 4
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_fenrir_strom.png",
    "musicId": "fenrir_strom"
  },
  {
    "key": "standard_catcheurs_hedi_silver",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Hedi Silver",
    "stats": {
      "Force": 5,
      "Vitesse": 7,
      "Technique": 4,
      "Charisme": 8
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_hedi_silver.png"
  },
  {
    "key": "standard_catcheurs_jafar_jordan",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Jafar Jordan",
    "stats": {
      "Force": 6,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_jafar_jordan.png",
    "musicId": "jafar_jordan"
  },
  {
    "key": "standard_catcheurs_jaydon_ross",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Jaydon Ross",
    "stats": {
      "Force": 3,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 9
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_jaydon_ross.png",
    "musicId": "jaydon_ross"
  },
  {
    "key": "standard_catcheurs_jet_kid",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Jet Kid",
    "stats": {
      "Force": 4,
      "Vitesse": 9,
      "Technique": 7,
      "Charisme": 4
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_jet_kid.png",
    "musicId": "jet_kid"
  },
  {
    "key": "standard_catcheurs_jey_kill",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Jey Kill",
    "stats": {
      "Force": 7,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_jey_kill.png",
    "musicId": "jey_kill"
  },
  {
    "key": "standard_catcheurs_joe_cobra",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Joe Cobra",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 5,
      "Charisme": 8
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_joe_cobra.png",
    "musicId": "joe_cobra"
  },
  {
    "key": "standard_catcheurs_kevin_avanti",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Kevin Avanti",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_kevin_avanti.png",
    "musicId": "kevin_avanti"
  },
  {
    "key": "standard_catcheurs_kyle_hoxton",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Kyle Hoxton",
    "stats": {
      "Force": 6,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_kyle_hoxton.png",
    "musicId": "kyle_hoxton"
  },
  {
    "key": "standard_catcheurs_lior_divine",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Lior Divine",
    "stats": {
      "Force": 3,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_lior_divine.png",
    "musicId": "lior_divine"
  },
  {
    "key": "standard_catcheurs_lucas_menil",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Lucas Menil",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "musicId": "lucas_menil",
    "renderArt": "assets/card_renders/standard_catcheurs_lucas_menil.png"
  },
  {
    "key": "standard_catcheurs_luke_kane",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Luke Kane",
    "stats": {
      "Force": 9,
      "Vitesse": 7,
      "Technique": 2,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_luke_kane.png",
    "musicId": "luke_kane"
  },
  {
    "key": "standard_catcheurs_lux_strahl",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Lux Strahl",
    "stats": {
      "Force": 8,
      "Vitesse": 5,
      "Technique": 4,
      "Charisme": 7
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_lux_strahl.png"
  },
  {
    "key": "standard_catcheurs_maffa",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Maffa",
    "stats": {
      "Force": 10,
      "Vitesse": 4,
      "Technique": 5,
      "Charisme": 5
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_maffa.png",
    "musicId": "maffa"
  },
  {
    "key": "standard_catcheurs_max_corleone",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Max Corleone",
    "stats": {
      "Force": 7,
      "Vitesse": 6,
      "Technique": 5,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_max_corleone.png",
    "musicId": "max_corleone"
  },
  {
    "key": "standard_catcheurs_maxime_cuadrado",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Maxime Cuadrado",
    "stats": {
      "Force": 5,
      "Vitesse": 5,
      "Technique": 5,
      "Charisme": 9
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_maxime_cuadrado.png",
    "musicId": "maxime_cuadrado"
  },
  {
    "key": "standard_catcheurs_melusine_aconit",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Melusine Aconit",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_melusine_aconit.png",
    "musicId": "melusine_aconit"
  },
  {
    "key": "standard_catcheurs_nilsn",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Nils'N",
    "stats": {
      "Force": 4,
      "Vitesse": 8,
      "Technique": 5,
      "Charisme": 7
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_nilsn.png",
    "musicId": "nilsn"
  },
  {
    "key": "standard_catcheurs_nocif",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Nocif",
    "stats": {
      "Force": 4,
      "Vitesse": 9,
      "Technique": 4,
      "Charisme": 7
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_nocif.png",
    "musicId": "nocif"
  },
  {
    "key": "standard_catcheurs_osvaldo",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Osvaldo",
    "stats": {
      "Force": 5,
      "Vitesse": 7,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Aucun effet.",
    "musicId": "osvaldo",
    "renderArt": "assets/card_renders/standard_catcheurs_osvaldo.png"
  },
  {
    "key": "standard_catcheurs_paul_meunier",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Paul Meunier",
    "stats": {
      "Force": 6,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_paul_meunier.png",
    "musicId": "paul_meunier"
  },
  {
    "key": "standard_catcheurs_r_man",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "R-MAN",
    "stats": {
      "Force": 5,
      "Vitesse": 3,
      "Technique": 9,
      "Charisme": 7
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_r_man.png",
    "musicId": "r_man"
  },
  {
    "key": "standard_catcheurs_rocky_j",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Rocky J",
    "stats": {
      "Force": 7,
      "Vitesse": 6,
      "Technique": 5,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_rocky_j.png",
    "musicId": "rocky_j"
  },
  {
    "key": "standard_catcheurs_romain_lestrange",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Romain Lestrange",
    "stats": {
      "Force": 8,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_romain_lestrange.png",
    "musicId": "romain_lestrange"
  },
  {
    "key": "standard_catcheurs_rukasu",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "RUKASU",
    "stats": {
      "Force": 6,
      "Vitesse": 6,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_rukasu.png",
    "musicId": "rukasu"
  },
  {
    "key": "standard_catcheurs_shawn_olsen",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Shawn Olsen",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 4,
      "Charisme": 9
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_shawn_olsen.png",
    "musicId": "shawn_olsen"
  },
  {
    "key": "standard_catcheurs_stan_corey",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Stan Corey",
    "stats": {
      "Force": 5,
      "Vitesse": 6,
      "Technique": 7,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_stan_corey.png",
    "musicId": "stan_corey"
  },
  {
    "key": "standard_catcheurs_terry_robinson",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Terry Robinson",
    "stats": {
      "Force": 6,
      "Vitesse": 9,
      "Technique": 5,
      "Charisme": 4
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_terry_robinson.png",
    "musicId": "terry_robinson"
  },
  {
    "key": "standard_catcheurs_the_butcher_zerk",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "The Butcher Zerk",
    "stats": {
      "Force": 10,
      "Vitesse": 2,
      "Technique": 7,
      "Charisme": 5
    },
    "effect": "Aucun effet.",
    "musicId": "the_butcher_zerk",
    "renderArt": "assets/card_renders/standard_catcheurs_the_butcher_zerk.png"
  },
  {
    "key": "standard_catcheurs_tom_desavoy",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Tom Desavoy",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 4,
      "Charisme": 9
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_tom_desavoy.png",
    "musicId": "tom_desavoy"
  },
  {
    "key": "standard_catcheurs_tom_evans",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Tom Evans",
    "stats": {
      "Force": 7,
      "Vitesse": 8,
      "Technique": 5,
      "Charisme": 4
    },
    "effect": "Aucun effet.",
    "musicId": "tom_evans",
    "renderArt": "assets/card_renders/standard_catcheurs_tom_evans.png"
  },
  {
    "key": "standard_catcheurs_zaeken",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Zaeken",
    "stats": {
      "Force": 4,
      "Vitesse": 4,
      "Technique": 10,
      "Charisme": 6
    },
    "effect": "Aucun effet.",
    "renderArt": "assets/card_renders/standard_catcheurs_zaeken.png",
    "musicId": "zaeken"
  },
  {
    "key": "ultime_catcheurs_heddi_karaoui",
    "type": "Catcheur",
    "rarity": "Ultime",
    "name": "Heddi Karaoui",
    "stats": {
      "Force": 7,
      "Vitesse": 4,
      "Technique": 10,
      "Charisme": 7
    },
    "effect": "Tant que cette carte est sur le terrain, 75% de chance en plus que la roulette s'arrete sur Technique.",
    "ability": "techniqueWheel75",
    "musicId": "heddi_karaoui",
    "renderArt": "assets/card_renders/ultime_catcheurs_heddi_karaoui.png"
  },
  {
    "key": "ultime_catcheurs_marc_sebire",
    "type": "Catcheur",
    "rarity": "Ultime",
    "name": "Marc Sebire",
    "stats": {
      "Force": 5,
      "Vitesse": 8,
      "Technique": 7,
      "Charisme": 8
    },
    "effect": "Apparition : Si vous perdez, vous pouvez défaussez une carte. Si vous le faites, relancez la roulette.",
    "renderArt": "assets/card_renders/ultime_catcheurs_marc_sebire.png",
    "musicId": "marc_sebire",
    "ability": "lossDiscardReroll"
  },
  {
    "key": "ultime_catcheurs_mbm",
    "type": "Catcheur",
    "rarity": "Ultime",
    "name": "MBM",
    "stats": {
      "Force": 3,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 9
    },
    "effect": "Apparition : Défaussez un nombre de carte (max : 3), cette carte gagne +2 points dans une statistique aléatoire par carte défaussée.",
    "renderArt": "assets/card_renders/ultime_catcheurs_mbm.png",
    "musicId": "mbm",
    "ability": "entryDiscardUpTo3RandomStat2"
  },
  {
    "key": "ultime_catcheurs_princesse_lauriana",
    "type": "Catcheur",
    "rarity": "Ultime",
    "name": "Princesse Lauriana",
    "stats": {
      "Force": 9,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 8
    },
    "effect": "Apparition : piochez jusqu'à avoir 6 cartes en main. Gagnez un point aléatoire par carte bonus tirée par cet effet.",
    "ability": "drawToSixBonusStats",
    "musicId": "princesse_lauriana",
    "renderArt": "assets/card_renders/ultime_catcheurs_princesse_lauriana.png"
  },
  {
    "key": "ultime_catcheurs_tom_la_ruffa",
    "type": "Catcheur",
    "rarity": "Ultime",
    "name": "Tom La Ruffa",
    "stats": {
      "Force": 6,
      "Vitesse": 5,
      "Technique": 8,
      "Charisme": 9
    },
    "effect": "Une fois par partie, lorsqu'il est vaincu, Tom La Ruffa retourne immédiatement sur le ring avec +3 Force et +3 Vitesse.",
    "ability": "bossSecondWind",
    "renderArt": "assets/card_renders/ultime_catcheurs_tom_la_ruffa.png",
    "musicId": "tom_la_ruffa"
  },
  {
    "key": "legende_managers_artemis",
    "type": "Manager",
    "rarity": "Legende",
    "name": "Artemis",
    "stats": {},
    "effect": "Lorsque Artémis est sur le terrain, l'effet des catcheurs adverses est annulé.",
    "renderArt": "assets/card_renders/legende_managers_artemis.png",
    "ability": "cancelOpponentWrestlerEffects"
  },
  {
    "key": "legende_managers_don_alias",
    "type": "Manager",
    "rarity": "Legende",
    "name": "DON ALIAS",
    "stats": {},
    "effect": "Chaque tour : 30% de chance de gagner un point de stat aléatoire de manière permanente.",
    "ability": "turnRandomPermanent30",
    "renderArt": "assets/card_renders/legende_managers_don_alias.png"
  },
  {
    "key": "legende_managers_loic_bloodykilt",
    "type": "Manager",
    "rarity": "Legende",
    "name": "Loïc BLOODYKILT",
    "stats": {},
    "effect": "Premier tour : +1 dans toutes les statistiques.",
    "ability": "mAll1",
    "renderArt": "assets/card_renders/legende_managers_loic_bloodykilt.png"
  },
  {
    "key": "legende_managers_mr_ringsider",
    "type": "Manager",
    "rarity": "Legende",
    "name": "MR Ringsider",
    "stats": {},
    "effect": "Une fois par tour, vous pouvez récupérer deux cartes dans votre vestiaire. Si vous le faites, perdez un TAG.",
    "renderArt": "assets/card_renders/legende_managers_mr_ringsider.png",
    "ability": "ringsiderRecover2LoseTag"
  },
  {
    "key": "legende_managers_r_man",
    "type": "Manager",
    "rarity": "Legende",
    "name": "R-MAN",
    "stats": {},
    "effect": "Si 3 catcheurs ou plus dans le vestiaire : +2 à toutes les stats.",
    "ability": "mAll2IfGrave3",
    "renderArt": "assets/card_renders/legende_managers_r_man.png",
    "musicId": "r_man"
  },
  {
    "key": "legende_managers_tommy_rauzy",
    "type": "Manager",
    "rarity": "Legende",
    "name": "TOMMY RAUZY",
    "stats": {},
    "effect": "Permet d'utiliser un objet deux fois supplémentaire",
    "ability": "objectExtra2",
    "renderArt": "assets/card_renders/legende_managers_tommy_rauzy.png"
  },
  {
    "key": "rare_managers_albert_roche",
    "type": "Manager",
    "rarity": "Rare",
    "name": "ALBERT ROCHE",
    "stats": {},
    "effect": "+2 Force.",
    "ability": "mForce",
    "renderArt": "assets/card_renders/rare_managers_albert_roche.png"
  },
  {
    "key": "rare_managers_damien_chevallier",
    "type": "Manager",
    "rarity": "Rare",
    "name": "Damien Chevallier",
    "stats": {},
    "effect": "Une seule fois : Permet de relancer la roulette.",
    "ability": "rerollStat",
    "renderArt": "assets/card_renders/rare_managers_damien_chevallier.png"
  },
  {
    "key": "rare_managers_don_alias",
    "type": "Manager",
    "rarity": "Rare",
    "name": "DON ALIAS",
    "stats": {},
    "effect": "Chaque tour : 20% de chance de gagner un point de stat aléatoire de manière permanente.",
    "ability": "turnRandomPermanent20",
    "renderArt": "assets/card_renders/rare_managers_don_alias.png"
  },
  {
    "key": "rare_managers_edward_minaro",
    "type": "Manager",
    "rarity": "Rare",
    "name": "Edward Minaro",
    "stats": {},
    "effect": "+2 Charisme.",
    "ability": "mCharisme",
    "renderArt": "assets/card_renders/rare_managers_edward_minaro.png"
  },
  {
    "key": "rare_managers_l_odyssee",
    "type": "Manager",
    "rarity": "Rare",
    "name": "L'Odyssée",
    "stats": {},
    "effect": "+1 en Technique et +1 en Force. Si vous jouez Charlie Bergson ou Trevor Mayden, Doublez cet effet.",
    "ability": "bonusOdysseeTechForceTeam",
    "renderArt": "assets/card_renders/rare_managers_l_odyssee.png"
  },
  {
    "key": "rare_managers_loic_bloodykilt",
    "type": "Manager",
    "rarity": "Rare",
    "name": "Loïc BLOODYKILT",
    "stats": {},
    "effect": "Premier tour : +1 dans 2 stats aléatoires.",
    "ability": "mRandom2",
    "renderArt": "assets/card_renders/rare_managers_loic_bloodykilt.png"
  },
  {
    "key": "rare_managers_lord_gideon_salvini",
    "type": "Manager",
    "rarity": "Rare",
    "name": "Lord Gidéon Salvini",
    "stats": {},
    "effect": "Une fois par tour, 40 % de chance de piocher une carte.",
    "renderArt": "assets/card_renders/rare_managers_lord_gideon_salvini.png",
    "ability": "turnDrawChance40"
  },
  {
    "key": "rare_managers_ludovic_vaillant",
    "type": "Manager",
    "rarity": "Rare",
    "name": "Ludovic Vaillant",
    "stats": {},
    "effect": "Tant qu'il est actif, jouer un bonus ou un objet force l'adversaire à défausser 1 carte.",
    "ability": "opponentDiscardOnSupport",
    "renderArt": "assets/card_renders/rare_managers_ludovic_vaillant.png"
  },
  {
    "key": "rare_managers_mr_catch",
    "type": "Manager",
    "rarity": "Rare",
    "name": "MR catch",
    "stats": {},
    "effect": "Apparition : +2 sur votre statistique la plus faible. S'il y une égalité sur plusieurs statistiques, choisissez.",
    "renderArt": "assets/card_renders/rare_managers_mr_catch.png",
    "ability": "mWeakest2Choice"
  },
  {
    "key": "rare_managers_mr_ringsider",
    "type": "Manager",
    "rarity": "Rare",
    "name": "MR Ringsider",
    "stats": {},
    "effect": "Une fois par tour, vous pouvez récupérer une carte dans votre vestiaire. Si vous le faites, perdez un TAG.",
    "renderArt": "assets/card_renders/rare_managers_mr_ringsider.png",
    "ability": "ringsiderRecover1LoseTag"
  },
  {
    "key": "rare_managers_passion_baston",
    "type": "Manager",
    "rarity": "Rare",
    "name": "Passion Baston",
    "stats": {},
    "effect": "+ 1 en Force et +1 en Charisme. Si vous jouez Black Sam ou Angelo Folena, doublez cet effet.",
    "ability": "bonusPassionForceCharTeam",
    "renderArt": "assets/card_renders/rare_managers_passion_baston.png"
  },
  {
    "key": "rare_managers_perfect_fighters_industry",
    "type": "Manager",
    "rarity": "Rare",
    "name": "Perfect Fighters Industry",
    "stats": {},
    "effect": "+ 1 en Charisme et +1 en Vitesse. Si vous jouez Ethan Riley ou Maxime Cuadrado, doublez cet effet.",
    "ability": "bonusPfiCharSpeedTeam",
    "renderArt": "assets/card_renders/rare_managers_perfect_fighters_industry.png"
  },
  {
    "key": "rare_managers_pierreluck",
    "type": "Manager",
    "rarity": "Rare",
    "name": "PierreLuck",
    "stats": {},
    "effect": "Une fois par tour, votre adversaire perd -10 tombé.",
    "renderArt": "assets/card_renders/rare_managers_pierreluck.png",
    "ability": "turnEnemyPinMinus10"
  },
  {
    "key": "rare_managers_pure_tradition",
    "type": "Manager",
    "rarity": "Rare",
    "name": "PURE TRADITION",
    "stats": {},
    "effect": "Chaque tour, piochez une carte. Si vous jouez Romain Lestrange ou Zaeken, l'effet est doublé.",
    "renderArt": "assets/card_renders/rare_managers_pure_tradition.png",
    "ability": "bonusPureTraditionDrawTeam"
  },
  {
    "key": "rare_managers_the_world",
    "type": "Manager",
    "rarity": "Rare",
    "name": "The World",
    "stats": {},
    "effect": "Chaque tour, votre adversaire défausse une carte. Si votre catcheur actif est Kyle Hoxton, Drix ou Saitovic, l'adversaire perd aussi -1 Charisme.",
    "ability": "turnOpponentDiscardWorldCharisma",
    "renderArt": "assets/card_renders/rare_managers_the_world.png"
  },
  {
    "key": "rare_managers_tommy_rauzy",
    "type": "Manager",
    "rarity": "Rare",
    "name": "TOMMY RAUZY",
    "stats": {},
    "effect": "Permet d'utiliser un objet une fois supplémentaire",
    "ability": "objectExtra1",
    "renderArt": "assets/card_renders/rare_managers_tommy_rauzy.png"
  },
  {
    "key": "rare_managers_yann_le_kersaudec",
    "type": "Manager",
    "rarity": "Rare",
    "name": "YANN LE KERSAUDEC",
    "stats": {},
    "effect": "Annule les objets adverses.",
    "ability": "cancelObjects",
    "renderArt": "assets/card_renders/rare_managers_yann_le_kersaudec.png"
  },
  {
    "key": "standard_managers_albert_roche",
    "type": "Manager",
    "rarity": "Standard",
    "name": "ALBERT ROCHE",
    "stats": {},
    "effect": "+1 Force.",
    "ability": "mForce1",
    "renderArt": "assets/card_renders/standard_managers_albert_roche.png"
  },
  {
    "key": "standard_managers_don_alias",
    "type": "Manager",
    "rarity": "Standard",
    "name": "DON ALIAS",
    "stats": {},
    "effect": "Chaque tour : 10% de chance de gagner un point de stat aléatoire de manière permanente.",
    "ability": "turnRandomPermanent10",
    "renderArt": "assets/card_renders/standard_managers_don_alias.png"
  },
  {
    "key": "standard_managers_edward_minaro",
    "type": "Manager",
    "rarity": "Standard",
    "name": "Edward Minaro",
    "stats": {},
    "effect": "+1 Charisme.",
    "ability": "mCharisme1",
    "renderArt": "assets/card_renders/standard_managers_edward_minaro.png"
  },
  {
    "key": "standard_managers_loic_bloodykilt",
    "type": "Manager",
    "rarity": "Standard",
    "name": "Loïc BLOODYKILT",
    "stats": {},
    "effect": "Premier tour : +1 dans 1 stat aléatoire.",
    "ability": "mRandom",
    "renderArt": "assets/card_renders/standard_managers_loic_bloodykilt.png"
  },
  {
    "key": "standard_managers_lord_gideon_salvini",
    "type": "Manager",
    "rarity": "Standard",
    "name": "Lord Gidéon Salvini",
    "stats": {},
    "effect": "Une fois par tour, 20 % de chance de piocher une carte.",
    "renderArt": "assets/card_renders/standard_managers_lord_gideon_salvini.png",
    "ability": "turnDrawChance20"
  },
  {
    "key": "standard_managers_mr_catch",
    "type": "Manager",
    "rarity": "Standard",
    "name": "MR catch",
    "stats": {},
    "effect": "Apparition : +1 sur votre statistique la plus faible. S'il y une égalité sur plusieurs statistiques, choisissez.",
    "renderArt": "assets/card_renders/standard_managers_mr_catch.png",
    "ability": "mWeakest1Choice"
  },
  {
    "key": "standard_managers_yann_le_kersaudec",
    "type": "Manager",
    "rarity": "Standard",
    "name": "YANN LE KERSAUDEC",
    "stats": {},
    "effect": "Annule tous les objets.",
    "ability": "cancelAllObjects",
    "renderArt": "assets/card_renders/standard_managers_yann_le_kersaudec.png"
  },
  {
    "key": "legende_objets_ceinture_de_champion",
    "type": "Objet",
    "rarity": "Legende",
    "name": "Ceinture de champion",
    "stats": {},
    "effect": "+ 3 à toutes les stats.",
    "ability": "mAll3",
    "renderArt": "assets/card_renders/legende_objets_ceinture_de_champion.png"
  },
  {
    "key": "legende_objets_malette",
    "type": "Objet",
    "rarity": "Legende",
    "name": "Malette",
    "stats": {},
    "effect": "+ 2 Charisme ou +20 Tombé.",
    "ability": "pinObject20",
    "renderArt": "assets/card_renders/legende_objets_malette.png"
  },
  {
    "key": "legende_objets_megaphone",
    "type": "Objet",
    "rarity": "Legende",
    "name": "Mégaphone",
    "stats": {},
    "effect": "Round 1 : si vous jouez en deuxième, votre adversaire défausse 3 cartes. Sinon, piochez 2 cartes.",
    "renderArt": "assets/card_renders/legende_objets_megaphone.png",
    "ability": "megaphoneRound1"
  },
  {
    "key": "legende_objets_sledgehammer",
    "type": "Objet",
    "rarity": "Legende",
    "name": "Sledgehammer",
    "stats": {},
    "effect": "+30 Tombé.",
    "renderArt": "assets/card_renders/legende_objets_sledgehammer.png",
    "ability": "pinObject30"
  },
  {
    "key": "rare_objets_batte_de_baseball",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Batte de baseball",
    "stats": {},
    "effect": "Votre adversaire défausse une carte aléatoire.",
    "renderArt": "assets/card_renders/rare_objets_batte_de_baseball.png",
    "ability": "opponentDiscardRandom1"
  },
  {
    "key": "rare_objets_caddie",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Caddie",
    "stats": {},
    "effect": "Prochain tour : +1 pioche.",
    "ability": "drawNext1",
    "renderArt": "assets/card_renders/rare_objets_caddie.png"
  },
  {
    "key": "rare_objets_camera",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Caméra",
    "stats": {},
    "effect": "Si votre catcheur perd, relancez la roulette.",
    "renderArt": "assets/card_renders/rare_objets_camera.png",
    "ability": "rerollOnLoss"
  },
  {
    "key": "rare_objets_cloche",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Cloche",
    "stats": {},
    "effect": "+1 dans deux stats aléatoires.",
    "ability": "bellRandomStats2",
    "renderArt": "assets/card_renders/rare_objets_cloche.png"
  },
  {
    "key": "rare_objets_extincteur",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Extincteur",
    "stats": {},
    "effect": "Récupérez une carte dans votre vestiaire.",
    "ability": "recoverGrave",
    "renderArt": "assets/card_renders/rare_objets_extincteur.png"
  },
  {
    "key": "rare_objets_guitare_electrique",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Guitare électrique",
    "stats": {},
    "effect": "Choisissez : +2 Force ou +2 Charisme.",
    "renderArt": "assets/card_renders/rare_objets_guitare_electrique.png",
    "ability": "objectChoiceForceCharisma2"
  },
  {
    "key": "rare_objets_micro",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Micro",
    "stats": {},
    "effect": "+2 Charisme.",
    "ability": "mCharisme",
    "renderArt": "assets/card_renders/rare_objets_micro.png"
  },
  {
    "key": "rare_objets_poing_americain",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Poing Américain",
    "stats": {},
    "effect": "Choisissez une statistique : +1 à la statistique choisie.",
    "renderArt": "assets/card_renders/rare_objets_poing_americain.png",
    "ability": "objectChoiceStat1"
  },
  {
    "key": "rare_objets_poubelle",
    "type": "Objet",
    "rarity": "Standard",
    "name": "Poubelle",
    "stats": {},
    "effect": "L’adversaire choisit une carte de sa main puis la défausse.",
    "ability": "opponentDiscard1",
    "renderArt": "assets/card_renders/rare_objets_poubelle.png"
  },
  {
    "key": "rare_objets_ringside_apparel",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Ringside Apparel",
    "stats": {},
    "effect": "+2 Charisme, -1 Vitesse.",
    "ability": "mCharisma2SpeedMinus1",
    "renderArt": "assets/card_renders/rare_objets_ringside_apparel.png"
  },
  {
    "key": "rare_objets_sachet_de_punaises",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Sachet de punaises",
    "stats": {},
    "effect": "+10 Tombé.",
    "renderArt": "assets/card_renders/rare_objets_sachet_de_punaises.png",
    "ability": "pinObject10"
  },
  {
    "key": "standard_objets_barriere",
    "type": "Objet",
    "rarity": "Standard",
    "name": "Barrière",
    "stats": {},
    "effect": "- 5 Tombé adverse.",
    "ability": "pinShield5",
    "renderArt": "assets/card_renders/standard_objets_barriere.png"
  },
  {
    "key": "standard_objets_chaise",
    "type": "Objet",
    "rarity": "Standard",
    "name": "Chaise",
    "stats": {},
    "effect": "+1 Force.",
    "ability": "mForce1",
    "renderArt": "assets/card_renders/standard_objets_chaise.png"
  },
  {
    "key": "standard_objets_echelle",
    "type": "Objet",
    "rarity": "Standard",
    "name": "Echelle",
    "stats": {},
    "effect": "+1 en Vitesse.",
    "ability": "mVitesse1",
    "renderArt": "assets/card_renders/standard_objets_echelle.png"
  },
  {
    "key": "standard_objets_livre",
    "type": "Objet",
    "rarity": "Standard",
    "name": "Livre",
    "stats": {},
    "effect": "+1 Technique.",
    "renderArt": "assets/card_renders/standard_objets_livre.png",
    "ability": "mTechnique1"
  },
  {
    "key": "standard_objets_perche_a_selfie",
    "type": "Objet",
    "rarity": "Standard",
    "name": "Perche à selfie",
    "stats": {},
    "effect": "+1 Charisme.",
    "renderArt": "assets/card_renders/standard_objets_perche_a_selfie.png",
    "ability": "mCharisme1"
  },
  {
    "key": "standard_objets_table",
    "type": "Objet",
    "rarity": "Standard",
    "name": "Table",
    "stats": {},
    "effect": "Victoire : Tombé +5.",
    "ability": "pinObject5",
    "renderArt": "assets/card_renders/standard_objets_table.png"
  },
  {
    "key": "rare_catcheurs_yacine_osmani",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Yacine Osmani",
    "stats": {
      "Force": 7,
      "Vitesse": 7,
      "Technique": 5,
      "Charisme": 5
    },
    "effect": "Tour 1 : +1 à chaque statistiques. Puis Chaque tour, perd 1 point dans une statistique et gagne un point dans une autre statistique.",
    "renderArt": "assets/card_renders/rare_catcheurs_yacine_osmani.png",
    "ability": "firstRoundAll1ThenRandomTransfer"
  },
  {
    "key": "legende_catcheurs_yacine_osmani",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Yacine Osmani",
    "stats": {
      "Force": 8,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 6
    },
    "effect": "Tour 1 : +2 à chaque statistiques. Puis Chaque tour, perd 1 point dans une statistique et gagne un point dans une autre statistique.",
    "renderArt": "assets/card_renders/legende_catcheurs_yacine_osmani.png",
    "ability": "firstRoundAll2ThenRandomTransfer"
  },
  {
    "key": "rare_catcheurs_maxxy",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Maxxy",
    "stats": {
      "Force": 3,
      "Vitesse": 7,
      "Technique": 7,
      "Charisme": 7
    },
    "effect": "Victoire : Récupérez le catcheur adverse dans votre vestiaire.",
    "renderArt": "assets/card_renders/rare_catcheurs_maxxy.png",
    "ability": "winCaptureOpponent"
  },
  {
    "key": "rare_catcheurs_the_iconic_charlie",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "The Iconic Charlie",
    "stats": {
      "Force": 4,
      "Vitesse": 8,
      "Technique": 5,
      "Charisme": 7
    },
    "effect": "Tour 1 : + 2 Technique et +2 Charisme",
    "renderArt": "assets/card_renders/rare_catcheurs_the_iconic_charlie.png",
    "ability": "firstRoundCharTech2"
  },
  {
    "key": "standard_catcheurs_agathe_aries",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "Agathe Aries",
    "stats": {
      "Force": 4,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "",
    "renderArt": "assets/card_renders/standard_catcheurs_agathe_aries.png",
    "musicId": "agathe_aries"
  },
  {
    "key": "legende_catcheurs_agathe_aries",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Agathe Aries",
    "stats": {
      "Force": 5,
      "Vitesse": 7,
      "Technique": 7,
      "Charisme": 9
    },
    "effect": "Apparition : Copie l'effet du catcheur adverse",
    "renderArt": "assets/card_renders/legende_catcheurs_agathe_aries.png",
    "ability": "entryCopyOpponentAbility",
    "musicId": "agathe_aries"
  },
  {
    "key": "standard_catcheurs_g_king",
    "type": "Catcheur",
    "rarity": "Standard",
    "name": "G KING",
    "stats": {
      "Force": 8,
      "Vitesse": 3,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "",
    "renderArt": "assets/card_renders/standard_catcheurs_g_king.png",
    "musicId": "g_king"
  },
  {
    "key": "legende_catcheurs_g_king",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "G KING",
    "stats": {
      "Force": 9,
      "Vitesse": 4,
      "Technique": 7,
      "Charisme": 8
    },
    "effect": "Apparition : Si votre adversaire est équipé de carte bonus ou objets, inversez leurs effets.",
    "renderArt": "assets/card_renders/legende_catcheurs_g_king.png",
    "ability": "entryInvertOpponentSupports",
    "musicId": "g_king"
  },
    {
      "key": "rare_catcheurs_ben_damage_halloween",
      "type": "Catcheur",
      "rarity": "Rare",
      "name": "Ben Damage",
      "stats": {
        "Force": 8,
        "Vitesse": 3,
        "Technique": 4,
        "Charisme": 9
      },
      "effect": "Apparition : Copie les changements de statistique du catcheur adverse.",
      "renderArt": "assets/card_renders/rare_catcheurs_ben_damage_halloween.png",
      "ability": "entryCopyOpponentStatChanges",
      "musicId": "ben_damage",
      "exclusiveEvent": "halloween_2026"
    },
    {
      "key": "rare_catcheurs_melusine_halloween",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Melusine",
    "stats": {
      "Force": 10,
      "Vitesse": 1,
      "Technique": 4,
      "Charisme": 9
    },
    "effect": "Chaque tour, perdez un point dans une statistique aléatoire, et gagnez +2 dans une autre statistique.",
    "renderArt": "assets/card_renders/rare_catcheurs_melusine_halloween.png",
    "ability": "turnRandomTransfer2",
    "exclusiveEvent": "halloween_2026"
  },
  {
    "key": "legende_catcheurs_black_sam_halloween",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Black Sam",
    "stats": {
      "Force": 10,
      "Vitesse": 4,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "S'il affronte un catcheur de rareté inférieure à la sienne : +30 au tombé.",
    "renderArt": "assets/card_renders/legende_catcheurs_black_sam_halloween.png",
    "ability": "pinLowerRarity30",
    "exclusiveEvent": "halloween_2026"
  },
  {
    "key": "legende_catcheurs_hades_halloween",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Hades",
    "stats": {
      "Force": 9,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Apparition : Lancez un dé, votre adversaire perd un nombre correspondant à la valeur du dé dans une statistique aléatoire.",
    "renderArt": "assets/card_renders/legende_catcheurs_hades_halloween.png",
    "ability": "entryDieEnemyRandomStatLoss",
    "exclusiveEvent": "halloween_2026"
  },
  {
    "key": "ultime_catcheurs_ultima_sombra_halloween",
    "type": "Catcheur",
    "rarity": "Ultime",
    "name": "Ultima Sombra",
    "stats": {
      "Force": 8,
      "Vitesse": 5,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "Au début de chaque duel, lancez un dé. Si le résultat est 5 ou plus, choisissez la statistique du duel.",
    "renderArt": "assets/card_renders/ultime_catcheurs_ultima_sombra_halloween.png",
    "ability": "roundDieChooseStat",
    "exclusiveEvent": "halloween_2026"
  },
  {
    "key": "rare_objets_masque_halloween",
    "type": "Objet",
    "rarity": "Rare",
    "name": "Masque d’Halloween",
    "effect": "Si l’effet de votre catcheur inclut un lancer de dé, ajoutez +1 à son résultat. Sinon, piochez immédiatement une carte.",
    "renderArt": "assets/card_renders/rare_objets_masque_halloween.png",
    "ability": "objectDieBonusOrDraw",
    "exclusiveEvent": "halloween_2026"
  },
  {
    "key": "rare_managers_r_man_halloween",
    "type": "Manager",
    "rarity": "Rare",
    "name": "R-MAN",
    "stats": {},
    "effect": "Apparition : +1 Force et +1 Technique. Si votre catcheur est une carte Halloween, +1 à toutes les statistiques à la place.",
    "ability": "mForceTechniqueHalloween1",
    "renderArt": "assets/card_renders/rare_managers_r_man_halloween.png",
    "exclusiveEvent": "halloween_2026",
    "musicId": "r_man"
  },
  {
    "key": "rare_catcheurs_black_sam_noel",
    "type": "Catcheur",
    "rarity": "Rare",
    "name": "Black Sam",
    "stats": {
      "Force": 8,
      "Vitesse": 3,
      "Technique": 6,
      "Charisme": 7
    },
    "effect": "Avant chaque duel, lancez un dé. Pour ce duel, gagnez +1 Force et Charisme sur 3 ou moins, +2 sur 4 ou plus.",
    "ability": "noelBlackSamDie",
    "renderArt": "assets/card_renders/noel_black_sam.png",
    "exclusiveEvent": "noel_2026",
    "musicId": "black_sam"
  },
  {
    "key": "rare_managers_yann_le_kersaudec_noel",
    "type": "Manager",
    "rarity": "Rare",
    "name": "Yann Le Kersaudec",
    "stats": {},
    "effect": "Tant que cette carte est en jeu, vos cartes événementielles ignorent les malus et les annulations adverses.",
    "ability": "noelYannProtection",
    "renderArt": "assets/card_renders/noel_yann_le_kersaudec.png",
    "exclusiveEvent": "noel_2026"
  },
  {
    "key": "legende_catcheurs_rayen_gurzil_noel",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Rayen Gurzil",
    "stats": {
      "Force": 8,
      "Vitesse": 6,
      "Technique": 6,
      "Charisme": 8
    },
    "effect": "Si vous avez perdu le duel précédent, gagnez +3 dans la statistique de ce duel.",
    "ability": "noelRayenComeback",
    "renderArt": "assets/card_renders/noel_rayen_gurzil.png",
    "exclusiveEvent": "noel_2026",
    "musicId": "rayen_gurzil"
  },
  {
    "key": "legende_catcheurs_erik_inoa_noel",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Erik Inoa",
    "stats": {
      "Force": 7,
      "Vitesse": 5,
      "Technique": 7,
      "Charisme": 9
    },
    "effect": "Apparition : gagnez +2 dans la meilleure statistique de base du catcheur adverse.",
    "ability": "noelErikCopyStrength",
    "renderArt": "assets/card_renders/noel_erik_inoa.png",
    "exclusiveEvent": "noel_2026"
  },
  {
    "key": "legende_catcheurs_dorian_garcia_noel",
    "type": "Catcheur",
    "rarity": "Legende",
    "name": "Dorian Garcia",
    "stats": {
      "Force": 5,
      "Vitesse": 8,
      "Technique": 6,
      "Charisme": 9
    },
    "effect": "Au prochain duel, gagnez +1 Charisme après une victoire en Vitesse, ou +1 Vitesse après une victoire en Charisme.",
    "ability": "noelDorianAlternation",
    "renderArt": "assets/card_renders/noel_dorian_garcia.png",
    "exclusiveEvent": "noel_2026",
    "musicId": "dorian_garcia"
  }
];

function cardKey(card){
  return card?.key || `${String(card?.rarity||"standard").toLowerCase()}_${String(card?.type||"carte").toLowerCase()}_${String(card?.name||"carte").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_|_$/g,"")}`;
}

function displayCardType(type){
  return type==="Manager" ? "Bonus" : type;
}

function displayEffectText(text){
  return String(text||"")
    .replace(/\bMANAGERS\b/g,"BONUS")
    .replace(/\bMANAGER\b/g,"BONUS")
    .replace(/\bManagers\b/g,"Bonus")
    .replace(/\bManager\b/g,"Bonus")
    .replace(/\bmanagers\b/g,"bonus")
    .replace(/\bmanager\b/g,"bonus");
}

function cloneCard(card){
  return card ? JSON.parse(JSON.stringify(card)) : null;
}

function cardByKey(key){return CARD_DATA.find(c=>cardKey(c)===key)||CARD_DATA.find(c=>c.name===key)||null}
function normalizeDeckCards(cards){
  const source=Array.isArray(cards)?cards:CARD_DATA.map(cardKey);
  return source.map(key=>cardByKey(key)).filter(Boolean).map(cardKey);
}
function legalDeckKeys(keys, maxCards=20){
  const used={};
  let rares=0,legendSlots=0,ultimates=0;
  const result=[];
  normalizeDeckCards(keys).forEach(key=>{
    if(result.length>=maxCards)return;
    const card=cardByKey(key);
    if(!card)return;
    if((used[key]||0)>=2)return;
    if(card.rarity==="Rare"&&rares>=8)return;
    if((card.rarity==="Legende"||card.rarity==="Ultime")&&legendSlots>=3)return;
    if(card.rarity==="Ultime"&&ultimates>=1)return;
    result.push(key);
    used[key]=(used[key]||0)+1;
    if(card.rarity==="Rare")rares++;
    if(card.rarity==="Legende"||card.rarity==="Ultime")legendSlots++;
    if(card.rarity==="Ultime")ultimates++;
  });
  return result;
}

const EFFECT_REGISTRY = {
  firstRoundAll1ThenRandomTransfer: { timing:"round", text:"Tour 1 : +1 partout. Ensuite, transfère aléatoirement 1 point entre deux statistiques différentes." },
  firstRoundAll2ThenRandomTransfer: { timing:"round", text:"Tour 1 : +2 partout. Ensuite, transfère aléatoirement 1 point entre deux statistiques différentes." },
  winCaptureOpponent: { timing:"win", text:"Victoire : le catcheur vaincu rejoint votre vestiaire." },
  entryCopyOpponentAbility: { timing:"entry", text:"Apparition : copie l'effet du catcheur adverse présent." },
  entryInvertOpponentSupports: { timing:"entry", text:"Apparition : inverse les effets des bonus et objets adverses déjà équipés." },
  bossSecondWind: { timing:"defeat", text:"Une fois par partie, retour immédiat sur le ring avec +3 Force et +3 Vitesse." },
  cancelObjects: { timing:"entry", text:"Annule les objets adverses actifs." },
  cancelAllObjects: { timing:"entry", text:"Annule tous les objets actifs." },
  cancelOpponentWrestlerEffects: { timing:"manager", text:"Annule les effets des catcheurs adverses tant que ce bonus est actif." },
  bonusOdysseeTechForceTeam: { timing:"manager", text:"+1 Technique et +1 Force. Doublé avec Charlie Bergson ou Trevor Mayden." },
  mForceTechniqueHalloween1: { timing:"manager", text:"+1 Force et +1 Technique ; avec un catcheur Halloween, remplace par +1 à toutes les statistiques." },
  bonusPassionForceCharTeam: { timing:"manager", text:"+1 Force et +1 Charisme. Doublé avec Black Sam ou Angelo Folena." },
  bonusPfiCharSpeedTeam: { timing:"manager", text:"+1 Charisme et +1 Vitesse. Doublé avec Ethan Riley ou Maxime Cuadrado." },
  bellRandomStats2: { timing:"object", text:"+1 dans deux stats aléatoires." },
  cancelObjectsManagers: { timing:"entry", text:"Annule objets et bonus adverses." },
  drawNext1: { timing:"object", text:"La prochaine pioche gagne +1 carte." },
  drawOnEntry1: { timing:"entry", text:"Pioche 1 carte à l'arrivée." },
  drawOnEntry2: { timing:"entry", text:"Pioche 2 cartes à l'arrivée." },
  drawOnEntry3: { timing:"entry", text:"Pioche 3 cartes à l'arrivée." },
  drawOnWin1: { timing:"win", text:"Pioche 1 carte après une victoire de duel." },
  drawOnWin2: { timing:"win", text:"Pioche 2 cartes après une victoire de duel." },
  entryIfTrevorInGraveFTV1: { timing:"entry", text:"Si Trevor Mayden est au vestiaire : +1 Force, Technique et Vitesse." },
  entryIfZerkInHandDiscard1: { timing:"entry", text:"Si The Butcher Zerk est en main : l'adversaire défausse 1 carte." },
  entryRandomStat3: { timing:"entry", text:"À l'arrivée : +3 à une statistique aléatoire." },
  entryRandomStats5IfMoreWrestlersGrave: { timing:"entry", text:"À l'arrivée : si vous avez plus de catcheurs au vestiaire, +5 points répartis aléatoirement." },
  entryStatChoice3: { timing:"entry", text:"À l'arrivée : choisissez une statistique, +3.", choice:true },
  entryDiscardUpTo3RandomStat2: { timing:"entry", text:"À l'arrivée : défaussez jusqu'à 3 cartes ; +2 à une statistique aléatoire par carte.", choice:true },
  entryRecoverFactionDeck: { timing:"entry", text:"À l'arrivée : récupérez The World, Drix, Kyle Hoxton ou Saitovic depuis votre deck.", choice:true },
  entryResetEnemyStatMods: { timing:"entry", text:"À l'arrivée : annule les modifications de statistiques du catcheur adverse." },
  entryMelusineGraveSpeedTechnique1Each: { timing:"entry", text:"À l'arrivée : +1 Vitesse et +1 Technique par Mélusine ou Mélusine Aconit dans votre vestiaire." },
  entryCopyOpponentStatChanges: { timing:"entry", text:"À l'arrivée : copie les changements de statistiques du catcheur adverse." },
  entryDieEnemyRandomStatLoss: { timing:"entry", text:"À l'arrivée : lance un dé ; le catcheur adverse perd cette valeur dans une statistique aléatoire." },
  doubleEquippedSupportUpToRare: { timing:"continuous", text:"Double les valeurs numériques du Bonus ou de l'Objet Standard ou Rare équipé." },
  firstLossDeck: { timing:"defeat", text:"Une fois par match, annule la première défaite et reste sur le terrain." },
  firstRoundCharTech: { timing:"round1", text:"+1 Charisme et +1 Technique au round 1." },
  firstRoundCharTech2: { timing:"round1", text:"+2 Charisme et +2 Technique au round 1." },
  entryEnemyTechniqueMinus2: { timing:"entry", text:"À l'arrivée : -2 Technique au catcheur adverse." },
  entryEnemyForceMinus2: { timing:"entry", text:"À l'arrivée : -2 Force au catcheur adverse." },
  entryEnemyStatChoiceMinus1: { timing:"entry", text:"À l'arrivée : choisissez une statistique adverse, -1.", choice:true },
  entryPlaySupportFromGrave: { timing:"entry", text:"À l'arrivée : posez un Bonus ou un Objet depuis votre vestiaire.", choice:true },
  firstRoundForceCharTech: { timing:"round1", text:"+1 Force, Technique et Charisme au round 1." },
  firstRoundForceTechnique: { timing:"round1", text:"+1 Force et +1 Technique au premier round." },
  firstRoundForceSpeed1: { timing:"firstRound", text:"+1 Force et +1 Vitesse au premier round de la carte." },
  firstRoundForceSpeed2: { timing:"firstRound", text:"+2 Force et +2 Vitesse au premier round de la carte." },
  firstRoundForceSpeedCharisma1: { timing:"firstRound", text:"+1 Force, Vitesse et Charisme au premier round de la carte." },
  firstRoundRandomStats5: { timing:"firstRound", text:"Au premier round : +5 points répartis aléatoirement." },
  firstRoundOpponentMill1: { timing:"entry", text:"Envoie la carte au-dessus du deck adverse au vestiaire." },
  firstRoundSpeed2: { timing:"firstRound", text:"+2 Vitesse au premier round de la carte." },
  firstRoundSpeed3: { timing:"firstRound", text:"+3 Vitesse au premier round de la carte." },
  firstRoundSpeedCharisma3: { timing:"round1", text:"+3 Vitesse et +3 Charisme au round 1." },
  firstRoundSpeedTechnique1: { timing:"round1", text:"+1 Vitesse et +1 Technique au round 1." },
  firstRoundSpeedTechnique2: { timing:"round1", text:"+2 Vitesse et +2 Technique au round 1." },
  firstRoundSpeed1Technique2: { timing:"round1", text:"+1 Vitesse et +2 Technique au round 1." },
  firstWinAll1: { timing:"win", text:"Première victoire : +1 à toutes les stats." },
  drawToSixBonusStats: { timing:"entry", text:"Pioche jusqu'à six cartes et gagne +1 stat aléatoire par bonus ainsi pioché." },
  lossEnemyTechniqueMinus2: { timing:"loss", text:"Après une défaite, -2 Technique au vainqueur." },
  mAll1: { timing:"manager", text:"+1 à toutes les stats." },
  mAll2IfGrave3: { timing:"manager", text:"Si 3 catcheurs ou plus au vestiaire : +2 partout." },
  mAll3: { timing:"object", text:"+3 à toutes les stats." },
  mCharisme: { timing:"manager", text:"+1 Charisme." },
  mCharisme1: { timing:"manager", text:"+1 Charisme." },
  mCharisme3: { timing:"manager", text:"+3 Charisme." },
  mCharisma2SpeedMinus1: { timing:"object", text:"+2 Charisme et -1 Vitesse." },
  mForce: { timing:"manager", text:"+1 Force." },
  mForce1: { timing:"manager", text:"+1 Force." },
  mForce3: { timing:"manager", text:"+3 Force." },
  mTechnique1: { timing:"object", text:"+1 Technique." },
  mRandom: { timing:"manager", text:"+1 dans une stat aléatoire." },
  mRandom2: { timing:"manager", text:"+2 dans une stat aléatoire." },
  mWeakest1Choice: { timing:"manager", text:"+1 dans une statistique parmi les plus faibles.", choice:true },
  mWeakest2Choice: { timing:"manager", text:"+2 dans une statistique parmi les plus faibles.", choice:true },
  mVitesse1: { timing:"manager", text:"+1 Vitesse." },
  matchRoundOneAll1: { timing:"round1", text:"Round 1 : +1 dans toutes les statistiques." },
  graveElAmnesicoAll1: { timing:"grave", text:"Au vestiaire : El Amnesico gagne +1 partout." },
  bonusEquippedForceSpeed2: { timing:"duel", text:"Si une carte bonus est \u00e9quip\u00e9e : +2 Force et +2 Vitesse." },
  managerOwnedTechForceSpeed1: { timing:"duel", text:"Si un bonus est actif : +1 Technique, Force et Vitesse." },
  nextEntryAll1: { timing:"defeat", text:"Une fois par match, le prochain catcheur gagne +1 partout." },
  nextSpeedOnFirstLoss1: { timing:"firstLoss", text:"Si la carte perd son premier round, prochain catcheur +1 Vitesse." },
  nextSpeedOnFirstLoss2: { timing:"firstLoss", text:"Si la carte perd son premier round, prochain catcheur +2 Vitesse." },
  objectExtra1: { timing:"manager", text:"Les objets durent 1 tour supplémentaire." },
  objectExtra2: { timing:"manager", text:"Les objets durent 2 tours supplémentaires." },
  objectChoiceForceCharisma2: { timing:"object", text:"Choisissez +2 Force ou +2 Charisme.", choice:true },
  objectChoiceStat1: { timing:"object", text:"Choisissez une statistique : +1.", choice:true },
  opponentDiscard1: { timing:"object", text:"L’adversaire choisit une carte de sa main puis la défausse.", choice:true },
  opponentDiscardRandom1: { timing:"object", text:"L'adversaire défausse 1 carte aléatoire." },
  opponentDiscardChoice1: { timing:"entry", text:"L'adversaire défausse 1 carte de son choix.", choice:true },
  opponentDiscardOnSupport: { timing:"manager", text:"Chaque bonus ou objet adverse force une défausse." },
  objectOwnedSpeed2: { timing:"duel", text:"Si un objet est équipé : +2 Vitesse." },
  objectOwnedSpeedCharisma2: { timing:"duel", text:"Si un objet est équipé : +2 Vitesse et +2 Charisme." },
  objectOwnedStatChoice2: { timing:"object", text:"Quand un objet est équipé : choisissez une statistique, +2.", choice:true },
  immuneOtherCardEffects: { timing:"passive", text:"Insensible aux effets des autres cartes." },
  pinBonus: { timing:"pin", text:"Si l'adversaire a au moins 2 KO : tombé +20." },
  pinBonus40: { timing:"pin", text:"Si l'adversaire a au moins 2 KO : tombé +40." },
  pinLowerRarity30: { timing:"pin", text:"Contre un catcheur de rareté inférieure : tombé +30." },
  pinDual20Shield10: { timing:"entry", text:"+20 Tombé et -10 au prochain tombé adverse." },
  pinObject10: { timing:"object", text:"Tombé +10." },
  pinObject20: { timing:"object", text:"+2 Charisme ou +20 Tombé.", choice:true },
  pinObject30: { timing:"object", text:"Tombé +30." },
  pinObject5: { timing:"object", text:"Tombé +5." },
  pinShield: { timing:"entry", text:"Prochain tombé adverse -10." },
  pinShield20: { timing:"entry", text:"Prochain tombé adverse -20." },
  pinShield5: { timing:"object", text:"Prochain tombé adverse -5." },
  recoverGrave: { timing:"object", choice:true, text:"Choisit et récupère une carte du vestiaire." },
  recoverGraveDiscard1: { timing:"entry", choice:true, text:"À l'arrivée : choisit une carte du vestiaire et l'adversaire défausse une carte aléatoire." },
  recoverObjectGrave: { timing:"entry", choice:true, text:"À l'arrivée : choisit et récupère un objet du vestiaire." },
  recoverOrPlayObjectGrave: { timing:"entry", choice:true, text:"À l'arrivée : choisit un objet du vestiaire, puis le récupère ou le joue." },
  recoverBonusDeck: { timing:"entry", text:"À l'arrivée : récupère un bonus depuis le deck." },
  recoverJaydonOrFenrir: { timing:"entry", choice:true, text:"Récupère Jaydon Ross ou Fenrir Strom depuis le deck ou le vestiaire." },
  revealObjectHandCharSpeed: { timing:"entry", text:"Révélez un objet en main : +2 Charisme et +1 Vitesse." },
  revealOpponentHand: { timing:"entry", text:"À l'arrivée : révèle la main adverse." },
  revealCharlieEachRoundForcePin: { timing:"round", text:"Une fois par tour, si Charlie Bergson est en main : +1 Force et +20 Tombé." },
  rerollStat: { timing:"roulette", text:"Relance la statistique du duel une fois." },
  rerollOnLoss: { timing:"roulette", text:"Après une défaite de duel, relance automatiquement la roulette une fois." },
  lossDiscardReroll: { timing:"roulette", text:"Après une défaite, vous pouvez défausser une carte pour relancer la roulette.", choice:true },
  roundRpsAll1: { timing:"roulette", choice:true, text:"Une fois par round avant la roulette : victoire à pierre-feuille-ciseaux, +1 à toutes les statistiques pour ce round." },
  ringsiderRecover1LoseTag: { timing:"round", choice:true, text:"Une fois par tour : peut récupérer 1 carte choisie du vestiaire contre 1 TAG." },
  ringsiderRecover2LoseTag: { timing:"round", choice:true, text:"Une fois par tour : peut récupérer jusqu'à 2 cartes choisies du vestiaire contre 1 TAG." },
  round4All1: { timing:"round4", text:"Round 4 : +1 à toutes les stats." },
  round2ActiveStat3: { timing:"duel", text:"À partir du round 2 : +3 dans la stat active." },
  round2ForceSpeedCharisma1: { timing:"round2", text:"Round 2 : +1 Force, Vitesse et Charisme." },
  sameStatNext: { timing:"win", text:"Verrouille la statistique du prochain duel.", choice:true },
  sameStatNextFixed: { timing:"win", text:"Verrouille la statistique du duel gagné pour le prochain duel." },
  secondPlayerTechnique2: { timing:"duel", text:"Si joué en second : +2 Technique." },
  secondPlayerForceCharisma1: { timing:"duel", text:"Si joué en second : +1 Force et +1 Charisme." },
  secondPlayerTechniqueCharisma2: { timing:"duel", text:"Si joué en second : +2 Technique et +2 Charisme." },
  smsRecoverTags2: { timing:"entry", text:"Une fois par match : regagne jusqu'à 2 TAG." },
  speedWheel25: { timing:"roulette", text:"Premier round : 25% de chance de forcer Vitesse." },
  speedWheel50: { timing:"roulette", text:"Premier round : 50% de chance de forcer Vitesse." },
  forceWheel50: { timing:"roulette", text:"Premier round : 50% de chance de forcer Force." },
  lossReturnEnemyWrestlerToHand: { timing:"defeat", text:"Après une défaite : renvoie le catcheur adverse actif dans la main de son propriétaire." },
  turnDrawChance20: { timing:"round", text:"Une fois par tour : 20% de chance de piocher 1 carte." },
  turnDrawChance40: { timing:"round", text:"Une fois par tour : 40% de chance de piocher 1 carte." },
  winTag1Max2: { timing:"win", text:"Après une victoire : +1 TAG, sans dépasser 2." },
  charismaWinRandom3: { timing:"win", text:"Une fois par tour, si Charisme est tiré : victoire +3 dans une statistique aléatoire." },
  techniqueWheel75: { timing:"roulette", text:"75% de chance de forcer Technique." },
  megaphoneRound1: { timing:"object", text:"Round 1 : en jouant deuxième, l'adversaire défausse 3 cartes ; sinon, piochez 2 cartes." },
  wheelAutoReroll20: { timing:"roulette", text:"20% de chance de relancer automatiquement la roulette." },
  starterTechniqueCharisma1: { timing:"entry", text:"Si joué en premier ce tour : +1 Technique et +1 Charisme." },
  starterSpeed2: { timing:"duel", text:"Si joué en premier ce tour : +2 Vitesse." },
  starterSpeedTechnique2: { timing:"duel", text:"Si joué en premier ce tour : +2 Vitesse et +2 Technique." },
  techniqueRound1: { timing:"round1", text:"Round 1 : +3 Technique." },
  turnCatRandom2: { timing:"round", text:"Chaque tour : +2 dans une stat aléatoire, non cumulatif." },
  turnCatRandom3: { timing:"round", text:"Chaque tour : +3 dans une stat aléatoire, non cumulatif." },
  turnCharismaMinus1Random2: { timing:"round", text:"Chaque tour : -1 Charisme et +2 dans une stat aléatoire." },
  turnCharismaMinus1Random3: { timing:"round", text:"Chaque tour : -1 Charisme et +3 dans une stat aléatoire." },
  turnCatRandomPermanent1Max5: { timing:"round", text:"Chaque tour : +1 dans une stat aléatoire, cumulable 5 fois." },
  turnCatRandomPermanent2Max3: { timing:"round", text:"Chaque tour : +2 dans une stat aléatoire, cumulable 3 fois." },
  turnRandomTransfer2: { timing:"round", text:"Chaque tour : -1 dans une statistique aléatoire et +2 dans une autre." },
  turnEnemyRandomPermanent1Max5: { timing:"round", text:"Chaque tour : -1 dans une stat adverse aléatoire, cumulable 5 fois." },
  turnEnemyRandomPermanent2Max3: { timing:"round", text:"Chaque tour : -2 dans une stat adverse aléatoire, cumulable 3 fois." },
  turnEnemyForceMinus1: { timing:"round", text:"Chaque tour : -1 Force adverse." },
  turnEnemyForceMinus2: { timing:"round", text:"Chaque tour : -2 Force adverse." },
  turnEnemySpeedMinus1: { timing:"round", text:"Chaque tour : -1 Vitesse adverse." },
  turnEnemyPinMinus10: { timing:"round", text:"Chaque tour : prochain tombé adverse -10." },
  turnOpponentDiscardWorldCharisma: { timing:"round", text:"Chaque tour : l'adversaire défausse une carte. Avec Kyle Hoxton, Drix ou Saitovic actif, l'adversaire perd aussi -1 Charisme." },
  turnOpponentDiscard1: { timing:"round", text:"Chaque tour : l'adversaire défausse 1 carte." },
  turnRandomPermanent10: { timing:"round", text:"Chaque tour : 10% de chance de +1 stat permanent." },
  turnRandomPermanent20: { timing:"round", text:"Chaque tour : 20% de chance de +1 stat permanent." },
  turnRandomPermanent30: { timing:"round", text:"Chaque tour : 30% de chance de +1 stat permanent." },
  entryPinBonus20: { timing:"entry", text:"À l'arrivée : prochain tombé +20." },
  tutorManagerFromDeck: { timing:"entry", text:"À l'arrivée : choisissez un bonus dans le deck." },
  tutorManagerObjectFromDeck: { timing:"entry", text:"À l'arrivée : choisissez un bonus et un objet dans le deck." },
  revealDanEachRoundTechSpeed2: { timing:"round", text:"Chaque tour, si Dan Nocas est en main : +2 Technique et +2 Vitesse." },
  bonusPureTraditionDrawTeam: { timing:"manager", text:"Chaque tour : pioche 1 carte. Doublé avec Romain Lestrange ou Zaeken." },
  winNextEnemyTechniqueMinus2: { timing:"win", text:"Après victoire : prochain catcheur adverse -2 Technique." },
  winNextEnemyTechniqueMinus3: { timing:"win", text:"Après victoire : prochain catcheur adverse -3 Technique." },
  winNextEnemySpeedMinus2: { timing:"win", text:"Après victoire : prochain catcheur adverse -2 Vitesse." },
  winNextEnemySpeedMinus3: { timing:"win", text:"Après victoire : prochain catcheur adverse -3 Vitesse." },
  winSpeedCharisma1: { timing:"win", text:"Après victoire : +1 Vitesse et +1 Charisme." },
  noelBlackSamDie: { timing:"roulette", text:"Avant chaque duel, lancez un dé. Pour ce duel, gagnez +1 Force et Charisme sur 3 ou moins, +2 sur 4 ou plus." },
  noelYannProtection: { timing:"passif", text:"Tant que cette carte est en jeu, vos cartes événementielles ignorent les malus et les annulations adverses." },
  noelRayenComeback: { timing:"duel", text:"Si vous avez perdu le duel précédent, gagnez +3 dans la statistique de ce duel." },
  noelErikCopyStrength: { timing:"apparition", text:"Apparition : gagnez +2 dans la meilleure statistique de base du catcheur adverse." },
  noelDorianAlternation: { timing:"victoire", text:"Au prochain duel, gagnez +1 Charisme après une victoire en Vitesse, ou +1 Vitesse après une victoire en Charisme." },
  roundDieChooseStat: { timing:"roulette", text:"À chaque duel : dé à 6 faces ; sur 5 ou plus, choisis la statistique du duel.", choice:true },
  objectDieBonusOrDraw: { timing:"entry", text:"Ajoute +1 au dé de l'effet du catcheur ; sans effet au dé, pioche immédiatement une carte." }
};

function runAllstarAudit(){
  const errors=[];
  const warnings=[];
  const info=[];
  const keys=new Map();
  CARD_DATA.forEach(card=>{
    const key=cardKey(card);
    if(keys.has(key))errors.push(`Clé dupliquée : ${key} (${keys.get(key).name} / ${card.name})`);
    keys.set(key,card);
    if(card.ability&&!EFFECT_REGISTRY[card.ability])errors.push(`${card.name} ${card.rarity} : effet introuvable "${card.ability}".`);
    if(card.type==="Catcheur"&&card.rarity==="Standard"&&card.ability)errors.push(`${card.name} Standard : un catcheur standard ne doit pas avoir d'effet réel.`);
    if(card.type==="Catcheur"&&(card.rarity==="Standard"||card.rarity==="Rare"||card.rarity==="Legende")){
      const total=STATS.reduce((sum,stat)=>sum+Number(card.stats?.[stat]||0),0);
      const expected=card.rarity==="Legende"?28:24;
      if(total!==expected)errors.push(`${card.name} ${card.rarity} : ${total} points de stats au lieu de ${expected}.`);
      const invalidStat=STATS.find(stat=>Number(card.stats?.[stat]||0)<0||Number(card.stats?.[stat]||0)>10);
      if(invalidStat)errors.push(`${card.name} ${card.rarity} : ${invalidStat} doit rester entre 0 et 10.`);
    }
    if(card.renderArt&&!String(card.renderArt).trim())warnings.push(`${card.name} ${card.rarity} : renderArt vide.`);
    const text=String(card.effect||"").toLowerCase();
    const impliesChoice=/\b(choisissez|choisis)\b/.test(text)||(/\bou\b/.test(text)&&!/\bou plus\b/.test(text)&&!/\bsi vous jouez\b/.test(text));
    if(card.ability&&impliesChoice&&!EFFECT_REGISTRY[card.ability]?.choice){
      warnings.push(`${card.name} ${card.rarity} : le texte implique un choix, mais l'effet "${card.ability}" n'est pas déclaré comme choix.`);
    }
    if(card.ability&&/permanent/.test(text)&&!String(card.ability).toLowerCase().includes("permanent")){
      warnings.push(`${card.name} ${card.rarity} : le texte parle de permanent, vérification manuelle recommandée.`);
    }
  });
  const standardsWithEffectText=CARD_DATA.filter(card=>card.type==="Catcheur"&&card.rarity==="Standard"&&card.effect&&card.effect!=="Aucun effet.");
  if(standardsWithEffectText.length)warnings.push(`Catcheurs standards avec texte d'effet non vide : ${standardsWithEffectText.map(card=>card.name).join(", ")}.`);
  const result={ok:errors.length===0,errors,warnings,info,cardCount:CARD_DATA.length,effectCount:Object.keys(EFFECT_REGISTRY).length};
  window.ALLSTAR_AUDIT=result;
  const level=result.ok?"log":"warn";
  console[level](`[AUDIT ALLSTAR] ${result.ok?"OK":"À vérifier"} - ${errors.length} erreur(s), ${warnings.length} avertissement(s), ${CARD_DATA.length} carte(s).`);
  errors.forEach(message=>console.error(`[AUDIT][ERREUR] ${message}`));
  warnings.forEach(message=>console.warn(`[AUDIT][WARN] ${message}`));
  return result;
}
function makeDeck(keys){
  const wanted=normalizeDeckCards(keys);
  return wanted.map(key=>cloneCard(cardByKey(key))).filter(Boolean).map(c=>({...c,id:Math.random().toString(36).slice(2)}));
}
function makeAiDeckKeys(){
  const catcheurs=CARD_DATA.filter(card=>card.type==="Catcheur"&&card.rarity==="Standard").map(cardKey);
  const supports=CARD_DATA.filter(card=>card.type!=="Catcheur"&&card.rarity==="Standard").map(cardKey);
  const rares=CARD_DATA.filter(card=>card.type==="Catcheur"&&card.rarity==="Rare"&&!card.exclusiveEvent).map(cardKey);
  const base=legalDeckKeys([...shuffle([...catcheurs]),...shuffle([...supports]),...shuffle([...rares])]);
  if(base.some(key=>cardByKey(key)?.type==="Catcheur"))return base;
  return legalDeckKeys([CARD_DATA.find(card=>card.type==="Catcheur"),...base].map(card=>typeof card==="string"?card:cardKey(card)));
}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let screenTransitionTimer=null;
function setActiveScreen(id){
  document.querySelectorAll(".screen").forEach(x=>x.classList.remove("active"));
  const screen=document.getElementById(id);
  if(screen)screen.classList.add("active");
}
function show(id){
  const current=document.querySelector(".screen.active");
  const screen=document.getElementById(id);
  if(!screen)return;
  if(current===screen)return;
  const curtain=document.getElementById("screenTransition");
  if(!curtain){
    setActiveScreen(id);
    return;
  }
  clearTimeout(screenTransitionTimer);
  curtain.classList.add("active","to-black");
  curtain.classList.remove("from-black");
  screenTransitionTimer=setTimeout(()=>{
    setActiveScreen(id);
    curtain.classList.remove("to-black");
    curtain.classList.add("from-black");
    screenTransitionTimer=setTimeout(()=>{
      curtain.classList.remove("active","from-black");
    },240);
  },120);
}
function sound(){return window.audioManager || null}
function playSound(id){sound()?.playSfx(id)}
function isWrestlerMusic(id){return Boolean(window.AUDIO_LIBRARY?.music?.[id]?.wrestler)}
function playMusic(id){isWrestlerMusic(id) ? sound()?.playMusic(id) : sound()?.playWrestlerRadio?.()}
function fadeMusic(id,duration=800){if(isWrestlerMusic(id))sound()?.fadeMusic(id,duration)}
function showMenu(){
  hideOptions();
  if(G?.mode==="blitz"&&!G.over&&document.getElementById("game").classList.contains("active"))return blitzConfirmExit();
  if(G?.mode==="online"&&G?.over)window.closeOnlineSession?.();
  applyHalloweenTheme();
  show("menu");
  showHalloweenAnnouncement();
  playMusic("menu");
  void notifyAccountProgressSaved();
}
function showDuelMenu(){show("duel")}
function showTutorial(){show("tutorial")}
function startTutorialMatch(){
  const starterDeck=defaultDeck();
  return startMatch({
    mode:"tutorial",
    tutorial:true,
    aiLabel:"Partenaire d'entrainement",
    playerDeckKeys:starterDeck.cards
  });
}
function showCareer(){show("career");renderCareer()}
function showDecks(){
  show("decks");
  document.getElementById("deckHub")?.classList.add("active");
  document.getElementById("deckEditorShell")?.classList.remove("active");
  closeDeckModal();
  setDeckStatus("");
}
function showDeckEditor(){
  show("decks");
  document.getElementById("deckHub")?.classList.remove("active");
  document.getElementById("deckEditorShell")?.classList.add("active");
  renderDeckManager();
}
function showAllstarChallenge(){show("challenge");renderAllstarChallenge()}
function showShop(){show("shop");renderShop()}
function showCollection(){show("collection");renderCollection()}
function showMulti(){
  show("multi");
  try{
    window.initMultiplayerStatus?.();
  }catch(error){
    console.error("[MULTI] Initialisation impossible", error);
    window.displayMultiplayerError?.(error, "Multijoueur indisponible.");
  }
}
function closeHomeQuickPanel(){
  const panel=document.getElementById("homeQuickPanel");
  const trigger=document.querySelector(".home-control-trigger");
  panel?.classList.remove("active");
  trigger?.setAttribute("aria-expanded","false");
}
function toggleHomeQuickPanel(){
  const panel=document.getElementById("homeQuickPanel");
  const trigger=document.querySelector(".home-control-trigger");
  const opening=!panel?.classList.contains("active");
  panel?.classList.toggle("active",opening);
  trigger?.setAttribute("aria-expanded",opening?"true":"false");
}
function showHomeOptions(){closeHomeQuickPanel();show("homeOptionsScreen")}
function showProfile(){closeHomeQuickPanel();show("profileScreen");renderProfileScreen()}
function showTickets(){
  closeHomeQuickPanel();
  show("ticketsScreen");
  const status=document.getElementById("ticketStatus");
  const form=document.getElementById("ticketForm");
  const button=document.getElementById("ticketSubmitButton");
  if(status)status.textContent="";
  if(form)form.reset();
  if(button)button.disabled=false;
}
async function submitTicket(event){
  event?.preventDefault?.();
  const form=document.getElementById("ticketForm");
  const status=document.getElementById("ticketStatus");
  const button=document.getElementById("ticketSubmitButton");
  if(!form)return;
  const fields=new FormData(form);
  if(status){status.className="ticket-status";status.textContent="Envoi du ticket...";}
  if(button)button.disabled=true;
  try{
    await window.AllstarTicketService?.submitTicket?.({
      category:fields.get("category"),
      subject:fields.get("subject"),
      description:fields.get("description")
    });
    form.reset();
    if(status){status.className="ticket-status success";status.textContent="Ticket envoy\u00e9. Merci pour ton retour !";}
  }catch(error){
    console.warn("[TICKET] Envoi impossible.",error);
    if(status){status.className="ticket-status error";status.textContent=error?.message||"Impossible d'envoyer le ticket pour le moment.";}
  }finally{
    if(button)button.disabled=false;
  }
}
function toggleOptions(){document.getElementById("optionsMenu").classList.toggle("active")}
function hideOptions(){document.getElementById("optionsMenu")?.classList.remove("active")}

const QUICK_SHORTCUTS_KEY="allstarsQuickShortcuts";
const DEFAULT_QUICK_SHORTCUTS=Object.freeze({
  menu:"KeyM",
  nextMusic:"KeyS",
  toggleMusic:"Space",
  previousMusic:"KeyP"
});
let quickShortcutCapture=null;
let quickShortcuts=readQuickShortcuts();

function readQuickShortcuts(){
  try{
    const shortcuts={...DEFAULT_QUICK_SHORTCUTS,...JSON.parse(localStorage.getItem(QUICK_SHORTCUTS_KEY)||"{}")};
    if(shortcuts.menu==="Escape"){
      shortcuts.menu=DEFAULT_QUICK_SHORTCUTS.menu;
      localStorage.setItem(QUICK_SHORTCUTS_KEY,JSON.stringify(shortcuts));
    }
    return shortcuts;
  }catch{
    return {...DEFAULT_QUICK_SHORTCUTS};
  }
}
function saveQuickShortcuts(){
  try{localStorage.setItem(QUICK_SHORTCUTS_KEY,JSON.stringify(quickShortcuts))}catch{}
}
function shortcutCodeLabel(code){
  const labels={Escape:"Échap",Space:"Espace",Enter:"Entrée",Backspace:"Retour arrière",Delete:"Suppr",ArrowUp:"Flèche haut",ArrowDown:"Flèche bas",ArrowLeft:"Flèche gauche",ArrowRight:"Flèche droite"};
  if(labels[code])return labels[code];
  if(/^Key[A-Z]$/.test(code))return code.slice(3);
  if(/^Digit\d$/.test(code))return code.slice(5);
  return String(code||"").replace(/^Numpad/,"Pavé ");
}
function setShortcutStatus(message="",isError=false){
  document.querySelectorAll(".shortcut-status").forEach(status=>{
    status.textContent=message;
    status.classList.toggle("error",isError);
  });
}
function renderQuickShortcuts(){
  document.querySelectorAll("[data-shortcut-action]").forEach(button=>{
    const action=button.dataset.shortcutAction;
    const label=button.querySelector("b");
    if(label)label.textContent=quickShortcutCapture===action ? "Appuie sur une touche..." : shortcutCodeLabel(quickShortcuts[action]);
    button.classList.toggle("capturing",quickShortcutCapture===action);
  });
}
function beginQuickShortcutCapture(action){
  quickShortcutCapture=action;
  setShortcutStatus("Appuie sur la touche souhaitée.");
  renderQuickShortcuts();
}
function resetQuickShortcuts(){
  quickShortcuts={...DEFAULT_QUICK_SHORTCUTS};
  quickShortcutCapture=null;
  saveQuickShortcuts();
  setShortcutStatus("Touches par défaut restaurées.");
  renderQuickShortcuts();
}
function setOptionsTab(tab="general"){
  const shortcuts=tab==="shortcuts";
  const saves=tab==="saves";
  const menu=document.getElementById("optionsMenu");
  const section=document.getElementById("shortcutOptions");
  menu?.classList.toggle("shortcut-tab-active",shortcuts||saves);
  if(section)section.hidden=!shortcuts;
  const saveSection=document.getElementById("saveRecoveryOptions");
  if(saveSection)saveSection.hidden=!saves;
  for(const [name,id] of [["general","generalOptionsTab"],["shortcuts","shortcutsOptionsTab"],["saves","saveOptionsTab"]]){
    const button=document.getElementById(id),active=name===(shortcuts?"shortcuts":saves?"saves":"general");
    button?.classList.toggle("active",active);button?.setAttribute("aria-selected",String(active));
  }
}
function setHomeOptionsTab(tab="general"){
  const shortcuts=tab==="shortcuts";
  const saves=tab==="saves";
  document.querySelectorAll(".home-general-options").forEach(section=>{section.hidden=shortcuts||saves});
  const section=document.querySelector(".shortcut-options-home");
  if(section)section.hidden=!shortcuts;
  const saveSection=document.querySelector(".save-options-home");if(saveSection)saveSection.hidden=!saves;
  for(const [name,id] of [["general","homeGeneralOptionsTab"],["shortcuts","homeShortcutsOptionsTab"],["saves","homeSaveOptionsTab"]]){
    const button=document.getElementById(id),active=name===(shortcuts?"shortcuts":saves?"saves":"general");
    button?.classList.toggle("active",active);button?.setAttribute("aria-selected",String(active));
  }
}
function wireQuickShortcuts(){
  document.querySelectorAll("[data-shortcut-action]").forEach(button=>{
    button.addEventListener("click",()=>beginQuickShortcutCapture(button.dataset.shortcutAction));
  });
  renderQuickShortcuts();
}
function isShortcutInputTarget(target){
  return Boolean(target?.closest?.("input,select,textarea,button,[contenteditable='true']"));
}
function handleMenuShortcut(){
  if(document.getElementById("sessionModal")?.classList.contains("active")){
    closeSessionModal();
    return;
  }
  if(document.getElementById("game")?.classList.contains("active")){
    toggleOptions();
    return;
  }
  if(document.getElementById("menu")?.classList.contains("active"))toggleHomeQuickPanel();
}
function handleQuickShortcutKey(event){
  if(quickShortcutCapture){
    event.preventDefault();
    event.stopPropagation();
    if(["ShiftLeft","ShiftRight","ControlLeft","ControlRight","AltLeft","AltRight","MetaLeft","MetaRight"].includes(event.code))return;
    if(event.code==="Escape"){
      quickShortcutCapture=null;
      setShortcutStatus("Échap reste réservé au menu de fermeture.",true);
      renderQuickShortcuts();
      return;
    }
    const duplicate=Object.entries(quickShortcuts).find(([action,code])=>action!==quickShortcutCapture&&code===event.code);
    if(duplicate){
      setShortcutStatus(`Cette touche est déjà utilisée pour « ${shortcutActionLabel(duplicate[0])} ».`,true);
      return;
    }
    quickShortcuts[quickShortcutCapture]=event.code;
    quickShortcutCapture=null;
    saveQuickShortcuts();
    setShortcutStatus("Touche enregistrée.");
    renderQuickShortcuts();
    return;
  }
  if(event.repeat||event.ctrlKey||event.altKey||event.metaKey)return;
  if(event.code==="Escape"){
    event.preventDefault();
    if(document.getElementById("sessionModal")?.classList.contains("active")){
      closeSessionModal();
      return;
    }
    if(document.getElementById("optionsMenu")?.classList.contains("active")){
      hideOptions();
      return;
    }
    openSessionModal();
    return;
  }
  if(isShortcutInputTarget(event.target))return;
  const action=Object.keys(quickShortcuts).find(name=>quickShortcuts[name]===event.code);
  if(!action)return;
  event.preventDefault();
  if(action==="menu")handleMenuShortcut();
  if(action==="nextMusic")playNextTheme();
  if(action==="toggleMusic")toggleThemePause();
  if(action==="previousMusic")playPreviousTheme();
}
function shortcutActionLabel(action){
  return {menu:"Menu",nextMusic:"Musique suivante",toggleMusic:"Couper / reprendre la musique",previousMusic:"Musique précédente"}[action]||action;
}

const DISPLAY_SETTINGS_KEY="allstarsDisplaySettings";
function readDisplaySettings(){
  try{
    return {...{fullscreen:true,resolution:"1600x900"},...JSON.parse(localStorage.getItem(DISPLAY_SETTINGS_KEY)||"{}")};
  }catch{
    return {fullscreen:true,resolution:"1600x900"};
  }
}
function writeDisplaySettings(settings){
  try{localStorage.setItem(DISPLAY_SETTINGS_KEY,JSON.stringify(settings))}catch{}
}
function selectedResolutionSize(value){
  const match=String(value||"1600x900").match(/^(\d+)x(\d+)$/);
  return match ? {width:Number(match[1]),height:Number(match[2])} : {width:1600,height:900};
}
async function applyDisplaySettings(settings=readDisplaySettings()){
  writeDisplaySettings(settings);
  document.querySelectorAll(".fullscreen-control").forEach(input=>{input.checked=Boolean(settings.fullscreen)});
  document.querySelectorAll(".resolution-control").forEach(select=>{
    select.value=settings.resolution||"1600x900";
    select.disabled=Boolean(settings.fullscreen&&window.AllstarDesktop?.isElectron);
  });
  if(!window.AllstarDesktop)return;
  if(settings.fullscreen){
    await window.AllstarDesktop.setFullscreen?.(true);
  }else{
    const size=selectedResolutionSize(settings.resolution);
    await window.AllstarDesktop.setResolution?.(size.width,size.height);
  }
}
function wireDisplayOptions(){
  const settings=readDisplaySettings();
  document.querySelectorAll(".fullscreen-control").forEach(input=>{
    input.checked=Boolean(settings.fullscreen);
    input.addEventListener("change",()=>{
      const next={...readDisplaySettings(),fullscreen:input.checked};
      applyDisplaySettings(next);
    });
  });
  document.querySelectorAll(".resolution-control").forEach(select=>{
    select.value=settings.resolution||"1600x900";
    select.addEventListener("change",()=>{
      const next={...readDisplaySettings(),resolution:select.value,fullscreen:false};
      applyDisplaySettings(next);
    });
  });
  applyDisplaySettings(settings);
}
async function showInstalledVersion(){
  const target=document.getElementById("appVersion");
  if(!target)return;
  if(new URLSearchParams(location.search).get("mobile")==="1"){
    target.textContent="Bêta ouverte - Version mobile";
    return;
  }
  try{
    const version=await window.AllstarDesktop?.getAppVersion?.();
    target.textContent=version ? `Bêta ouverte - Version ${version}` : "Bêta ouverte - Version navigateur";
  }catch{
    target.textContent="Version inconnue";
  }
}
function openSessionModal(title="Pause", body="Que veux-tu faire ?"){
  const modal=document.getElementById("sessionModal");
  const titleEl=document.getElementById("sessionModalTitle");
  const bodyEl=document.getElementById("sessionModalBody");
  if(titleEl)titleEl.textContent=title;
  if(bodyEl)bodyEl.textContent=body;
  modal?.classList.add("active");
}
function closeSessionModal(){document.getElementById("sessionModal")?.classList.remove("active")}
function requestProfileLogout(){openSessionModal("Déconnexion","Se déconnecter du compte ALLSTAR et revenir à l'écran de connexion ?")}
function requestQuitGame(){openSessionModal("Quitter le jeu","Fermer ALLSTAR maintenant ?")}
async function confirmProfileLogout(){
  closeSessionModal();
  await logoutProfileAccount();
  show("saveScreen");
  renderSaveScreen();
}
async function confirmQuitGame(){
  closeSessionModal();
  try{
    await Promise.race([
      Promise.resolve().then(()=>pushCloudSaveNow()).catch(()=>{}),
      new Promise(resolve=>setTimeout(resolve,800))
    ]);
  }catch{}
  if(window.AllstarDesktop?.quitApp){
    try{
      await window.AllstarDesktop.quitApp();
    }catch{
      window.close();
    }
    return;
  }
  showMenu();
}
const profileUiState={user:null,profile:null,loading:false,message:"",requestId:0};
function escapeHtml(value){
  return String(value ?? "").replace(/[&<>"']/g, char=>({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    "\"":"&quot;",
    "'":"&#39;"
  }[char]));
}
function profileErrorMessage(error){
  if(error?.code==="allstar/save-protection"||error?.code==="allstar/save-setup-required")return error.message;
  const code=String(error?.code || error?.message || "");
  if(code.includes("auth/email-already-in-use"))return "Cette adresse est déjà utilisée.";
  if(code.includes("auth/invalid-email"))return "Adresse e-mail invalide.";
  if(code.includes("auth/weak-password"))return "Mot de passe trop court.";
  if(code.includes("auth/missing-password"))return "Entre ton mot de passe.";
  if(code.includes("auth/user-not-found"))return "Aucun compte trouvé avec cette adresse.";
  if(code.includes("auth/operation-not-allowed"))return "Active le fournisseur E-mail / Mot de passe dans Firebase Authentication.";
  if(code.includes("auth/invalid-credential") || code.includes("auth/wrong-password"))return "Identifiants incorrects.";
  if(code.includes("auth/network-request-failed"))return "Connexion Firebase indisponible.";
  if(code.includes("permission-denied"))return "Compte connecté, mais le profil cloud est bloqué par les règles Firestore.";
  if(code.includes("Firebase non configuré") || code.includes("Firebase non configure"))return "Firebase n'est pas configuré.";
  return code ? `Action impossible : ${code}` : "Action impossible pour le moment.";
}
function firebaseModeLabel(){
  const status=window.AllstarFirebaseService?.firebaseStatus?.();
  if(!status?.configured)return "Firebase non configuré";
  return status.status==="ready" ? "Firebase connecté" : "Firebase prêt, connexion à la demande";
}
async function renderProfileScreen(message=""){
  const root=document.getElementById("profileContent");
  if(!root)return;
  profileUiState.message=message;
  if(!window.AllstarAuthService || !window.AllstarFirebaseService?.firebaseStatus?.().configured){
    renderProfileContent("Profil local");
    return;
  }
  try{
    const user=await window.AllstarAuthService.getCurrentUser();
    profileUiState.user=user;
    if(!user){
      profileUiState.profile=null;
      renderProfileContent(message);
      return;
    }
    const fallbackName=String(user.displayName||user.email||"Joueur ALLSTAR").trim().split("@")[0].slice(0,24)||"Joueur ALLSTAR";
    profileUiState.profile={...localProfileProgress(),pseudo:fallbackName,email:user.email||""};
    renderProfileContent(message);
    if(profileUiState.loading)return;
    const requestId=++profileUiState.requestId;
    profileUiState.loading=true;
    void window.AllstarProfileService.ensureUserProfile(user).then(profile=>{
      if(requestId!==profileUiState.requestId||profileUiState.user?.uid!==user.uid)return;
      if(profile)profileUiState.profile=profile;
      renderProfileContent(message);
    }).catch(error=>{
      if(requestId!==profileUiState.requestId)return;
      console.warn("[PROFILE] Chargement cloud indisponible.",error);
    }).finally(()=>{
      if(requestId===profileUiState.requestId)profileUiState.loading=false;
    });
  }catch(error){
    renderProfileContent(profileErrorMessage(error), true);
  }
}
function localProfileProgress(){
  loadPlayerState();
  playerState.profileProgress=window.AllstarRankingService.normalizeProgress(playerState.profileProgress||{});
  return playerState.profileProgress;
}
function countUniqueOwnedCards(){
  loadPlayerState();
  return Object.values(playerState.collection||{}).filter(count=>Number(count)>0).length;
}
function profileProgressView(profile){
  const progress=window.AllstarRankingService.normalizeProgress(profile||{});
  const rank=window.AllstarRankingService.rankForProgress(progress);
  const nextXp=window.AllstarRankingService.xpForNextLevel(progress.level);
  const xpPct=Math.max(0,Math.min(100,(progress.xp/nextXp)*100));
  return {progress,rank,nextXp,xpPct};
}
function renderProfileStats(profile, connected){
  const {progress,rank,nextXp,xpPct}=profileProgressView(profile);
  const uniqueOwned=countUniqueOwnedCards();
  const tryoutText=rank.id==="tryouts" ? `${progress.rankedMatches}/${window.AllstarRankingService.TRYOUT_MATCHES} matchs` : `${progress.elo} ELO`;
  const totalMatches=Number(progress.wins||0)+Number(progress.losses||0);
  const pseudo=escapeHtml(progress.pseudo||profileUiState.user?.displayName||"Joueur ALLSTAR");
  const hallOfFame=progress.hallOfFame ? '<span class="profile-hof-badge" title="Hall of Fame">Hall of Fame</span>' : "";
  const titleOptions=Array.from(new Set(progress.titles||["Rookie"])).map(title=>`<option value="${escapeHtml(title)}"${title===progress.title?" selected":""}>${escapeHtml(title)}</option>`).join("");
  return `
    <div class="profile-showcase">
      <section class="profile-identity-panel">
        <span class="profile-eyebrow">Fiche officielle</span>
        <h2>${pseudo}${hallOfFame}</h2>
        <div class="profile-active-title">${escapeHtml(progress.title || "Rookie")}</div>
        <div class="profile-title-picker"><label for="profileTitleSelect">Titre</label><select id="profileTitleSelect" onchange="selectProfileTitle(this.value)">${titleOptions}</select></div>
      </section>
      <section class="profile-level-panel">
        <div class="profile-panel-heading"><span>Niveau</span><strong>${escapeHtml(progress.level)}</strong></div>
        <div class="profile-xp-track"><div class="profile-xp-fill" style="width:${xpPct.toFixed(1)}%"></div></div>
        <div class="profile-level-detail">${escapeHtml(progress.xp)} / ${escapeHtml(nextXp)} XP</div>
        <div class="profile-small-note">${escapeHtml(progress.totalXp)} XP total</div>
      </section>
      <section class="profile-rank-panel">
        <span class="profile-eyebrow">Classement</span>
        <strong>${escapeHtml(rank.label)}</strong>
        <em>${escapeHtml(tryoutText)}</em>
        <small>${rank.id==="tryouts" ? "Évaluation en cours" : "Classement compétitif"}</small>
      </section>
    </div>
    <div class="profile-record-grid">
      <div class="profile-record"><span>Victoires</span><strong>${escapeHtml(progress.wins)}</strong></div>
      <div class="profile-record"><span>Défaites</span><strong>${escapeHtml(progress.losses)}</strong></div>
      <div class="profile-record"><span>Matchs</span><strong>${escapeHtml(totalMatches)}</strong></div>
      <div class="profile-record"><span>Win rate</span><strong>${escapeHtml(window.AllstarRankingService.winrate(progress.wins,progress.losses))}</strong></div>
      <div class="profile-record"><span>Série</span><strong>${escapeHtml(progress.currentStreak)}</strong></div>
      <div class="profile-record"><span>Meilleure série</span><strong>${escapeHtml(progress.bestStreak)}</strong></div>
    </div>
    <div class="profile-highlights">
      <div><span>Meilleur rang</span><strong>${escapeHtml(progress.bestRank)}</strong></div>
      <div><span>Hall of Fame</span><strong>${progress.hallOfFame?"Oui":"Non"}</strong></div>
      <div><span>Collection</span><strong>${escapeHtml(uniqueOwned)} <small>/ ${escapeHtml(CARD_DATA.length)} cartes</small></strong></div>
      <div><span>Classé</span><strong>${escapeHtml(progress.rankedMatches)} match${progress.rankedMatches>1?"s":""}</strong></div>
    </div>
  `;
}

const CARD_SLEEVES=[
  {id:"classic",label:"Classique",filter:"none",art:"assets/branding/allstars_card_back.png"},
  {id:"noel",label:"Étoile givrée",filter:"none",art:"assets/noel/etoile-givree.png",acquisition:"Boutique de Noël 2026 · 15 sucres d’orge"},
  {id:"halloween",label:"Halloween",filter:"none",art:"assets/branding/allstars_card_back_halloween.png",acquisition:"Distribué lors de l’événement d’Halloween 2026"}
];
function christmasReleased(){return typeof CHRISTMAS_AUDIO_START==="number"&&Date.now()>=CHRISTMAS_AUDIO_START}
function normalizeSleeveId(id){return CARD_SLEEVES.some(item=>item.id===id)?id:"classic"}
function ownsCardSleeve(id){return id==="classic"||Boolean(playerState.cosmeticInventory?.sleeves?.[id])}
function equippedCardSleeve(){return ownsCardSleeve(playerState.sleeveId)?normalizeSleeveId(playerState.sleeveId):"classic"}
function selectedCardSleeve(){loadPlayerState();return equippedCardSleeve()}
function sleeveFilter(id){return CARD_SLEEVES.find(item=>item.id===normalizeSleeveId(id)).filter}
function sleeveArt(id){return `url('${new URL(CARD_SLEEVES.find(item=>item.id===normalizeSleeveId(id)).art,document.baseURI).href}')`}
function setSleeveStyle(el,id){
  if(!el?.style)return;
  el.style.setProperty("--card-back-filter",sleeveFilter(id));
  el.style.setProperty("--card-back-art",sleeveArt(id));
}
function renderSleevePicker(){
  return `<section class="sleeve-picker"><h3>Protège-cartes</h3><div class="sleeve-options">${CARD_SLEEVES.filter(item=>item.id!=="noel"||christmasReleased()||ownsCardSleeve(item.id)).map(item=>{
    const owned=ownsCardSleeve(item.id),equipped=equippedCardSleeve()===item.id;
    return `<button type="button" class="sleeve-option${equipped?" selected":""}${owned?"":" is-unowned"}" aria-pressed="${equipped}" aria-disabled="${!owned}" aria-describedby="cardSleeveAcquisition" onmouseenter="showSleeveAcquisition('${item.id}')" onfocus="showSleeveAcquisition('${item.id}')" onclick="selectCardSleeve('${item.id}')"><span class="sleeve-preview" style="--card-back-filter:${item.filter};--card-back-art:${sleeveArt(item.id)}">${owned?"":'<span class="collection-count is-unowned sleeve-unowned-badge">Non possédé</span>'}</span><strong>${escapeHtml(item.label)}</strong>${owned?`<small>${equipped?"Équipé":"Choisir"}</small>`:""}</button>`;
  }).join("")}</div><p id="cardSleeveAcquisition" class="sleeve-acquisition" aria-live="polite" hidden></p></section>`;
}
function showSleeveAcquisition(id){
  const target=document.getElementById("cardSleeveAcquisition");
  if(!target)return;
  const item=CARD_SLEEVES.find(sleeve=>sleeve.id===id);
  target.textContent=item&&!ownsCardSleeve(id)?item.acquisition||"":"";
  target.hidden=!target.textContent;
}
function selectCardSleeve(id){
  if(!CARD_SLEEVES.some(item=>item.id===id))return;
  loadPlayerState();
  if(!ownsCardSleeve(id)){showSleeveAcquisition(id);return;}
  playerState.sleeveId=id;
  savePlayerState();
  renderProfileContent();
}
function applyCardSleeves(){
  const own=equippedCardSleeve();
  setSleeveStyle(document.body,own);
  if(!G)return;
  let enemy=G.ai?.sleeveId||"classic";
  if(isOnlineMatch()){
    const ctx=onlineContext();
    enemy=window.getOnlineMultiplayerContext?.()?.room?.players?.[ctx.opponentSlot]?.profile?.sleeveId||enemy;
  }
  document.querySelectorAll("#game .left-panel .pile-card").forEach(el=>setSleeveStyle(el,own));
  document.querySelectorAll("#enemyHand,#game .enemy-piles .pile-card").forEach(el=>setSleeveStyle(el,enemy));
}

async function selectProfileTitle(title){
  loadPlayerState();
  const progress=window.AllstarRankingService.normalizeProgress(playerState.profileProgress||profileUiState.profile||{});
  if(!(progress.titles||[]).includes(title))return;
  progress.title=title;
  playerState.profileProgress=progress;
  savePlayerState();
  profileUiState.profile={...(profileUiState.profile||{}),...progress};
  try{
    const user=profileUiState.user||await window.AllstarAuthService?.getCurrentUser?.();
    if(user)profileUiState.profile=await window.AllstarProfileService.updateUserProfile(user.uid,progress);
  }catch(error){
    showSystemToast("Titre sauvegardé localement.");
  }
  renderProfileContent();
}
function renderProfileContent(message="", isError=false){
  const root=document.getElementById("profileContent");
  if(!root)return;
  const profile=profileUiState.profile || localProfileProgress();
  const user=profileUiState.user;
  const pseudo=escapeHtml(profile.pseudo || user?.displayName || "Invité");
  const email=escapeHtml(profile.email || user?.email || "");
  const uid=escapeHtml(user?.uid ? `${user.uid.slice(0,8)}...` : "local");
  const statusClass=isError ? "profile-status profile-error" : "profile-status";
  const progress=window.AllstarRankingService.normalizeProgress(profile);
  const stats=renderProfileStats(progress, Boolean(user))+renderSleevePicker();
  if(user){
    root.innerHTML=`
      <div class="profile-stats-shell">
        ${stats}
      </div>
    `;
    return;
  }
  root.innerHTML=`
    <div class="profile-stats-shell">
      ${stats}
      <div class="profile-actions profile-login-inline">
        <button class="profile-action gold" type="button" onclick="show('saveScreen');renderSaveScreen()">Connexion</button>
      </div>
    </div>
  `;
}
function setAccountView(viewId){
  ["accountChoiceView","accountLoginView","accountCreateView"].forEach(id=>{
    document.getElementById(id)?.classList.toggle("active",id===viewId);
  });
  setSaveStatus("");
}
function showAccountChoice(){
  setAccountView("accountChoiceView");
}
async function showAccountLogin(){
  setAccountView("accountLoginView");
  await restoreRememberedCredentials();
}
function showAccountCreate(){
  setAccountView("accountCreateView");
}
function profileCredentials(mode="login"){
  if(mode==="create"){
    return {
      pseudo:document.getElementById("createPseudo")?.value || "",
      email:document.getElementById("createEmail")?.value || "",
      password:document.getElementById("createPassword")?.value || ""
    };
  }
  return {
    pseudo:"",
    email:document.getElementById("loginEmail")?.value || "",
    password:document.getElementById("loginPassword")?.value || ""
  };
}
async function restoreRememberedCredentials(){
  const desktop=window.AllstarDesktop;
  if(!desktop?.getRememberedCredentials)return;
  try{
    const credentials=await desktop.getRememberedCredentials();
    if(!credentials?.remember)return;
    const email=document.getElementById("loginEmail");
    const password=document.getElementById("loginPassword");
    const remember=document.getElementById("rememberCredentials");
    if(email)email.value=credentials.email||"";
    if(password)password.value=credentials.password||"";
    if(remember)remember.checked=true;
  }catch{}
}
function loginRememberChoice(){
  return Boolean(document.getElementById("rememberCredentials")?.checked);
}
async function saveRememberedCredentials({email="",password="",remember=false}={}){
  const desktop=window.AllstarDesktop;
  if(!desktop?.setRememberedCredentials)return;
  try{await desktop.setRememberedCredentials({email,password,remember})}catch{}
}
function profileResultMessage(action,result){
  if(result?.profileError)return `${action}. ${profileErrorMessage(result.profileError)}`;
  return action;
}
let cloudSaveSyncTimer=null;
let cloudSaveHydrating=false;
let cloudSaveHydrationRequest=0;
let accountSaveSession=null;
let accountSaveChain=Promise.resolve();
let pendingAccountTransfer=null;
// Ordinary imports stay suspended. Only exact, reviewed recovery files pass.
const ACCOUNT_TRANSFER_SUSPENDED=true;
const APPROVED_ACCOUNT_RECOVERY_HASHES=["a22cb039ac10a6661a8c5c636186b37b7ae508eec7dbc21e8d7194df6978a628","6e907bfca896440a5d4d72dd190eecf0fa5c22be827e1e9862bed1af7cfd188c"];
const ACCOUNT_TRANSFER_PAUSE_MESSAGE="Le transfert de sauvegarde ordinaire est temporairement suspendu. Seuls les fichiers de récupération vérifiés et fournis par l’équipe ALLSTAR sont acceptés. Conservez votre export original. Aucun import n’a été effectué.";
let accountTransferCommitting=false;
let pcLinkPreparing=false;
let accountTransferReviewRequest=0;
async function accountTransferHash(bundle){
  if(!window.crypto?.subtle)return null;
  function stable(value){
    if(Array.isArray(value))return value.map(stable);
    if(value&&typeof value==="object")return Object.fromEntries(Object.keys(value).sort().map(key=>[key,stable(value[key])]));
    return value;
  }
  const digest=await window.crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(stable(bundle))));
  const hash=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,"0")).join("");
  return hash;
}
async function approvedAccountRecoveryHash(bundle){
  const hash=await accountTransferHash(bundle);
  return APPROVED_ACCOUNT_RECOVERY_HASHES.includes(hash)?hash:null;
}
function preparedPcExport(player,decks,uid){
  if(player?.profileProgress?.uid&&player.profileProgress.uid!==uid)throw new Error("La copie locale correspond à un autre compte. Elle n’a pas été exportée.");
  const source=JSON.parse(JSON.stringify({playerState:player,deckState:decks}));
  const retiredCards={};
  for(const [key,n] of Object.entries(source.playerState.collection||{}))if(!cardByKey(key)){
    if(key!=="legende_managers_yann_le_kersaudec")throw new Error("Une ancienne carte doit être vérifiée par l’équipe ALLSTAR avant l’export.");
    retiredCards[key]=n;delete source.playerState.collection[key];
  }
  source.playerState.profileProgress=window.AllstarRankingService.normalizeProgress(source.playerState.profileProgress||{});
  return validateAccountTransfer({format:"allstar-account-transfer-v1",accountUid:uid,createdAt:Date.now(),...source,recovery:{retiredCards}},uid);
}
function buildAccountTransferExport(){
  if(accountSaveSession?.blocked&&accountSaveSession.pcSource&&window.AllstarDesktop?.isElectron){
    const source=accountSaveSession.pcSource;
    return preparedPcExport(source.playerState,source.deckState,accountSaveSession.uid);
  }
  if(!accountSaveSession||accountSaveSession.blocked||cloudSaveHydrating)throw new Error("Connectez-vous à votre compte ALLSTAR et terminez sa vérification avant d’exporter sa sauvegarde.");
  loadPlayerState();loadDeckState();
  return preparedPcExport(serializedPlayerState(),serializedDeckState(),accountSaveSession.uid);
}
async function exportAccountSave(){
  if(isGuestSave()){showSystemToast('Cette partie est en mode invité. Utilisez « Enregistrer ma progression invitée sur un compte » dans Options → Sauvegarde.',6500);return;}
  const desktop=window.AllstarDesktop;
  if(!desktop?.isElectron||typeof desktop.exportSave!=="function")return;
  const buttons=document.querySelectorAll(".desktop-save-export");
  buttons.forEach(button=>button.disabled=true);
  try{
    const session=accountSaveSession;
    const user=await window.AllstarAuthService?.getCurrentUser?.();
    if(!session||session!==accountSaveSession||user?.uid!==session.uid)throw new Error("Connectez-vous à votre compte ALLSTAR avant d’exporter sa sauvegarde.");
    const bundle=buildAccountTransferExport();
    const generation=session.generation;
    const remote=await window.AllstarSaveService.loadPlayerData(session.uid);
    if(session!==accountSaveSession||generation!==session.generation)throw new Error("La progression ou le compte a changé. Recommencez l’export.");
    const result=await desktop.exportSave(JSON.stringify(bundle));
    if(result?.canceled)return;
    if(window.AllstarSaveService.isAccountLinkComplete(remote)){showSystemToast("Copie de secours exportée. La synchronisation du compte est déjà activée.",6000);return;}
    await window.AllstarSaveService.registerPcSaveExport(session.uid,bundle,await accountTransferHash(bundle),window.AllstarSaveService.progressionToken(remote),window.AllstarSaveService.migrationProfileToken(remote));
    showSystemToast("Sauvegarde PC exportée et vérifiée pour ce compte. Sur téléphone, choisissez ce fichier dans le parcours de liaison.",9000);
    const status=document.getElementById("pcProtectedExportStatus");
    if(status)status.textContent="Fichier exporté et vérifié. Transférez-le sur le téléphone, puis choisissez-le dans le parcours de liaison.";
  }catch(error){showSystemToast(error.message||"Impossible d’exporter la sauvegarde.",6000);}
  finally{buttons.forEach(button=>button.disabled=false);}
}

let protectedLocalSyncReview=null;
let protectedLocalSyncBusy=false;
async function reviewProtectedLocalSync(){
  const session=accountSaveSession,status=document.getElementById("protectedCopyStatus"),confirm=document.getElementById("confirmProtectedLocalSyncButton");
  protectedLocalSyncReview=null;if(confirm)confirm.hidden=true;
  if(protectedLocalSyncBusy)return;
  try{
    const user=await window.AllstarAuthService.getCurrentUser();
    if(!session?.blocked||!session.pcSource||user?.uid!==session.uid||session!==accountSaveSession)throw new Error("Reconnectez-vous au même compte pour vérifier la copie conservée.");
    const bundle=preparedPcExport(session.pcSource.playerState,session.pcSource.deckState,session.uid);
    const remote=await window.AllstarSaveService.loadPlayerData(session.uid);
    if(session!==accountSaveSession)return;
    if(!window.AllstarSaveService.isAccountLinkComplete(remote)||remote.pendingPcTransfer)throw new Error("Terminez d’abord la liaison de votre sauvegarde PC.");
    const regression=window.AllstarSaveService.regressionReason(remotePlayerState(remote),bundle.playerState);
    if(regression)throw new Error(regression+" Synchronisation refusée : la copie doit conserver chaque carte déjà possédée sur le compte.");
    const data=buildLinkedPcTransferData(bundle,remote);
    protectedLocalSyncReview={session,bundle,remote,token:window.AllstarSaveService.progressionToken(remote),profileToken:window.AllstarSaveService.migrationProfileToken(remote),hash:await accountTransferHash(session.pcSource),data};
    if(session!==accountSaveSession){protectedLocalSyncReview=null;return;}
    if(status)status.textContent=`Compte : ${transferSummary(remotePlayerState(remote),remoteDeckState(remote))}\nCopie à synchroniser : ${transferSummary(data.playerState,data.deckState)}\nChaque carte du compte est conservée. Les crédits et paquets gagnés seront ceux de la copie locale, sans addition. Les deux progressions seront conservées pour récupération. Vérifiez ces valeurs avant de confirmer.`;
    if(confirm)confirm.hidden=false;
  }catch(error){if(status)status.textContent=error.message;}
}
async function confirmProtectedLocalSync(){
  const review=protectedLocalSyncReview,session=accountSaveSession,status=document.getElementById("protectedCopyStatus"),button=document.getElementById("confirmProtectedLocalSyncButton");
  if(protectedLocalSyncBusy||!review||review.session!==session||!session?.blocked)return;
  protectedLocalSyncBusy=true;if(button)button.disabled=true;
  let committed=false;
  try{
    const user=await window.AllstarAuthService.getCurrentUser();
    if(user?.uid!==session.uid||session!==accountSaveSession)throw new Error("Le compte connecté a changé.");
    preparedPcExport(session.pcSource.playerState,session.pcSource.deckState,session.uid);
    if(await accountTransferHash(session.pcSource)!==review.hash)throw new Error("La copie locale a changé ; recommencez la vérification.");
    if(session!==accountSaveSession)throw new Error("Le compte connecté a changé.");
    // Preserve raw local evidence before any write. The service atomically
    // preserves the account's previous state and rechecks every card as well.
    preserveAccountLocalCopy(session.uid,"before-protected-local-sync",session.pcSource);
    await window.AllstarSaveService.commitProtectedLocalProgression(session.uid,review.data,review.token,review.profileToken);
    committed=true;protectedLocalSyncReview=null;
    if(session!==accountSaveSession)return;
    accountSaveSession=null;await hydrateCloudSaveForUser(user);
    document.getElementById("accountSaveProtection")?.classList.remove("active");
    document.getElementById("accountSaveConflict")?.classList.remove("active");
    G=null;enterSavedGame();cloudSaveStatus("Copie conservée synchronisée ✓",3000);
  }catch(error){
    if(status)status.textContent=committed?"La copie a bien été enregistrée sur le compte, mais son affichage n’a pas pu être rechargé. Fermez puis rouvrez ALLSTAR ; ne refaites pas la synchronisation.":error.message;
    if(!committed){protectedLocalSyncReview=null;if(button)button.hidden=true;}
  }finally{protectedLocalSyncBusy=false;if(button)button.disabled=false;}
}
async function preparePcAccountLink(){
  const status=document.getElementById("pcProtectedExportStatus");
  if(!window.AllstarDesktop?.isElectron||pcLinkPreparing)return;
  pcLinkPreparing=true;
  const buttons=document.querySelectorAll('.desktop-save-link,#pcProtectedExport button[onclick="preparePcAccountLink()"]');
  buttons.forEach(button=>button.disabled=true);
  try{
    const session=accountSaveSession,user=await window.AllstarAuthService?.getCurrentUser?.();
    if(!session||user?.uid!==session.uid)throw new Error("Connectez-vous au même compte ALLSTAR sur le PC.");
    const bundle=buildAccountTransferExport();
    const generation=session.generation;
    const remote=await window.AllstarSaveService.loadPlayerData(session.uid);
    if(session!==accountSaveSession||generation!==session.generation)throw new Error("La progression ou le compte a changé. Recommencez la préparation.");
    await window.AllstarSaveService.registerPcSaveExport(session.uid,bundle,await accountTransferHash(bundle),window.AllstarSaveService.progressionToken(remote),window.AllstarSaveService.migrationProfileToken(remote));
    const message="Sauvegarde PC préparée sans remplacer la progression du compte. Sur téléphone, touchez « Récupérer depuis le PC » puis vérifiez le récapitulatif.";
    if(status)status.textContent=message;showSystemToast(message,10000);
  }catch(error){if(status)status.textContent=error.message;showSystemToast(error.message,8000);}
  finally{pcLinkPreparing=false;buttons.forEach(button=>button.disabled=false);}
}
async function receivePreparedPcSave(){
  const session=accountSaveSession,status=document.getElementById("accountSaveSetupStatus");
  if(!session)return;
  try{
    const user=await window.AllstarAuthService.getCurrentUser();
    if(user?.uid!==session.uid)throw new Error("Reconnectez-vous au même compte ALLSTAR.");
    const remote=await window.AllstarSaveService.loadPlayerData(session.uid);
    if(session!==accountSaveSession)throw new Error("Le compte connecté a changé.");
    const prepared=remote?.pendingPcTransfer;
    if(!prepared?.bundle)throw new Error("Aucune copie PC n’est encore préparée. Sur le PC à jour, utilisez « Préparer pour le téléphone », puis revenez ici.");
    validateAccountTransfer(prepared.bundle,session.uid);
    if(await accountTransferHash(prepared.bundle)!==prepared.hash)throw new Error("La copie préparée n’a pas pu être vérifiée. Aucun transfert effectué.");
    if(session.setup)session.setupRemote=remote;
    document.getElementById("accountSaveSetup")?.classList.remove("active");
    openAccountTransfer();
    document.getElementById("accountTransferFile").hidden=true;
    const title=document.getElementById("accountTransferTitle"),description=document.getElementById("accountTransferDescription");
    if(title)title.textContent="Confirmer la liaison PC / téléphone";
    if(description)description.textContent="La copie préparée sur votre PC a été retrouvée. Vérifiez les deux progressions avant de confirmer.";
    const text=JSON.stringify(prepared.bundle);
    await reviewAccountTransfer({size:new TextEncoder().encode(text).length,text:async()=>text});
  }catch(error){if(status)status.textContent=error.message;}
}
function closeAccountTransfer(){
  document.getElementById("accountTransferOverlay")?.classList.remove("active");
  if(accountSaveSession?.setup)showAccountSaveSetup(accountSaveSession.setupRemote);
}
function validateAccountTransfer(bundle,uid){
  if(bundle?.format!=="allstar-account-transfer-v1"||bundle.accountUid!==uid)throw new Error("Cette sauvegarde ne correspond pas au compte connecté.");
  const player=bundle.playerState,decks=bundle.deckState;
  if(!player?.collection||!Array.isArray(decks?.decks)||!Number.isSafeInteger(player.credits)||player.credits<0)throw new Error("Fichier de sauvegarde incomplet.");
  if(Object.entries(player.collection).some(([key,count])=>!cardByKey(key)||!Number.isSafeInteger(count)||count<0||count>10000))throw new Error("La collection contient une carte ou une quantité inconnue.");
  if(decks.decks.some(deck=>!Array.isArray(deck.cards)||deck.cards.some(key=>!cardByKey(key))))throw new Error("Un deck contient une carte inconnue.");
  return bundle;
}
function openAccountTransfer(){
  if(!accountSaveSession){showSystemToast("Connectez-vous au compte ALLSTAR à restaurer.",5000);return;}
  if(accountTransferCommitting)return;
  ++accountTransferReviewRequest;
  pendingAccountTransfer=null;
  document.getElementById("accountTransferReview").textContent=ACCOUNT_TRANSFER_SUSPENDED?ACCOUNT_TRANSFER_PAUSE_MESSAGE:"";
  document.getElementById("accountTransferConfirm").hidden=true;
  document.getElementById("accountTransferFile").disabled=false;
  document.getElementById("accountTransferFile").hidden=false;
  const title=document.getElementById("accountTransferTitle"),description=document.getElementById("accountTransferDescription");
  if(title)title.textContent="Transférer ma sauvegarde PC";
  if(description)description.textContent="Choisissez le fichier de sauvegarde du PC. Les données seront comparées avant toute modification du compte.";
  document.getElementById("accountTransferFile").value="";
  document.getElementById("accountTransferOverlay").classList.add("active");
}
function transferSummary(player,decks){
  const collection=player?.collection||{};
  return `${Object.keys(collection).filter(key=>Number(collection[key])>0).length} cartes différentes / ${Object.values(collection).reduce((sum,n)=>sum+Number(n||0),0)} exemplaires · ${decks?.decks?.length||0} decks · ${Number(player?.credits)||0} crédits · carrière ${Number(player?.careerUnlocked)||0}`;
}
function buildAccountTransferData(bundle,remote){
  const player=JSON.parse(JSON.stringify(bundle.playerState));
  const decks=JSON.parse(JSON.stringify(bundle.deckState));
  const normalize=window.AllstarRankingService.normalizeProgress;
  const local=normalize(player.profileProgress||{}),cloud=normalize(remote||{});
  const source=(Number(local.level)>Number(cloud.level)||(local.level===cloud.level&&Number(local.xp)>Number(cloud.xp)))?local:cloud;
  const earned={level:source.level,xp:source.xp,totalXp:Math.max(Number(local.totalXp)||0,Number(cloud.totalXp)||0),
    titles:Array.from(new Set([...(cloud.titles||[]),...(local.titles||[])])),
    careerXpWins:{...(cloud.careerXpWins||{}),...(local.careerXpWins||{})},
    levelRewards:{...(cloud.levelRewards||{}),...(local.levelRewards||{})},
    matchSettlements:{...(cloud.matchSettlements||{}),...(local.matchSettlements||{})},
    onlineMatchSettlements:{...(cloud.onlineMatchSettlements||{}),...(local.onlineMatchSettlements||{})}};
  player.profileProgress={...cloud,...earned};
  player.savedAt=Date.now();decks.savedAt=player.savedAt;
  return {...earned,playerState:player,deckState:decks,collection:player.collection,decks,
    mobileMigrationBackup:remote?.mobileMigrationBackup||{createdAt:player.savedAt,playerState:remotePlayerState(remote),deckState:remoteDeckState(remote),profileProgress:cloud}};
}
function buildLinkedPcTransferData(bundle,remote){
  const linked=JSON.parse(JSON.stringify(bundle)),pc=linked.playerState,cloud=remotePlayerState(remote)||{};
  pc.collection=mergeSavedCounts(cloud.collection,pc.collection);
  pc.careerUnlocked=Math.max(Number(pc.careerUnlocked)||0,Number(cloud.careerUnlocked)||0);
  pc.christmasBlitz=cloud.christmasBlitz||pc.christmasBlitz||null;
  pc.cosmeticInventory={...cloud.cosmeticInventory,...pc.cosmeticInventory,sleeves:{...cloud.cosmeticInventory?.sleeves,...pc.cosmeticInventory?.sleeves}};
  pc.limitedRewards={...cloud.limitedRewards,...pc.limitedRewards};
  pc.settledOnlineMatches={...cloud.settledOnlineMatches,...pc.settledOnlineMatches};
  pc.starterGranted=Boolean(pc.starterGranted||cloud.starterGranted);pc.welcomeClaimed=Boolean(pc.welcomeClaimed||cloud.welcomeClaimed);
  const decks=linked.deckState.decks;
  for(const deck of remoteDeckState(remote)?.decks||[]){
    const same=decks.find(d=>d.id===deck.id);
    if(same&&JSON.stringify({name:same.name,cards:same.cards})===JSON.stringify({name:deck.name,cards:deck.cards}))continue;
    const copy=JSON.parse(JSON.stringify(deck));
    if(same){let n=1;while(decks.some(d=>d.id===`${deck.id}_mobile_${n}`))n++;copy.id=`${deck.id}_mobile_${n}`;copy.name=`${copy.name||"Deck"} (mobile)`;}
    decks.push(copy);
  }
  // Wallet/tickets use the explicitly selected PC source, never a sum or max.
  return buildAccountTransferData(linked,remote);
}
async function reviewAccountTransfer(file){
  if(accountTransferCommitting)return;
  const request=++accountTransferReviewRequest;
  const review=document.getElementById("accountTransferReview");
  const button=document.getElementById("accountTransferConfirm");
  pendingAccountTransfer=null;button.hidden=true;
  if(!file)return;
  try{
    if(file.size>2e6)throw new Error("Fichier trop volumineux.");
    const session=accountSaveSession;
    if(!session)throw new Error("Reconnectez-vous au compte ALLSTAR.");
    const bundle=validateAccountTransfer(JSON.parse(await file.text()),session.uid);
    const fileHash=await accountTransferHash(bundle);
    if(request!==accountTransferReviewRequest)return;
    if(session!==accountSaveSession)throw new Error("Le compte connecté a changé.");
    clearTimeout(cloudSaveSyncTimer);await accountSaveChain.catch(()=>{});
    const remote=await window.AllstarSaveService.loadPlayerData(session.uid);
    if(request!==accountTransferReviewRequest)return;
    if(session!==accountSaveSession)throw new Error("Le compte connecté a changé.");
    const reviewed=APPROVED_ACCOUNT_RECOVERY_HASHES.includes(fileHash);
    const linkedPc=!reviewed&&remote?.pendingPcTransfer?.hash===fileHash&&!window.AllstarSaveService.isAccountLinkComplete(remote);
    const recoveryHash=reviewed||linkedPc?fileHash:null;
    if(ACCOUNT_TRANSFER_SUSPENDED&&!recoveryHash)throw new Error(ACCOUNT_TRANSFER_PAUSE_MESSAGE+" Pour une première liaison, exportez depuis l’application PC à jour.");
    if(recoveryHash&&remote?.accountRecoveryReceipts?.[recoveryHash])throw new Error("Ce fichier de récupération a déjà été appliqué à ce compte. Aucun nouvel import n’a été effectué.");
    pendingAccountTransfer={bundle,remote,uid:session.uid,session,recoveryHash,linkedPc,token:window.AllstarSaveService.progressionToken(remote)};
    review.textContent=`${linkedPc?"Copie PC vérifiée":recoveryHash?"Récupération vérifiée":"PC"} : ${transferSummary(bundle.playerState,bundle.deckState)}. Compte actuel : ${transferSummary(remotePlayerState(remote),remoteDeckState(remote))}. La copie actuelle du compte sera conservée en secours avant le transfert. Le niveau et les titres obtenus sont conservés ; le classement en ligne du compte reste inchangé.`;
    if(linkedPc)review.textContent+=" Les cartes, la carrière et les decks des deux copies seront conservés. Le solde de crédits et les tickets seront ceux de la copie PC. Après confirmation, la synchronisation sera automatique.";
    button.hidden=false;
  }catch(error){if(request===accountTransferReviewRequest)review.textContent=error.message;}
}
async function confirmAccountTransfer(){
  const pending=pendingAccountTransfer;
  const button=document.getElementById("accountTransferConfirm");
  if(accountTransferCommitting||!pending||pending.uid!==accountSaveSession?.uid||pending.session!==accountSaveSession)return;
  accountTransferCommitting=true;
  button.disabled=true;
  let committed=false;
  try{
    validateAccountTransfer(pending.bundle,pending.uid);
    const fileHash=await accountTransferHash(pending.bundle);
    const recoveryHash=APPROVED_ACCOUNT_RECOVERY_HASHES.includes(fileHash)||pending.linkedPc&&pending.remote?.pendingPcTransfer?.hash===fileHash&&!window.AllstarSaveService.isAccountLinkComplete(pending.remote)?fileHash:null;
    if(ACCOUNT_TRANSFER_SUSPENDED&&(!recoveryHash||recoveryHash!==pending.recoveryHash))throw new Error(ACCOUNT_TRANSFER_PAUSE_MESSAGE);
    if(pending.session!==accountSaveSession)throw new Error("Le compte connecté a changé.");
    clearTimeout(cloudSaveSyncTimer);await accountSaveChain.catch(()=>{});
    const data=pending.linkedPc?buildLinkedPcTransferData(pending.bundle,pending.remote):buildAccountTransferData(pending.bundle,pending.remote);
    if(recoveryHash)data.accountRecoveryReceipts={...pending.remote?.accountRecoveryReceipts,[recoveryHash]:true};
    data.saveLinkVerified={schema:1,source:pending.linkedPc?"pc-import":"reviewed-recovery",fileHash:recoveryHash,verifiedAt:Date.now()};
    data.pendingPcTransfer=null;
    await window.AllstarSaveService.commitProgression(pending.uid,data,pending.token,window.AllstarSaveService.migrationProfileToken(pending.remote));
    committed=true;
    pendingAccountTransfer=null;
    // The confirmed replacement intentionally supersedes this session's cache.
    accountSaveSession=null;
    await hydrateCloudSaveForUser({uid:pending.uid},{acceptedTransferHash:recoveryHash});
    document.getElementById("accountTransferOverlay").classList.remove("active");
    document.getElementById("accountSaveConflict").classList.remove("active");
    document.getElementById("accountSaveSetup")?.classList.remove("active");
    G=null;enterSavedGame();
    cloudSaveStatus(pending.linkedPc?"Liaison validée ✓ La progression se synchronise maintenant entre vos appareils.":"Sauvegarde PC transférée sur le compte ✓ Reconnectez le téléphone.");
  }catch(error){document.getElementById("accountTransferReview").textContent=committed
    ? "La récupération a bien été enregistrée sur le compte, mais son affichage n’a pas pu être rechargé. Fermez puis rouvrez ALLSTAR. Ne refaites pas l’import."
    : error.message;}
  finally{button.disabled=false;accountTransferCommitting=false;}
}
function isGuestSave(){return PLAYER_STORAGE_KEY==='allstarsPlayerV1:guest';}
function makeGuestSourceId(){
  if(window.crypto?.randomUUID)return window.crypto.randomUUID();
  if(window.crypto?.getRandomValues)return Array.from(window.crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
  throw new Error('Impossible de vérifier la nouvelle sauvegarde invitée sur cet appareil.');
}
let guestTransferSource=null,guestTransferReview=null,guestTransferBusy=false;
async function beginGuestTransfer(){
  try{
    if(G&&!G.over&&document.getElementById('game')?.classList.contains('active'))throw new Error("Terminez la partie avant de rattacher la progression invitée.");
    if(isGuestSave()){loadPlayerState();loadDeckState();savePlayerState();saveDeckState();}
    else if(accountSaveSession)await pushCloudSaveNow();
    const playerRaw=localStorage.getItem('allstarsPlayerV1:guest'),deckRaw=localStorage.getItem('allstarsDecks:guest');
    const player=JSON.parse(playerRaw||'null'),decks=JSON.parse(deckRaw||'null');
    if(!player?.guestOrigin||player.guestOrigin.consumedBy||player.profileProgress?.uid)throw new Error("Aucune progression invitée disponible à rattacher sur cet appareil.");
    guestTransferSource={playerState:player,deckState:decks};
    const backup=JSON.stringify(guestTransferSource),key=`allstarsGuestRecovery:${player.guestOrigin.id}`;
    if(!localStorage.getItem(key))localStorage.setItem(key,backup);
    if(!localStorage.getItem(key))throw new Error("Impossible de conserver la copie de secours invitée.");
    document.querySelectorAll('.overlay.active').forEach(el=>el.classList.remove('active'));
    const user=await window.AllstarAuthService.getCurrentUser();
    if(user)await reviewGuestTransfer(user,false);
    else{show('saveScreen');showAccountChoice();setSaveStatus('Rattacher la progression invitée : créez un compte ou connectez-vous à un compte existant. Une comparaison sera affichée avant confirmation.');}
  }catch(error){guestTransferSource=null;showSystemToast(error.message,6000);}
}
async function reviewGuestTransfer(user,newAccount){
  if(!guestTransferSource)return;
  const remote=await window.AllstarSaveService.loadPlayerData(user.uid);
  newAccount=Boolean(newAccount||!remote?.playerState&&!Object.values(remote?.collection||{}).some(n=>n>0)&&Number(remote?.level||1)<=1&&!Number(remote?.totalXp));
  const options={newAccount,knownKeys:CARD_DATA.map(cardKey)};
  const data=window.AllstarSaveService.buildGuestTransfer(remote,guestTransferSource,options);
  guestTransferReview={uid:user.uid,remote,data,options,source:JSON.stringify(guestTransferSource)};
  document.getElementById('guestTransferSummary').textContent=`Compte : ${user.displayName||profileUiState.profile?.pseudo||'ALLSTAR'}\nAvant : ${remotePlayerState(remote)?transferSummary(remotePlayerState(remote),remoteDeckState(remote)):'Nouveau compte'}\nAprès : ${transferSummary(data.playerState,data.deckState)}`;
  document.getElementById('guestTransferWarning').textContent=newAccount
    ?'Votre progression et vos cadeaux invités sont conservés. Les cadeaux du compte seront attribués une seule fois après le rattachement.'
    :'Attention : les cadeaux uniques ne seront pas transférés. Les cartes communes aux deux collections ne sont pas additionnées. Un seul rattachement invité est possible par compte.';
  document.getElementById('guestTransferLegacy').textContent=!newAccount&&guestTransferSource.playerState.guestOrigin.legacy?'Ancienne sauvegarde invitée : les crédits et paquets dont l’origine ne peut pas être vérifiée ne sont pas transférés vers un compte existant. Ils sont conservés en créant un compte depuis cette partie. La copie originale est conservée.':'';
  document.getElementById('guestTransferStatus').textContent='';document.getElementById('guestTransferOverlay').classList.add('active');
}
async function confirmGuestTransfer(){
  if(guestTransferBusy||!guestTransferReview)return;
  guestTransferBusy=true;const review=guestTransferReview,button=document.getElementById('guestTransferConfirm');button.disabled=true;let committed=false;
  try{
    const user=await window.AllstarAuthService.getCurrentUser();
    if(user?.uid!==review.uid||review!==guestTransferReview||JSON.stringify(guestTransferSource)!==review.source)throw new Error('La source ou le compte a changé. Recommencez la comparaison.');
    const disk=JSON.parse(localStorage.getItem('allstarsPlayerV1:guest')||'null');
    const diskDecks=JSON.parse(localStorage.getItem('allstarsDecks:guest')||'null');
    if(JSON.stringify(disk)!==JSON.stringify(guestTransferSource.playerState)||JSON.stringify(diskDecks)!==JSON.stringify(guestTransferSource.deckState))throw new Error('La partie invitée a changé. Recommencez la comparaison.');
    await window.AllstarSaveService.commitGuestTransfer(user.uid,guestTransferSource,window.AllstarSaveService.progressionToken(review.remote),window.AllstarSaveService.migrationProfileToken(review.remote),review.options);committed=true;
    disk.guestOrigin.consumedBy=user.uid;localStorage.setItem('allstarsPlayerV1:guest',JSON.stringify(disk));
    guestTransferSource=null;guestTransferReview=null;accountSaveSession=null;
    await hydrateCloudSaveForUser(user,{newAccount:review.options.newAccount});
    document.getElementById('guestTransferOverlay').classList.remove('active');G=null;enterSavedGame();await pushCloudSaveNow();
    showSystemToast('Progression invitée enregistrée sur le compte ✓',4000);
  }catch(error){document.getElementById('guestTransferStatus').textContent=committed?'Le transfert est enregistré sur le compte. Fermez puis rouvrez ALLSTAR pour le charger ; ne recommencez pas le transfert.':String(error.code||'').includes('permission-denied')?'Rattachement non autorisé : cette progression a peut-être déjà été utilisée. Votre copie invitée est conservée.':error.message;}
  finally{guestTransferBusy=false;button.disabled=false;}
}
async function cancelGuestTransfer(){
  if(guestTransferBusy)return;
  guestTransferSource=null;guestTransferReview=null;
  document.getElementById('guestTransferOverlay').classList.remove('active');
  // A newly authenticated destination must never inherit the running guest.
  if(!accountSaveSession){await window.AllstarAuthService.logoutUser();profileUiState.user=null;profileUiState.profile=null;activateSaveScope();show('saveScreen');renderSaveScreen();}
}
function activateSaveScope(uid=null){
  ++cloudSaveHydrationRequest;
  clearTimeout(cloudSaveSyncTimer);
  if(!uid&&!localStorage.getItem('allstarsPlayerV1:guest')){
    const legacy=localStorage.getItem('allstarsPlayerV1'),decks=localStorage.getItem('allstarsDecks');
    if(legacy){const saved=JSON.parse(legacy);if(!saved.profileProgress?.uid&&!saved.uid&&!saved.accountUid){
      const backup=JSON.stringify({playerRaw:legacy,decksRaw:decks});localStorage.setItem('allstarsGuestLegacyBackup',backup);
      if(localStorage.getItem('allstarsGuestLegacyBackup')!==backup)throw new Error("La copie invitée n’a pas pu être conservée.");
      saved.guestOrigin=saved.guestOrigin||{schema:1,id:guestWelcomeReceipt()?.sourceId||makeGuestSourceId(),createdAt:Date.now(),legacy:true};
      localStorage.setItem('allstarsPlayerV1:guest',JSON.stringify(saved));if(decks)localStorage.setItem('allstarsDecks:guest',decks);
    }}
  }
  PLAYER_STORAGE_KEY=uid?`allstarsPlayerV1:account:${uid}`:"allstarsPlayerV1:guest";
  DECK_STORAGE_KEY=uid?`allstarsDecks:account:${uid}`:"allstarsDecks:guest";
  resetRuntimeProgress();
}
let cloudSaveStatusTimer=null;
function cloudSaveStatus(message,duration=0){
  clearTimeout(cloudSaveStatusTimer);
  cloudSaveStatusTimer=null;
  const status=document.getElementById("accountSaveStatus");
  if(status){status.textContent=message;status.hidden=!message;}
  if(message&&duration)cloudSaveStatusTimer=setTimeout(()=>cloudSaveStatus(""),duration);
}
async function notifyAccountProgressSaved(){
  if(!accountSaveSession||cloudSaveHydrating)return;
  accountSaveSession.notifySaved=true;
  clearTimeout(cloudSaveSyncTimer);
  try{await pushCloudSaveNow()}catch(error){reportCloudSaveFailure(error);}
}
function reportCloudSaveFailure(error){
  if(error?.code==="allstar/save-protection"){
    if(accountSaveSession)accountSaveSession.blocked=true;
    cloudSaveStatus(error.message);
    showAccountSaveProtection(error.message);
    return;
  }
  cloudSaveStatus(error?.code==="allstar/save-conflict"
    ? "Le compte a été utilisé sur un autre appareil. Reconnecte-toi pour charger sa progression."
    : "Sauvegarde du compte en attente. Reste sur cet appareil et réessaie avec une connexion Internet.");
  if(error?.code==="allstar/save-conflict"&&accountSaveSession){
    accountSaveSession.conflict=true;
    document.getElementById("accountSaveConflict")?.classList.add("active");
  }
}
async function saveAccountBeforeSwitch(){
  if(!accountSaveSession){cloudSaveStatus("Connectez-vous à votre compte pour partager la progression avec le PC.");return;}
  try{await pushCloudSaveNow()}catch{}
}
async function reloadAccountProgress(){
  try{
    const user=await window.AllstarAuthService.getCurrentUser();
    if(!user)throw new Error("Reconnectez-vous à votre compte.");
    await hydrateCloudSaveForUser(user);
    document.getElementById("accountSaveConflict")?.classList.remove("active");
    G=null;
    enterSavedGame();
  }catch(error){document.getElementById("accountSaveConflictMessage").textContent=error.message;}
}

async function retryPendingAccountSave(){
  const session=accountSaveSession,message=document.getElementById("accountSaveConflictMessage");
  if(!session||session.blocked)return;
  try{
    await accountSaveChain.catch(()=>{});
    const user=await window.AllstarAuthService.getCurrentUser();
    if(session!==accountSaveSession||user?.uid!==session.uid)return;
    const remote=await window.AllstarSaveService.loadPlayerData(session.uid);
    if(session!==accountSaveSession)return;
    if(window.AllstarSaveService.progressionToken(remote)!==session.token){
      if(message)message.textContent="Le compte contient bien une autre progression. Vos copies locales sont conservées ; ne choisissez pas de fichier de récupération sans consigne de l’équipe ALLSTAR.";
      return;
    }
    // Only retry against the exact version previously accepted by this device.
    // commitProgression still rejects any new concurrent write or card loss.
    session.conflict=false;
    await pushCloudSaveNow();
    if(session!==accountSaveSession)return;
    document.getElementById("accountSaveConflict")?.classList.remove("active");
    cloudSaveStatus("Progression sauvegardée ✓",2000);
  }catch(error){reportCloudSaveFailure(error);if(message)message.textContent=error.message;}
}
function serializedPlayerState(){
  return {
    sleeveId:normalizeSleeveId(playerState.sleeveId),
    cosmeticInventory:playerState.cosmeticInventory||{sleeves:{}},
    credits:playerState.credits,
    collection:playerState.collection||{},
    cardConversions:playerState.cardConversions||{},
    guestOrigin:playerState.guestOrigin||null,
    boosterTickets:playerState.boosterTickets||{},
    challenge:playerState.challenge||null,
    christmasBlitz:playerState.christmasBlitz||null,
    starterGranted:Boolean(playerState.starterGranted),
    welcomeClaimed:Boolean(playerState.welcomeClaimed),
    limitedRewards:playerState.limitedRewards||{},
    careerUnlocked:playerState.careerUnlocked||0,
    settledOnlineMatches:playerState.settledOnlineMatches||{},
    savedAt:Number(playerState.savedAt)||0,
    profileProgress:playerState.profileProgress||{}
  };
}
function serializedDeckState(){
  return {
    decks:deckState.decks||[],
    selectedId:deckState.selectedId||null,
    savedAt:Number(deckState.savedAt)||0
  };
}
async function pushCloudSaveNow(){
  if(cloudSaveHydrating || !accountSaveSession || !window.AllstarAuthService || !window.AllstarSaveService)return;
  const session=accountSaveSession;
  if(session.rewardClaimPromise)return session.rewardClaimPromise;
  if(session.blocked)throw Object.assign(new Error("La sauvegarde doit être vérifiée avant de reprendre."),{code:"allstar/save-protection"});
  if(session.conflict)throw Object.assign(new Error("Reconnecte-toi pour charger la progression du compte."),{code:"allstar/save-conflict"});
  const user=await window.AllstarAuthService.getCurrentUser();
  if(user?.uid!==session.uid||session!==accountSaveSession)return;
  loadPlayerState();
  loadDeckState();
  const generation=session.generation;
  const payload=JSON.parse(JSON.stringify({
    playerState:serializedPlayerState(),
    deckState:serializedDeckState(),
    collection:playerState.collection||{},
    decks:serializedDeckState()
  }));
  if(session.sourceReady)payload.saveLinkVerified={schema:1,source:session.sourceReady,verifiedAt:Date.now()};
  const write=accountSaveChain.catch(()=>{}).then(async()=>{
    if(session!==accountSaveSession)return;
    if(session.conflict)throw Object.assign(new Error("Progression modifiée sur un autre appareil."),{code:"allstar/save-conflict"});
    session.token=await window.AllstarSaveService.commitProgression(session.uid,payload,session.token);
    session.sourceReady=null;
    if(session===accountSaveSession&&generation===session.generation){
      session.dirty=false;
      if(session.notifySaved){
        session.notifySaved=false;
        cloudSaveStatus("Progression sauvegardée ✓",2000);
      }else if(!cloudSaveStatusTimer)cloudSaveStatus("");
    }
  });
  accountSaveChain=write;
  return write.catch(error=>{reportCloudSaveFailure(error);throw error;});
}
function queueCloudSave(){
  if(cloudSaveHydrating || !accountSaveSession || accountSaveSession.blocked || !window.AllstarAuthService || !window.AllstarSaveService)return;
  accountSaveSession.generation++;
  accountSaveSession.dirty=true;
  if(cloudSaveStatusTimer)cloudSaveStatus("");
  clearTimeout(cloudSaveSyncTimer);
  cloudSaveSyncTimer=setTimeout(()=>pushCloudSaveNow().catch(()=>{}),500);
}

async function checkAccountProgressOnResume(){
  const session=accountSaveSession;
  if(!session)return;
  // Compare one server read against a stable local version. A snapshot can
  // arrive after our own next write; comparing it with the newer token would
  // incorrectly report another device and strand locally purchased cards.
  await accountSaveChain.catch(()=>{});
  if(session!==accountSaveSession||session.dirty||session.blocked||session.conflict||session.rewardClaimPromise||cloudSaveHydrating)return;
  const token=session.token,generation=session.generation;
  const remote=await window.AllstarSaveService.loadPlayerData(session.uid);
  if(session!==accountSaveSession||session.token!==token||session.generation!==generation||session.dirty||session.rewardClaimPromise||cloudSaveHydrating)return;
  if(window.AllstarSaveService.progressionToken(remote)!==token)reportCloudSaveFailure({code:"allstar/save-conflict"});
}
function remotePlayerState(remote){
  if(remote?.playerState)return remote.playerState;
  if(remote?.collection || remote?.credits || remote?.profileProgress){
    return {
      credits:Number(remote.credits)||0,
      collection:remote.collection||{},
      boosterTickets:remote.boosterTickets||{},
      challenge:remote.challenge||null,
      christmasBlitz:remote.christmasBlitz||null,
      starterGranted:Boolean(remote.starterGranted),
      welcomeClaimed:Boolean(remote.welcomeClaimed),
      limitedRewards:remote.limitedRewards||{},
      careerUnlocked:Number(remote.careerUnlocked)||0,
      settledOnlineMatches:remote.settledOnlineMatches||{},
      savedAt:Number(remote.savedAt)||0,
      profileProgress:remote.profileProgress||{}
    };
  }
  return null;
}
function remoteDeckState(remote){
  if(Array.isArray(remote?.deckState?.decks))return remote.deckState;
  if(Array.isArray(remote?.decks?.decks))return remote.decks;
  return null;
}

function mergeDeckStateForHydration(remoteDecks,localDecks){
  if(!remoteDecks)return localDecks||null;
  if(!localDecks)return remoteDecks;
  const remoteSavedAt=Number(remoteDecks.savedAt)||0;
  const localSavedAt=Number(localDecks.savedAt)||0;
  // Legacy saves did not have a deck timestamp. In that case preserve the
  // machine's current deck rather than risking an overwrite from stale cloud data.
  if(!remoteSavedAt&&!localSavedAt)return localDecks;
  return localSavedAt>=remoteSavedAt ? localDecks : remoteDecks;
}

function mergeSavedCounts(remoteCounts={},localCounts={}){
  const merged={...remoteCounts};
  Object.entries(localCounts||{}).forEach(([key,value])=>{
    merged[key]=Math.max(Number(merged[key])||0,Number(value)||0);
  });
  return merged;
}

function mergePlayerStateForHydration(remotePlayer,localPlayer){
  if(!remotePlayer)return localPlayer||null;
  if(!localPlayer)return remotePlayer;
  const localIsNewer=Number(localPlayer.savedAt||0)>Number(remotePlayer.savedAt||0);
  return {
    ...remotePlayer,
    sleeveId:normalizeSleeveId(localIsNewer ? localPlayer.sleeveId : remotePlayer.sleeveId),
    cosmeticInventory:{sleeves:{...(remotePlayer.cosmeticInventory?.sleeves||{}),...(localPlayer.cosmeticInventory?.sleeves||{})}},
    credits:localIsNewer ? Number(localPlayer.credits)||0 : Number(remotePlayer.credits)||0,
    collection:mergeSavedCounts(remotePlayer.collection,localPlayer.collection),
    boosterTickets:mergeSavedCounts(remotePlayer.boosterTickets,localPlayer.boosterTickets),
    christmasBlitz:(localIsNewer?localPlayer.christmasBlitz:remotePlayer.christmasBlitz)||remotePlayer.christmasBlitz||localPlayer.christmasBlitz||null,
    challenge:localIsNewer ? (localPlayer.challenge||null) : (remotePlayer.challenge||null),
    starterGranted:Boolean(remotePlayer.starterGranted||localPlayer.starterGranted),
    welcomeClaimed:Boolean(remotePlayer.welcomeClaimed||localPlayer.welcomeClaimed),
    limitedRewards:{...(remotePlayer.limitedRewards||{}),...(localPlayer.limitedRewards||{})},
    careerUnlocked:Math.max(Number(remotePlayer.careerUnlocked)||0,Number(localPlayer.careerUnlocked)||0),
    settledOnlineMatches:{...(remotePlayer.settledOnlineMatches||{}),...(localPlayer.settledOnlineMatches||{})},
    savedAt:Math.max(Number(remotePlayer.savedAt)||0,Number(localPlayer.savedAt)||0),
    profileProgress:localIsNewer ? (localPlayer.profileProgress||{}) : (remotePlayer.profileProgress||{})
  };
}

function preserveAccountLocalCopy(uid,reason,runtime=null,legacy=false){
  // Keep raw, account-scoped bytes: never normalize a recovery copy or merge it
  // automatically into current progress (spent cards/credits must stay spent).
  const playerRaw=localStorage.getItem(legacy?"allstarsPlayerV1":`allstarsPlayerV1:account:${uid}`);
  const decksRaw=localStorage.getItem(legacy?"allstarsDecks":`allstarsDecks:account:${uid}`);
  if(playerRaw===null&&decksRaw===null&&!runtime)return;
  const payload=JSON.stringify({playerRaw,decksRaw,runtime});
  const index=`allstarsRecoveryLatest:${uid}${legacy?":legacy":""}`;
  const previousKey=localStorage.getItem(index);
  const previous=previousKey&&localStorage.getItem(previousKey);
  if(previous){
    try{if(JSON.parse(previous).payload===payload)return;}catch{}
  }
  const key=`allstarsRecovery:${uid}:${Date.now()}:${Math.random().toString(36).slice(2)}`;
  const copy=JSON.stringify({format:"allstar-local-recovery-v1",accountUid:uid,createdAt:Date.now(),reason,source:legacy?"legacy":"account",payload});
  // Fail closed if storage is unavailable/full: do not replace the local save.
  localStorage.setItem(key,copy);
  if(localStorage.getItem(key)!==copy)throw new Error("La copie de secours locale n’a pas pu être vérifiée. La sauvegarde locale est conservée.");
  localStorage.setItem(index,key);
}
function showAccountSaveProtection(message){
  const text=document.getElementById("accountSaveProtectionMessage");
  if(text)text.textContent=message;
  document.getElementById("accountSaveProtection")?.classList.add("active");
}
function currentSaveSourceUsable(remote,uid){
  const player=remotePlayerState(remote),decks=remoteDeckState(remote);
  if(remote?.uid&&remote.uid!==uid||player?.profileProgress?.uid&&player.profileProgress.uid!==uid)return false;
  const established=Number(remote?.level)>1||Number(remote?.totalXp)>0||Number(remote?.rankedMatches)>0;
  const prepared=remote?.pendingPcTransfer?.bundle;
  if(prepared?.accountUid===uid&&window.AllstarSaveService.regressionReason(prepared.playerState,player,key=>Boolean(cardByKey(key))))return false;
  const fresh=!remote?.playerState&&!established&&!Object.values(remote?.collection||{}).some(n=>Number(n)>0);
  return Boolean((player&&typeof player.collection==="object"&&!Array.isArray(player.collection)&&Number.isSafeInteger(player.credits)&&player.credits>=0&&decks&&earnedCareerFloor(remote)<=Number(player.careerUnlocked||0))||(fresh&&!prepared));
}
function showAccountSaveSetup(remote){
  if(accountSaveSession?.setup){accountSaveSession.setupRemote=remote;accountSaveSession.cloudSourceUsable=currentSaveSourceUsable(remote,accountSaveSession.uid);}
  document.getElementById("accountSaveProtection")?.classList.remove("active");
  const summary=document.getElementById("accountSaveSetupSummary");
  if(summary)summary.textContent=remotePlayerState(remote)?transferSummary(remotePlayerState(remote),remoteDeckState(remote)):"Aucune sauvegarde de jeu complète n’est encore disponible sur ce compte.";
  const current=document.getElementById("accountSaveSetupUseCurrent");
  if(current)current.disabled=!accountSaveSession?.cloudSourceUsable;
  const ack=document.getElementById("accountSaveSetupAcknowledged");if(ack)ack.checked=false;
  const confirm=document.getElementById("accountSaveSetupConfirmCurrent");if(confirm)confirm.hidden=true;
  const status=document.getElementById("accountSaveSetupStatus");if(status)status.textContent="";
  document.getElementById("accountSaveSetup")?.classList.add("active");
}
function showCurrentSourceConfirmation(){
  if(!accountSaveSession?.cloudSourceUsable)return;
  const confirm=document.getElementById("accountSaveSetupConfirmCurrent");if(confirm)confirm.hidden=false;
}
async function confirmCurrentSaveSource(){
  const session=accountSaveSession,status=document.getElementById("accountSaveSetupStatus");
  if(!session?.cloudSourceUsable||!document.getElementById("accountSaveSetupAcknowledged")?.checked){if(status)status.textContent="Confirmez avoir vérifié la progression affichée avant d’activer la synchronisation.";return;}
  const button=document.getElementById("accountSaveSetupConfirmButton");if(button)button.disabled=true;
  try{
    const user=await window.AllstarAuthService.getCurrentUser();
    if(user?.uid!==session.uid||session!==accountSaveSession)throw new Error("Le compte connecté a changé.");
    await window.AllstarSaveService.verifyCurrentSaveSource(session.uid,session.token,window.AllstarSaveService.migrationProfileToken(session.setupRemote));
    if(session!==accountSaveSession)return;
    accountSaveSession=null;await hydrateCloudSaveForUser(user);
    document.getElementById("accountSaveSetup")?.classList.remove("active");
    G=null;enterSavedGame();await pushCloudSaveNow();
  }catch(error){if(status)status.textContent=error.message;}
  finally{if(button)button.disabled=false;}
}
function setupSaveLater(){
  ++cloudSaveHydrationRequest;
  document.getElementById("accountSaveSetup")?.classList.remove("active");
  accountSaveSession=null;pendingAccountTransfer=null;G=null;
  show("saveScreen");renderSaveScreen();
  setSaveStatus("Liaison reportée. Aucune progression n’a été remplacée et la synchronisation n’a pas été activée.");
}
function closeAccountSaveProtection(){
  document.getElementById("accountSaveProtection")?.classList.remove("active");
  accountSaveSession=null;
  G=null;
  show("saveScreen");renderSaveScreen();
}
function protectedSaveLoad(uid,remote,message,pcSource=null){
  accountSaveSession={uid,token:window.AllstarSaveService.progressionToken(remote),generation:0,dirty:false,conflict:false,blocked:true,pcSource};
  const pcExport=document.getElementById("pcProtectedExport");if(pcExport)pcExport.hidden=!pcSource||!window.AllstarDesktop?.isElectron;
  const controls=document.getElementById("protectedCopyExport");if(controls)controls.hidden=!pcSource;
  const status=document.getElementById("protectedCopyStatus");if(status)status.textContent="";
  protectedLocalSyncReview=null;
  const sync=document.getElementById("reviewProtectedLocalSyncButton");if(sync)sync.hidden=!pcSource||!window.AllstarSaveService.isAccountLinkComplete(remote);
  const confirm=document.getElementById("confirmProtectedLocalSyncButton");if(confirm)confirm.hidden=true;
  showAccountSaveProtection(message);
  throw Object.assign(new Error(message),{code:"allstar/save-protection"});
}
function earnedCareerFloor(remote){
  const wins=remote?.careerXpWins||remote?.playerState?.profileProgress?.careerXpWins||{};
  return Math.max(0,...Object.entries(wins).filter(([,won])=>won===true).map(([key])=>Number(/^career_(\d+)_/.exec(key)?.[1])||0));
}
async function hydrateCloudSaveForUser(user,{newAccount=false,acceptedTransferHash=null}={}){
  if(!user || !window.AllstarSaveService)return false;
  const request=++cloudSaveHydrationRequest;
  const currentRequest=()=>{
    if(request!==cloudSaveHydrationRequest)throw Object.assign(new Error("Chargement remplacé par une autre connexion."),{code:"allstar/save-superseded"});
  };
  clearTimeout(cloudSaveSyncTimer);
  // Wait for this device's in-flight writes before reading the authoritative save.
  await accountSaveChain.catch(()=>{});
  currentRequest();
  if(accountSaveSession?.dirty){
    // Preserve pending/conflicting work for recovery before taking the server copy.
    preserveAccountLocalCopy(accountSaveSession.uid,"pending-before-hydration",{playerState:serializedPlayerState(),deckState:serializedDeckState()});
  }
  accountSaveSession=null;
  const remote=await window.AllstarSaveService.loadPlayerData(user.uid);
  currentRequest();
  const authenticated=await window.AllstarAuthService?.getCurrentUser?.();
  currentRequest();
  if(authenticated?.uid!==user.uid)throw Object.assign(new Error("Le compte connecté a changé pendant le chargement."),{code:"allstar/save-superseded"});
  const remotePlayer=remotePlayerState(remote);
  const remoteDecks=remoteDeckState(remote);
  // Guest/other-account caches never participate in an account merge.
  const nextDecks=remoteDecks;
  const nextPlayer=remotePlayer?JSON.parse(JSON.stringify(remotePlayer)):null;
  let scoped=null,scopedDecks=null;
  try{scoped=JSON.parse(localStorage.getItem(`allstarsPlayerV1:account:${user.uid}`)||"null");scopedDecks=JSON.parse(localStorage.getItem(`allstarsDecks:account:${user.uid}`)||"null");}catch{}
  preserveAccountLocalCopy(user.uid,"before-cloud-hydration");
  let legacy=null,legacyDecks=null;
  try{legacy=JSON.parse(localStorage.getItem("allstarsPlayerV1")||"null");legacyDecks=JSON.parse(localStorage.getItem("allstarsDecks")||"null");}catch{}
  if(legacy?.profileProgress?.uid===user.uid)preserveAccountLocalCopy(user.uid,"legacy-before-cloud-hydration",null,true);
  const established=Number(remote?.level)>1||Number(remote?.totalXp)>0||Number(remote?.rankedMatches)>0;
  const completePlayer=remotePlayer&&typeof remotePlayer.collection==="object"&&!Array.isArray(remotePlayer.collection)&&Number.isSafeInteger(remotePlayer.credits)&&remotePlayer.credits>=0;
  const recovered=APPROVED_ACCOUNT_RECOVERY_HASHES.some(hash=>remote?.accountRecoveryReceipts?.[hash]);
  const mobile=/(?:^|[?&])mobile=1(?:&|$)/.test(window.location?.search||"");
  if(mobile&&!newAccount&&!window.AllstarSaveService.isAccountLinkComplete(remote)&&!recovered){
    const cloudSourceUsable=currentSaveSourceUsable(remote,user.uid);
    accountSaveSession={uid:user.uid,token:window.AllstarSaveService.progressionToken(remote),generation:0,dirty:false,conflict:false,blocked:true,setup:true,setupRemote:remote,cloudSourceUsable};
    showAccountSaveSetup(remote);
    throw Object.assign(new Error("Vérifiez votre sauvegarde avant la première synchronisation sur téléphone."),{code:"allstar/save-setup-required"});
  }
  const accepted=acceptedTransferHash&&remote?.accountRecoveryReceipts?.[acceptedTransferHash];
  let pcCandidate=null;
  if(legacy?.profileProgress?.uid===user.uid){
    if(Array.isArray(legacyDecks?.decks)){
      pcCandidate={playerState:legacy,deckState:legacyDecks};
      if(scoped&&Array.isArray(scopedDecks?.decks)){
        const legacyToScoped=window.AllstarSaveService.regressionReason(legacy,scoped,key=>Boolean(cardByKey(key)));
        const scopedToLegacy=window.AllstarSaveService.regressionReason(scoped,legacy,key=>Boolean(cardByKey(key)));
        if(!legacyToScoped)pcCandidate={playerState:scoped,deckState:scopedDecks};
        else if(scopedToLegacy)pcCandidate=null;
      }
    }
  }else if(scoped&&Array.isArray(scopedDecks?.decks))pcCandidate={playerState:scoped,deckState:scopedDecks};
  if(remote?.playerState&&(!completePlayer||!remoteDecks)||established&&!remote?.playerState&&!(Number.isSafeInteger(remote?.credits)&&remote?.collection)){
    protectedSaveLoad(user.uid,remote,"Le profil du compte existe, mais sa sauvegarde de jeu est absente ou incomplète. Aucun nouveau départ n’a été créé. Vérification nécessaire avant de continuer.",pcCandidate);
  }
  // The old unscoped PC save may be the only complete copy. Its embedded UID
  // must match; a guest or another account never participates in this check.
  if(legacy?.profileProgress?.uid===user.uid){
    const explicitlyRecovered=APPROVED_ACCOUNT_RECOVERY_HASHES.some(hash=>remote?.accountRecoveryReceipts?.[hash]);
    const regression=window.AllstarSaveService.regressionReason(legacy,nextPlayer,key=>Boolean(cardByKey(key)));
    if(regression&&!explicitlyRecovered&&!accepted)protectedSaveLoad(user.uid,remote,"Une ancienne sauvegarde PC de ce compte contient davantage de cartes ou de carrière. Elle a été conservée. Vérification nécessaire avant de charger la sauvegarde du compte.",pcCandidate);
  }
  if(scoped&&!accepted&&window.AllstarSaveService.regressionReason(scoped,nextPlayer,key=>Boolean(cardByKey(key))))protectedSaveLoad(user.uid,remote,"La copie présente sur cet appareil contient une progression absente du compte. Elle a été conservée ; vérifiez la source avant de continuer.",Array.isArray(scopedDecks?.decks)?{playerState:scoped,deckState:scopedDecks}:null);
  const earnedFloor=earnedCareerFloor(remote);
  if(earnedFloor>Number(nextPlayer?.careerUnlocked||0))protectedSaveLoad(user.uid,remote,"La sauvegarde du compte est incohérente avec les victoires de carrière enregistrées. Chargement suspendu ; vos copies locales sont conservées. Contactez l’équipe ALLSTAR pour une récupération.");
  activateSaveScope(user.uid);
  // The profile document is authoritative for stats; playerState only mirrors it for offline display.
  const cloudProfile=remote&&(remote.level!==undefined||remote.elo!==undefined)
    ? remote : (profileUiState.user?.uid===user.uid ? profileUiState.profile : null);
  if(cloudProfile&&profileUiState.user?.uid===user.uid)profileUiState.profile=cloudProfile;
  if(nextPlayer&&cloudProfile){
    nextPlayer.profileProgress=window.AllstarRankingService.normalizeProgress(cloudProfile);
  }
  cloudSaveHydrating=true;
  try{
    const playerRaw=nextPlayer?JSON.stringify(nextPlayer):null,decksRaw=nextDecks?JSON.stringify(nextDecks):null;
    if(nextPlayer)localStorage.setItem(PLAYER_STORAGE_KEY,playerRaw);else localStorage.removeItem(PLAYER_STORAGE_KEY);
    if(nextDecks)localStorage.setItem(DECK_STORAGE_KEY,decksRaw);else localStorage.removeItem(DECK_STORAGE_KEY);
    if(localStorage.getItem(PLAYER_STORAGE_KEY)!==playerRaw||localStorage.getItem(DECK_STORAGE_KEY)!==decksRaw){
      throw Object.assign(new Error("Le chargement local n’a pas pu être vérifié. La sauvegarde du compte reste conservée ; le jeu n’a pas été initialisé."),{code:"allstar/save-protection"});
    }
    resetRuntimeProgress();
  }finally{
    cloudSaveHydrating=false;
  }
  accountSaveSession={uid:user.uid,token:window.AllstarSaveService.progressionToken(remote),generation:0,dirty:false,conflict:false,sourceReady:newAccount?(mobile?"new-mobile-account":"new-pc-account"):null,personalRewardsPending:Object.values(remote?.personalRewards||{}).some(r=>r.status==='pending'||r.status==='granted'&&!r.presentedAt)};
  document.querySelectorAll(".desktop-save-link").forEach(button=>button.hidden=!window.AllstarDesktop?.isElectron||window.AllstarSaveService.isAccountLinkComplete(remote));
  document.getElementById("accountSaveProtection")?.classList.remove("active");
  cloudSaveStatus("");
  return Boolean(nextPlayer||nextDecks);
}
async function createProfileAccount(){
  return createAccountFromStart();
}
async function loginProfileAccount(){
  return loginAccountFromStart();
}
async function createAccountFromStart(){
  const {email,password,pseudo}=profileCredentials("create");
  setSaveStatus("Création du compte...");
  try{
    const result=await window.AllstarAuthService.registerUser(email,password,pseudo);
    profileUiState.user=result.user;
    profileUiState.profile=result.profile;
    if(guestTransferSource){await reviewGuestTransfer(result.user,true);return;}
    setSaveStatus(profileResultMessage("Compte créé", result));
    await hydrateCloudSaveForUser(result.user,{newAccount:true});
    resetRuntimeProgress();
    enterSavedGame();
    await pushCloudSaveNow();
  }catch(error){
    if(guestTransferSource){await window.AllstarAuthService.logoutUser();setSaveStatus(error.message);return;}
    setSaveStatus(profileErrorMessage(error));
  }
}
async function loginAccountFromStart(){
  const {email,password}=profileCredentials("login");
  setSaveStatus("Connexion...");
  try{
    const result=await window.AllstarAuthService.loginUser(email,password);
    profileUiState.user=result.user;
    profileUiState.profile=result.profile;
    await saveRememberedCredentials({email,password,remember:loginRememberChoice()});
    if(guestTransferSource){await reviewGuestTransfer(result.user,false);return;}
    setSaveStatus("Connexion réussie. Chargement du profil cloud...");
    const cloudLoaded=await hydrateCloudSaveForUser(result.user);
    setSaveStatus(profileResultMessage(cloudLoaded ? "Sauvegarde cloud chargée" : "Connecté", result));
    resetRuntimeProgress();
    enterSavedGame();
    await pushCloudSaveNow();
  }catch(error){
    if(error?.code==="allstar/save-superseded")return;
    if(guestTransferSource){await window.AllstarAuthService.logoutUser();setSaveStatus(error.message);return;}
    setSaveStatus(profileErrorMessage(error));
  }
}
async function sendPasswordResetFromStart(){
  const email=(document.getElementById("loginEmail")?.value || document.getElementById("createEmail")?.value || "");
  if(!email.trim()){
    setSaveStatus("Entre ton adresse e-mail pour réinitialiser le mot de passe.");
    return;
  }
  setSaveStatus("Envoi du lien de réinitialisation...");
  try{
    await window.AllstarAuthService.resetPassword(email);
    setSaveStatus("E-mail de réinitialisation envoyé.");
  }catch(error){
    setSaveStatus(profileErrorMessage(error));
  }
}
async function startGuestMode(){
  guestTransferSource=null;guestTransferReview=null;
  try{
    if(accountSaveSession&&!accountSaveSession.blocked)await pushCloudSaveNow();
    if(accountSaveSession||window.AllstarFirebaseService?.currentUser?.())await window.AllstarAuthService?.logoutUser?.();
  }catch(error){setSaveStatus(profileErrorMessage(error));return;}
  accountSaveSession=null;
  profileUiState.user=null;
  profileUiState.profile=null;
  activateSaveScope();
  cloudSaveStatus("");
  setSaveStatus("Mode invité...");
  if(hasSaveGame()){
    resetRuntimeProgress();
    enterSavedGame();
    return;
  }
  startNewSave();
}
async function logoutProfileAccount(){
  try{
    if(!accountSaveSession?.blocked)await pushCloudSaveNow();
    await window.AllstarAuthService.logoutUser();
  }catch(error){
    renderProfileContent(profileErrorMessage(error), true);
    return;
  }
  profileUiState.user=null;
  profileUiState.profile=null;
  accountSaveSession=null;
  activateSaveScope();
  cloudSaveStatus("");
  renderProfileContent("Déconnecté.");
}

function init(label,side,deckKeys){
  return {
    label,
    side,
    deck:shuffle(makeDeck(deckKeys)),
    hand:[],
    grave:[],
    cat:null,
    man:null,
    obj:null,
    objEffect:null,
    wins:0,
    koSuffered:0,
    nextEntryMods:null,
    oncePerMatch:{},
    ringsiderDecisionRound:null,
    tagsRemaining:TAGS_PER_MATCH,
    tagLockedCardId:null,
    played:{Catcheur:false,Manager:false,Objet:false}
  };
}

function draw(p,n=1){
  for(let i=0;i<n;i++){
    if(!p.deck.length&&p.grave.length){
      p.deck=shuffle(p.grave.splice(0));
      log(`${p.label} remélange son vestiaire dans son deck.`);
    }
    if(p.deck.length)p.hand.push(p.deck.pop());
  }
}

function hasCat(hand){return hand.some(c=>c.type==="Catcheur")}
function needsStartingWrestler(player){
  return !player?.cat&&!hasCat(player?.hand||[]);
}

function drawStartOfRound(){
  [G.player,G.ai].forEach(p=>{
    const before=p.hand.length;
    const bonus=Number(p.nextDrawBonus||0);
    p.nextDrawBonus=0;
    draw(p,1+bonus);
    if(p.nextDiscardBonus){discardRandomCards(p,p.nextDiscardBonus);p.nextDiscardBonus=0;}
    if(p.hand.length>before){
      playSound("pioche");
      log(`${p.label} pioche ${p.hand.length-before} carte${p.hand.length-before>1?"s":""}.`);
    }else{
      playSound("erreur");
      log(`${p.label} ne peut pas piocher.`);
    }
  });
}

function rpsWinner(player,ai){
  if(player===ai)return "tie";
  const playerWins =
    (player==="Pierre"&&ai==="Ciseaux")||
    (player==="Feuille"&&ai==="Pierre")||
    (player==="Ciseaux"&&ai==="Feuille");
  return playerWins ? "player" : "ai";
}

function showRpsOverlay(){
  document.getElementById("rpsOverlay").classList.add("active");
  document.getElementById("rpsButtons").style.display="flex";
  document.getElementById("rpsInstruction").textContent="Choisis ton ouverture !";
  document.getElementById("rpsResult").innerHTML="";
}

function hideRpsOverlay(){
  document.getElementById("rpsOverlay").classList.remove("active");
}

function effectChoiceCard(choice){
  const rawValue=String(choice?.value??"");
  const cardId=rawValue.includes(":")?rawValue.slice(rawValue.lastIndexOf(":")+1):rawValue;
  if(!cardId||!G)return null;
  for(const owner of [G.player,G.ai]){
    if(!owner)continue;
    for(const cards of [owner.hand,owner.deck,owner.grave]){
      const match=(cards||[]).find(card=>card.id===cardId);
      if(match)return match;
    }
    for(const active of [owner.cat?.card,owner.man,owner.obj]){
      if(active?.id===cardId)return active;
    }
  }
  return null;
}

function syncEffectChoiceGalleryNav(shell){
  const gallery=shell?.querySelector(".effect-card-gallery");
  const previous=shell?.querySelector('[data-gallery-direction="-1"]');
  const next=shell?.querySelector('[data-gallery-direction="1"]');
  if(!gallery||!previous||!next)return;
  const overflow=gallery.scrollWidth-gallery.clientWidth>4;
  gallery.classList.toggle("is-contained",!overflow);
  previous.hidden=!overflow;
  next.hidden=!overflow;
  previous.disabled=!overflow||gallery.scrollLeft<=4;
  next.disabled=!overflow||gallery.scrollLeft+gallery.clientWidth>=gallery.scrollWidth-4;
}

function requestEffectChoice({title,text,choices,onChoose,onlineKind="effect",publishOnChoose=true}){
  const overlay=document.getElementById("effectChoiceOverlay");
  const titleEl=document.getElementById("effectChoiceTitle");
  const textEl=document.getElementById("effectChoiceText");
  const choicesEl=document.getElementById("effectChoiceButtons");
  const choiceList=Array.isArray(choices)?choices:[];
  if(!overlay||!titleEl||!textEl||!choicesEl){
    const fallback=choiceList[0]?.value;
    if(onChoose)onChoose(fallback);
    return;
  }
  const onlineToken=beginOnlineChoice(onlineKind);
  titleEl.textContent=title||"Choix d'effet";
  textEl.textContent=text||"Choisis l'effet à appliquer.";
  const resolvedChoices=choiceList.map((choice,index)=>({choice,index,card:effectChoiceCard(choice)}));
  const visualChoices=resolvedChoices.filter(entry=>entry.card);
  const actionChoices=resolvedChoices.filter(entry=>!entry.card);
  const hasCardGallery=visualChoices.length>0;
  const splash=overlay.querySelector(".effect-choice-splash");
  choicesEl.classList.toggle("has-card-gallery",hasCardGallery);
  splash?.classList.toggle("has-card-gallery",hasCardGallery);
  const gallery=hasCardGallery?`
    <div class="effect-card-gallery-shell">
      <button class="effect-card-gallery-nav previous" type="button" data-gallery-direction="-1" aria-label="Voir les cartes précédentes">&#10094;</button>
      <div class="effect-card-gallery" aria-label="Cartes disponibles">
        ${visualChoices.map(({choice,index,card})=>`<button class="effect-card-choice" type="button" data-choice-index="${index}" aria-label="${escapeAttr(choice.label||card.name)}">
          ${cardHTML(card)}
          <span class="effect-card-choice-caption">${escapeHtml(choice.label||card.name)}</span>
        </button>`).join("")}
      </div>
      <button class="effect-card-gallery-nav next" type="button" data-gallery-direction="1" aria-label="Voir les cartes suivantes">&#10095;</button>
    </div>`:"";
  const actions=actionChoices.length?`<div class="effect-choice-actions">${actionChoices.map(({choice,index})=>`<button class="small-btn effect-choice-btn" type="button" data-choice-index="${index}">${escapeHtml(choice.label)}</button>`).join("")}</div>`:"";
  choicesEl.innerHTML=gallery+actions;
  choicesEl.querySelectorAll("[data-choice-index]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      const choice=choiceList[Number(btn.dataset.choiceIndex)]||choiceList[0];
      overlay.classList.remove("active");
      choicesEl.innerHTML="";
      choicesEl.classList.remove("has-card-gallery");
      splash?.classList.remove("has-card-gallery");
      endOnlineChoice(onlineToken);
      if(onChoose)onChoose(choice?.value);
      if(publishOnChoose)publishResolvedOnlineChoice();
    },{once:true});
  });
  const galleryShell=choicesEl.querySelector(".effect-card-gallery-shell");
  const galleryTrack=choicesEl.querySelector(".effect-card-gallery");
  galleryShell?.querySelectorAll("[data-gallery-direction]").forEach(button=>{
    button.addEventListener("click",()=>{
      const direction=Number(button.dataset.galleryDirection)||1;
      galleryTrack?.scrollBy({left:direction*Math.max(240,galleryTrack.clientWidth*.72),behavior:"smooth"});
    });
  });
  galleryTrack?.addEventListener("scroll",()=>syncEffectChoiceGalleryNav(galleryShell),{passive:true});
  galleryTrack?.addEventListener("wheel",event=>{
    if(Math.abs(event.deltaY)<=Math.abs(event.deltaX)||galleryTrack.scrollWidth<=galleryTrack.clientWidth)return;
    event.preventDefault();
    galleryTrack.scrollLeft+=event.deltaY;
  },{passive:false});
  overlay.classList.add("active");
  requestAnimationFrame(()=>syncEffectChoiceGalleryNav(galleryShell));
}

function isRingsiderRecoveryAbility(ability){
  return ability==="ringsiderRecover1LoseTag"||ability==="ringsiderRecover2LoseTag";
}

function ringsiderRecoveryLimit(card){
  return card?.ability==="ringsiderRecover2LoseTag"?2:1;
}

function finishRingsiderRecovery(owner,source,selectedIds){
  if(!owner||!source||owner.man?.id!==source.id||owner.managersBlocked)return;
  const currentTags=Number.isFinite(owner.tagsRemaining)?owner.tagsRemaining:TAGS_PER_MATCH;
  if(currentTags<=0){
    log(`[EFFET] ${source.name} : aucun TAG disponible.`);
    return;
  }
  const recovered=[];
  [...new Set(selectedIds||[])].slice(0,ringsiderRecoveryLimit(source)).forEach(cardId=>{
    const index=owner.grave.findIndex(card=>card.id===cardId);
    if(index<0)return;
    const [card]=owner.grave.splice(index,1);
    owner.hand.push(card);
    recovered.push(card);
  });
  if(!recovered.length){
    log(`[EFFET] ${source.name} ne récupère aucune carte : aucun TAG dépensé.`);
    markOnlineDirty();
    render();
    return;
  }
  owner.tagsRemaining=Math.max(0,currentTags-1);
  log(`[EFFET] ${source.name} récupère ${recovered.map(card=>card.name).join(", ")} et dépense 1 TAG.`);
  showEffectFeedback(owner.cat?.card||source,source.name,`Récupère ${recovered.length} / TAG -1`,"special");
  markOnlineDirty();
  render();
}

function chooseRingsiderCards(owner,source,selectedIds=[]){
  if(!owner||owner.man?.id!==source?.id||owner.managersBlocked)return;
  const targetCount=Math.min(ringsiderRecoveryLimit(source),owner.grave.length);
  const remaining=owner.grave.filter(card=>!selectedIds.includes(card.id));
  if(selectedIds.length>=targetCount||!remaining.length){
    finishRingsiderRecovery(owner,source,selectedIds);
    return;
  }
  const position=selectedIds.length+1;
  requestEffectChoice({
    title:source.name,
    text:targetCount>1
      ? `Choisis la carte ${position} sur ${targetCount} à récupérer.`
      : "Choisis la carte à récupérer dans ton vestiaire.",
    choices:remaining.map(card=>({
      label:`${card.name} - ${displayCardType(card.type)} ${card.rarity||"Standard"}`,
      value:card.id
    })),
    onChoose:cardId=>chooseRingsiderCards(owner,source,[...selectedIds,cardId])
  });
}

function requestRingsiderRecovery(owner){
  const source=owner?.man;
  if(!G||G.over||G.resolving||pendingChosenHandDiscard()||G.discarding||G.currentTurn!=="player"||owner!==G.player)return;
  if(source?.ability==="invertedSupport"&&isRingsiderRecoveryAbility(source.originalAbility))return useInvertedRingsider(owner,false);
  if(!source||!isRingsiderRecoveryAbility(source.ability)||owner.managersBlocked)return;
  if(owner.ringsiderDecisionRound===G.round)return;
  const currentTags=Number.isFinite(owner.tagsRemaining)?owner.tagsRemaining:TAGS_PER_MATCH;
  if(currentTags<=0||!owner.grave.length)return;
  owner.ringsiderDecisionRound=G.round;
  markOnlineDirty();
  render();
  const amount=Math.min(ringsiderRecoveryLimit(source),owner.grave.length);
  requestEffectChoice({
    title:source.name,
    text:`Veux-tu dépenser 1 TAG pour choisir ${amount>1?"deux cartes":"une carte"} dans ton vestiaire ?`,
    choices:[
      {label:"Utiliser l'effet",value:"recover"},
      {label:"Passer",value:"pass"}
    ],
    onChoose:choice=>{
      if(choice!=="recover"){
        log(`[EFFET] ${source.name} : effet non utilisé, aucun TAG dépensé.`);
        markOnlineDirty();
        render();
        return;
      }
      chooseRingsiderCards(owner,source);
    }
  });
}

function autoUseRingsider(owner){
  const source=owner?.man;
  if(source?.ability==="invertedSupport"&&isRingsiderRecoveryAbility(source.originalAbility))return useInvertedRingsider(owner,true);
  if(!source||!isRingsiderRecoveryAbility(source.ability)||owner.managersBlocked)return;
  if(owner.ringsiderDecisionRound===G.round)return;
  const currentTags=Number.isFinite(owner.tagsRemaining)?owner.tagsRemaining:TAGS_PER_MATCH;
  if(currentTags<=0||!owner.grave.length)return;
  owner.ringsiderDecisionRound=G.round;
  const amount=Math.min(ringsiderRecoveryLimit(source),owner.grave.length);
  const selectedIds=owner.grave.slice(-amount).map(card=>card.id);
  finishRingsiderRecovery(owner,source,selectedIds);
}

function onlineOpeningRpsWinner(event){
  const p1Choice=event?.choices?.p1;
  const p2Choice=event?.choices?.p2;
  if(!p1Choice||!p2Choice)return null;
  const result=rpsWinner(p1Choice,p2Choice);
  if(result==="tie")return "tie";
  return result==="player"?"p1":"p2";
}

function displayOnlineOpeningRpsResult(event,ownSlot){
  const resultBox=document.getElementById("rpsResult");
  const buttons=document.getElementById("rpsButtons");
  const instruction=document.getElementById("rpsInstruction");
  const winnerSlot=onlineOpeningRpsWinner(event);
  if(!resultBox||!buttons||!instruction||!winnerSlot)return winnerSlot;
  buttons.style.display="none";
  instruction.textContent=`${event.choices.p1} contre ${event.choices.p2}`;
  if(winnerSlot==="tie"){
    resultBox.innerHTML=`<div class="rps-outcome tie">ÉGALITÉ !</div>`;
    return winnerSlot;
  }
  const playerWon=winnerSlot===ownSlot;
  resultBox.innerHTML=playerWon
    ? `<div class="rps-outcome win">GAGNÉ !</div>`
    : `<div class="rps-outcome lose">PERDU !</div>`;
  return winnerSlot;
}

function restartOnlineOpeningRps(event){
  if(!isOnlineMatch()||G.round!==0||G.openingRps?.id!==event.id)return;
  const attempt=Number(event.attempt||1)+1;
  const matchId=G.matchOptions?.onlineMatchId||onlineContext().roomCode||"online";
  G.openingRps={
    id:`${matchId}:opening:${attempt}`,
    attempt,
    status:"pending",
    choices:{}
  };
  onlineOpeningRpsSubmitting=false;
  G.matchPhase="opening-rps";
  markOnlineDirty();
  render();
  showRpsOverlay();
  publishOnlineSnapshotNow();
}

function handleOnlineOpeningRps(event,ownSlot=onlineContext().playerSlot){
  if(!isOnlineMatch()||G.round!==0||!event?.id)return;
  G.openingRps=event;
  const ownChoice=event.choices?.[ownSlot];
  if(event.status!=="ready"){
    if(ownChoice){
      showRpsOverlay();
      document.getElementById("rpsButtons").style.display="none";
      document.getElementById("rpsInstruction").textContent="Choix enregistré. En attente de l'adversaire...";
    }else{
      showRpsOverlay();
    }
    return;
  }

  const winnerSlot=displayOnlineOpeningRpsResult(event,ownSlot);
  if(ownSlot!=="p1"||onlineLastOpeningRpsResolvedId===event.id)return;
  onlineLastOpeningRpsResolvedId=event.id;
  if(winnerSlot==="tie"){
    log(`PFC en ligne : ${event.choices.p1} contre ${event.choices.p2}, égalité.`);
    setTimeout(()=>restartOnlineOpeningRps(event),950);
    return;
  }
  G.firstStarter=winnerSlot==="p1"?"player":"ai";
  G.nextStarter=G.firstStarter;
  log(`PFC en ligne : ${event.choices.p1} contre ${event.choices.p2}. ${winnerSlot==="p1"?"Joueur 1":"Joueur 2"} commence.`);
  setTimeout(()=>{
    if(!isOnlineMatch()||G.round!==0||G.openingRps?.id!==event.id)return;
    hideRpsOverlay();
    startRound();
    publishOnlineSnapshotNow();
  },950);
}

async function chooseRps(playerChoice){
  if(isOnlineMatch()&&G.openingRps){
    const ctx=onlineContext();
    if(onlineOpeningRpsSubmitting||G.openingRps.status!=="pending"||G.openingRps.choices?.[ctx.playerSlot])return;
    onlineOpeningRpsSubmitting=true;
    document.getElementById("rpsButtons").style.display="none";
    document.getElementById("rpsInstruction").textContent="Choix enregistré. En attente de l'adversaire...";
    playSound("pfc");
    try{
      const room=await window.submitOnlineOpeningRpsChoice?.(G.openingRps.id,playerChoice);
      onlineOpeningRpsSubmitting=false;
      const event=room?.matchState?.openingRps;
      if(event)handleOnlineOpeningRps(event,ctx.playerSlot);
    }catch(error){
      onlineOpeningRpsSubmitting=false;
      console.error("[MULTI] PFC d'ouverture impossible",error);
      showSystemToast(error?.message||"Synchronisation du pierre-feuille-ciseaux interrompue.");
      showRpsOverlay();
    }
    return;
  }
  playSound("pfc");
  const choices=["Pierre","Feuille","Ciseaux"];
  const aiChoice=choices[Math.floor(Math.random()*3)];
  const result=rpsWinner(playerChoice,aiChoice);
  const resultBox=document.getElementById("rpsResult");

  log(`PFC : Joueur ${playerChoice} / Adversaire ${aiChoice}.`);

  if(result==="tie"){
    resultBox.innerHTML=`<div class="rps-outcome tie">\u00c9GALIT\u00c9 !</div>`;
    log("PFC : égalité, on recommence.");
    return;
  }

  G.firstStarter=result;
  G.nextStarter=result;
  resultBox.innerHTML=result==="player"
    ? `<div class="rps-outcome win">GAGN\u00c9 !</div>`
    : `<div class="rps-outcome lose">PERDU !</div>`;
  log(result==="player" ? "Le Joueur commence le match." : "L'Adversaire commence le match.");

  document.getElementById("rpsButtons").style.display="none";

  setTimeout(()=>{
    hideRpsOverlay();
    startRound();
    log("<b>La cloche sonne !</b>");
  },900);
}
function startGame(){
  return showDeckSelect({
    mode:"match",
    returnScreen:"menu",
    options:{}
  });
}

function showSystemToast(message,duration=2400){
  const toast=document.getElementById("systemToast");
  if(!toast)return;
  toast.textContent=message;
  toast.classList.add("active");
  clearTimeout(showSystemToast.timer);
  showSystemToast.timer=setTimeout(()=>toast.classList.remove("active"),duration);
}

function blockMatchLaunch(message){
  setDeckStatus(message);
  const careerStatus=document.getElementById("careerStatus");
  if(document.getElementById("career")?.classList.contains("active")&&careerStatus){
    careerStatus.textContent=message;
  }
  showSystemToast(message);
}

let deckSelectContext=null;

function showDeckSelect(context={}){
  loadDeckState();
  const decks=deckState.decks.length?deckState.decks:[defaultDeck()];
  if(!deckState.selectedId&&decks[0])deckState.selectedId=decks[0].id;
  deckSelectContext={
    mode:context.mode||"match",
    returnScreen:context.returnScreen||"menu",
    options:context.options||{},
    onReady:context.onReady||null
  };
  renderDeckSelect();
  show("deckSelect");
}

function deckLaunchMessage(deck){
  if(!deck)return "Aucun deck sélectionné.";
  const normalized={...deck,cards:normalizeOwnedDeckCards(deck.cards)};
  if(normalized.cards.length!==20)return `Ce deck doit contenir exactement 20 cartes (${normalized.cards.length}/20).`;
  const ruleMessage=deckRuleMessage(normalized);
  if(ruleMessage)return ruleMessage;
  if(!normalized.cards.some(key=>cardByKey(key)?.type==="Catcheur"))return "Ajoute au moins un catcheur au deck.";
  return "";
}

function renderDeckSelect(){
  const list=document.getElementById("deckSelectList");
  const status=document.getElementById("deckSelectStatus");
  if(!list||!status)return;
  const decks=deckState.decks.length?deckState.decks:[defaultDeck()];
  list.innerHTML=decks.map(deck=>{
    const active=deck.id===deckState.selectedId;
    const message=deckLaunchMessage(deck);
    const rareCount=deckRarityCount(deck,"Rare");
    const legendCount=deckLegendSlotCount(deck);
    const ultimateCount=deckRarityCount(deck,"Ultime");
    return `<button class="deck-select-row ${active?"active":""}" onclick="selectLaunchDeck('${escapeAttr(deck.id)}')">
      <span>${deck.name}</span>
      <b>${deck.cards.length}/20 cartes</b>
      <small>Rares ${rareCount}/8 · Légendaires/Ultimes ${legendCount}/3 · Ultimes ${ultimateCount}/1${message?` · ${message}`:""}</small>
    </button>`;
  }).join("");
  const selected=selectedDeck();
  status.textContent=deckLaunchMessage(selected);
}

function selectLaunchDeck(id){
  deckState.selectedId=id;
  saveDeckState();
  renderDeckSelect();
}

function confirmDeckReady(){
  const deck=selectedDeck();
  const message=deckLaunchMessage(deck);
  if(message){
    const status=document.getElementById("deckSelectStatus");
    if(status)status.textContent=message;
    showSystemToast(message);
    return;
  }
  const launchDeck={...deck,cards:normalizeOwnedDeckCards(deck.cards)};
  if(deckSelectContext?.onReady){
    deckSelectContext.onReady(launchDeck);
    return;
  }
  startMatch({
    ...(deckSelectContext?.options||{}),
    playerDeckKeys:launchDeck.cards
  });
}

function cancelDeckSelect(){
  const target=deckSelectContext?.returnScreen||"menu";
  deckSelectContext=null;
  if(target==="career")return showCareer();
  if(target==="multi")return showMulti();
  if(target==="challenge")return showAllstarChallenge();
  if(target==="tutorial")return showTutorial();
  return showMenu();
}

function startMatch(options={}){
  loadDeckState();
  const activeDeck = options.playerDeckKeys
    ? {name:"Deck sélectionné",cards:normalizeOwnedDeckCards(options.playerDeckKeys)}
    : (selectedDeck() || defaultDeck());
  activeDeck.cards = normalizeOwnedDeckCards(activeDeck.cards);
  if (activeDeck.cards.length !== 20) {
    blockMatchLaunch(`Ton deck doit contenir exactement 20 cartes pour lancer une partie (${activeDeck.cards.length}/20).`);
    return;
  }
  const ruleMessage = deckRuleMessage(activeDeck);
  if (ruleMessage) {
    blockMatchLaunch(ruleMessage);
    return;
  }
  if (!activeDeck.cards.some(key => cardByKey(key)?.type === "Catcheur")) {
    blockMatchLaunch("Ajoute au moins un catcheur avant de lancer une partie.");
    return;
  }
  if(options.mode==="challenge"){
    const challengeState=ensureAllstarChallengeState();
    if(challengeState.completed){
      showSystemToast("Défi déjà remporté cette semaine.");
      showAllstarChallenge();
      return;
    }
    if(challengeState.lives<=0){
      showSystemToast("Vies épuisées : reviens dans 24h.");
      showAllstarChallenge();
      return;
    }
    const boss=cardByKey(challengeState.bossKey)||weeklyChallengeBoss().boss;
    options={
      ...options,
      aiLabel:boss?.name||options.aiLabel||"Boss ALLSTAR",
      aiDeckKeys:challengeDeckForBoss(boss),
      challenge:challengeMatchPayload(challengeState)
    };
  }
  hideOptions();
  hidePin();
  hideRpsOverlay();
  onlineLastRevealEventId="";
  onlineOpeningRpsSubmitting=false;
  onlineLastOpeningRpsResolvedId="";
  onlineWheelRerollSubmitting=false;
  onlineLastWheelRerollPromptId="";
  onlineLastWheelRerollResumeId="";
  fadeMusic("match",700);
  const aiDeckKeys=legalDeckKeys(options.aiDeckKeys||makeAiDeckKeys());

  G={
    round:0,
    over:false,
    stat:null,
    player:init("Joueur","player", activeDeck.cards),
    ai:init(options.aiLabel||"Adversaire","ai", aiDeckKeys),
    mode:options.mode||"duel",
    careerIndex:Number.isInteger(options.careerIndex)?options.careerIndex:null,
    matchOptions:{
      ...options,
      playerDeckKeys:[...activeDeck.cards],
      aiDeckKeys:[...aiDeckKeys]
    },
    challenge:options.challenge ? {...options.challenge} : null,
    discarding:null,
    currentTurn:null,
    firstStarter:null,
    nextStarter:null,
    turnsTaken:0,
    resolving:false,
    effectMarks:{}
  };

  setupChallengeBossOnRing();
  draw(G.player,5);
  draw(G.ai,5);

  // Mulligan uniquement au début de partie si aucun catcheur.
  while(needsStartingWrestler(G.player)){
    G.player.deck.push(...G.player.hand.splice(0));
    shuffle(G.player.deck);
    draw(G.player,5);
  }
  while(needsStartingWrestler(G.ai)){
    G.ai.deck.push(...G.ai.hand.splice(0));
    shuffle(G.ai.deck);
    draw(G.ai,5);
  }

  document.getElementById("log").innerHTML="";
  show("game");
  render();

  if(options.tutorial){
    log("<b>[TUTORIEL]</b> Pose un catcheur, utilise les emplacements Bonus, Manager et Objet, puis observe le journal pendant les duels.");
  }

  // Le PFC n'a lieu qu'une seule fois : au début du match.
  if(G.mode==="online"){
    const matchId=G.matchOptions?.onlineMatchId||G.matchOptions?.roomCode||"online";
    G.openingRps={
      id:`${matchId}:opening:1`,
      attempt:1,
      status:"pending",
      choices:{}
    };
    G.matchPhase="opening-rps";
    log("Mode en ligne : pierre-feuille-ciseaux pour déterminer qui commence.");
    markOnlineDirty();
    render();
    showRpsOverlay();
    return;
  }
  showRpsOverlay();
}

function startOnlineMatchFromRoom(room, playerSlot){
  if(!room || room.status!=="playing"){
    showSystemToast("Room en ligne pas encore prête.");
    return;
  }
  const ownSlot=playerSlot==="p2"?"p2":"p1";
  const opponentSlot=ownSlot==="p1"?"p2":"p1";
  const ownDeck=Array.isArray(room.players?.[ownSlot]?.deck)?room.players[ownSlot].deck:[];
  const opponentDeck=Array.isArray(room.players?.[opponentSlot]?.deck)?room.players[opponentSlot].deck:[];
  if(ownDeck.length!==20 || opponentDeck.length!==20){
    showSystemToast("Decks en ligne incomplets.");
    showMulti();
    return;
  }
  if(ownSlot==="p2" && !room.matchState){
    showMulti();
    setMultiStatus?.("En attente du lancement par le Joueur 1...");
    return;
  }
  if(room.matchState){
    enterOnlineMatchFromSnapshot(room, ownSlot);
    return;
  }
  const launch=()=>startMatch({
    mode:"online",
    roomCode:room.roomCode,
    onlineMatchId:`${room.roomCode}-${Date.now().toString(36)}`,
    onlinePlayerSlot:ownSlot,
    ranked:Boolean(room.ranked),
    opponentElo:Number(room.players?.[opponentSlot]?.elo||1000),
    aiLabel:room.players?.[opponentSlot]?.name||"Adversaire en ligne",
    playerDeckKeys:ownDeck,
    aiDeckKeys:opponentDeck,
    onlineRoom:{
      roomCode:room.roomCode,
      playerSlot:ownSlot,
      opponentSlot
    },
    onlinePlayerProfile:room.players?.[ownSlot]?.profile||null,
    onlineOpponentProfile:room.players?.[opponentSlot]?.profile||null
  });
  const showIntroAndLaunch=()=>showOnlineMatchIntro(room,ownSlot,()=>{
    launch();
    publishOnlineSnapshotNow();
  });
  if(room?.matchmaking?.mode==="quick"||room?.matchmaking?.mode==="ranked"){
    showOnlineMatchFoundCountdown(room,showIntroAndLaunch);
    return;
  }
  showIntroAndLaunch();
}

let onlineIntroRoomCode="";
let onlineIntroTimer=null;
let onlineIntroPending=false;
let onlineMatchFoundRoomCode="";
let onlineMatchFoundTimer=null;
let onlineMatchFoundPending=false;
let onlineMatchFoundCallbacks=[];
function showOnlineMatchFoundCountdown(room,onDone){
  if(!room?.roomCode){if(onDone)onDone();return;}
  if(onlineMatchFoundPending&&onlineMatchFoundRoomCode===room.roomCode){
    if(onDone)onlineMatchFoundCallbacks.push(onDone);
    return;
  }
  clearInterval(onlineMatchFoundTimer);
  onlineMatchFoundRoomCode=room.roomCode;
  onlineMatchFoundPending=true;
  onlineMatchFoundCallbacks=onDone?[onDone]:[];
  const overlay=document.getElementById("onlineMatchFoundOverlay");
  const countdown=document.getElementById("onlineMatchFoundCountdown");
  let remaining=3;
  if(countdown)countdown.textContent=remaining;
  overlay?.classList.add("active");
  playSound("cloche");
  onlineMatchFoundTimer=setInterval(()=>{
    remaining-=1;
    if(remaining>0){
      if(countdown)countdown.textContent=remaining;
      playSound("cloche");
      return;
    }
    clearInterval(onlineMatchFoundTimer);
    onlineMatchFoundTimer=null;
    overlay?.classList.remove("active");
    onlineMatchFoundPending=false;
    const callbacks=onlineMatchFoundCallbacks.splice(0);
    callbacks.forEach(callback=>callback());
  },1000);
}
function announceOnlineMatchFound(room){
  if(room?.matchmaking?.mode!=="quick"&&room?.matchmaking?.mode!=="ranked")return;
  showOnlineMatchFoundCountdown(room);
}
function onlineProfileSummary(profile={},fallbackName="Joueur"){
  const progress=window.AllstarRankingService.normalizeProgress(profile||{});
  const rank=window.AllstarRankingService.rankForProgress(progress);
  return {name:profile.name||profile.pseudo||fallbackName,rank:profile.rank||rank.label,wins:progress.wins,losses:progress.losses,hallOfFame:Boolean(progress.hallOfFame)};
}
function showOnlineMatchIntro(room,playerSlot,onDone){
  const overlay=document.getElementById("onlineMatchIntroOverlay");
  const ownSlot=playerSlot==="p2"?"p2":"p1";
  const opponentSlot=ownSlot==="p1"?"p2":"p1";
  const player=onlineProfileSummary(room?.players?.[ownSlot]?.profile,room?.players?.[ownSlot]?.name||"Joueur");
  const opponent=onlineProfileSummary(room?.players?.[opponentSlot]?.profile,room?.players?.[opponentSlot]?.name||"Adversaire");
  const renderProfile=profile=>`<div class="online-intro-name">${escapeHtml(profile.name)}${profile.hallOfFame?'<span class="hof-badge" title="Hall of Fame">★</span>':""}</div><div class="online-intro-rank">${escapeHtml(profile.rank)}</div><div class="online-intro-record">${profile.wins} victoire${profile.wins>1?"s":""} · ${profile.losses} défaite${profile.losses>1?"s":""}</div>`;
  document.getElementById("onlineIntroPlayer").innerHTML=renderProfile(player);
  document.getElementById("onlineIntroOpponent").innerHTML=renderProfile(opponent);
  onlineIntroRoomCode=room?.roomCode||"";
  onlineIntroPending=true;
  overlay?.classList.add("active");
  clearTimeout(onlineIntroTimer);
  onlineIntroTimer=setTimeout(()=>{
    overlay?.classList.remove("active");
    onlineIntroPending=false;
    if(onDone)onDone();
  },2600);
}

function openOnlineProfile(profile={}){
  const overlay=document.getElementById("onlineProfileOverlay");
  const card=document.getElementById("onlineProfileCard");
  if(!overlay||!card)return;
  const progress=window.AllstarRankingService.normalizeProgress(profile);
  const rank=window.AllstarRankingService.rankForProgress(progress);
  const total=progress.wins+progress.losses;
  card.innerHTML=`
    <header class="online-profile-identity">
      <h2>${escapeHtml(profile.pseudo||profile.name||"Joueur")}${progress.hallOfFame?' <span class="hof-badge" title="Hall of Fame">★</span>':""}</h2>
      <p class="online-profile-title">${escapeHtml(progress.title||"Rookie")}</p>
    </header>
    <section class="online-profile-rank">
      <strong>${escapeHtml(rank.label)}</strong>
      <span>${progress.elo} ELO</span>
    </section>
    <section class="online-profile-stats" aria-label="Statistiques du joueur">
      <div><span>Matchs</span><strong>${total}</strong></div>
      <div><span>Victoires</span><strong>${progress.wins}</strong></div>
      <div><span>Défaites</span><strong>${progress.losses}</strong></div>
      <div><span>Win rate</span><strong>${window.AllstarRankingService.winrate(progress.wins,progress.losses)}</strong></div>
    </section>
    <p class="online-profile-best">Meilleur rang : <strong>${escapeHtml(progress.bestRank||"Try-outs")}</strong></p>
    <button class="small-btn dark" type="button" onclick="closeOnlineProfile()">Retour</button>`;
  overlay.classList.add("active");
}
function closeOnlineProfile(){document.getElementById("onlineProfileOverlay")?.classList.remove("active")}

function onlineContext(){
  const options=G?.matchOptions?.onlineRoom;
  const fallback=typeof window.getOnlineMultiplayerContext==="function" ? window.getOnlineMultiplayerContext() : {};
  const playerSlot=options?.playerSlot || fallback?.playerSlot || "p1";
  return {
    roomCode:options?.roomCode || fallback?.room?.roomCode || G?.matchOptions?.roomCode || "",
    playerSlot,
    opponentSlot:options?.opponentSlot || (playerSlot==="p1" ? "p2" : "p1")
  };
}

function isOnlineMatch(){
  return G?.mode==="online";
}

function markOnlineDirty(){
  if(isOnlineMatch()&&!onlineApplyingRemote)onlineDirty=true;
}

function beginOnlineChoice(kind="effect"){
  if(!isOnlineMatch())return null;
  const token=++onlineChoiceToken;
  activeOnlineChoice={token,kind};
  return token;
}

function endOnlineChoice(token){
  if(token===null||activeOnlineChoice?.token!==token)return;
  activeOnlineChoice=null;
}

function publishResolvedOnlineChoice(){
  if(!isOnlineMatch()||activeOnlineChoice)return;
  deferredOnlineRoomSnapshot=null;
  markOnlineDirty();
  publishOnlineSnapshotNow();
}

function stripOwnerForNetwork(value){
  return JSON.parse(JSON.stringify(value,(key,val)=>key==="owner"?undefined:val));
}

function remapTrackedLocalSides(value,sourceSide,localSide){
  if(!["player","ai"].includes(sourceSide)||sourceSide===localSide)return;
  const flip=side=>side==="player"?"ai":side==="ai"?"player":side;
  const visited=new Set();
  const walk=node=>{
    if(!node||typeof node!=="object"||visited.has(node))return;
    visited.add(node);
    if(Array.isArray(node.supportDeltas))for(const delta of node.supportDeltas){
      if(delta&&["player","ai"].includes(delta.side))delta.side=flip(delta.side);
    }
    if(node.objEffect&&["player","ai"].includes(node.objEffect.targetSide))node.objEffect.targetSide=flip(node.objEffect.targetSide);
    for(const child of Object.values(node))walk(child);
  };
  walk(value);
}

function restoreOnlineSide(side, localSide){
  const restored=stripOwnerForNetwork(side||{});
  const sourceSide=restored.side;
  remapTrackedLocalSides(restored,sourceSide,localSide);
  restored.side=localSide;
  restored.played=restored.played||{Catcheur:false,Manager:false,Objet:false};
  restored.oncePerMatch=restored.oncePerMatch||{};
  restored.ringsiderDecisionRound=Number.isFinite(restored.ringsiderDecisionRound)?restored.ringsiderDecisionRound:null;
  restored.tagsRemaining=Number.isFinite(restored.tagsRemaining)?restored.tagsRemaining:TAGS_PER_MATCH;
  restored.tagLockedCardId=restored.tagLockedCardId||null;
  restored.deck=Array.isArray(restored.deck)?restored.deck:[];
  restored.hand=Array.isArray(restored.hand)?restored.hand:[];
  restored.grave=Array.isArray(restored.grave)?restored.grave:[];
  if(restored.cat){
    restored.cat.owner=restored;
    restored.cat.permanentMods=normalizeMods(restored.cat.permanentMods);
    restored.cat.mods=normalizeMods(restored.cat.mods);
  }
  return restored;
}

function localSideToOnlineSlot(localSide){
  if(!localSide)return null;
  const ctx=onlineContext();
  return localSide==="player" ? ctx.playerSlot : ctx.opponentSlot;
}

function onlineSlotToLocalSide(slot){
  if(!slot)return null;
  const ctx=onlineContext();
  return slot===ctx.playerSlot ? "player" : "ai";
}

function onlineSnapshotFromGame(){
  if(!isOnlineMatch())return null;
  const ctx=onlineContext();
  const room=typeof window.getOnlineMultiplayerContext==="function" ? window.getOnlineMultiplayerContext()?.room : null;
  const p1Side=ctx.playerSlot==="p1" ? G.player : G.ai;
  const p2Side=ctx.playerSlot==="p1" ? G.ai : G.player;
  const winnerSlot=G.winner ? localSideToOnlineSlot(G.winner) : null;
  return {
    version:Date.now(),
    roomCode:ctx.roomCode,
    round:G.round,
    stat:G.stat,
    wheelSpinId:G.resolving&&G.stat ? `${G.round}:${G.stat}:${G.turnsTaken}` : null,
    pinEvent:G.pinEvent||null,
    revealEvent:G.revealEvent||null,
    openingRps:G.openingRps||null,
    wheelRerollEvent:G.wheelRerollEvent||null,
    matchId:G.matchOptions?.onlineMatchId||`${ctx.roomCode}:legacy`,
    lockedStat:G.lockedStat||null,
    over:Boolean(G.over),
    resolving:Boolean(G.resolving),
    turnsTaken:Number(G.turnsTaken||0),
    matchPhase:["player","ai"].includes(G.matchPhase) ? localSideToOnlineSlot(G.matchPhase) : (G.matchPhase||null),
    currentTurn:localSideToOnlineSlot(G.currentTurn),
    roundStarter:G.roundStarter ? localSideToOnlineSlot(G.roundStarter) : null,
    nextStarter:G.nextStarter ? localSideToOnlineSlot(G.nextStarter) : null,
    discarding:G.discarding ? localSideToOnlineSlot(G.discarding) : null,
    tagging:G.tagging ? localSideToOnlineSlot(G.tagging) : null,
    winner:winnerSlot,
    ranked:Boolean(G.matchOptions?.ranked),
    opponentElo:Number(G.matchOptions?.opponentElo||1000),
    rankedElos:{
      p1:Number(room?.players?.p1?.elo||0)||null,
      p2:Number(room?.players?.p2?.elo||0)||null
    },
    player:stripOwnerForNetwork(p1Side),
    ai:stripOwnerForNetwork(p2Side)
  };
}

function applyOnlineSnapshot(snapshot, playerSlot){
  if(!snapshot)return;
  const ownSlot=playerSlot==="p2" ? "p2" : "p1";
  const opponentSlot=ownSlot==="p1" ? "p2" : "p1";
  const p1=restoreOnlineSide(snapshot.player, ownSlot==="p1" ? "player" : "ai");
  const p2=restoreOnlineSide(snapshot.ai, ownSlot==="p2" ? "player" : "ai");
  const incomingWheelId=snapshot.wheelSpinId||null;
  const shouldShowRemoteWheel=Boolean(snapshot.resolving&&snapshot.stat&&incomingWheelId&&incomingWheelId!==onlineLastWheelSpinId);
  const incomingPinEvent=snapshot.pinEvent||null;
  const shouldShowRemotePin=Boolean(incomingPinEvent?.id&&incomingPinEvent.id!==onlineLastPinEventId);
  const incomingRevealEvent=snapshot.revealEvent||null;
  const shouldShowRemoteReveal=Boolean(
    incomingRevealEvent?.id&&
    incomingRevealEvent.id!==onlineLastRevealEventId&&
    incomingRevealEvent.sourceSlot===opponentSlot
  );
  const incomingOpeningRps=snapshot.openingRps||null;
  const incomingWheelRerollEvent=snapshot.wheelRerollEvent||null;
  const shouldPromptWheelReroll=Boolean(
    incomingWheelRerollEvent?.id&&
    incomingWheelRerollEvent.status==="pending"&&
    incomingWheelRerollEvent.ownerSlot===ownSlot&&
    incomingWheelRerollEvent.id!==onlineLastWheelRerollPromptId
  );
  const shouldResumeWheelReroll=Boolean(
    incomingWheelRerollEvent?.id&&
    incomingWheelRerollEvent.status==="resolved"&&
    incomingWheelRerollEvent.resolverSlot===ownSlot&&
    incomingWheelRerollEvent.id!==onlineLastWheelRerollResumeId
  );
  onlineApplyingRemote=true;
  G={
    ...(G||{}),
    round:Number(snapshot.round||0),
    over:Boolean(snapshot.over),
    stat:snapshot.stat||null,
    lockedStat:snapshot.lockedStat||null,
    player:ownSlot==="p1" ? p1 : p2,
    ai:ownSlot==="p1" ? p2 : p1,
    mode:"online",
    matchOptions:{
      ...(G?.matchOptions||{}),
      mode:"online",
      roomCode:snapshot.roomCode,
      onlineMatchId:snapshot.matchId||G?.matchOptions?.onlineMatchId||`${snapshot.roomCode||"room"}:legacy`,
      onlinePlayerSlot:ownSlot,
      ranked:Boolean(snapshot.ranked),
      opponentElo:Number(snapshot.rankedElos?.[opponentSlot]||snapshot.opponentElo||G?.matchOptions?.opponentElo||1000),
      onlineRoom:{
        roomCode:snapshot.roomCode,
        playerSlot:ownSlot,
        opponentSlot
      }
    },
    challenge:null,
    discarding:snapshot.discarding ? (snapshot.discarding===ownSlot ? "player" : "ai") : null,
    tagging:snapshot.tagging ? (snapshot.tagging===ownSlot ? "player" : "ai") : null,
    currentTurn:snapshot.currentTurn ? (snapshot.currentTurn===ownSlot ? "player" : "ai") : null,
    roundStarter:snapshot.roundStarter ? (snapshot.roundStarter===ownSlot ? "player" : "ai") : null,
    nextStarter:snapshot.nextStarter ? (snapshot.nextStarter===ownSlot ? "player" : "ai") : null,
    turnsTaken:Number(snapshot.turnsTaken||0),
    matchPhase:snapshot.matchPhase ? (snapshot.matchPhase===ownSlot ? "player" : snapshot.matchPhase===opponentSlot ? "ai" : snapshot.matchPhase) : null,
    resolving:Boolean(snapshot.resolving),
    winner:snapshot.winner ? (snapshot.winner===ownSlot ? "player" : "ai") : null,
    pinEvent:incomingPinEvent,
    revealEvent:incomingRevealEvent,
    openingRps:incomingOpeningRps,
    wheelRerollEvent:incomingWheelRerollEvent,
    effectMarks:G?.effectMarks||{}
  };
  show("game");
  render();
  if(shouldShowRemoteWheel){
    onlineLastWheelSpinId=incomingWheelId;
    showRemoteWheel(snapshot.stat,{keepOpen:shouldPromptWheelReroll});
  }
  if(shouldShowRemotePin){
    onlineLastPinEventId=incomingPinEvent.id;
    const winnerSide=incomingPinEvent.winnerSlot===ownSlot ? "player" : "ai";
    showPin(
      incomingPinEvent.name,
      Boolean(incomingPinEvent.success),
      Number(incomingPinEvent.chance||0),
      Number(incomingPinEvent.roll||0),
      winnerSide,
      {visualOnly:true}
    );
  }
  if(shouldShowRemoteReveal){
    onlineLastRevealEventId=incomingRevealEvent.id;
    showRevealedObject(
      {name:incomingRevealEvent.sourceName||"Ace Angel"},
      incomingRevealEvent.card,
      incomingRevealEvent.revealerLabel||G.ai.label||"L'adversaire"
    );
  }
  if(G.over){
    settleOnlineMatchRewards();
    showOnlineFinalResult();
  }
  onlineApplyingRemote=false;
  if(!G.over&&Number(snapshot.round||0)===0&&incomingOpeningRps){
    handleOnlineOpeningRps(incomingOpeningRps,ownSlot);
  }else if(Number(snapshot.round||0)>0){
    hideRpsOverlay();
  }
  if(!G.over&&shouldPromptWheelReroll){
    onlineLastWheelRerollPromptId=incomingWheelRerollEvent.id;
    setTimeout(()=>requestOnlineWheelRerollChoice(incomingWheelRerollEvent),shouldShowRemoteWheel?1850:80);
  }
  if(!G.over&&shouldResumeWheelReroll){
    onlineLastWheelRerollResumeId=incomingWheelRerollEvent.id;
    setTimeout(()=>resumeOnlineWheelReroll(incomingWheelRerollEvent),80);
  }
  if(
    incomingWheelRerollEvent?.status==="resolved"&&
    incomingWheelRerollEvent.choice==="keep"&&
    incomingWheelRerollEvent.ownerSlot===ownSlot&&
    snapshot.matchPhase!=="reroll"
  ){
    closeWheelOverlayVisual();
  }
  if(!G.over&&!pendingChosenHandDiscard()&&G.currentTurn==="player")setTimeout(()=>requestRingsiderRecovery(G.player),80);
}

function enterOnlineMatchFromSnapshot(room, playerSlot){
  onlineLastAppliedVersion=Number(room?.matchState?.version||room?.matchState?.updatedAt||0);
  if(!isOnlineMatch()&&!onlineIntroPending&&onlineIntroRoomCode!==room?.roomCode){
    showOnlineMatchIntro(room,playerSlot,()=>applyOnlineSnapshot(room?.matchState,playerSlot));
    return;
  }
  if(onlineIntroPending)return;
  applyOnlineSnapshot(room?.matchState, playerSlot);
}

function applyOnlineRoomSnapshot(room, playerSlot){
  if(!room?.matchState)return;
  if(!isOnlineMatch() && (room.status==="playing"||room.status==="finished")){
    enterOnlineMatchFromSnapshot(room, playerSlot);
    return;
  }
  if(activeOnlineChoice){
    deferredOnlineRoomSnapshot={room,playerSlot};
    return;
  }
  const version=Number(room.matchState.version||room.matchState.updatedAt||0);
  if(version && version<=onlineLastAppliedVersion)return;
  if(room.matchState.sourceSlot===playerSlot)return;
  onlineLastAppliedVersion=version||Date.now();
  applyOnlineSnapshot(room.matchState, playerSlot);
}

function queueOnlineSnapshotPublish(){
  if(!isOnlineMatch()||onlineApplyingRemote||["ace-reveal","die-stat-remote","die-stat-submit","hand-discard-remote","hand-discard-submit"].includes(activeOnlineChoice?.kind)||!onlineDirty)return;
  if(typeof window.publishOnlineMatchState!=="function")return;
  clearTimeout(onlinePublishTimer);
  onlinePublishTimer=setTimeout(async()=>{
    if(!isOnlineMatch()||onlineApplyingRemote||["ace-reveal","die-stat-remote","die-stat-submit","hand-discard-remote","hand-discard-submit"].includes(activeOnlineChoice?.kind)||!onlineDirty)return;
    const snapshot=onlineSnapshotFromGame();
    if(!snapshot)return;
    const hash=JSON.stringify(snapshot);
    if(hash===onlineLastSnapshotHash)return;
    onlineLastSnapshotHash=hash;
    onlineDirty=false;
    try{
      await window.publishOnlineMatchState(snapshot);
    }catch(error){
      console.error("[MULTI] Publication de l'état impossible",error);
      showSystemToast("Synchronisation en ligne interrompue.");
      onlineDirty=true;
    }
  },120);
}

function publishOnlineSnapshotNow(){
  if(!isOnlineMatch()||onlineApplyingRemote||["die-stat-remote","die-stat-submit","hand-discard-remote","hand-discard-submit"].includes(activeOnlineChoice?.kind))return;
  if(typeof window.publishOnlineMatchState!=="function")return;
  const snapshot=onlineSnapshotFromGame();
  if(!snapshot)return;
  onlineLastSnapshotHash=JSON.stringify(snapshot);
  onlineDirty=false;
  window.publishOnlineMatchState(snapshot).catch(error=>{
    console.error("[MULTI] Publication initiale impossible",error);
    showSystemToast("Synchronisation en ligne interrompue.");
    onlineDirty=true;
  });
}

function startRound(){
  G.round++;
  if(G.wheelRerollEvent?.kind==="die-stat")G.wheelRerollEvent=null;
  G.stat=null;
  G.resolving=false;
  G.turnsTaken=0;

  [G.player,G.ai].forEach(p=>{
    if(p.cat?.hediSilverRpsBonusRound&&p.cat.hediSilverRpsBonusRound<G.round){
      addAllStats(p.cat,-Number(p.cat.hediSilverRpsBonus||0));
      p.cat.hediSilverRpsBonus=0;
      p.cat.hediSilverRpsBonusRound=null;
    }
    p.played={Catcheur:false,Manager:false,Objet:false};
    p.objectsBlocked=false;
    p.managersBlocked=false;
  });

  applyRoundManagerEffects();
  reactivateExtendedObjects(false);
  drawStartOfRound();
  reactivateExtendedObjects(true);

  // Le PFC a choisi le starter du round 1.
  // Ensuite, l'initiative alterne à chaque round.
  G.currentTurn=G.nextStarter || "player";
  G.roundStarter=G.currentTurn;
  G.nextStarter=G.currentTurn==="player" ? "ai" : "player";
  G.matchPhase=G.currentTurn;

  markOnlineDirty();
  render();
  showRound();
  playSound("cloche");
  announceTurn();

  if(G.currentTurn==="ai"&&G.mode!=="online") setTimeout(aiTurnSequence,1300);
}

function activePlayer(){return G.currentTurn==="player"?G.player:G.ai}
function inactivePlayer(){return G.currentTurn==="player"?G.ai:G.player}

function announceTurn(){
  log(G.currentTurn==="player" ? "<b>Tour du Joueur.</b>" : "<b>Tour de l'Adversaire.</b>");
  if(G.currentTurn==="player"){
    const roundOverlay=document.getElementById("roundOverlay");
    const delay=roundOverlay?.classList.contains("active")?1200:80;
    setTimeout(()=>requestRingsiderRecovery(G.player),delay);
  }
}

function zeroMods(){return {Force:0,Vitesse:0,Technique:0,Charisme:0}}

function applyYacineTransfer(owner){
  const s=owner.cat,ability=wrestlerAbility(s);
  const transferGain=ability==="turnRandomTransfer2"?2:["firstRoundAll1ThenRandomTransfer","firstRoundAll2ThenRandomTransfer"].includes(ability)?1:0;
  if(!s||!transferGain||G.round<=s.enteredRound||s.transferRound===G.round)return;
  s.transferRound=G.round;
  const pairs=STATS.flatMap(from=>STATS.filter(to=>to!==from&&score(s,from)>0&&score(s,to)<MAX_STAT_VALUE).map(to=>[from,to]));
  if(!pairs.length)return;
  const [from,to]=pairs[Math.floor(Math.random()*pairs.length)];
  s.mods[from]-=1;
  const before=score(s,to);
  s.mods[to]+=Math.min(transferGain,Math.max(0,MAX_STAT_VALUE-before));
  const gained=score(s,to)-before;
  log(`[EFFET] ${s.card.name} : -1 ${from} / +${gained} ${to}.`);
  showEffectFeedback(s.card,s.card.name,`-1 ${from} / +${gained} ${to}`,"special");
}

function captureDefeatedWrestler(winner,loser,card){
  // A save, second wind or return-to-deck effect takes precedence: never duplicate a live card.
  const index=loser.grave.indexOf(card);
  if(index<0)return false;
  loser.grave.splice(index,1);winner.grave.push(card);
  log(`[EFFET] ${winner.cat?.card.name||"Maxxy"} récupère ${card.name} dans son vestiaire.`);
  showEffectFeedback(winner.cat?.card||card,"Victoire",`${card.name} récupéré`,"special");
  markOnlineDirty();return true;
}

function supportNumericState(owner,opp){
  return [owner,opp].map(p=>({side:p.side,catId:p.cat?.card.id,mods:normalizeMods(p.cat?.mods),permanent:normalizeMods(p.cat?.permanentMods),pin:Number(p.cat?.pin||0),shield:Number(p.pinShield||0),duration:Number(p.objectDurationBonus||0)}));
}

function resetSupportForPlay(card){
  if(card.originalAbility)card.ability=card.originalAbility;
  delete card.originalAbility;delete card.supportDeltas;
}

function useInvertedRingsider(owner,automatic){
  if(owner.managersBlocked||owner.ringsiderDecisionRound===G.round||!owner.hand.length||Number(owner.tagsRemaining??TAGS_PER_MATCH)>=TAGS_PER_MATCH)return;
  const source=owner.man;owner.ringsiderDecisionRound=G.round;
  const apply=id=>{
    if(owner.man!==source||source.ability!=="invertedSupport")return;
    const index=owner.hand.findIndex(c=>c.id===id);
    if(index>=0){owner.grave.push(...owner.hand.splice(index,1));owner.tagsRemaining=Math.min(TAGS_PER_MATCH,Number(owner.tagsRemaining||0)+1);log(`[EFFET INVERSÉ] ${source.name} : défausse 1 carte, récupère 1 TAG.`);}
    markOnlineDirty();render();
  };
  // Both versions permit "up to" their recovery count; one discarded card is enough for the inverted exchange.
  if(automatic)return apply(owner.hand[owner.hand.length-1].id);
  requestEffectChoice({title:source.name,text:"Effet inversé : défausser une carte pour récupérer 1 TAG ?",choices:[...owner.hand.map(c=>({label:c.name,value:c.id})),{label:"Passer",value:"pass"}],onChoose:apply});
}

function recordSupportDelta(card,before,owner,opp){
  const after=supportNumericState(owner,opp);
  card.supportDeltas=card.supportDeltas||[];
  after.forEach((now,i)=>{
    const old=before[i];
    let delta=card.supportDeltas.find(d=>d.side===now.side&&d.catId===now.catId);
    if(!delta){delta={side:now.side,catId:now.catId,mods:zeroMods(),permanent:zeroMods(),pin:0,shield:0,duration:0};card.supportDeltas.push(delta);}
    STATS.forEach(stat=>{delta.mods[stat]+=now.mods[stat]-old.mods[stat];delta.permanent[stat]+=now.permanent[stat]-old.permanent[stat];});
    ["pin","shield","duration"].forEach(key=>delta[key]+=now[key]-old[key]);
  });
}

function invertOpponentSupports(owner){
  const opp=owner.side==="player"?G.ai:G.player;
  if(ignoresEnemyEffect(opp.cat))return;
  for(const slot of ["man","obj"]){
    const card=opp[slot];if(!card||protectedEventCard(opp,card))continue;
    const restoring=card.ability==="invertedSupport";
    const ability=restoring?card.originalAbility:card.ability;
    if(slot==="man"){
      const duration=opp.objectDurationBonus;
      // Release cancellation without erasing the duration modifier before reversing it.
      const original=card.ability;card.ability=ability;
      releaseSupportEffects(opp,owner);card.ability=original;opp.objectDurationBonus=duration;
    }
    if(slot==="obj"&&opp.objEffect){
      const effect=opp.objEffect;
      Object.entries(effect.mods||{}).forEach(([stat,value])=>{if(opp.cat)opp.cat.mods[stat]-=2*value;effect.mods[stat]=-value;});
      if(opp.cat)opp.cat.pin-=2*Number(effect.pin||0);
      opp.pinShield=Number(opp.pinShield||0)-2*Number(effect.pinShield||0);
      effect.pin=-Number(effect.pin||0);effect.pinShield=-Number(effect.pinShield||0);
      if(effect.save&&opp.cat){opp.cat.save=false;effect.save=false;}
    }
    for(const delta of card.supportDeltas||[]){
      const target=delta.side==="player"?G.player:G.ai;
      if(target.cat?.card.id===delta.catId){
        STATS.forEach(stat=>{
          target.cat.mods[stat]-=2*delta.mods[stat];
          target.cat.permanentMods=normalizeMods(target.cat.permanentMods);
          target.cat.permanentMods[stat]-=2*delta.permanent[stat];
          delta.mods[stat]*=-1;delta.permanent[stat]*=-1;
        });
        target.cat.card.permanentMods={...target.cat.permanentMods};
        target.cat.pin-=2*delta.pin;delta.pin*=-1;
      }
      target.pinShield=Number(target.pinShield||0)-2*delta.shield;delta.shield*=-1;
      target.objectDurationBonus=Number(target.objectDurationBonus||0)-2*delta.duration;delta.duration*=-1;
    }
    if(ability==="drawNext1"){
      if(restoring){opp.nextDrawBonus=Number(opp.nextDrawBonus||0)+Number(opp.nextDiscardBonus||0);opp.nextDiscardBonus=0;}
      else{opp.nextDiscardBonus=Number(opp.nextDiscardBonus||0)+Number(opp.nextDrawBonus||0);opp.nextDrawBonus=0;}
    }
    card.originalAbility=ability;card.ability=restoring?ability:"invertedSupport";
    if(restoring&&["cancelObjects","cancelAllObjects","cancelObjectsManagers","cancelOpponentWrestlerEffects"].includes(ability))applyEffect(opp,owner,card);
    log(`[EFFET] ${owner.cat.card.name} : ${card.name}, effets ${restoring?"rétablis":"inversés"}.`);
    showEffectFeedback(opp.cat?.card||card,card.name,restoring?"Effets rétablis":"Effets inversés","special");
  }
  markOnlineDirty();
}

function applyInvertedObject(owner,opp,c){
  const count=supportEffectMultiplier(owner,c);
  switch(c.originalAbility){
    case "objectDieBonusOrDraw":if(!hasWrestlerDieEffect(owner))discardRandomCards(owner,count);break;
    case "drawNext1":owner.nextDiscardBonus=Number(owner.nextDiscardBonus||0)+count;break;
    case "recoverGrave":{
      const discardOne=remaining=>{
        if(!remaining||!owner.hand.length||owner.obj!==c)return;
        if(owner.side!=="player"){discardRandomCards(owner,remaining);return;}
        requestEffectChoice({title:c.name,text:"Effet inversé : choisis une carte de ta main à envoyer au vestiaire.",choices:owner.hand.map(card=>({label:card.name,value:card.id})),onChoose:id=>{
          if(owner.obj!==c)return;
          const index=owner.hand.findIndex(card=>card.id===id);
          if(index>=0)owner.grave.push(...owner.hand.splice(index,1));
          markOnlineDirty();render();discardOne(remaining-1);
        }});
      };
      discardOne(count);break;
    }
    case "opponentDiscard1":case "opponentDiscardRandom1":draw(owner,count);break;
  }
  markOnlineDirty();
}

function applyInvertedSupportRound(owner,opp){
  const card=owner.man;if(card?.ability!=="invertedSupport"||!owner.cat)return;
  const before=supportNumericState(owner,opp),ability=card.originalAbility;
  const chance={turnDrawChance20:.2,turnDrawChance40:.4}[ability];
  if(chance&&Math.random()<chance)discardRandomCards(owner,1);
  if(ability==="bonusPureTraditionDrawTeam")discardRandomCards(owner,["Romain Lestrange","Zaeken"].includes(owner.cat.card.name)?2:1);
  if(ability==="turnEnemyPinMinus10")opp.pinShield=Number(opp.pinShield||0)-10;
  if(ability==="turnOpponentDiscardWorldCharisma"){
    draw(owner,1);
    if(["Kyle Hoxton","Drix","Saitovic"].includes(owner.cat.card.name)&&opp.cat&&!ignoresEnemyEffect(opp.cat))opp.cat.mods.Charisme+=1;
  }
  const permanentChance={turnRandomPermanent10:.1,turnRandomPermanent20:.2,turnRandomPermanent30:.3}[ability];
  if(permanentChance&&Math.random()<permanentChance){
    const stats=STATS.filter(stat=>score(owner.cat,stat)>0);
    if(stats.length){const stat=stats[Math.floor(Math.random()*stats.length)];owner.cat.mods[stat]--;owner.cat.permanentMods=normalizeMods(owner.cat.permanentMods);owner.cat.permanentMods[stat]--;owner.cat.card.permanentMods={...owner.cat.permanentMods};}
  }
  recordSupportDelta(card,before,owner,opp);
}

function normalizeMods(mods){
  const out=zeroMods();
  STATS.forEach(stat=>out[stat]=Number(mods?.[stat]||0));
  return out;
}

function state(card){
  const permanentMods=normalizeMods(card?.permanentMods);
  return {
    card,
    mods:{...permanentMods},
    permanentMods,
    save:false,
    pin:0,
    managers:0,
    enteredRound:G?.round||0,
    firstRoundRandomMods:zeroMods(),
    forcePlusUsed:false,
    bossSecondWindUsed:false
  };
}

function addAllStats(s,value){
  STATS.forEach(stat=>s.mods[stat]+=value);
}

const MAX_STAT_VALUE=10;

function formatStatGains(gains){
  const entries=Object.entries(gains||{}).filter(([,value])=>value>0);
  return entries.length
    ? entries.map(([stat,value])=>`+${value} ${stat}`).join(" / ")
    : "Stats déjà au maximum";
}

function mergeStatGains(target,gains){
  Object.entries(gains||{}).forEach(([stat,value])=>{
    target[stat]=(target[stat]||0)+value;
  });
  return target;
}

function allocateRandomStatPoints(s,count,value,applyPoint){
  if(!s||count<=0||value<=0)return {};
  const gains={};
  const initial=shuffle(STATS.filter(stat=>score(s,stat)<MAX_STAT_VALUE)).slice(0,count);
  const queue=initial.flatMap(stat=>Array(value).fill(stat));
  for(let i=initial.length*value;i<count*value;i++)queue.push(null);
  while(queue.length){
    let stat=queue.shift();
    if(!stat||score(s,stat)>=MAX_STAT_VALUE){
      const available=STATS.filter(candidate=>score(s,candidate)<MAX_STAT_VALUE);
      if(!available.length)break;
      stat=available[Math.floor(Math.random()*available.length)];
    }
    applyPoint(stat);
    gains[stat]=(gains[stat]||0)+1;
  }
  return gains;
}

function addRandomStats(s,count,value=1){
  return allocateRandomStatPoints(s,count,value,stat=>s.mods[stat]+=1);
}

function replaceRoundRandomBonus(s,value){
  if(!s)return {};
  if(s.roundRandomBonus){
    Object.entries(s.roundRandomBonus).forEach(([stat,amount])=>s.mods[stat]-=amount);
  }
  const gains=addRandomStats(s,1,value);
  s.roundRandomBonus={...gains};
  return gains;
}

function cleanEffectMarks(){
  if(!G?.effectMarks)return;
  const now=Date.now();
  Object.keys(G.effectMarks).forEach(id=>{
    const stored=G.effectMarks[id];
    const marks=(Array.isArray(stored)?stored:[stored]).filter(mark=>mark?.until>now);
    if(marks.length)G.effectMarks[id]=marks;
    else delete G.effectMarks[id];
  });
}

function effectClassForKind(kind){
  return {
    buff:"effect-buff",
    malus:"effect-malus",
    block:"effect-block",
    pin:"effect-pin",
    special:"effect-special"
  }[kind]||"effect-special";
}

function showEffectFeedback(card,title,detail="",kind="special",duration=1800){
  if(!G||!card)return;
  G.effectMarks=G.effectMarks||{};
  cleanEffectMarks();
  const previous=Array.isArray(G.effectMarks[card.id])
    ? G.effectMarks[card.id]
    : (G.effectMarks[card.id]?[G.effectMarks[card.id]]:[]);
  const mark={
    id:`${Date.now()}-${Math.random().toString(36).slice(2)}`,
    label:detail||title,
    className:effectClassForKind(kind),
    until:Date.now()+duration
  };
  G.effectMarks[card.id]=[...previous,mark].slice(-5);

  const toast=document.getElementById("effectToast");
  if(toast){
    toast.innerHTML=`<div class="effect-toast-title">EFFET ACTIVÉ</div><strong>${title}</strong>${detail?`<span>${detail}</span>`:""}`;
    toast.className=`effect-toast active ${effectClassForKind(kind)}`;
    clearTimeout(showEffectFeedback.timer);
    showEffectFeedback.timer=setTimeout(()=>toast.classList.remove("active"),duration);
  }

  if(document.getElementById("game")?.classList.contains("active"))render();

  setTimeout(()=>{
    if(!G?.effectMarks)return;
    const stored=G.effectMarks[card.id];
    const remaining=(Array.isArray(stored)?stored:[stored]).filter(item=>item?.until>Date.now());
    if(remaining.length)G.effectMarks[card.id]=remaining;
    else delete G.effectMarks[card.id];
    render();
  },duration+40);
}

function effectOverlayHTML(c){
  cleanEffectMarks();
  const stored=G?.effectMarks?.[c?.id];
  const marks=Array.isArray(stored)?stored:(stored?[stored]:[]);
  if(!marks.length)return "";
  const latest=marks[marks.length-1];
  return `<div class="effect-card-ring ${latest.className}"></div><div class="effect-card-stack">${marks.map(mark=>`<div class="effect-card-badge ${mark.className}">${escapeHtml(mark.label)}</div>`).join("")}</div>`;
}

function isFirstRoundForWrestler(s){
  return Boolean(s&&G&&s.enteredRound===G.round);
}

function isMatchRoundOneForWrestler(s){
  return Boolean(s&&G&&G.round===1&&s.enteredRound===1);
}

function isMatchRoundOneAbility(ability){
  return [
    "firstRoundAll1ThenRandomTransfer",
    "firstRoundAll2ThenRandomTransfer",
    "firstRoundSpeed1Technique2",
    "firstRoundSpeedTechnique1",
    "firstRoundSpeedTechnique2",
    "firstRoundCharTech",
    "firstRoundCharTech2",
    "matchRoundOneAll1",
    "firstRoundForceCharTech",
    "firstRoundSpeedCharisma3",
    "techniqueRound1"
  ].includes(ability);
}

function isRoundEffectActive(s){
  if(!s)return false;
  const ability=wrestlerAbility(s);
  return isMatchRoundOneAbility(ability) ? isMatchRoundOneForWrestler(s) : isFirstRoundForWrestler(s);
}

function applyPendingEntryMods(owner,s){
  if(!owner.nextEntryMods)return;
  const parts=[];
  STATS.forEach(stat=>{
    const value=Number(owner.nextEntryMods?.[stat]||0);
    if(value){
      s.mods[stat]+=value;
      const signed=value>0?`+${value}`:`${value}`;
      parts.push(`${signed} ${stat}`);
    }
  });
  owner.nextEntryMods=null;
  if(parts.length){
    const kind=parts.some(part=>part.startsWith("-"))?"malus":"buff";
    log(`[EFFET] ${s.card.name} : ${parts.join(" / ")} à l'entrée.`);
    showEffectFeedback(s.card,s.card.name,parts.join(" / "),kind);
  }
}

function openingRoundEffectLabel(s){
  if(!s||!isRoundEffectActive(s))return "";
  const labels={
    firstRoundSpeed2:"+2 Vitesse",
    firstRoundSpeed3:"+3 Vitesse",
    firstRoundSpeed1Technique2:"+1 Vitesse / +2 Technique",
    firstRoundSpeedTechnique1:"+1 Vitesse / +1 Technique",
    firstRoundSpeedTechnique2:"+2 Vitesse / +2 Technique",
    firstRoundForceTechnique:"+1 Force / +1 Technique",
    firstRoundForceSpeed1:"+1 Force / +1 Vitesse",
    firstRoundForceSpeed2:"+2 Force / +2 Vitesse",
    firstRoundForceTechnique2:"+2 Force / +2 Technique",
    firstRoundCharTech:"+1 Charisme / +1 Technique",
    firstRoundCharTech2:"+2 Charisme / +2 Technique",
    matchRoundOneAll1:"+1 à toutes les statistiques",
    firstRoundForceCharTech:"+1 Force / +1 Technique / +1 Charisme",
    firstRoundSpeedCharisma3:"+3 Vitesse / +3 Charisme",
    techniqueRound1:"+3 Technique",
    speedWheel25:"Roulette Vitesse 25%",
    speedWheel50:"Roulette Vitesse 50%"
  };
  return labels[wrestlerAbility(s)]||"";
}

function persistentFieldEffectLabel(s){
  const labels={
    techniqueWheel75:"Roulette Technique 75%",
    wheelAutoReroll20:"Relance roulette 20%"
  };
  return labels[wrestlerAbility(s)]||"";
}

function turnOrderEffectLabel(s){
  const ability=wrestlerAbility(s);
  if(ability==="secondPlayerTechniqueCharisma2"&&s.owner?.side&&G?.roundStarter&&s.owner.side!==G.roundStarter){
    return "+2 Technique / +2 Charisme";
  }
  return "";
}

function announceOpeningRoundEffect(owner){
  const s=owner?.cat;
  const orderEffect=turnOrderEffectLabel(s);
  const effect=openingRoundEffectLabel(s)||orderEffect;
  if(!effect)return;
  const timing=orderEffect?"Joue en second":(isMatchRoundOneAbility(wrestlerAbility(s))?"Round 1":"Premier round");
  log(`[EFFET] ${s.card.name} : ${timing}, ${effect}.`);
  showEffectFeedback(s.card,s.card.name,`${timing} : ${effect}`,"buff",2200);
}

function tutorDeckCards(owner,source,types){
  const queue=[...types];
  const chooseNext=()=>{
    const type=queue.shift();
    if(!type)return;
    const candidates=owner.deck.filter(card=>card.type===type);
    if(!candidates.length){
      log(`[EFFET] ${source.name} : aucun ${type==="Manager"?"bonus":"objet"} dans le deck.`);
      chooseNext();
      return;
    }
    const takeCard=cardId=>{
      const index=owner.deck.findIndex(card=>card.id===cardId);
      if(index<0)return;
      const [card]=owner.deck.splice(index,1);
      owner.hand.push(card);
      log(`[EFFET] ${source.name} ajoute ${card.name} à la main.`);
      showEffectFeedback(source,source.name,`Récupère ${card.name}`,"special");
      markOnlineDirty();
      render();
      chooseNext();
    };
    if(owner.side==="player"){
      requestEffectChoice({
        title:source.name,
        text:`Choisis un${type==="Manager"?" bonus":" objet"} dans ton deck.`,
        choices:candidates.map(card=>({label:card.name,value:card.id})),
        onChoose:takeCard
      });
    }else if(!isOnlineMatch()){
      takeCard(candidates[Math.floor(Math.random()*candidates.length)].id);
    }
  };
  chooseNext();
}

function chooseCardFromGrave(owner,source,{allowedTypes=null,prompt="",random=false,onChoose}={}){
  const candidates=owner.grave.filter(card=>!allowedTypes||allowedTypes.includes(card.type));
  const objectOnly=allowedTypes?.length===1&&allowedTypes[0]==="Objet";
  if(!candidates.length){
    const missing=objectOnly?"aucun objet à récupérer":"aucune carte à récupérer";
    log(`[EFFET] ${source.name} : ${missing} au vestiaire.`);
    showEffectFeedback(source,source.name,objectOnly?"Aucun objet au vestiaire":"Vestiaire vide","block");
    if(onChoose)onChoose(null);
    return;
  }
  const select=cardId=>{
    const card=owner.grave.find(candidate=>candidate.id===cardId);
    if(onChoose)onChoose(card?.id||null);
  };
  if(owner.side!=="player"||random){
    const selected=random
      ? candidates[Math.floor(Math.random()*candidates.length)]
      : candidates[candidates.length-1];
    select(selected.id);
    return;
  }
  requestEffectChoice({
    title:source.name,
    text:prompt||(objectOnly?"Choisis l'objet à récupérer dans ton vestiaire.":"Choisis la carte à récupérer dans ton vestiaire."),
    choices:candidates.map(card=>({
      label:`${card.name} - ${displayCardType(card.type)} ${card.rarity||"Standard"}`,
      value:card.id
    })),
    onChoose:select
  });
}

function moveGraveCardToHand(owner,source,cardId,kind="special"){
  const index=owner.grave.findIndex(card=>card.id===cardId);
  if(index<0)return null;
  const [recovered]=owner.grave.splice(index,1);
  owner.hand.push(recovered);
  log(`[EFFET] ${source.name} récupère ${recovered.name} depuis le vestiaire.`);
  showEffectFeedback(source,source.name,`Récupère ${recovered.name}`,kind);
  return recovered;
}

function recoverCardFromGrave(owner,source,{allowedTypes=null,prompt="",random=false,kind="special",onComplete=null}={}){
  chooseCardFromGrave(owner,source,{
    allowedTypes,
    prompt,
    random,
    onChoose:cardId=>{
      const recovered=cardId?moveGraveCardToHand(owner,source,cardId,kind):null;
      if(onComplete)onComplete(recovered);
      markOnlineDirty();
      render();
    }
  });
}

function recoverNamedCardFromDeck(owner,source,names){
  const candidates=owner.deck.filter(card=>names.includes(card.name));
  if(!candidates.length){
    log(`[EFFET] ${source.name} : aucun membre de son équipe dans le deck.`);
    showEffectFeedback(source,source.name,"Aucune carte compatible","block");
    return;
  }
  const recover=cardId=>{
    const index=owner.deck.findIndex(card=>card.id===cardId);
    if(index<0)return;
    const [card]=owner.deck.splice(index,1);
    owner.hand.push(card);
    log(`[EFFET] ${source.name} récupère ${card.name} depuis son deck.`);
    showEffectFeedback(source,source.name,`Récupère ${card.name}`,"special");
    markOnlineDirty();
    render();
  };
  if(owner.side==="player"){
    requestEffectChoice({
      title:source.name,
      text:"Choisis un membre de l'équipe à récupérer dans ton deck.",
      choices:candidates.map(card=>({label:card.name,value:card.id})),
      onChoose:recover
    });
  }else recover(candidates[Math.floor(Math.random()*candidates.length)].id);
}

function discardUpToThreeForRandomStats(owner,source){
  let discardedCount=0;
  const totalGains={};
  const finish=()=>{
    const feedback=discardedCount?`Défausse ${discardedCount} / ${formatStatGains(totalGains)}`:"Aucune défausse";
    log(`[EFFET] ${source.name} : ${feedback}.`);
    showEffectFeedback(source,source.name,feedback,discardedCount?"buff":"block");
    markOnlineDirty();
    render();
  };
  const discard=cardId=>{
    if(cardId==="finish"){
      finish();
      return;
    }
    const index=owner.hand.findIndex(card=>card.id===cardId);
    if(index<0){
      finish();
      return;
    }
    const [card]=owner.hand.splice(index,1);
    owner.grave.push(card);
    const gains=addRandomStats(owner.cat,1,2);
    mergeStatGains(totalGains,gains);
    discardedCount++;
    log(`[EFFET] ${source.name} défausse ${card.name} : ${formatStatGains(gains)}.`);
    if(discardedCount>=3||!owner.hand.length){
      finish();
      return;
    }
    chooseNext();
  };
  const chooseNext=()=>{
    if(owner.side!=="player"){
      const target=Math.min(3,owner.hand.length);
      while(discardedCount<target&&owner.hand.length){
        const card=owner.hand[Math.floor(Math.random()*owner.hand.length)];
        const index=owner.hand.findIndex(item=>item.id===card.id);
        if(index<0)break;
        const [discarded]=owner.hand.splice(index,1);
        owner.grave.push(discarded);
        const gains=addRandomStats(owner.cat,1,2);
        mergeStatGains(totalGains,gains);
        discardedCount++;
        log(`[EFFET] ${source.name} défausse ${discarded.name} : ${formatStatGains(gains)}.`);
      }
      finish();
      return;
    }
    requestEffectChoice({
      title:source.name,
      text:`Choisis une carte à défausser (${discardedCount}/3), ou termine l'effet.`,
      choices:[
        ...owner.hand.map(card=>({label:`${card.name} - ${displayCardType(card.type)}`,value:card.id})),
        {label:"Terminer",value:"finish"}
      ],
      onChoose:discard
    });
  };
  chooseNext();
}

function discardRandomOpponentCard(owner,source){
  const enemy=owner.side==="player"?G.ai:G.player;
  const discardIndex=enemy.hand.length?Math.floor(Math.random()*enemy.hand.length):-1;
  if(discardIndex<0){
    log(`[EFFET] ${source.name} : adversaire sans carte à défausser.`);
    return;
  }
  const [discarded]=enemy.hand.splice(discardIndex,1);
  enemy.grave.push(discarded);
  log(`[EFFET] ${source.name} force ${enemy.label} à défausser ${discarded.name}.`);
  showEffectFeedback(source,source.name,"Défausse adverse","malus");
}

function recoverNamedWrestler(owner,source,names){
  const candidates=[...owner.deck.map(card=>({card,zone:"deck"})),...owner.grave.map(card=>({card,zone:"grave"}))]
    .filter(entry=>names.includes(entry.card.name));
  if(!candidates.length){
    log(`[EFFET] ${source.name} : aucun ${names.join(" ou ")} dans le deck ou le vestiaire.`);
    return;
  }
  const recover=value=>{
    const [zone,id]=value.split(":");
    const collection=zone==="deck"?owner.deck:owner.grave;
    const index=collection.findIndex(card=>card.id===id);
    if(index<0)return;
    const [card]=collection.splice(index,1);
    owner.hand.push(card);
    log(`[EFFET] ${source.name} récupère ${card.name} depuis ${zone==="deck"?"le deck":"le vestiaire"}.`);
    showEffectFeedback(source,source.name,`Récupère ${card.name}`,"special");
    markOnlineDirty();
    render();
  };
  if(owner.side!=="player"){
    const pick=candidates[Math.floor(Math.random()*candidates.length)];
    recover(`${pick.zone}:${pick.card.id}`);
    return;
  }
  requestEffectChoice({
    title:source.name,
    text:"Choisis le catcheur à récupérer.",
    choices:candidates.map(({card,zone})=>({label:`${card.name} (${zone==="deck"?"deck":"vestiaire"})`,value:`${zone}:${card.id}`})),
    onChoose:recover
  });
}

function applyEnemyStatChoiceMinus1(owner,source){
  const enemy=owner.side==="player"?G.ai:G.player;
  if(!enemy?.cat||ignoresEnemyEffect(enemy.cat)){
    log(`[EFFET] ${source.name} : aucun catcheur adverse vulnérable sur le ring.`);
    showEffectFeedback(source,source.name,"Aucune cible","block");
    return;
  }
  const applyStat=stat=>{
    if(!STATS.includes(stat)||!enemy?.cat||ignoresEnemyEffect(enemy.cat))return;
    enemy.cat.mods[stat]-=1;
    log(`[EFFET] ${source.name} : ${enemy.cat.card.name} perd 1 ${stat}.`);
    showEffectFeedback(source,source.name,`${stat} adverse -1`,"malus");
    markOnlineDirty();
    render();
  };
  if(owner.side!=="player"){
    const stat=STATS.reduce((best,current)=>score(enemy.cat,current)>score(enemy.cat,best)?current:best,STATS[0]);
    applyStat(stat);
    return;
  }
  requestEffectChoice({
    title:source.name,
    text:"Choisis la statistique que le catcheur adverse perdra.",
    choices:STATS.map(stat=>({label:`-1 ${stat} adverse`,value:stat})),
    onChoose:applyStat
  });
}

function applyEntryStatBonus(owner,source,amount,chooseStat){
  const applyStat=stat=>{
    if(!STATS.includes(stat)||!owner?.cat)return;
    owner.cat.mods[stat]+=amount;
    log(`[EFFET] ${source.name} : +${amount} ${stat}.`);
    showEffectFeedback(source,source.name,`+${amount} ${stat}`,"buff");
    markOnlineDirty();
    render();
  };
  if(!chooseStat){
    const gains=addRandomStats(owner.cat,1,amount);
    const feedback=formatStatGains(gains);
    log(`[EFFET] ${source.name} : ${feedback}.`);
    showEffectFeedback(source,source.name,feedback,Object.keys(gains).length?"buff":"block");
    markOnlineDirty();
    render();
    return;
  }
  if(owner.side!=="player"){
    const best=STATS.reduce((current,stat)=>score(owner.cat,stat)>score(owner.cat,current)?stat:current,STATS[0]);
    applyStat(best);
    return;
  }
  requestEffectChoice({
    title:source.name,
    text:`Choisis la statistique qui gagnera ${amount} points.`,
    choices:STATS.map(stat=>({label:`+${amount} ${stat}`,value:stat})),
    onChoose:applyStat
  });
}

function activateSupportFromGrave(owner,source,id){
  const enemy=owner.side==="player"?G.ai:G.player;
  const index=owner.grave.findIndex(card=>card.id===id);
  if(index<0)return false;
  const card=owner.grave[index];
  const canPlay=card.type==="Manager"
    ? !owner.man&&!owner.managersBlocked
    : card.type==="Objet"&&!owner.obj&&!owner.objectsBlocked;
  if(!canPlay)return false;
  owner.grave.splice(index,1);
  log(`[EFFET] ${source.name} pose ${card.name} depuis le vestiaire.`);
  playSound("carte_jouee");
  if(card.type==="Manager"){
    owner.man=card;
    owner.cat.managers=(owner.cat.managers||0)+1;
    applyEffect(owner,enemy,card);
    triggerLudovicSupportDiscard(owner,enemy,card);
    markOnlineDirty();
    render();
    return true;
  }
  owner.obj=card;
  owner.objTurnsRemaining=1+Number(owner.objectDurationBonus||0);
  owner.objLastActivationRound=G.round;
  owner.objExtraDrawQueued=false;
  triggerLudovicSupportDiscard(owner,enemy,card);
  if(owner.objTurnsRemaining>1)log(`${card.name} restera actif ${owner.objTurnsRemaining} tours.`);
  const choices=objectEffectChoices(card);
  if(choices&&owner.side==="player"){
    requestEffectChoice({
      title:card.name,
      text:"Choisis l'effet à appliquer.",
      choices,
      onChoose:choice=>{
        applyTrackedObjectEffect(owner,enemy,card,choice);
        markOnlineDirty();
        render();
      }
    });
    markOnlineDirty();
    return true;
  }
  applyTrackedObjectEffect(owner,enemy,card,aiObjectEffectChoice(card,choices));
  markOnlineDirty();
  render();
  return true;
}

function recoverOrPlayObjectFromGrave(owner,source){
  chooseCardFromGrave(owner,source,{
    allowedTypes:["Objet"],
    prompt:"Choisis l'objet à récupérer ou à jouer depuis ton vestiaire.",
    onChoose:cardId=>{
      if(!cardId){
        markOnlineDirty();
        render();
        return;
      }
      const canPlay=!owner.obj&&!owner.objectsBlocked;
      const resolve=action=>{
        if(action==="play"&&activateSupportFromGrave(owner,source,cardId))return;
        moveGraveCardToHand(owner,source,cardId,"special");
        markOnlineDirty();
        render();
      };
      if(owner.side!=="player"){
        resolve(canPlay?"play":"hand");
        return;
      }
      const choices=[{label:"Récupérer dans la main",value:"hand"}];
      if(canPlay)choices.push({label:"Jouer sur le terrain",value:"play"});
      requestEffectChoice({
        title:source.name,
        text:"Que veux-tu faire de cette carte Objet ?",
        choices,
        onChoose:resolve
      });
    }
  });
}

function playSupportFromGrave(owner,source){
  const candidates=owner.grave.filter(card=>
    (card.type==="Manager"&&!owner.man&&!owner.managersBlocked)
    ||(card.type==="Objet"&&!owner.obj&&!owner.objectsBlocked)
  );
  if(!candidates.length){
    log(`[EFFET] ${source.name} : aucun Bonus ou Objet jouable dans le vestiaire.`);
    showEffectFeedback(source,source.name,"Aucune carte jouable","block");
    return;
  }
  const activate=id=>{
    if(activateSupportFromGrave(owner,source,id)){
      markOnlineDirty();
      return;
    }
    log(`[EFFET] ${source.name} : cette carte ne peut plus être jouée.`);
    showEffectFeedback(source,source.name,"Carte indisponible","block");
  };
  if(owner.side!=="player"){
    const selected=candidates[Math.floor(Math.random()*candidates.length)].id;
    setTimeout(()=>activate(selected),0);
    return;
  }
  requestEffectChoice({
    title:source.name,
    text:"Choisis la carte à poser depuis ton vestiaire.",
    choices:candidates.map(card=>({label:`${card.name} (${card.type==="Manager"?"Bonus":"Objet"})`,value:card.id})),
    onChoose:id=>setTimeout(()=>activate(id),0)
  });
}

function showOpponentHandReveal(source,enemy){
  const overlay=document.getElementById("handRevealOverlay");
  const title=document.getElementById("handRevealTitle");
  const subtitle=document.getElementById("handRevealSubtitle");
  const grid=document.getElementById("handRevealGrid");
  if(!overlay||!title||!subtitle||!grid)return;
  title.textContent="Main adverse révélée";
  subtitle.textContent=`${source.name} vous montre ${enemy.hand.length} carte${enemy.hand.length>1?"s":""} de ${enemy.label}.`;
  grid.innerHTML=enemy.hand.length
    ? enemy.hand.map(card=>cardHTML(card)).join("")
    : '<p class="hand-reveal-empty">La main adverse est vide.</p>';
  overlay.classList.add("active");
}

function showRevealedObject(source,card,revealerLabel="L'adversaire"){
  const overlay=document.getElementById("handRevealOverlay");
  const title=document.getElementById("handRevealTitle");
  const subtitle=document.getElementById("handRevealSubtitle");
  const grid=document.getElementById("handRevealGrid");
  if(!overlay||!title||!subtitle||!grid||!card)return;
  title.textContent="Objet révélé";
  subtitle.textContent=`${revealerLabel} révèle ${card.name} pour activer ${source.name}.`;
  grid.innerHTML=cardHTML(card);
  overlay.classList.add("active");
}

function revealObjectForAceAngel(owner,source){
  const objects=owner.hand.filter(card=>card.type==="Objet");
  if(!objects.length){
    log(`[EFFET] ${source.name} : aucun objet à révéler en main.`);
    showEffectFeedback(source,source.name,"Aucun objet à révéler","block");
    return;
  }
  const reveal=cardId=>{
    const object=owner.hand.find(card=>card.id===cardId&&card.type==="Objet");
    if(!object)return;
    owner.cat.mods.Charisme+=2;
    owner.cat.mods.Vitesse+=1;
    log(`[EFFET] ${source.name} révèle ${object.name} : +2 Charisme et +1 Vitesse.`);
    showEffectFeedback(source,source.name,"+2 Charisme / +1 Vitesse","buff");
    if(isOnlineMatch()){
      const revealEvent={
        id:`${G.round}:${source.id}:${object.id}:${Date.now()}`,
        sourceSlot:localSideToOnlineSlot(owner.side),
        sourceName:source.name,
        revealerLabel:owner.label,
        card:stripOwnerForNetwork(object)
      };
      G.revealEvent=revealEvent;
      onlineLastRevealEventId=revealEvent.id;
    }else if(owner.side!=="player"){
      showRevealedObject(source,object,owner.label);
    }
    markOnlineDirty();
    render();
  };
  if(owner.side==="player"){
    requestEffectChoice({
      title:source.name,
      text:"Choisis l'objet à révéler à ton adversaire.",
      choices:objects.map(card=>({label:card.name,value:card.id})),
      onlineKind:"ace-reveal",
      onChoose:reveal
    });
    return;
  }
  reveal(objects[Math.floor(Math.random()*objects.length)].id);
}

function closeHandReveal(){
  document.getElementById("handRevealOverlay")?.classList.remove("active");
}

function hasWrestlerDieEffect(owner){
  return ["entryDieEnemyRandomStatLoss","roundDieChooseStat","noelBlackSamDie"].includes(wrestlerAbility(owner?.cat));
}

function wrestlerDieBonus(owner){
  const object=owner?.obj;
  if(!object||(owner.objectsBlocked&&!protectedEventCard(owner,object))||isCardEffectImmune(owner.cat))return 0;
  const inverted=object.ability==="invertedSupport"&&object.originalAbility==="objectDieBonusOrDraw";
  if(object.ability!=="objectDieBonusOrDraw"&&!inverted)return 0;
  return supportEffectMultiplier(owner,object)*(inverted?-1:1);
}

function rollWrestlerEffectDie(owner,kind,details={}){
  const base=Math.floor(Math.random()*6)+1,bonus=wrestlerDieBonus(owner);
  const die={...details,kind,round:G.round,base,result:base+bonus,bonus,appliedObjects:bonus?[owner.obj.id||cardKey(owner.obj)]:[]};
  owner.cat.effectDie=die;
  markOnlineDirty();
  return die;
}

function applyMaskToEntryDie(owner,opponent,object){
  const die=owner.cat?.effectDie;
  if(die?.kind!=="entry-stat-loss"||die.round!==G.round)return;
  const objectId=object.id||cardKey(object);
  if((die.appliedObjects||[]).includes(objectId))return;
  if(opponent?.cat?.card.id!==die.targetId||ignoresEnemyEffect(opponent.cat))return;
  const bonus=wrestlerDieBonus(owner);
  if(!bonus)return;
  opponent.cat.mods[die.stat]-=bonus;
  die.result+=bonus;die.bonus+=bonus;
  (die.appliedObjects??=[]).push(objectId);
  log(`[EFFET] ${object.name} : dé de ${owner.cat.card.name} porté à ${die.result} (${die.base}${die.bonus>=0?"+":""}${die.bonus}) ; ${opponent.cat.card.name} perd ${bonus} ${die.stat} supplémentaire.`);
  showEffectFeedback(opponent.cat.card,object.name,`Dé : ${die.result} · -${bonus} ${die.stat}`,"malus",2400);
  return die;
}

function applyWrestlerEntryEffect(owner,c){
  if(owner.wrestlerEffectsBlocked&&!protectedEventCard(owner,c)&&c.ability&&c.ability!=="entryInvertOpponentSupports"){
    log(`[EFFET] ${c.name} est annulé par le bonus adverse.`);
    showEffectFeedback(c,c.name,"Effet annulé","block");
    return;
  }
  if(c.ability==="entryCopyOpponentAbility"){
    const opponent=owner.side==="player"?G.ai:G.player;
    const copied=wrestlerAbility(opponent.cat);
    owner.cat.copiedAbility=copied&&copied!=="entryCopyOpponentAbility"?copied:null;
    log(`[EFFET] ${c.name} : ${owner.cat.copiedAbility?`copie l'effet de ${opponent.cat.card.name}`:"aucun effet adverse à copier"}.`);
    if(owner.cat.copiedAbility)applyWrestlerEntryEffect(owner,{...c,ability:owner.cat.copiedAbility});
    return;
  }
  if(c.ability==="entryInvertOpponentSupports"){
    invertOpponentSupports(owner);
    return;
  }
  if(c.ability==="entryCopyOpponentStatChanges"){
    const opponent=owner.side==="player"?G.ai:G.player;
    if(!opponent?.cat){
      log(`[EFFET] ${c.name} : aucun changement adverse à copier.`);
      return;
    }
    const copied=normalizeMods(opponent.cat.mods);
    STATS.forEach(stat=>owner.cat.mods[stat]+=copied[stat]);
    const details=STATS.filter(stat=>copied[stat]).map(stat=>`${copied[stat]>0?"+":""}${copied[stat]} ${stat}`).join(" / ");
    log(`[EFFET] ${c.name} copie les changements de ${opponent.cat.card.name}${details?` : ${details}`:" : aucun changement"}.`);
    showEffectFeedback(c,c.name,details||"Aucun changement","special");
    return;
  }
  if(c.ability==="entryDieEnemyRandomStatLoss"){
    const opponent=owner.side==="player"?G.ai:G.player;
    if(!opponent?.cat||ignoresEnemyEffect(opponent.cat)){
      log(`[EFFET] ${c.name} : aucun catcheur adverse vulnérable sur le ring.`);
      return;
    }
    const die=rollWrestlerEffectDie(owner,"entry-stat-loss",{targetId:opponent.cat.card.id});
    const roll=die.result;
    const stat=STATS[Math.floor(Math.random()*STATS.length)];
    die.stat=stat;
    opponent.cat.mods[stat]-=roll;
    log(`[EFFET] ${c.name} obtient ${roll} au dé : ${opponent.cat.card.name} perd ${roll} ${stat}.`);
    showEffectFeedback(opponent.cat.card,c.name,`-${roll} ${stat} (dé : ${roll})`,"malus",2400);
    return;
  }
  if(c.ability==="entryMelusineGraveSpeedTechnique1Each"){
    const linked=owner.grave.filter(card=>card.type==="Catcheur"&&["Melusine","Melusine Aconit"].includes(card.name)).length;
    if(linked){
      owner.cat.mods.Vitesse+=linked;
      owner.cat.mods.Technique+=linked;
      log(`[EFFET] ${c.name} : +${linked} Vitesse et +${linked} Technique grâce au vestiaire.`);
      showEffectFeedback(owner.cat.card,c.name,`+${linked} Vitesse / +${linked} Technique`,"buff");
    }else{
      log(`[EFFET] ${c.name} : aucune Melusine au vestiaire.`);
    }
    return;
  }
  if(c.ability==="objectExtra1"){
    owner.objectDurationBonus=Math.max(owner.objectDurationBonus||0,1);
    log(`[EFFET] ${c.name} : les objets qui lui sont équipés durent 2 tours.`);
    showEffectFeedback(c,c.name,"Objets : 2 tours","special");
  }
  if(c.ability==="entryEnemyStatChoiceMinus1")applyEnemyStatChoiceMinus1(owner,c);
  if(c.ability==="entryRandomStat3")applyEntryStatBonus(owner,c,3,false);
  if(c.ability==="entryRandomStats5IfMoreWrestlersGrave"){
    const opponent=owner.side==="player"?G.ai:G.player;
    const ownWrestlers=owner.grave.filter(card=>card.type==="Catcheur").length;
    const opposingWrestlers=opponent.grave.filter(card=>card.type==="Catcheur").length;
    if(ownWrestlers>opposingWrestlers){
      const gains=addRandomStats(owner.cat,1,5);
      const feedback=formatStatGains(gains);
      log(`[EFFET] ${c.name} : ${feedback} (${ownWrestlers} catcheur${ownWrestlers>1?"s":""} au vestiaire contre ${opposingWrestlers}).`);
      showEffectFeedback(c,c.name,feedback,"buff");
    }else{
      log(`[EFFET] ${c.name} : condition non remplie (${ownWrestlers} catcheur${ownWrestlers>1?"s":""} au vestiaire contre ${opposingWrestlers}).`);
      showEffectFeedback(c,c.name,"Condition non remplie","block");
    }
  }
  if(c.ability==="entryStatChoice3")applyEntryStatBonus(owner,c,3,true);
  if(c.ability==="entryPlaySupportFromGrave")playSupportFromGrave(owner,c);
  if(c.ability==="recoverOrPlayObjectGrave")recoverOrPlayObjectFromGrave(owner,c);
  if(c.ability==="drawToSixBonusStats"){
    const before=owner.hand.length;
    while(owner.hand.length<6){
      const count=owner.hand.length;
      draw(owner,1);
      if(owner.hand.length===count)break;
    }
    const drawn=owner.hand.slice(before);
    const bonuses=drawn.filter(card=>card.type==="Manager");
    const gains=addRandomStats(owner.cat,1,bonuses.length);
    log(`[EFFET] ${c.name} pioche ${drawn.length} carte${drawn.length>1?"s":""} jusqu'à 6 en main${bonuses.length?` : +${bonuses.length} point${bonuses.length>1?"s":""} aléatoire${bonuses.length>1?"s":""}`:""}.`);
    showEffectFeedback(c,c.name,`Pioche +${drawn.length}${bonuses.length?` / ${formatStatGains(gains)}`:""}`,"special");
  }
  if(c.ability==="recoverJaydonOrFenrir")recoverNamedWrestler(owner,c,["Jaydon Ross","Fenrir Strom"]);
  if(c.ability==="revealObjectHandCharSpeed"){
    revealObjectForAceAngel(owner,c);
  }
  if(c.ability==="firstRoundOpponentMill1"){
    const enemy=owner.side==="player"?G.ai:G.player;
    const milled=enemy.deck.pop();
    if(milled){
      enemy.grave.push(milled);
      log(`[EFFET] ${c.name} envoie ${milled.name}, au-dessus du deck de ${enemy.label}, au vestiaire.`);
      showEffectFeedback(c,c.name,"Carte adverse au vestiaire","malus");
    }else log(`[EFFET] ${c.name} : deck adverse vide.`);
  }
  if(c.ability==="entryEnemyTechniqueMinus2"){
    const enemy=owner.side==="player"?G.ai:G.player;
    if(enemy?.cat&&!ignoresEnemyEffect(enemy.cat)){
      enemy.cat.mods.Technique-=2;
      log(`[EFFET] ${c.name} : ${enemy.cat.card.name} perd 2 Technique.`);
      showEffectFeedback(c,c.name,"Technique adverse -2","malus");
    }else log(`[EFFET] ${c.name} : aucun catcheur adverse vulnérable sur le ring.`);
  }
  if(c.ability==="entryEnemyForceMinus2"){
    const enemy=owner.side==="player"?G.ai:G.player;
    if(enemy?.cat&&!ignoresEnemyEffect(enemy.cat)){
      enemy.cat.mods.Force-=2;
      log(`[EFFET] ${c.name} : ${enemy.cat.card.name} perd 2 Force.`);
      showEffectFeedback(c,c.name,"Force adverse -2","malus");
    }else log(`[EFFET] ${c.name} : aucun catcheur adverse vulnérable sur le ring.`);
  }
  if(c.ability==="entryResetEnemyStatMods"){
    const enemy=owner.side==="player"?G.ai:G.player;
    if(enemy?.cat&&!ignoresEnemyEffect(enemy.cat)){
      enemy.cat.mods={...normalizeMods(enemy.cat.permanentMods)};
      enemy.cat.firstRoundRandomMods=zeroMods();
      log(`[EFFET] ${c.name} annule les modifications de statistiques de ${enemy.cat.card.name}.`);
      showEffectFeedback(c,c.name,"Stats adverses réinitialisées","malus");
    }else log(`[EFFET] ${c.name} : aucun catcheur adverse vulnérable sur le ring.`);
  }
  if(c.ability==="entryRecoverFactionDeck"){
    recoverNamedCardFromDeck(owner,c,["The World","Drix","Kyle Hoxton","Saitovic"]);
  }
  if(c.ability==="entryDiscardUpTo3RandomStat2")discardUpToThreeForRandomStats(owner,c);
  if(c.ability==="drawOnEntry1"||c.ability==="drawOnEntry2"||c.ability==="drawOnEntry3"){
    const amount=c.ability==="drawOnEntry3"?3:c.ability==="drawOnEntry2"?2:1;
    const before=owner.hand.length;
    draw(owner,amount);
    const drawn=owner.hand.length-before;
    if(drawn){
      log(`${owner.label} pioche ${drawn} carte${drawn>1?"s":""} grâce à ${c.name}.`);
      showEffectFeedback(c,c.name,`Pioche +${drawn}`,"special");
    }
  }
  if(c.ability==="firstRoundRandomStats5"&&isFirstRoundForWrestler(owner.cat)){
    owner.cat.firstRoundRandomMods=zeroMods();
    const gains=allocateRandomStatPoints(owner.cat,1,5,stat=>owner.cat.firstRoundRandomMods[stat]+=1);
    const feedback=formatStatGains(gains);
    log(`[EFFET] ${c.name} : ${feedback}.`);
    showEffectFeedback(c,c.name,feedback,"buff");
  }
  if(c.ability==="entryIfTrevorInGraveFTV1"){
    const hasTrevor=owner.grave.some(card=>card.name==="Trevor Mayden");
    if(hasTrevor){
      owner.cat.mods.Force+=1;
      owner.cat.mods.Technique+=1;
      owner.cat.mods.Vitesse+=1;
      log(`[EFFET] ${c.name} retrouve Trevor Mayden au vestiaire : +1 Force / +1 Technique / +1 Vitesse.`);
      showEffectFeedback(c,c.name,"+1 Force / Technique / Vitesse","buff");
    }else{
      log(`[EFFET] ${c.name} : Trevor Mayden absent du vestiaire.`);
    }
  }
  if(c.ability==="entryIfZerkInHandDiscard1"){
    const hasZerk=owner.hand.some(card=>card.key==="standard_catcheurs_the_butcher_zerk"||card.key==="rare_catcheurs_the_butcher_zerk");
    const enemy=owner.side==="player"?G.ai:G.player;
    if(hasZerk&&enemy.hand.length){
      const index=Math.floor(Math.random()*enemy.hand.length);
      const [discarded]=enemy.hand.splice(index,1);
      enemy.grave.push(discarded);
      log(`[EFFET] ${c.name} révèle The Butcher Zerk : ${enemy.label} défausse ${discarded.name}.`);
      showEffectFeedback(c,c.name,"Défausse adverse","malus");
    }else if(!hasZerk){
      log(`[EFFET] ${c.name} : The Butcher Zerk n'est pas en main.`);
    }
  }
  if(c.ability==="recoverObjectGrave"){
    recoverCardFromGrave(owner,c,{
      allowedTypes:["Objet"],
      prompt:"Choisis l'objet à récupérer dans ton vestiaire."
    });
  }
  if(c.ability==="recoverBonusDeck"){
    const index=owner.deck.map(card=>card.type).lastIndexOf("Manager");
    if(index>=0){
      const [recovered]=owner.deck.splice(index,1);
      owner.hand.push(recovered);
      log(`[EFFET] ${c.name} récupère ${recovered.name} depuis le deck.`);
      showEffectFeedback(c,c.name,`Récupère ${recovered.name}`,"special");
    }else{
      log(`[EFFET] ${c.name} : aucun bonus à récupérer dans le deck.`);
    }
  }
  if(c.ability==="tutorManagerFromDeck")tutorDeckCards(owner,c,["Manager"]);
  if(c.ability==="tutorManagerObjectFromDeck")tutorDeckCards(owner,c,["Manager","Objet"]);
  if(c.ability==="smsRecoverTags2"&&!owner.oncePerMatch?.smsRecoverTags2){
    owner.oncePerMatch=owner.oncePerMatch||{};
    owner.oncePerMatch.smsRecoverTags2=true;
    const before=Number.isFinite(owner.tagsRemaining)?owner.tagsRemaining:TAGS_PER_MATCH;
    owner.tagsRemaining=Math.min(TAGS_PER_MATCH,before+2);
    const gained=owner.tagsRemaining-before;
    const feedback=gained ? `TAG +${gained}` : "TAG déjà au max";
    log(`[EFFET] ${c.name} : ${feedback}.`);
    showEffectFeedback(c,c.name,feedback,gained?"special":"block");
  }
  if((c.ability==="starterSpeed2"||c.ability==="starterSpeedTechnique2"||c.ability==="starterTechniqueCharisma1")&&G.turnsTaken===0&&G.currentTurn===owner.side){
    if(c.ability==="starterTechniqueCharisma1"){
      owner.cat.mods.Technique+=1;
      owner.cat.mods.Charisme+=1;
      const feedback="+1 Technique, +1 Charisme";
      log(`${c.name} profite de l'ouverture : ${feedback}.`);
      showEffectFeedback(c,c.name,feedback,"buff");
      return;
    }
    owner.cat.mods.Vitesse+=2;
    let feedback="+2 Vitesse";
    if(c.ability==="starterSpeedTechnique2"){
      owner.cat.mods.Technique+=2;
      feedback+=", +2 Technique";
    }
    log(`${c.name} profite de l'ouverture : ${feedback}.`);
    showEffectFeedback(c,c.name,feedback,"buff");
  }
  if(c.ability==="pinShield"||c.ability==="pinShield20"||c.ability==="pinDual20Shield10"){
    const shield=c.ability==="pinShield20"?20:10;
    owner.pinShield=(owner.pinShield||0)+shield;
    log(`${owner.label} protège son prochain tombé adverse (-${shield}).`);
    showEffectFeedback(c,c.name,`Tombé adverse -${shield}`,"block");
  }
  if(c.ability==="pinDual20Shield10"){
    owner.cat.pin+=20;
    showEffectFeedback(c,c.name,"Tombé +20","pin");
  }
  if(c.ability==="entryPinBonus20"){
    owner.cat.pin+=20;
    log(`[EFFET] ${c.name} arrive avec un prochain tombé +20.`);
    showEffectFeedback(c,c.name,"Tombé +20","pin");
  }
  if(c.ability==="recoverGrave"||c.ability==="recoverGraveDiscard1"){
    recoverCardFromGrave(owner,c,{
      prompt:"Choisis la carte à récupérer dans ton vestiaire.",
      kind:"block",
      onComplete:()=>{
        if(c.ability==="recoverGraveDiscard1")discardRandomOpponentCard(owner,c);
      }
    });
  }
  if(c.ability==="opponentDiscardChoice1"){
    const enemy=owner.side==="player"?G.ai:G.player;
    const discarded=enemy.hand.pop();
    if(discarded){
      enemy.grave.push(discarded);
      log(`[EFFET] ${c.name} force ${enemy.label} à défausser ${discarded.name}.`);
      showEffectFeedback(c,c.name,"Défausse adverse","malus");
    }else{
      log(`[EFFET] ${c.name} : adversaire sans carte à défausser.`);
    }
  }
  if(c.ability==="revealOpponentHand"){
    const enemy=owner.side==="player"?G.ai:G.player;
    const names=enemy.hand.length ? enemy.hand.map(card=>card.name).join(", ") : "main vide";
    log(`[EFFET] ${c.name} révèle la main de ${enemy.label} : ${names}.`);
    showEffectFeedback(c,c.name,"Main adverse révélée","special");
    if(owner.side==="player")showOpponentHandReveal(c,enemy);
  }
}

function applyRoundManagerEffects(){
  [G.player,G.ai].forEach(owner=>{
    const opp=owner.side==="player"?G.ai:G.player;
    // Les annulations de Yann restent actives tant que son bonus occupe le terrain.
    switch(owner.man?.ability){
      case "cancelObjects":
        opp.objectsBlocked=true;
        break;
      case "cancelAllObjects":
        owner.objectsBlocked=true;
        opp.objectsBlocked=true;
        break;
      case "cancelObjectsManagers":
        opp.objectsBlocked=true;
        opp.managersBlocked=true;
        break;
    }
    const catAbility=wrestlerAbility(owner.cat);
    applyYacineTransfer(owner);
    applyInvertedSupportRound(owner,opp);
    if(["turnCatRandom2","turnCatRandom3","turnCharismaMinus1Random2","turnCharismaMinus1Random3"].includes(catAbility)){
      const value=(catAbility==="turnCatRandom3"||catAbility==="turnCharismaMinus1Random3")?3:2;
      const charismaPenalty=catAbility.startsWith("turnCharismaMinus1");
      if(charismaPenalty)owner.cat.mods.Charisme-=1;
      const gains=charismaPenalty
        ? addRandomStats(owner.cat,1,value)
        : replaceRoundRandomBonus(owner.cat,value);
      const gainText=formatStatGains(gains);
      const feedback=charismaPenalty?`-1 Charisme / ${gainText}`:gainText;
      log(`[EFFET] ${owner.cat.card.name} ${charismaPenalty?"cumule":"relance"} son bonus : ${feedback}.`);
      showEffectFeedback(owner.cat.card,owner.cat.card.name,feedback,charismaPenalty?"special":"buff");
    }
    if((catAbility==="turnEnemyForceMinus1"||catAbility==="turnEnemyForceMinus2")&&opp.cat&&!ignoresEnemyEffect(opp.cat)){
      const value=catAbility==="turnEnemyForceMinus2"?2:1;
      opp.cat.mods.Force-=value;
      log(`${owner.cat.card.name} affaiblit ${opp.cat.card.name} : -${value} Force.`);
      showEffectFeedback(opp.cat.card,owner.cat.card.name,`-${value} Force`,"malus");
    }
    if(catAbility==="turnEnemySpeedMinus1"&&opp.cat&&!ignoresEnemyEffect(opp.cat)){
      opp.cat.mods.Vitesse-=1;
      log(`${owner.cat.card.name} affaiblit ${opp.cat.card.name} : -1 Vitesse.`);
      showEffectFeedback(opp.cat.card,owner.cat.card.name,"-1 Vitesse","malus");
    }
    if(catAbility==="turnCatRandomPermanent1Max5"||catAbility==="turnCatRandomPermanent2Max3"){
      const value=catAbility==="turnCatRandomPermanent2Max3"?2:1;
      const max=catAbility==="turnCatRandomPermanent2Max3"?3:5;
      const count=owner.cat.permanentGrowthCount||0;
      if(count<max){
        const gains=addRandomStats(owner.cat,1,value);
        owner.cat.permanentGrowthCount=count+1;
        const feedback=`${formatStatGains(gains)} (${count+1}/${max})`;
        log(`[EFFET] ${owner.cat.card.name} progresse : ${feedback}.`);
        showEffectFeedback(owner.cat.card,owner.cat.card.name,feedback,Object.keys(gains).length?"buff":"block");
      }
    }
    if((catAbility==="turnEnemyRandomPermanent1Max5"||catAbility==="turnEnemyRandomPermanent2Max3")&&opp.cat&&!ignoresEnemyEffect(opp.cat)){
      const value=catAbility==="turnEnemyRandomPermanent2Max3"?2:1;
      const max=catAbility==="turnEnemyRandomPermanent2Max3"?3:5;
      const count=owner.cat.enemyRandomPenaltyCount||0;
      if(count<max){
        const stat=STATS[Math.floor(Math.random()*STATS.length)];
        opp.cat.mods[stat]-=value;
        owner.cat.enemyRandomPenaltyCount=count+1;
        log(`[EFFET] ${owner.cat.card.name} affaiblit ${opp.cat.card.name} : -${value} ${stat} (${count+1}/${max}).`);
        showEffectFeedback(opp.cat.card,owner.cat.card.name,`-${value} ${stat} (${count+1}/${max})`,"malus");
      }
    }
    if(catAbility==="revealDanEachRoundTechSpeed2"){
      const hasDan=owner.hand.some(card=>card.key==="rare_catcheurs_dan_nocas");
      if(hasDan&&owner.cat.danRevealRound!==G.round){
        owner.cat.danRevealRound=G.round;
        owner.cat.mods.Technique+=2;
        owner.cat.mods.Vitesse+=2;
        log(`[EFFET] ${owner.cat.card.name} révèle Dan Nocas : +2 Technique et +2 Vitesse.`);
        showEffectFeedback(owner.cat.card,owner.cat.card.name,"+2 Technique / +2 Vitesse","buff");
      }
    }
    if(catAbility==="revealCharlieEachRoundForcePin"){
      const hasCharlie=owner.hand.some(card=>card.name==="Charlie Bergson");
      if(hasCharlie&&owner.cat.trevorRevealRound!==G.round){
        owner.cat.trevorRevealRound=G.round;
        owner.cat.mods.Force+=1;
        owner.cat.pin+=20;
        log(`[EFFET] ${owner.cat.card.name} révèle Charlie Bergson : +1 Force et +20 Tombé.`);
        showEffectFeedback(owner.cat.card,owner.cat.card.name,"+1 Force / Tombé +20","buff");
      }
    }
    const managerBefore=owner.man?supportNumericState(owner,opp):null;
    if(owner.man?.ability==="bonusPureTraditionDrawTeam"){
      const amount=["Romain Lestrange","Zaeken"].includes(owner.cat?.card?.name)?2:1;
      const before=owner.hand.length;
      draw(owner,amount);
      const drawn=owner.hand.length-before;
      if(drawn){
        log(`[EFFET] ${owner.man.name} : ${owner.label} pioche ${drawn} carte${drawn>1?"s":""}.`);
        showEffectFeedback(owner.cat?.card||owner.man,owner.man.name,`Pioche +${drawn}`,"special");
      }
    }
    const drawChance={turnDrawChance20:0.2,turnDrawChance40:0.4}[owner.man?.ability]||0;
    if(drawChance&&Math.random()<drawChance){
      const before=owner.hand.length;
      draw(owner,1);
      const drawn=owner.hand.length-before;
      if(drawn){
        log(`[EFFET] ${owner.man.name} : ${owner.label} pioche 1 carte.`);
        showEffectFeedback(owner.cat?.card||owner.man,owner.man.name,"Pioche +1","special");
      }
    }
    if(owner.man?.ability==="turnEnemyPinMinus10"){
      opp.pinShield=(opp.pinShield||0)+10;
      log(`[EFFET] ${owner.man.name} protège le prochain tombé adverse : -10.`);
      showEffectFeedback(owner.cat?.card||owner.man,owner.man.name,"Tombé adverse -10","block");
    }
    if(owner.man?.ability==="turnOpponentDiscardWorldCharisma"){
      const discardIndex=opp.hand.length ? Math.floor(Math.random()*opp.hand.length) : -1;
      if(discardIndex>=0){
        const [discarded]=opp.hand.splice(discardIndex,1);
        opp.grave.push(discarded);
        log(`[EFFET] ${owner.man.name} force ${opp.label} à défausser ${discarded.name}.`);
        showEffectFeedback(owner.cat?.card||owner.man,owner.man.name,"Défausse adverse","malus");
      }
      if(["Kyle Hoxton","Drix","Saitovic"].includes(owner.cat?.card?.name)&&opp.cat&&!ignoresEnemyEffect(opp.cat)){
        opp.cat.mods.Charisme-=1;
        log(`[EFFET] ${owner.man.name} affaiblit ${opp.cat.card.name} : -1 Charisme.`);
        showEffectFeedback(opp.cat.card,owner.man.name,"-1 Charisme","malus");
      }
    }
    if(catAbility==="turnOpponentDiscard1"&&opp.hand.length){
      const discardIndex=Math.floor(Math.random()*opp.hand.length);
      const [discarded]=opp.hand.splice(discardIndex,1);
      opp.grave.push(discarded);
      log(`[EFFET] ${owner.cat.card.name} force ${opp.label} à défausser ${discarded.name}.`);
      showEffectFeedback(owner.cat.card,owner.cat.card.name,"Défausse adverse","malus");
    }

    const permanentChanceByAbility={turnRandomPermanent10:0.1,turnRandomPermanent20:0.2,turnRandomPermanent30:0.3};
    if(owner.man&&managerBefore)recordSupportDelta(owner.man,managerBefore,owner,opp);
    const supportCard=permanentChanceByAbility[owner.man?.ability]?owner.man:owner.cat?.card;
    const chance=permanentChanceByAbility[supportCard===owner.man?supportCard?.ability:catAbility]||0;
    if(!chance||!owner.cat)return;
    const permanentBefore=supportNumericState(owner,opp);
    if(Math.random()<chance){
      const gains=addRandomStats(owner.cat,1,1);
      owner.cat.permanentMods=normalizeMods(owner.cat.permanentMods);
      mergeStatGains(owner.cat.permanentMods,gains);
      owner.cat.card.permanentMods={...owner.cat.permanentMods};
      const feedback=formatStatGains(gains);
      log(`[EFFET] ${supportCard.name} inspire ${owner.cat.card.name} : ${feedback}.`);
      showEffectFeedback(owner.cat.card,supportCard.name,feedback,Object.keys(gains).length?"buff":"block");
    }
    if(supportCard===owner.man)recordSupportDelta(supportCard,permanentBefore,owner,opp);
  });
  if(!isOnlineMatch())autoUseRingsider(G.ai);
}

function addTrackedStat(effect,s,stat,value){
  if(!s||!stat||!value)return;
  s.mods[stat]+=value;
  effect.mods=effect.mods||{};
  effect.mods[stat]=(effect.mods[stat]||0)+value;
}

function addTrackedAllStats(effect,s,value){
  STATS.forEach(stat=>addTrackedStat(effect,s,stat,value));
}

function addTrackedRandomStats(effect,s,count,value=1){
  return allocateRandomStatPoints(s,count,value,stat=>addTrackedStat(effect,s,stat,1));
}

function discardRandomCards(player,count){
  const discarded=[];
  while(player?.hand?.length&&discarded.length<count){
    const index=Math.floor(Math.random()*player.hand.length);
    const [card]=player.hand.splice(index,1);
    player.grave.push(card);
    discarded.push(card);
  }
  return discarded;
}

function applyTrackedObjectEffect(owner,opp,c,choice=null){
  if(c.ability==="invertedSupport")return applyInvertedObject(owner,opp,c);
  const s=owner.cat;
  if(!s)return;
  if(isCardEffectImmune(s)){
    log(`[EFFET] ${c.name} n'a aucun effet sur ${s.card.name}.`);
    showEffectFeedback(s.card,c.name,"Effet annulé","block");
    return;
  }
  const effect={targetSide:owner.side,mods:{},pin:0,pinShield:0,save:false};
  const mult=supportEffectMultiplier(owner,c);
  let feedback="";
  let kind="buff";

  switch(c.ability){
    case"objectDieBonusOrDraw":
      if(hasWrestlerDieEffect(owner)){
        const entryDie=applyMaskToEntryDie(owner,opp,c);
        feedback=entryDie?`Dé : ${entryDie.base} → ${entryDie.result} · adversaire -${entryDie.result} ${entryDie.stat}`:`Dé du catcheur +${mult}`;
      }else{
        const before=owner.hand.length;
        draw(owner,mult);
        feedback=`Pioche immédiate : ${owner.hand.length-before}`;
      }
      kind="special";
      break;
    case"mForce1":addTrackedStat(effect,s,"Force",mult);feedback=`+${mult} Force`;break;
    case"mForce":addTrackedStat(effect,s,"Force",2*mult);feedback=`+${2*mult} Force`;break;
    case"mForce3":addTrackedStat(effect,s,"Force",3*mult);feedback=`+${3*mult} Force`;break;
    case"mVitesse":addTrackedStat(effect,s,"Vitesse",2*mult);feedback=`+${2*mult} Vitesse`;break;
    case"mVitesse1":addTrackedStat(effect,s,"Vitesse",mult);feedback=`+${mult} Vitesse`;break;
    case"mTechnique":addTrackedStat(effect,s,"Technique",2*mult);feedback=`+${2*mult} Technique`;break;
    case"mCharisme1":addTrackedStat(effect,s,"Charisme",mult);feedback=`+${mult} Charisme`;break;
    case"mCharisme":addTrackedStat(effect,s,"Charisme",2*mult);feedback=`+${2*mult} Charisme`;break;
    case"mCharisme3":addTrackedStat(effect,s,"Charisme",3*mult);feedback=`+${3*mult} Charisme`;break;
    case"mTechnique1":addTrackedStat(effect,s,"Technique",mult);feedback=`+${mult} Technique`;break;
    case"mCharisma2SpeedMinus1":
      addTrackedStat(effect,s,"Charisme",2*mult);
      addTrackedStat(effect,s,"Vitesse",-mult);
      feedback=`+${2*mult} Charisme / -${mult} Vitesse`;
      break;
    case"mAll1":addTrackedAllStats(effect,s,mult);feedback=`+${mult} partout`;break;
    case"mAll2":addTrackedAllStats(effect,s,2*mult);feedback=`+${2*mult} partout`;break;
    case"mAll2IfGrave3":{
      const wrestlersInGrave=owner.grave.filter(card=>card.type==="Catcheur").length;
      if(wrestlersInGrave>=3){
        addTrackedAllStats(effect,s,2*mult);
        feedback=`+${2*mult} partout`;
      }else{
        feedback="Condition non remplie";
        kind="block";
        log(`${c.name} attend 3 catcheurs au vestiaire (${wrestlersInGrave}/3).`);
      }
      break;
    }
    case"mAll3":addTrackedAllStats(effect,s,3*mult);feedback=`+${3*mult} partout`;break;
    case"mRandom":{
      const gains=addTrackedRandomStats(effect,s,1,mult);
      feedback=formatStatGains(gains);
      break;
    }
    case"mRandom2":{
      const gains=addTrackedRandomStats(effect,s,2,mult);
      feedback=formatStatGains(gains);
      break;
    }
    case"bellRandomStats2":{
      const gains=addTrackedRandomStats(effect,s,2,mult);
      feedback=formatStatGains(gains);
      break;
    }
    case"mSave":s.save=true;effect.save=true;feedback="Sauvetage";kind="block";break;
    case"pinShield5":
      owner.pinShield=(owner.pinShield||0)+5*mult;
      effect.pinShield=5*mult;
      feedback=`Tombé adverse -${5*mult}`;
      kind="block";
      break;
    case"pinObject5":
      s.pin+=5*mult;
      effect.pin=5*mult;
      feedback=`Tombé +${5*mult}`;
      kind="pin";
      break;
    case"pinObject10":
      s.pin+=10*mult;
      effect.pin=10*mult;
      feedback=`Tombé +${10*mult}`;
      kind="pin";
      break;
    case"pinObject20":{
      if(choice==="charisme"){
        addTrackedStat(effect,s,"Charisme",2*mult);
        feedback=`+${2*mult} Charisme`;
        kind="buff";
      }else{
        s.pin+=20*mult;
        effect.pin=20*mult;
        feedback=`Tombé +${20*mult}`;
        kind="pin";
      }
      break;
    }
    case"pinObject30":
      s.pin+=30*mult;
      effect.pin=30*mult;
      feedback=`Tombé +${30*mult}`;
      kind="pin";
      break;
    case"objectChoiceForceCharisma2":{
      const stat=choice==="charisme"?"Charisme":"Force";
      addTrackedStat(effect,s,stat,2*mult);
      feedback=`+${2*mult} ${stat}`;
      break;
    }
    case"objectChoiceStat1":{
      const stat=STATS.includes(choice)?choice:"Force";
      addTrackedStat(effect,s,stat,mult);
      feedback=`+${mult} ${stat}`;
      break;
    }
    case"drawNext1":
      owner.nextDrawBonus=(owner.nextDrawBonus||0)+mult;
      feedback=`Pioche +${mult}`;
      kind="special";
      break;
    case"recoverGrave":{
      recoverCardFromGrave(owner,c,{
        prompt:"Choisis la carte à récupérer dans ton vestiaire.",
        kind:"block"
      });
      break;
    }
    case"opponentDiscard1":{
      requestChosenHandDiscard(opp,c,mult);
      break;
    }
    case"opponentDiscardRandom1":{
      const discarded=discardRandomCards(opp,mult);
      if(discarded.length){
        feedback=`Défausse ${discarded.map(card=>card.name).join(" / ")}`;
        kind="malus";
      }else{
        feedback="Aucune carte à défausser";
        kind="block";
      }
      break;
    }
    case"megaphoneRound1":{
      if(G.round!==1){
        feedback="Effet réservé au Round 1";
        kind="block";
        break;
      }
      if(owner.side!==G.roundStarter){
        const discarded=discardRandomCards(opp,3*mult);
        feedback=discarded.length?`${discarded.length} carte${discarded.length>1?"s":""} adverse${discarded.length>1?"s":""} défaussée${discarded.length>1?"s":""}`:"Aucune carte à défausser";
        kind=discarded.length?"malus":"block";
      }else{
        const before=owner.hand.length;
        draw(owner,2*mult);
        const amount=owner.hand.length-before;
        feedback=amount?`Pioche ${amount} carte${amount>1?"s":""}`:"Pioche impossible";
        kind=amount?"special":"block";
      }
      break;
    }
    case"rerollOnLoss":
      feedback="Relance prête en cas de défaite";
      kind="special";
      break;
  }

  const hasTrackedChange=Object.keys(effect.mods).length||effect.pin||effect.pinShield||effect.save;
  owner.objEffect=hasTrackedChange?effect:null;
  if(feedback){
    log(`[EFFET] ${c.name} : ${feedback}.`);
    showEffectFeedback(s.card,c.name,feedback,kind);
  }
  markOnlineDirty();
}

function revertActiveObject(owner,sendToGrave=true,preserveNextDraw=false){
  if(!owner)return;
  const effect=owner.objEffect;
  if(effect){
    const target=owner.cat;
    if(target){
      Object.entries(effect.mods||{}).forEach(([stat,value])=>{
        target.mods[stat]-=value;
      });
      if(effect.pin)target.pin-=effect.pin;
      if(effect.save)target.save=false;
    }
    if(effect.pinShield)owner.pinShield=(owner.pinShield||0)-effect.pinShield;
  }
  if(owner.obj?.ability==="drawNext1"&&!preserveNextDraw)owner.nextDrawBonus=0;
  if(owner.obj&&sendToGrave)owner.grave.push(owner.obj);
  owner.obj=null;
  owner.objEffect=null;
  owner.objTurnsRemaining=0;
  owner.objLastActivationRound=null;
  owner.objExtraDrawQueued=false;
}

function releaseSupportEffects(owner,opp){
  if(!owner)return;
  switch(owner.man?.ability){
    case"cancelObjects":
      if(opp)opp.objectsBlocked=false;
      break;
    case"cancelAllObjects":
      owner.objectsBlocked=false;
      if(opp)opp.objectsBlocked=false;
      break;
    case"cancelObjectsManagers":
      if(opp){
        opp.objectsBlocked=false;
        opp.managersBlocked=false;
      }
      break;
    case"cancelOpponentWrestlerEffects":
      if(opp)opp.wrestlerEffectsBlocked=false;
      break;
  }
  owner.objectDurationBonus=0;
}

function protectedEventCard(owner,card){
  return Boolean(card?.exclusiveEvent&&owner?.man?.ability==="noelYannProtection");
}
function ignoresEnemyEffect(s){
  return isCardEffectImmune(s)||protectedEventCard(s?.owner,s?.card);
}
function wrestlerAbility(s){
  if(!s||(s.owner?.wrestlerEffectsBlocked&&!protectedEventCard(s.owner,s.card)))return null;
  if(s.card?.ability==="entryCopyOpponentAbility")return s.copiedAbility||null;
  return s.card?.ability || null;
}

function supportEffectMultiplier(owner,c){
  const supportedType=c?.type==="Manager"||c?.type==="Objet";
  const supportedRarity=c?.rarity==="Standard"||c?.rarity==="Rare";
  return wrestlerAbility(owner?.cat)==="doubleEquippedSupportUpToRare"&&supportedType&&supportedRarity?2:1;
}

function isCardEffectImmune(s){
  return wrestlerAbility(s)==="immuneOtherCardEffects";
}

function cardFromTaggedState(catState){
  const card=cloneCard(catState.card);
  card.id=Math.random().toString(36).slice(2);
  const permanentMods=normalizeMods(catState.permanentMods);
  if(STATS.some(stat=>permanentMods[stat]))card.permanentMods=permanentMods;
  else delete card.permanentMods;
  return card;
}

function canTagPlayer(){
  if(G?.mode==="blitz")return false;
  if(!G||G.over||G.resolving||pendingChosenHandDiscard()||G.discarding||G.tagging)return false;
  if(G.currentTurn!=="player")return false;
  const p=G.player;
  if(!p?.cat)return false;
  if((p.tagsRemaining??TAGS_PER_MATCH)<=0)return false;
  return p.hand.some(card=>card.type==="Catcheur");
}

function tagPlayer(){
  if(!G||G.over||G.resolving||pendingChosenHandDiscard())return;
  if(G.discarding==="player"){
    playSound("erreur");
    log("Termine la défausse avant de faire un TAG.");
    return;
  }
  if(G.currentTurn!=="player"){
    playSound("erreur");
    log("Ce n'est pas le tour du Joueur.");
    return;
  }
  const p=G.player;
  const opp=G.ai;
  if(!p.cat){
    playSound("erreur");
    log("Il faut un catcheur sur le ring pour faire un TAG.");
    return;
  }
  p.tagsRemaining=Number.isFinite(p.tagsRemaining)?p.tagsRemaining:TAGS_PER_MATCH;
  if(p.tagsRemaining<=0){
    playSound("erreur");
    log("TAG épuisés pour ce match.");
    return;
  }
  if(!p.hand.some(card=>card.type==="Catcheur")){
    playSound("erreur");
    log("Aucun catcheur en main pour prendre le relais.");
    return;
  }

  const outgoing=p.cat;
  const returned=cardFromTaggedState(outgoing);
  releaseSupportEffects(p,opp);
  if(p.man){
    p.grave.push(p.man);
    p.man=null;
  }
  revertActiveObject(p,true);
  p.cat=null;
  p.hand.push(returned);
  p.tagLockedCardId=returned.id;
  p.tagsRemaining-=1;
  p.played.Catcheur=false;
  G.tagging="player";
  playSound("clic");
  log(`[TAG] ${outgoing.card.name} revient en main. Bonus et objet partent au vestiaire.`);
  showEffectFeedback(returned,"TAG","Relais demandé","special");
  markOnlineDirty();
  render();
}

function applyWeakestStatChoice(owner,source,amount){
  const wrestler=owner.cat;
  if(!wrestler)return;
  const scores=Object.fromEntries(STATS.map(stat=>[stat,(Number(wrestler.card.stats?.[stat])||0)+(Number(wrestler.mods?.[stat])||0)]));
  const minimum=Math.min(...Object.values(scores));
  const weakest=STATS.filter(stat=>scores[stat]===minimum);
  const apply=stat=>{
    const opp=owner.side==="player"?G.ai:G.player,before=supportNumericState(owner,opp);
    const applied=source.ability==="invertedSupport"?-amount:amount;
    wrestler.mods[stat]+=applied;
    recordSupportDelta(source,before,owner,opp);
    log(`[EFFET] ${source.name} : +${amount} ${stat}.`);
    showEffectFeedback(wrestler.card,source.name,`+${amount} ${stat}`,"buff");
    markOnlineDirty();
    render();
  };
  if(weakest.length>1&&owner.side==="player"){
    requestEffectChoice({
      title:source.name,
      text:"Plusieurs statistiques sont à égalité. Choisis celle à renforcer.",
      choices:weakest.map(stat=>({label:`+${amount} ${stat}`,value:stat})),
      onChoose:apply
    });
    return;
  }
  apply(weakest.length===1?weakest[0]:weakest[Math.floor(Math.random()*weakest.length)]);
}

function applyEffect(owner,opp,c){
  if(["mWeakest1Choice","mWeakest2Choice"].includes(c.ability))return applyEffectUntracked(owner,opp,c);
  const before=supportNumericState(owner,opp);
  applyEffectUntracked(owner,opp,c);
  recordSupportDelta(c,before,owner,opp);
}

function applyEffectUntracked(owner,opp,c){
  let s=owner.cat;
  if(!s)return;
  let feedback="";
  let kind="buff";
  const mult=supportEffectMultiplier(owner,c);
  switch(c.ability){
    case"mForce1":s.mods.Force+=mult;feedback=`+${mult} Force`;break;
    case"mForce":s.mods.Force+=2*mult;feedback=`+${2*mult} Force`;break;
    case"mForce3":s.mods.Force+=3*mult;feedback=`+${3*mult} Force`;break;
    case"mVitesse":s.mods.Vitesse+=2*mult;feedback=`+${2*mult} Vitesse`;break;
    case"mVitesse1":s.mods.Vitesse+=mult;feedback=`+${mult} Vitesse`;break;
    case"mTechnique":s.mods.Technique+=2*mult;feedback=`+${2*mult} Technique`;break;
    case"mTechnique1":s.mods.Technique+=mult;feedback=`+${mult} Technique`;break;
    case"mCharisme1":s.mods.Charisme+=mult;feedback=`+${mult} Charisme`;break;
    case"mCharisme":s.mods.Charisme+=2*mult;feedback=`+${2*mult} Charisme`;break;
    case"mCharisme3":s.mods.Charisme+=3*mult;feedback=`+${3*mult} Charisme`;break;
    case"mAll1":addAllStats(s,mult);feedback=`+${mult} partout`;break;
    case"mForceTechniqueHalloween1":
      if(s.card.exclusiveEvent===HALLOWEEN_EVENT.id){addAllStats(s,mult);feedback=`Halloween : +${mult} partout`;}
      else{s.mods.Force+=mult;s.mods.Technique+=mult;feedback=`+${mult} Force / +${mult} Technique`;}
      break;
    case"mAll2":addAllStats(s,2*mult);feedback=`+${2*mult} partout`;break;
    case"mAll2IfGrave3":{
      const wrestlersInGrave=owner.grave.filter(card=>card.type==="Catcheur").length;
      if(wrestlersInGrave>=3){
        feedback=`+${2*mult} partout`;
      }else{
        feedback="Actif à 3 catcheurs au vestiaire";
        kind="block";
        log(`${c.name} attend 3 catcheurs au vestiaire (${wrestlersInGrave}/3) : le bonus s'activera automatiquement.`);
      }
      break;
    }
    case"mAll3":addAllStats(s,3*mult);feedback=`+${3*mult} partout`;break;
    case"bonusOdysseeTechForceTeam":{
      const amount=(["Charlie Bergson","Trevor Mayden"].includes(s.card.name)?2:1)*mult;
      s.mods.Technique+=amount;
      s.mods.Force+=amount;
      feedback=`+${amount} Technique / +${amount} Force`;
      break;
    }
    case"bonusPassionForceCharTeam":{
      const amount=(["Black Sam","Angelo Folena"].includes(s.card.name)?2:1)*mult;
      s.mods.Force+=amount;
      s.mods.Charisme+=amount;
      feedback=`+${amount} Force / +${amount} Charisme`;
      break;
    }
    case"bonusPfiCharSpeedTeam":{
      const amount=(["Ethan Riley","Maxime Cuadrado"].includes(s.card.name)?2:1)*mult;
      s.mods.Charisme+=amount;
      s.mods.Vitesse+=amount;
      feedback=`+${amount} Charisme / +${amount} Vitesse`;
      break;
    }
    case"mRandom":{
      const gains=addRandomStats(s,1,mult);
      feedback=formatStatGains(gains);
      break;
    }
    case"mRandom2":{
      const gains=addRandomStats(s,2,mult);
      feedback=formatStatGains(gains);
      break;
    }
    case"mWeakest1Choice":applyWeakestStatChoice(owner,c,mult);return;
    case"mWeakest2Choice":applyWeakestStatChoice(owner,c,2*mult);return;
    case"mSave":s.save=true;feedback="Sauvetage";kind="block";break;
    case"pinShield5":owner.pinShield=(owner.pinShield||0)+5*mult;feedback=`Tombé adverse -${5*mult}`;kind="block";break;
    case"pinObject5":s.pin+=5*mult;feedback=`Tombé +${5*mult}`;kind="pin";break;
    case"pinObject10":s.pin+=10*mult;feedback=`Tombé +${10*mult}`;kind="pin";break;
    case"pinObject20":s.pin+=20*mult;feedback=`Tombé +${20*mult}`;kind="pin";break;
    case"pinObject30":s.pin+=30*mult;feedback=`Tombé +${30*mult}`;kind="pin";break;
    case"drawNext1":owner.nextDrawBonus=(owner.nextDrawBonus||0)+mult;feedback=`Pioche +${mult}`;kind="special";break;
    case"recoverGrave":{
      recoverCardFromGrave(owner,c,{
        prompt:"Choisis la carte à récupérer dans ton vestiaire.",
        kind:"block"
      });
      break;
    }
    case"opponentDiscard1":{
      requestChosenHandDiscard(opp,c,mult);
      break;
    }
    case"cancelObjects":{
      opp.objectsBlocked=true;
      if(opp.obj&&!protectedEventCard(opp,opp.obj))revertActiveObject(opp,true);
      feedback="Objets adverses annulés";
      kind="block";
      break;
    }
    case"cancelAllObjects":{
      owner.objectsBlocked=true;
      opp.objectsBlocked=true;
      if(owner.obj)revertActiveObject(owner,true);
      if(opp.obj&&!protectedEventCard(opp,opp.obj))revertActiveObject(opp,true);
      feedback="Tous les objets annulés";
      kind="block";
      break;
    }
    case"cancelObjectsManagers":{
      opp.objectsBlocked=true;
      opp.managersBlocked=true;
      if(opp.obj&&!protectedEventCard(opp,opp.obj))revertActiveObject(opp,true);
      if(opp.man&&!protectedEventCard(opp,opp.man)){
        opp.grave.push(opp.man);
        opp.man=null;
      }
      feedback="Objets et bonus adverses annulés";
      kind="block";
      break;
    }
    case"cancelOpponentWrestlerEffects":{
      opp.wrestlerEffectsBlocked=true;
      feedback="Effets catcheurs adverses annulés";
      kind="block";
      break;
    }
    case"objectExtra1":owner.objectDurationBonus=Math.max(owner.objectDurationBonus||0,mult);feedback=`Objet +${mult} tour${mult>1?"s":""}`;kind="special";break;
    case"objectExtra2":owner.objectDurationBonus=Math.max(owner.objectDurationBonus||0,2*mult);feedback=`Objet +${2*mult} tours`;kind="special";break;
    case"objectExtra2Weakest":{
      owner.objectDurationBonus=Math.max(owner.objectDurationBonus||0,2*mult);
      const weakest=STATS.reduce((best,stat)=>(s.card.stats?.[stat]||0)+s.mods[stat] < (s.card.stats?.[best]||0)+s.mods[best] ? stat : best,STATS[0]);
      s.mods[weakest]+=mult;
      feedback=`Objet +${2*mult} tours / +${mult} ${weakest}`;
      kind="special";
      log(`${c.name} renforce ${weakest} (+${mult}).`);
      break;
    }
  }
  if(feedback){
    log(`[EFFET] ${c.name} : ${feedback}.`);
    showEffectFeedback(s.card,c.name,feedback,kind);
  }
}

// Poubelle: the affected player owns the choice, even on the other turn.
function pendingChosenHandDiscard(){
  return G?.wheelRerollEvent?.kind==="hand-discard";
}

function requestChosenHandDiscard(target,source,count=1){
  count=Math.min(target.hand.length,Math.max(0,Math.floor(count)));
  if(!count)return;
  if(target.side==="ai"&&!isOnlineMatch()){
    for(let i=0;i<count;i++){
      const cats=target.hand.filter(card=>card.type==="Catcheur").length;
      const candidates=target.hand.filter(card=>cats!==1||card.type!=="Catcheur");
      const chosen=(candidates.length?candidates:target.hand).slice().sort((a,b)=>aiCareerCardScore(a,a.type)-aiCareerCardScore(b,b.type))[0];
      const [discarded]=target.hand.splice(target.hand.findIndex(card=>card.id===chosen.id),1);
      target.grave.push(discarded);
      log(`[EFFET] ${source.name} : ${target.label} choisit de défausser ${discarded.name}.`);
    }
    return;
  }
  const ctx=isOnlineMatch()?onlineContext():null;
  const event={id:`discard:${Date.now()}:${Math.random().toString(36).slice(2)}`,kind:"hand-discard",round:G.round,status:"pending",ownerSlot:ctx?localSideToOnlineSlot(target.side):null,resolverSlot:ctx?.playerSlot||null,sourceName:source.name,remaining:count};
  G.wheelRerollEvent=event;
  markOnlineDirty();
  if(target.side==="player")requestChosenHandDiscardDialog(event);
}

function finishChosenHandDiscard(event,cardId){
  if(G?.wheelRerollEvent?.id!==event.id)return;
  const side=isOnlineMatch()?onlineSlotToLocalSide(event.ownerSlot):"player";
  const target=side==="player"?G.player:G.ai;
  const index=target.hand.findIndex(card=>card.id===cardId);
  if(index<0)return;
  const [card]=target.hand.splice(index,1);target.grave.push(card);
  log(`[EFFET] ${event.sourceName} : ${target.label} choisit de défausser ${card.name}.`);
  G.wheelRerollEvent=null;
  if(event.remaining>1)requestChosenHandDiscard(target,{name:event.sourceName},event.remaining-1);
  markOnlineDirty();render();
}

function requestChosenHandDiscardDialog(event){
  const remote=isOnlineMatch()&&event.resolverSlot!==onlineContext().playerSlot;
  requestEffectChoice({title:event.sourceName,text:`Choisissez une carte de votre main à défausser.${event.remaining>1?` Encore ${event.remaining} cartes à choisir.`:""}`,choices:G.player.hand.map(card=>({label:card.name,value:card.id})),onlineKind:remote?"hand-discard-remote":"hand-discard",publishOnChoose:!remote,onChoose:async cardId=>{
    if(G?.wheelRerollEvent?.id!==event.id)return;
    if(!remote){finishChosenHandDiscard(event,cardId);return;}
    const token=beginOnlineChoice("hand-discard-submit");
    try{
      const room=await window.submitOnlineWheelRerollChoice(event.id,cardId);
      if(G?.wheelRerollEvent?.id===event.id&&room?.matchState?.wheelRerollEvent)G.wheelRerollEvent=room.matchState.wheelRerollEvent;
    }catch(error){
      showSystemToast(error?.message||"Le choix n’a pas pu être envoyé.");
      if(G?.wheelRerollEvent?.id===event.id&&G.wheelRerollEvent.status==="pending")setTimeout(()=>requestChosenHandDiscardDialog(event),100);
    }finally{
      endOnlineChoice(token);
      const deferred=deferredOnlineRoomSnapshot;deferredOnlineRoomSnapshot=null;
      if(deferred)applyOnlineRoomSnapshot(deferred.room,deferred.playerSlot);
    }
  }});
}

function playPlayer(idx){
  if(G.over||G.resolving||pendingChosenHandDiscard())return;
  if(G.discarding==="player"){
    discardPlayerCard(idx);
    return;
  }
  if(G.currentTurn!=="player"){
    playSound("erreur");
    log("Ce n'est pas le tour du Joueur.");
    return;
  }
  const c=G.player.hand[idx];
  if(!c)return;
  if(G.tagging==="player"&&c.type!=="Catcheur"){
    playSound("erreur");
    log("Choisis un catcheur pour terminer le TAG.");
    return;
  }
  playCard(G.player,G.ai,c,idx,true);
  markOnlineDirty();
  render();
}

function triggerLudovicSupportDiscard(player,opponent,playedCard){
  if(opponent?.man?.ability==="invertedSupport"&&opponent.man.originalAbility==="opponentDiscardOnSupport"&&(playedCard.type==="Manager"||playedCard.type==="Objet")){
    draw(opponent,1);return;
  }
  if(opponent?.man?.ability!=="opponentDiscardOnSupport")return;
  if(playedCard.type!=="Manager"&&playedCard.type!=="Objet")return;
  if(!player.hand.length){
    log(`[EFFET] ${opponent.man.name} : ${player.label} n'a aucune carte à défausser.`);
    return;
  }
  const index=Math.floor(Math.random()*player.hand.length);
  const [discarded]=player.hand.splice(index,1);
  player.grave.push(discarded);
  log(`[EFFET] ${opponent.man.name} : ${player.label} défausse ${discarded.name} après avoir joué ${playedCard.name}.`);
  showEffectFeedback(opponent.cat?.card||opponent.man,opponent.man.name,"Défausse adverse","malus");
}

function objectEffectChoices(card){
  switch(card?.ability){
    case"pinObject20":
      return [
        {label:"+2 Charisme",value:"charisme"},
        {label:"+20 Tombé",value:"pin"}
      ];
    case"objectChoiceForceCharisma2":
      return [
        {label:"+2 Force",value:"force"},
        {label:"+2 Charisme",value:"charisme"}
      ];
    case"objectChoiceStat1":
      return STATS.map(stat=>({label:`+1 ${stat}`,value:stat}));
    default:
      return null;
  }
}

function aiObjectEffectChoice(card,choices){
  if(!choices?.length)return null;
  if(card.ability==="pinObject20")return Math.random()<.8?"charisme":"pin";
  return choices[Math.floor(Math.random()*choices.length)].value;
}

function applyEquippedObjectWrestlerBonus(owner,onComplete=()=>{}){
  const wrestler=owner.cat;
  if(!wrestler||wrestlerAbility(wrestler)!=="objectOwnedStatChoice2"){
    onComplete();
    return;
  }
  const apply=stat=>{
    wrestler.mods[stat]+=2;
    log(`[EFFET] ${wrestler.card.name} : objet équipé, +2 ${stat}.`);
    showEffectFeedback(wrestler.card,wrestler.card.name,`Objet : +2 ${stat}`,"buff");
    markOnlineDirty();
    render();
    onComplete();
  };
  if(owner.side==="player"){
    requestEffectChoice({
      title:wrestler.card.name,
      text:"Un objet est équipé. Choisis la statistique qui gagne +2.",
      choices:STATS.map(stat=>({label:`+2 ${stat}`,value:stat})),
      onChoose:apply
    });
    return;
  }
  apply(STATS[Math.floor(Math.random()*STATS.length)]);
}

function playCard(p,opp,c,idx,announce=false){
  if(G?.mode==="blitz"&&(G.over||G.resolving||!BLITZ_CARDS.some(card=>card.key===c.key)))return;
  if(c.type==="Catcheur"){
    if(G.tagging===p.side&&c.id===p.tagLockedCardId)return announce&&log("Ce catcheur vient de sortir : choisis un autre relais.");
    if(p.played.Catcheur||p.cat)return announce&&log("Vous avez déjà un catcheur.");
    p.cat=state(c);
    p.cat.owner=p;
    applyPendingEntryMods(p,p.cat);
    applyWrestlerEntryEffect(p,c);
    // Si le premier catcheur entre seul, attendre la première cible possible.
    if(p.cat&&opp.cat)for(const [entrant,target] of [[p.cat,opp.cat],[opp.cat,p.cat]]){
      if(wrestlerAbility(entrant)!=="noelErikCopyStrength"||entrant.christmasEntryStat)continue;
      const stats=target.card.stats;
      entrant.christmasEntryStat=STATS.reduce((best,k)=>stats[k]>stats[best]?k:best);
      showEffectFeedback(entrant.card,entrant.card.name,"+2 "+entrant.christmasEntryStat,"buff");
    }
    announceOpeningRoundEffect(p);
    p.played.Catcheur=true;
    p.hand.splice(idx,1);
    if(G.tagging===p.side){
      G.tagging=null;
      p.tagLockedCardId=null;
      log(`[TAG] ${c.name} prend le relais.`);
    }
  } else if(c.type==="Manager"){
    if(G.tagging===p.side)return announce&&log("Choisis un catcheur pour terminer le TAG.");
    if(p.played.Manager||!p.cat)return announce&&log("Il faut un catcheur pour jouer un bonus.");
    if(p.managersBlocked){
      p.grave.push(c);
      p.hand.splice(idx,1);
      return announce&&log(`${c.name} est annulé.`);
    }
    if(p.man)return announce&&log("Ce catcheur a déjà un bonus.");
    resetSupportForPlay(c);
    p.man=c;
    p.played.Manager=true;
    p.cat.managers++;
    p.hand.splice(idx,1);
    applyEffect(p,opp,c);
    triggerLudovicSupportDiscard(p,opp,c);
    if(isRingsiderRecoveryAbility(c.ability)){
      if(p.side==="player")setTimeout(()=>requestRingsiderRecovery(G.player),80);
      else if(!isOnlineMatch())autoUseRingsider(p);
    }
  } else if(c.type==="Objet"){
    if(G.tagging===p.side)return announce&&log("Choisis un catcheur pour terminer le TAG.");
    if(!p.cat)return announce&&log("Il faut un catcheur pour jouer un objet.");
    if(p.objectsBlocked&&!protectedEventCard(p,c)){
      p.grave.push(c);
      p.hand.splice(idx,1);
      return announce&&log(`${c.name} est annulé.`);
    }
    if(p.obj){
      return announce&&log("Un objet est déjà actif.");
    }
    resetSupportForPlay(c);
    p.obj=c;
    p.objTurnsRemaining=Math.max(1,1+Number(p.objectDurationBonus||0));
    p.objLastActivationRound=G.round;
    p.objExtraDrawQueued=false;
    p.played.Objet=true;
    p.hand.splice(idx,1);
    triggerLudovicSupportDiscard(p,opp,c);
    if(p.objTurnsRemaining>1)log(`${c.name} restera actif ${p.objTurnsRemaining} tours.`);
    const choices=objectEffectChoices(c);
    if(choices&&p.side==="player"){
      requestEffectChoice({
        title:c.name,
        text:"Choisis l'effet à appliquer.",
        choices,
        onChoose:choice=>{
          applyTrackedObjectEffect(p,opp,c,choice);
          applyEquippedObjectWrestlerBonus(p,()=>{
            markOnlineDirty();
            render();
          });
        }
      });
      markOnlineDirty();
      return;
    }else{
      const aiChoice=aiObjectEffectChoice(c,choices);
      applyTrackedObjectEffect(p,opp,c,aiChoice);
      applyEquippedObjectWrestlerBonus(p);
    }
  }
  playSound("carte_jouee");
  if(announce)log(`${p.label} : <b>${c.name}</b>.`);
  markOnlineDirty();
}

function aiTurnSequence(){
  if(G?.mode==="blitz")return blitzAiTurn();
  if(G?.mode==="online")return;
  if(G.over||G.resolving||G.currentTurn!=="ai")return;

  const steps=[
    ()=>aiPlayOne("Catcheur"),
    ()=>aiPlayOne("Manager"),
    ()=>aiPlayOne("Objet")
  ];

  let i=0;
  const run=()=>{
    if(pendingChosenHandDiscard()){setTimeout(run,200);return;}
    if(i>=steps.length){
      setTimeout(()=>pendingChosenHandDiscard()?run():endTurn(),800);
      return;
    }
    steps[i++]();
    render();
    setTimeout(run,700);
  };
  run();
}

function aiCareerCardScore(card,type){
  const rarityScore={Ultime:80,Legende:34,Rare:16,Standard:0}[card.rarity]||0;
  const abilityScore=card.ability?8:0;
  if(type==="Catcheur"){
    const priorities=Array.isArray(G?.matchOptions?.aiPriorityStats)?G.matchOptions.aiPriorityStats:[];
    const statTotal=STATS.reduce((sum,stat)=>sum+Number(card.stats?.[stat]||0),0);
    const priorityScore=priorities.reduce((sum,stat,index)=>sum+Number(card.stats?.[stat]||0)*(priorities.length-index),0);
    return rarityScore+abilityScore+statTotal+priorityScore;
  }
  const strategicAbilityScore={
    cancelOpponentWrestlerEffects:18,
    drawNext1:14,
    mAll3:26,
    megaphoneRound1:22,
    mAll1:16,
    mForceTechniqueHalloween1:G?.ai?.cat?.card?.exclusiveEvent===HALLOWEEN_EVENT.id?16:8,
    mAll2IfGrave3:18,
    pinObject30:22,
    recoverGrave:16,
    ringsiderRecover1LoseTag:14,
    ringsiderRecover2LoseTag:20,
    rerollStat:16,
    turnDrawChance20:10,
    turnDrawChance40:18,
    turnEnemyPinMinus10:15
  }[card.ability]||0;
  const priorities=Array.isArray(G?.matchOptions?.aiPriorityStats)?G.matchOptions.aiPriorityStats:[];
  const priorityScore=cardMatchesCareerStats(card,priorities)?8:0;
  return rarityScore+abilityScore+strategicAbilityScore+priorityScore;
}

function aiCardIndexForType(type){
  const candidates=G.ai.hand
    .map((card,index)=>({card,index}))
    .filter(item=>item.card.type===type);
  if(!candidates.length)return -1;
  if(Number(G?.matchOptions?.aiDifficulty||0)<7)return candidates[0].index;
  candidates.sort((a,b)=>aiCareerCardScore(b.card,type)-aiCareerCardScore(a.card,type));
  return candidates[0].index;
}

function aiPlayOne(type){
  const ai=G.ai,p=G.player;
  if(type==="Catcheur"){
    if(ai.cat||ai.played.Catcheur)return;
    const i=aiCardIndexForType("Catcheur");
    if(i>=0)playCard(ai,p,ai.hand[i],i,true);
  }
  if(type==="Manager"){
    if(!ai.cat||ai.man||ai.played.Manager)return;
    const i=aiCardIndexForType("Manager");
    if(i>=0)playCard(ai,p,ai.hand[i],i,true);
  }
  if(type==="Objet"){
    if(!ai.cat||ai.obj||ai.played.Objet)return;
    const i=aiCardIndexForType("Objet");
    if(i>=0)playCard(ai,p,ai.hand[i],i,true);
  }
}

function passTurn(){
  if(G.over||G.resolving||pendingChosenHandDiscard())return;
  if(G.discarding==="player")return;
  if(G.currentTurn!=="player")return;
  log("Le Joueur passe.");
  markOnlineDirty();
  endTurn();
}

function resolveRound(){
  if(G.over||G.resolving||pendingChosenHandDiscard())return;
  if(G.discarding==="player")return;
  if(G.currentTurn!=="player")return;
  if(G.tagging==="player"){
    playSound("erreur");
    log("Choisis un catcheur pour terminer le TAG.");
    return;
  }
  markOnlineDirty();
  endTurn();
}

function endTurn(){
  if(G.over||G.resolving||G.discarding||pendingChosenHandDiscard())return;
  if(G.tagging){
    if(G.tagging==="player")log("Choisis un catcheur pour terminer le TAG.");
    return;
  }
  const p=activePlayer();
  if(p.hand.length>MAX_HAND_SIZE){
    beginDiscardPhase(p);
    return;
  }
  markOnlineDirty();
  finishEndTurn();
}

function beginDiscardPhase(p){
  if(p.side==="ai"){
    let discarded=0;
    while(p.hand.length>MAX_HAND_SIZE){
      p.grave.push(p.hand.pop());
      discarded++;
    }
    if(discarded)log(p.label+" envoie "+discarded+" carte"+(discarded>1?"s":"")+" au vestiaire pour revenir a "+MAX_HAND_SIZE+".");
    markOnlineDirty();
    finishEndTurn();
    return;
  }
  G.discarding="player";
  G.matchPhase="discard";
  const excess=p.hand.length-MAX_HAND_SIZE;
  log("Main limitée à "+MAX_HAND_SIZE+" cartes : choisis "+excess+" carte"+(excess>1?"s":"")+" à envoyer au vestiaire.");
  markOnlineDirty();
  render();
}

function discardPlayerCard(idx){
  if(G.discarding!=="player")return;
  const p=G.player;
  const card=p.hand[idx];
  if(!card)return;
  p.grave.push(card);
  p.hand.splice(idx,1);
  log("Joueur défausse <b>"+card.name+"</b> au vestiaire.");
  markOnlineDirty();
  if(p.hand.length<=MAX_HAND_SIZE){
    G.discarding=null;
    finishEndTurn();
    return;
  }
  render();
}

function finishEndTurn(){
  log(activePlayer().label+" termine son tour.");
  G.turnsTaken++;

  if(G.turnsTaken>=2){
    G.matchPhase="roulette";
    resolveBattle();
    return;
  }

  G.currentTurn=G.currentTurn==="player"?"ai":"player";
  G.matchPhase=G.currentTurn;
  markOnlineDirty();
  render();
  announceTurn();

  if(G.currentTurn==="ai"&&G.mode!=="online"){
    const match=G;
    setTimeout(()=>{if(match===G&&!G.over)aiTurnSequence();},1000);
  }
}

function resolveBattle(){
  if(G?.mode==="blitz")return blitzResolveBattle();
  G.resolving=true;
  markOnlineDirty();
  render();

  const playerMissing=!G.player.cat;
  const aiMissing=!G.ai.cat;

  if(playerMissing||aiMissing){
    if(G.player.cat&&!G.ai.cat){
      log("Adversaire n'a pas de catcheur disponible : tentative de tombé pour le Joueur.");
      attemptPin(G.player,G.ai);
      return;
    }
    if(G.ai.cat&&!G.player.cat){
      log("Joueur n'a pas de catcheur disponible : tentative de tombé pour l'Adversaire.");
      attemptPin(G.ai,G.player);
      return;
    }
    log("Aucun catcheur sur le ring. Nouveau round.");
    setTimeout(startRound,800);
    return;
  }

  showWheel(()=>duel());
}

function score(s,stat){
  let v=s.card.stats[stat]+s.mods[stat];
  const immune=isCardEffectImmune(s);
  const alexKissInGrave=!immune&&s.card.name==="El Amnesico"&&s.owner?.grave?.some(card=>card.ability==="graveElAmnesicoAll1");
  if(alexKissInGrave)v+=1;
  const rManLegendaryActive=!immune&&s.owner?.man?.ability==="mAll2IfGrave3"&&s.owner.grave.filter(card=>card.type==="Catcheur").length>=3;
  if(rManLegendaryActive)v+=2;
  if(!immune&&s.owner?.man?.ability==="invertedSupport"&&s.owner.man.originalAbility==="mAll2IfGrave3"&&s.owner.grave.filter(card=>card.type==="Catcheur").length>=3)v-=2;
  const ability=wrestlerAbility(s);
  if(!ability)return v;
  if(ability==="noelBlackSamDie"&&s.effectDie?.round===G.round&&["Force","Charisme"].includes(stat))v+=s.effectDie.result>=4?2:1;
  if(ability==="noelRayenComeback"&&s.owner?.lastDuelLostRound===G.round-1)v+=3;
  if(ability==="noelDorianAlternation"&&s.nextChristmasBonus?.round===G.round&&s.nextChristmasBonus.stat===stat)v++;
  if(ability==="noelErikCopyStrength"&&s.christmasEntryStat===stat)v+=2;
  const firstRound=isRoundEffectActive(s);
  if((ability==="firstRoundAll1ThenRandomTransfer"||ability==="firstRoundAll2ThenRandomTransfer")&&firstRound)v+=ability==="firstRoundAll2ThenRandomTransfer"?2:1;
  if(ability==="firstRoundRandomStats5"&&firstRound)v+=Number(s.firstRoundRandomMods?.[stat]||0);
  if(ability==="speedPlus"&&stat==="Vitesse")v+=2;
  if(ability==="firstRoundSpeed2"&&firstRound&&stat==="Vitesse")v+=2;
  if(ability==="firstRoundSpeed3"&&firstRound&&stat==="Vitesse")v+=3;
  if(ability==="firstRoundSpeed1Technique2"&&firstRound){
    if(stat==="Vitesse")v+=1;
    if(stat==="Technique")v+=2;
  }
  if(ability==="firstRoundSpeedTechnique1"&&firstRound&&(stat==="Vitesse"||stat==="Technique"))v+=1;
  if(ability==="firstRoundSpeedTechnique2"&&firstRound&&(stat==="Vitesse"||stat==="Technique"))v+=2;
  if(ability==="firstRoundForceTechnique"&&firstRound&&(stat==="Force"||stat==="Technique"))v+=1;
  if(ability==="firstRoundForceTechnique2"&&firstRound&&(stat==="Force"||stat==="Technique"))v+=2;
  if(ability==="firstRoundForceSpeed1"&&firstRound&&(stat==="Force"||stat==="Vitesse"))v+=1;
  if(ability==="firstRoundForceSpeed2"&&firstRound&&(stat==="Force"||stat==="Vitesse"))v+=2;
  if(ability==="firstRoundForceSpeedCharisma1"&&firstRound&&(stat==="Force"||stat==="Vitesse"||stat==="Charisme"))v+=1;
  if(ability==="firstRoundCharTech"&&firstRound&&(stat==="Charisme"||stat==="Technique"))v+=1;
  if(ability==="firstRoundCharTech2"&&firstRound&&(stat==="Charisme"||stat==="Technique"))v+=2;
  if(ability==="matchRoundOneAll1"&&firstRound)v+=1;
  if(ability==="firstRoundForceCharTech"&&firstRound&&(stat==="Force"||stat==="Charisme"||stat==="Technique"))v+=1;
  if(ability==="firstRoundSpeedCharisma3"&&firstRound&&(stat==="Vitesse"||stat==="Charisme"))v+=3;
  if(ability==="techniqueRound1"&&firstRound&&stat==="Technique")v+=3;
  if(ability==="managerOwnedTechForceSpeed1"&&s.owner?.man&&(stat==="Technique"||stat==="Force"||stat==="Vitesse"))v+=1;
  if(ability==="bonusEquippedForceSpeed2"&&s.owner?.man&&(stat==="Force"||stat==="Vitesse"))v+=2;
  if(ability==="round2ActiveStat3"&&G.round===2)v+=3;
  if(ability==="round2ForceSpeedCharisma1"&&G.round===2&&(stat==="Force"||stat==="Vitesse"||stat==="Charisme"))v+=1;
  if(ability==="round4All1"&&G.round===4)v+=1;
  if(ability==="secondPlayerForceCharisma1"&&s.owner?.side&&G.roundStarter&&s.owner.side!==G.roundStarter&&(stat==="Force"||stat==="Charisme"))v+=1;
  if(ability==="secondPlayerTechnique2"&&s.owner?.side&&G.roundStarter&&s.owner.side!==G.roundStarter&&stat==="Technique")v+=2;
  if(ability==="secondPlayerTechniqueCharisma2"&&s.owner?.side&&G.roundStarter&&s.owner.side!==G.roundStarter&&(stat==="Technique"||stat==="Charisme"))v+=2;
  if(ability==="forcePlus"&&!s.forcePlusUsed&&stat==="Force")v+=2;
  if(ability==="charismaPlus"&&stat==="Charisme")v++;
  if(ability==="objectOwnedSpeed2"&&s.owner?.obj&&stat==="Vitesse")v+=2;
  if(ability==="objectOwnedSpeedCharisma2"&&s.owner?.obj&&(stat==="Vitesse"||stat==="Charisme"))v+=2;
  return v;
}

function scoreBreakdown(s,stat){
  const base=Number(s?.card?.stats?.[stat]||0);
  const storedMods=Number(s?.mods?.[stat]||0);
  const total=score(s,stat);
  const temporaryMods=total-base-storedMods;
  const parts=[String(base)];

  if(storedMods)parts.push(`${storedMods>0?"+":""}${storedMods} mod.`);
  if(temporaryMods){
    const label=statAbilityFeedback(s,stat);
    parts.push(`${temporaryMods>0?"+":""}${temporaryMods} ${label||"effet actif"}`);
  }

  return {base,storedMods,temporaryMods,total,text:`${parts.join(" ")} = ${total}`};
}

function statAbilityFeedback(s,stat){
  if(!s)return null;
  const alexKissInGrave=s.card.name==="El Amnesico"&&s.owner?.grave?.some(card=>card.ability==="graveElAmnesicoAll1");
  if(alexKissInGrave)return `Alex Kiss +1 ${stat}`;
  const rManLegendaryActive=s.owner?.man?.ability==="mAll2IfGrave3"&&s.owner.grave.filter(card=>card.type==="Catcheur").length>=3;
  if(rManLegendaryActive)return `R-MAN +2 ${stat}`;
  const ability=wrestlerAbility(s);
  if(!ability)return null;
  const firstRound=isRoundEffectActive(s);
  if(ability==="firstRoundRandomStats5"&&firstRound&&s.firstRoundRandomMods?.[stat])return `+${s.firstRoundRandomMods[stat]} ${stat}`;
  if(ability==="speedPlus"&&stat==="Vitesse")return "+2 Vitesse";
  if(ability==="firstRoundSpeed2"&&firstRound&&stat==="Vitesse")return "+2 Vitesse";
  if(ability==="firstRoundSpeed3"&&firstRound&&stat==="Vitesse")return "+3 Vitesse";
  if(ability==="firstRoundSpeed1Technique2"&&firstRound&&stat==="Vitesse")return "+1 Vitesse";
  if(ability==="firstRoundSpeed1Technique2"&&firstRound&&stat==="Technique")return "+2 Technique";
  if(ability==="firstRoundSpeedTechnique1"&&firstRound&&(stat==="Vitesse"||stat==="Technique"))return `+1 ${stat}`;
  if(ability==="firstRoundSpeedTechnique2"&&firstRound&&(stat==="Vitesse"||stat==="Technique"))return `+2 ${stat}`;
  if(ability==="firstRoundForceTechnique"&&firstRound&&(stat==="Force"||stat==="Technique"))return `+1 ${stat}`;
  if(ability==="firstRoundForceTechnique2"&&firstRound&&(stat==="Force"||stat==="Technique"))return `+2 ${stat}`;
  if(ability==="firstRoundForceSpeed1"&&firstRound&&(stat==="Force"||stat==="Vitesse"))return `+1 ${stat}`;
  if(ability==="firstRoundForceSpeed2"&&firstRound&&(stat==="Force"||stat==="Vitesse"))return `+2 ${stat}`;
  if(ability==="firstRoundForceSpeedCharisma1"&&firstRound&&(stat==="Force"||stat==="Vitesse"||stat==="Charisme"))return `+1 ${stat}`;
  if(ability==="firstRoundCharTech"&&firstRound&&(stat==="Charisme"||stat==="Technique"))return `+1 ${stat}`;
  if(ability==="firstRoundCharTech2"&&firstRound&&(stat==="Charisme"||stat==="Technique"))return `+2 ${stat}`;
  if(ability==="matchRoundOneAll1"&&firstRound)return `Round 1 +1 ${stat}`;
  if(ability==="firstRoundForceCharTech"&&firstRound&&(stat==="Force"||stat==="Charisme"||stat==="Technique"))return `+1 ${stat}`;
  if(ability==="firstRoundSpeedCharisma3"&&firstRound&&(stat==="Vitesse"||stat==="Charisme"))return `+3 ${stat}`;
  if(ability==="techniqueRound1"&&firstRound&&stat==="Technique")return "+3 Technique";
  if(ability==="managerOwnedTechForceSpeed1"&&s.owner?.man&&(stat==="Technique"||stat==="Force"||stat==="Vitesse"))return `Bonus +1 ${stat}`;
  if(ability==="bonusEquippedForceSpeed2"&&s.owner?.man&&(stat==="Force"||stat==="Vitesse"))return `Bonus +2 ${stat}`;
  if(ability==="round2ActiveStat3"&&G.round===2)return `Round 2 +3 ${stat}`;
  if(ability==="round2ForceSpeedCharisma1"&&G.round===2&&(stat==="Force"||stat==="Vitesse"||stat==="Charisme"))return `Round 2 +1 ${stat}`;
  if(ability==="round4All1"&&G.round===4)return `Round 4 +1 ${stat}`;
  if(ability==="secondPlayerForceCharisma1"&&s.owner?.side&&G.roundStarter&&s.owner.side!==G.roundStarter&&(stat==="Force"||stat==="Charisme"))return `Second +1 ${stat}`;
  if(ability==="secondPlayerTechnique2"&&s.owner?.side&&G.roundStarter&&s.owner.side!==G.roundStarter&&stat==="Technique")return "Second +2 Technique";
  if(ability==="secondPlayerTechniqueCharisma2"&&s.owner?.side&&G.roundStarter&&s.owner.side!==G.roundStarter&&(stat==="Technique"||stat==="Charisme"))return `Second +2 ${stat}`;
  if(ability==="forcePlus"&&!s.forcePlusUsed&&stat==="Force")return "+2 Force";
  if(ability==="charismaPlus"&&stat==="Charisme")return "+1 Charisme";
  if(ability==="objectOwnedSpeed2"&&s.owner?.obj&&stat==="Vitesse")return "+2 Vitesse";
  if(ability==="objectOwnedSpeedCharisma2"&&s.owner?.obj&&(stat==="Vitesse"||stat==="Charisme"))return `+2 ${stat}`;
  return null;
}

function rerollLostDuelWithObject(loser,invertedVictory=false){
  const object=loser?.obj;
  const eligible=invertedVictory
    ? object?.ability==="invertedSupport"&&object.originalAbility==="rerollOnLoss"
    : object?.ability==="rerollOnLoss";
  if(!eligible||loser.objRerollRound===G.round)return false;
  loser.objRerollRound=G.round;
  G.matchPhase="roulette";
  log(`[EFFET] ${object.name} : ${loser.cat.card.name} a ${invertedVictory?"gagné":"perdu"} le duel, la roulette est relancée${invertedVictory?" (effet inversé)":""}.`);
  showEffectFeedback(loser.cat.card,object.name,"Relance de la roulette","special",2400);
  markOnlineDirty();
  render();
  setTimeout(()=>showWheel(()=>duel()),700);
  return true;
}

function rerollLostDuelWithWrestler(loser,onDecline){
  const wrestler=loser?.cat;
  if(!wrestler||wrestlerAbility(wrestler)!=="lossDiscardReroll"||!loser.hand.length)return false;
  const resolve=cardId=>{
    if(cardId==="__pass"){
      log(`[EFFET] ${wrestler.card.name} conserve sa main et accepte la défaite.`);
      onDecline();
      return;
    }
    const index=loser.hand.findIndex(card=>card.id===cardId);
    if(index<0){
      onDecline();
      return;
    }
    const [discarded]=loser.hand.splice(index,1);
    loser.grave.push(discarded);
    G.matchPhase="roulette";
    log(`[EFFET] ${wrestler.card.name} défausse ${discarded.name} et relance la roulette.`);
    showEffectFeedback(wrestler.card,wrestler.card.name,"Défausse / relance","special",2400);
    markOnlineDirty();
    render();
    setTimeout(()=>showWheel(()=>duel()),700);
  };
  if(loser.side==="player"){
    requestEffectChoice({
      title:wrestler.card.name,
      text:"Défausse une carte pour relancer la roulette, ou conserve ta main.",
      choices:[
        ...loser.hand.map(card=>({label:`Défausser ${card.name}`,value:card.id})),
        {label:"Ne pas relancer",value:"__pass"}
      ],
      onChoose:resolve
    });
  }else{
    resolve(loser.hand[Math.floor(Math.random()*loser.hand.length)].id);
  }
  return true;
}

function preventFirstDefeat(loser){
  const wrestler=loser?.cat;
  if(!wrestler||wrestlerAbility(wrestler)!=="firstLossDeck")return false;
  loser.oncePerMatch=loser.oncePerMatch||{};
  if(loser.oncePerMatch.firstLossDeck)return false;

  loser.oncePerMatch.firstLossDeck=true;
  let feedback="Première défaite annulée";
  if(wrestler.card.rarity==="Legende"){
    wrestler.mods.Force+=1;
    wrestler.mods.Vitesse+=1;
    wrestler.mods.Technique+=1;
    feedback+=" · +1 Force / Vitesse / Technique";
  }
  log(`[EFFET] ${wrestler.card.name} annule sa première défaite et reste sur le terrain.`);
  showEffectFeedback(wrestler.card,wrestler.card.name,feedback,"block",2600);
  markOnlineDirty();
  return true;
}

function duel(){
  if(G?.mode==="blitz")return blitzDuel();
  G.matchPhase="duel";
  render();
  const stat=G.stat;
  const playerScore=scoreBreakdown(G.player.cat,stat);
  const aiScore=scoreBreakdown(G.ai.cat,stat);
  const ps=playerScore.total,as=aiScore.total;
  log(`<b>${stat}</b> : ${G.player.cat.card.name} (${playerScore.text}) / ${G.ai.cat.card.name} (${aiScore.text}).`);

  const playerStatFx=statAbilityFeedback(G.player.cat,stat);
  const aiStatFx=statAbilityFeedback(G.ai.cat,stat);
  if(playerStatFx){
    log(`[EFFET] ${G.player.cat.card.name} : ${playerStatFx}.`);
    showEffectFeedback(G.player.cat.card,G.player.cat.card.name,playerStatFx,"buff");
  }
  if(aiStatFx){
    log(`[EFFET] ${G.ai.cat.card.name} : ${aiStatFx}.`);
    showEffectFeedback(G.ai.cat.card,G.ai.cat.card.name,aiStatFx,"buff");
  }
  if(stat==="Force"){
    if(wrestlerAbility(G.player.cat)==="forcePlus"&&!G.player.cat.forcePlusUsed)G.player.cat.forcePlusUsed=true;
    if(wrestlerAbility(G.ai.cat)==="forcePlus"&&!G.ai.cat.forcePlusUsed)G.ai.cat.forcePlusUsed=true;
  }

  if(ps===as){
    if(wrestlerAbility(G.player.cat)==="winsTie"&&wrestlerAbility(G.ai.cat)!=="winsTie")return win(G.player,G.ai,"égalité");
    if(wrestlerAbility(G.ai.cat)==="winsTie"&&wrestlerAbility(G.player.cat)!=="winsTie")return win(G.ai,G.player,"égalité");
    log("Égalité.");
    consumeRoundObjects();
    setTimeout(startRound,1100);
    return;
  }
  const winner=ps>as?G.player:G.ai;
  const loser=ps>as?G.ai:G.player;
  if(rerollLostDuelWithObject(loser))return;
  if(rerollLostDuelWithObject(winner,true))return;
  const finishDuel=()=>{
    if(G.mode==="challenge"&&G.challenge){
      rememberChristmasDuel(winner,loser);
      if(ps>as)return challengePlayerWinsRound(ps-as,stat);
      return challengeBossWinsRound();
    }
    win(winner,loser,"score supérieur");
  };
  if(rerollLostDuelWithWrestler(loser,finishDuel))return;
  finishDuel();
}

const REPEATABLE_EXTENDED_OBJECT_ABILITIES=new Set(["drawNext1","recoverGrave","opponentDiscard1","opponentDiscardRandom1"]);

function reactivateExtendedObjects(afterDraw){
  [G.player,G.ai].forEach(p=>{
    const object=p.obj;
    if(!object||!REPEATABLE_EXTENDED_OBJECT_ABILITIES.has(object.originalAbility||object.ability))return;
    if(p.objTurnsRemaining<=0||p.objLastActivationRound===G.round)return;
    const isDrawBonus=(object.originalAbility||object.ability)==="drawNext1";
    if(isDrawBonus!==afterDraw)return;
    p.objLastActivationRound=G.round;
    if(isDrawBonus)p.objExtraDrawQueued=true;
    const opponent=p.side==="player"?G.ai:G.player;
    applyTrackedObjectEffect(p,opponent,object);
    log(`[EFFET] ${object.name} se réactive pour son tour supplémentaire.`);
  });
}

function consumeRoundObjects(){
  [G.player,G.ai].forEach(p=>{
    if(p.obj){
      p.objTurnsRemaining=Number.isFinite(p.objTurnsRemaining)?p.objTurnsRemaining:1;
      p.objTurnsRemaining-=1;
      if(p.objTurnsRemaining<=0){
        log(`${p.obj.name} quitte le terrain : ses bonus s'arrêtent.`);
        // Caddie leaves after the round it was played, but its draw belongs
        // to the following round and must not be cleared with the object.
        const preserveQueuedDraw=p.obj?.ability==="drawNext1"||Boolean(p.objExtraDrawQueued);
        revertActiveObject(p,true,preserveQueuedDraw);
      }else{
        log(`${p.obj.name} reste actif (${p.objTurnsRemaining} tour${p.objTurnsRemaining>1?"s":""}).`);
      }
    }
  });
  markOnlineDirty();
}

function clearWrestler(p){
  const lost=p.cat;
  if(!lost)return;
  const lostAbility=wrestlerAbility(lost);
  const speedBonusOnNext={nextSpeedOnFirstLoss1:1,nextSpeedOnFirstLoss2:2}[lostAbility]||0;
  if(speedBonusOnNext&&isFirstRoundForWrestler(lost)){
    p.nextEntryMods={...(p.nextEntryMods||{}),Vitesse:Math.max(Number(p.nextEntryMods?.Vitesse||0),speedBonusOnNext)};
    log(`${lost.card.name} prépare le prochain catcheur : +${speedBonusOnNext} en Vitesse sur son arrivée.`);
    showEffectFeedback(lost.card,lost.card.name,`Prochain +${speedBonusOnNext} Vitesse`,"buff");
  }

  if(lost.save){
    p.hand.push(lost.card);
    log(`${p.label} récupère son catcheur.`);
    showEffectFeedback(lost.card,lost.card.name,"Sauvé du vestiaire","block");
  }else if(lostAbility==="bossSecondWind"&&!lost.bossSecondWindUsed){
    lost.bossSecondWindUsed=true;
    lost.mods.Force+=3;
    lost.mods.Vitesse+=3;
    p.cat=lost;
    log(`[EFFET] ${lost.card.name} refuse le vestiaire : retour immédiat avec +3 Force et +3 Vitesse.`);
    showEffectFeedback(lost.card,lost.card.name,"Retour +3 Force / +3 Vitesse","buff",2400);
    if(p.man){
      p.grave.push(p.man);
      p.man=null;
    }
    p.objectDurationBonus=0;
    revertActiveObject(p,true);
    return;
  }else{
    p.koSuffered++;
    playSound("ko");
    const returnChance={returnChance:0.2,returnChance40:0.4}[lostAbility]||0;
    if(returnChance&&Math.random()<returnChance){
      p.deck.unshift(lost.card);
      shuffle(p.deck);
      log(`${lost.card.name} part au vestiaire puis revient dans le deck.`);
      showEffectFeedback(lost.card,lost.card.name,"Retour deck","block");
    }else{
      p.grave.push(lost.card);
      log(`${lost.card.name} au vestiaire. ${p.label} a maintenant ${p.koSuffered*10}% de danger au tombé.`);
    }
  }

  if(lostAbility==="nextEntryAll1"&&!p.oncePerMatch?.nextEntryAll1){
    p.oncePerMatch=p.oncePerMatch||{};
    p.oncePerMatch.nextEntryAll1=true;
    p.nextEntryMods={Force:1,Vitesse:1,Technique:1,Charisme:1};
    log(`[EFFET] ${lost.card.name} : prochain catcheur +1 partout (une fois par match).`);
    showEffectFeedback(lost.card,lost.card.name,"Prochain +1 partout","buff");
  }else if(lostAbility==="nextEntryAll1"){
    log(`[EFFET] ${lost.card.name} : effet déjà consommé ce match.`);
  }

  if(p.man){
    releaseSupportEffects(p,p.side==="player"?G.ai:G.player);
    p.grave.push(p.man);
    p.man=null;
  }
  p.objectDurationBonus=0;
  revertActiveObject(p,true);

  p.cat=null;
  markOnlineDirty();
}

function returnActiveWrestlerToHand(p,sourceCard=null){
  const active=p?.cat;
  if(!active)return false;
  p.hand.push(active.card);
  log(`[EFFET] ${sourceCard?.name||"Carte"} : ${active.card.name} retourne dans la main de ${p.label}.`);
  showEffectFeedback(sourceCard||active.card,sourceCard?.name||active.card.name,"Catcheur adverse renvoyé en main","special");
  if(p.man){
    releaseSupportEffects(p,p.side==="player"?G.ai:G.player);
    p.grave.push(p.man);
    p.man=null;
  }
  p.objectDurationBonus=0;
  revertActiveObject(p,true);
  p.cat=null;
  markOnlineDirty();
  return true;
}

function resolveNextStatWinEffect(winner,currentStat,onComplete){
  const ability=wrestlerAbility(winner?.cat);
  if((ability!=="sameStatNext"&&ability!=="sameStatNextFixed")||!currentStat)return false;

  const applyChosenStat=stat=>{
    G.lockedStat=stat||currentStat;
    log(`[EFFET] ${winner.cat.card.name} : prochaine statistique verrouillée sur ${G.lockedStat}.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,`${G.lockedStat} verrouillée`,"special");
    onComplete?.();
  };
  if(ability==="sameStatNextFixed"){
    applyChosenStat(currentStat);
  }else if(winner.side==="player"){
    requestEffectChoice({
      title:winner.cat.card.name,
      text:"Choisis la statistique du prochain duel.",
      choices:STATS.map(stat=>({label:stat,value:stat})),
      onChoose:applyChosenStat
    });
  }else if(!isOnlineMatch()){
    const best=STATS.reduce((bestStat,stat)=>score(winner.cat,stat)>score(winner.cat,bestStat)?stat:bestStat,STATS[0]);
    applyChosenStat(best);
  }
  return true;
}

function lowerRarityPinBonus(winner,loser){
  return wrestlerAbility(winner?.cat)==="pinLowerRarity30"
    &&winner?.cat?.card&&loser?.cat?.card
    &&rarityRank(loser.cat.card.rarity)>rarityRank(winner.cat.card.rarity)
    ?30:0;
}

function rememberChristmasDuel(winner,loser){
  loser.lastDuelLostRound=G.round;
  if(wrestlerAbility(winner.cat)==="noelDorianAlternation"&&["Vitesse","Charisme"].includes(G.stat)){
    winner.cat.nextChristmasBonus={round:G.round+1,stat:G.stat==="Vitesse"?"Charisme":"Vitesse"};
  }
}
function win(winner,loser,reason){
  rememberChristmasDuel(winner,loser);
  playSound("victoire_duel");
  log(`<b>${winner.label}</b> gagne le duel.`);
  winner.wins++;
  markOnlineDirty();
  const winnerAbility=wrestlerAbility(winner.cat);
  const loserAbility=wrestlerAbility(loser.cat);
  if(winnerAbility==="drawOnWin1"||winnerAbility==="drawOnWin2"){
    const amount=winnerAbility==="drawOnWin2"?2:1;
    const before=winner.hand.length;
    draw(winner,amount);
    const drawn=winner.hand.length-before;
    if(drawn){
      log(`${winner.cat.card.name} fait piocher ${drawn} carte${drawn>1?"s":""}.`);
      showEffectFeedback(winner.cat.card,winner.cat.card.name,`Victoire : pioche +${drawn}`,"special");
    }
  }
  if(winnerAbility==="winSpeedCharisma1"){
    winner.cat.mods.Vitesse+=1;
    winner.cat.mods.Charisme+=1;
    log(`[EFFET] ${winner.cat.card.name} : +1 Vitesse et +1 Charisme.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,"+1 Vitesse / +1 Charisme","buff");
  }
  if(winnerAbility==="firstWinAll1"&&!winner.cat.firstWinAll1Used){
    winner.cat.firstWinAll1Used=true;
    addAllStats(winner.cat,1);
    log(`[EFFET] ${winner.cat.card.name} : première victoire, +1 partout.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,"Première victoire +1 partout","buff");
  }
  if(winnerAbility==="growForce")winner.cat.mods.Force++;
  if(winnerAbility==="charismaWinRandom3"&&G.stat==="Charisme"){
    const gains=addRandomStats(winner.cat,1,3);
    const feedback=formatStatGains(gains);
    log(`[EFFET] ${winner.cat.card.name} : victoire en Charisme, ${feedback}.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,feedback,Object.keys(gains).length?"buff":"block");
  }
  if(winnerAbility==="winTag1Max2"){
    const before=Number.isFinite(winner.tagsRemaining)?winner.tagsRemaining:TAGS_PER_MATCH;
    winner.tagsRemaining=Math.min(TAGS_PER_MATCH,before+1);
    if(winner.tagsRemaining>before){
      log(`[EFFET] ${winner.cat.card.name} : +1 TAG (${winner.tagsRemaining}/${TAGS_PER_MATCH}).`);
      showEffectFeedback(winner.cat.card,winner.cat.card.name,"Victoire : +1 TAG","buff");
    }else{
      log(`[EFFET] ${winner.cat.card.name} : TAG déjà au maximum.`);
    }
  }
  const nextEnemyTechniqueMalus={
    winNextEnemyTechniqueMinus2:-2,
    winNextEnemyTechniqueMinus3:-3
  }[winnerAbility]||0;
  if(nextEnemyTechniqueMalus){
    const current=Number(loser.nextEntryMods?.Technique||0);
    loser.nextEntryMods={...(loser.nextEntryMods||{}),Technique:Math.min(current,nextEnemyTechniqueMalus)};
    log(`[EFFET] ${winner.cat.card.name} : prochain catcheur adverse ${nextEnemyTechniqueMalus} Technique.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,`${nextEnemyTechniqueMalus} Technique adverse`,"malus");
  }
  const nextEnemySpeedMalus={
    winNextEnemySpeedMinus2:-2,
    winNextEnemySpeedMinus3:-3
  }[winnerAbility]||0;
  if(nextEnemySpeedMalus){
    const current=Number(loser.nextEntryMods?.Vitesse||0);
    loser.nextEntryMods={...(loser.nextEntryMods||{}),Vitesse:Math.min(current,nextEnemySpeedMalus)};
    log(`[EFFET] ${winner.cat.card.name} : prochain catcheur adverse ${nextEnemySpeedMalus} Vitesse.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,`${nextEnemySpeedMalus} Vitesse adverse`,"malus");
  }

  const finishWin=()=>{
    if(loserAbility==="lossEnemyTechniqueMinus2"&&winner.cat&&!ignoresEnemyEffect(winner.cat)){
      winner.cat.mods.Technique-=2;
      log(`${loser.cat.card.name} encaisse mais casse la Technique adverse : -2 Technique.`);
      showEffectFeedback(loser.cat.card,loser.cat.card.name,"Technique adverse -2","malus");
    }

    // A victory can trigger a pin before the winning object's end-of-round effect expires.
    const objectPinBonus=Number(winner.objEffect?.pin||0);
    const rarityPinBonus=lowerRarityPinBonus(winner,loser);
    if(rarityPinBonus){
      log(`[EFFET] ${winner.cat.card.name} affronte une rareté inférieure : tombé +30.`);
      showEffectFeedback(winner.cat.card,winner.cat.card.name,"Tombé +30","pin");
    }
    const defeatPrevented=preventFirstDefeat(loser);
    const returnWinnerToHand=loserAbility==="lossReturnEnemyWrestlerToHand";
    const returnSource=loser.cat?.card||null;
    consumeRoundObjects();
    if(defeatPrevented){
      if(returnWinnerToHand)returnActiveWrestlerToHand(winner,returnSource);
      render();
      setTimeout(startRound,1100);
      return;
    }
    const captured=winnerAbility==="winCaptureOpponent"?loser.cat?.card:null;
    clearWrestler(loser);
    if(captured)captureDefeatedWrestler(winner,loser,captured);
    attemptPin(winner,loser,objectPinBonus+rarityPinBonus);
    if(returnWinnerToHand)returnActiveWrestlerToHand(winner,returnSource);
  };

  if(resolveNextStatWinEffect(winner,G.stat,finishWin))return;

  finishWin();
}

function attemptPin(p,target,objectPinBonus=0){
  G.matchPhase="pin";
  render();
  markOnlineDirty();
  fadeMusic("tension",500);
  const base=(target?.koSuffered||0)*10;
  const koCount=Number(target?.koSuffered||0);
  const ability=wrestlerAbility(p.cat);
  const abilityBonus=
    ability==="pinBonus"&&koCount>=2?20:
    ability==="pinBonus40"&&koCount>=2?40:
    0;
  const bonus=(p.cat?.pin||0)+abilityBonus+Number(objectPinBonus||0);
  const shield=target?.pinShield||0;
  if(target){
    target.pinShield=0;
    if(target.objEffect)target.objEffect.pinShield=0;
    for(const p of [G.player,G.ai])for(const c of [p.man,p.obj]){
      for(const delta of c?.supportDeltas||[])if(delta.side===target.side)delta.shield=0;
    }
  }
  const chance=Math.max(0,Math.min(100,base+bonus-shield));
  const roll=Math.floor(Math.random()*100)+1;
  if(isOnlineMatch()){
    const winnerSlot=localSideToOnlineSlot(p.side);
    const pinEvent={
      id:`${G.matchOptions?.onlineMatchId||"online"}:${G.round}:${G.turnsTaken}:${winnerSlot}:${Date.now()}`,
      name:p.label,
      success:roll<=chance,
      chance,
      roll,
      winnerSlot
    };
    G.pinEvent=pinEvent;
    onlineLastPinEventId=pinEvent.id;
    markOnlineDirty();
    publishOnlineSnapshotNow();
  }
  log(`Tombe : ${chance}% (${base}% danger adverse + ${bonus}% bonus - ${shield}% protection) - ${roll}.`);
  if(abilityBonus)showEffectFeedback(p.cat.card,p.cat.card.name,`Tombé +${abilityBonus}`,"pin");
  if(shield&&target?.cat?.card)showEffectFeedback(target.cat.card,target.cat.card.name,`Protection -${shield}`,"block");
  showPin(p.label,roll<=chance,chance,roll,p.side);
}

function updateTagButton(){
  const btn=document.getElementById("tagButton");
  if(!btn||!G?.player)return;
  const remaining=Number.isFinite(G.player.tagsRemaining)?G.player.tagsRemaining:TAGS_PER_MATCH;
  btn.innerHTML=`Tag <span id="tagCount">${remaining}/${TAGS_PER_MATCH}</span>`;
  btn.disabled=!canTagPlayer();
  btn.classList.toggle("tag-pending",G.tagging==="player");
  if(G.tagging==="player"){
    btn.innerHTML=`Choisis <span id="tagCount">${remaining}/${TAGS_PER_MATCH}</span>`;
  }
}

function updateMatchPhaseDisplay(){
  const phaseRoot=document.getElementById("matchPhase");
  if(!phaseRoot)return;
  const activePhase=G?.discarding==="player" ? "player" : (G?.matchPhase||G?.currentTurn||"player");
  phaseRoot.querySelectorAll("[data-phase]").forEach(step=>{
    step.classList.toggle("active",step.dataset.phase===activePhase);
  });
}

function render(){
  if(typeof renderBlitzHud==="function")renderBlitzHud();
  document.getElementById("game")?.classList.toggle("allstar-match",G?.mode==="challenge");
  renderChallengeMatchHud();
  updateTagButton();
  updateMatchPhaseDisplay();
  document.getElementById("roundNum").textContent=G.round||1;
  const turnLabel=G.discarding==="player"
    ?"DÉFAUSSE"
    :G.mode==="online"
      ?(G.currentTurn==="player"?"A VOUS":"ADVERSAIRE")
      :G.currentTurn==="player"?"TOUR JOUEUR":G.currentTurn==="ai"?"TOUR IA":"MAIN EVENT";
  const roundBox=document.querySelector(".round-box");
  const statDisplay=document.getElementById("statDisplay");
  if(roundBox){
    roundBox.classList.toggle("online-own-turn",G.mode==="online"&&G.currentTurn==="player"&&!G.over);
    roundBox.classList.toggle("online-opponent-turn",G.mode==="online"&&G.currentTurn==="ai"&&!G.over);
  }
  if(statDisplay)statDisplay.textContent=G.stat?G.stat.toUpperCase():turnLabel;

  document.getElementById("enemyDeck").textContent=G.ai.deck.length;
  document.getElementById("enemyGrave").textContent=G.ai.grave.length;
  document.getElementById("playerDeck").textContent=G.player.deck.length;
  document.getElementById("playerGrave").textContent=G.player.grave.length;

  document.getElementById("enemyHand").innerHTML=Array.from({length:G.ai.hand.length}).map(()=>`<div class="card-back"></div>`).join("");
  applyCardSleeves();
  const playerHand=document.getElementById("playerHand");
  playerHand.classList.toggle("discarding",G.discarding==="player");
  const discardPrompt=document.getElementById("discardPrompt");
  const discardPromptText=document.getElementById("discardPromptText");
  const playerVestiaire=document.querySelector(".player-vestiaire-pile");
  const discardCount=Math.max(0,G.player.hand.length-MAX_HAND_SIZE);
  discardPrompt?.classList.toggle("active",G.discarding==="player");
  playerVestiaire?.classList.toggle("discard-target",G.discarding==="player");
  if(discardPromptText&&G.discarding==="player"){
    discardPromptText.textContent=`Choisis ${discardCount} carte${discardCount>1?"s":""} dans ta main. Elle sera envoyée au Vestiaire.`;
  }
  playerHand.innerHTML=G.player.hand.map((c,i)=>{
    const click=G.discarding==="player" ? `discardPlayerCard(${i})` : `playPlayer(${i})`;
    return cardHTML(c,`onclick="${click}" onmouseenter="previewCard('${c.id}')"`,c.id);
  }).join("");

  setZone("playerCat",G.player.cat?.card,"CATCHEUR");
  setZone("playerMan",G.player.man,"BONUS");
  setZone("playerObj",G.player.obj,"OBJET");
  setZone("enemyCat",G.ai.cat?.card,"CATCHEUR");
  setZone("enemyMan",G.ai.man,"BONUS");
  setZone("enemyObj",G.ai.obj,"OBJET");
  queueOnlineSnapshotPublish();
}

function setZone(id,c,label){document.getElementById(id).innerHTML=c?cardHTML(c,`onmouseenter="previewCard('${c.id}')"`,c.id):`<div class="slot-empty">${label}</div>`}

function findCardById(id){
  const pools=[G.player.hand,G.ai.hand,G.player.grave,G.ai.grave];
  for(const p of pools){const f=p.find(c=>c.id===id);if(f)return f}
  for(const side of [G.player,G.ai]){
    for(const k of["cat","man","obj"]){
      const item=side[k];
      const card=item?.card||item;
      if(card?.id===id)return card;
    }
  }
  return null;
}

function findCardStateById(id){
  if(!G)return null;
  for(const owner of [G.player,G.ai]){
    if(owner.cat?.card?.id===id)return {owner,state:owner.cat};
  }
  return null;
}

function previewEffectStrip(c){
  const found=findCardStateById(c.id);
  if(!found)return "";
  const {owner,state:s}=found;
  const items=[];

  STATS.forEach(stat=>{
    const value=score(s,stat)-Number(s.card?.stats?.[stat]||0);
    if(value)items.push({label:`${value>0?"+":""}${value} ${stat}`,kind:value>0?"buff":"malus"});
  });

  if(s.save)items.push({label:"Sauvetage",kind:"block"});
  if(owner.pinShield)items.push({label:`Protection -${owner.pinShield}`,kind:"block"});
  const dieBonus=hasWrestlerDieEffect(owner)?wrestlerDieBonus(owner):0;
  if(dieBonus)items.push({label:`Dé du catcheur ${dieBonus>0?"+":""}${dieBonus}`,kind:dieBonus>0?"buff":"malus"});
  if(owner.obj&&owner.objTurnsRemaining>1)items.push({label:`Durée : ${owner.objTurnsRemaining} tours`,kind:"special"});
  const ability=wrestlerAbility(s);
  if(ability==="pinBonus")items.push({label:"Tombé +20",kind:"pin"});
  if((ability==="sameStatNext"||ability==="sameStatNextFixed")&&G.lockedStat)items.push({label:`${G.lockedStat} verrouillée`,kind:"special"});
  const fieldEffect=persistentFieldEffectLabel(s);
  if(fieldEffect)items.push({label:`Terrain : ${fieldEffect}`,kind:"special"});
  const openingEffect=openingRoundEffectLabel(s);
  if(openingEffect){
    const timing=isMatchRoundOneAbility(ability)?"Round 1":"Premier round";
    items.push({label:`${timing} : ${openingEffect}`,kind:"buff"});
  }

  if(!items.length)return "";
  return `<div class="preview-effect-strip"><div class="preview-effect-head"><span>Effets actifs</span><b>${items.length}</b></div><div class="preview-effect-list">${items.map(item=>`<span class="preview-effect-chip effect-${item.kind}">${escapeHtml(item.label)}</span>`).join("")}</div></div>`;
}

function previewCard(id){
  const c=findCardById(id);
  if(!c)return;
  document.getElementById("preview").innerHTML=`<div class="preview-title">Carte survolée</div>${cardHTML(c,"",c.id)}`;
  const effects=document.getElementById("previewEffects");
  if(effects)effects.innerHTML=previewEffectStrip(c);
}

function showPileViewer(side="player"){
  if(!G)return;
  const player=side==="ai" ? G.ai : G.player;
  const cards=player?.grave || [];
  const overlay=document.getElementById("pileViewerOverlay");
  const title=document.getElementById("pileViewerTitle");
  const count=document.getElementById("pileViewerCount");
  const grid=document.getElementById("pileViewerGrid");
  if(!overlay || !title || !count || !grid)return;
  title.textContent=side==="ai" ? "Vestiaire adverse" : "Vestiaire joueur";
  count.textContent=cards.length+" carte"+(cards.length>1?"s":"");
  grid.innerHTML=cards.length
    ? cards.map(c=>`<div class="pile-viewer-card" onmouseenter="previewCard('${escapeAttr(c.id)}')">${cardHTML(c,"",c.id)}</div>`).join("")
    : `<div class="pile-viewer-empty">Aucune carte au vestiaire.</div>`;
  overlay.classList.add("active");
}

function closePileViewer(){
  document.getElementById("pileViewerOverlay")?.classList.remove("active");
}

const REFRESHED_RENDER_ART=new Set([
  "assets/card_renders/legende_catcheurs_black_sam.png",
  "assets/card_renders/legende_catcheurs_drix.png",
  "assets/card_renders/legende_catcheurs_ethan_riley.png",
  "assets/card_renders/legende_catcheurs_maxime_cuadrado.png",
  "assets/card_renders/legende_catcheurs_nilsn.png",
  "assets/card_renders/rare_catcheurs_angelo_folena.png",
  "assets/card_renders/rare_catcheurs_black_sam.png",
  "assets/card_renders/rare_catcheurs_drix.png",
  "assets/card_renders/rare_catcheurs_ethan_riley.png",
  "assets/card_renders/rare_catcheurs_maxime_cuadrado.png",
  "assets/card_renders/rare_catcheurs_nilsn.png",
  "assets/card_renders/rare_catcheurs_paul_meunier.png",
  "assets/card_renders/standard_catcheurs_angelo_folena.png",
  "assets/card_renders/standard_catcheurs_black_sam.png",
  "assets/card_renders/standard_catcheurs_drix.png",
  "assets/card_renders/standard_catcheurs_ethan_riley.png",
  "assets/card_renders/standard_catcheurs_jey_kill.png",
  "assets/card_renders/standard_catcheurs_luke_kane.png",
  "assets/card_renders/standard_catcheurs_maxime_cuadrado.png",
  "assets/card_renders/standard_catcheurs_nilsn.png",
  "assets/card_renders/standard_catcheurs_nocif.png",
  "assets/card_renders/standard_catcheurs_paul_meunier.png"
]);

function renderArtSrc(path){
  const src=String(path||"");
  if(src==="assets/card_renders/rare_objets_poubelle.png")return `${src}?art=poubelle-standard-20261116`;
  if(src==="assets/card_renders/rare_catcheurs_john_gage.png")return `${src}?art=john-gage-photo-20261116`;
  if(src==="assets/card_renders/rare_objets_masque_halloween.png")return `${src}?art=mask-final-format-1`;
  return REFRESHED_RENDER_ART.has(src) ? `${src}?art=0212-refresh-1` : src;
}

function confirmMobileHandCard(id){
  const index=G?.player?.hand?.findIndex(card=>card.id===id)??-1;
  if(index<0)return;
  if(G.discarding==="player")discardPlayerCard(index);
  else playPlayer(index);
}
function cardHTML(c,attrs="",id=""){
  attrs=`data-card-id="${escapeAttr(c.id||id||"")}" ${attrs}`;
  const effectOverlay=effectOverlayHTML(c);
  if(c.renderArt){
    const christmasFoil=c.exclusiveEvent==="noel_2026"&&c.rarity==="Legende";
    return `<div class="game-card rendered ${String(c.type||"").toLowerCase()} ${String(c.rarity||"").toLowerCase()}" ${attrs}>
      <img class="full-card-art" src="${renderArtSrc(c.renderArt)}" alt="${c.name}" onerror="this.closest('.game-card')?.classList.add('render-fallback');this.remove()">
      ${christmasFoil?'<span class="christmas-card-foil" aria-hidden="true"></span>':""}
      <div class="render-card-fallback">
        <b>${c.name}</b>
        <span>${displayCardType(c.type)} - ${c.rarity||"Standard"}</span>
      </div>
      ${effectOverlay}
    </div>`;
  }
  const cls=c.type.toLowerCase();
  const stats=c.stats?`<div class="card-stats"><span>FOR ${c.stats.Force}</span><span>VIT ${c.stats.Vitesse}</span><span>TEC ${c.stats.Technique}</span><span>CHA ${c.stats.Charisme}</span></div>`:"";
  const art=c.art?`<img src="${c.art}" alt="">`:"";
  return `<div class="game-card ${cls} ${String(c.rarity||"").toLowerCase()}" ${attrs}><div class="card-type">${displayCardType(c.type)}</div><div class="card-art ${c.art?"has-photo":""}">${art}</div><div class="card-name">${c.name}</div>${stats}<div class="card-effect">${displayEffectText(c.effect)}</div><div class="card-star">★</div>${effectOverlay}</div>`;
}

function escapeRegExp(value){
  return String(value).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
}

function uppercaseJournalCardNames(txt){
  const names=[...new Set(CARD_DATA.map(card=>card.name).filter(Boolean))]
    .sort((a,b)=>b.length-a.length);
  let out=String(txt);
  for(const name of names){
    const pattern=new RegExp(`(^|[^\\p{L}\\p{N}])(${escapeRegExp(name)})(?=$|[^\\p{L}\\p{N}])`,"giu");
    out=out.replace(pattern,(match,prefix,found)=>`${prefix}${found.toLocaleUpperCase("fr-FR")}`);
  }
  return out;
}

function log(txt){
  const l=document.getElementById("log");
  l.innerHTML+=`<p>${uppercaseJournalCardNames(txt)}</p>`;
  l.scrollTop=l.scrollHeight;
}

function showRound(){
  const ov=document.getElementById("roundOverlay");
  document.getElementById("roundText").textContent=(G.mode==="blitz"?"MANCHE ":"ROUND ")+G.round;
  ov.classList.add("active");
  setTimeout(()=>ov.classList.remove("active"),1150);
}

function rollRoundStat(){
  const techniqueSource=[G.player,G.ai].map(p=>p.cat).find(s=>s&&wrestlerAbility(s)==="techniqueWheel75");
  if(techniqueSource&&Math.random()<.75){
    log(`[EFFET] ${techniqueSource.card.name} influence la roulette : Technique.`);
    showEffectFeedback(techniqueSource.card,techniqueSource.card.name,"Roulette : Technique","special",2200);
    return "Technique";
  }
  const forcedStatWeights={
    speedWheel25:{stat:"Vitesse",chance:.25},
    speedWheel50:{stat:"Vitesse",chance:.5},
    forceWheel50:{stat:"Force",chance:.5}
  };
  const active=[G.player,G.ai]
    .map(p=>p.cat)
    .filter(s=>s&&isFirstRoundForWrestler(s)&&forcedStatWeights[wrestlerAbility(s)]);
  const best=active.sort((a,b)=>forcedStatWeights[wrestlerAbility(b)].chance-forcedStatWeights[wrestlerAbility(a)].chance)[0];
  const forced=best&&forcedStatWeights[wrestlerAbility(best)];
  if(forced&&Math.random()<forced.chance){
    log(`[EFFET] ${best.card.name} influence la roulette : ${forced.stat}.`);
    showEffectFeedback(best.card,best.card.name,`Roulette : ${forced.stat}`,"special",2200);
    return forced.stat;
  }
  return STATS[Math.floor(Math.random()*4)];
}

function chooseRoundStat(){
  if(G.lockedStat){
    const stat=G.lockedStat;
    G.lockedStat=null;
    return stat;
  }
  return rollRoundStat();
}

function getRoundReroller(){
  return [G.player,G.ai].find(p=>(wrestlerAbility(p.cat)==="rerollStat"||p.man?.ability==="rerollStat")&&!p.rerollUsed);
}

function rerollRoundStatFor(reroller,currentStat){
  const source=reroller.man?.ability==="rerollStat" ? reroller.man : reroller.cat.card;
  reroller.rerollUsed=true;
  const nextStat=rollRoundStat();
  G.stat=nextStat;
  markOnlineDirty();
  log(`[EFFET] ${source.name} : relance la roulette (${currentStat} -> ${nextStat}).`);
  showEffectFeedback(source,source.name,`Roulette : ${currentStat} -> ${nextStat}`,"special",2200);
  return nextStat;
}

function wheelRerollerForOnlineEvent(event){
  const side=onlineSlotToLocalSide(event?.ownerSlot);
  return side==="player"?G.player:G.ai;
}

function requestOnlineWheelRerollChoice(event){
  if(!isOnlineMatch()||!event?.id||G.wheelRerollEvent?.id!==event.id||G.wheelRerollEvent.status!=="pending")return;
  const reroller=wheelRerollerForOnlineEvent(event);
  if(reroller?.side!=="player")return;
  if(event.kind==="hand-discard")return requestChosenHandDiscardDialog(event);
  if(event.kind==="die-stat")return requestOnlineDieStatChoice(event);
  const source=reroller.man?.ability==="rerollStat"?reroller.man:reroller.cat?.card;
  const overlay=document.getElementById("wheelOverlay");
  const actions=document.getElementById("wheelRerollActions");
  const rerollButton=document.getElementById("wheelRerollButton");
  const keepButton=document.getElementById("wheelKeepButton");
  const sub=document.getElementById("wheelSubText");
  if(!overlay||!actions||!rerollButton||!keepButton||!source)return;
  onlineRemoteWheelHoldOpen=true;
  overlay.classList.add("active");
  actions.classList.add("active");
  if(sub)sub.textContent=`${source.name} peut relancer la roulette.`;
  keepButton.textContent="Conserver";
  const token=beginOnlineChoice("wheel-reroll");
  const submit=async choice=>{
    if(onlineWheelRerollSubmitting)return;
    onlineWheelRerollSubmitting=true;
    rerollButton.disabled=true;
    keepButton.disabled=true;
    endOnlineChoice(token);
    try{
      if(typeof window.submitOnlineWheelRerollChoice!=="function")throw new Error("Service de relance en ligne indisponible.");
      const room=await window.submitOnlineWheelRerollChoice(event.id,choice);
      const resolved=room?.matchState?.wheelRerollEvent;
      if(resolved)G.wheelRerollEvent=resolved;
      actions.classList.remove("active");
      if(sub)sub.textContent="Choix enregistré. Résolution en cours...";
    }catch(error){
      console.error("[MULTI] Choix de relance impossible",error);
      showSystemToast(error?.message||"Synchronisation de la roulette interrompue.");
      rerollButton.disabled=false;
      keepButton.disabled=false;
    }finally{
      onlineWheelRerollSubmitting=false;
    }
  };
  rerollButton.disabled=false;
  keepButton.disabled=false;
  rerollButton.onclick=()=>submit("reroll");
  keepButton.onclick=()=>submit("keep");
}

function resumeOnlineWheelReroll(event){
  if(!isOnlineMatch()||!event?.id||event.status!=="resolved"||G.wheelRerollEvent?.id!==event.id)return;
  if(event.kind==="hand-discard"){
    finishChosenHandDiscard(event,event.choice);publishOnlineSnapshotNow();return;
  }
  if(event.kind==="die-stat"){
    if(!STATS.includes(event.choice))return;
    G.wheelRerollEvent={...event,nextStat:event.choice};
    G.matchPhase="roulette";
    log(`[EFFET] ${event.sourceName} choisit ${event.choice} grâce au dé (${event.result}).`);
    showWheelCore(()=>duel(),{forcedStat:event.choice});
    return;
  }
  const reroller=wheelRerollerForOnlineEvent(event);
  const source=reroller?.man?.ability==="rerollStat"?reroller.man:reroller?.cat?.card;
  if(!reroller||!source)return;
  if(event.choice==="reroll"){
    const next=rerollRoundStatFor(reroller,event.currentStat||G.stat);
    G.wheelRerollEvent={...event,nextStat:next};
    G.matchPhase="roulette";
    showWheelCore(()=>duel(),{forcedStat:next,allowReroll:false});
    return;
  }
  log(`[EFFET] ${source.name} : relance conservée.`);
  markOnlineDirty();
  render();
  setTimeout(()=>{
    closeWheelOverlayVisual();
    duel();
    publishOnlineSnapshotNow();
  },800);
}

function resolveRoundRpsAll1(done){
  const candidates=[G.player,G.ai].filter(owner=>
    owner.cat&&
    wrestlerAbility(owner.cat)==="roundRpsAll1"&&
    owner.cat.hediSilverRpsUsedRound!==G.round
  );
  const choices=["Pierre","Feuille","Ciseaux"];
  const resolveNext=()=>{
    const owner=candidates.shift();
    if(!owner){
      done();
      return;
    }
    const wrestler=owner.cat;
    wrestler.hediSilverRpsUsedRound=G.round;
    requestEffectChoice({
      title:`${wrestler.card.name} · Pierre-feuille-ciseaux`,
      text:owner.side==="player"
        ? "Choisissez votre signe. L'adversaire joue simultanément."
        : "Choisissez votre signe face à Hedi Silver.",
      choices:choices.map(choice=>({label:choice,value:choice})),
      onChoose:playerChoice=>{
        const aiChoice=choices[Math.floor(Math.random()*choices.length)];
        const result=rpsWinner(playerChoice,aiChoice);
        const ownerWon=owner.side==="player" ? result==="player" : result==="ai";
        const verdict=result==="tie" ? "Égalité" : ownerWon ? `${wrestler.card.name} gagne` : `${wrestler.card.name} perd`;
        if(ownerWon){
          addAllStats(wrestler,1);
          wrestler.hediSilverRpsBonus=1;
          wrestler.hediSilverRpsBonusRound=G.round;
        }
        log(`[EFFET] ${wrestler.card.name} : ${playerChoice} contre ${aiChoice} — ${verdict}${ownerWon?", +1 partout pour ce round":""}.`);
        showEffectFeedback(
          wrestler.card,
          wrestler.card.name,
          `${playerChoice} contre ${aiChoice} · ${ownerWon?"+1 partout":verdict}`,
          ownerWon?"buff":"special",
          2400
        );
        markOnlineDirty();
        render();
        setTimeout(resolveNext,350);
      }
    });
  };
  resolveNext();
}

function roundDieStatContender(){
  const contenders=[];
  for(const owner of [G.player,G.ai]){
    const cat=owner.cat;
    if(wrestlerAbility(cat)==="noelBlackSamDie"&&cat.effectDie?.round!==G.round){
      const die=rollWrestlerEffectDie(owner,"christmas");
      const message="Dé : "+die.result+" · +"+(die.result>=4?2:1)+" Force et Charisme";
      log("[DÉ] "+cat.card.name+" · "+message);
      showEffectFeedback(cat.card,cat.card.name,message,"buff",2400);
    }
    if(wrestlerAbility(cat)!=="roundDieChooseStat"||cat.statDieRound===G.round)continue;
    cat.statDieRound=G.round;
    const die=rollWrestlerEffectDie(owner,"choose-stat");
    log(`[DÉ] ${cat.card.name} : ${die.base}${die.bonus?`${die.bonus>0?"+":""}${die.bonus}`:""} = ${die.result}${die.result>=5?", choix de statistique disponible":", roulette normale"}.`);
    showEffectFeedback(cat.card,cat.card.name,`Dé : ${die.result}${die.bonus?` (${die.base}${die.bonus>0?"+":""}${die.bonus})`:""}`,"special",2400);
    if(die.result>=5)contenders.push({owner,result:die.result});
  }
  contenders.sort((a,b)=>b.result-a.result);
  if(contenders.length>1&&contenders[0].result===contenders[1].result){
    log("[DÉ] Ultima Sombra : égalité des dés réussis, la roulette décide.");
    return null;
  }
  return contenders[0]||null;
}

function resolveRoundDieStatChoice(done){
  const contender=roundDieStatContender();
  if(!contender){done(null);return;}
  const {owner,result}=contender;
  const apply=stat=>{
    if(!STATS.includes(stat))return;
    log(`[EFFET] ${owner.cat.card.name} choisit ${stat} grâce au dé (${result}).`);
    markOnlineDirty();done(stat);
  };
  if(owner.side==="player"){
    requestEffectChoice({title:owner.cat.card.name,text:`Dé : ${result}. Choisissez la statistique de ce duel.`,choices:STATS.map(stat=>({label:stat,value:stat})),onlineKind:"die-stat",onChoose:apply});
  }else if(isOnlineMatch()){
    const ctx=onlineContext();
    G.stat=null;
    G.wheelRerollEvent={id:`${G.matchOptions?.onlineMatchId||ctx.roomCode}:${G.round}:die-stat:${Date.now()}`,kind:"die-stat",round:G.round,status:"pending",ownerSlot:localSideToOnlineSlot(owner.side),resolverSlot:ctx.playerSlot,sourceName:owner.cat.card.name,result};
    G.matchPhase="die-choice";
    markOnlineDirty();render();publishOnlineSnapshotNow();
  }else{
    const opponent=owner.side==="player"?G.ai:G.player;
    const best=[...STATS].sort((a,b)=>(score(owner.cat,b)-score(opponent.cat,b))-(score(owner.cat,a)-score(opponent.cat,a)))[0];
    apply(best);
  }
}

function requestOnlineDieStatChoice(event){
  requestEffectChoice({title:event.sourceName,text:`Dé : ${event.result}. Choisissez la statistique de ce duel.`,choices:STATS.map(stat=>({label:stat,value:stat})),onlineKind:"die-stat-remote",publishOnChoose:false,onChoose:async stat=>{
    if(onlineWheelRerollSubmitting||G?.wheelRerollEvent?.id!==event.id||G.wheelRerollEvent.status!=="pending")return;
    onlineWheelRerollSubmitting=true;
    const token=beginOnlineChoice("die-stat-submit");
    try{
      const room=await window.submitOnlineWheelRerollChoice(event.id,stat);
      if(G?.wheelRerollEvent?.id===event.id&&room?.matchState?.wheelRerollEvent)G.wheelRerollEvent=room.matchState.wheelRerollEvent;
    }catch(error){
      showSystemToast(error?.message||"Le choix n’a pas pu être envoyé.");
      if(G?.wheelRerollEvent?.id===event.id&&G.wheelRerollEvent.status==="pending")setTimeout(()=>requestOnlineDieStatChoice(event),100);
    }finally{
      onlineWheelRerollSubmitting=false;endOnlineChoice(token);
      const deferred=deferredOnlineRoomSnapshot;deferredOnlineRoomSnapshot=null;
      if(deferred)applyOnlineRoomSnapshot(deferred.room,deferred.playerSlot);
    }
  }});
}

function showWheel(cb){
  resolveRoundRpsAll1(()=>resolveRoundDieStatChoice(stat=>showWheelCore(cb,{forcedStat:stat})));
}

function showWheelCore(cb,{forcedStat=null,allowReroll=true}={}){
  const ov=document.getElementById("wheelOverlay"),t=document.getElementById("wheelText");
  const splash=ov?.querySelector(".wheel-splash");
  const wheel=ov?.querySelector(".wheel");
  const sub=document.getElementById("wheelSubText");
  const rerollActions=document.getElementById("wheelRerollActions");
  const rerollButton=document.getElementById("wheelRerollButton");
  const keepButton=document.getElementById("wheelKeepButton");
  const statWasLocked=Boolean(G.lockedStat);
  if(forcedStat)G.lockedStat=null;
  let finalStat=forcedStat||chooseRoundStat();
  const autoReroller=!forcedStat&&!statWasLocked?[G.player,G.ai].map(p=>p.cat).find(s=>s&&wrestlerAbility(s)==="wheelAutoReroll20"):null;
  if(autoReroller&&Math.random()<.2){
    const previous=finalStat;
    finalStat=rollRoundStat();
    log(`[EFFET] ${autoReroller.card.name} relance automatiquement la roulette (${previous} -> ${finalStat}).`);
    showEffectFeedback(autoReroller.card,autoReroller.card.name,`Roulette : ${previous} -> ${finalStat}`,"special",2200);
  }
  const statAngles={Force:0,Vitesse:270,Technique:180,Charisme:90};
  G.stat=finalStat;
  markOnlineDirty();
  rerollActions?.classList.remove("active");
  if(rerollButton)rerollButton.onclick=null;
  if(keepButton){keepButton.onclick=null;keepButton.textContent="Conserver";}
  splash?.classList.remove("stat-force","stat-vitesse","stat-technique","stat-charisme");
  if(sub)sub.textContent="La stat du duel va tomber.";
  ov?.classList.add("active");
  const resetWheel=()=>{
    if(!wheel)return;
    wheel.classList.remove("spinning","settling");
    wheel.style.animation="none";
    wheel.style.transition="none";
    wheel.style.transform="rotate(0deg)";
    wheel.getBoundingClientRect();
  };
  const closeWheel=()=>{
    closeWheelOverlayVisual();
    cb();
  };
  const spinTo=(targetStat,onDone)=>{
    resetWheel();
    const targetAngle=(10+Math.floor(Math.random()*3))*360+(statAngles[targetStat]||0);
    if(wheel){
      wheel.getBoundingClientRect();
      requestAnimationFrame(()=>{
        wheel.classList.add("spinning");
        wheel.style.transition="transform 1.95s cubic-bezier(.12,.72,.18,1)";
        wheel.style.transform=`rotate(${targetAngle}deg)`;
      });
    }
    render();
    let i=0;
    const spin=setInterval(()=>{
      const stat=STATS[i++%4];
      t.textContent=stat.toUpperCase();
      splash?.classList.remove("stat-force","stat-vitesse","stat-technique","stat-charisme");
      splash?.classList.add(`stat-${stat.toLowerCase()}`);
    },95);
    setTimeout(()=>{
      clearInterval(spin);
      if(wheel){
        wheel.classList.remove("spinning");
        wheel.classList.add("settling");
        wheel.style.transform=`rotate(${targetAngle}deg)`;
      }
    splash?.classList.remove("stat-force","stat-vitesse","stat-technique","stat-charisme");
    splash?.classList.add(`stat-${G.stat.toLowerCase()}`);
    t.textContent=G.stat.toUpperCase()+" !";
    if(sub)sub.textContent=`Duel en ${G.stat}.`;
    G.matchPhase="duel";
    render();
      onDone?.();
    },1750);
  };
  const resolveRerollChoice=()=>{
    if(!allowReroll){
      setTimeout(closeWheel,1500);
      return;
    }
    const reroller=getRoundReroller();
    if(!reroller){
      setTimeout(closeWheel,1500);
      return;
    }
    const source=reroller.man?.ability==="rerollStat" ? reroller.man : reroller.cat.card;
    if(reroller.side==="player"){
      const onlineToken=beginOnlineChoice("reroll");
      rerollActions?.classList.add("active");
      if(sub)sub.textContent=`${source.name} peut relancer la roulette.`;
      if(keepButton)keepButton.textContent="Conserver";
      if(rerollButton)rerollButton.onclick=()=>{
        rerollActions?.classList.remove("active");
        endOnlineChoice(onlineToken);
        const next=rerollRoundStatFor(reroller,G.stat);
        publishResolvedOnlineChoice();
        spinTo(next,()=>setTimeout(closeWheel,1300));
      };
      if(keepButton)keepButton.onclick=()=>{
        rerollActions?.classList.remove("active");
        endOnlineChoice(onlineToken);
        log(`[EFFET] ${source.name} : relance conservée.`);
        markOnlineDirty();
        publishResolvedOnlineChoice();
        setTimeout(closeWheel,800);
      };
      return;
      }
    if(isOnlineMatch()){
      const ctx=onlineContext();
      const ownerSlot=localSideToOnlineSlot(reroller.side);
      G.wheelRerollEvent={
        id:`${G.matchOptions?.onlineMatchId||ctx.roomCode}:${G.round}:reroll:${Date.now()}`,
        status:"pending",
        ownerSlot,
        resolverSlot:ctx.playerSlot,
        sourceName:source.name,
        currentStat:G.stat
      };
      G.matchPhase="reroll";
      onlineLastWheelSpinId=`${G.round}:${G.stat}:${G.turnsTaken}`;
      markOnlineDirty();
      render();
      publishOnlineSnapshotNow();
      return;
    }
    setTimeout(()=>{
      const next=rerollRoundStatFor(reroller,G.stat);
      spinTo(next,()=>setTimeout(closeWheel,1300));
    },900);
  };
  spinTo(finalStat,resolveRerollChoice);
}

let onlineLastWheelSpinId=null;
let onlineRemoteWheelHoldOpen=false;

function closeWheelOverlayVisual(){
  const overlay=document.getElementById("wheelOverlay");
  const actions=document.getElementById("wheelRerollActions");
  const wheel=overlay?.querySelector(".wheel");
  overlay?.classList.remove("active");
  actions?.classList.remove("active");
  onlineRemoteWheelHoldOpen=false;
  if(wheel){
    wheel.classList.remove("spinning","settling");
    wheel.style.animation="";
    wheel.style.transition="";
    wheel.style.transform="";
  }
}

function showRemoteWheel(finalStat,{keepOpen=false}={}){
  const ov=document.getElementById("wheelOverlay"),t=document.getElementById("wheelText");
  const splash=ov?.querySelector(".wheel-splash");
  const wheel=ov?.querySelector(".wheel");
  const sub=document.getElementById("wheelSubText");
  const rerollActions=document.getElementById("wheelRerollActions");
  const statAngles={Force:0,Vitesse:270,Technique:180,Charisme:90};
  if(!ov||!t)return;
  onlineRemoteWheelHoldOpen=keepOpen;
  rerollActions?.classList.remove("active");
  splash?.classList.remove("stat-force","stat-vitesse","stat-technique","stat-charisme");
  if(sub)sub.textContent="La stat du duel va tomber.";
  ov.classList.add("active");
  if(wheel){
    wheel.classList.remove("spinning","settling");
    wheel.style.animation="none";
    wheel.style.transition="none";
    wheel.style.transform="rotate(0deg)";
    wheel.getBoundingClientRect();
    wheel.style.animation="";
    wheel.style.transition="transform 1.95s cubic-bezier(.12,.72,.18,1)";
    const targetAngle=(10+Math.floor(Math.random()*3))*360+(statAngles[finalStat]||0);
    requestAnimationFrame(()=>{
      wheel.classList.add("spinning");
      wheel.style.transform=`rotate(${targetAngle}deg)`;
    });
  }
  let i=0;
  const spin=setInterval(()=>{
    const stat=STATS[i++%4];
    t.textContent=stat.toUpperCase();
    splash?.classList.remove("stat-force","stat-vitesse","stat-technique","stat-charisme");
    splash?.classList.add(`stat-${stat.toLowerCase()}`);
  },95);
  setTimeout(()=>{
    clearInterval(spin);
    if(wheel)wheel.classList.remove("spinning");
    splash?.classList.remove("stat-force","stat-vitesse","stat-technique","stat-charisme");
    splash?.classList.add(`stat-${String(finalStat).toLowerCase()}`);
    t.textContent=String(finalStat).toUpperCase()+" !";
    if(sub)sub.textContent=`Duel en ${finalStat}.`;
    setTimeout(()=>{
      if(!onlineRemoteWheelHoldOpen)closeWheelOverlayVisual();
    },1500);
  },1750);
}

function showOnlineFinalResult(){
  const ov=document.getElementById("pinOverlay");
  const count=document.getElementById("pinCount");
  const msg=document.getElementById("pinMessage");
  const sub=document.getElementById("pinSub");
  const actions=document.getElementById("pinActions");
  const replayButton=document.getElementById("pinReplayButton");
  const nextButton=document.getElementById("careerNextButton");
  if(!ov||!count||!msg||!sub||!actions)return;
  const playerWon=G.winner==="player";
  ov.classList.add("active");
  count.textContent="3 !";
  msg.textContent=playerWon?"GAGNE !":"PERDU !";
  msg.style.color=playerWon?"#55e879":"#ff5b63";
  sub.textContent=playerWon?"Victoire en ligne.":"Défaite en ligne.";
  if(nextButton){
    nextButton.hidden=true;
    nextButton.disabled=true;
    nextButton.style.display="none";
  }
  if(replayButton){
    replayButton.hidden=true;
    replayButton.disabled=true;
    replayButton.style.display="none";
  }
  actions.classList.add("active");
}

function showPin(name,success,chance,roll,winnerSide=null,{visualOnly=false}={}){
  const ov=document.getElementById("pinOverlay"),count=document.getElementById("pinCount"),msg=document.getElementById("pinMessage"),sub=document.getElementById("pinSub"),actions=document.getElementById("pinActions");
  const nextButton=document.getElementById("careerNextButton");
  const replayButton=document.getElementById("pinReplayButton");
  ov.classList.add("active");
  actions.classList.remove("active");
  if(nextButton){
    nextButton.hidden=true;
    nextButton.disabled=true;
    nextButton.style.display="none";
  }
  if(replayButton){
    replayButton.hidden=false;
    replayButton.disabled=false;
    replayButton.style.display="inline-flex";
  }
  msg.textContent="";
  sub.textContent=`Chance ${chance}% · tirage ${roll}`;

  let steps,final,finalSub;
  if(success){
    steps=chance>=85?["1","2","2,99 !","3 !!!"]:["1","2","3 !"];
    final=`${name} a gagné !`;
    finalSub=chance>=85?"LE PUBLIC EST EN FEU !":"Victoire par tombé !";
  }else{
    if(chance<50){steps=["1"];final="DÉGAGEMENT !";finalSub="Le match continue."}
    else if(chance<85){steps=["1","2"];final="DÉGAGEMENT !";finalSub="Quel match !"}
    else{steps=["1","2","2,99 !"];final="DÉGAGEMENT !";finalSub="La foule explose !"}
  }

  let i=0;
  count.textContent=steps[0];
  playSound("tombe");
  const timer=setInterval(()=>{
    i++;
    if(i<steps.length){
      count.textContent=steps[i];
      playSound("tombe");
    }
    else{
      clearInterval(timer);
      msg.textContent=final;
      sub.textContent=finalSub;
      if(success){
        if(visualOnly){
          if(G.mode==="online"&&G.over)showOnlineFinalResult();
          return;
        }
        if(G.mode==="challenge"&&G.challenge){
          handleChallengePinSuccess(winnerSide);
          return;
        }
        G.over=true;
        G.winner=winnerSide||null;
        markOnlineDirty();
        queueOnlineSnapshotPublish();
        const playerWon=winnerSide==="player";
        if(G.mode==="online"){
          settleOnlineMatchRewards();
          fadeMusic(playerWon ? "victoire" : "defaite",900);
          showOnlineFinalResult();
          return;
        }
        if(G.mode==="tutorial"){
          log("<b>[TUTORIEL]</b> Match d'entraînement terminé. Aucun crédit, XP ou statistique n'a été modifié.");
          fadeMusic(playerWon ? "victoire" : "defaite",900);
          actions.classList.add("active");
          return;
        }
        awardMatchCredits(playerWon);
        void awardProfileProgress(playerWon,{matchId:profileMatchSettlementId()})
          .then(()=>notifyAccountProgressSaved()).catch(reportCloudSaveFailure);
        if(playerWon&&G.mode==="career"&&Number.isInteger(G.careerIndex)){
          loadPlayerState();
          const opponents=careerOpponents();
          const nextIndex=G.careerIndex+1;
      const lastPlayableIndex=opponents.findLastIndex(opponent=>opponent&&!opponent.missing);
          const nextUnlocked=Math.min(nextIndex,lastPlayableIndex);
          const previousUnlocked=Number(playerState.careerUnlocked)||0;
          playerState.careerUnlocked=Math.max(previousUnlocked,nextUnlocked);
          savePlayerState();
          const unlockedNewOpponent=playerState.careerUnlocked>previousUnlocked;
          if(unlockedNewOpponent){
            void pushCloudSaveNow().catch(()=>{});
          }
          renderCareer();
          if(nextButton&&nextIndex<=lastPlayableIndex){
            nextButton.hidden=false;
            nextButton.disabled=false;
            nextButton.style.display="inline-flex";
            if(unlockedNewOpponent)sub.textContent=`${finalSub} Nouvel adversaire débloqué.`;
          }
        }
        fadeMusic(playerWon ? "victoire" : "defaite",900);
        actions.classList.add("active");
      }else if(visualOnly){
        setTimeout(hidePin,800);
      }else{
        fadeMusic("match",600);
        setTimeout(()=>{hidePin();startRound()},800);
      }
    }
  },760);
}

function hidePin(){
  document.getElementById("pinOverlay").classList.remove("active");
  document.getElementById("pinActions").classList.remove("active");
}

let PLAYER_STORAGE_KEY = "allstarsPlayerV1";
const BOOSTERS = {
  classic: {
    label: "Pack Classique",
    price: 250,
    size: 5,
    weights: { Standard: 70, Rare: 29, Legende: 1 },
    guarantees: { Rare: 1 }
  },
  premium: {
    label: "Pack Premium",
    price: 500,
    size: 5,
    weights: { Standard: 40, Rare: 55, Legende: 5 },
    guarantees: { Rare: 3 }
  },
  champion: {
    label: "Pack Champion",
    price: 1000,
    size: 5,
    weights: { Standard: 0, Rare: 79.9, Legende: 20, Ultime: 0.1 },
    guarantees: { Legende: 1 }
  }
};

const HALLOWEEN_EVENT = {
  id:"halloween_2026",
  label:"Pack Halloween",
  price:666,
  startsAt:Date.parse("2026-10-29T00:00:00+01:00"),
  endsAt:Date.parse("2026-11-20T00:00:00+01:00"),
  exclusives:[
    {key:"rare_catcheurs_ben_damage_halloween",chance:.20},
    {key:"rare_catcheurs_melusine_halloween",chance:.20},
    {key:"legende_catcheurs_black_sam_halloween",chance:.10},
    {key:"legende_catcheurs_hades_halloween",chance:.10},
    {key:"ultime_catcheurs_ultima_sombra_halloween",chance:.01},
    {key:"rare_objets_masque_halloween",chance:.20},
    {key:"rare_managers_r_man_halloween",chance:.20}
  ]
};

function isHalloweenEventActive(now=Date.now()){
  return Number(now)>=HALLOWEEN_EVENT.startsAt&&Number(now)<HALLOWEEN_EVENT.endsAt;
}

function isEventExclusiveCard(card){
  return Boolean(card?.exclusiveEvent);
}

let halloweenBatTimer=null;
let halloweenAnnouncementSeen=false;
let startupRewardsPending=false;
let startupWelcomeRewards=[];
let startupRewardRun=0;
let halloweenAnnouncementCloseAction=null;

function showHalloweenAnnouncement(){
  if(!isHalloweenEventActive()||halloweenAnnouncementSeen||startupRewardsPending)return;
  if(!document.getElementById("menu")?.classList.contains("active"))return;
  try{if(localStorage.getItem("allstarHalloween2026OfficialAnnouncement"))return}catch{}
  const overlay=document.getElementById("halloweenAnnouncement");
  if(overlay)overlay.classList.add("active");
}

function closeHalloweenAnnouncement(){
  document.getElementById("halloweenAnnouncement")?.classList.remove("active");
  halloweenAnnouncementSeen=true;
  try{localStorage.setItem("allstarHalloween2026OfficialAnnouncement","seen")}catch{}
  const next=halloweenAnnouncementCloseAction;
  halloweenAnnouncementCloseAction=null;
  if(next)next();
}

async function presentStartupRewards(){
  const run=++startupRewardRun;
  const extras=startupWelcomeRewards.splice(0);
  const session=accountSaveSession;
  const menu=document.getElementById("menu");
  let gift=null;
  try{
    if(session&&!session.blocked){
      if(menu)menu.inert=true;
      await pushCloudSaveNow();
      clearTimeout(cloudSaveSyncTimer);
      if(session!==accountSaveSession)return;
      const user=await window.AllstarAuthService.getCurrentUser();
      if(user?.uid!==session.uid)return;
      const work=accountSaveChain.catch(()=>{}).then(async()=>{
        if(session!==accountSaveSession)return null;
        const launch=await window.AllstarSaveService.claimMobileLaunchGift(session.uid,CARD_DATA.filter(card=>card.rarity==="Ultime").map(cardKey),session.token);
        if(!session.personalRewardsPending||!window.AllstarSaveService.claimPersonalRewards)return launch;
        const personal=await window.AllstarSaveService.claimPersonalRewards(session.uid,launch?.data?window.AllstarSaveService.progressionToken(launch.data):session.token);
        for(const [id,reward] of Object.entries(personal?.personalRewards||{}))if(reward.status==='granted'&&!reward.presentedAt){
          const card=cardByKey(reward.cardKey);if(card)extras.unshift({cards:[{...card,conversionCredits:reward.conversionCredits||0}],title:'Votre cadeau ALLSTAR',communique:{subtitle:reward.message,items:[{title:'25 000 crédits offerts',label:'Pour vous aider à reconstruire votre deck.'},{title:'Marc Sebire — Ultime',label:'La carte rejoint votre collection.'}]},personalRewardId:id,personalRewardUid:session.uid});
        }
        return launch||{data:personal};
      });
      accountSaveChain=work;
      const reload=work.then(async result=>{
        if(session!==accountSaveSession)return null;
        if(result){
          // The transaction has finished before hydration waits for the save
          // chain. Reload through the normal protected cache path.
          await hydrateCloudSaveForUser(user);
          loadPlayerState();loadDeckState();
        }
        return result;
      });
      session.rewardClaimPromise=reload;
      try{gift=await reload;}finally{delete session.rewardClaimPromise;}
    }
  }catch(error){
    reportCloudSaveFailure(error);
  }finally{
    if(menu)menu.inert=false;
  }
  if(run!==startupRewardRun)return;
  if(accountSaveSession?.blocked||accountSaveSession?.conflict||session&&accountSaveSession?.uid!==session.uid){startupRewardsPending=false;return;}
  const finish=()=>{startupRewardsPending=false;};
  const presentExtras=()=>{
    const next=extras.shift();
    if(!next){finish();return;}
    const reveal=()=>openBooster(next.cards,next.title,next.newCardKeys||new Set(),()=>{if(next.personalRewardId)void window.AllstarSaveService.acknowledgePersonalReward(next.personalRewardUid,next.personalRewardId).catch(()=>{});presentExtras();});
    if(next.communique)showOfficialCommunique(next.communique.subtitle,next.communique.items,reveal);
    else reveal();
  };
  const presentHalloween=()=>{
    startupRewardsPending=false;
    showHalloweenAnnouncement();
    if(document.getElementById("halloweenAnnouncement")?.classList.contains("active")){
      startupRewardsPending=true;
      halloweenAnnouncementCloseAction=presentExtras;
    }else{startupRewardsPending=true;presentExtras();}
  };
  const receipt=gift?.receipt;
  if(receipt&&!receipt.presentedAt){
    const card=cardByKey(receipt.cardKey);
    if(card){
      showOfficialCommunique("ALLSTAR débarque sur téléphone : bienvenue sur le ring !",[
        {title:"5 000 crédits offerts",label:"Ils ont été ajoutés à votre compte."},
        {title:"Une carte Ultime aléatoire offerte",label:"Toutes les Ultimes participent, y compris les événementielles. Priorité à une carte non possédée."},
        {title:"Nouveaux joueurs et anciens joueurs PC",label:"Du 1er novembre 2026 à 20 h (heure de Paris) au 30 novembre inclus. Un seul cadeau par compte, commun au PC et au téléphone."}
      ],()=>openBooster([card],"Votre Ultime offerte",receipt.newCard?new Set([receipt.cardKey]):new Set(),()=>{
        // If acknowledgment fails, the presentation can replay at next login;
        // the account receipt still prevents a second grant.
        void window.AllstarSaveService.acknowledgeMobileLaunchGift(session.uid,receipt.cardKey).catch(()=>{});
        presentHalloween();
      }));
      return;
    }
  }
  presentHalloween();
}

function scheduleHalloweenBats(){
  if(halloweenBatTimer!==null)return;
  const flash=()=>{
    if(!document.body?.classList.contains("halloween-active")){
      halloweenBatTimer=null;
      return;
    }
    if(document.querySelector("#menu.active,#saveScreen.active")){
      document.querySelectorAll(".halloween-bat").forEach(bat=>{
        bat.style.left=`${8+Math.random()*80}%`;
        bat.style.top=`${10+Math.random()*64}%`;
        bat.style.right="auto";
        bat.style.setProperty("--bat-rotation",`${-25+Math.random()*50}deg`);
        bat.classList.remove("bat-flash");
        void bat.offsetWidth;
        bat.classList.add("bat-flash");
      });
    }
    halloweenBatTimer=setTimeout(flash,2400+Math.random()*5200);
  };
  halloweenBatTimer=setTimeout(flash,800+Math.random()*1800);
}

function applyHalloweenTheme(now=Date.now()){
  const active=isHalloweenEventActive(now);
  document.body?.classList.toggle("halloween-active",active);
  document.querySelectorAll(".halloween-cosmetic").forEach(cosmetic=>cosmetic.hidden=!active);
  if(active)scheduleHalloweenBats();
  else{
    clearTimeout(halloweenBatTimer);
    halloweenBatTimer=null;
    document.getElementById("halloweenAnnouncement")?.classList.remove("active");
  }
  return active;
}

const LEVEL_REWARDS = [
  { level:5, type:"ticket", booster:"classic", label:"Booster Classique" },
  { level:10, type:"card", card:"rare_catcheurs_kevin_avanti", label:"Kevin Avanti (Rare)" },
  { level:15, type:"ticket", booster:"classic", label:"Booster Classique" },
  { level:20, type:"ticket", booster:"premium", label:"Booster Premium" },
  { level:25, type:"credits", amount:500, label:"500 credits" },
  { level:30, type:"card", card:"legende_catcheurs_jet_kid", label:"Jet Kid (Legende)" },
  { level:35, type:"ticket", booster:"premium", label:"Booster Premium" },
  { level:40, type:"credits", amount:750, label:"750 credits" },
  { level:45, type:"ticket", booster:"champion", label:"Booster Champion" },
  { level:50, type:"card", card:"legende_catcheurs_baadshah_pehalwan_khan", label:"Baadshah Pehalwan Khan (Legende)" },
  { level:55, type:"ticket", booster:"champion", label:"Booster Champion" },
  { level:60, type:"credits", amount:1000, label:"1000 credits" },
  { level:65, type:"ticket", booster:"champion", label:"Booster Champion" },
  { level:70, type:"ticket", booster:"champion", label:"Booster Champion" },
  { level:75, type:"card", card:"legende_catcheurs_shawn_olsen", label:"Shawn Olsen (Legende)" },
  { level:80, type:"ticket", booster:"champion", label:"Booster Champion" },
  { level:85, type:"credits", amount:1500, label:"1500 credits" },
  { level:90, type:"ticket", booster:"champion", label:"Booster Champion" },
  { level:95, type:"ticket", booster:"champion", label:"Booster Champion" },
  { level:100, type:"card", card:"ultime_catcheurs_tom_la_ruffa", label:"Tom La Ruffa (Ultime)" }
];

const LEVEL_TITLE_REWARDS = [
  { level:5, title:"Rookie" },
  { level:25, title:"Espoir" },
  { level:50, title:"Catcheur confirm\u00e9" },
  { level:100, title:"V\u00e9t\u00e9ran" },
  { level:150, title:"L\u00e9gende vivante" },
  { level:300, title:"ALLSTAR" }
];

const LIMITED_GIFT_CAMPAIGN = {
  id:"milestone_50_players_2026",
  cardKey:"ultime_catcheurs_marc_sebire",
  startsAt:Date.parse("2026-09-01T00:00:00+02:00"),
  endsAt:Date.parse("2026-10-02T00:00:00+02:00"),
  title:"Merci pour les 50 joueurs !"
};

let playerState = {
  sleeveId:"classic",
  cosmeticInventory:{sleeves:{}},
  credits: 0,
  collection: {},
  boosterTickets: {},
  challenge: null,
  starterGranted: false,
  welcomeClaimed: false,
  limitedRewards: {},
  careerUnlocked: 0,
  settledOnlineMatches: {},
  savedAt: 0,
  profileProgress: null,
  loaded: false
};
const pendingOnlineMatchSettlements = new Set();

function starterStandardCards(){
  const standards=CARD_DATA.filter(card=>card.rarity==="Standard");
  const standardWrestlers=standards.filter(card=>card.type==="Catcheur");
  return [
    ...standards,
    ...standardWrestlers.slice(0, Math.max(0, 15-standards.length))
  ].slice(0,15).map(cloneCard);
}

const GUEST_WELCOME_STORAGE_KEY='allstarsGuestWelcomeV1';
function guestWelcomeReceipt(){
  const raw=localStorage.getItem(GUEST_WELCOME_STORAGE_KEY);
  if(!raw)return null;
  const receipt=JSON.parse(raw);
  if(receipt?.schema!==1||!/^[-a-zA-Z0-9]{20,80}$/.test(receipt.sourceId||'')||!Array.isArray(receipt.cards)||receipt.cards.length!==5||receipt.cards.some(key=>!cardByKey(key))||legalDeckKeys([...starterStandardCards().map(cardKey),...receipt.cards]).length!==20)throw new Error('Le pack de départ invité conservé doit être vérifié. Votre sauvegarde a été préservée.');
  return receipt;
}
function generateGuestWelcomeCards(){
  const cards=generateBooster('champion');
  ensureBoosterHasWrestler(cards,'Legende');capBoosterLegendaries(cards,3);
  const keys=starterStandardCards().map(cardKey),accepted=[];
  for(let card of cards){
    const fits=candidate=>candidate.rarity!=='Standard'&&legalDeckKeys([...keys,...accepted.map(cardKey),cardKey(candidate)]).length===keys.length+accepted.length+1;
    if(!fits(card)){
      const candidates=rarityPool('Rare').filter(fits);
      if(!candidates.length)throw new Error('Le pack de départ ne peut pas être préparé.');
      card=cloneCard(randomFrom(candidates));
    }
    accepted.push(card);
  }
  return accepted;
}
function claimGuestWelcomePack(){
  let receipt=guestWelcomeReceipt();
  if(!receipt){
    receipt={schema:1,sourceId:playerState.guestOrigin.id,cards:generateGuestWelcomeCards().map(cardKey),createdAt:Date.now()};
    const raw=JSON.stringify(receipt);localStorage.setItem(GUEST_WELCOME_STORAGE_KEY,raw);
    if(localStorage.getItem(GUEST_WELCOME_STORAGE_KEY)!==raw)throw new Error('Le pack de départ invité ne peut pas être conservé sur cet appareil.');
  }
  // The device keeps the same draw and source ID across a guest reset: no reroll
  // or new transferable source is created by deleting the guest progression.
  playerState.guestOrigin.welcomeCards=[...receipt.cards];
  return receipt.cards.map(key=>cloneCard(cardByKey(key)));
}

function autoDeckFromCollection(){
  const keys=[];
  const perCard={};
  for(const card of CARD_DATA){
    const key=cardKey(card);
    const owned=ownedCount(key);
    for(let i=0;i<owned;i++){
      if((perCard[key]||0)>=2)break;
      keys.push(key);
      perCard[key]=(perCard[key]||0)+1;
    }
  }
  return legalDeckKeys(keys);
}

function claimLimitedGiftCampaign(){
  if(isGuestSave())return null;
  playerState.limitedRewards=playerState.limitedRewards||{};
  const campaign=LIMITED_GIFT_CAMPAIGN;
  const now=Date.now();
  if(!Number.isFinite(campaign.startsAt)||!Number.isFinite(campaign.endsAt))return null;
  if(now<campaign.startsAt||now>=campaign.endsAt)return null;
  if(playerState.limitedRewards[campaign.id])return null;
  const card=cardByKey(campaign.cardKey);
  if(!card)return null;
  playerState.limitedRewards[campaign.id]=Date.now();
  const gift=cloneCard(card);
  const newCardKeys=addCardsToCollection([gift]);
  return {cards:[gift],title:campaign.title,newCardKeys};
}

function claimHalloweenSleeveGift(now=Date.now()){
  if(isGuestSave())return false;
  if(!isHalloweenEventActive(now))return false;
  playerState.cosmeticInventory=playerState.cosmeticInventory||{};
  playerState.cosmeticInventory.sleeves=playerState.cosmeticInventory.sleeves||{};
  if(playerState.cosmeticInventory.sleeves.halloween)return false;
  playerState.cosmeticInventory.sleeves.halloween={acquiredAt:Number(now),source:"halloween_2026_login_gift"};
  return true;
}

function loadPlayerState(){
  if(playerState.loaded)return;
  try{
    const saved=JSON.parse(localStorage.getItem(PLAYER_STORAGE_KEY)||"null");
    if(saved){
      playerState={
        sleeveId:normalizeSleeveId(saved.sleeveId),
        cosmeticInventory:saved.cosmeticInventory||{sleeves:{}},
        credits:Number(saved.credits ?? saved["crédits"])||0,
        collection:saved.collection||{},
        cardConversions:saved.cardConversions||{},
        guestOrigin:saved.guestOrigin||null,
        boosterTickets:saved.boosterTickets||{},
        challenge:saved.challenge||null,
        christmasBlitz:saved.christmasBlitz||null,
        starterGranted:Boolean(saved.starterGranted),
        welcomeClaimed:Boolean(saved.welcomeClaimed),
        limitedRewards:saved.limitedRewards||{},
        careerUnlocked:Number(saved.careerUnlocked)||0,
        settledOnlineMatches:saved.settledOnlineMatches||{},
        savedAt:Number(saved.savedAt)||0,
        profileProgress:window.AllstarRankingService.normalizeProgress(saved.profileProgress||{}),
        loaded:true
      };
    }
  }catch{
    // Progression remains playable without localStorage.
  }
  if(!playerState.loaded)playerState={credits:0,collection:{},boosterTickets:{},challenge:null,starterGranted:false,welcomeClaimed:false,limitedRewards:{},careerUnlocked:0,settledOnlineMatches:{},savedAt:0,profileProgress:window.AllstarRankingService.normalizeProgress({}),loaded:true};
  playerState.profileProgress=window.AllstarRankingService.normalizeProgress(playerState.profileProgress||{});
  playerState.boosterTickets=playerState.boosterTickets||{};
  playerState.challenge=playerState.challenge||null;
  playerState.limitedRewards=playerState.limitedRewards||{};
  playerState.settledOnlineMatches=playerState.settledOnlineMatches||{};
  playerState.savedAt=Number(playerState.savedAt)||0;
  if(!playerState.starterGranted){
    playerState.starterGranted=true;
    if(!isGuestSave())playerState.credits=Math.max(playerState.credits,1000);
    addCardsToCollection(starterStandardCards());
  }
  let welcomeCards=null;
  if(isGuestSave()&&!playerState.guestOrigin){
    const receipt=guestWelcomeReceipt();
    playerState.guestOrigin={schema:1,id:receipt?.sourceId||makeGuestSourceId(),createdAt:Date.now(),legacy:Boolean(playerState.welcomeClaimed)};
  }
  if(isGuestSave()&&playerState.guestOrigin?.consumedBy)throw new Error('Cette progression invitée a été rattachée à un compte. Connectez-vous à ce compte pour continuer.');
  if(!playerState.welcomeClaimed){
    if(isGuestSave())welcomeCards=claimGuestWelcomePack();
    else{
      welcomeCards=generateBooster("champion");
      ensureBoosterHasWrestler(welcomeCards,"Legende");
      capBoosterLegendaries(welcomeCards,3);
    }
    playerState.welcomeClaimed=true;
    addCardsToCollection(welcomeCards);
  }
  const limitedGift=claimLimitedGiftCampaign();
  const converted=window.AllstarSaveService?.convertSurplus(playerState)||0;
  if(converted)setTimeout(()=>showSystemToast(`Surplus de cartes converti : +${converted} crédits.`,4500),700);
  claimHalloweenSleeveGift();
  if(!ownsCardSleeve(playerState.sleeveId))playerState.sleeveId="classic";
  savePlayerState();
  if(welcomeCards)startupWelcomeRewards.push({cards:welcomeCards,title:"Pack Champion offert"});
  if(limitedGift)startupWelcomeRewards.push({...limitedGift,communique:{
    subtitle:"50 joueurs : merci à toute la communauté ALLSTAR !",
    items:[{title:"Cadeau Exclusif",label:"La carte Ultime Marc Sebire rejoint votre collection."}]
  }});
}

function savePlayerState(){
  playerState.savedAt=Date.now();
  try{
    localStorage.setItem(PLAYER_STORAGE_KEY,JSON.stringify({
      sleeveId:normalizeSleeveId(playerState.sleeveId),
      cosmeticInventory:playerState.cosmeticInventory||{sleeves:{}},
      credits:playerState.credits,
      collection:playerState.collection,
      cardConversions:playerState.cardConversions||{},
      guestOrigin:playerState.guestOrigin||null,
      boosterTickets:playerState.boosterTickets||{},
      challenge:playerState.challenge||null,
      christmasBlitz:playerState.christmasBlitz||null,
      starterGranted:playerState.starterGranted,
      welcomeClaimed:playerState.welcomeClaimed,
      limitedRewards:playerState.limitedRewards||{},
      careerUnlocked:playerState.careerUnlocked||0,
      settledOnlineMatches:playerState.settledOnlineMatches||{},
      savedAt:playerState.savedAt,
      profileProgress:playerState.profileProgress||{}
    }));
  }catch{
    // Progression is optional in restrictive environments.
  }
  applyCardSleeves();
  updateCreditDisplays();
  if(document.getElementById("shop")?.classList.contains("active"))renderBoosterTickets();
  queueCloudSave();
}

function updateCreditDisplays(){
  document.querySelectorAll("#creditDisplay,.credit-display").forEach(el=>el.textContent=playerState.credits);
}

function ownedCount(key){return Number(playerState.collection[key]||0)}
function ownedCards(){return CARD_DATA.filter(card=>ownedCount(cardKey(card))>0)}

function addCardsToCollection(cards){
  const newCardKeys=new Set();
  cards.forEach(card=>{
    const key=cardKey(card);
    if(!ownedCount(key))newCardKeys.add(key);
    playerState.collection[key]=(playerState.collection[key]||0)+1;
    card.conversionCredits=window.AllstarSaveService?.convertSurplus(playerState)||0;
  });
  return newCardKeys;
}

function rarityPool(rarity,{includeEventExclusives=false}={}){
  return CARD_DATA.filter(card=>card.rarity===rarity&&(includeEventExclusives||!isEventExclusiveCard(card)));
}

function randomFrom(list){
  return list[Math.floor(Math.random()*list.length)];
}

function weightedRarity(weights){
  const total=Object.values(weights).reduce((sum,value)=>sum+value,0);
  let roll=Math.random()*total;
  for(const [rarity,weight] of Object.entries(weights)){
    roll-=weight;
    if(roll<=0)return rarity;
  }
  return "Standard";
}

function randomCardForBooster(booster, forcedRarity=null){
  const rarity=forcedRarity||weightedRarity(booster.weights);
  const pool=rarityPool(rarity);
  return cloneCard(randomFrom(pool.length?pool:CARD_DATA));
}

function generateBooster(id){
  const booster=BOOSTERS[id];
  const cards=[];
  Object.entries(booster.guarantees).forEach(([rarity,count])=>{
    for(let i=0;i<count;i++)cards.push(randomCardForBooster(booster,rarity));
  });
  while(cards.length<booster.size)cards.push(randomCardForBooster(booster));
  return shuffle(cards).map(card=>({...card,id:Math.random().toString(36).slice(2)}));
}

function pickHalloweenExclusives(roll=Math.random(),entries=HALLOWEEN_EVENT.exclusives){
  if(!Number.isFinite(roll)||roll<0||roll>=1)return [];
  const cards=[];
  let cursor=0;
  for(const entry of entries){
    const start=cursor;
    cursor+=entry.chance;
    // Circular intervals preserve each card's per-pack chance. Above 100%
    // total, the small overlap yields two exclusives instead of truncating one.
    if((roll>=start&&roll<cursor)||(cursor>1&&roll<cursor-1)){
      const card=cardByKey(entry.key);if(card)cards.push(card);
    }
  }
  return cards;
}
function pickHalloweenExclusive(roll=Math.random()){
  return pickHalloweenExclusives(roll)[0]||null;
}

function generateHalloweenBooster(roll=Math.random()){
  const cards=generateBooster("premium");
  // Randomize the overlap pair if two exclusives are possible, while each
  // circular interval still has exactly its configured marginal probability.
  const entries=HALLOWEEN_EVENT.exclusives.reduce((sum,e)=>sum+e.chance,0)>1?shuffle([...HALLOWEEN_EVENT.exclusives]):HALLOWEEN_EVENT.exclusives;
  const exclusives=pickHalloweenExclusives(roll,entries);
  exclusives.forEach((card,index)=>{cards[index]={...cloneCard(card),id:Math.random().toString(36).slice(2)};});
  return shuffle(cards);
}

function ensureBoosterHasWrestler(cards, preferredRarity="Legende"){
  if(cards.some(card=>card.type==="Catcheur"))return cards;
  const pool=CARD_DATA.filter(card=>card.type==="Catcheur"&&card.rarity===preferredRarity&&!card.exclusiveEvent);
  cards[0]={...cloneCard(randomFrom(pool.length?pool:CARD_DATA.filter(card=>card.type==="Catcheur"&&!card.exclusiveEvent))),id:Math.random().toString(36).slice(2)};
  return cards;
}

function capBoosterLegendaries(cards, maxLegendaries=3){
  let count=0;
  const rarePool=rarityPool("Rare");
  cards.forEach((card,index)=>{
    if(card.rarity!=="Legende")return;
    count++;
    if(count>maxLegendaries){
      cards[index]={...cloneCard(randomFrom(rarePool)),id:Math.random().toString(36).slice(2)};
    }
  });
  return cards;
}

function canPurchaseWithCurrentSave(){
  if(accountSaveSession?.blocked||accountSaveSession?.conflict||accountSaveSession?.rewardClaimPromise||cloudSaveHydrating){
    showSystemToast("Terminez la vérification de la sauvegarde avant d’ouvrir un autre paquet.",5000);
    return false;
  }
  return true;
}
function buyBooster(id){
  if(!canPurchaseWithCurrentSave())return;
  loadPlayerState();
  const booster=BOOSTERS[id];
  if(!booster)return;
  if(playerState.credits<booster.price){
    setShopStatus(`Il manque ${booster.price-playerState.credits} crédits pour ouvrir ce booster.`);
    return;
  }
  playerState.credits-=booster.price;
  const cards=generateBooster(id);
  const newCardKeys=addCardsToCollection(cards);
  savePlayerState();
  openBooster(cards,booster.label,newCardKeys);
}

function buyHalloweenBooster(){
  if(!canPurchaseWithCurrentSave())return;
  loadPlayerState();
  if(!isHalloweenEventActive()){
    renderShop();
    setShopStatus("Le Pack Halloween n'est plus disponible.");
    return;
  }
  if(playerState.credits<HALLOWEEN_EVENT.price){
    setShopStatus(`Il manque ${HALLOWEEN_EVENT.price-playerState.credits} crédits pour ouvrir ce booster.`);
    return;
  }
  playerState.credits-=HALLOWEEN_EVENT.price;
  const cards=generateHalloweenBooster();
  const newCardKeys=addCardsToCollection(cards);
  savePlayerState();
  openBooster(cards,HALLOWEEN_EVENT.label,newCardKeys);
}

function openTicketBooster(id){
  if(!canPurchaseWithCurrentSave())return;
  loadPlayerState();
  const booster=BOOSTERS[id];
  if(!booster)return;
  const count=Number(playerState.boosterTickets?.[id]||0);
  if(count<=0){
    setShopStatus("Aucun pack gagné disponible.");
    return;
  }
  playerState.boosterTickets[id]=count-1;
  const cards=generateBooster(id);
  const newCardKeys=addCardsToCollection(cards);
  savePlayerState();
  openBooster(cards,`${booster.label} gagné`,newCardKeys);
}

function renderBoosterTickets(){
  const grid=document.getElementById("boosterTicketGrid");
  if(!grid)return;
  const tickets=playerState.boosterTickets||{};
  const validEntries=Object.entries(tickets).filter(([id,count])=>Number(count)>0&&BOOSTERS[id]);
  if(!validEntries.length){
    grid.innerHTML="";
    grid.classList.remove("active");
    return;
  }
  grid.classList.add("active");
  grid.innerHTML=validEntries.map(([id,count])=>`
    <button class="booster-ticket ${id}" onclick="openTicketBooster('${escapeAttr(id)}')">
      <span>${BOOSTERS[id].label} gagné</span>
      <b>x${Number(count)}</b>
      <small>Ouvrir sans dépenser de crédits</small>
    </button>
  `).join("");
}

function setShopStatus(message){
  const el=document.getElementById("shopStatus");
  if(el)el.textContent=message;
}

function renderShop(now=Date.now()){
  loadPlayerState();
  applyHalloweenTheme(now);
  const halloweenButton=document.getElementById("halloweenBoosterButton");
  if(halloweenButton)halloweenButton.hidden=!isHalloweenEventActive(now);
  updateCreditDisplays();
  renderBoosterTickets();
  setShopStatus("");
}

function renderCollection(){
  loadPlayerState();
  const grid=document.getElementById("collectionGrid");
  const summary=document.getElementById("collectionSummary");
  if(!grid||!summary)return;
  const owned=ownedCards();
  const total=owned.reduce((sum,card)=>sum+ownedCount(cardKey(card)),0);
  const search=normalizeDeckFilterText(document.getElementById("collectionSearch")?.value);
  const typeFilter=document.getElementById("collectionTypeFilter")?.value||"";
  const rarityFilter=document.getElementById("collectionRarityFilter")?.value||"";
  const released=CARD_DATA.filter(c=>c.exclusiveEvent!=="noel_2026"||christmasReleased()||ownedCount(c.key));
  const catalog=released
    .filter(card=>{
      if(typeFilter&&card.type!==typeFilter)return false;
      if(rarityFilter&&card.rarity!==rarityFilter)return false;
      if(!search)return true;
      return normalizeDeckFilterText([
        card.name,
        displayCardType(card.type),
        card.rarity,
        displayEffectText(card.effect)
      ].join(" ")).includes(search);
    })
    .sort((a,b)=>String(a.name||"").localeCompare(String(b.name||""),"fr",{sensitivity:"base"}));
  summary.innerHTML=`
    <span><b>${owned.length}</b> / ${released.length} cartes uniques</span>
    <span><b>${total}</b> cartes au total</span>
    <span><b>${playerState.credits}</b> crédits</span>
  `;
  grid.innerHTML=catalog.length ? catalog.map(card=>{
    const count=ownedCount(cardKey(card));
    const isOwned=count>0;
    const safeId=escapeAttr(cardKey(card));
    return `<div class="collection-card ${String(card.rarity||"").toLowerCase()} ${isOwned?"is-owned":"is-unowned"}" onmouseenter="setCollectionPreview('${safeId}')" onclick="setCollectionPreview('${safeId}')">
      ${cardHTML(card,"","")}
      <div class="collection-count ${isOwned?"":"is-unowned"}">${isOwned?`x${count}`:"Non possédée"}</div>
    </div>`;
  }).join("") : `<div class="collection-empty-result">Aucune carte ne correspond aux filtres.</div>`;
  setCollectionPreview(catalog[0] ? cardKey(catalog[0]) : null);
}

function setCollectionPreview(cardOrId){
  const preview=document.getElementById("collectionPreview");
  if(!preview)return;
  const card=typeof cardOrId==="string" ? CARD_DATA.find(item=>cardKey(item)===cardOrId||item.id===cardOrId) : cardOrId;
  preview.innerHTML=card
    ? `<div class="collection-preview-card">${cardHTML(card,"","")}</div>`
    : `<div class="preview-empty">Sélectionne une carte</div>`;
}

const boosterRevealQueue=[];
let boosterCloseAction=null;

function openBooster(cards,title,newCardKeys=new Set(),onClose=null){
  const overlay=document.getElementById("boosterOverlay");
  const cardBox=document.getElementById("boosterCards");
  const actions=document.getElementById("boosterActions");
  if(!overlay||!cardBox||!actions)return;
  if(overlay.classList.contains("active")){
    boosterRevealQueue.push({cards,title,newCardKeys,onClose});
    return;
  }
  boosterCloseAction=typeof onClose==="function" ? onClose : null;
  // Startup announcements continue in a fixed order before navigation resumes.
  const collectionButton=actions.querySelector("button.dark");
  if(collectionButton)collectionButton.hidden=startupRewardsPending;
  document.getElementById("boosterTitle").textContent=title;
  document.getElementById("boosterSub").textContent="Ouverture du booster...";
  cardBox.innerHTML="";
  actions.classList.remove("active");
  overlay.classList.add("active");
  playSound("pioche");
  cards.forEach((card,index)=>{
    setTimeout(()=>{
      const slot=document.createElement("div");
      slot.className=`booster-reveal ${String(card.rarity||"").toLowerCase()}`;
      slot.innerHTML=cardHTML(card,"","");
      if(newCardKeys.has(cardKey(card))){
        const badge=document.createElement("span");
        badge.className="booster-new-label";
        badge.textContent="Nouveau";
        slot.appendChild(badge);
      }
      if(card.conversionCredits){
        const badge=document.createElement("span");badge.className="booster-new-label";badge.textContent=`Surplus : +${card.conversionCredits} crédits`;slot.appendChild(badge);
      }
      cardBox.appendChild(slot);
      document.getElementById("boosterSub").textContent=`${card.rarity} - ${card.name}`;
      playSound((card.rarity==="Legende"||card.rarity==="Ultime")?"victoire_duel":"carte_jouee");
      if(card.rarity==="Legende"||card.rarity==="Ultime")playThemeForCard(card);
      if(index===cards.length-1){
        setTimeout(()=>actions.classList.add("active"),450);
      }
    },650*(index+1));
  });
  renderShop();
  renderCollection();
}

function closeBooster(){
  document.getElementById("boosterOverlay")?.classList.remove("active");
  document.getElementById("boosterActions")?.classList.remove("active");
  renderShop();
  renderCollection();
  const closeAction=boosterCloseAction;
  boosterCloseAction=null;
  if(closeAction){
    setTimeout(closeAction,250);
    return;
  }
  const nextReveal=boosterRevealQueue.shift();
  if(nextReveal)setTimeout(()=>openBooster(nextReveal.cards,nextReveal.title,nextReveal.newCardKeys,nextReveal.onClose),250);
}

function playThemeForCard(card){
  const musicLibrary=window.AUDIO_LIBRARY?.music || {};
  if(card?.musicId && musicLibrary[card.musicId]){
    sound()?.playMusic(card.musicId);
    return;
  }
  const normalizeThemeName=value=>String(value||"")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .toLowerCase()
    .replace(/['’]/g,"")
    .replace(/[^a-z0-9]+/g,"_")
    .replace(/^_|_$/g,"");
  const target=normalizeThemeName(card.name);
  const entry=Object.entries(window.AUDIO_LIBRARY?.music||{}).find(([,music])=>normalizeThemeName(music.wrestler)===target);
  if(entry)sound()?.playMusic(entry[0]);
}

function awardMatchCredits(playerWon){
  loadPlayerState();
  const gain=playerWon?100:50;
  playerState.credits+=gain;
  savePlayerState();
  log(`<b>${gain} crédits gagnés.</b> Total : ${playerState.credits}.`);
}

function onlineMatchSettlementId(){
  const ctx=onlineContext();
  return G?.matchOptions?.onlineMatchId||`${ctx.roomCode||"room"}:legacy:${G?.round||0}`;
}

function profileMatchSettlementId(){
  if(isOnlineMatch())return onlineMatchSettlementId();
  if(!G)return `match:${Date.now().toString(36)}`;
  if(!G.profileSettlementId){
    G.profileSettlementId=`${G.mode||"duel"}:${Date.now().toString(36)}:${Math.random().toString(36).slice(2,8)}`;
  }
  return G.profileSettlementId;
}

function settleOnlineMatchRewards(){
  if(!isOnlineMatch()||!G?.over||!G?.winner)return Promise.resolve(false);
  loadPlayerState();
  const matchId=onlineMatchSettlementId();
  playerState.settledOnlineMatches=playerState.settledOnlineMatches||{};
  if(playerState.settledOnlineMatches[matchId]||pendingOnlineMatchSettlements.has(matchId))return Promise.resolve(false);
  pendingOnlineMatchSettlements.add(matchId);
  const playerWon=G.winner==="player";
  return awardProfileProgress(playerWon,{matchId}).then(applied=>{
    if(!applied)return false;
    awardMatchCredits(playerWon);
    playerState.settledOnlineMatches[matchId]=Date.now();
    playerState.settledOnlineMatches=Object.fromEntries(
      Object.entries(playerState.settledOnlineMatches)
        .sort(([,a],[,b])=>Number(b)-Number(a))
        .slice(0,100)
    );
    savePlayerState();
    void notifyAccountProgressSaved();
    return true;
  }).catch(error=>{
    log("<b>[PROFIL]</b> Resultat en attente de synchronisation.");
    console.warn("[PROFILE] Règlement du match en ligne indisponible.",error);
    return false;
  }).finally(()=>pendingOnlineMatchSettlements.delete(matchId));
}

function profileXpGainForMatch(playerWon, progress){
  const mode=G?.mode||"duel";
  if(mode==="multiplayer"||mode==="online"||mode==="ranked"){
    return playerWon ? 100 : 50;
  }
  if(mode==="career"&&playerWon&&Number.isInteger(G?.careerIndex)){
    const opponent=careerOpponents()[G.careerIndex];
    const key=`career_${G.careerIndex}_${opponent?.name||"adversaire"}`;
    if(!progress.careerXpWins?.[key]){
      const rewards=[100,200,300,400,600];
      return rewards[Math.max(0,Math.min(rewards.length-1,Number(opponent?.season)||0))]||100;
    }
  }
  return playerWon ? 50 : 25;
}

function markCareerXpWin(progress){
  if(G?.mode!=="career"||!Number.isInteger(G?.careerIndex))return progress;
  const opponent=careerOpponents()[G.careerIndex];
  const key=`career_${G.careerIndex}_${opponent?.name||"adversaire"}`;
  progress.careerXpWins={...(progress.careerXpWins||{}),[key]:true};
  return progress;
}

function unlockCareerWinnerTitle(progress){
  if(G?.mode!=="career"||!Number.isInteger(G?.careerIndex))return progress;
  const lastIndex=careerOpponents().findLastIndex(opponent=>opponent&&!opponent.missing);
  if(G.careerIndex<lastIndex)return progress;
  progress.titles=Array.from(new Set([...(progress.titles||["Rookie"]),"Vainqueur du mode carri\u00e8re"]));
  return progress;
}

function collectLevelRewards(progress){
  progress.levelRewards=progress.levelRewards&&typeof progress.levelRewards==="object"?progress.levelRewards:{};
  const rewards=[];
  LEVEL_REWARDS.forEach(reward=>{
    const id=`level_${reward.level}`;
    if(progress.level<reward.level||progress.levelRewards[id])return;
    progress.levelRewards[id]=true;
    rewards.push({...reward, kind:"reward"});
  });
  LEVEL_TITLE_REWARDS.forEach(reward=>{
    const id=`title_${reward.level}`;
    if(progress.level<reward.level||progress.levelRewards[id])return;
    progress.levelRewards[id]=true;
    progress.titles=Array.from(new Set([...(progress.titles||["Rookie"]),reward.title]));
    rewards.push({...reward, kind:"title", label:reward.title});
  });
  return rewards;
}

function applyLevelRewardsToInventory(rewards=[]){
  rewards.filter(reward=>reward.kind==="reward").forEach(reward=>{
    if(reward.type==="credits")playerState.credits+=reward.amount;
    if(reward.type==="ticket"){
      playerState.boosterTickets=playerState.boosterTickets||{};
      playerState.boosterTickets[reward.booster]=(Number(playerState.boosterTickets[reward.booster])||0)+1;
    }
    if(reward.type==="card"){
      const card=cardByKey(reward.card);
      if(card)addCardsToCollection([cloneCard(card)]);
    }
  });
}

function claimLevelRewards(progress){
  const rewards=collectLevelRewards(progress);
  applyLevelRewardsToInventory(rewards);
  return rewards;
}

function showLevelRewards(rewards=[]){
  if(!rewards.length)return;
  const overlay=document.getElementById("levelRewardOverlay");
  const subtitle=document.getElementById("levelRewardSubtitle");
  const list=document.getElementById("levelRewardList");
  if(!overlay||!subtitle||!list)return;
  subtitle.textContent=rewards.some(reward=>reward.kind==="title")?"Nouveau titre ou récompense débloqué." : "Récompense de niveau attribuée.";
  list.innerHTML=rewards.map(reward=>`<div class="level-reward-item">${escapeHtml(reward.kind==="title"?"Titre débloqué":`Niveau ${reward.level}`)}<small>${escapeHtml(reward.label)}</small></div>`).join("");
  overlay.classList.add("active");
}

let officialCommuniqueCloseAction=null;

function showOfficialCommunique(subtitleText,items=[],onClose=null){
  const overlay=document.getElementById("levelRewardOverlay");
  const subtitle=document.getElementById("levelRewardSubtitle");
  const list=document.getElementById("levelRewardList");
  if(!overlay||!subtitle||!list)return;
  officialCommuniqueCloseAction=typeof onClose==="function" ? onClose : null;
  subtitle.textContent=subtitleText;
  list.innerHTML=items.map(item=>`<div class="level-reward-item">${escapeHtml(item.title)}<small>${escapeHtml(item.label)}</small></div>`).join("");
  overlay.classList.add("active");
}

function closeLevelRewards(){
  document.getElementById("levelRewardOverlay")?.classList.remove("active");
  const closeAction=officialCommuniqueCloseAction;
  officialCommuniqueCloseAction=null;
  if(closeAction)setTimeout(closeAction,250);
}

async function awardProfileProgress(playerWon, options={}){
  loadPlayerState();
  let user=null;
  let baseProfile=playerState.profileProgress||{};
  try{
    user=await window.AllstarAuthService?.getCurrentUser?.();
    if(user){
      profileUiState.user=user;
      baseProfile=await window.AllstarProfileService.ensureUserProfile(user);
    }
  }catch{
    user=null;
  }
  let progress;
  if(user&&options.matchId&&window.AllstarProfileService?.settleMatchProgress){
    const careerOpponent=G?.mode==="career"&&Number.isInteger(G?.careerIndex)
      ? careerOpponents()[G.careerIndex]
      : null;
    const lastCareerIndex=careerOpponents().findLastIndex(opponent=>opponent&&!opponent.missing);
    const settled=await window.AllstarProfileService.settleMatchProgress(user.uid,{
      id:options.matchId,
      won:playerWon,
      online:isOnlineMatch(),
      ranked:Boolean(G?.matchOptions?.ranked),
      opponentElo:Number(G?.matchOptions?.opponentElo||1000),
      now:Date.now(),
      career:careerOpponent ? {
        key:`career_${G.careerIndex}_${careerOpponent.name||"adversaire"}`,
        season:Number(careerOpponent.season)||0,
        isFinal:G.careerIndex===lastCareerIndex
      } : null,
      levelRewards:LEVEL_REWARDS,
      titleRewards:LEVEL_TITLE_REWARDS
    });
    progress=window.AllstarRankingService.normalizeProgress(settled.profile);
    playerState.profileProgress=progress;
    profileUiState.profile=progress;
    applyLevelRewardsToInventory(settled.rewards);
    savePlayerState();
    if(settled.applied){
      log(`<b>+${settled.gain} XP</b> Niveau ${progress.level} (${progress.xp}/${window.AllstarRankingService.xpForNextLevel(progress.level)}).`);
      const labels={
        "tryouts-start":"Début des Try-outs : 10 matchs pour rejoindre le roster",
        "tryouts-complete":event=>`Try-outs terminés : ${event.rank}`,
        promotion:event=>`Promotion : ${event.rank}`,
        relegation:event=>`Relégation : ${event.rank}`,
        protection:event=>`Relégation évitée : protection ${event.remaining}/3`,
        "hall-of-fame":"Entrée au Hall of Fame"
      };
      (settled.events||[]).filter(event=>event.type!=="protection-reset").forEach(event=>{
        const label=labels[event.type];
        if(label)log(`<b>[COMMUNIQUÉ]</b> ${typeof label==="function"?label(event):label}`);
      });
      if(settled.rewards?.length){
        settled.rewards.forEach(reward=>log(`<b>[COMMUNIQUÉ]</b> ${reward.kind==="title"?"Titre débloqué":`Récompense niveau ${reward.level}`} : ${reward.label}.`));
        setTimeout(()=>showLevelRewards(settled.rewards),350);
      }
      if(settled.careerTitleUnlocked){
        log("<b>[COMMUNIQUÉ]</b> Titre débloqué : Vainqueur du mode carrière.");
      }
    }
    return Boolean(settled.applied);
  }
  progress=window.AllstarRankingService.normalizeProgress(baseProfile);
  const gain=profileXpGainForMatch(playerWon,progress);
  progress=window.AllstarRankingService.addXp(progress,gain);
  progress[playerWon?"wins":"losses"]+=1;
  progress.currentStreak=playerWon ? Math.max(1,progress.currentStreak+1) : Math.min(-1,progress.currentStreak-1);
  progress.bestStreak=Math.max(progress.bestStreak,Math.max(0,progress.currentStreak));
  let careerTitleUnlocked=false;
  if(playerWon){
    progress=markCareerXpWin(progress);
    const hadCareerTitle=(progress.titles||[]).includes("Vainqueur du mode carri\u00e8re");
    progress=unlockCareerWinnerTitle(progress);
    careerTitleUnlocked=!hadCareerTitle&&(progress.titles||[]).includes("Vainqueur du mode carri\u00e8re");
  }
  const levelRewards=claimLevelRewards(progress);
  if(careerTitleUnlocked)levelRewards.push({kind:"title",label:"Vainqueur du mode carri\u00e8re"});
  if(G?.mode==="ranked"||G?.matchOptions?.ranked){
    const rankingUpdate=await window.AllstarRankingService.updateEloAfterMatch(progress,{won:playerWon,opponentElo:Number(G?.matchOptions?.opponentElo||1000)});
    progress=rankingUpdate.progress;
    rankingUpdate.events.filter(event=>event.type!=="protection-reset").forEach(event=>{
      const labels={
        "tryouts-start":"Début des Try-outs : 10 matchs pour rejoindre le roster",
        "tryouts-complete":`Try-outs terminés : ${event.rank}`,
        promotion:`Promotion : ${event.rank}`,
        relegation:`Relégation : ${event.rank}`,
        protection:`Relégation évitée : protection ${event.remaining}/3`,
        "hall-of-fame":"Entrée au Hall of Fame"
      };
      levelRewards.push({kind:"ranking",label:labels[event.type]||"Classement mis à jour"});
    });
  }
  playerState.profileProgress=progress;
  savePlayerState();
  log(`<b>+${gain} XP</b> Niveau ${progress.level} (${progress.xp}/${window.AllstarRankingService.xpForNextLevel(progress.level)}).`);
  if(user){
    try{
      profileUiState.profile=await window.AllstarProfileService.updateUserProfile(user.uid,progress);
    }catch(error){
      log(`<b>[PROFIL]</b> Sauvegarde cloud indisponible, progression conservée en local.`);
    }
  }
  if(levelRewards.length){
    levelRewards.forEach(reward=>log(`<b>[COMMUNIQUÉ]</b> ${reward.kind==="title"?"Titre débloqué":`Récompense niveau ${reward.level}`} : ${reward.label}.`));
    setTimeout(()=>showLevelRewards(levelRewards),350);
  }
  return true;
}

const CHALLENGE_LIFE_RECOVERY_MS = 24*60*60*1000;
const CHALLENGE_HP_BY_RARITY = { Standard:10, Rare:20, Legende:35, Ultime:100 };

function challengeLifeRecoveryText(state){
  const remaining=Math.max(0,(Number(state?.livesRefreshAt)||0)-Date.now());
  if(!remaining)return "maintenant";
  const totalMinutes=Math.ceil(remaining/60000);
  const hours=Math.floor(totalMinutes/60);
  const minutes=totalMinutes%60;
  if(hours>0)return `${hours}h${minutes?` ${minutes}min`:""}`;
  return `${minutes}min`;
}

function challengeWeekKey(date=new Date()){
  // ISO weeks make the challenge rotate on calendar Mondays, not seven-day slices from January 1.
  const day=new Date(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()));
  const weekDay=day.getUTCDay()||7;
  day.setUTCDate(day.getUTCDate()+4-weekDay);
  const year=day.getUTCFullYear();
  const yearStart=new Date(Date.UTC(year,0,1));
  const week=Math.ceil((((day-yearStart)/86400000)+1)/7);
  return `${year}-W${String(week).padStart(2,"0")}`;
}

function hashString(value){
  let hash=2166136261;
  for(const char of String(value)){
    hash^=char.charCodeAt(0);
    hash=Math.imul(hash,16777619);
  }
  return hash>>>0;
}

function weeklyChallengeBoss(){
  const weekKey=challengeWeekKey();
  const pool=CARD_DATA
    .filter(card=>card.type==="Catcheur"&&CHALLENGE_HP_BY_RARITY[card.rarity]&&(!card.exclusiveEvent||(card.exclusiveEvent===HALLOWEEN_EVENT.id&&isHalloweenEventActive())))
    .sort((a,b)=>rarityRank(a.rarity)-rarityRank(b.rarity)||String(a.name).localeCompare(String(b.name))||cardKey(a).localeCompare(cardKey(b)));
  const boss=pool[hashString(`ALLSTAR-${weekKey}`)%Math.max(1,pool.length)]||CARD_DATA.find(card=>card.type==="Catcheur");
  return {weekKey,boss,bossKey:boss?cardKey(boss):null};
}

function challengeRewardTickets(rarity){
  if(rarity==="Standard")return {classic:5};
  if(rarity==="Rare")return {premium:5};
  if(rarity==="Legende")return {champion:5};
  if(rarity==="Ultime")return {champion:10};
  return {classic:5};
}

function challengeRewardLabel(rarity){
  const tickets=challengeRewardTickets(rarity);
  return Object.entries(tickets)
    .map(([id,count])=>`${count} ${BOOSTERS[id]?.label||"Pack"}${count>1?"s":""}`)
    .join(" + ");
}

function ensureAllstarChallengeState(){
  loadPlayerState();
  const weekly=weeklyChallengeBoss();
  const boss=weekly.boss;
  const maxHp=CHALLENGE_HP_BY_RARITY[boss?.rarity]||10;
  const current=playerState.challenge;
  if(!current||current.weekKey!==weekly.weekKey||current.bossKey!==weekly.bossKey){
    playerState.challenge={
      weekKey:weekly.weekKey,
      bossKey:weekly.bossKey,
      bossHp:maxHp,
      maxHp,
      lives:3,
      livesRefreshAt:0,
      completed:false,
      rewardClaimed:false
    };
    savePlayerState();
    return playerState.challenge;
  }
  // Migration des défis légendaires commencés avant le rééquilibrage 0.1.47.
  current.maxHp=Number(current.maxHp)===50&&boss?.rarity==="Legende" ? maxHp : (Number(current.maxHp)||maxHp);
  current.bossHp=Math.max(0,Math.min(current.maxHp,Number(current.bossHp ?? current.maxHp)));
  current.lives=Math.max(0,Math.min(3,Number(current.lives ?? 3)));
  current.livesRefreshAt=Number(current.livesRefreshAt)||0;
  if(current.lives<=0&&current.livesRefreshAt&&Date.now()>=current.livesRefreshAt&&!current.completed){
    current.lives=3;
    current.livesRefreshAt=0;
    savePlayerState();
  }
  return current;
}

function currentChallengeBossCard(){
  const state=ensureAllstarChallengeState();
  return cardByKey(state.bossKey)||weeklyChallengeBoss().boss;
}

function challengeMatchPayload(state=ensureAllstarChallengeState()){
  const boss=cardByKey(state.bossKey)||weeklyChallengeBoss().boss;
  return {
    weekKey:state.weekKey,
    bossKey:state.bossKey,
    bossName:boss?.name||"Boss ALLSTAR",
    rarity:boss?.rarity||"Standard",
    hp:Number(state.bossHp)||0,
    maxHp:Number(state.maxHp)||CHALLENGE_HP_BY_RARITY[boss?.rarity]||10,
    lives:Number(state.lives)||0
  };
}

function grantBoosterTickets(tickets){
  loadPlayerState();
  playerState.boosterTickets=playerState.boosterTickets||{};
  Object.entries(tickets||{}).forEach(([id,count])=>{
    playerState.boosterTickets[id]=(Number(playerState.boosterTickets[id])||0)+Number(count||0);
  });
  savePlayerState();
}

function setupChallengeBossOnRing(){
  if(!G?.challenge?.bossKey)return;
  const bossCard=cardByKey(G.challenge.bossKey);
  if(!bossCard)return;
  const boss=cloneCard(bossCard);
  boss.id=`challenge_boss_${G.challenge.weekKey}_${Math.random().toString(36).slice(2)}`;
  G.ai.cat=state(boss);
  G.ai.cat.owner=G.ai;
  const index=G.ai.deck.findIndex(card=>cardKey(card)===G.challenge.bossKey);
  if(index>=0)G.ai.deck.splice(index,1);
}

function updateSavedChallengeFromMatch(){
  if(!G?.challenge)return;
  const state=ensureAllstarChallengeState();
  if(state.weekKey!==G.challenge.weekKey||state.bossKey!==G.challenge.bossKey)return;
  state.bossHp=Math.max(0,Number(G.challenge.hp)||0);
  state.lives=Math.max(0,Number(G.challenge.lives)||0);
  savePlayerState();
}

function renderChallengeMatchHud(){
  const hud=document.getElementById("challengeMatchHud");
  if(!hud)return;
  if(!G||G.mode!=="challenge"||!G.challenge){
    hud.hidden=true;
    return;
  }
  hud.hidden=false;
  const hp=Math.max(0,Number(G.challenge.hp)||0);
  const maxHp=Math.max(1,Number(G.challenge.maxHp)||1);
  const pct=Math.max(0,Math.min(100,(hp/maxHp)*100));
  const name=document.getElementById("challengeHudName");
  const hpText=document.getElementById("challengeHudHp");
  const lives=document.getElementById("challengeHudLives");
  const fill=document.getElementById("challengeHpFill");
  if(name)name.textContent=G.challenge.bossName||"Boss";
  if(hpText)hpText.textContent=`PV ${hp} / ${maxHp}`;
  if(lives)lives.textContent=`Vies ${Number(G.challenge.lives)||0}`;
  if(fill)fill.style.width=`${pct}%`;
}

function showChallengeResult(title,detail,won=false){
  const replay=document.getElementById("pinReplayButton");
  if(replay){replay.hidden=won;replay.disabled=won;replay.style.display=won?"none":"inline-flex";}

  const ov=document.getElementById("pinOverlay");
  const count=document.getElementById("pinCount");
  const msg=document.getElementById("pinMessage");
  const sub=document.getElementById("pinSub");
  const actions=document.getElementById("pinActions");
  const nextButton=document.getElementById("careerNextButton");
  ov?.classList.add("active");
  if(count)count.textContent=won?"KO !":"0";
  if(msg)msg.textContent=title;
  if(sub)sub.textContent=detail;
  if(nextButton){
    nextButton.hidden=true;
    nextButton.disabled=true;
    nextButton.style.display="none";
  }
  actions?.classList.add("active");
}

function challengePlayerWinsRound(damage,stat){
  const dealt=Math.max(1,Number(damage)||1);
  const finishChallengeWin=()=>{
    G.challenge.hp=Math.max(0,(Number(G.challenge.hp)||0)-dealt);
    playSound("victoire_duel");
    log(`[DÉFI] ${G.player.cat.card.name} blesse ${G.challenge.bossName} : -${dealt} PV en ${stat}.`);
    showEffectFeedback(G.player.cat.card,"Défi ALLSTAR",`-${dealt} PV boss`,"pin",2200);
    consumeRoundObjects();
    updateSavedChallengeFromMatch();
    render();
    if(G.challenge.hp<=0){
      completeAllstarChallenge();
      return;
    }
    setTimeout(startRound,900);
  };
  if(applyChallengeWinEffects(G.player,G.ai,stat,finishChallengeWin))return;
  finishChallengeWin();
}

function challengeBossWinsRound(){
  const finishChallengeWin=()=>{
    log(`[DÉFI] ${G.challenge.bossName} gagne le round : tentative de tombé.`);
    const defeatPrevented=preventFirstDefeat(G.player);
    consumeRoundObjects();
    if(defeatPrevented){
      updateSavedChallengeFromMatch();
      render();
      setTimeout(startRound,1100);
      return;
    }
    clearWrestler(G.player);
    attemptPin(G.ai,G.player);
  };
  if(applyChallengeWinEffects(G.ai,G.player,G.stat,finishChallengeWin))return;
  finishChallengeWin();
}

function handleChallengePinSuccess(winnerSide){
  if(!G?.challenge)return;
  if(winnerSide==="player"){
    completeAllstarChallenge();
    return;
  }
  G.challenge.lives=Math.max(0,(Number(G.challenge.lives)||0)-1);
  updateSavedChallengeFromMatch();
  render();
  if(G.challenge.lives<=0){
    const state=ensureAllstarChallengeState();
    state.lives=0;
    state.bossHp=Math.max(0,Number(G.challenge.hp)||0);
    state.livesRefreshAt=Date.now()+CHALLENGE_LIFE_RECOVERY_MS;
    savePlayerState();
    G.over=true;
    fadeMusic("defaite",900);
    showChallengeResult("Défi perdu !",`${G.challenge.bossName} garde ${state.bossHp} PV. Vies récupérées dans 24h.`);
    return;
  }
  const msg=document.getElementById("pinMessage");
  const sub=document.getElementById("pinSub");
  if(msg)msg.textContent="Vie perdue !";
  if(sub)sub.textContent=`${G.challenge.lives} vie${G.challenge.lives>1?"s":""} restante${G.challenge.lives>1?"s":""}.`;
  fadeMusic("match",600);
  setTimeout(()=>{hidePin();startRound()},950);
}

function applyChallengeWinEffects(winner,loser,stat,onComplete){
  const ability=wrestlerAbility(winner?.cat);
  if(!ability)return false;

  if(ability==="drawOnWin1"||ability==="drawOnWin2"){
    const amount=ability==="drawOnWin2"?2:1;
    const before=winner.hand.length;
    draw(winner,amount);
    const drawn=winner.hand.length-before;
    if(drawn){
      log(`[EFFET] ${winner.cat.card.name} : victoire, pioche ${drawn} carte${drawn>1?"s":""}.`);
      showEffectFeedback(winner.cat.card,winner.cat.card.name,`Victoire : pioche +${drawn}`,"special");
    }
  }
  if(ability==="winSpeedCharisma1"){
    winner.cat.mods.Vitesse+=1;
    winner.cat.mods.Charisme+=1;
    log(`[EFFET] ${winner.cat.card.name} : victoire, +1 Vitesse et +1 Charisme.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,"Victoire +1 Vitesse / Charisme","buff");
  }
  if(ability==="firstWinAll1"&&!winner.cat.firstWinAll1Used){
    winner.cat.firstWinAll1Used=true;
    addAllStats(winner.cat,1);
    log(`[EFFET] ${winner.cat.card.name} : première victoire, +1 partout.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,"Première victoire +1 partout","buff");
  }
  if(ability==="growForce"){
    winner.cat.mods.Force+=1;
    log(`[EFFET] ${winner.cat.card.name} : victoire, +1 Force.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,"Victoire +1 Force","buff");
  }
  if(ability==="charismaWinRandom3"&&stat==="Charisme"){
    const gains=addRandomStats(winner.cat,1,3);
    const feedback=formatStatGains(gains);
    log(`[EFFET] ${winner.cat.card.name} : victoire en Charisme, ${feedback}.`);
    showEffectFeedback(winner.cat.card,winner.cat.card.name,`Victoire : ${feedback}`,Object.keys(gains).length?"buff":"block");
  }
  return resolveNextStatWinEffect(winner,stat,onComplete);
}

function completeAllstarChallenge(){
  const state=ensureAllstarChallengeState();
  if(state.weekKey!==G.challenge.weekKey||state.bossKey!==G.challenge.bossKey)return;
  const boss=cardByKey(state.bossKey)||currentChallengeBossCard();
  const tickets=challengeRewardTickets(boss?.rarity);
  const reward=challengeRewardLabel(boss?.rarity);
  state.bossHp=0;
  state.completed=true;
  if(!state.rewardClaimed){
    grantBoosterTickets(tickets);
    state.rewardClaimed=true;
  }
  savePlayerState();
  G.challenge.hp=0;
  G.over=true;
  fadeMusic("victoire",900);
  log(`[DÉFI] ${G.challenge.bossName} est vaincu. Récompense : ${reward}.`);
  showChallengeResult("Défi réussi !",`Récompense gagnée : ${reward}.`,true);
}

function challengeDeckForBoss(boss){
  const keys=[];
  if(!boss)return makeAiDeckKeys();
  const stats=Object.entries(boss.stats||{})
    .sort((a,b)=>b[1]-a[1])
    .map(([stat])=>stat);
  const entry={
    name:boss.name,
    season:boss.rarity==="Standard"?0:boss.rarity==="Rare"?1:boss.rarity==="Legende"?2:3,
    priorityStats:stats,
    legendSlots:boss.rarity==="Legende"||boss.rarity==="Ultime"?2:0,
    ultimateBoss:boss.rarity==="Ultime"
  };
  addCareerKey(keys,boss,boss.rarity==="Ultime"?1:2);
  addCareerPool(keys, careerSupportPool(entry,boss.rarity==="Standard"?"Standard":"Rare"), 8);
  // Le catcheur légendaire est déjà le pic de difficulté du défi : son appui
  // reste volontairement Standard/Rare pour éviter un cumul impraticable.
  if(boss.rarity==="Ultime")addCareerPool(keys, careerSupportPool(entry,"Legende"), 2);
  addCareerPool(keys, careerSupportPool(entry,"Standard"), 20);
  return legalDeckKeys(keys);
}

function renderAllstarChallenge(){
  const state=ensureAllstarChallengeState();
  const boss=currentChallengeBossCard();
  const status=document.getElementById("challengeStatus");
  const preview=document.getElementById("challengePreview");
  const week=document.getElementById("challengeWeek");
  const name=document.getElementById("challengeBossName");
  const meta=document.getElementById("challengeBossMeta");
  const hp=document.getElementById("challengeBossHp");
  const reward=document.getElementById("challengeRewardText");
  if(preview)preview.innerHTML=boss?cardHTML(boss,"",""):`<div class="preview-empty">Boss indisponible</div>`;
  if(week)week.textContent=`Semaine ${state.weekKey}`;
  if(name)name.textContent=boss?.name||"Boss ALLSTAR";
  if(meta)meta.textContent=`${boss?.type||"Catcheur"} - ${boss?.rarity||"Standard"}`;
  if(hp)hp.textContent=`${state.bossHp} / ${state.maxHp}`;
  if(reward)reward.textContent=`Récompense : ${challengeRewardLabel(boss?.rarity)}`;
  if(status){
    if(state.completed)status.textContent="Défi remporté cette semaine.";
    else if(state.lives<=0)status.textContent=`Vies épuisées. Le boss garde ${state.bossHp} PV. Retour dans ${challengeLifeRecoveryText(state)}.`;
    else status.textContent=`${state.lives} vie${state.lives>1?"s":""} disponible${state.lives>1?"s":""}.`;
  }
}

function startAllstarChallenge(){
  const state=ensureAllstarChallengeState();
  if(state.completed){
    showSystemToast("Défi déjà remporté cette semaine.");
    renderAllstarChallenge();
    return;
  }
  if(state.lives<=0){
    showSystemToast(`Vies épuisées : retour dans ${challengeLifeRecoveryText(state)}.`);
    renderAllstarChallenge();
    return;
  }
  const boss=currentChallengeBossCard();
  showDeckSelect({
    mode:"challenge",
    returnScreen:"challenge",
    options:{
      mode:"challenge",
      aiLabel:boss?.name||"Boss ALLSTAR",
      aiDeckKeys:challengeDeckForBoss(boss),
      challenge:challengeMatchPayload(state)
    }
  });
}

const CAREER_SEASONS = [
  { name:"Rookie", count:5 },
  { name:"Challenger", count:5 },
  { name:"Elite", count:5 },
  { name:"Champion", count:5 },
  { name:"Hall of Fame", count:5 }
];

const HALL_OF_FAME_DECKS = {
  heddi_technique: [
    "ultime_catcheurs_heddi_karaoui", "standard_managers_mr_catch",
    "legende_catcheurs_zaeken", "standard_managers_edward_minaro", "legende_objets_ceinture_de_champion",
    "rare_catcheurs_drix", "rare_catcheurs_drix", "rare_catcheurs_zaeken", "rare_catcheurs_zaeken",
    "rare_managers_damien_chevallier", "rare_managers_damien_chevallier", "rare_managers_l_odyssee", "rare_managers_l_odyssee",
    "standard_catcheurs_boume", "standard_catcheurs_boume", "standard_catcheurs_zaeken", "standard_catcheurs_zaeken",
    "standard_objets_livre", "standard_objets_livre", "standard_managers_mr_catch"
  ],
  marc_endurance: [
    "ultime_catcheurs_marc_sebire", "standard_managers_lord_gideon_salvini",
    "legende_catcheurs_yann_skoric", "standard_objets_barriere", "legende_objets_ceinture_de_champion",
    "rare_catcheurs_dario_murro", "rare_catcheurs_dario_murro", "rare_catcheurs_koro", "rare_catcheurs_koro",
    "rare_managers_lord_gideon_salvini", "rare_managers_lord_gideon_salvini", "rare_objets_camera", "rare_objets_camera",
    "standard_catcheurs_tom_evans", "standard_catcheurs_tom_evans", "standard_catcheurs_erik_inoa", "standard_catcheurs_erik_inoa",
    "standard_catcheurs_r_man", "standard_catcheurs_r_man", "standard_managers_lord_gideon_salvini"
  ],
  mbm_explosion: [
    "ultime_catcheurs_mbm", "standard_managers_loic_bloodykilt",
    "legende_catcheurs_yann_skoric", "standard_objets_chaise", "legende_objets_ceinture_de_champion",
    "rare_catcheurs_dario_murro", "rare_catcheurs_dario_murro", "rare_catcheurs_koro", "rare_catcheurs_koro",
    "rare_objets_caddie", "rare_objets_caddie", "rare_objets_extincteur", "rare_objets_extincteur",
    "standard_catcheurs_r_man", "standard_catcheurs_r_man", "standard_catcheurs_erik_inoa", "standard_catcheurs_erik_inoa",
    "standard_managers_lord_gideon_salvini", "standard_managers_lord_gideon_salvini", "standard_managers_loic_bloodykilt"
  ],
  lauriana_bonus: [
    "ultime_catcheurs_princesse_lauriana", "standard_catcheurs_erik_inoa",
    "legende_catcheurs_heracles", "standard_managers_mr_catch", "legende_objets_ceinture_de_champion",
    "rare_catcheurs_queen_phoenixia", "rare_catcheurs_queen_phoenixia", "rare_catcheurs_pauline", "rare_catcheurs_pauline",
    "rare_managers_pure_tradition", "rare_managers_pure_tradition", "rare_managers_mr_catch", "rare_managers_mr_catch",
    "standard_catcheurs_lior_divine", "standard_catcheurs_lior_divine", "standard_catcheurs_erik_inoa",
    "standard_managers_edward_minaro", "standard_managers_edward_minaro", "standard_managers_lord_gideon_salvini", "standard_managers_lord_gideon_salvini"
  ],
  tom_second_wind: [
    "ultime_catcheurs_tom_la_ruffa", "standard_objets_barriere",
    "legende_catcheurs_shawn_olsen", "standard_managers_mr_catch", "legende_objets_sledgehammer",
    "rare_catcheurs_john_gage", "rare_catcheurs_john_gage", "rare_catcheurs_r_man", "rare_catcheurs_r_man",
    "rare_managers_mr_ringsider", "rare_managers_mr_ringsider", "rare_managers_pierreluck", "rare_managers_pierreluck",
    "standard_catcheurs_maffa", "standard_catcheurs_maffa", "standard_catcheurs_ben_damage", "standard_catcheurs_ben_damage",
    "standard_catcheurs_erik_inoa", "standard_catcheurs_erik_inoa", "standard_objets_barriere"
  ]
};

const CAREER_ROSTER = [
  { name:"Angelo Folena", season:0, difficulty:1, archetype:"force_rookie", priorityStats:["Force","Charisme"], legendSlots:0 },
  { name:"Dorian Garcia", season:0, difficulty:1, archetype:"technique_rookie", priorityStats:["Technique","Vitesse"], legendSlots:0 },
  { name:"Kevin Avanti", season:0, difficulty:2, archetype:"speed_rookie", priorityStats:["Vitesse","Technique"], legendSlots:0 },
  { name:"Max Corleone", season:0, difficulty:2, archetype:"power_rookie", priorityStats:["Force","Charisme"], legendSlots:0 },
  { name:"RUKASU", season:0, difficulty:2, archetype:"balanced_rookie", priorityStats:["Charisme","Force"], legendSlots:0 },

  { name:"Alex Ezio", season:1, difficulty:3, archetype:"technique_control", priorityStats:["Technique","Charisme"], legendSlots:1 },
  { name:"Black Sam", season:1, difficulty:3, archetype:"power_pin", priorityStats:["Force","Charisme"], legendSlots:1 },
  { name:"Car Crash Gonzo", season:1, difficulty:3, archetype:"speed_pressure", priorityStats:["Vitesse","Force"], legendSlots:1 },
  { name:"Ethan Riley", season:1, difficulty:3, archetype:"roulette_control", priorityStats:["Technique","Charisme"], legendSlots:1 },
  { name:"Jaydon Ross", season:1, difficulty:3, archetype:"momentum", priorityStats:["Vitesse","Charisme"], legendSlots:1 },

  { name:"Drix", season:2, difficulty:4, archetype:"technique_elite", priorityStats:["Technique","Force"], legendSlots:2 },
  { name:"Jet Kid", season:2, difficulty:4, archetype:"speed_elite", priorityStats:["Vitesse","Technique"], legendSlots:2 },
  { name:"Kyle Hoxton", season:2, difficulty:4, archetype:"random_growth", priorityStats:["Charisme","Force"], legendSlots:2 },
  { name:"Maxime Cuadrado", season:2, difficulty:4, archetype:"manager_synergy", priorityStats:["Force","Technique"], legendSlots:2 },
  { name:"Zaeken", season:2, difficulty:4, archetype:"control_elite", priorityStats:["Technique","Vitesse"], legendSlots:2 },

  { name:"Big Sam", season:3, difficulty:5, archetype:"champion_power", priorityStats:["Force","Charisme"], legendSlots:3 },
  { name:"Nils'N", season:3, difficulty:5, archetype:"champion_speed", priorityStats:["Vitesse","Technique"], legendSlots:3 },
  { name:"Shawn Olsen", season:3, difficulty:5, archetype:"champion_control", priorityStats:["Technique","Charisme"], legendSlots:3 },
  { name:"Tyson Briggs", season:3, difficulty:5, archetype:"champion_pressure", priorityStats:["Force","Vitesse"], legendSlots:3 },
  { name:"Adam Frost", season:3, difficulty:6, archetype:"champion_attrition", priorityStats:["Vitesse","Charisme"], legendSlots:3 },

  { name:"Heddi Karaoui", season:4, difficulty:7, archetype:"hall_technique", priorityStats:["Technique","Force"], legendSlots:2, ultimateBoss:true, hallOfFame:true, deckId:"heddi_technique" },
  { name:"Marc Sebire", season:4, difficulty:7, archetype:"hall_endurance", priorityStats:["Vitesse","Charisme"], legendSlots:2, ultimateBoss:true, hallOfFame:true, deckId:"marc_endurance" },
  { name:"MBM", season:4, difficulty:7, archetype:"hall_explosion", priorityStats:["Charisme","Vitesse"], legendSlots:2, ultimateBoss:true, hallOfFame:true, deckId:"mbm_explosion" },
  { name:"Princesse Lauriana", season:4, difficulty:7, archetype:"hall_bonus", priorityStats:["Force","Charisme"], legendSlots:2, ultimateBoss:true, hallOfFame:true, deckId:"lauriana_bonus" },
  { name:"Tom La Ruffa", season:4, difficulty:8, archetype:"hall_second_wind", priorityStats:["Charisme","Technique","Force","Vitesse"], legendSlots:2, ultimateBoss:true, hallOfFame:true, finalBoss:true, deckId:"tom_second_wind" }
];

function careerOpponents(){
  return CAREER_ROSTER.map((entry,index)=>{
    const preferred=entry.ultimateBoss ? "Ultime" : entry.legendSlots>0 ? "Legende" : "Rare";
    const card=findCareerWrestlerCard(entry.name, preferred);
    return {...entry,index,card,name:card?.name||entry.name,missing:!card};
  });
}

function cardsByWrestlerName(name){
  return CARD_DATA.filter(card=>card.type==="Catcheur"&&card.name===name&&!card.exclusiveEvent);
}

function findCareerWrestlerCard(name, preferredRarity){
  const cards=cardsByWrestlerName(name);
  return cards.find(card=>card.rarity===preferredRarity)
    || cards.find(card=>card.rarity==="Ultime")
    || cards.find(card=>card.rarity==="Rare")
    || cards.find(card=>card.rarity==="Standard")
    || cards[0]
    || null;
}

function cardMatchesCareerStats(card, stats=[]){
  const text=`${card.name||""} ${card.effect||""} ${card.ability||""}`.toLowerCase();
  return stats.some(stat=>text.includes(String(stat).toLowerCase()));
}

function careerSupportPool(entry, rarity=null){
  const priorities=entry.priorityStats||[];
  return CARD_DATA
    .filter(card=>card.type!=="Catcheur"&&(card.exclusiveEvent!=="noel_2026"||christmasReleased())&&(!rarity||card.rarity===rarity))
    .sort((a,b)=>{
      const aMatch=cardMatchesCareerStats(a,priorities)?0:1;
      const bMatch=cardMatchesCareerStats(b,priorities)?0:1;
      return aMatch-bMatch || rarityRank(a.rarity)-rarityRank(b.rarity) || String(a.name).localeCompare(String(b.name));
    });
}

function addCareerKey(keys, card, copies=1){
  if(!card)return;
  const key=cardKey(card);
  for(let i=0;i<copies;i++){
    if(keys.filter(existing=>existing===key).length<2)keys.push(key);
  }
}

function addCareerPool(keys, pool, maxAdds=99){
  let added=0;
  let guard=0;
  while(added<maxAdds&&keys.length<20&&pool.length&&guard<pool.length*4){
    const card=pool[guard%pool.length];
    const before=keys.length;
    addCareerKey(keys,card,1);
    if(keys.length>before)added++;
    guard++;
  }
}

function careerDeckForOpponent(opponent){
  const entry=opponent;
  const fixedDeck=HALL_OF_FAME_DECKS[entry.deckId];
  if(fixedDeck)return legalDeckKeys(fixedDeck);
  const byName=cardsByWrestlerName(entry.name);
  const ownUltimate=byName.find(card=>card.rarity==="Ultime");
  const ownStandard=byName.find(card=>card.rarity==="Standard");
  const ownRare=byName.find(card=>card.rarity==="Rare");
  const ownLegend=byName.find(card=>card.rarity==="Legende");
  const keys=[];
  if(entry.ultimateBoss)addCareerKey(keys,ownUltimate,1);
  addCareerKey(keys,ownStandard,2);
  addCareerKey(keys,ownRare,2);

  let legendsToAdd=Math.min(entry.legendSlots||0,entry.ultimateBoss?2:3);
  while(legendsToAdd>0&&ownLegend){
    addCareerKey(keys,ownLegend,1);
    legendsToAdd--;
    if(keys.filter(key=>key===cardKey(ownLegend)).length>=2)break;
  }
  addCareerPool(keys, careerSupportPool(entry,"Legende"), legendsToAdd);

  const rareTarget=Math.min(8, entry.season===0 ? 6 : 6 + entry.season);
  const rarePool=[
    ...byName.filter(card=>card.rarity==="Rare"),
    ...CARD_DATA.filter(card=>card.type==="Catcheur"&&card.rarity==="Rare"&&!card.exclusiveEvent&&cardMatchesCareerStats(card,entry.priorityStats)),
    ...careerSupportPool(entry,"Rare")
  ];
  while(keys.filter(key=>cardByKey(key)?.rarity==="Rare").length<rareTarget&&keys.length<20){
    const before=keys.length;
    addCareerPool(keys, rarePool, 1);
    if(keys.length===before)break;
  }

  const standardPool=[
    ...byName.filter(card=>card.rarity==="Standard"),
    ...CARD_DATA.filter(card=>card.type==="Catcheur"&&card.rarity==="Standard"&&cardMatchesCareerStats(card,entry.priorityStats)),
    ...careerSupportPool(entry,"Standard"),
    ...CARD_DATA.filter(card=>card.rarity==="Standard")
  ];
  addCareerPool(keys, standardPool, 20);
  return legalDeckKeys(keys);
}

function careerMatchOptions(index){
  const opponents=careerOpponents();
  const opponent=opponents[index];
  if(!opponent||opponent.missing)return null;
  return {
    mode:"career",
    careerIndex:index,
    aiLabel:opponent.name,
    aiDeckKeys:careerDeckForOpponent(opponent),
    aiDifficulty:opponent.difficulty,
    aiArchetype:opponent.archetype,
    aiPriorityStats:[...(opponent.priorityStats||[])]
  };
}

function replayMatchOptions(){
  if(!G?.matchOptions)return null;
  return {
    ...G.matchOptions,
    playerDeckKeys:[...(G.matchOptions.playerDeckKeys||[])],
    aiDeckKeys:[...(G.matchOptions.aiDeckKeys||[])]
  };
}

function startCareerMatch(index){
  loadPlayerState();
  const opponents=careerOpponents();
  const unlocked=Number(playerState.careerUnlocked)||0;
  if(index>unlocked||!opponents[index]||opponents[index].missing){
    document.getElementById("careerStatus").textContent="Cet adversaire n'est pas encore débloqué.";
    return;
  }
  const options=careerMatchOptions(index);
  if(!options)return;
  showDeckSelect({
    mode:"career",
    returnScreen:"career",
    options
  });
}

function startUnlockedCareerMatch(){
  loadPlayerState();
  const opponents=careerOpponents();
  const unlocked=Math.min(Number(playerState.careerUnlocked)||0,opponents.findLastIndex(opponent=>opponent&&!opponent.missing));
  startCareerMatch(unlocked);
}

const CAREER_ARCHETYPE_DETAILS = {
  force_rookie:["Impact direct","Un jeu simple et offensif qui cherche à imposer la Force dès les premiers duels."],
  technique_rookie:["Premiers contrôles","Un deck accessible qui ralentit le rythme et privilégie la Technique."],
  speed_rookie:["Démarrage rapide","Une composition vive qui met la pression en Vitesse avant que le match ne s'installe."],
  power_rookie:["Puissance brute","Des catcheurs solides et des soutiens directs pour gagner les confrontations de Force."],
  balanced_rookie:["Fondamentaux","Un deck équilibré, sans faiblesse majeure, qui récompense les bonnes décisions."],
  technique_control:["Contrôle technique","Neutralise les avantages adverses et prépare des duels favorables en Technique."],
  power_pin:["Pression au tombé","Accumule la Force et transforme chaque victoire en menace immédiate de tombé."],
  speed_pressure:["Course en tête","Prend rapidement l'initiative et entretient la pression grâce à la Vitesse."],
  roulette_control:["Maîtrise de la roulette","Oriente les statistiques disputées pour provoquer les confrontations qu'il préfère."],
  momentum:["Montée en puissance","Enchaîne les bonus et devient plus dangereux à mesure que le match avance."],
  technique_elite:["Précision élite","Une mécanique technique exigeante qui punit les ouvertures laissées par l'adversaire."],
  speed_elite:["Tempo élite","Dicte le rythme avec des accélérations et des réponses rapides aux changements de situation."],
  random_growth:["Croissance imprévisible","Distribue ses gains de statistiques pour construire une menace difficile à anticiper."],
  manager_synergy:["Synergie de vestiaire","Ses bonus se complètent pour renforcer la carte maîtresse et verrouiller le match."],
  control_elite:["Contrôle total","Réduit les options adverses et gagne par accumulation d'avantages techniques."],
  champion_power:["Champion de puissance","Une ligne de catcheurs lourde qui cherche à dominer chaque duel de Force."],
  champion_speed:["Champion de vitesse","Maintient un tempo élevé et multiplie les occasions de prendre l'avantage."],
  champion_control:["Champion tactique","Un deck précis qui protège ses ressources et dérègle les plans adverses."],
  champion_pressure:["Pression constante","Force des choix difficiles à chaque tour et convertit vite la moindre erreur."],
  champion_attrition:["Guerre d'usure","Résiste, épuise les ressources opposées et prend le contrôle sur la durée."],
  hall_technique:["Lucha implacable","Heddi verrouille la roulette sur son terrain et empile des bonus techniques persistants."],
  hall_endurance:["Endurance légendaire","Marc absorbe la pression, se renforce et transforme les longs matchs en avantage."],
  hall_explosion:["Explosion statistique","MBM redistribue ses gains jusqu'à la limite et peut renverser un round en un instant."],
  hall_bonus:["Cour royale","Lauriana coordonne catcheurs et bonus pour construire une puissance collective redoutable."],
  hall_second_wind:["Dernier combat","Le boss final dispose de réponses dans chaque statistique et refuse de rester au sol."]
};

const careerUiState={selectedIndex:null,openSeason:null};

function careerStateClass(opponent,itemIndex,unlocked){
  const isUnlocked=itemIndex<=unlocked&&opponent&&!opponent.missing;
  if(opponent?.ultimateBoss&&!isUnlocked)return "boss-locked";
  if(opponent?.ultimateBoss)return "boss-final";
  if(itemIndex===unlocked)return "next";
  return isUnlocked?"cleared":"locked";
}

function careerStateLabel(opponent,itemIndex,unlocked){
  if(opponent?.missing)return "Carte manquante";
  if(opponent?.finalBoss)return "Boss final";
  if(opponent?.ultimateBoss)return itemIndex<=unlocked?"Défi ultime":"Défi verrouillé";
  if(itemIndex===unlocked)return "Prochain combat";
  return itemIndex<unlocked?"Terminé":"À débloquer";
}

function careerDeckSummaryHTML(opponent,itemIndex,unlocked){
  if(!opponent)return `<div class="career-summary-empty">Aucun adversaire disponible.</div>`;
  const details=CAREER_ARCHETYPE_DETAILS[opponent.archetype]||["Deck de carrière","Un adversaire construit autour de sa carte maîtresse."];
  const isUnlocked=itemIndex<=unlocked&&!opponent.missing;
  return `<div class="career-summary-head">
      <div class="career-summary-kicker">Stratégie</div>
      <div class="career-access ${isUnlocked?"available":"unavailable"}">${isUnlocked?"Combat disponible":careerStateLabel(opponent,itemIndex,unlocked)}</div>
    </div>
    <h2>${escapeHtml(details[0])}</h2>
    <p>${escapeHtml(details[1])}</p>
    <div class="career-summary-meta">
      <span class="career-summary-difficulty"><small>Difficulté</small><b>${opponent.difficulty}</b></span>
      <span class="career-summary-priority"><small>Terrain favori</small><b>${escapeHtml((opponent.priorityStats||[]).join(" / "))}</b></span>
    </div>`;
}

function selectCareerSeason(seasonIndex){
  if(careerUiState.openSeason===Number(seasonIndex)){
    careerUiState.openSeason=-1;
    renderCareer();
    return;
  }
  careerUiState.openSeason=Number(seasonIndex);
  const opponents=careerOpponents();
  const firstIndex=CAREER_SEASONS.slice(0,careerUiState.openSeason).reduce((sum,season)=>sum+season.count,0);
  const seasonEnd=firstIndex+(CAREER_SEASONS[careerUiState.openSeason]?.count||0);
  if(careerUiState.selectedIndex<firstIndex||careerUiState.selectedIndex>=seasonEnd)careerUiState.selectedIndex=firstIndex;
  renderCareer();
}

function selectCareerOpponent(index){
  careerUiState.selectedIndex=Number(index);
  careerUiState.openSeason=careerOpponents()[careerUiState.selectedIndex]?.season??0;
  renderCareer();
}

function startSelectedCareerMatch(){
  if(!Number.isInteger(careerUiState.selectedIndex))return;
  startCareerMatch(careerUiState.selectedIndex);
}

function restartCurrentMatch(){
  const options=replayMatchOptions();
  hidePin();
  if(G?.mode==="challenge"){
    const state=ensureAllstarChallengeState();
    if(state.lives<=0||state.completed)return showAllstarChallenge();
    const boss=currentChallengeBossCard();
    const playerDeckKeys=G?.matchOptions?.playerDeckKeys ? [...G.matchOptions.playerDeckKeys] : null;
    if(playerDeckKeys)return startMatch({
      mode:"challenge",
      aiLabel:boss?.name||"Boss ALLSTAR",
      aiDeckKeys:challengeDeckForBoss(boss),
      playerDeckKeys,
      challenge:challengeMatchPayload(state)
    });
    return startAllstarChallenge();
  }
  if(options)return startMatch(options);
  if(G?.mode==="career"&&Number.isInteger(G.careerIndex))return startCareerMatch(G.careerIndex);
  return startGame();
}

function startNextCareerMatch(){
  const next=(Number(G?.careerIndex)||0)+1;
  const playerDeckKeys=G?.matchOptions?.playerDeckKeys ? [...G.matchOptions.playerDeckKeys] : null;
  const options=careerMatchOptions(next);
  hidePin();
  if(options&&playerDeckKeys){
    return startMatch({...options,playerDeckKeys});
  }
  startCareerMatch(next);
}

function renderCareer(){
  loadPlayerState();
  const grid=document.getElementById("careerGrid");
  if(!grid)return;
  const opponents=careerOpponents();
  const lastOpponent=opponents.findLastIndex(opponent=>opponent&&!opponent.missing);
  const unlocked=Math.min(Number(playerState.careerUnlocked)||0,lastOpponent);
  if(!Number.isInteger(careerUiState.selectedIndex)||!opponents[careerUiState.selectedIndex])careerUiState.selectedIndex=Math.max(0,unlocked);
  if(!Number.isInteger(careerUiState.openSeason))careerUiState.openSeason=opponents[careerUiState.selectedIndex]?.season??0;
  const selected=opponents[careerUiState.selectedIndex];
  const master=document.getElementById("careerMasterCard");
  const summary=document.getElementById("careerDeckSummary");
  const ready=document.getElementById("careerReadyButton");
  const status=document.getElementById("careerStatus");
  if(master)master.innerHTML=selected?.card?cardHTML(selected.card):`<div class="preview-empty">Carte indisponible</div>`;
  if(summary)summary.innerHTML=careerDeckSummaryHTML(selected,careerUiState.selectedIndex,unlocked);
  if(ready){
    const canStart=careerUiState.selectedIndex<=unlocked&&selected&&!selected.missing;
    ready.disabled=!canStart;
    ready.textContent=canStart?"Prêt":"Verrouillé";
  }
  if(status)status.textContent="";
  let index=0;
  grid.innerHTML=CAREER_SEASONS.map((season,seasonIndex)=>{
    const items=[];
    for(let i=0;i<season.count;i++){
      const opponent=opponents[index++];
      const itemIndex=index-1;
      const stateClass=careerStateClass(opponent,itemIndex,unlocked);
      const label=careerStateLabel(opponent,itemIndex,unlocked);
      const selectedClass=itemIndex===careerUiState.selectedIndex?"selected":"";
      items.push(`<button class="career-opponent ${stateClass} ${selectedClass}" onclick="selectCareerOpponent(${itemIndex})" aria-pressed="${itemIndex===careerUiState.selectedIndex}">
        <b>${opponent?.name||"Adversaire"}</b>
        <span>${label}</span>
        ${opponent&&!opponent.missing?`<small>Difficulté ${opponent.difficulty} · ${(opponent.priorityStats||[]).join(" / ")}</small>`:""}
      </button>`);
    }
    const isOpen=seasonIndex===careerUiState.openSeason;
    const startIndex=CAREER_SEASONS.slice(0,seasonIndex).reduce((sum,item)=>sum+item.count,0);
    const completed=opponents.slice(startIndex,startIndex+season.count).filter((opponent,offset)=>{
      const opponentIndex=startIndex+offset;
      const key=`career_${opponentIndex}_${opponent?.name||"adversaire"}`;
      return opponentIndex<unlocked||Boolean(playerState.profileProgress?.careerXpWins?.[key]);
    }).length;
    const progress=Math.round((completed/season.count)*100);
    const progressLabel=completed>=season.count?"Terminée":completed>0?`${completed} victoire${completed>1?"s":""}`:"À conquérir";
    return `<section class="career-season ${isOpen?"open":""}">
      <button class="career-season-toggle" onclick="selectCareerSeason(${seasonIndex})" aria-expanded="${isOpen}">
        <span class="career-season-number">Saison ${seasonIndex+1}</span>
        <strong>${escapeHtml(season.name)}</strong>
        <span class="career-season-progress" aria-label="Progression : ${completed} combats sur ${season.count}"><b>${progressLabel}</b><i><em style="width:${progress}%"></em></i></span>
        <span class="career-season-chevron" aria-hidden="true"></span>
      </button>
      <div class="career-season-drawer" ${isOpen?"":"hidden"}>${items.join("")}</div>
    </section>`;
  }).join("");
}

let DECK_STORAGE_KEY = "allstarsDecks";
function allstarSaveKeys(){return [PLAYER_STORAGE_KEY,DECK_STORAGE_KEY,...(accountSaveSession?[]:["catchCardsDecks","allstarsMockRooms"])];}
let deckState = {
  decks: [],
  selectedId: null,
  editingId: null,
  savedAt: 0,
  loaded: false
};

function resetRuntimeProgress(){
  startupWelcomeRewards.length=0;
  playerState = {
    credits: 0,
    collection: {},
    boosterTickets: {},
    challenge: null,
    starterGranted: false,
    welcomeClaimed: false,
    limitedRewards: {},
    careerUnlocked: 0,
    settledOnlineMatches: {},
    savedAt: 0,
    profileProgress: null,
    loaded: false
  };
  deckState = {
    decks: [],
    selectedId: null,
    editingId: null,
    savedAt: 0,
    loaded: false
  };
}

function hasSaveGame(){
  try{
    return Boolean(localStorage.getItem(PLAYER_STORAGE_KEY) || localStorage.getItem(DECK_STORAGE_KEY));
  }catch{
    return false;
  }
}

function setSaveStatus(message){
  const status=document.getElementById("saveStatus");
  if(status)status.textContent=message;
}

function renderSaveScreen(){
  if(document.getElementById("accountChoiceView")){
    showAccountChoice();
    return;
  }
  setSaveStatus("");
}

function enterSavedGame(){
  try{
    if(accountSaveSession?.blocked)return;
    loadPlayerState();
    loadDeckState();
    startupRewardsPending=true;
    const menu=document.getElementById("menu");
    if(menu)menu.inert=true;
    showMenu();
    setTimeout(()=>void presentStartupRewards(),450);
  }catch(error){
    setSaveStatus(`Impossible d'ouvrir la partie : ${error?.message||"erreur inconnue"}.`);
  }
}

function startNewSave(){
  setSaveStatus("Création d'une nouvelle partie...");
  allstarSaveKeys().forEach(key=>{
    try{localStorage.removeItem(key)}catch{}
  });
  resetRuntimeProgress();
  enterSavedGame();
}

function loadExistingSave(){
  setSaveStatus("Chargement de la partie...");
  if(!hasSaveGame()){
    renderSaveScreen();
    setSaveStatus("Aucune sauvegarde à charger. Utilise Nouvelle Partie pour démarrer.");
    return;
  }
  resetRuntimeProgress();
  enterSavedGame();
}

function deleteExistingSave(){
  allstarSaveKeys().forEach(key=>{
    try{localStorage.removeItem(key)}catch{}
  });
  resetRuntimeProgress();
  renderSaveScreen();
}

function wireSaveScreen(){
  renderSaveScreen();
  const openLoginButton=document.getElementById("openLoginButton");
  const openCreateButton=document.getElementById("openCreateButton");
  const loginButton=document.getElementById("loginAccountButton");
  const createButton=document.getElementById("createAccountButton");
  const guestButton=document.getElementById("guestModeButton");
  const resetButton=document.getElementById("resetPasswordButton");
  const rememberCredentials=document.getElementById("rememberCredentials");
  const backFromLoginButton=document.getElementById("backFromLoginButton");
  const backFromCreateButton=document.getElementById("backFromCreateButton");
  if(openLoginButton)openLoginButton.onclick=showAccountLogin;
  if(openCreateButton)openCreateButton.onclick=showAccountCreate;
  if(loginButton)loginButton.onclick=loginAccountFromStart;
  if(createButton)createButton.onclick=createAccountFromStart;
  if(guestButton)guestButton.onclick=startGuestMode;
  if(resetButton)resetButton.onclick=sendPasswordResetFromStart;
  if(rememberCredentials)rememberCredentials.onchange=()=>{
    if(!rememberCredentials.checked)void saveRememberedCredentials({remember:false});
  };
  if(backFromLoginButton)backFromLoginButton.onclick=showAccountChoice;
  if(backFromCreateButton)backFromCreateButton.onclick=showAccountChoice;
}

function defaultDeck(){
  loadPlayerState();
  const owned=autoDeckFromCollection();
  return {
    id: "starter",
    name: "Deck de départ",
    cards: owned.length ? owned : CARD_DATA.filter(card=>card.rarity==="Standard").map(cardKey)
  };
}

function normalizeOwnedDeckCards(cards){
  loadPlayerState();
  const used={};
  return normalizeDeckCards(cards).filter(key=>{
    const owned=ownedCount(key);
    used[key]=(used[key]||0)+1;
    return used[key]<=owned;
  });
}

function sanitizeDeck(deck, fallbackName="Deck"){
  return {
    id: deck?.id || `deck_${Date.now()}_${Math.random().toString(36).slice(2)}`,
    name: String(deck?.name || fallbackName).slice(0,28),
    cards: normalizeOwnedDeckCards(deck?.cards)
  };
}

function loadDeckState(){
  if (deckState.loaded) return;
  try {
    const saved = JSON.parse(localStorage.getItem(DECK_STORAGE_KEY) || (!accountSaveSession&&localStorage.getItem("catchCardsDecks")) || "null");
    if (saved?.decks?.length) {
      const decks = saved.decks.map((deck, index) => sanitizeDeck(deck, index ? "Deck" : "Deck de départ"));
      deckState = {
        decks,
        selectedId: saved.selectedId && decks.some(deck => deck.id === saved.selectedId) ? saved.selectedId : decks[0].id,
        editingId: null,
        savedAt: Number(saved.savedAt)||0,
        loaded: true
      };
      if(isGuestSave()&&playerState.welcomeClaimed){
        const starter=deckState.decks.find(deck=>deck.id==='starter');
        if(starter&&starter.cards.length<20){
          const cards=legalDeckKeys(normalizeOwnedDeckCards([...starter.cards,...autoDeckFromCollection()]));
          if(cards.length===20){starter.cards=cards;saveDeckState();}
        }
      }
      return;
    }
  } catch {
    // Decks are local convenience data.
  }
  deckState.decks = [defaultDeck()];
  deckState.selectedId = deckState.decks[0].id;
  deckState.editingId = null;
  deckState.savedAt = 0;
  deckState.loaded = true;
  saveDeckState();
}

function saveDeckState(){
  deckState.savedAt=Date.now();
  try {
    localStorage.setItem(DECK_STORAGE_KEY, JSON.stringify({
      decks: deckState.decks,
      selectedId: deckState.selectedId,
      savedAt: deckState.savedAt
    }));
  } catch {
    // The game remains usable without localStorage.
  }
  queueCloudSave();
}

function setDeckStatus(message){
  const status = document.getElementById("deckStatus");
  if (status) status.textContent = message;
}

function selectedDeck(){
  return deckState.decks.find(deck => deck.id === deckState.selectedId) || deckState.decks[0] || null;
}

function cardCount(deck, key){
  return deck.cards.filter(card => card === key).length;
}

function deckRarityCount(deck, rarity){
  return deck.cards.filter(key=>cardByKey(key)?.rarity===rarity).length;
}

function deckLegendSlotCount(deck){
  return deckRarityCount(deck,"Legende")+deckRarityCount(deck,"Ultime");
}

function deckRuleMessage(deck, key=null){
  if(deck.cards.length > 20)return "Maximum 20 cartes dans un deck.";
  if(deckRarityCount(deck,"Rare") > 8)return "Maximum 8 cartes Rares dans un deck.";
  if(deckRarityCount(deck,"Ultime") > 1)return "Maximum 1 carte Ultime dans un deck.";
  if(deckLegendSlotCount(deck) > 3)return "Maximum 3 cartes Légendaires et Ultimes réunies dans un deck.";
  const counts={};
  for(const cardKeyValue of deck.cards){
    counts[cardKeyValue]=(counts[cardKeyValue]||0)+1;
    if(counts[cardKeyValue] > 2)return "Maximum 2 exemplaires d'une même carte.";
  }
  if(key){
    const card=cardByKey(key);
    if(deck.cards.length >= 20)return "Maximum 20 cartes dans un deck.";
    if(cardCount(deck,key) >= 2)return "Maximum 2 exemplaires d'une même carte.";
    if(card?.rarity==="Rare" && deckRarityCount(deck,"Rare") >= 8)return "Maximum 8 cartes Rares dans un deck.";
    if(card?.rarity==="Ultime" && deckRarityCount(deck,"Ultime") >= 1)return "Maximum 1 carte Ultime dans un deck.";
    if((card?.rarity==="Legende"||card?.rarity==="Ultime") && deckLegendSlotCount(deck) >= 3)return "Maximum 3 cartes Légendaires et Ultimes réunies dans un deck.";
  }
  return "";
}

function rarityRank(rarity){
  return {Ultime:0,Legende:1,Rare:2,Standard:3,Commune:4}[rarity] ?? 9;
}

function escapeAttr(value){
  return String(value).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function deckCardThumb(card, extraClass=""){
  return `<div class="deck-thumb ${String(card.rarity||"standard").toLowerCase()} ${extraClass}">${cardHTML(card,"","")}</div>`;
}

function setDeckPreview(cardOrKey){
  const preview=document.getElementById("deckPreview");
  if(!preview)return;
  const card=typeof cardOrKey==="string" ? cardByKey(cardOrKey) : cardOrKey;
  preview.innerHTML=card ? `<div class="deck-preview-card">${cardHTML(card,"","")}</div>` : `<div class="preview-empty">Survole une carte</div>`;
}

// Une carte peut appartenir à plusieurs familles ; les identifiants d'effet
// évitent de dépendre de la formulation affichée sur son visuel.
const DECK_EFFECT_FAMILIES=[
  {id:"stats",label:"Bonus de stats",test:ability=>/^(?:noelBlackSamDie|noelRayenComeback|noelDorianAlternation|noelErikCopyStrength|bellRandomStats2|bonus(?:EquippedForceSpeed2|OdysseeTechForceTeam|PassionForceCharTeam|PfiCharSpeedTeam)|bossSecondWind|charismaWinRandom3|drawToSixBonusStats|entry(?:CopyOpponentStatChanges|DiscardUpTo3RandomStat2|IfTrevorInGraveFTV1|MelusineGraveSpeedTechnique1Each|RandomStat3|RandomStats5IfMoreWrestlersGrave|StatChoice3)|first(?:Round(?!OpponentMill1)|WinAll1)|graveElAmnesicoAll1|m(?:All|Char|Force|Random|Technique|Vitesse|Weakest)|managerOwnedTechForceSpeed1|matchRoundOneAll1|next(?:EntryAll1|SpeedOnFirstLoss)|object(?:Choice|Owned)|pinObject20|reveal(?:CharlieEachRoundForcePin|DanEachRoundTechSpeed2|ObjectHandCharSpeed)|round(?:2|4|Rps)|secondPlayer|starter|techniqueRound1|turn(?:CatRandom|CharismaMinus1|RandomPermanent|RandomTransfer)|winSpeedCharisma1)/.test(ability)},
  {id:"malus",label:"Malus de stats",test:ability=>/^(?:entryDieEnemy|entryEnemy|lossEnemy|turnEnemy(?:Force|Random|Speed)|turnOpponentDiscardWorldCharisma|winNextEnemy)/.test(ability)},
  {id:"draw",label:"Pioche",test:ability=>/draw|megaphoneRound1/i.test(ability)},
  {id:"discard",label:"Défausse",test:ability=>/discard|mill|megaphoneRound1/i.test(ability)},
  {id:"recover",label:"Récupération",test:ability=>/recover|winCaptureOpponent|bossSecondWind|entryPlaySupportFromGrave/i.test(ability)},
  {id:"cancel",label:"Annulation",test:ability=>/cancel|immuneOtherCardEffects|entryResetEnemyStatMods/i.test(ability)},
  {id:"pin",label:"Tombé",test:ability=>/pin/i.test(ability)},
  {id:"defense",label:"Protection / survie",test:ability=>/noelYannProtection|pinShield|pinDual|turnEnemyPinMinus10|firstLossDeck|bossSecondWind|immuneOtherCardEffects|lossReturnEnemyWrestlerToHand/i.test(ability)},
  {id:"wheel",label:"Roulette / duel",test:ability=>/wheel|reroll|sameStatNext|roundRpsAll1|roundDieChooseStat/i.test(ability)},
  {id:"tag",label:"Tag",test:ability=>/tag/i.test(ability)},
  {id:"deck",label:"Manipulation du deck",test:ability=>/tutor|entryRecoverFactionDeck|recoverBonusDeck|recoverJaydonOrFenrir|firstRoundOpponentMill1/i.test(ability)},
  {id:"support",label:"Bonus / objets",test:ability=>/objectDieBonus|objectExtra|doubleEquipped|bonusEquipped|managerOwned|objectOwned|opponentDiscardOnSupport|entryPlaySupportFromGrave/i.test(ability)},
  {id:"copy",label:"Copie / inversion",test:ability=>/copy|invert/i.test(ability)},
  {id:"reveal",label:"Révélation",test:ability=>/^reveal/i.test(ability)},
  {id:"none",label:"Sans effet",test:()=>false},
  {id:"other",label:"Autres effets",test:()=>false}
];
const deckInventoryFilters={type:"",rarity:"",stat:"",effect:""};

function deckEffectFamilies(card){
  const ability=String(card?.ability||"");
  if(!ability)return ["none"];
  const families=DECK_EFFECT_FAMILIES.filter(family=>family.test(ability)).map(family=>family.id);
  return families.length?families:["other"];
}

function updateDeckEffectFilter(){
  const select=document.getElementById("deckEffectFilter");
  if(!select)return;
  if(select.options.length===1){
    DECK_EFFECT_FAMILIES
      .filter(family=>CARD_DATA.some(card=>deckEffectFamilies(card).includes(family.id)))
      .forEach(family=>select.add(new Option(family.label,family.id)));
  }
  select.value=deckInventoryFilters.effect;
}

function normalizeDeckFilterText(value){
  return String(value||"")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .toLocaleLowerCase("fr-FR");
}

function updateDeckFilterControls(){
  document.querySelectorAll("[data-deck-filter]").forEach(button=>{
    const filter=button.dataset.deckFilter;
    button.classList.toggle("active",deckInventoryFilters[filter]===button.dataset.filterValue);
  });
  updateDeckEffectFilter();
}

function setDeckInventoryFilter(filter,value){
  if(!(filter in deckInventoryFilters))return;
  deckInventoryFilters[filter]=value;
  const deck=selectedDeck();
  if(deck)renderDeckInventory(deck);
}

function renderDeckInventory(deck){
  loadPlayerState();
  const pool=document.getElementById("deckCardPool");
  if(!pool)return;
  const search=normalizeDeckFilterText(document.getElementById("deckSearch")?.value||"").trim();
  const sort=document.getElementById("deckSort")?.value||"name";
  let poolCards=ownedCards().filter(card=>{
    const searchable=normalizeDeckFilterText(`${card.name||""} ${displayCardType(card.type)} ${card.rarity||""}`);
    if(search&&!searchable.includes(search))return false;
    if(deckInventoryFilters.type&&card.type!==deckInventoryFilters.type)return false;
    if(deckInventoryFilters.rarity&&card.rarity!==deckInventoryFilters.rarity)return false;
    if(deckInventoryFilters.effect&&!deckEffectFamilies(card).includes(deckInventoryFilters.effect))return false;
    return true;
  });
  poolCards.sort((a,b)=>{
    if(sort==="owned")return ownedCount(cardKey(b))-ownedCount(cardKey(a)) || String(a.name).localeCompare(String(b.name));
    if(deckInventoryFilters.stat){
      const stat=deckInventoryFilters.stat;
      return Number(b.stats?.[stat]||0)-Number(a.stats?.[stat]||0) || String(a.name).localeCompare(String(b.name),"fr");
    }
    return String(a.name).localeCompare(String(b.name),"fr");
  });

  updateDeckFilterControls();

  pool.innerHTML=poolCards.map(card=>{
    const key=cardKey(card);
    const count=cardCount(deck,key);
    const owned=ownedCount(key);
    const disabled=count>=owned || Boolean(deckRuleMessage(deck,key));
    const safeKey=escapeAttr(key);
    return `<div class="inventory-card ${String(card.rarity||"standard").toLowerCase()}" draggable="true" onmouseenter="setDeckPreview('${safeKey}')" onclick="setDeckPreview('${safeKey}')" ondragstart="dragDeckCard(event,'${safeKey}')">
      ${deckCardThumb(card)}
      <div class="inventory-card-info">
        <b>${card.name}</b>
        <span>${displayCardType(card.type)} - ${card.rarity||"Standard"}</span>
        <strong>Possédées x${owned} - Deck x${count}</strong>
      </div>
      <button type="button" ${disabled?"disabled":""} onclick="addCardToDeck('${safeKey}')">+</button>
    </div>`;
  }).join("") || `<div class="deck-empty-note">Aucune carte trouvée.</div>`;
}

function renderSelectedDeck(deck){
  const grid=document.getElementById("deckSelectedGrid");
  const meta=document.getElementById("deckEditMeta");
  const nameInput=document.getElementById("deckName");
  if(!grid || !meta || !nameInput)return;
  nameInput.value=deck?.name||"";
  meta.textContent=deck ? `${deck.cards.length}/20 cartes - Rares ${deckRarityCount(deck,"Rare")}/8 - Légendaires/Ultimes ${deckLegendSlotCount(deck)}/3 - Ultimes ${deckRarityCount(deck,"Ultime")}/1` : "Aucun deck sélectionné";
  if(!deck){
    grid.innerHTML=`<div class="deck-empty-note">Crée un deck pour commencer.</div>`;
    return;
  }
  grid.innerHTML=deck.cards.map((key,index)=>{
    const card=cardByKey(key);
    if(!card)return "";
    return `<div class="selected-deck-card" title="Retirer ${escapeAttr(card.name)}">
      <div onmouseenter="setDeckPreview('${escapeAttr(key)}')" onclick="setDeckPreview('${escapeAttr(key)}')">${deckCardThumb(card)}</div>
      <button type="button" onclick="removeCardFromDeck('${escapeAttr(key)}',${index})">-</button>
    </div>`;
  }).join("") || `<div class="deck-empty-note">Glisse des cartes ici depuis l'inventaire.</div>`;
}

function renderDeckManager(){
  loadDeckState();
  document.getElementById("deckEditorShell")?.classList.add("active");
  document.getElementById("deckHub")?.classList.remove("active");
  const current=selectedDeck();
  if(current)deckState.editingId=current.id;
  renderSelectedDeck(current);
  if(current)renderDeckInventory(current);
  setDeckPreview(current?.cards?.[0] || ownedCards()[0] || null);
  setDeckStatus("");
}

function selectDeck(id){
  deckState.selectedId=id;
  deckState.editingId=id;
  saveDeckState();
  closeDeckModal();
  renderDeckManager();
}

function openDeckModal(title,body,actions){
  const modal=document.getElementById("deckModal");
  const modalTitle=document.getElementById("deckModalTitle");
  const modalBody=document.getElementById("deckModalBody");
  const modalActions=document.getElementById("deckModalActions");
  if(!modal || !modalTitle || !modalBody || !modalActions)return;
  modalTitle.textContent=title;
  modalBody.innerHTML=body;
  modalActions.innerHTML=actions;
  modal.classList.remove("deck-chooser");
  modal.classList.add("active");
}

function closeDeckModal(){
  document.getElementById("deckModal")?.classList.remove("active");
}

function openDeckNewModal(){
  loadDeckState();
  const count=deckState.decks.filter(deck=>deck.name.startsWith("Nouveau Deck")).length+1;
  openDeckModal("Nouveau Deck",`<label class="deck-modal-label" for="newDeckName">Nom du deck</label><input id="newDeckName" class="deck-modal-input" maxlength="28" value="Nouveau Deck ${count}">`,`<button class="small-btn" onclick="confirmNewDeck()">Créer</button><button class="small-btn dark" onclick="closeDeckModal()">Annuler</button>`);
  setTimeout(()=>document.getElementById("newDeckName")?.focus(),0);
}

function openDeckNewFromHub(){
  showDeckEditor();
  openDeckNewModal();
}

function confirmNewDeck(){
  const name=String(document.getElementById("newDeckName")?.value||"").trim()||"Nouveau Deck";
  const deck={id:`deck_${Date.now()}`,name:name.slice(0,28),cards:[]};
  deckState.decks.push(deck);
  deckState.selectedId=deck.id;
  deckState.editingId=deck.id;
  saveDeckState();
  closeDeckModal();
  renderDeckManager();
  setDeckStatus("Nouveau deck créé. Glisse des cartes depuis l'inventaire.");
}

function openDeckSelectModal(){
  loadDeckState();
  const body=`<p class="deck-chooser-intro">Choisis le deck que tu veux modifier.</p><div class="deck-modal-list">${deckState.decks.map(deck=>`<button class="deck-modal-row ${deck.id===deckState.selectedId?"active":""}" onclick="selectDeck('${escapeAttr(deck.id)}')"><span>${deck.name}</span><b>${deck.cards.length}/20 cartes</b></button>`).join("")}</div>`;
  openDeckModal("Choisir un deck",body,`<button class="small-btn dark" onclick="closeDeckModal()">Retour</button>`);
  document.getElementById("deckModal")?.classList.add("deck-chooser");
}

function openDeckSelectFromHub(){
  showDeckEditor();
  openDeckSelectModal();
}

function openDeckDeleteModal(){
  loadDeckState();
  const deck=selectedDeck();
  if(!deck){setDeckStatus("Aucun deck à effacer.");return;}
  openDeckModal("Effacer Deck",`<p class="deck-confirm-text">Effacer <b>${deck.name}</b> ?</p>`,`<button class="small-btn danger" onclick="confirmDeleteDeck()">Oui</button><button class="small-btn dark" onclick="closeDeckModal()">Non</button>`);
}

function openDeckDeleteFromHub(){
  showDeckEditor();
  openDeckDeleteModal();
}

function newDeck(){openDeckNewModal();}
function editDeck(){openDeckSelectModal();}
function deleteDeck(){openDeckDeleteModal();}

function dragDeckCard(event,key){
  event.dataTransfer?.setData("text/plain",key);
  event.dataTransfer?.setData("card-key",key);
}

function dropCardToDeck(event){
  event.preventDefault();
  event.currentTarget?.classList.remove("drop-ready");
  const key=event.dataTransfer?.getData("card-key") || event.dataTransfer?.getData("text/plain");
  if(key)addCardToDeck(key);
}

function addCardToDeck(key){
  const deck=selectedDeck();
  if(!deck || !cardByKey(key))return;
  if(cardCount(deck,key)>=ownedCount(key)){
    setDeckStatus("Tu n'as pas d'autre exemplaire de cette carte.");
    return;
  }
  const ruleMessage=deckRuleMessage(deck,key);
  if(ruleMessage){
    setDeckStatus(ruleMessage);
    return;
  }
  deck.cards.push(key);
  deckState.editingId=deck.id;
  saveDeckState();
  renderDeckManager();
}

function removeCardFromDeck(key,index=null){
  const deck=selectedDeck();
  if(!deck)return;
  const targetIndex=Number.isInteger(index) ? index : deck.cards.lastIndexOf(key);
  if(targetIndex>=0)deck.cards.splice(targetIndex,1);
  deckState.editingId=deck.id;
  saveDeckState();
  renderDeckManager();
}

function saveDeck(){
  const deck=selectedDeck();
  const nameInput=document.getElementById("deckName");
  const nextName=nameInput?.value.trim();
  if(!deck || !nextName){
    setDeckStatus("Donne un nom au deck.");
    return;
  }
  if(!deck.cards.some(key=>cardByKey(key)?.type==="Catcheur")){
    setDeckStatus("Ajoute au moins un catcheur au deck.");
    return;
  }
  const ruleMessage=deckRuleMessage(deck);
  if(ruleMessage){
    setDeckStatus(ruleMessage);
    return;
  }
  deck.name=nextName.slice(0,28);
  deck.cards=normalizeDeckCards(deck.cards);
  deckState.selectedId=deck.id;
  deckState.editingId=deck.id;
  saveDeckState();
  renderDeckManager();
  setDeckStatus(`Deck sauvegardé : ${deck.name}`);
}

function cancelDeckEdit(){renderDeckManager();}

function confirmDeleteDeck(){
  const deck=selectedDeck();
  if(!deck){closeDeckModal();return;}
  if(deckState.decks.length===1){
    closeDeckModal();
    setDeckStatus("Il faut garder au moins un deck.");
    return;
  }
  deckState.decks=deckState.decks.filter(item=>item.id!==deck.id);
  deckState.selectedId=deckState.decks[0]?.id||null;
  deckState.editingId=deckState.selectedId;
  saveDeckState();
  closeDeckModal();
  renderDeckManager();
  setDeckStatus(`Deck effacé : ${deck.name}`);
}

Object.assign(window,{
  selectedCardSleeve,
  startNewSave,
  loadExistingSave,
  deleteExistingSave,
  showAllstarChallenge,
  startAllstarChallenge,
  openTicketBooster,
  startCareerMatch,
  startUnlockedCareerMatch,
  selectCareerSeason,
  selectCareerOpponent,
  startSelectedCareerMatch,
  restartCurrentMatch,
  startNextCareerMatch,
  startOnlineMatchFromRoom,
  announceOnlineMatchFound,
  applyOnlineRoomSnapshot,
  openOnlineProfile,
  closeOnlineProfile,
  closeHandReveal,
  closeLevelRewards,
  selectProfileTitle,
  showDeckSelect,
  selectLaunchDeck,
  confirmDeckReady,
  cancelDeckSelect,
  openDeckNewFromHub,
  openDeckSelectFromHub,
  openDeckDeleteFromHub,
  showDeckEditor,
  setDeckInventoryFilter,
  showPileViewer,
  closePileViewer,
  discardPlayerCard,
  runAllstarAudit,
  showProfile,
  showTickets,
  submitTicket,
  createProfileAccount,
  loginProfileAccount,
  logoutProfileAccount,
  createAccountFromStart,
  loginAccountFromStart,
  sendPasswordResetFromStart,
  showAccountChoice,
  showAccountLogin,
  showAccountCreate,
  restoreRememberedCredentials,
  startGuestMode,
  requestProfileLogout,
  requestQuitGame,
  confirmProfileLogout,
  confirmQuitGame,
  closeSessionModal
});
document.addEventListener("DOMContentLoaded", ()=>{
  applyHalloweenTheme();
  runAllstarAudit();
  wireSaveScreen();
  wireDisplayOptions();
  document.querySelectorAll(".desktop-save-export,.desktop-save-link").forEach(button=>{
    button.hidden=!window.AllstarDesktop?.isElectron;
  });
  wireQuickShortcuts();
  showInstalledVersion();
  void window.AllstarFirebaseService?.warmup?.().then(services=>{
    const user=services.auth?.currentUser;
    if(user)void window.AllstarProfileService?.ensureUserProfile?.(user);
  }).catch(()=>{});
  window.AllstarDesktop?.onDesktopEvent?.(({type})=>{
    if(type==="update-checking")showSystemToast("Recherche d'une mise à jour...");
    if(type==="update-available")showSystemToast("Mise à jour trouvée : téléchargement en cours...",5000);
    if(type==="update-not-available")showSystemToast("Jeu déjà à jour.",3000);
    if(type==="update-downloaded")showSystemToast("Mise à jour prête : redémarrage automatique...",5000);
    if(type==="update-error")showSystemToast("Vérification de mise à jour impossible.",4000);
  });
  document.addEventListener("keydown",handleQuickShortcutKey);
  window.addEventListener("beforeunload",event=>{
    if(accountSaveSession?.dirty){event.preventDefault();event.returnValue="";}
  });
  document.addEventListener("visibilitychange",()=>{
    if(!accountSaveSession)return;
    if(document.hidden){if(accountSaveSession.dirty)void pushCloudSaveNow().catch(()=>{});return;}
    void checkAccountProgressOnResume().catch(reportCloudSaveFailure);
  });
});
