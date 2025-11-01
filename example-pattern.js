// Relíquia Funk 2 - Example Strudel Pattern
// Use at: https://strudel.cc

samples('github:jayquan75/reliquia-funk-2-samples/main')

// Classic Brazilian Funk Montagem
stack(
  s("rfbeat:0").cpm(130/4),
  s("rfvocal:5 rfvocal:8 rfvocal:12 rfvocal:15").gain(0.85),
  s("~ rfsnare:0 ~ rfsnare:1").gain(0.7),
  s("~ ~ ~ rffill:0").every(4, x => x)
).cpm(130/4)
