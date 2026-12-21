const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const gamePath = path.join(root, "js", "game.js");
const audioPath = path.join(root, "js", "audio.js");

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function readPngDimensions(file) {
  const data = fs.readFileSync(file);
  if (data.length < 24 || data.toString("ascii", 1, 4) !== "PNG") return null;
  return {
    width: data.readUInt32BE(16),
    height: data.readUInt32BE(20)
  };
}

function normalizeName(name) {
  return String(name || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

function loadGame() {
  const source = read(gamePath);
  const documentStub = {
    addEventListener() {},
    querySelectorAll() { return []; },
    querySelector() { return null; },
    getElementById() { return null; }
  };
  const windowStub = {};
  return Function(
    "document",
    "window",
    `${source}
return {
  CARD_DATA,
  EFFECT_REGISTRY,
  CAREER_ROSTER,
  STATS,
  cardKey,
  cardByKey,
  careerOpponents,
  careerDeckForOpponent,
  challengeDeckForBoss,
  deckRuleMessage
};`
  )(documentStub, windowStub);
}

function loadAudio() {
  const source = read(audioPath);
  // Include all seasonal track lists declared before the library.
  const declarations = source.match(/^[\s\S]*?const AUDIO_LIBRARY = \{[\s\S]*?\n\};/);
  if (!declarations) throw new Error("Catalogue audio introuvable");
  return Function(declarations[0] + "\nreturn AUDIO_LIBRARY;")();
}

function rarityCounts(cards) {
  return cards.reduce((acc, card) => {
    acc[card.rarity] = (acc[card.rarity] || 0) + 1;
    return acc;
  }, {});
}

function run() {
  const game = loadGame();
  const audio = loadAudio();
  const errors = [];
  const warnings = [];

  const keys = new Map();
  for (const card of game.CARD_DATA) {
    const key = game.cardKey(card);
    if (keys.has(key)) errors.push(`Carte dupliquée: ${key}`);
    keys.set(key, card);

    if (card.ability && !game.EFFECT_REGISTRY[card.ability]) {
      errors.push(`${card.name} ${card.rarity}: effet introuvable "${card.ability}"`);
    }

    if (card.type === "Catcheur" && card.rarity === "Standard" && card.ability) {
      errors.push(`${card.name} Standard: un catcheur standard ne doit pas avoir d'effet réel`);
    }

    if (card.type === "Catcheur" && (card.rarity === "Standard" || card.rarity === "Rare")) {
      const total = game.STATS.reduce((sum, stat) => sum + Number(card.stats?.[stat] || 0), 0);
      if (total !== 24) errors.push(`${card.name} ${card.rarity}: ${total} points de stats au lieu de 24`);
    }

    const renderPath = card.renderArt ? path.join(root, card.renderArt) : null;
    if (!renderPath || !fs.existsSync(renderPath)) {
      errors.push(`${card.name} ${card.rarity}: image introuvable (${card.renderArt || "aucun renderArt"})`);
    } else {
      const dimensions = readPngDimensions(renderPath);
      const normalizedSizes = new Set(["1102x1498", "1106x1502"]);
      const size = dimensions ? `${dimensions.width}x${dimensions.height}` : "format inconnu";
      if (!dimensions || !normalizedSizes.has(size)) {
        errors.push(`${card.name} ${card.rarity}: dimensions de rendu anormales (${size})`);
      }
    }

    const text = String(card.effect || "").toLowerCase();
    const impliesChoice = /\b(choisissez|choisis)\b/.test(text) || (/\bou\b/.test(text) && !/\bou plus\b/.test(text) && !/\bsi vous jouez\b/.test(text));
    if (card.ability && impliesChoice && !game.EFFECT_REGISTRY[card.ability]?.choice) {
      warnings.push(`${card.name} ${card.rarity}: le texte implique un choix mais l'effet n'est pas déclaré comme choix`);
    }
  }

  const opponents = game.careerOpponents();
  if (opponents.length !== 25) errors.push(`Carrière: ${opponents.length} adversaires au lieu de 25`);
  if (opponents.some(opponent => opponent.season === 3 && opponent.name === "Tom La Ruffa")) {
    errors.push("Carrière: Tom La Ruffa doit rester réservé au Hall of Fame");
  }
  for (const opponent of opponents) {
    if (!opponent.card) {
      errors.push(`Carrière: carte adversaire manquante pour ${opponent.name}`);
      continue;
    }
    const deckKeys = game.careerDeckForOpponent(opponent);
    const deckCards = deckKeys.map(game.cardByKey).filter(Boolean);
    if (deckKeys.length !== 20) errors.push(`Carrière ${opponent.name}: deck IA à ${deckKeys.length}/20 cartes`);
    if (!deckCards.some(card => card.type === "Catcheur")) errors.push(`Carrière ${opponent.name}: deck sans catcheur`);
    const counts = rarityCounts(deckCards);
    if ((counts.Rare || 0) > 8) errors.push(`Carrière ${opponent.name}: ${counts.Rare} rares dans le deck`);
    if ((counts.Ultime || 0) > 1) errors.push(`Carrière ${opponent.name}: ${counts.Ultime} ultimes dans le deck`);
    if ((counts.Legende || 0) + (counts.Ultime || 0) > 3) errors.push(`Carrière ${opponent.name}: trop de légendaires et d'ultimes dans le deck`);
    if (opponent.hallOfFame) {
      const ultimateKey = game.cardKey(opponent.card);
      const centerpieceCopies = deckKeys.filter(key => key === ultimateKey).length;
      if (opponent.card.rarity !== "Ultime") errors.push(`Hall of Fame ${opponent.name}: la carte maîtresse n'est pas Ultime`);
      if (centerpieceCopies !== 1) errors.push(`Hall of Fame ${opponent.name}: ${centerpieceCopies}/1 exemplaire de la carte maîtresse`);
      if ((counts.Legende || 0) !== 2 || (counts.Rare || 0) !== 8) {
        errors.push(`Hall of Fame ${opponent.name}: composition non optimisée (${counts.Legende || 0} Légendaires, ${counts.Rare || 0} Rares)`);
      }
    }
  }
  for(const boss of game.CARD_DATA.filter(card=>card.rarity==="Ultime")){
    const deckKeys=game.challengeDeckForBoss(boss);
    const counts=rarityCounts(deckKeys.map(game.cardByKey).filter(Boolean));
    if(deckKeys.length!==20 || (counts.Ultime||0)!==1 || (counts.Legende||0)>2 || (counts.Rare||0)>8){
      errors.push(`Défi ${boss.name}: composition illégale (${deckKeys.length} cartes, ${counts.Ultime||0} Ultime, ${counts.Legende||0} Légendaires, ${counts.Rare||0} Rares)`);
    }
  }

  const musicByWrestler = new Set(Object.values(audio.music || {})
    .filter(item => item.wrestler)
    .map(item => normalizeName(item.wrestler)));
  Object.entries(audio.music || {}).forEach(([id, item]) => {
    if (item.wrestler && !item.teamTheme && item.label !== item.wrestler) {
      errors.push(`Thème ${id}: le libellé "${item.label}" doit être exactement le nom du catcheur "${item.wrestler}"`);
    }
  });
  game.CARD_DATA.filter(card => card.musicId).forEach(card => {
    const track = audio.music?.[card.musicId];
    if (track && normalizeName(track.wrestler) !== normalizeName(card.name)) {
      errors.push(`${card.name} ${card.rarity}: le thème "${card.musicId}" est attribué à "${track.wrestler}"`);
    }
  });
  const wrestlers = [...new Set(game.CARD_DATA
    .filter(card => card.type === "Catcheur")
    .map(card => card.name))]
    .sort((a, b) => a.localeCompare(b));
  const missingThemes = wrestlers.filter(name => !musicByWrestler.has(normalizeName(name)));
  if (missingThemes.length) warnings.push(`Thèmes manquants ou non branchés: ${missingThemes.join(", ")}`);

  const musicMissingFiles = Object.values(audio.music || {})
    .filter(item => item.src && !fs.existsSync(path.join(root, item.src.split(/[?#]/)[0])))
    .map(item => `${item.label || item.src} -> ${item.src}`);
  musicMissingFiles.forEach(item => warnings.push(`Audio placeholder/introuvable: ${item}`));

  console.log("=== ALLSTAR AUDIT ===");
  console.log(`Cartes: ${game.CARD_DATA.length}`);
  console.log(`Effets déclarés: ${Object.keys(game.EFFECT_REGISTRY).length}`);
  console.log(`Adversaires carrière: ${opponents.length}`);
  console.log(`Catcheurs distincts: ${wrestlers.length}`);
  console.log(`Erreurs: ${errors.length}`);
  console.log(`Avertissements: ${warnings.length}`);
  if (errors.length) {
    console.log("\n[ERREURS]");
    errors.forEach(item => console.log(`- ${item}`));
  }
  if (warnings.length) {
    console.log("\n[WARNINGS]");
    warnings.forEach(item => console.log(`- ${item}`));
  }
  process.exitCode = errors.length ? 1 : 0;
}

run();
