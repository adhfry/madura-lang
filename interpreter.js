// Stack lingkungan untuk mendukung scope functions
class Lingkungan {
  constructor(parent = null) {
    this.vars = new Map();
    this.parent = parent;
  }

  set(name, value) {
    this.vars.set(name, value);
  }

  get(name) {
    if (this.vars.has(name)) {
      return this.vars.get(name);
    }
    if (this.parent) {
      return this.parent.get(name);
    }
    throw new Error(`Variabel "${name}" tade' (tidak ditemukan)!`);
  }

  has(name) {
    return this.vars.has(name) || (this.parent && this.parent.has(name));
  }

  update(name, value) {
    if (this.vars.has(name)) {
      this.vars.set(name, value);
      return;
    }
    if (this.parent) {
      this.parent.update(name, value);
      return;
    }
    throw new Error(`Variabel "${name}" tade' (belum dideklarasikan)!`);
  }
}

let lingkunganGlobal = new Lingkungan();

// Exception untuk return, break, continue
class ReturnException {
  constructor(value) {
    this.value = value;
  }
}

class BreakException {}
class ContinueException {}

// Fungsi untuk mengevaluasi ekspresi (menghitung nilai)
function evaluasiExpression(node, lingkungan) {
  if (typeof node === "string") {
    return node;
  }

  switch (node.type) {
    case "String":
    case "Number":
    case "Boolean":
    case "Null":
    case "Undefined":
      return node.value;

    case "Array":
      return node.value.map(el => evaluasiExpression(el, lingkungan));

    case "Object":
      const obj = {};
      for (const pair of node.value) {
        const key = pair.key;
        const value = evaluasiExpression(pair.value, lingkungan);
        obj[key] = value;
      }
      return obj;

    case "Identifier":
      // Identifier dalam bentuk object dengan name property atau string langsung
      const identName = typeof node === "string" ? node : node.name || node;
      if (!lingkungan.has(identName)) {
        throw new Error(`Variabel "${identName}" tade' (tidak ditemukan)!`);
      }
      return lingkungan.get(identName).nilai;

    case "MemberAccess":
      const objValue = evaluasiExpression(node.object, lingkungan);
      if (objValue === null || objValue === undefined) {
        throw new Error(`Tak bisa mengakses properti dari nilai kosong/tade'!`);
      }
      return objValue[node.property];

    case "ArrayAccess":
      const arrValue = evaluasiExpression(node.array, lingkungan);
      const indexValue = evaluasiExpression(node.index, lingkungan);
      return arrValue[indexValue];

    case "FunctionCall":
      // Dapatkan fungsi, bisa berupa Identifier atau expression lain
      let funcValue;
      let funcNameStr = "";
      
      if (typeof node.name === "string") {
        funcNameStr = node.name;
        funcValue = lingkungan.get(node.name).nilai;
      } else if (node.name && node.name.type) {
        funcValue = evaluasiExpression(node.name, lingkungan);
        funcNameStr = "function";
      } else {
        funcValue = node.name;
      }
      
      if (typeof funcValue !== "function") {
        throw new Error(`"${funcNameStr}" bukanlah fungsi!`);
      }
      
      const args = node.args.map(arg => evaluasiExpression(arg, lingkungan));
      return funcValue(...args);

    case "BinaryOp":
      const left = evaluasiExpression(node.left, lingkungan);
      const right = evaluasiExpression(node.right, lingkungan);

      switch (node.operator) {
        case "+":
          if (typeof left === "string" || typeof right === "string") {
            const s_left =
              typeof left === "object" && left !== null
                ? JSON.stringify(left, null, 2)
                : left;
            const s_right =
              typeof right === "object" && right !== null
                ? JSON.stringify(right, null, 2)
                : right;
            return String(s_left) + String(s_right);
          }
          return left + right;
        case "-":
          return left - right;
        case "*":
          return left * right;
        case "/":
          return left / right;
        case "%":
          return left % right;
        case "paddhang":
          return left === right;
        case "ta' paddhang":
          return left !== right;
        case "pada bi":
          return left == right;
        case "ta' pada":
          return left != right;
        case "lebbi dhari":
          return left > right;
        case "korang dhari":
          return left < right;
        default:
          throw new Error(`Operator "${node.operator}" tak dikenal.`);
      }

    case "LogicalOp":
      const leftLog = evaluasiExpression(node.left, lingkungan);
      if (node.operator === "sareng") {
        return leftLog && evaluasiExpression(node.right, lingkungan);
      } else if (node.operator === "tabe") {
        return leftLog || evaluasiExpression(node.right, lingkungan);
      }
      throw new Error(`Operator logika "${node.operator}" tak dikenal.`);

    case "UnaryOp":
      const operand = evaluasiExpression(node.operand, lingkungan);
      if (node.operator === "tak") {
        return !operand;
      }
      throw new Error(`Operator unary "${node.operator}" tak dikenal.`);

    default:
      throw new Error(`Tipe node ekspresi "${node.type}" tak dikenal.`);
  }
}

