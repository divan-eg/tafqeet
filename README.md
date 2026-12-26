# اكتب المبلغ بالحروف — تحويل الأرقام إلى كلمات عربية

أداة مجانية مفتوحة المصدر لتحويل الأرقام والمبالغ إلى كلمات عربية، زي ما بتتكتب في الشيكات والفواتير (وناس بتسميها التفقيط)،
جاهزة للفواتير والشيكات والعقود والإيصالات.

**جرّبها دلوقتي: https://divan-eg.github.io/tafqeet/**

مثال: `1234.50` جنيه ←
«ألف ومائتان وأربعة وثلاثون جنيهًا وخمسون قرشًا فقط لا غير»

## المميزات

- عملات: جنيه مصري (قرش)، ريال سعودي (هللة)، درهم إماراتي (فلس)،
  دينار كويتي (فلس، 3 أرقام عشرية)، دولار أمريكي (سنت)، أو رقم بدون عملة.
- صياغة عربية سليمة للتمييز: جنيه واحد، جنيهان، ثلاثة جنيهات، أحد عشر جنيهًا، مائة جنيه.
- يقبل الأرقام العربية المشرقية (١٢٣٤) وفواصل الآلاف.
- نسخ النتيجة بضغطة واحدة، وبيشتغل بالكامل على جهازك — مفيش بيانات بتتبعت لأي سيرفر.
- مكتبة JavaScript صغيرة بدون أي اعتماديات، تنفع في المتصفح وNode.

## الاستخدام كمكتبة

```js
const { tafqeet } = require("./tafqeet.js");
tafqeet("1234.50", "EGP");
// "ألف ومائتان وأربعة وثلاثون جنيهًا وخمسون قرشًا فقط لا غير"
tafqeet("42", "NONE"); // "اثنان وأربعون"
```

## الاختبارات

```bash
node test/tafqeet.test.js
```

## المساهمة

لقيت صياغة غلط لمبلغ معين؟
[افتح Issue](https://github.com/divan-eg/tafqeet/issues/new) بالرقم والصياغة الصح،
أو ابعت Pull Request مع اختبار للحالة.

---

## English

**Tafqeet** converts numbers and money amounts into Arabic words, the way
amounts are written out on Arabic invoices, cheques, and contracts.
Free, open source, no sign-up, runs entirely in your browser.

Live demo: https://divan-eg.github.io/tafqeet/

Supports EGP, SAR, AED, KWD, USD (with subunits), Arabic-Indic digits,
and correct Arabic number grammar. Zero dependencies; works in browser and Node.

## License

MIT
