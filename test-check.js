import fs from 'fs';

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'));

console.log('pkg.bin:', pkg.bin);
console.log('pkg.bin.madura:', pkg.bin.madura);
console.log('pkg.bin["madura-cli"]:', pkg.bin['madura-cli']);
console.log('Test bin:', pkg.bin && pkg.bin.madura && pkg.bin['madura-cli']);

console.log('\npkg.dependencies:', pkg.dependencies);
console.log('pkg.dependencies.pegjs:', pkg.dependencies.pegjs);
console.log('Test pegjs:', pkg.dependencies && pkg.dependencies.pegjs);
