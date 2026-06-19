const I = [
  "",
  "ໜຶ່ງ",
  "ສອງ",
  "ສາມ",
  "ສີ່",
  "ຫ້າ",
  "ຫົກ",
  "ເຈັດ",
  "ແປດ",
  "ເກົ້າ"
], a = [
  "",
  "ສິບ",
  "ຊາວ",
  "ສາມສິບ",
  "ສີ່ສິບ",
  "ຫ້າສິບ",
  "ຫົກສິບ",
  "ເຈັດສິບ",
  "ແປດສິບ",
  "ເກົ້າສິບ"
];
const O = {
  includeUnit: !0,
  negativePrefix: "- ",
  decimalUnit: "ອັດ",
  integerUnit: "ກີບ",
  useMeun: !1
};
function r(e) {
  let s = "", i = !1;
  return Math.floor(e / 100) !== 0 && (s += I[Math.floor(e / 100)] + "ຮ້ອຍ", i = !0), e %= 100, Math.floor(e / 10) !== 0 && (s += a[Math.floor(e / 10)], i = !0), e %= 10, (e !== 0 || !i) && (e === 1 && i ? s += "ເອັດ" : s += I[e]), s;
}
function M(e, s) {
  const i = { ...O, ...s };
  if (e === 0) return "ສູນ";
  const f = e < 0 ? i.negativePrefix : "", N = Math.abs(e), [L, n] = N.toFixed(2).split(".");
  let t = parseInt(L, 10), o = f;
  if (t >= 1e12 && (o += r(Math.floor(t / 1e12)) + "ພັນຕື້", t %= 1e12), t >= 1e9 && (o += r(Math.floor(t / 1e9)) + "ຕື້", t %= 1e9), t >= 1e6 && (o += r(Math.floor(t / 1e6)) + "ລ້ານ", t %= 1e6), t >= 1e5 && (o += r(Math.floor(t / 1e5)) + "ແສນ", t %= 1e5), i.useMeun && t >= 1e4 && (o += r(Math.floor(t / 1e4)) + "ໝື່ນ", t %= 1e4), t >= 1e3 && (o += r(Math.floor(t / 1e3)) + "ພັນ", t %= 1e3), t >= 1 && (o += r(t)), !i.includeUnit) return o;
  if (n && n !== "00") {
    const l = parseInt(n[0], 10) === 0 ? "ສູນ" : "";
    o += "ກີບຈ້ຳ" + l + r(parseInt(n, 10)) + i.decimalUnit;
  } else
    o += "ກີບຖ້ວນ";
  return o;
}
export {
  M as numberToKipText
};
