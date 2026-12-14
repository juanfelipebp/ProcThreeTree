# Escribe en la receta los valores [height, radius, spread] que imprime calibrar.js (última línea, JSON).
# Uso: node scripts/bosque-seco/calibrar.js | tail -1 | python3 scripts/bosque-seco/escribir.py
import json, sys
cal = json.loads(sys.stdin.read())
p = 'src/plants/countries/colombia-bosque-seco.js'; s = open(p).read()
f = lambda x: (str(x)[1:] if 0 < x < 1 else str(x))
for name, (h, r, sp) in cal.items():
    i = s.index(f"'{name}'"); k = s.index('[', s.index('canopy(', i)); e = s.index(']', k)
    v = s[k + 1:e].split(','); v[0], v[1], v[3] = f(h), f(r), f(sp)
    s = s[:k + 1] + ','.join(v) + s[e:]
open(p, 'w').write(s)
print('ok', len(cal))
