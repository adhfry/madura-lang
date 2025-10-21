# 🧪 Testing Guide - Madura Lang

Panduan lengkap untuk testing Madura Lang sebelum publish.

## 📋 Pre-Test Setup

### 1. Pastikan Dependencies Terinstall
```bash
npm install
```

### 2. Link Package Secara Lokal
```bash
npm link
```

### 3. Verify Commands Available
```bash
which madura        # Unix/Mac
where madura        # Windows

which madura-cli    # Unix/Mac
where madura-cli    # Windows
```

---

## ✅ Test 1: Help Command

### Test Help Flag
```bash
madura --help
madura -h
madura-cli --help
```

**Expected Output:**
- ASCII art header
- Usage instructions
- Examples
- Documentation links
- Repository info

**✅ Pass Criteria:**
- Help text displays properly
- No errors
- Format is readable

---

## ✅ Test 2: Version Command

### Test Version Flag
```bash
madura --version
madura -v
```

**Expected Output:**
```
Madura Lang v1.0.0
```

**✅ Pass Criteria:**
- Version displays correctly
- Exit code 0

---

## ✅ Test 3: Error Handling

### Test No Arguments
```bash
madura
```

**Expected:**
- Help message displays
- Exit code 0

### Test File Not Found
```bash
madura tidak-ada.mdr
```

**Expected:**
- Error message in Bahasa Madura
- "File tade' (tidak ditemukan)"
- Exit code 1

### Test Invalid Syntax
Create `test-error.mdr`:
```madura
badha x = 
```

Run:
```bash
madura test-error.mdr
```

**Expected:**
- Parse error message
- Line and column info
- Exit code 1

---

## ✅ Test 4: Simple Program

### Run test-simple.mdr
```bash
madura test-simple.mdr
```

**Expected Output:**
```
Hello World!
10
30
```

**✅ Pass Criteria:**
- All output correct
- No errors
- Exit code 0

---

## ✅ Test 5: Basic Features

### Test Variables
```bash
madura contoh-sederhana.mdr
```

**Check:**
- Variable declarations work
- Variable assignments work
- String concatenation works
- Print statements work

### Test Functions
**Expected:**
- Functions can be declared
- Functions can be called
- Parameters work
- Return values work

### Test Arrays
**Expected:**
- Array creation works
- Array access works
- For-of iteration works

---

## ✅ Test 6: Control Flow

### Test If-Else
Check output from `contoh-sederhana.mdr`

**Verify:**
- Conditions evaluate correctly
- Correct branch executes
- Else block works

### Test Loops
Run `contoh.mdr` and check loop sections

**Verify:**
- While loops work
- For loops work
- For-of loops work
- Nested loops work

### Test Break/Continue
Check break and continue section in `contoh.mdr`

**Verify:**
- Break exits loop
- Continue skips iteration
- Loop counter updates correctly

---

## ✅ Test 7: Advanced Features

### Test Switch-Case
Run and check switch section in `contoh.mdr`

**Verify:**
- Cases match correctly
- Default case works
- Break prevents fallthrough

### Test Recursion
Check factorial and fibonacci in `contoh.mdr`

**Verify:**
- Factorial(5) = 120
- Factorial(10) = 3628800
- Fibonacci(10) = 55
- No stack overflow

### Test Try-Catch
Check exception handling section

**Verify:**
- Try block executes
- Catch block catches errors
- Finally block always runs
- Error variable accessible

---

## ✅ Test 8: Complex Programs

### Calculator Test
```bash
madura contoh-kalkulator.mdr
```

**Verify:**
- All operations work (+, -, *, /, ^)
- Results are correct
- No math errors

### Sorting Test
```bash
madura contoh-sorting.mdr
```

**Verify:**
- Array sorts correctly
- [64,34,25,12,22] → [12,22,25,34,64]
- No errors in nested loops

### Game Test
```bash
madura contoh-game.mdr
```

**Verify:**
- Game logic works
- Score calculates correctly
- Conditionals work properly

---

## ✅ Test 9: Comprehensive Demo

### Run Complete Example
```bash
madura contoh.mdr
```

**Section Checklist:**
1. [ ] Variables & Types
2. [ ] Conditionals (if-else)
3. [ ] Logical Operators
4. [ ] Arrays
5. [ ] Objects
6. [ ] Functions
7. [ ] Factorial (Recursive)
8. [ ] While Loop
9. [ ] For Loop
10. [ ] For-Of Loop
11. [ ] Switch Case
12. [ ] Break & Continue
13. [ ] Try-Catch-Finally
14. [ ] Prime Number Check
15. [ ] Fibonacci

**✅ Pass Criteria:**
- All sections run without error
- All outputs are correct
- Program completes successfully

---

## ✅ Test 10: Operators

