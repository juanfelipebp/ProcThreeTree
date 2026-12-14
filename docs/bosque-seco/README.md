# Árboles del bosque seco tropical del Caribe (piloto)

Diez especies del bosque seco de los Montes de María agregadas al generador. Cada una sale de dos fuentes:

- **Forma, hoja, corteza, flor y fruto:** fichas de especie de un vivero comunitario de la región.
- **Medidas:** parcelas de restauración (2026) y un bosque vecino (2021-2024), en `datos/medidas_campo.json`.

| Especie | Nombre científico | Altura (m) | DAP (cm) | Copa / altura |
|---|---|---|---|---|
| Vara de humo | *Cordia alliodora* | 17,4 | 23 | 0,73 |
| Guácimo | *Guazuma ulmifolia* | 12 | 19 | 1,32 |
| Ceiba de leche | *Hura crepitans* | 16 | 38 | 0,79 |
| Hobo | *Spondias mombin* | 16 | 40 | 0,66 |
| Guarumo | *Cecropia peltata* | 17 | 25 | 0,61 |
| Santacruz | *Astronium graveolens* | 16 | 20 | 0,73 |
| Majagua colorá | *Pseudobombax septenatum* | 15 | 46 | 0,70 |
| Roble rosado | *Tabebuia rosea* | 15 | 35 | 0,84 |
| Polvillo | *Handroanthus ochraceus* | 12 | 30 | 0,68 |
| Ceiba bonga | *Ceiba pentandra* | 26 | 120 | 0,82 |

- Altura y DAP son el percentil 90 de los fustales medidos (DAP ≥ 10 cm).
- Polvillo, roble rosado y ceiba bonga usan los valores de la ficha, porque en campo hay pocos árboles o solo jóvenes.
- La copa es la del árbol aislado de la ficha. Dentro del bosque la copa es más angosta: entre 0,50 y 0,79 de la altura.

## Cómo se usa

```bash
npm install
npx vite --port 5181                          # abre http://localhost:5181/?species=Guácimo
node scripts/bosque-seco/medir.js             # mide los árboles generados contra el campo
node scripts/bosque-seco/calibrar.js | tail -1 | python3 scripts/bosque-seco/escribir.py   # recalibra
```

Las recetas están en `src/plants/countries/colombia-bosque-seco.js`. Aparecen en el catálogo de Colombia.

## Lo que falta

- **Guarumo:** le falta el candelabro de pocas ramas con manojos de hojas grandes en las puntas.
- **Majagua colorá y ceiba bonga:** el tronco de botella y las bambas quedan más delgados que en la ficha.
- **Polvillo y roble rosado:** las flores se ven como hojas de color. Faltan los ramilletes de trompetas.
- **Época seca:** muchas especies botan las hojas en el verano. La forma de crecimiento `winter` sirve de base.
- **Etapas:** plántula, latizal y fustal, con la forma de crecimiento `sapling` y la edad.
