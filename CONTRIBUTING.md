# Contributing to Madura Lang

Terima kasih atas ketertarikan Anda untuk berkontribusi pada Madura Lang! 🎉

## Cara Berkontribusi

Ada banyak cara untuk berkontribusi:

### 1. 🐛 Melaporkan Bug
- Gunakan GitHub Issues
- Berikan deskripsi jelas tentang bug
- Sertakan kode .mdr yang menyebabkan error
- Jelaskan behavior yang diharapkan vs actual
- Sertakan informasi environment (OS, Node version)

**Template Bug Report:**
```
**Deskripsi Bug:**
[Jelaskan bug dengan jelas]

**Kode untuk Reproduce:**
```madura
// kode yang error
```

**Expected Behavior:**
[Apa yang seharusnya terjadi]

**Actual Behavior:**
[Apa yang sebenarnya terjadi]

**Environment:**
- OS: [Windows/Mac/Linux]
- Node version: [x.x.x]
- Madura Lang version: [x.x.x]
```

### 2. 💡 Mengusulkan Fitur
- Buka GitHub Issues dengan label "enhancement"
- Jelaskan fitur yang diusulkan
- Berikan use case dan contoh
- Diskusikan implementasi yang mungkin

### 3. 📝 Memperbaiki Dokumentasi
- Typo, grammar, atau penjelasan yang kurang jelas
- Tambahkan contoh program
- Terjemahkan dokumentasi
- Perbaiki atau tambahkan komentar di kode

### 4. 💻 Kontribusi Kode

## Development Setup

### Prerequisites
- Node.js >= 14.0.0
- npm atau yarn
- Git

### Setup Local Development

1. **Fork repository**
   ```bash
   # Klik tombol "Fork" di GitHub
   ```

2. **Clone fork Anda**
   ```bash
   git clone https://github.com/YOUR-USERNAME/madura-lang.git
   cd madura-lang
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Link untuk testing**
   ```bash
   npm link
   ```

5. **Test instalasi**
   ```bash
   madura contoh.mdr
   ```

## Development Workflow

### 1. Buat Branch Baru
```bash
git checkout -b fitur-nama-fitur
# atau
git checkout -b fix-nama-bug
```

### 2. Buat Perubahan

**Struktur Project:**
```
madura-lang/
├── cli.js           # CLI entry point - ubah jika perlu modify CLI
├── interpreter.js   # Interpreter - tambah/ubah runtime behavior
├── madura.pegjs     # Grammar - tambah/ubah syntax
├── kamus.txt        # Dictionary - tambah keywords baru
├── README.md        # Main documentation
└── contoh*.mdr      # Example programs - tambah contoh
```

**Guideline:**
- Ikuti code style yang ada
- Tambahkan komentar untuk kode kompleks
- Update dokumentasi jika perlu
- Buat contoh untuk fitur baru

### 3. Test Perubahan

```bash
# Test manual
node cli.js contoh.mdr

# Test dengan contoh spesifik
node cli.js contoh-sederhana.mdr
node cli.js contoh-kalkulator.mdr

# Test fitur baru Anda
node cli.js test-fitur-baru.mdr
```

### 4. Commit Changes

```bash
git add .
git commit -m "feat: tambah fitur X"
# atau
git commit -m "fix: perbaiki bug Y"
# atau
git commit -m "docs: update dokumentasi Z"
```

**Commit Message Convention:**
- `feat:` - Fitur baru
- `fix:` - Bug fix
- `docs:` - Perubahan dokumentasi
- `style:` - Formatting, missing semicolons, etc
- `refactor:` - Refactoring kode
- `test:` - Tambah atau update tests
- `chore:` - Maintenance tasks

### 5. Push ke Fork
```bash
git push origin fitur-nama-fitur
```

### 6. Buat Pull Request
- Buka GitHub dan buat Pull Request
- Berikan deskripsi jelas tentang perubahan
- Reference issue yang terkait (jika ada)
- Tunggu review

## Code Style Guide

### JavaScript Style
- Use ES6+ features
- 2 spaces untuk indentation
- Gunakan `const` atau `let`, hindari `var`
- Arrow functions untuk callbacks
- Descriptive variable names

**Contoh:**
```javascript
// Good
const evaluasiExpression = (node, lingkungan) => {
  if (node.type === "Number") {
    return node.value;
  }
};

