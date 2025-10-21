# Quick Start Guide - Madura Lang

## Instalasi Cepat

```bash
# Install dari NPM (setelah publish)
npm install -g madura-lang

# Atau clone dari GitHub
git clone https://github.com/your-username/madura-lang.git
cd madura-lang
npm install
npm link
```

## Menjalankan Program Pertama

### 1. Buat file `hello.mdr`:

```madura
nyetak "Halo dari Madura Lang!"
```

### 2. Jalankan:

```bash
madura hello.mdr
# atau
madura-cli hello.mdr
```

## Contoh Cepat

### Variabel
```madura
badha nama = "Ahmad"
tetep umur = 25
nyetak "Jeneng: " + nama
nyetak "Umur: " + umur
```

### Fungsi
```madura
angguy tambah(a, b) {
  pabeli a + b
}

badha hasil = tambah(5, 3)
nyetak hasil  // Output: 8
```

### Kondisional
```madura
badha nilai = 85

mon (nilai lebbi dhari 80) {
  nyetak "Bagus!"
} tape {
  nyetak "Cukup"
}
```

### Loop
```madura
// While
badha i = 1
saterossa (i korang dhari 6) {
  nyetak i
  i = i + 1
}

// For
bitong (badha j = 1; j korang dhari 6; j = j + 1) {
  nyetak j
}

// For-of
badha angka = [1, 2, 3, 4, 5]
jijji'i (badha n dhari angka) {
  nyetak n
}
```

### Array & Object
```madura
// Array
badha buah = ["mangga", "jeruk", "apel"]
nyetak buah[0]

// Object
badha orang = {
  jeneng: "Budi",
  umur: 20
}
nyetak orang.jeneng
```

## Contoh Program Lengkap

```madura
// Program menghitung faktorial

angguy faktorial(n) {
  mon (n korang dhari 2) {
    pabeli 1
  }
  pabeli n * faktorial(n - 1)
}

nyetak "=== Kalkulator Faktorial ==="

badha angka = 5
badha hasil = faktorial(angka)

nyetak "Faktorial dari " + angka + " adalah " + hasil
```

## Menjalankan Contoh

```bash
# Contoh sederhana
madura contoh-sederhana.mdr

# Contoh kalkulator
madura contoh-kalkulator.mdr

# Contoh sorting
madura contoh-sorting.mdr

# Contoh game
madura contoh-game.mdr

# Contoh lengkap
madura contoh.mdr
```

## Tips

1. **File Extension**: Selalu gunakan `.mdr` untuk file Madura Lang
2. **Komentar**: Gunakan `//` untuk komentar satu baris
3. **String**: Bisa pakai `"double quotes"` atau `'single quotes'`
4. **Debugging**: Gunakan `nyetak` untuk print/log nilai

## Referensi Cepat

| JavaScript | Madura Lang |
|------------|-------------|
| `let` | `badha` |
| `const` | `tetep` / `konce` |
| `if` | `mon` |
| `else` | `tape` |
| `function` | `angguy` |
| `return` | `pabeli` |
| `console.log` | `nyetak` |
| `while` | `saterossa` |
| `for` | `bitong` |
| `true` | `bhendher` |
| `false` | `sala` |
| `&&` | `sareng` |
| `||` | `tabe` |
| `!` | `tak` |

## Next Steps

- Baca [README.md](README.md) untuk dokumentasi lengkap
- Lihat [kamus.txt](kamus.txt) untuk semua kata kunci
- Eksplorasi contoh-contoh di folder project
- Buat program Anda sendiri!

## Bantuan

Jika mengalami error:
1. Pastikan syntax sudah benar (cek kamus.txt)
2. Lihat pesan error untuk petunjuk
3. Coba run contoh yang sudah ada
4. Buka issue di GitHub

---

Selamat ngoding pake Madura Lang! 🚀