// Fungsi untuk menjalankan statements
function eksekusiStatements(statements, lingkungan) {
  for (const statement of statements) {
    switch (statement.type) {
      case "Print":
        const nilaiCetak = evaluasiExpression(statement.value, lingkungan);
        if (typeof nilaiCetak === "object" && nilaiCetak !== null) {
          console.log(JSON.stringify(nilaiCetak, null, 2));
        } else {
          console.log(nilaiCetak);
        }
        break;

      case "VariableDeclaration":
        const nilaiVariabel = evaluasiExpression(statement.value, lingkungan);
        if (lingkungan.vars.has(statement.name)) {
          throw new Error(`Variabel "${statement.name}" la badha (sudah ada)!`);
        }
        lingkungan.set(statement.name, {
          nilai: nilaiVariabel,
          tipe: statement.v_type,
        });
        break;

      case "VariableAssignment":
        if (!lingkungan.has(statement.name)) {
          throw new Error(
            `Variabel "${statement.name}" tade' (belum dideklarasikan)!`
          );
        }
        const infoVariabel = lingkungan.get(statement.name);
        if (infoVariabel.tipe === "tetep") {
          throw new Error(
            `Variabel 'tetep' "${statement.name}" tak bisa diubah!`
          );
        }
        const nilaiBaru = evaluasiExpression(statement.value, lingkungan);
        infoVariabel.nilai = nilaiBaru;
        lingkungan.update(statement.name, infoVariabel);
        break;

      case "IfStatement":
        const kondisi = evaluasiExpression(statement.condition, lingkungan);
        if (kondisi) {
          eksekusiStatements(statement.body, lingkungan);
        } else {
          let elseIfTerpenuhi = false;
          for (const elseIf of statement.elseIfs) {
            if (evaluasiExpression(elseIf.condition, lingkungan)) {
              eksekusiStatements(elseIf.body, lingkungan);
              elseIfTerpenuhi = true;
              break;
            }
          }
          if (!elseIfTerpenuhi && statement.elseBlock) {
            eksekusiStatements(statement.elseBlock, lingkungan);
          }
        }
        break;

      case "WhileLoop":
        while (evaluasiExpression(statement.condition, lingkungan)) {
          try {
            eksekusiStatements(statement.body, lingkungan);
          } catch (e) {
            if (e instanceof BreakException) break;
            if (e instanceof ContinueException) continue;
            throw e;
          }
        }
        break;

      case "ForLoop":
        const forLingkungan = new Lingkungan(lingkungan);
        eksekusiStatements([statement.init], forLingkungan);
        while (evaluasiExpression(statement.condition, forLingkungan)) {
          try {
            eksekusiStatements(statement.body, forLingkungan);
            eksekusiStatements([statement.update], forLingkungan);
          } catch (e) {
            if (e instanceof BreakException) break;
            if (e instanceof ContinueException) {
              eksekusiStatements([statement.update], forLingkungan);
              continue;
            }
            throw e;
          }
        }
        break;

      case "ForOfLoop":
        const iterable = evaluasiExpression(statement.iterable, lingkungan);
        if (!Array.isArray(iterable)) {
          throw new Error("jijji'i hanya bisa untuk array!");
        }
        const forOfLingkungan = new Lingkungan(lingkungan);
        for (const item of iterable) {
          forOfLingkungan.set(statement.varName, {
            nilai: item,
            tipe: statement.varType,
          });
          try {
            eksekusiStatements(statement.body, forOfLingkungan);
          } catch (e) {
            if (e instanceof BreakException) break;
            if (e instanceof ContinueException) continue;
            throw e;
          }
        }
        break;

      case "SwitchStatement":
        const switchValue = evaluasiExpression(statement.expression, lingkungan);
        let matched = false;
        let shouldBreak = false;
        
        for (const caseClause of statement.cases) {
          const caseValue = evaluasiExpression(caseClause.value, lingkungan);
          if (switchValue === caseValue || matched) {
            matched = true;
            try {
              eksekusiStatements(caseClause.body, lingkungan);
            } catch (e) {
              if (e instanceof BreakException) {
                shouldBreak = true;
                break;
              }
              throw e;
            }
          }
        }
        
        if (!matched && statement.defaultCase) {
          try {
            eksekusiStatements(statement.defaultCase, lingkungan);
          } catch (e) {
            if (e instanceof BreakException) {
              shouldBreak = true;
            } else {
              throw e;
            }
          }
        }
        break;

      case "BreakStatement":
        throw new BreakException();

      case "ContinueStatement":
        throw new ContinueException();

      case "FunctionDeclaration":
        const fungsi = (...args) => {
          const funcLingkungan = new Lingkungan(lingkungan);
          for (let i = 0; i < statement.params.length; i++) {
            funcLingkungan.set(statement.params[i], {
              nilai: args[i],
              tipe: "badha",
            });
          }
          try {
            eksekusiStatements(statement.body, funcLingkungan);
            return undefined;
          } catch (e) {
            if (e instanceof ReturnException) {
              return e.value;
            }
            throw e;
          }
        };
        lingkungan.set(statement.name, {
          nilai: fungsi,
          tipe: "tetep",
        });
        break;

      case "ReturnStatement":
        const returnValue = statement.value
          ? evaluasiExpression(statement.value, lingkungan)
          : undefined;
        throw new ReturnException(returnValue);

      case "TryCatchStatement":
        try {
          eksekusiStatements(statement.tryBody, lingkungan);
        } catch (error) {
          const catchLingkungan = new Lingkungan(lingkungan);
          catchLingkungan.set(statement.errorVar, {
            nilai: error.message || String(error),
            tipe: "badha",
          });
          eksekusiStatements(statement.catchBody, catchLingkungan);
        } finally {
          if (statement.finallyBody) {
            eksekusiStatements(statement.finallyBody, lingkungan);
          }
        }
        break;

      case "ThrowStatement":
        const errorValue = evaluasiExpression(statement.value, lingkungan);
        throw new Error(String(errorValue));

      case "ExpressionStatement":
        evaluasiExpression(statement.expression, lingkungan);
        break;

      default:
        throw new Error(`Tipe statement "${statement.type}" tak dikenal.`);
    }
  }
}

// Fungsi utama untuk menjalankan program
export function jalankan(ast) {
  lingkunganGlobal = new Lingkungan();
  eksekusiStatements(ast, lingkunganGlobal);
}
