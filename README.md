# Relíquia Funk 2 - Sample Pack for Strudel

Brazilian Funk sample pack organized for [Strudel](https://strudel.cc).

## 📦 Contents

- **rfvocal** - 90 vocal samples (MC vocals, ad-libs)
- **rfbeat** - 42 beat loops (funk carioca rhythms)
- **rfsnare** - 15 snare/caixa samples
- **rfbass** - 808 bass samples
- **rffx** - 6 sound effects
- **rffill** - 4 drum fills/transitions
- **rfstab** - Stabs and one-shots

## 🎵 Usage in Strudel

```javascript
// Load the pack
samples('github:jayquan75/reliquia-funk-2-samples/main')

// Basic montagem pattern
s("rfbeat:0").cpm(130/4)

// With vocals
stack(
  s("rfbeat:10"),
  s("rfvocal:5 rfvocal:8 rfvocal:12").gain(0.9)
).cpm(130/4)
```

See [example-pattern.js](example-pattern.js) for more examples.

## 🔗 Links

- [Use in Strudel](https://strudel.cc)
- [Strudel Documentation](https://strudel.cc/learn/)

## 📄 License

Original: JF No Beat - Pack Relíquia Funk 2  
Organized by @jayquan75
