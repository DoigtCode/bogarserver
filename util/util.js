import fs from "fs"

export function generatePseudo(length = 8) {
    const letters = "abcdefghijklmnopqrstuvwxyz";
    const lettersUpper = letters.toUpperCase();
    const numbers = "0123456789";
    const symbols = "_-"; // optionnel, ajoute plus de combinaisons

    // Tous les caractères possibles
    const chars = letters + lettersUpper + numbers + symbols;

    let pseudo = "";
    for (let i = 0; i < length; i++) {
        // Choisir un caractère aléatoire
        const index = Math.floor(Math.random() * chars.length);
        pseudo += chars[index];
    }

    return pseudo;
}

export function generateShipName() {
  const prefixes = [
    "Nova", "Eclipse", "Orion", "Falcon", "Titan", "Vega", "Zenith", "Phantom",
    "Nebula", "Specter", "Raven", "Voyager", "Echo", "Tango", "Delta", "Sigma",
    "Crimson", "Shadow", "Solar", "Starlight", "Apex", "Quantum", "Lancer", "Mirage"
  ];

  const suffixes = [
    "One", "Prime", "Zero", "Wing", "Blade", "Runner", "Ghost", "Drift",
    "Arrow", "Nova", "Eagle", "Spark", "Warden", "Comet", "Pulse", "Horizon"
  ];

  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];

  return `${prefix}_${suffix}`;
}

export function readJSON(fichier) {
  try {
    const data = fs.readFileSync(fichier, "utf8"); // lit le fichier texte
    return JSON.parse(data); // convertit en objet JS
  } catch (erreur) {
    console.error("Erreur lors de la lecture du JSON :", erreur);
    return null;
  }
}

export function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

export function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // indice aléatoire
    [array[i], array[j]] = [array[j], array[i]];   // échange
  }
  return array;
}