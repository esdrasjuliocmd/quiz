const fs = require('fs');
const path = require('path');

// Carregar todas as partes
const p1 = require('./cartas_profecias_parte1.js');
const p2 = require('./cartas_profecias_parte2.js');
const p3 = require('./cartas_profecias_parte3.js');
const p4 = require('./cartas_profecias_parte4.js');
const p5 = require('./cartas_profecias_parte5.js');
const p6 = require('./cartas_profecias_parte6.js');

const todasCartas = [
  ...p1.CARTAS_GENESIS,
  ...p2.CARTAS_TITO,
  ...p3.CARTAS_TERREMOTOS,
  ...p4.CARTAS_CRISE,
  ...p5.CARTAS_PREGACAO,
  ...p6.CARTAS_MESSIAS
];

console.log(`Total de cartas: ${todasCartas.length}`);

// Estatísticas
const categorias = {};
const dificuldades = {};
todasCartas.forEach(c => {
  categorias[c.categoria] = (categorias[c.categoria] || 0) + 1;
  dificuldades[c.dificuldade] = (dificuldades[c.dificuldade] || 0) + 1;
});
console.log('\nPor categoria:');
Object.entries(categorias).forEach(([k,v]) => console.log(`  ${k}: ${v}`));
console.log('\nPor dificuldade:');
Object.entries(dificuldades).forEach(([k,v]) => console.log(`  ${k}: ${v}`));

// Salvar JSON final
const jsonPath = path.join(__dirname, 'cartas_profecias.json');
fs.writeFileSync(jsonPath, JSON.stringify(todasCartas, null, 2), 'utf8');
console.log(`\nJSON salvo: ${jsonPath}`);
