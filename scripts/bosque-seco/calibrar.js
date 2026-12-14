// Ajusta altura, grosor del tronco (radius) y ancho de copa (spread) de cada especie del piloto
// hasta que el árbol generado mida lo que miden los árboles de campo. Imprime los valores para la receta.
// Uso: node scripts/bosque-seco/calibrar.js
import { readFileSync } from 'node:fs'
import { grow } from '../../src/grow.js'
import { rules } from '../../src/rules.js'
import { measureSpecimen } from '../../src/studies/measure.js'
import { bosqueSecoCaribe } from '../../src/plants/countries/colombia-bosque-seco.js'

const campo = JSON.parse(readFileSync(new URL('../../datos/medidas_campo.json', import.meta.url)))
const clave = (n) => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ /g, '_')
// Donde el campo tiene pocos árboles o solo jóvenes, la meta sale de la ficha (adulto típico).
// Copa: relación ancho/altura del árbol aislado en el dibujo de la cartilla (medida en la imagen). En las
// parcelas la copa es más angosta porque crece entre otros árboles (campo: copa_sobre_altura).
const dibujo = { vara_de_humo: .73, guacimo: 1.32, ceiba_de_leche: .79, hobo: .66, guarumo: .61, santacruz: .73,
  majagua_colora: .7, roble_rosado: .84, polvillo: .68, ceiba_bonga: .82 }
const ficha = {
  polvillo: { h: 12, dap: 30, copa: 0.8 },
  roble_rosado: { h: 15, dap: 35, copa: 0.7 },
  ceiba_bonga: { h: 26, dap: 120, copa: 0.75 },
}
const mide = (p) => {
  const g = grow(rules(p))
  try { return measureSpecimen(g, true) } finally { g.wood.dispose(); g.foliage.dispose() }
}
const out = []
for (const sp of bosqueSecoCaribe) {
  const k = clave(sp.name), c = campo[k]
  const meta = { ...(ficha[k] ?? { h: c.h_p90, dap: c.dap_p90 }), copa: dibujo[k] }
  let { height, radius, spread } = rules({ species: sp.name })
  let m
  for (let i = 0; i < 6; i++) {
    m = mide({ species: sp.name, height, radius, spread })
    const dap = m.diameter * 100, ratio = (2 * m.crown) / m.height
    height *= meta.h / m.height
    radius *= Math.pow(meta.dap / dap, 0.9)
    spread = Math.min(1.2, Math.max(0.12, spread * Math.pow(meta.copa / ratio, 0.8)))
  }
  m = mide({ species: sp.name, height, radius, spread })
  out.push({ especie: sp.name, height: +height.toFixed(2), radius: +radius.toFixed(3), spread: +spread.toFixed(3),
    altura: +m.height.toFixed(1), meta_h: meta.h, dap: +(m.diameter * 100).toFixed(1), meta_dap: meta.dap,
    copa_altura: +((2 * m.crown) / m.height).toFixed(2), meta_copa: meta.copa })
}
console.table(out)
console.log(JSON.stringify(Object.fromEntries(out.map((o) => [o.especie, [o.height, o.radius, o.spread]]))))
