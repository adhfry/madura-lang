// --- ATURAN UTAMA ---
Program
  = statements:Statement* {
      return statements.filter(s => s !== null);
    }

Statement
  = _ S:StatementCore _ { return S; }
  / _ (Comment / EmptyLine) _ { return null; }

StatementCore
  = FunctionDeclaration
  / ReturnStatement
  / TryCatchStatement
  / ThrowStatement
  / WhileLoop
  / ForLoop
  / ForOfLoop
  / SwitchStatement
  / BreakStatement
  / ContinueStatement
  / VariableDeclaration
  / VariableAssignment
  / PrintStatement
  / IfStatement
  / ExpressionStatement

FunctionDeclaration
  = "angguy" _ name:Identifier _ "(" _ params:ParameterList? _ ")" _ "{" body:Program "}" {
      return { type: "FunctionDeclaration", name: name, params: params || [], body: body };
    }

ParameterList
  = head:Identifier tail:(_ "," _ Identifier)* {
      return [head, ...tail.map(t => t[3])];
    }

ReturnStatement
  = "pabeli" _ value:Expression? {
      return { type: "ReturnStatement", value: value };
    }

TryCatchStatement
  = "coba" _ "{" tryBody:Program "}" _ "tangkep" _ "(" _ errorVar:Identifier _ ")" _ "{" catchBody:Program "}" finallyBlock:(_ "pokokna" _ "{" b:Program "}")? {
      return { 
        type: "TryCatchStatement", 
        tryBody: tryBody, 
        errorVar: errorVar, 
        catchBody: catchBody,
        finallyBody: finallyBlock ? finallyBlock[3] : null
      };
    }

ThrowStatement
  = "ontallaghi" _ value:Expression {
      return { type: "ThrowStatement", value: value };
    }

WhileLoop
  = "saterossa" _ "(" _ condition:Expression _ ")" _ "{" body:Program "}" {
      return { type: "WhileLoop", condition: condition, body: body };
    }

ForLoop
  = "bitong" _ "(" _ init:VariableDeclaration _ ";" _ condition:Expression _ ";" _ update:Statement _ ")" _ "{" body:Program "}" {
      return { type: "ForLoop", init: init, condition: condition, update: update, body: body };
    }

ForOfLoop
  = "jijji'i" _ "(" _ varType:("badha" / "ngangguy" / "tetep") _ varName:Identifier _ "dhari" _ iterable:Expression _ ")" _ "{" body:Program "}" {
      return { type: "ForOfLoop", varType: varType, varName: varName, iterable: iterable, body: body };
    }

SwitchStatement
  = "gante" _ "(" _ expr:Expression _ ")" _ "{" cases:CaseClause* defaultCase:DefaultClause? _ "}" {
      return { type: "SwitchStatement", expression: expr, cases: cases, defaultCase: defaultCase };
    }

CaseClause
  = _ "bila" _ value:Expression _ ":" body:Statement* {
      return { value: value, body: body.filter(s => s !== null) };
    }

DefaultClause
  = _ ("biasana" / "laenna") _ ":" body:Statement* {
      return body.filter(s => s !== null);
    }

BreakStatement
  = "ambu" {
      return { type: "BreakStatement" };
    }

ContinueStatement
  = "terros" {
      return { type: "ContinueStatement" };
    }

VariableDeclaration
  = type:("badha" / "ngangguy" / "tetep" / "konce") _ name:Identifier _ "=" _ value:Expression {
      return { type: "VariableDeclaration", v_type: type === "konce" ? "tetep" : type, name: name, value: value };
    }

VariableAssignment
  = name:Identifier _ "=" _ value:Expression {
      return { type: "VariableAssignment", name: name, value: value };
    }

PrintStatement
  = ("nyetak" / "pa'berri'en") _ "(" _ value:Expression _ ")" {
      return { type: "Print", value: value };
    }
  / ("nyetak" / "pa'berri'en") _ value:Expression {
      return { type: "Print", value: value };
    }

IfStatement
  = "mon" _ "(" _ condition:Expression _ ")" _ "{" body:Program "}"
    elseIfs:( _ "tape" _ "mon" _ "(" _ cond:Expression _ ")" _ "{" b:Program "}" )*
    elseBlock:( _ "tape" _ "{" b:Program "}" )? {
    return {
      type: "IfStatement",
      condition: condition,
      body: body,
      elseIfs: elseIfs.map(ei => ({ condition: ei[6], body: ei[10] })),
      elseBlock: elseBlock ? elseBlock[3] : null
    };
  }

ExpressionStatement
  = expr:Expression {
      return { type: "ExpressionStatement", expression: expr };
    }


// --- EKSPRESI & OPERATOR ---
Expression = LogicalOr

LogicalOr
  = left:LogicalAnd _ op:("tabe") _ right:LogicalOr {
      return { type: "LogicalOp", operator: op, left: left, right: right };
    }
  / LogicalAnd

LogicalAnd
  = left:Comparison _ op:("sareng") _ right:LogicalAnd {
      return { type: "LogicalOp", operator: op, left: left, right: right };
    }
  / Comparison

