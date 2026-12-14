// Mide las 10 especies del piloto (altura, tronco a 1,3 m y radio de copa) y las compara con el campo.
// Uso: node scripts/bosque-seco/medir.js
import { readFileSync } from 'node:fs'
import { grow } from '../../src/grow.js'
import { rules } from '../../src/rules.js'
import { measureSpecimen } from '../../src/studies/measure.js'
import { bosqueSecoCaribe } from '../../src/plants/countries/colombia-bosque-seco.js'

const campo = JSON.parse(readFileSync(new URL('../../datos/medidas_campo.json', import.meta.url)))
const clave = (n) => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ /g, '_')
const filas = []
for (const p of bosqueSecoCaribe) {
  const g = grow(rules({ species: p.name }))
  const m = measureSpecimen(g, true)
  g.wood.dispose(); g.foliage.dispose()
  const c = campo[clave(p.name)] ?? {}
  filas.push({
    especie: p.name,
    altura: +m.height.toFixed(1), altura_campo_p90: c.h_p90,
    dap_cm: +(m.diameter * 100).toFixed(1), dap_campo_p90: c.dap_p90,
    copa_diam: +(2 * m.crown).toFixed(1), copa_sobre_altura: +((2 * m.crown) / m.height).toFixed(2), campo_copa_sobre_altura: c.copa_sobre_altura,
  })
}
console.table(filas)
