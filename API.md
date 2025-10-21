# Madura Lang API Documentation

## Overview

Madura Lang terdiri dari tiga komponen utama:
1. **Parser** (madura.pegjs) - Mengubah kode Madura menjadi AST
2. **Interpreter** (interpreter.js) - Mengeksekusi AST
3. **CLI** (cli.js) - Command-line interface

## Grammar Structure (madura.pegjs)

### Top-Level Rules

#### Program
```
Program = Statement*
```
Menghasilkan array of statements.

#### Statement Types

1. **VariableDeclaration**
```madura
badha x = 10
tetep y = 20
ngangguy z = 30
```
AST:
```javascript
{
  type: "VariableDeclaration",
  v_type: "badha" | "tetep" | "ngangguy",
  name: string,
  value: Expression
}
```

2. **FunctionDeclaration**
```madura
angguy nama(param1, param2) {
  // body
}
```
AST:
```javascript
{
  type: "FunctionDeclaration",
  name: string,
  params: string[],
  body: Statement[]
}
```

3. **IfStatement**
```madura
mon (condition) {
  // body
} tape mon (condition2) {
  // body
} tape {
  // body
}
```
AST:
```javascript
{
  type: "IfStatement",
  condition: Expression,
  body: Statement[],
  elseIfs: Array<{condition: Expression, body: Statement[]}>,
  elseBlock: Statement[] | null
}
```

4. **WhileLoop**
```madura
saterossa (condition) {
  // body
}
```
AST:
```javascript
{
  type: "WhileLoop",
  condition: Expression,
  body: Statement[]
}
```

5. **ForLoop**
```madura
bitong (badha i = 0; i < 10; i = i + 1) {
  // body
}
```
AST:
```javascript
{
  type: "ForLoop",
  init: VariableDeclaration,
  condition: Expression,
  update: Statement,
  body: Statement[]
}
```

6. **ForOfLoop**
```madura
jijji'i (badha item dhari array) {
  // body
}
```
AST:
```javascript
{
  type: "ForOfLoop",
  varType: string,
  varName: string,
  iterable: Expression,
  body: Statement[]
}
```

7. **SwitchStatement**
```madura
gante (expr) {
  bila value1:
    // body
  bila value2:
    // body
  biasana:
    // body
}
```
AST:
```javascript
{
  type: "SwitchStatement",
  expression: Expression,
  cases: Array<{value: Expression, body: Statement[]}>,
  defaultCase: Statement[] | null
}
```

8. **TryCatchStatement**
```madura
coba {
  // try body
} tangkep (e) {
  // catch body
} pokokna {
  // finally body
}
```
AST:
```javascript
{
  type: "TryCatchStatement",
  tryBody: Statement[],
  errorVar: string,
  catchBody: Statement[],
  finallyBody: Statement[] | null
}
```

### Expression Types

1. **Literals**
   - Number: `{ type: "Number", value: number }`
   - String: `{ type: "String", value: string }`
   - Boolean: `{ type: "Boolean", value: boolean }`
   - Null: `{ type: "Null", value: null }`
   - Undefined: `{ type: "Undefined", value: undefined }`

2. **Array**
```javascript
{
  type: "Array",
  value: Expression[]
}
```

3. **Object**
```javascript
{
  type: "Object",
  value: Array<{key: string, value: Expression}>
}
```

4. **BinaryOp**
```javascript
{
  type: "BinaryOp",
  operator: string,  // +, -, *, /, %, paddhang, pada bi, etc.
  left: Expression,
  right: Expression
}
```

5. **LogicalOp**
```javascript
{
  type: "LogicalOp",
  operator: "sareng" | "tabe",  // && or ||
  left: Expression,
  right: Expression
}
```

6. **UnaryOp**
```javascript
{
  type: "UnaryOp",
  operator: "tak",  // !
  operand: Expression
}
```

7. **MemberAccess**
```madura
object.property
```
```javascript
{
  type: "MemberAccess",
  object: Expression,
  property: string
}
```

8. **ArrayAccess**
```madura
array[index]
```
```javascript
{
  type: "ArrayAccess",
  array: Expression,
  index: Expression
}
```

9. **FunctionCall**
```madura
func(arg1, arg2)
```
```javascript
{
  type: "FunctionCall",
  name: Expression,
  args: Expression[]
}
```

