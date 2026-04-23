const name = "Zara Darkbane";
const characterClass = "Hechicera";
const level = 7;
let health = 80;
let mana = 120;
const attack = 45;
const defense = 30;

function calculateDamage(attack, defense) {
  const damage = attack - defense;
  return damage > 0 ? damage : 0;
}

const isAlive = (health) => health > 0;

const canCastSpell = (currentMana, spellCost, isStunned) => {
  return currentMana >= spellCost && !isStunned;
};

function getPresentation(name, characterClass, level) {
  return `${name} — ${characterClass} (Nivel ${level})`;
}

const enemyDefense = 20;
const spellCost = 30;
const isStunned = false;

console.log(getPresentation(name, characterClass, level));
console.log("Alive:", isAlive(health));
console.log("Damage:", calculateDamage(attack, enemyDefense));
console.log("Can cast:", canCastSpell(mana, spellCost, isStunned));