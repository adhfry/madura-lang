# Panduan Publish ke NPM

## Persiapan

### 1. Pastikan Akun NPM
- Daftar di [npmjs.com](https://www.npmjs.com) jika belum punya akun
- Login via terminal:
  ```bash
  npm login
  ```

### 2. Cek Package Name
- Pastikan nama package belum digunakan:
  ```bash
  npm search madura-lang
  ```
- Jika sudah ada, ganti nama di `package.json`

### 3. Update Repository URL
- Edit `package.json`
- Ganti URL repository dengan URL GitHub Anda:
  ```json
  "repository": {
    "type": "git",
    "url": "https://github.com/USERNAME/madura-lang.git"
  }
  ```

### 4. Test Lokal
```bash
# Test program
npm test

# Test instalasi lokal
npm link

# Test command
madura-cli contoh.mdr
madura contoh.mdr
```

## Publish ke NPM

### 1. Pastikan Semua File Benar
```bash
# Cek files yang akan di-publish
npm pack --dry-run
```

### 2. Publish
```bash
# Publish versi pertama
npm publish

# Jika nama sudah diambil, bisa gunakan scoped package
npm publish --access public
```

### 3. Update Version (untuk update selanjutnya)
```bash
# Patch update (1.0.0 -> 1.0.1)
npm version patch

# Minor update (1.0.0 -> 1.1.0)
npm version minor

# Major update (1.0.0 -> 2.0.0)
npm version major

# Publish update
npm publish
```

## Setelah Publish

### 1. Verifikasi Package
- Cek di [npmjs.com/package/madura-lang](https://npmjs.com/package/madura-lang)
- Pastikan README.md tampil dengan benar

### 2. Test Instalasi Global
```bash
# Unlink dulu jika sudah di-link
npm unlink -g madura-lang

# Install dari NPM
npm install -g madura-lang

# Test
madura-cli contoh.mdr
```

### 3. Update GitHub
```bash
# Pastikan semua sudah di-commit
git add .
git commit -m "v1.0.0 - Initial release"
git tag v1.0.0
git push origin main --tags
```

## Marketing & Promosi

### 1. Buat GitHub Repository yang Menarik
- ✅ README.md lengkap dengan contoh
- ✅ LICENSE file
- ✅ .gitignore
- ✅ Contoh program yang menarik
- ✅ GitHub Topics/Tags yang relevan

### 2. Promosikan
- Share di social media (Twitter, LinkedIn, Facebook)
- Posting di komunitas:
  - Reddit r/ProgrammingLanguages
  - Dev.to
  - Hacker News
  - Komunitas programmer Indonesia
- Buat artikel/tutorial tentang Madura Lang

### 3. Dokumentasi Tambahan
- Buat GitHub Wiki
- Video tutorial YouTube
- Blog post tentang pembuatan bahasa pemrograman

## Maintenance

### Checklist Update
- [ ] Fix bugs yang dilaporkan
- [ ] Tambah fitur baru sesuai feedback
- [ ] Update dokumentasi
- [ ] Update version number
- [ ] Test semua fitur
- [ ] Commit & push ke GitHub
- [ ] Publish ke NPM

### Version Numbering
Format: `MAJOR.MINOR.PATCH` (e.g., 1.2.3)
- **MAJOR**: Breaking changes
- **MINOR**: New features, backward compatible
- **PATCH**: Bug fixes

## Troubleshooting

### Error: "Package name already exists"
- Ganti nama di package.json
- Atau gunakan scoped package: `@username/madura-lang`

### Error: "You must be logged in to publish"
```bash
npm logout
npm login
```

### Error: "Permission denied"
- Pastikan Anda owner/maintainer package
- Atau publish sebagai scoped package

### Update tidak muncul di NPM
- Tunggu beberapa menit untuk propagasi
- Clear npm cache: `npm cache clean --force`

## Resources

- [NPM Documentation](https://docs.npmjs.com/)
- [Semantic Versioning](https://semver.org/)
- [Package.json Documentation](https://docs.npmjs.com/cli/v8/configuring-npm/package-json)

---

Selamat! Madura Lang siap untuk di-share ke dunia! 🚀