## Interpreter API (interpreter.js)

### Main Function

```javascript
export function jalankan(ast: Statement[]): void
```

Menjalankan program dari AST yang diberikan.

### Internal Classes

#### Lingkungan
```javascript
class Lingkungan {
  constructor(parent?: Lingkungan)
  set(name: string, value: any): void
  get(name: string): any
  has(name: string): boolean
  update(name: string, value: any): void
}
```

Mengelola scope variabel dengan mendukung nested scopes.

#### Exception Classes

```javascript
class ReturnException {
  constructor(value: any)
  value: any
}

class BreakException {}
class ContinueException {}
```

Untuk control flow dalam fungsi dan loop.

### Internal Functions

```javascript
function evaluasiExpression(node: Expression, lingkungan: Lingkungan): any
```
Mengevaluasi expression dan mengembalikan nilainya.

```javascript
function eksekusiStatements(statements: Statement[], lingkungan: Lingkungan): void
```
Mengeksekusi array of statements.

## CLI API (cli.js)

### Usage

```bash
madura-cli <file.mdr>
madura <file.mdr>
node cli.js <file.mdr>
```

### Process Flow

1. Read grammar from `madura.pegjs`
2. Generate parser using PEG.js
3. Read source code from `.mdr` file
4. Parse code to AST
5. Execute AST using interpreter

### Error Handling

CLI menangkap dan menampilkan error dalam Bahasa Madura:
- Parse errors: Syntax tidak valid
- Runtime errors: Error saat eksekusi

## Extending Madura Lang

### Adding New Keywords

1. Update `kamus.txt` dengan kata baru
2. Update grammar di `madura.pegjs`
3. Update interpreter di `interpreter.js`
4. Update dokumentasi

### Adding New Operators

1. Tambahkan ke grammar di section Expression
2. Handle di `evaluasiExpression()` function
3. Test dengan contoh program

### Adding Built-in Functions

```javascript
// Di interpreter.js, dalam jalankan() function
lingkunganGlobal.set("namaFungsi", {
  nilai: (...args) => {
    // implementation
    return result;
  },
  tipe: "tetep"
});
```

## Examples

### Parse Code Manually

```javascript
import peg from "pegjs";
import fs from "fs";

const grammar = fs.readFileSync("madura.pegjs", "utf-8");
const parser = peg.generate(grammar);

const code = `badha x = 10\nnyetak x`;
const ast = parser.parse(code);
console.log(JSON.stringify(ast, null, 2));
```

### Run Code Programmatically

```javascript
import { jalankan } from "./interpreter.js";
import peg from "pegjs";
import fs from "fs";

const grammar = fs.readFileSync("madura.pegjs", "utf-8");
const parser = peg.generate(grammar);

const code = `
angguy faktorial(n) {
  mon (n korang dhari 2) {
    pabeli 1
  }
  pabeli n * faktorial(n - 1)
}

nyetak faktorial(5)
`;

const ast = parser.parse(code);
jalankan(ast);  // Output: 120
```

## Testing

### Manual Testing

```bash
npm test
# atau
node cli.js contoh.mdr
```

### Unit Testing (Future)

```javascript
// test/parser.test.js
import { expect } from "chai";
import peg from "pegjs";
import fs from "fs";

describe("Parser", () => {
  let parser;
  
  before(() => {
    const grammar = fs.readFileSync("madura.pegjs", "utf-8");
    parser = peg.generate(grammar);
  });
  
  it("should parse variable declaration", () => {
    const ast = parser.parse("badha x = 10");
    expect(ast[0].type).to.equal("VariableDeclaration");
  });
});
```

## Performance Considerations

1. **Parser**: Di-generate sekali per eksekusi CLI
2. **Interpreter**: Interpretasi direct dari AST (tidak ada compilation)
3. **Memory**: Setiap scope membuat Lingkungan baru
4. **Recursion**: Terbatas oleh call stack JavaScript

## Future API Enhancements

- [ ] Module system (import/export)
- [ ] Standard library
- [ ] REPL mode
- [ ] Debugger protocol
- [ ] Source maps
- [ ] Bytecode compilation
- [ ] JIT compilation

---

Dokumentasi ini untuk developer yang ingin memahami internal Madura Lang atau berkontribusi ke project.