### Arithmetic Operators
Test: `10 + 5`, `10 - 5`, `10 * 5`, `10 / 5`, `10 % 3`

**Verify:**
- Addition works
- Subtraction works
- Multiplication works
- Division works
- Modulo works

### Comparison Operators
Test all in conditionals:
- `paddhang` (===)
- `pada bi` (==)
- `ta' paddhang` (!==)
- `ta' pada` (!=)
- `lebbi dhari` (>)
- `korang dhari` (<)

### Logical Operators
Test:
- `sareng` (&&)
- `tabe` (||)
- `tak` (!)

---

## ✅ Test 11: Data Types

### Numbers
- Integers: `42`, `-10`, `0`
- Floats: `3.14`, `-2.5`, `0.5`

### Strings
- Double quotes: `"hello"`
- Single quotes: `'world'`
- Concatenation: `"hello" + " " + "world"`
- Escaping: `"line1\nline2"`

### Booleans
- `bhendher` (true)
- `sala` (false)

### Null & Undefined
- `kosong` (null)
- `tade'` (undefined)

### Arrays
- `[1, 2, 3]`
- `["a", "b", "c"]`
- Mixed types: `[1, "two", bhendher]`

### Objects
- `{key: "value"}`
- Nested: `{user: {name: "Ahmad"}}`
- Access: `obj.property`

---

## ✅ Test 12: Edge Cases

### Empty Program
Create empty file:
```bash
echo "" > empty.mdr
madura empty.mdr
```

**Expected:**
- No output
- No errors
- Exit code 0

### Only Comments
Create `only-comments.mdr`:
```madura
// This is a comment
// Another comment
```

Run:
```bash
madura only-comments.mdr
```

**Expected:**
- No output
- No errors

### Const Reassignment
Create `const-test.mdr`:
```madura
tetep x = 10
x = 20
```

Run:
```bash
madura const-test.mdr
```

**Expected:**
- Error about const reassignment
- Exit code 1

### Undefined Variable
Create `undefined-test.mdr`:
```madura
nyetak notDefined
```

**Expected:**
- Error "tade' (tidak ditemukan)"
- Exit code 1

---

## ✅ Test 13: Performance

### Deep Recursion
Test with factorial(100)

**Monitor:**
- Time to complete
- No stack overflow (may happen, expected)

### Large Loop
Test with loop from 0 to 10000

**Monitor:**
- Time to complete
- Memory usage

---

## 📊 Test Results Template

Create `TEST_RESULTS.md`:

```markdown
# Test Results - Madura Lang v1.0.0

**Date:** [DATE]
**Tester:** [NAME]
**Platform:** [OS] [Node Version]

## Summary
- Total Tests: 13
- Passed: __/13
- Failed: __/13
- Skipped: __/13

## Test Results

### ✅ Test 1: Help Command
- Status: PASS/FAIL
- Notes: 

### ✅ Test 2: Version Command
- Status: PASS/FAIL
- Notes:

[... continue for all tests ...]

## Issues Found
1. [Description]
2. [Description]

## Recommendations
1. [Recommendation]
2. [Recommendation]

## Overall Status
- [ ] Ready for release
- [ ] Needs fixes
```

---

## 🐛 Bug Reporting Template

If you find bugs during testing:

```markdown
**Bug Title:** [Short description]

**Test:** Test #X - [Test name]

**Steps to Reproduce:**
1. Step 1
2. Step 2
3. Step 3

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happened]

**Code:**
```madura
[Code that causes the bug]
```

**Error Message:**
```
[Full error message]
```

**Environment:**
- OS: [Windows/Mac/Linux]
- Node version: [x.x.x]
- Madura Lang version: 1.0.0

**Severity:**
- [ ] Critical (blocking release)
- [ ] Major (should fix before release)
- [ ] Minor (can fix after release)
- [ ] Enhancement
```

---

## ✅ Final Checklist

Before declaring ready for release:

- [ ] All 13 tests passed
- [ ] No critical bugs found
- [ ] Performance is acceptable
- [ ] Error messages are clear
- [ ] Documentation matches behavior
- [ ] All examples work correctly
- [ ] Help and version commands work
- [ ] Edge cases handled properly

---

## 🚀 Post-Testing Actions

### If All Tests Pass
1. Update CHANGELOG.md with test date
2. Create GitHub release
3. Publish to NPM
4. Share with community

### If Tests Fail
1. Document all failures
2. Prioritize by severity
3. Fix critical issues first
4. Re-test after fixes
5. Repeat until all pass

---

## 📞 Need Help?

If you encounter issues during testing:
- Check documentation first
- Look at example programs
- Open GitHub issue
- Contact maintainer

---

**Happy Testing!** 🧪🎉

Remember: Thorough testing ensures quality! Take your time and test carefully.

**Madura Lang Team**
