import { definePreset as p } from "unocss";
function d(e) {
  if (!e || typeof e != "object")
    return !1;
  const i = Object.getPrototypeOf(e);
  return i === null || i === Object.prototype || Object.getPrototypeOf(i) === null ? Object.prototype.toString.call(e) === "[object Object]" : !1;
}
function f(e) {
  return e === "__proto__";
}
function c(e, i, t) {
  const a = Object.keys(i);
  for (let r = 0; r < a.length; r++) {
    const n = a[r];
    if (f(n))
      continue;
    const l = i[n], o = e[n], s = t(o, l, n, e, i);
    s !== void 0 ? e[n] = s : Array.isArray(l) ? Array.isArray(o) ? e[n] = c(o, l, t) : e[n] = c([], l, t) : d(l) ? d(o) ? e[n] = c(o, l, t) : e[n] = c({}, l, t) : (o === void 0 || l !== void 0) && (e[n] = l);
  }
  return e;
}
const h = new RegExp("\\p{Lu}?\\p{Ll}+|[0-9]+|\\p{Lu}+(?!\\p{Ll})|\\p{Emoji_Presentation}|\\p{Extended_Pictographic}|\\p{L}+", "gu");
function b(e) {
  return Array.from(e.match(h) ?? []);
}
function $(e) {
  return b(e).map((t) => t.toLowerCase()).join("-");
}
const x = [3, 5, 7, 8, 9], g = [2], u = /* @__PURE__ */ new Map([
  ["large", "lg"],
  ["small", "sm"]
]), z = p((e = {}) => {
  e = c({
    namespace: "el",
    types: ["primary", "success", "warning", "error", "danger", "info"],
    bg: ["", "page", "overlay"],
    text: ["primary", "regular", "secondary", "placeholder", "disabled"],
    border: ["", "light", "lighter", "extra-light", "dark", "darker"],
    fill: ["", "light", "lighter", "extra-light", "dark", "darker"],
    overlay: ["", "light", "lighter"],
    mask: ["", "extra-light"],
    zIndex: ["normal", "top", "popper"],
    duration: ["", "fast"],
    transition: ["all", "fade", "md-fade", "fade-linear", "border", "box-shadow", "color"],
    componentSize: ["", "large", "small"],
    borderRadius: ["base", "small", "round", "circle"],
    fontSize: ["extra-large", "large", "medium", "base", "small", "extra-small"],
    boxShadow: ["", "light", "lighter", "dark"],
    transitionFunction: ["in-out", "fast"],
    breakpoint: {
      xs: "0px",
      sm: "768px",
      md: "992px",
      lg: "1200px",
      xl: "1920px",
      "2xl": "initial"
    }
  }, e, (r, n) => {
    if (Array.isArray(r))
      return r.concat(n);
  });
  const t = {};
  e.types.forEach((r) => {
    t[e.namespace + "-" + r] = {
      DEFAULT: `var(--el-color-${r})`
    }, x.forEach((n) => {
      t[e.namespace + "-" + r][`light-${n}`] = `var(--el-color-${r}-light-${n})`;
    }), g.forEach((n) => {
      t[e.namespace + "-" + r][`dark-${n}`] = `var(--el-color-${r}-dark-${n})`;
    });
  });
  const a = function(r, n = "") {
    if (n === "rules") {
      const o = [];
      return e[r].forEach((s) => {
        r === "componentSize" ? o.push([
          `h-${e.namespace}-input${s ? "-" + u.get(s) : ""}`,
          { height: `var(--el-component-size${s ? "-" + s : ""})` }
        ]) : r === "zIndex" ? o.push([`z-${e.namespace}-${s}`, { "z-index": `var(--el-index-${s})` }]) : r === "duration" ? o.push([
          `duration-${e.namespace}${s ? "-" + s : ""}`,
          { "transition-duration": `var(--el-transition-duration${s ? "-" + s : ""})` }
        ]) : r === "transition" && o.push([
          `transition-${e.namespace}-${s}`,
          { transition: `var(--el-transition-${s})` }
        ]);
      }), o;
    }
    const l = {};
    return e[r].forEach((o) => {
      r === "componentSize" ? l[`${e.namespace}-input${o ? "-" + u.get(o) : ""}`] = `calc(var(--el-component-size${o ? "-" + o : ""}) - 2px)` : ["borderRadius", "fontSize", "boxShadow", "transitionFunction"].includes(r) ? l[`${e.namespace}-${o || "base"}`] = `var(--el-${$(r)}${o ? "-" + o : ""}${n ? "-" + n : ""})` : l[`${e.namespace}-${o || "base"}-${r}`] = `var(--el-${r}-${n}${o ? "-" + o : ""})`;
    }), l;
  };
  return {
    name: "unocss-preset-el-plus",
    rules: [
      ...a("zIndex", "rules"),
      ...a("duration", "rules"),
      ...a("transition", "rules"),
      ...a("componentSize", "rules")
    ],
    theme: {
      colors: {
        ...t,
        ...a("bg", "color"),
        ...a("text", "color"),
        ...a("border", "color"),
        ...a("fill", "color"),
        ...a("overlay", "color"),
        ...a("mask", "color")
      },
      breakpoint: e.breakpoint,
      radius: a("borderRadius"),
      text: a("fontSize"),
      shadow: a("boxShadow"),
      ease: a("transitionFunction", "bezier"),
      leading: a("componentSize", "leading")
    }
  };
});
export {
  z as default
};
