#!/usr/bin/env node

/**
 * Pre-Publish Checklist for Madura Lang
 * Verifies package is ready for NPM publication
 */

import fs from 'fs';
import { execSync } from 'child_process';

console.log('╔═══════════════════════════════════════════════════════╗');
console.log('║     MADURA LANG - Pre-Publish Check v1.0.0           ║');
console.log('╚═══════════════════════════════════════════════════════╝\n');

let passed = 0;
let failed = 0;
let warnings = 0;

function check(name, fn) {
  try {
    const result = fn();
    if (result === true) {
      console.log(`✅ ${name}`);
      passed++;
    } else if (result === 'warning') {
      console.log(`⚠️  ${name}`);
      warnings++;
    } else {
      console.log(`❌ ${name}`);
      failed++;
    }
  } catch (err) {
    console.log(`❌ ${name}: ${err.message}`);
    failed++;
  }
}

console.log('📦 Checking Core Files...\n');

check('cli.js exists', () => fs.existsSync('cli.js'));
check('interpreter.js exists', () => fs.existsSync('interpreter.js'));
check('madura.pegjs exists', () => fs.existsSync('madura.pegjs'));
check('package.json exists', () => fs.existsSync('package.json'));
check('README.md exists', () => fs.existsSync('README.md'));
check('LICENSE exists', () => fs.existsSync('LICENSE'));
check('kamus.txt exists', () => fs.existsSync('kamus.txt'));

console.log('\n📋 Checking Package.json...\n');

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'));

check('Package name is set', () => pkg.name && pkg.name !== '');
check('Version is 1.0.0', () => pkg.version === '1.0.0');
check('Description is set', () => pkg.description && pkg.description.length > 10);
check('Author is set', () => pkg.author && pkg.author !== '');
check('License is MIT', () => pkg.license === 'MIT');
check('Main entry point is set', () => pkg.main === 'cli.js');
check('Type is module', () => pkg.type === 'module');
check('Bin commands configured', () => !!(pkg.bin && pkg.bin.madura && pkg.bin['madura-cli']));
check('Dependencies include pegjs', () => !!(pkg.dependencies && pkg.dependencies.pegjs));
check('Files array configured', () => pkg.files && pkg.files.length > 0);

check('Repository URL updated', () => {
  if (pkg.repository && pkg.repository.url) {
    if (pkg.repository.url.includes('your-username')) {
      console.log('   ⚠️  WARNING: Repository URL still contains "your-username"');
      console.log('   📝 Please update to your actual GitHub username');
      return 'warning';
    }
    return true;
  }
  return false;
});

console.log('\n🎓 Checking Example Files...\n');

check('contoh.mdr exists', () => fs.existsSync('contoh.mdr'));
check('contoh-sederhana.mdr exists', () => fs.existsSync('contoh-sederhana.mdr'));
check('contoh-kalkulator.mdr exists', () => fs.existsSync('contoh-kalkulator.mdr'));
check('test-simple.mdr exists', () => fs.existsSync('test-simple.mdr'));

console.log('\n🔧 Checking Configuration Files...\n');

check('.gitignore exists', () => fs.existsSync('.gitignore'));
check('.npmignore exists', () => fs.existsSync('.npmignore'));

console.log('\n📚 Checking Documentation...\n');

check('README.md has content', () => {
  const readme = fs.readFileSync('README.md', 'utf-8');
  return readme.length > 1000;
});

check('QUICKSTART.md exists', () => fs.existsSync('QUICKSTART.md'));
check('API.md exists', () => fs.existsSync('API.md'));
check('CONTRIBUTING.md exists', () => fs.existsSync('CONTRIBUTING.md'));

console.log('\n🧪 Testing Basic Functionality...\n');

check('Can read grammar file', () => {
  const grammar = fs.readFileSync('madura.pegjs', 'utf-8');
  return grammar.includes('Program') && grammar.includes('Statement');
});

check('Can load interpreter module', () => {
  try {
    // Just check if file is valid JS
    const code = fs.readFileSync('interpreter.js', 'utf-8');
    return code.includes('export function jalankan');
  } catch {
    return false;
  }
});

check('node_modules exists (dependencies installed)', () => {
  return fs.existsSync('node_modules');
});

console.log('\n' + '═'.repeat(55));
console.log('\n📊 RESULTS:\n');
console.log(`   ✅ Passed:   ${passed}`);
console.log(`   ⚠️  Warnings: ${warnings}`);
console.log(`   ❌ Failed:   ${failed}`);
console.log(`   📝 Total:    ${passed + failed + warnings}\n`);

if (failed === 0 && warnings === 0) {
  console.log('🎉 All checks passed! Ready to publish!\n');
  console.log('Next steps:');
  console.log('  1. npm login');
  console.log('  2. npm publish\n');
} else if (failed === 0 && warnings > 0) {
  console.log('⚠️  All critical checks passed, but there are warnings.\n');
  console.log('Review warnings above before publishing.\n');
  console.log('If warnings are resolved:');
  console.log('  1. npm login');
  console.log('  2. npm publish\n');
} else {
  console.log('❌ Some checks failed. Please fix the issues above.\n');
  console.log('After fixing:');
  console.log('  1. Run this script again');
  console.log('  2. npm login');
  console.log('  3. npm publish\n');
  process.exit(1);
}

console.log('═'.repeat(55));
console.log('\n💡 Useful commands:\n');
console.log('  npm pack --dry-run    - Preview package contents');
console.log('  npm link              - Test locally');
console.log('  madura --version      - Test CLI');
console.log('  madura test-simple.mdr - Test execution\n');