// Bad
var eval = function(n, l) {
  if (n.t == "Number") return n.v;
}
```

### PEG.js Grammar Style
- Konsisten dengan style yang ada
- Tambahkan komentar untuk rules kompleks
- Group related rules bersama

### Madura Lang Style
- Konsisten dengan kamus.txt
- Gunakan naming yang jelas dan Madura asli
- Tambahkan alternatif jika ada sinonim

## Adding New Features

### Menambah Keyword Baru

1. **Update kamus.txt**
   ```
   new_keyword = kata_baru
   ```

2. **Update madura.pegjs**
   ```pegjs
   // Tambah ke ReservedWord
   ReservedWord = ... / "kata_baru"
   
   // Buat rule baru
   NewStatement
     = "kata_baru" _ ... {
         return { type: "NewStatement", ... };
       }
   
   // Tambah ke StatementCore
   StatementCore
     = NewStatement
     / ...
   ```

3. **Update interpreter.js**
   ```javascript
   case "NewStatement":
     // Implementation
     break;
   ```

4. **Buat contoh program**
   ```madura
   // contoh-keyword-baru.mdr
   kata_baru ...
   ```

5. **Update dokumentasi**
   - README.md
   - API.md (jika perlu)
   - CHANGELOG.md

### Menambah Operator Baru

1. Update grammar di section Expression
2. Handle di evaluasiExpression()
3. Test dengan contoh

## Testing

### Manual Testing Checklist
- [ ] Program contoh berjalan tanpa error
- [ ] Fitur baru bekerja sesuai expected
- [ ] Tidak break fitur yang sudah ada
- [ ] Error messages masuk akal
- [ ] Dokumentasi up-to-date

### Test Cases (Future)
```javascript
// test/feature.test.js
describe("Feature Baru", () => {
  it("should work as expected", () => {
    const code = `kata_baru ...`;
    const ast = parser.parse(code);
    const result = jalankan(ast);
    expect(result).to.equal(...);
  });
});
```

## Documentation

Update dokumentasi untuk setiap perubahan:
- **README.md** - Untuk user-facing features
- **API.md** - Untuk internal API changes
- **QUICKSTART.md** - Untuk contoh quick start
- **CHANGELOG.md** - Untuk semua changes

## Pull Request Process

1. ✅ Pastikan kode berjalan tanpa error
2. ✅ Update dokumentasi
3. ✅ Tambahkan contoh jika applicable
4. ✅ Write descriptive PR message
5. ✅ Respond to review feedback
6. ✅ Squash commits jika perlu

### PR Template
```markdown
## Deskripsi
[Jelaskan perubahan yang dibuat]

## Tipe Perubahan
- [ ] Bug fix
- [ ] Fitur baru
- [ ] Breaking change
- [ ] Dokumentasi

## Testing
- [ ] Test dengan contoh program
- [ ] Tidak break existing features
- [ ] Dokumentasi di-update

## Screenshots (jika applicable)
[Tambahkan screenshots]

## Checklist
- [ ] Code mengikuti style guide
- [ ] Self-review sudah dilakukan
- [ ] Dokumentasi di-update
- [ ] Tidak ada breaking changes (atau dijelaskan)
```

## Community

- 💬 Diskusi di GitHub Discussions
- 🐦 Follow updates di Twitter (coming soon)
- 📧 Email untuk pertanyaan: your-email@example.com

## Code of Conduct

- Bersikap hormat kepada semua kontributor
- Terima kritik konstruktif
- Fokus pada apa yang terbaik untuk komunitas
- Gunakan bahasa yang sopan dan profesional

## Recognition

Semua kontributor akan dicantumkan di:
- README.md Contributors section
- CHANGELOG.md untuk perubahan spesifik
- GitHub Contributors page

## Questions?

Jika ada pertanyaan tentang contributing:
- Buka GitHub Issue dengan label "question"
- Email ke maintainer
- Diskusi di GitHub Discussions

---

Terima kasih sudah berkontribusi! Bersama kita buat Madura Lang lebih baik! 🚀

**Madura Lang Team**
