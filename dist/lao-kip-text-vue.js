import { defineComponent as n, openBlock as r, createElementBlock as o, toDisplayString as t, unref as p } from "vue";
import { numberToKipText as m } from "./lao-kip-text.js";
const c = /* @__PURE__ */ n({
  __name: "KipText",
  props: {
    number: {}
  },
  setup(u) {
    return (e, a) => (r(), o("span", null, t(p(m)(e.number)), 1));
  }
});
export {
  c as default
};
