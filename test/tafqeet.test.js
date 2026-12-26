"use strict";
const assert = require("assert");
const { tafqeet, integerToWords, normalizeInput } = require("../tafqeet.js");

let passed = 0;
function eq(actual, expected, label) {
  assert.strictEqual(actual, expected, label + ": " + actual + " !== " + expected);
  passed++;
}

// Integers
eq(integerToWords(0), "صفر");
eq(integerToWords(1), "واحد");
eq(integerToWords(2), "اثنان");
eq(integerToWords(10), "عشرة");
eq(integerToWords(11), "أحد عشر");
eq(integerToWords(21), "واحد وعشرون");
eq(integerToWords(99), "تسعة وتسعون");
eq(integerToWords(100), "مائة");
eq(integerToWords(115), "مائة وخمسة عشر");
eq(integerToWords(200), "مائتان");
eq(integerToWords(999), "تسعمائة وتسعة وتسعون");
eq(integerToWords(1000), "ألف");
eq(integerToWords(2000), "ألفان");
eq(integerToWords(3000), "ثلاثة آلاف");
eq(integerToWords(11000), "أحد عشر ألفًا");
eq(integerToWords(100000), "مائة ألف");
eq(integerToWords(1234), "ألف ومائتان وأربعة وثلاثون");
eq(integerToWords(1000000), "مليون");
eq(integerToWords(2000000), "مليونان");
eq(integerToWords(5000000), "خمسة ملايين");
eq(integerToWords(1234567),
   "مليون ومائتان وأربعة وثلاثون ألفًا وخمسمائة وسبعة وستون");
eq(integerToWords(1000000000), "مليار");

// Currency amounts (EGP)
eq(tafqeet("0", "EGP"), "صفر جنيه فقط لا غير");
eq(tafqeet("1", "EGP"), "جنيه واحد فقط لا غير");
eq(tafqeet("2", "EGP"), "جنيهان فقط لا غير");
eq(tafqeet("3", "EGP"), "ثلاثة جنيهات فقط لا غير");
eq(tafqeet("10", "EGP"), "عشرة جنيهات فقط لا غير");
eq(tafqeet("11", "EGP"), "أحد عشر جنيهًا فقط لا غير");
eq(tafqeet("100", "EGP"), "مائة جنيه فقط لا غير");
eq(tafqeet("1234.50", "EGP"),
   "ألف ومائتان وأربعة وثلاثون جنيهًا وخمسون قرشًا فقط لا غير");
eq(tafqeet("0.25", "EGP"), "خمسة وعشرون قرشًا فقط لا غير");
eq(tafqeet("1.01", "EGP"), "جنيه واحد وقرش واحد فقط لا غير");
eq(tafqeet("2.02", "EGP"), "جنيهان وقرشان فقط لا غير");

// Other currencies
eq(tafqeet("5.75", "SAR"), "خمسة ريالات وخمس وسبعون هللةً فقط لا غير");
eq(tafqeet("1.001", "KWD"), "دينار واحد وفلس واحد فقط لا غير");
eq(tafqeet("20", "USD"), "عشرون دولارًا فقط لا غير");
eq(tafqeet("42", "NONE"), "اثنان وأربعون");

// Arabic-Indic digits and separators
eq(normalizeInput("١٬٢٣٤٫٥٠"), "1234.50");
eq(tafqeet("١٢٣٤", "EGP"), "ألف ومائتان وأربعة وثلاثون جنيهًا فقط لا غير");
eq(tafqeet("1,000", "EGP"), "ألف جنيه فقط لا غير");

// Errors
assert.throws(() => tafqeet("abc", "EGP")); passed++;
assert.throws(() => tafqeet("", "EGP")); passed++;
assert.throws(() => tafqeet("-5", "EGP")); passed++;
assert.throws(() => tafqeet("1.234", "EGP")); passed++;
assert.throws(() => tafqeet("5", "XXX")); passed++;

console.log("tafqeet: " + passed + " tests passed");
