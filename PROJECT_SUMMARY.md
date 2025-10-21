# Madura Lang - Project Summary

## 📋 Overview

**Madura Lang** adalah bahasa pemrograman esoterik berbasis Bahasa Madura yang memungkinkan programmer menulis kode menggunakan kata-kata dari bahasa daerah Madura.

**Status:** ✅ Ready for Release v1.0.0  
**License:** MIT  
**Author:** Ahda Firly Barori

---

## 🎯 Tujuan Project

1. **Pelestarian Budaya**: Melestarikan bahasa Madura melalui teknologi
2. **Edukasi**: Membuat pemrograman lebih accessible dengan bahasa lokal
3. **Kreativitas**: Menyediakan platform untuk eksperimen bahasa pemrograman
4. **Komunitas**: Membangun komunitas programmer Madura

---

## ✨ Fitur Lengkap

### Core Features
- ✅ **Variables**: badha, ngangguy, tetep/konce
- ✅ **Data Types**: number, string, boolean, null, undefined, array, object
- ✅ **Operators**: Arithmetic, comparison, logical, unary
- ✅ **Control Flow**: if-else, switch-case
- ✅ **Loops**: while, for, for-of dengan break/continue
- ✅ **Functions**: Deklarasi, parameter, return, rekursi
- ✅ **Exception Handling**: try-catch-finally, throw
- ✅ **Advanced**: Member access, array indexing, function calls
- ✅ **Comments**: Single-line comments dengan //
- ✅ **String Escaping**: \n, \t, \\, dll

### CLI Features
- ✅ Executable commands: `madura` dan `madura-cli`
- ✅ Clear error messages dalam Bahasa Madura
- ✅ Support untuk .mdr file extension

---

## 📁 Struktur File

```
madura-lang/
├── 📄 Core Files
│   ├── cli.js              # CLI entry point
│   ├── interpreter.js      # Runtime interpreter
│   ├── madura.pegjs        # PEG.js grammar definition
│   └── kamus.txt           # Bahasa Madura dictionary
│
├── 📚 Documentation
│   ├── README.md           # Main documentation
│   ├── QUICKSTART.md       # Quick start guide
│   ├── API.md              # Developer API docs
│   ├── PUBLISH.md          # NPM publishing guide
│   ├── CHANGELOG.md        # Version history
│   ├── CONTRIBUTING.md     # Contribution guide
│   └── PROJECT_SUMMARY.md  # This file
│
├── 🎓 Examples
│   ├── contoh.mdr          # Comprehensive demo
│   ├── contoh-sederhana.mdr    # Simple hello world
│   ├── contoh-kalkulator.mdr   # Calculator
│   ├── contoh-sorting.mdr      # Bubble sort
│   ├── contoh-game.mdr         # Number guessing game
│   └── test-simple.mdr         # Quick test
│
├── ⚙️ Configuration
│   ├── package.json        # NPM configuration
│   ├── .gitignore          # Git ignore rules
│   ├── .npmignore          # NPM ignore rules
│   └── LICENSE             # MIT license
│
└── 📦 Dependencies
    └── node_modules/       # NPM packages
```

---

## 🔧 Technical Stack

- **Parser**: PEG.js (Parsing Expression Grammar)
- **Runtime**: Node.js (ES Modules)
- **Language**: JavaScript (ES6+)
- **Platform**: Cross-platform (Windows, macOS, Linux)

### Architecture

```
┌─────────────┐
│   .mdr     │  Source Code
│   File     │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  PEG.js     │  Parser
│  Grammar    │  (madura.pegjs)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│    AST      │  Abstract Syntax Tree
│  (JSON)     │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Interpreter │  Executor
│(interpreter.js)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Output    │  Console Output
└─────────────┘
```

---

## 📊 Language Keywords Mapping

