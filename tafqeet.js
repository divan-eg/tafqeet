// Tafqeet: convert numbers to Arabic words (تفقيط الأرقام بالحروف).
// Pure logic, no dependencies. Works in the browser and in Node (tests).
(function (global) {
  "use strict";

  var ONES_M = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
  var ONES_F = ["", "واحدة", "اثنتان", "ثلاث", "أربع", "خمس", "ست", "سبع", "ثماني", "تسع"];
  var TEENS_M = ["عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر",
    "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
  var TEENS_F = ["عشر", "إحدى عشرة", "اثنتا عشرة", "ثلاث عشرة", "أربع عشرة", "خمس عشرة",
    "ست عشرة", "سبع عشرة", "ثماني عشرة", "تسع عشرة"];
  var TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
  var HUNDREDS = ["", "مائة", "مائتان", "ثلاثمائة", "أربعمائة", "خمسمائة",
    "ستمائة", "سبعمائة", "ثمانمائة", "تسعمائة"];

  // Scale words: [singular, dual, plural(3-10), accusative(11-99)]
  var SCALES = [
    null,
    ["ألف", "ألفان", "آلاف", "ألفًا"],
    ["مليون", "مليونان", "ملايين", "مليونًا"],
    ["مليار", "ملياران", "مليارات", "مليارًا"],
    ["تريليون", "تريليونان", "تريليونات", "تريليونًا"]
  ];

  function under100(n, feminine) {
    var ones = feminine ? ONES_F : ONES_M;
    var teens = feminine ? TEENS_F : TEENS_M;
    if (n < 10) return ones[n];
    if (n < 20) return teens[n - 10];
    var unit = n % 10;
    var ten = TENS[Math.floor(n / 10)];
    return unit ? ones[unit] + " و" + ten : ten;
  }

  function under1000(n, feminine) {
    var parts = [];
    var h = Math.floor(n / 100);
    var rest = n % 100;
    if (h) parts.push(HUNDREDS[h]);
    if (rest) parts.push(under100(rest, feminine));
    return parts.join(" و");
  }

  function scaleWord(group, scale) {
    if (group === 1) return scale[0];
    if (group === 2) return scale[1];
    var tail = group % 100;
    if (tail >= 3 && tail <= 10) return scale[2]; // ثلاثة آلاف، مائة وثلاثة آلاف
    if (tail >= 11 && tail <= 99) return scale[3]; // أحد عشر ألفًا، مائتان وأربعة وثلاثون ألفًا
    return scale[0]; // مائة ألف
  }

  // Integer (0 .. 999,999,999,999,999) to Arabic words.
  function integerToWords(n, feminine) {
    n = Math.floor(Math.abs(n));
    if (n === 0) return "صفر";
    var groups = [];
    while (n > 0) {
      groups.push(n % 1000);
      n = Math.floor(n / 1000);
    }
    if (groups.length > SCALES.length) {
      throw new RangeError("الرقم أكبر من الحد المدعوم");
    }
    var parts = [];
    for (var i = groups.length - 1; i >= 0; i--) {
      var g = groups[i];
      if (!g) continue;
      if (i === 0) {
        parts.push(under1000(g, feminine));
      } else if (g === 1) {
        parts.push(SCALES[i][0]);
      } else if (g === 2) {
        parts.push(SCALES[i][1]);
      } else {
        parts.push(under1000(g, false) + " " + scaleWord(g, SCALES[i]));
      }
    }
    return parts.join(" و");
  }

  var CURRENCIES = {
    EGP: { name: "جنيه مصري", unit: ["جنيه", "جنيهان", "جنيهات", "جنيهًا"], unitF: false,
           sub: ["قرش", "قرشان", "قروش", "قرشًا"], subF: false, subDigits: 2 },
    SAR: { name: "ريال سعودي", unit: ["ريال", "ريالان", "ريالات", "ريالًا"], unitF: false,
           sub: ["هللة", "هللتان", "هللات", "هللةً"], subF: true, subDigits: 2 },
    AED: { name: "درهم إماراتي", unit: ["درهم", "درهمان", "دراهم", "درهمًا"], unitF: false,
           sub: ["فلس", "فلسان", "فلوس", "فلسًا"], subF: false, subDigits: 2 },
    KWD: { name: "دينار كويتي", unit: ["دينار", "ديناران", "دنانير", "دينارًا"], unitF: false,
           sub: ["فلس", "فلسان", "فلوس", "فلسًا"], subF: false, subDigits: 3 },
    USD: { name: "دولار أمريكي", unit: ["دولار", "دولاران", "دولارات", "دولارًا"], unitF: false,
           sub: ["سنت", "سنتان", "سنتات", "سنتًا"], subF: false, subDigits: 2 },
    NONE: null
  };

  function nounFor(value, forms) {
    if (value === 1) return forms[0];
    if (value === 2) return forms[1];
    var tail = value % 100;
    if (tail >= 3 && tail <= 10) return forms[2];
    if (tail >= 11 && tail <= 99) return forms[3];
    return forms[0];
  }

  // "جنيه واحد" / "جنيهان" / "ثلاثة جنيهات" / "أحد عشر جنيهًا" / "مائة جنيه"
  function amountPart(value, forms, feminine) {
    if (value === 1) return forms[0] + " " + (feminine ? "واحدة" : "واحد");
    if (value === 2) return forms[1];
    return integerToWords(value, feminine) + " " + nounFor(value, forms);
  }

  // Normalize Arabic-Indic digits (٠١٢٣) and separators to a plain decimal string.
  function normalizeInput(raw) {
    var s = String(raw == null ? "" : raw).trim();
    s = s.replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); });
    s = s.replace(/[۰-۹]/g, function (d) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); });
    s = s.replace(/[٬,\s]/g, "").replace("٫", ".");
    return s;
  }

  // Main entry: tafqeet("1234.50", "EGP") -> "ألف ومائتان وأربعة وثلاثون جنيهًا وخمسون قرشًا فقط لا غير"
  function tafqeet(raw, currencyCode, options) {
    options = options || {};
    var s = normalizeInput(raw);
    if (!/^\d+(\.\d+)?$/.test(s)) {
      throw new Error("اكتب رقمًا صحيحًا، مثال: 1234.50");
    }
    var currency = CURRENCIES[currencyCode || "EGP"];
    if (currencyCode && currencyCode !== "NONE" && !currency) {
      throw new Error("عملة غير مدعومة: " + currencyCode);
    }
    var subDigits = currency ? currency.subDigits : 2;
    var dot = s.indexOf(".");
    var intPart = dot === -1 ? s : s.slice(0, dot);
    var fracPart = dot === -1 ? "" : s.slice(dot + 1);
    if (fracPart.length > subDigits) {
      throw new Error("الكسور المدعومة " + subDigits + " أرقام عشرية فقط لهذه العملة");
    }
    var intValue = parseInt(intPart, 10);
    var subValue = fracPart ? parseInt((fracPart + "000").slice(0, subDigits), 10) : 0;
    if (intValue > 999999999999999) {
      throw new RangeError("الرقم أكبر من الحد المدعوم");
    }

    var result;
    if (!currency) {
      result = integerToWords(intValue, false);
      if (subValue) {
        result += " و" + subValue + "/" + Math.pow(10, subDigits);
      }
    } else if (intValue === 0 && subValue === 0) {
      result = "صفر " + currency.unit[0];
    } else {
      var parts = [];
      if (intValue > 0) parts.push(amountPart(intValue, currency.unit, currency.unitF));
      if (subValue > 0) parts.push(amountPart(subValue, currency.sub, currency.subF));
      result = parts.join(" و");
    }
    if (options.only !== false && currency) result += " فقط لا غير";
    return result;
  }

  var api = {
    tafqeet: tafqeet,
    integerToWords: integerToWords,
    normalizeInput: normalizeInput,
    CURRENCIES: CURRENCIES
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.Tafqeet = api;
})(typeof window !== "undefined" ? window : globalThis);
