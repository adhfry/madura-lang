#!/usr/bin/env node

import fs from "fs";
import path from "path";
import peg from "pegjs";
import { fileURLToPath } from "url";
import { jalankan } from "./interpreter.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const grammarPath = path.join(__dirname, "madura.pegjs");

// Baca dan generate parser dari grammar
let parser;
try {
  const grammar = fs.readFileSync(grammarPath, "utf-8");
  parser = peg.generate(grammar);
} catch (err) {
  console.error(`Kasalahan pas maos grammar file: ${err.message}`);
  process.exit(1);
}

// Dapatkan nama file .mdr dari argumen terminal
const args = process.argv.slice(2);

// Show help
if (args.length === 0 || args[0] === "--help" || args[0] === "-h") {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║            MADURA LANG - CLI Tool v1.0.0              ║
║        Bahasa Pemrograman Berbasis Bahasa Madura      ║
╚═══════════════════════════════════════════════════════╝

📖 PENGGUNAAN:
   madura <file.mdr>
   madura-cli <file.mdr>

📝 CONTOH:
   madura contoh.mdr
   madura-cli contoh-sederhana.mdr

🔗 DOKUMENTASI:
   README.md        - Dokumentasi lengkap
   QUICKSTART.md    - Panduan cepat
   API.md           - API documentation
   kamus.txt        - Kamus kata kunci

💡 CONTOH PROGRAM:
   contoh.mdr               - Demo lengkap semua fitur
   contoh-sederhana.mdr     - Hello world & dasar
   contoh-kalkulator.mdr    - Program kalkulator
   contoh-sorting.mdr       - Algoritma bubble sort
   contoh-game.mdr          - Game tebak angka

🌐 REPOSITORY:
   https://github.com/adhfry/madura-lang

📦 NPM:
   npm install -g madura-lang

🙋 BANTUAN:
   --help, -h       - Tampilkan pesan ini
   --version, -v    - Tampilkan versi

Terima kasih sudah menggunakan Madura Lang! 🚀
Ngoding angguy bhasa Madura Kanak! 🌴
`);
  process.exit(0);
}

// Show version
if (args[0] === "--version" || args[0] === "-v") {
  console.log("Madura Lang v1.0.0");
  process.exit(0);
}

const namaFile = args[0];

// Baca dan jalankan kode dari file .mdr
try {
  const kode = fs.readFileSync(namaFile, "utf-8");

  try {
    const ast = parser.parse(kode);
    jalankan(ast);
  } catch (parseErr) {
    console.error(`\n❌ Kasalahan Parse (Syntax Error):`);
    console.error(parseErr.message);
    if (parseErr.location) {
      console.error(
        `Baris ${parseErr.location.start.line}, kolom ${parseErr.location.start.column}`
      );
    }
    process.exit(1);
  }
} catch (err) {
  if (err.code === "ENOENT") {
    console.error(
      `\n❌ Kasalahan: File "${namaFile}" tade' (tidak ditemukan)!`
    );
  } else {
    console.error(`\n❌ Kasalahan: ${err.message}`);
  }
  process.exit(1);
}