| JavaScript | Madura Lang | Arti |
|------------|-------------|------|
| `let` | `badha` | Ada |
| `var` | `ngangguy` | Menggunakan |
| `const` | `tetep` / `konce` | Tetap |
| `if` | `mon` | Kalau/Jika |
| `else` | `tape` | Tapi |
| `switch` | `gante` | Ganti |
| `case` | `bila` | Bila |
| `default` | `biasana` / `laenna` | Biasanya / Lainnya |
| `function` | `angguy` | Fungsi |
| `return` | `pabeli` | Kembali |
| `console.log` | `nyetak` / `pa'berri'en` | Cetak / Berikan |
| `while` | `saterossa` | Seterusnya |
| `for` | `bitong` | Hitung |
| `for...of` | `jijji'i` | Jelajahi |
| `break` | `ambu` | Ambil/Hentikan |
| `continue` | `terros` | Terus |
| `true` | `bhendher` | Benar |
| `false` | `sala` | Salah |
| `null` | `kosong` | Kosong |
| `undefined` | `tade'` | Tidak Ada |
| `try` | `coba` | Coba |
| `catch` | `tangkep` | Tangkap |
| `finally` | `pokokna` | Pokoknya |
| `throw` | `ontallaghi` | Lempar |
| `===` | `paddhang` | Sama Persis |
| `==` | `pada bi` | Sama Dengan |
| `!==` | `ta' paddhang` | Tidak Sama Persis |
| `!=` | `ta' pada` | Tidak Sama |
| `>` | `lebbi dhari` | Lebih Dari |
| `<` | `korang dhari` | Kurang Dari |
| `&&` | `sareng` | Dan |
| `||` | `tabe` | Atau |
| `!` | `tak` | Tidak |

---

## 🚀 Quick Start

### Installation
```bash
npm install -g madura-lang
```

### Run Program
```bash
madura program.mdr
```

### Example Program
```madura
angguy faktorial(n) {
  mon (n korang dhari 2) {
    pabeli 1
  }
  pabeli n * faktorial(n - 1)
}

badha hasil = faktorial(5)
nyetak "Hasil: " + hasil
```

---

## 📈 Development Status

### ✅ Completed (v1.0.0)
- [x] Complete grammar definition
- [x] Full interpreter implementation
- [x] CLI tool
- [x] Comprehensive documentation
- [x] Multiple example programs
- [x] NPM package configuration
- [x] Error handling
- [x] Scope management
- [x] Function recursion
- [x] Exception handling

### 🔄 In Progress
- [ ] Unit tests
- [ ] GitHub Actions CI/CD
- [ ] NPM publication

### 🎯 Future Plans (v2.0+)
- [ ] Module system (import/export)
- [ ] Class & OOP
- [ ] Async/Await
- [ ] Standard library
- [ ] REPL mode
- [ ] Debugger
- [ ] VS Code extension
- [ ] Syntax highlighting
- [ ] Better error messages with line numbers
- [ ] Source maps
- [ ] Performance optimization

---

## 📦 Publishing to NPM

### Pre-requisites
1. NPM account
2. Verify package name availability
3. Update repository URL in package.json

### Steps
```bash
# Login to NPM
npm login

# Test locally
npm test
npm link
madura contoh.mdr

# Publish
npm publish
```

See [PUBLISH.md](PUBLISH.md) for detailed guide.

---

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Ways to Contribute
- 🐛 Report bugs
- 💡 Suggest features
- 📝 Improve documentation
- 💻 Submit code
- 🌍 Add translations
- 🎓 Create tutorials

---

## 📊 Project Stats

- **Lines of Code**: ~800 (grammar + interpreter + cli)
- **Keywords**: 40+
- **Example Programs**: 6
- **Documentation Pages**: 8
- **Supported Platforms**: Windows, macOS, Linux
- **Node.js Version**: >=14.0.0

---

## 🎓 Use Cases

1. **Education**: Belajar programming dengan bahasa lokal
2. **Cultural Preservation**: Dokumentasi bahasa Madura
3. **Creative Coding**: Eksperimen dengan esoteric programming
4. **Community Building**: Platform untuk komunitas Madura
5. **Research**: Study language design dan interpreters

---

## 🔗 Resources

- **Repository**: https://github.com/your-username/madura-lang
- **NPM**: https://npmjs.com/package/madura-lang
- **Documentation**: README.md, QUICKSTART.md, API.md
- **Examples**: contoh*.mdr files
- **Support**: GitHub Issues

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details.

Copyright (c) 2024 Ahda Firly Barori

---

## 🙏 Acknowledgments

- Komunitas Madura untuk inspirasi bahasa
- PEG.js untuk parser generator
- Node.js ecosystem
- Open source community

---

## 📞 Contact

- **Author**: Ahda Firly Barori
- **Email**: [your-email]
- **GitHub**: [your-github]
- **Twitter**: [your-twitter]

---

## 🎉 Fun Facts

- First esoteric programming language in Bahasa Madura
- Supports full Turing-complete operations
- Can implement any algorithm like JavaScript
- Fibonacci in 5 lines of Madura code!

---

**Madura Lang** - Ngoding pake basa Madura! 🌴🚀

*"Bringing local culture to global technology"*