Comparison
  = left:Additive _ op:("paddhang" / "ta' paddhang" / "pada bi" / "ta' pada" / "lebbi dhari" / "korang dhari") _ right:Additive {
      return { type: "BinaryOp", operator: op, left: left, right: right };
    }
  / Additive

Additive
  = left:Multiplicative _ op:("+" / "-") _ right:Additive {
      return { type: "BinaryOp", operator: op, left: left, right: right };
    }
  / Multiplicative

Multiplicative
  = left:Unary _ op:("*" / "/" / "%") _ right:Multiplicative {
      return { type: "BinaryOp", operator: op, left: left, right: right };
    }
  / Unary

Unary
  = "tak" _ operand:Unary {
      return { type: "UnaryOp", operator: "tak", operand: operand };
    }
  / Postfix

Postfix
  = base:Primary accessors:(_ Accessor)* {
      let result = base;
      for (const accessor of accessors) {
        if (accessor[1].type === "MemberAccess") {
          result = { type: "MemberAccess", object: result, property: accessor[1].property };
        } else if (accessor[1].type === "ArrayAccess") {
          result = { type: "ArrayAccess", array: result, index: accessor[1].index };
        } else if (accessor[1].type === "FunctionCall") {
          result = { type: "FunctionCall", name: result, args: accessor[1].args };
        }
      }
      return result;
    }

Accessor
  = "." property:Identifier {
      return { type: "MemberAccess", property: property };
    }
  / "[" _ index:Expression _ "]" {
      return { type: "ArrayAccess", index: index };
    }
  / "(" _ args:ArgumentList? _ ")" {
      return { type: "FunctionCall", args: args || [] };
    }

ArgumentList
  = head:Expression tail:(_ "," _ Expression)* {
      return [head, ...tail.map(t => t[3])];
    }

Primary
  = ArrayLiteral
  / ObjectLiteral
  / NumberLiteral
  / BooleanLiteral
  / NullLiteral
  / UndefinedLiteral
  / StringLiteral
  / Identifier
  / "(" _ expr:Expression _ ")" { return expr; }


// --- UNIT DASAR (ATOMS/LITERALS) ---

Identifier "Nama Variabel" 
  = !ReservedWord head:[a-zA-Z_] tail:[a-zA-Z0-9_]* { return head + tail.join(""); }

ReservedWord
  = ("badha" / "ngangguy" / "tetep" / "konce" / "mon" / "tape" / "gante" / "bila" / "biasana" / "laenna" / "angguy" / "pabeli" / "nyetak" / "pa'berri'en" / "saterossa" / "bitong" / "jijji'i" / "ambu" / "terros" / "bhendher" / "sala" / "kosong" / "tade'" / "coba" / "tangkep" / "pokokna" / "ontallaghi" / "sareng" / "tabe" / "tak" / "lebbi" / "korang" / "dhari" / "paddhang" / "pada" / "anyar") ![a-zA-Z0-9_]

StringLiteral "String" 
  = '"' chars:DoubleStringChar* '"' { return { type: "String", value: chars.join("") }; }
  / "'" chars:SingleStringChar* "'" { return { type: "String", value: chars.join("") }; }

DoubleStringChar
  = "\\" char:EscapeSequence { return char; }
  / [^"\\]

SingleStringChar
  = "\\" char:EscapeSequence { return char; }
  / [^'\\]

EscapeSequence
  = "n" { return "\n"; }
  / "r" { return "\r"; }
  / "t" { return "\t"; }
  / "\\" { return "\\"; }
  / '"' { return '"'; }
  / "'" { return "'"; }

NumberLiteral "Angka" 
  = digits:[0-9]+ "." decimals:[0-9]+ { return { type: "Number", value: parseFloat(digits.join("") + "." + decimals.join("")) }; }
  / digits:[0-9]+ { return { type: "Number", value: parseInt(digits.join(""), 10) }; }

BooleanLiteral "Boolean" 
  = value:("bhendher" / "sala") { return { type: "Boolean", value: value === "bhendher" }; }

NullLiteral "Null" 
  = "kosong" { return { type: "Null", value: null }; }

UndefinedLiteral "Undefined" 
  = "tade'" { return { type: "Undefined", value: undefined }; }

ArrayLiteral "Array"
  = "[" _ elements:ArrayElements? _ "]" { return { type: "Array", value: elements || [] }; }

ArrayElements
  = head:Expression tail:(_ "," _ Expression)* { return [head, ...tail.map(t => t[3])]; }

ObjectLiteral "Object"
  = "{" _ pairs:ObjectPairs? _ "}" { return { type: "Object", value: pairs || [] }; }

ObjectPairs 
  = head:ObjectPair tail:(_ "," _ ObjectPair)* { return [head, ...tail.map(t => t[3])]; }

ObjectPair 
  = key:(Identifier / StringLiteral) _ ":" _ value:Expression { 
      return { key: key.type === "String" ? key.value : key, value: value }; 
    }

// --- ATURAN BANTU ---
Comment "Komentar" = "//" [^\r\n]*
EmptyLine = [\r\n]+
_ "whitespace" = [ \t\r\n]*

