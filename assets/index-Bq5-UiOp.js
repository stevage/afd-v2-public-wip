const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Mapping-qUObn6Ky.js","./Mapping-CYZSKyev.css"])))=>i.map(i=>d[i]);
var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var _a, _e2;
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function makeMap(str) {
  const map = /* @__PURE__ */ Object.create(null);
  for (const key of str.split(",")) map[key] = 1;
  return (val) => val in map;
}
const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const NOOP = () => {
};
const NO = () => false;
const isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // uppercase letter
(key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
const isModelListener = (key) => key.startsWith("onUpdate:");
const extend = Object.assign;
const remove = (arr, el) => {
  const i = arr.indexOf(el);
  if (i > -1) {
    arr.splice(i, 1);
  }
};
const hasOwnProperty$1 = Object.prototype.hasOwnProperty;
const hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
const isArray = Array.isArray;
const isMap = (val) => toTypeString(val) === "[object Map]";
const isSet = (val) => toTypeString(val) === "[object Set]";
const isDate = (val) => toTypeString(val) === "[object Date]";
const isRegExp = (val) => toTypeString(val) === "[object RegExp]";
const isFunction = (val) => typeof val === "function";
const isString = (val) => typeof val === "string";
const isSymbol = (val) => typeof val === "symbol";
const isObject = (val) => val !== null && typeof val === "object";
const isPromise = (val) => {
  return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
};
const objectToString = Object.prototype.toString;
const toTypeString = (value) => objectToString.call(value);
const toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
const isPlainObject$1 = (val) => toTypeString(val) === "[object Object]";
const isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
const isReservedProp = /* @__PURE__ */ makeMap(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
);
const STRING_CACHE_MAX_SIZE = 1e4;
const cacheStringFunction = (fn2) => {
  let cache = /* @__PURE__ */ Object.create(null);
  let size = 0;
  return ((str) => {
    const hit = cache[str];
    if (hit !== void 0) return hit;
    if (++size > STRING_CACHE_MAX_SIZE) {
      cache = /* @__PURE__ */ Object.create(null);
      size = 1;
    }
    return cache[str] = fn2(str);
  });
};
const camelizeRE = /-\w/g;
const camelize = /* @__PURE__ */ cacheStringFunction((str) => {
  return str.replace(camelizeRE, (c) => c.slice(1).toUpperCase());
});
const hyphenateRE = /\B([A-Z])/g;
const hyphenate = /* @__PURE__ */ cacheStringFunction(
  (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
);
const capitalize = /* @__PURE__ */ cacheStringFunction((str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
});
const toHandlerKey = /* @__PURE__ */ cacheStringFunction((str) => {
  const s = str ? `on${capitalize(str)}` : ``;
  return s;
});
const hasChanged = (value, oldValue) => !Object.is(value, oldValue);
const invokeArrayFns = (fns, ...arg) => {
  for (let i = 0; i < fns.length; i++) {
    fns[i](...arg);
  }
};
const def = (obj, key, value, writable = false) => {
  Object.defineProperty(obj, key, {
    configurable: true,
    enumerable: false,
    writable,
    value
  });
};
const looseToNumber = (val) => {
  const n = parseFloat(val);
  return isNaN(n) ? val : n;
};
const toNumber = (val) => {
  const n = isString(val) ? Number(val) : NaN;
  return isNaN(n) ? val : n;
};
let _globalThis;
const getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
function normalizeStyle(value) {
  if (isArray(value)) {
    const res = {};
    for (let i = 0; i < value.length; i++) {
      const item = value[i];
      const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
      if (normalized) {
        for (const key in normalized) {
          res[key] = normalized[key];
        }
      }
    }
    return res;
  } else if (isString(value) || isObject(value)) {
    return value;
  }
}
const listDelimiterRE = /;(?![^(]*\))/g;
const propertyDelimiterRE = /:([^]+)/;
const styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function parseStringStyle(cssText) {
  const ret = {};
  cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
    if (item) {
      const tmp = item.split(propertyDelimiterRE);
      tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
    }
  });
  return ret;
}
function normalizeClass(value) {
  let res = "";
  if (isString(value)) {
    res = value;
  } else if (isArray(value)) {
    for (let i = 0; i < value.length; i++) {
      const normalized = normalizeClass(value[i]);
      if (normalized) {
        res += normalized + " ";
      }
    }
  } else if (isObject(value)) {
    for (const name in value) {
      if (value[name]) {
        res += name + " ";
      }
    }
  }
  return res.trim();
}
function normalizeProps(props) {
  if (!props) return null;
  let { class: klass, style } = props;
  if (klass && !isString(klass)) {
    props.class = normalizeClass(klass);
  }
  if (style) {
    props.style = normalizeStyle(style);
  }
  return props;
}
const specialBooleanAttrs = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`;
const isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
function includeBooleanAttr(value) {
  return !!value || value === "";
}
function looseCompareArrays(a, b, seen2) {
  if (a.length !== b.length) return false;
  let equal = true;
  for (let i = 0; equal && i < a.length; i++) {
    equal = looseEqual(a[i], b[i], seen2);
  }
  return equal;
}
function looseCompareCollections(a, b, seen2) {
  if (a.size !== b.size) return false;
  const candidates = Array.from(b);
  const matched = new Uint8Array(candidates.length);
  for (const item of a) {
    let index = -1;
    for (let i = 0; i < candidates.length; i++) {
      if (!matched[i] && looseEqual(item, candidates[i], seen2)) {
        index = i;
        break;
      }
    }
    if (index < 0) return false;
    matched[index] = 1;
  }
  return true;
}
function looseCompareObjects(a, b, seen2) {
  let aValidType = isMap(a);
  let bValidType = isMap(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a, b, seen2) : false;
  }
  aValidType = isSet(a);
  bValidType = isSet(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a, b, seen2) : false;
  }
  const aKeysCount = Object.keys(a).length;
  const bKeysCount = Object.keys(b).length;
  if (aKeysCount !== bKeysCount) {
    return false;
  }
  for (const key in a) {
    const aHasKey = hasOwn(a, key);
    const bHasKey = hasOwn(b, key);
    if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a[key], b[key], seen2)) {
      return false;
    }
  }
  return toComparableString(a) === toComparableString(b);
}
function looseCompareNested(a, b, seen2, compare) {
  if (!seen2) {
    seen2 = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
  }
  const [seenA, seenB] = seen2;
  if (seenA.has(a) || seenB.has(b)) {
    return seenA.get(a) === b && seenB.get(b) === a;
  }
  seenA.set(a, b);
  seenB.set(b, a);
  const equal = compare(a, b, seen2);
  seenA.delete(a);
  seenB.delete(b);
  return equal;
}
function looseEqual(a, b, seen2) {
  if (a === b) return true;
  let aValidType = isDate(a);
  let bValidType = isDate(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? a.getTime() === b.getTime() : false;
  }
  aValidType = isSymbol(a);
  bValidType = isSymbol(b);
  if (aValidType || bValidType) {
    return a === b;
  }
  aValidType = isArray(a);
  bValidType = isArray(b);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareNested(a, b, seen2, looseCompareArrays) : false;
  }
  aValidType = isObject(a);
  bValidType = isObject(b);
  if (aValidType || bValidType) {
    if (!aValidType || !bValidType) {
      return false;
    }
    return looseCompareNested(a, b, seen2, looseCompareObjects);
  }
  return String(a) === String(b);
}
function looseIndexOf(arr, val) {
  return arr.findIndex((item) => looseEqual(item, val));
}
function toComparableString(value) {
  return Object.getPrototypeOf(value) === null && value[Symbol.toPrimitive] == null && typeof value.toString !== "function" && typeof value.valueOf !== "function" ? toTypeString(value) : String(value);
}
const isRef$1 = (val) => {
  return !!(val && val["__v_isRef"] === true);
};
const toDisplayString = (val) => {
  return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
};
const replacer = (_key, val) => {
  if (isRef$1(val)) {
    return replacer(_key, val.value);
  } else if (isMap(val)) {
    return {
      [`Map(${val.size})`]: [...val.entries()].reduce(
        (entries, [key, val2], i) => {
          entries[stringifySymbol(key, i) + " =>"] = val2;
          return entries;
        },
        {}
      )
    };
  } else if (isSet(val)) {
    return {
      [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v))
    };
  } else if (isSymbol(val)) {
    return stringifySymbol(val);
  } else if (isObject(val) && !isArray(val) && !isPlainObject$1(val)) {
    return String(val);
  }
  return val;
};
const stringifySymbol = (v, i = "") => {
  var _a3;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    isSymbol(v) ? `Symbol(${(_a3 = v.description) != null ? _a3 : i})` : v
  );
};
/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let activeEffectScope;
class EffectScope {
  // TODO isolatedDeclarations "__v_skip"
  constructor(detached = false) {
    this.detached = detached;
    this._active = true;
    this._on = 0;
    this.effects = [];
    this.cleanups = [];
    this._isPaused = false;
    this._warnOnRun = true;
    this.__v_skip = true;
    if (!detached && activeEffectScope) {
      if (activeEffectScope.active) {
        this.parent = activeEffectScope;
        this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
          this
        ) - 1;
      } else {
        this._active = false;
        this._warnOnRun = false;
      }
    }
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = true;
      let i, l;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l = scopes.length; i < l; i++) {
          scopes[i].pause();
        }
      }
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].pause();
      }
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active) {
      if (this._isPaused) {
        this._isPaused = false;
        let i, l;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i = 0, l = scopes.length; i < l; i++) {
            scopes[i].resume();
          }
        }
        const effects = this.effects.slice();
        for (i = 0, l = effects.length; i < l; i++) {
          effects[i].resume();
        }
      }
    }
  }
  run(fn2) {
    if (this._active) {
      const currentEffectScope = activeEffectScope;
      try {
        activeEffectScope = this;
        return fn2();
      } finally {
        activeEffectScope = currentEffectScope;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    if (++this._on === 1) {
      this.prevScope = activeEffectScope;
      activeEffectScope = this;
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (activeEffectScope === this) {
        activeEffectScope = this.prevScope;
      } else {
        let current = activeEffectScope;
        while (current) {
          if (current.prevScope === this) {
            current.prevScope = this.prevScope;
            break;
          }
          current = current.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(fromParent) {
    if (this._active) {
      this._active = false;
      let i, l;
      for (i = 0, l = this.effects.length; i < l; i++) {
        this.effects[i].stop();
      }
      this.effects.length = 0;
      for (i = 0, l = this.cleanups.length; i < l; i++) {
        this.cleanups[i]();
      }
      this.cleanups.length = 0;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i = 0, l = scopes.length; i < l; i++) {
          scopes[i].stop(true);
        }
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !fromParent) {
        const last = this.parent.scopes.pop();
        if (last && last !== this) {
          this.parent.scopes[this.index] = last;
          last.index = this.index;
        }
      }
      this.parent = void 0;
    }
  }
}
function effectScope(detached) {
  return new EffectScope(detached);
}
function getCurrentScope() {
  return activeEffectScope;
}
function onScopeDispose(fn2, failSilently = false) {
  if (activeEffectScope) {
    if (activeEffectScope.active) {
      activeEffectScope.cleanups.push(fn2);
    } else {
      fn2();
    }
  }
}
let activeSub;
const pausedQueueEffects = /* @__PURE__ */ new WeakSet();
class ReactiveEffect {
  constructor(fn2) {
    this.fn = fn2;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 1 | 4;
    this.next = void 0;
    this.cleanup = void 0;
    this.scheduler = void 0;
    if (activeEffectScope) {
      if (activeEffectScope.active) {
        activeEffectScope.effects.push(this);
      } else {
        this.flags &= -2;
      }
    }
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    if (this.flags & 64) {
      this.flags &= -65;
      if (pausedQueueEffects.has(this)) {
        pausedQueueEffects.delete(this);
        this.trigger();
      }
    }
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags & 2 && !(this.flags & 32)) {
      return;
    }
    if (!(this.flags & 8)) {
      batch(this);
    }
  }
  run() {
    if (!(this.flags & 1)) {
      return this.fn();
    }
    this.flags |= 2;
    cleanupEffect(this);
    prepareDeps(this);
    const prevEffect = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = this;
    shouldTrack = true;
    try {
      return this.fn();
    } finally {
      cleanupDeps(this);
      activeSub = prevEffect;
      shouldTrack = prevShouldTrack;
      this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let link = this.deps; link; link = link.nextDep) {
        removeSub(link);
      }
      this.deps = this.depsTail = void 0;
      cleanupEffect(this);
      this.onStop && this.onStop();
      this.flags &= -2;
    }
  }
  trigger() {
    if (this.flags & 64) {
      pausedQueueEffects.add(this);
    } else if (this.scheduler) {
      this.scheduler();
    } else {
      this.runIfDirty();
    }
  }
  /**
   * @internal
   */
  runIfDirty() {
    if (isDirty(this)) {
      this.run();
    }
  }
  get dirty() {
    return isDirty(this);
  }
}
let batchDepth = 0;
let batchedSub;
let batchedComputed;
function batch(sub, isComputed2 = false) {
  sub.flags |= 8;
  if (isComputed2) {
    sub.next = batchedComputed;
    batchedComputed = sub;
    return;
  }
  sub.next = batchedSub;
  batchedSub = sub;
}
function startBatch() {
  batchDepth++;
}
function endBatch() {
  if (--batchDepth > 0) {
    return;
  }
  if (batchedComputed) {
    let e2 = batchedComputed;
    batchedComputed = void 0;
    while (e2) {
      const next = e2.next;
      e2.next = void 0;
      e2.flags &= -9;
      e2 = next;
    }
  }
  let error;
  while (batchedSub) {
    let e2 = batchedSub;
    batchedSub = void 0;
    while (e2) {
      const next = e2.next;
      e2.next = void 0;
      e2.flags &= -9;
      if (e2.flags & 1) {
        try {
          ;
          e2.trigger();
        } catch (err) {
          if (!error) error = err;
        }
      }
      e2 = next;
    }
  }
  if (error) throw error;
}
function prepareDeps(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    link.version = -1;
    link.prevActiveLink = link.dep.activeLink;
    link.dep.activeLink = link;
  }
}
function cleanupDeps(sub) {
  let head;
  let tail = sub.depsTail;
  let link = tail;
  while (link) {
    const prev = link.prevDep;
    if (link.version === -1) {
      if (link === tail) tail = prev;
      removeSub(link);
      removeDep(link);
    } else {
      head = link;
    }
    link.dep.activeLink = link.prevActiveLink;
    link.prevActiveLink = void 0;
    link = prev;
  }
  sub.deps = head;
  sub.depsTail = tail;
}
function isDirty(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
      return true;
    }
  }
  if (sub._dirty) {
    return true;
  }
  return false;
}
function refreshComputed(computed2) {
  if (computed2.flags & 4 && !(computed2.flags & 16)) {
    return;
  }
  computed2.flags &= -17;
  if (computed2.globalVersion === globalVersion) {
    return;
  }
  computed2.globalVersion = globalVersion;
  if (!computed2.isSSR && computed2.flags & 128 && (!computed2.deps && !computed2._dirty || !isDirty(computed2))) {
    return;
  }
  computed2.flags |= 2;
  const dep = computed2.dep;
  const prevSub = activeSub;
  const prevShouldTrack = shouldTrack;
  activeSub = computed2;
  shouldTrack = true;
  try {
    prepareDeps(computed2);
    const value = computed2.fn(computed2._value);
    if (dep.version === 0 || hasChanged(value, computed2._value)) {
      computed2.flags |= 128;
      computed2._value = value;
      dep.version++;
    }
  } catch (err) {
    dep.version++;
    throw err;
  } finally {
    activeSub = prevSub;
    shouldTrack = prevShouldTrack;
    cleanupDeps(computed2);
    computed2.flags &= -3;
  }
}
function removeSub(link, soft = false) {
  const { dep, prevSub, nextSub } = link;
  if (prevSub) {
    prevSub.nextSub = nextSub;
    link.prevSub = void 0;
  }
  if (nextSub) {
    nextSub.prevSub = prevSub;
    link.nextSub = void 0;
  }
  if (dep.subs === link) {
    dep.subs = prevSub;
    if (!prevSub && dep.computed) {
      dep.computed.flags &= -5;
      for (let l = dep.computed.deps; l; l = l.nextDep) {
        removeSub(l, true);
      }
    }
  }
  if (!soft && !--dep.sc && dep.map) {
    dep.map.delete(dep.key);
  }
}
function removeDep(link) {
  const { prevDep, nextDep } = link;
  if (prevDep) {
    prevDep.nextDep = nextDep;
    link.prevDep = void 0;
  }
  if (nextDep) {
    nextDep.prevDep = prevDep;
    link.nextDep = void 0;
  }
}
let shouldTrack = true;
const trackStack = [];
function pauseTracking() {
  trackStack.push(shouldTrack);
  shouldTrack = false;
}
function resetTracking() {
  const last = trackStack.pop();
  shouldTrack = last === void 0 ? true : last;
}
function cleanupEffect(e2) {
  const { cleanup } = e2;
  e2.cleanup = void 0;
  if (cleanup) {
    const prevSub = activeSub;
    activeSub = void 0;
    try {
      cleanup();
    } finally {
      activeSub = prevSub;
    }
  }
}
let globalVersion = 0;
class Link {
  constructor(sub, dep) {
    this.sub = sub;
    this.dep = dep;
    this.version = dep.version;
    this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Dep {
  // TODO isolatedDeclarations "__v_skip"
  constructor(computed2) {
    this.computed = computed2;
    this.version = 0;
    this.activeLink = void 0;
    this.subs = void 0;
    this.map = void 0;
    this.key = void 0;
    this.sc = 0;
    this.__v_skip = true;
  }
  track(debugInfo) {
    if (!activeSub || !shouldTrack || activeSub === this.computed) {
      return;
    }
    let link = this.activeLink;
    if (link === void 0 || link.sub !== activeSub) {
      link = this.activeLink = new Link(activeSub, this);
      if (!activeSub.deps) {
        activeSub.deps = activeSub.depsTail = link;
      } else {
        link.prevDep = activeSub.depsTail;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
      }
      addSub(link);
    } else if (link.version === -1) {
      link.version = this.version;
      if (link.nextDep) {
        const next = link.nextDep;
        next.prevDep = link.prevDep;
        if (link.prevDep) {
          link.prevDep.nextDep = next;
        }
        link.prevDep = activeSub.depsTail;
        link.nextDep = void 0;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
        if (activeSub.deps === link) {
          activeSub.deps = next;
        }
      }
    }
    return link;
  }
  trigger(debugInfo) {
    this.version++;
    globalVersion++;
    this.notify(debugInfo);
  }
  notify(debugInfo) {
    startBatch();
    try {
      if (false) ;
      for (let link = this.subs; link; link = link.prevSub) {
        if (link.sub.notify()) {
          ;
          link.sub.dep.notify();
        }
      }
    } finally {
      endBatch();
    }
  }
}
function addSub(link) {
  link.dep.sc++;
  if (link.sub.flags & 4) {
    const computed2 = link.dep.computed;
    if (computed2 && !link.dep.subs) {
      computed2.flags |= 4 | 16;
      for (let l = computed2.deps; l; l = l.nextDep) {
        addSub(l);
      }
    }
    const currentTail = link.dep.subs;
    if (currentTail !== link) {
      link.prevSub = currentTail;
      if (currentTail) currentTail.nextSub = link;
    }
    link.dep.subs = link;
  }
}
const targetMap = /* @__PURE__ */ new WeakMap();
const ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
function track(target, type, key) {
  if (shouldTrack && activeSub) {
    let depsMap = targetMap.get(target);
    if (!depsMap) {
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
    }
    let dep = depsMap.get(key);
    if (!dep) {
      depsMap.set(key, dep = new Dep());
      dep.map = depsMap;
      dep.key = key;
    }
    {
      dep.track();
    }
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap) {
    globalVersion++;
    return;
  }
  const run = (dep) => {
    if (dep) {
      {
        dep.trigger();
      }
    }
  };
  startBatch();
  if (type === "clear") {
    depsMap.forEach(run);
  } else {
    const targetIsArray = isArray(target);
    const isArrayIndex = targetIsArray && isIntegerKey(key);
    if (targetIsArray && key === "length") {
      const newLength = Number(newValue);
      depsMap.forEach((dep, key2) => {
        if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
          run(dep);
        }
      });
    } else {
      if (key !== void 0 || depsMap.has(void 0)) {
        run(depsMap.get(key));
      }
      if (isArrayIndex) {
        run(depsMap.get(ARRAY_ITERATE_KEY));
      }
      switch (type) {
        case "add":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          } else if (isArrayIndex) {
            run(depsMap.get("length"));
          }
          break;
        case "delete":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          }
          break;
        case "set":
          if (isMap(target)) {
            run(depsMap.get(ITERATE_KEY));
          }
          break;
      }
    }
  }
  endBatch();
}
function getDepFromReactive(object, key) {
  const depMap = targetMap.get(object);
  return depMap && depMap.get(key);
}
function reactiveReadArray(array) {
  const raw = /* @__PURE__ */ toRaw(array);
  if (raw === array) return raw;
  track(raw, "iterate", ARRAY_ITERATE_KEY);
  if (/* @__PURE__ */ isShallow(array)) return raw;
  if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
  return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
}
function shallowReadArray(arr) {
  track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
  return arr;
}
const toReadonlyReactive = (item) => toReadonly(toReactive(item));
function getWrapper(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return /* @__PURE__ */ isReactive(target) ? toReadonlyReactive : toReadonly;
  }
  return toReactive;
}
const arrayInstrumentations = {
  __proto__: null,
  [Symbol.iterator]() {
    return iterator(this, Symbol.iterator, getWrapper(this));
  },
  concat(...args) {
    return reactiveReadArray(this).concat(
      ...args.map((x) => isArray(x) ? reactiveReadArray(x) : x)
    );
  },
  entries() {
    const wrap = getWrapper(this);
    return iterator(this, "entries", (value) => {
      value[1] = wrap(value[1]);
      return value;
    });
  },
  every(fn2, thisArg) {
    return apply(this, "every", fn2, thisArg, void 0, arguments);
  },
  filter(fn2, thisArg) {
    return apply(
      this,
      "filter",
      fn2,
      thisArg,
      (v) => v.map(getWrapper(this)),
      arguments
    );
  },
  find(fn2, thisArg) {
    return apply(
      this,
      "find",
      fn2,
      thisArg,
      // only the found item is wrapped, so read the flags only then
      (item) => getWrapper(this)(item),
      arguments
    );
  },
  findIndex(fn2, thisArg) {
    return apply(this, "findIndex", fn2, thisArg, void 0, arguments);
  },
  findLast(fn2, thisArg) {
    return apply(
      this,
      "findLast",
      fn2,
      thisArg,
      // only the found item is wrapped, so read the flags only then
      (item) => getWrapper(this)(item),
      arguments
    );
  },
  findLastIndex(fn2, thisArg) {
    return apply(this, "findLastIndex", fn2, thisArg, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(fn2, thisArg) {
    return apply(this, "forEach", fn2, thisArg, void 0, arguments);
  },
  includes(...args) {
    return searchProxy(this, "includes", args);
  },
  indexOf(...args) {
    return searchProxy(this, "indexOf", args);
  },
  join(separator) {
    return reactiveReadArray(this).join(separator);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...args) {
    return searchProxy(this, "lastIndexOf", args);
  },
  map(fn2, thisArg) {
    return apply(this, "map", fn2, thisArg, void 0, arguments);
  },
  pop() {
    return noTracking(this, "pop");
  },
  push(...args) {
    return noTracking(this, "push", args);
  },
  reduce(fn2, ...args) {
    return reduce(this, "reduce", fn2, args);
  },
  reduceRight(fn2, ...args) {
    return reduce(this, "reduceRight", fn2, args);
  },
  shift() {
    return noTracking(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(fn2, thisArg) {
    return apply(this, "some", fn2, thisArg, void 0, arguments);
  },
  splice(...args) {
    return noTracking(this, "splice", args);
  },
  toReversed() {
    return reactiveReadArray(this).toReversed();
  },
  toSorted(comparer) {
    return reactiveReadArray(this).toSorted(comparer);
  },
  toSpliced(...args) {
    return reactiveReadArray(this).toSpliced(...args);
  },
  unshift(...args) {
    return noTracking(this, "unshift", args);
  },
  values() {
    return iterator(this, "values", getWrapper(this));
  }
};
function iterator(self2, method, wrapValue) {
  const arr = shallowReadArray(self2);
  const methodFn = arr[method];
  const iter = methodFn.call(arr);
  if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
    if (iter[Symbol.toStringTag] === "Array Iterator") {
      const wrapped = Object.create(Object.getPrototypeOf(iter));
      wrapped.next = () => wrapResult(iter.next(), wrapValue);
      if (methodFn !== arrayProto[method]) {
        Object.defineProperties(wrapped, {
          return: {
            get() {
              const fn2 = iter.return;
              return typeof fn2 === "function" ? fn2.bind(iter) : fn2;
            }
          },
          throw: {
            get() {
              const fn2 = iter.throw;
              return typeof fn2 === "function" ? fn2.bind(iter) : fn2;
            }
          }
        });
      }
      return wrapped;
    }
    iter._next = iter.next;
    iter.next = () => wrapResult(iter._next(), wrapValue);
  }
  return iter;
}
function wrapResult(result, wrapValue) {
  if (!result.done) {
    result.value = wrapValue(result.value);
  }
  return result;
}
const arrayProto = Array.prototype;
function apply(self2, method, fn2, thisArg, wrappedRetFn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  const methodFn = arr[method];
  if (methodFn !== arrayProto[method]) {
    const result2 = methodFn.apply(self2, args);
    return needsWrap ? toReactive(result2) : result2;
  }
  let wrappedFn = fn2;
  if (arr !== self2) {
    if (needsWrap) {
      const wrap = getWrapper(self2);
      wrappedFn = function(item, index) {
        return fn2.call(this, wrap(item), index, self2);
      };
    } else if (fn2.length > 2) {
      wrappedFn = function(item, index) {
        return fn2.call(this, item, index, self2);
      };
    }
  }
  const result = methodFn.call(arr, wrappedFn, thisArg);
  return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self2, method, fn2, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  let wrappedFn = fn2;
  let wrapInitialAccumulator = false;
  if (arr !== self2) {
    if (needsWrap) {
      const wrap = getWrapper(self2);
      wrapInitialAccumulator = args.length === 0;
      wrappedFn = function(acc, item, index) {
        if (wrapInitialAccumulator) {
          wrapInitialAccumulator = false;
          acc = wrap(acc);
        }
        return fn2.call(this, acc, wrap(item), index, self2);
      };
    } else if (fn2.length > 3) {
      wrappedFn = function(acc, item, index) {
        return fn2.call(this, acc, item, index, self2);
      };
    }
  }
  const result = arr[method](wrappedFn, ...args);
  return wrapInitialAccumulator ? getWrapper(self2)(result) : result;
}
function searchProxy(self2, method, args) {
  const arr = /* @__PURE__ */ toRaw(self2);
  track(arr, "iterate", ARRAY_ITERATE_KEY);
  const res = arr[method](...args);
  if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
    args[0] = /* @__PURE__ */ toRaw(args[0]);
    return arr[method](...args);
  }
  return res;
}
function noTracking(self2, method, args = []) {
  pauseTracking();
  startBatch();
  const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
  endBatch();
  resetTracking();
  return res;
}
const isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
const builtInSymbols = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
);
function hasOwnProperty(key) {
  if (!isSymbol(key)) key = String(key);
  const obj = /* @__PURE__ */ toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
class BaseReactiveHandler {
  constructor(_isReadonly = false, _isShallow = false) {
    this._isReadonly = _isReadonly;
    this._isShallow = _isShallow;
  }
  get(target, key, receiver) {
    if (key === "__v_skip") return target["__v_skip"];
    const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return isShallow2;
    } else if (key === "__v_raw") {
      if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
        return target;
      }
      return;
    }
    const targetIsArray = isArray(target);
    if (!isReadonly2) {
      let fn2;
      if (targetIsArray && (fn2 = arrayInstrumentations[key])) {
        return fn2;
      }
      if (key === "hasOwnProperty") {
        return hasOwnProperty;
      }
    }
    const res = Reflect.get(
      target,
      key,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
      return res;
    }
    if (!isReadonly2) {
      track(target, "get", key);
    }
    if (isShallow2) {
      return res;
    }
    if (/* @__PURE__ */ isRef(res)) {
      const value = targetIsArray && isIntegerKey(key) ? res : res.value;
      return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
    }
    if (isObject(res)) {
      return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
    }
    return res;
  }
}
class MutableReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(false, isShallow2);
  }
  set(target, key, value, receiver) {
    let oldValue = target[key];
    const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
    if (!this._isShallow) {
      const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
      if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
        oldValue = /* @__PURE__ */ toRaw(oldValue);
        value = /* @__PURE__ */ toRaw(value);
      }
      if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
        if (isOldValueReadonly) {
          return true;
        } else {
          oldValue.value = value;
          return true;
        }
      }
    }
    const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(
      target,
      key,
      value,
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (target === /* @__PURE__ */ toRaw(receiver) && result) {
      if (!hadKey) {
        trigger(target, "add", key, value);
      } else if (hasChanged(value, oldValue)) {
        trigger(target, "set", key, value);
      }
    }
    return result;
  }
  deleteProperty(target, key) {
    const hadKey = hasOwn(target, key);
    target[key];
    const result = Reflect.deleteProperty(target, key);
    if (result && hadKey) {
      trigger(target, "delete", key, void 0);
    }
    return result;
  }
  has(target, key) {
    const result = Reflect.has(target, key);
    if (!isSymbol(key) || !builtInSymbols.has(key)) {
      track(target, "has", key);
    }
    return result;
  }
  ownKeys(target) {
    track(
      target,
      "iterate",
      isArray(target) ? "length" : ITERATE_KEY
    );
    return Reflect.ownKeys(target);
  }
}
class ReadonlyReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(true, isShallow2);
  }
  set(target, key) {
    return true;
  }
  deleteProperty(target, key) {
    return true;
  }
}
const mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
const readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
const shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
const shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
const toShallow = (value) => value;
const getProto = (v) => Reflect.getPrototypeOf(v);
function createIterableMethod(method, isReadonly2, isShallow2) {
  return function(...args) {
    const target = this["__v_raw"];
    const rawTarget = /* @__PURE__ */ toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(
      rawTarget,
      "iterate",
      isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
    );
    return extend(
      // inheriting all iterator properties
      Object.create(innerIterator),
      {
        // iterator protocol
        next() {
          const { value, done } = innerIterator.next();
          return done ? { value, done } : {
            value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
            done
          };
        }
      }
    );
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    return type === "delete" ? false : type === "clear" ? void 0 : this;
  };
}
function createInstrumentations(readonly2, shallow) {
  const instrumentations = {
    get(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "get", key);
        }
        track(rawTarget, "get", rawKey);
      }
      const { has } = getProto(rawTarget);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      if (has.call(rawTarget, key)) {
        return wrap(target.get(key));
      } else if (has.call(rawTarget, rawKey)) {
        return wrap(target.get(rawKey));
      } else if (target !== rawTarget) {
        target.get(key);
      }
    },
    get size() {
      const target = this["__v_raw"];
      !readonly2 && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
      return target.size;
    },
    has(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "has", key);
        }
        track(rawTarget, "has", rawKey);
      }
      return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
    },
    forEach(callback, thisArg) {
      const observed = this;
      const target = observed["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
      return target.forEach((value, key) => {
        return callback.call(thisArg, wrap(value), wrap(key), observed);
      });
    }
  };
  extend(
    instrumentations,
    readonly2 ? {
      add: createReadonlyMethod("add"),
      set: createReadonlyMethod("set"),
      delete: createReadonlyMethod("delete"),
      clear: createReadonlyMethod("clear")
    } : {
      add(value) {
        const target = /* @__PURE__ */ toRaw(this);
        const proto = getProto(target);
        const rawValue = /* @__PURE__ */ toRaw(value);
        const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
        const hadKey = proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue);
        if (!hadKey) {
          target.add(valueToAdd);
          trigger(target, "add", valueToAdd, valueToAdd);
        }
        return this;
      },
      set(key, value) {
        if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
          value = /* @__PURE__ */ toRaw(value);
        }
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        const oldValue = get.call(target, key);
        target.set(key, value);
        if (!hadKey) {
          trigger(target, "add", key, value);
        } else if (hasChanged(value, oldValue)) {
          trigger(target, "set", key, value);
        }
        return this;
      },
      delete(key) {
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        get ? get.call(target, key) : void 0;
        const result = target.delete(key);
        if (hadKey) {
          trigger(target, "delete", key, void 0);
        }
        return result;
      },
      clear() {
        const target = /* @__PURE__ */ toRaw(this);
        const hadItems = target.size !== 0;
        const result = target.clear();
        if (hadItems) {
          trigger(
            target,
            "clear",
            void 0,
            void 0
          );
        }
        return result;
      }
    }
  );
  const iteratorMethods = [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ];
  iteratorMethods.forEach((method) => {
    instrumentations[method] = createIterableMethod(method, readonly2, shallow);
  });
  return instrumentations;
}
function createInstrumentationGetter(isReadonly2, shallow) {
  const instrumentations = createInstrumentations(isReadonly2, shallow);
  return (target, key, receiver) => {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return shallow;
    } else if (key === "__v_raw") {
      return target;
    }
    return Reflect.get(
      hasOwn(instrumentations, key) && key in target ? instrumentations : target,
      key,
      receiver
    );
  };
}
const mutableCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, false)
};
const shallowCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, true)
};
const readonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, false)
};
const shallowReadonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, true)
};
const reactiveMap = /* @__PURE__ */ new WeakMap();
const shallowReactiveMap = /* @__PURE__ */ new WeakMap();
const readonlyMap = /* @__PURE__ */ new WeakMap();
const shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
  switch (rawType) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function reactive(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return target;
  }
  return createReactiveObject(
    target,
    false,
    mutableHandlers,
    mutableCollectionHandlers,
    reactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReactive(target) {
  return createReactiveObject(
    target,
    false,
    shallowReactiveHandlers,
    shallowCollectionHandlers,
    shallowReactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function readonly(target) {
  return createReactiveObject(
    target,
    true,
    readonlyHandlers,
    readonlyCollectionHandlers,
    readonlyMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReadonly(target) {
  return createReactiveObject(
    target,
    true,
    shallowReadonlyHandlers,
    shallowReadonlyCollectionHandlers,
    shallowReadonlyMap
  );
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject(target)) {
    return target;
  }
  if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
    return target;
  }
  if (target["__v_skip"] || !Object.isExtensible(target)) {
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const targetType = targetTypeMap(toRawType(target));
  if (targetType === 0) {
    return target;
  }
  const proxy = new Proxy(
    target,
    targetType === 2 ? collectionHandlers : baseHandlers
  );
  proxyMap.set(target, proxy);
  return proxy;
}
// @__NO_SIDE_EFFECTS__
function isReactive(value) {
  if (/* @__PURE__ */ isReadonly(value)) {
    return /* @__PURE__ */ isReactive(value["__v_raw"]);
  }
  return !!(value && value["__v_isReactive"]);
}
// @__NO_SIDE_EFFECTS__
function isReadonly(value) {
  return !!(value && value["__v_isReadonly"]);
}
// @__NO_SIDE_EFFECTS__
function isShallow(value) {
  return !!(value && value["__v_isShallow"]);
}
// @__NO_SIDE_EFFECTS__
function isProxy(value) {
  return value ? !!value["__v_raw"] : false;
}
// @__NO_SIDE_EFFECTS__
function toRaw(observed) {
  const raw = observed && observed["__v_raw"];
  return raw ? /* @__PURE__ */ toRaw(raw) : observed;
}
function markRaw(value) {
  if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) {
    def(value, "__v_skip", true);
  }
  return value;
}
const toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
const toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
// @__NO_SIDE_EFFECTS__
function isRef(r) {
  return r ? r["__v_isRef"] === true : false;
}
// @__NO_SIDE_EFFECTS__
function ref(value) {
  return createRef(value, false);
}
function createRef(rawValue, shallow) {
  if (/* @__PURE__ */ isRef(rawValue)) {
    return rawValue;
  }
  return new RefImpl(rawValue, shallow);
}
class RefImpl {
  constructor(value, isShallow2) {
    this.dep = new Dep();
    this["__v_isRef"] = true;
    this["__v_isShallow"] = false;
    this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
    this._value = isShallow2 ? value : toReactive(value);
    this["__v_isShallow"] = isShallow2;
  }
  get value() {
    {
      this.dep.track();
    }
    return this._value;
  }
  set value(newValue) {
    const oldValue = this._rawValue;
    const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
    newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
    if (hasChanged(newValue, oldValue)) {
      this._rawValue = newValue;
      this._value = useDirectValue ? newValue : toReactive(newValue);
      {
        this.dep.trigger();
      }
    }
  }
}
function unref(ref2) {
  return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
}
const shallowUnwrapHandlers = {
  get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
  set: (target, key, value, receiver) => {
    const oldValue = target[key];
    if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
      oldValue.value = value;
      return true;
    } else {
      return Reflect.set(target, key, value, receiver);
    }
  }
};
function proxyRefs(objectWithRefs) {
  return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
// @__NO_SIDE_EFFECTS__
function toRefs(object) {
  const ret = isArray(object) ? new Array(object.length) : {};
  for (const key in object) {
    ret[key] = propertyToRef(object, key);
  }
  return ret;
}
class ObjectRefImpl {
  constructor(_object, key, _defaultValue) {
    this._object = _object;
    this._defaultValue = _defaultValue;
    this["__v_isRef"] = true;
    this._value = void 0;
    this._key = isSymbol(key) ? key : String(key);
    this._raw = /* @__PURE__ */ toRaw(_object);
    let shallow = true;
    let obj = _object;
    if (!isArray(_object) || isSymbol(this._key) || !isIntegerKey(this._key)) {
      do {
        shallow = !/* @__PURE__ */ isProxy(obj) || /* @__PURE__ */ isShallow(obj);
      } while (shallow && (obj = obj["__v_raw"]));
    }
    this._shallow = shallow;
  }
  get value() {
    let val = this._object[this._key];
    if (this._shallow) {
      val = unref(val);
    }
    return this._value = val === void 0 ? this._defaultValue : val;
  }
  set value(newVal) {
    if (this._shallow && /* @__PURE__ */ isRef(this._raw[this._key])) {
      const nestedRef = this._object[this._key];
      if (/* @__PURE__ */ isRef(nestedRef)) {
        nestedRef.value = newVal;
        return;
      }
    }
    this._object[this._key] = newVal;
  }
  get dep() {
    return getDepFromReactive(this._raw, this._key);
  }
}
function propertyToRef(source, key, defaultValue) {
  return new ObjectRefImpl(source, key, defaultValue);
}
class ComputedRefImpl {
  constructor(fn2, setter, isSSR) {
    this.fn = fn2;
    this.setter = setter;
    this._value = void 0;
    this.dep = new Dep(this);
    this.__v_isRef = true;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 16;
    this.globalVersion = globalVersion - 1;
    this.next = void 0;
    this.effect = this;
    this["__v_isReadonly"] = !setter;
    this.isSSR = isSSR;
  }
  /**
   * @internal
   */
  notify() {
    this.flags |= 16;
    if (!(this.flags & 8) && // avoid infinite self recursion
    activeSub !== this) {
      batch(this, true);
      return true;
    }
  }
  get value() {
    const link = this.dep.track();
    refreshComputed(this);
    if (link) {
      link.version = this.dep.version;
    }
    return this._value;
  }
  set value(newValue) {
    if (this.setter) {
      this.setter(newValue);
    }
  }
}
// @__NO_SIDE_EFFECTS__
function computed$1(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  if (isFunction(getterOrOptions)) {
    getter = getterOrOptions;
  } else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter, isSSR);
  return cRef;
}
const INITIAL_WATCHER_VALUE = {};
const cleanupMap = /* @__PURE__ */ new WeakMap();
let activeWatcher = void 0;
function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
  if (owner) {
    let cleanups = cleanupMap.get(owner);
    if (!cleanups) cleanupMap.set(owner, cleanups = []);
    cleanups.push(cleanupFn);
  }
}
function watch$1(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, once, scheduler, augmentJob, call, onStop } = options;
  const reactiveGetter = (source2) => {
    if (deep) return source2;
    if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0)
      return traverse(source2, 1);
    return traverse(source2);
  };
  let effect2;
  let getter;
  let cleanup;
  let boundCleanup;
  let forceTrigger = false;
  let isMultiSource = false;
  if (/* @__PURE__ */ isRef(source)) {
    getter = () => source.value;
    forceTrigger = /* @__PURE__ */ isShallow(source);
  } else if (/* @__PURE__ */ isReactive(source)) {
    getter = () => reactiveGetter(source);
    forceTrigger = true;
  } else if (isArray(source)) {
    isMultiSource = true;
    forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
    getter = () => source.map((s) => {
      if (/* @__PURE__ */ isRef(s)) {
        return s.value;
      } else if (/* @__PURE__ */ isReactive(s)) {
        return reactiveGetter(s);
      } else if (isFunction(s)) {
        return call ? call(s, 2) : s();
      } else ;
    });
  } else if (isFunction(source)) {
    if (cb) {
      getter = call ? () => call(source, 2) : source;
    } else {
      getter = () => {
        if (cleanup) {
          pauseTracking();
          try {
            cleanup();
          } finally {
            resetTracking();
          }
        }
        const currentEffect = activeWatcher;
        activeWatcher = effect2;
        try {
          return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
        } finally {
          activeWatcher = currentEffect;
        }
      };
    }
  } else {
    getter = NOOP;
  }
  if (cb && deep) {
    const baseGetter = getter;
    const depth = deep === true ? Infinity : deep;
    getter = () => traverse(baseGetter(), isMultiSource ? depth + 1 : depth);
  }
  const scope = getCurrentScope();
  const watchHandle = () => {
    effect2.stop();
    if (scope && scope.active) {
      remove(scope.effects, effect2);
    }
  };
  let onceCallbackInvoked = false;
  if (once && cb) {
    const _cb = cb;
    cb = (...args) => {
      onceCallbackInvoked = true;
      try {
        return _cb(...args);
      } finally {
        watchHandle();
      }
    };
  }
  let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
  const job = (immediateFirstRun) => {
    if (onceCallbackInvoked || !(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
      return;
    }
    if (cb) {
      const newValue = effect2.run();
      if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
        const currentWatcher = activeWatcher;
        pauseTracking();
        try {
          if (cleanup) {
            cleanup();
          }
          activeWatcher = effect2;
          const args = [
            newValue,
            // pass undefined as the old value when it's changed for the first time
            oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
            boundCleanup
          ];
          oldValue = newValue;
          call ? call(cb, 3, args) : (
            // @ts-expect-error
            cb(...args)
          );
        } finally {
          activeWatcher = currentWatcher;
          resetTracking();
        }
      }
    } else {
      effect2.run();
    }
  };
  if (augmentJob) {
    augmentJob(job);
  }
  effect2 = new ReactiveEffect(getter);
  effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
  boundCleanup = (fn2) => onWatcherCleanup(fn2, false, effect2);
  cleanup = effect2.onStop = () => {
    const cleanups = cleanupMap.get(effect2);
    if (cleanups) {
      if (call) {
        call(cleanups, 4);
      } else {
        for (const cleanup2 of cleanups) cleanup2();
      }
      cleanupMap.delete(effect2);
    }
  };
  if (onStop) {
    effect2.onStop = () => {
      cleanup();
      onStop();
    };
  }
  if (cb) {
    if (immediate) {
      job(true);
    } else {
      oldValue = effect2.run();
    }
  } else if (scheduler) {
    scheduler(job.bind(null, true), true);
  } else {
    effect2.run();
  }
  watchHandle.pause = effect2.pause.bind(effect2);
  watchHandle.resume = effect2.resume.bind(effect2);
  watchHandle.stop = watchHandle;
  return watchHandle;
}
function traverse(value, depth = Infinity, seen2) {
  if (depth <= 0 || !isObject(value) || value["__v_skip"]) {
    return value;
  }
  seen2 = seen2 || /* @__PURE__ */ new Map();
  if ((seen2.get(value) || 0) >= depth) {
    return value;
  }
  seen2.set(value, depth);
  depth--;
  if (/* @__PURE__ */ isRef(value)) {
    traverse(value.value, depth, seen2);
  } else if (isArray(value)) {
    if (/* @__PURE__ */ isReactive(value) && !/* @__PURE__ */ isReadonly(value) && !/* @__PURE__ */ isShallow(value)) {
      const raw = /* @__PURE__ */ toRaw(value);
      track(raw, "iterate", ARRAY_ITERATE_KEY);
      for (let i = 0; i < raw.length; i++) {
        const item = raw[i];
        traverse(/* @__PURE__ */ isRef(item) ? item : toReactive(item), depth, seen2);
      }
    } else {
      for (let i = 0; i < value.length; i++) {
        traverse(value[i], depth, seen2);
      }
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v) => {
      traverse(v, depth, seen2);
    });
  } else if (isPlainObject$1(value)) {
    for (const key in value) {
      traverse(value[key], depth, seen2);
    }
    const raw = /* @__PURE__ */ toRaw(value);
    for (const key of Object.getOwnPropertySymbols(raw)) {
      if (Object.prototype.propertyIsEnumerable.call(raw, key)) {
        traverse(value[key], depth, seen2);
      }
    }
  }
  return value;
}
/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const stack = [];
let isWarning = false;
function warn$1(msg, ...args) {
  if (isWarning) return;
  isWarning = true;
  pauseTracking();
  const instance = stack.length ? stack[stack.length - 1].component : null;
  const appWarnHandler = instance && instance.appContext.config.warnHandler;
  const trace = getComponentTrace();
  if (appWarnHandler) {
    callWithErrorHandling(
      appWarnHandler,
      instance,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        msg + args.map((a) => {
          var _a3, _b;
          return (_b = (_a3 = a.toString) == null ? void 0 : _a3.call(a)) != null ? _b : JSON.stringify(a);
        }).join(""),
        instance && instance.proxy,
        trace.map(
          ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
        ).join("\n"),
        trace
      ]
    );
  } else {
    const warnArgs = [`[Vue warn]: ${msg}`, ...args];
    if (trace.length && // avoid spamming console during tests
    true) {
      warnArgs.push(`
`, ...formatTrace(trace));
    }
    console.warn(...warnArgs);
  }
  resetTracking();
  isWarning = false;
}
function getComponentTrace() {
  let currentVNode = stack[stack.length - 1];
  if (!currentVNode) {
    return [];
  }
  const normalizedStack = [];
  while (currentVNode) {
    const last = normalizedStack[0];
    if (last && last.vnode === currentVNode) {
      last.recurseCount++;
    } else {
      normalizedStack.push({
        vnode: currentVNode,
        recurseCount: 0
      });
    }
    const parentInstance = currentVNode.component && currentVNode.component.parent;
    currentVNode = parentInstance && parentInstance.vnode;
  }
  return normalizedStack;
}
function formatTrace(trace) {
  const logs = [];
  trace.forEach((entry, i) => {
    logs.push(...i === 0 ? [] : [`
`], ...formatTraceEntry(entry));
  });
  return logs;
}
function formatTraceEntry({ vnode, recurseCount }) {
  const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
  const isRoot = vnode.component ? vnode.component.parent == null : false;
  const open = ` at <${formatComponentName(
    vnode.component,
    vnode.type,
    isRoot
  )}`;
  const close = `>` + postfix;
  return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
}
function formatProps(props) {
  const res = [];
  const keys = Object.keys(props);
  keys.slice(0, 3).forEach((key) => {
    res.push(...formatProp(key, props[key]));
  });
  if (keys.length > 3) {
    res.push(` ...`);
  }
  return res;
}
function formatProp(key, value, raw) {
  if (isString(value)) {
    value = JSON.stringify(value);
    return raw ? value : [`${key}=${value}`];
  } else if (typeof value === "number" || typeof value === "boolean" || value == null) {
    return raw ? value : [`${key}=${value}`];
  } else if (/* @__PURE__ */ isRef(value)) {
    value = formatProp(key, /* @__PURE__ */ toRaw(value.value), true);
    return raw ? value : [`${key}=Ref<`, value, `>`];
  } else if (isFunction(value)) {
    return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
  } else {
    value = /* @__PURE__ */ toRaw(value);
    return raw ? value : [`${key}=`, value];
  }
}
function callWithErrorHandling(fn2, instance, type, args) {
  try {
    return args ? fn2(...args) : fn2();
  } catch (err) {
    handleError(err, instance, type);
  }
}
function callWithAsyncErrorHandling(fn2, instance, type, args) {
  if (isFunction(fn2)) {
    const res = callWithErrorHandling(fn2, instance, type, args);
    if (res && isPromise(res)) {
      res.catch((err) => {
        handleError(err, instance, type, void 0, true);
      });
    }
    return res;
  }
  if (isArray(fn2)) {
    const values = [];
    for (let i = 0; i < fn2.length; i++) {
      values.push(callWithAsyncErrorHandling(fn2[i], instance, type, args));
    }
    return values;
  }
}
function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
  const contextVNode = instance ? instance.vnode : null;
  const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy;
    const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks && !cur.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!isAsyncError || cur.scope.active)) {
        for (let i = 0; i < errorCapturedHooks.length; i++) {
          if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false) {
            return;
          }
        }
      }
      cur = cur.parent;
    }
    if (errorHandler) {
      pauseTracking();
      callWithErrorHandling(errorHandler, null, 10, [
        err,
        exposedInstance,
        errorInfo
      ]);
      resetTracking();
      return;
    }
  }
  logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
  if (throwInProd) {
    throw err;
  } else {
    console.error(err);
  }
}
const queue = [];
let flushIndex = -1;
const pendingPostFlushCbs = [];
let activePostFlushCbs = null;
let postFlushIndex = 0;
const resolvedPromise = /* @__PURE__ */ Promise.resolve();
let currentFlushPromise = null;
function nextTick(fn2) {
  const p2 = currentFlushPromise || resolvedPromise;
  return fn2 ? p2.then(this ? fn2.bind(this) : fn2) : p2;
}
function findInsertionIndex(id) {
  let start = flushIndex + 1;
  let end = queue.length;
  while (start < end) {
    const middle = start + end >>> 1;
    const middleJob = queue[middle];
    const middleJobId = getId(middleJob);
    if (middleJobId < id || middleJobId === id && middleJob.flags & 2) {
      start = middle + 1;
    } else {
      end = middle;
    }
  }
  return start;
}
function queueJob(job) {
  if (!(job.flags & 1)) {
    const jobId = getId(job);
    const lastJob = queue[queue.length - 1];
    if (!lastJob || // fast path when the job id is larger than the tail
    !(job.flags & 2) && jobId >= getId(lastJob)) {
      queue.push(job);
    } else {
      queue.splice(findInsertionIndex(jobId), 0, job);
    }
    job.flags |= 1;
    queueFlush();
  }
}
function queueFlush() {
  if (!currentFlushPromise) {
    currentFlushPromise = resolvedPromise.then(flushJobs);
  }
}
function queuePostFlushCb(cb) {
  if (!isArray(cb)) {
    if (activePostFlushCbs && cb.id === -1) {
      activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
    } else if (!(cb.flags & 1)) {
      pendingPostFlushCbs.push(cb);
      cb.flags |= 1;
    }
  } else {
    for (let i = 0; i < cb.length; i++) {
      pendingPostFlushCbs.push(cb[i]);
    }
  }
  queueFlush();
}
function flushPreFlushCbs(instance, minUid, seen2, i = flushIndex + 1) {
  for (; i < queue.length; i++) {
    const cb = queue[i];
    if (cb && cb.flags & 2) {
      if (instance && cb.id !== instance.uid || minUid !== void 0 && !(cb.id >= minUid)) {
        continue;
      }
      queue.splice(i, 1);
      i = instance ? i - 1 : flushIndex;
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      cb();
      if (!(cb.flags & 4)) {
        cb.flags &= -2;
      }
    }
  }
}
function flushPostFlushCbs(seen2, skip, minUid = 0) {
  if (pendingPostFlushCbs.length) {
    let cbs = pendingPostFlushCbs;
    let kept = 0;
    if (skip) {
      cbs = [];
      for (let i = 0; i < pendingPostFlushCbs.length; i++) {
        const cb = pendingPostFlushCbs[i];
        if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) {
          pendingPostFlushCbs[kept++] = cb;
        } else {
          cbs.push(cb);
        }
      }
    }
    const deduped = [...new Set(cbs)].sort((a, b) => getId(a) - getId(b));
    pendingPostFlushCbs.length = kept;
    if (activePostFlushCbs) {
      for (let i = 0; i < deduped.length; i++) {
        activePostFlushCbs.push(deduped[i]);
      }
      return;
    }
    activePostFlushCbs = deduped;
    for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
      const cb = activePostFlushCbs[postFlushIndex];
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      if (!(cb.flags & 8)) cb();
      cb.flags &= -2;
    }
    activePostFlushCbs = null;
    postFlushIndex = 0;
  }
}
let isFlushing = false;
function flushOnAppMount(fn2, minUid) {
  if (isFlushing) {
    fn2();
    return;
  }
  const queued = minUid === void 0 ? void 0 : new Set(pendingPostFlushCbs);
  fn2();
  isFlushing = true;
  try {
    flushPreFlushCbs(void 0, minUid);
    flushPostFlushCbs(void 0, queued, minUid);
  } finally {
    isFlushing = false;
  }
}
const getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
function flushJobs(seen2) {
  try {
    for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job && !(job.flags & 8)) {
        if (false) ;
        if (job.flags & 4) {
          job.flags &= ~1;
        }
        callWithErrorHandling(
          job,
          job.i,
          job.i ? 15 : 14
        );
        if (!(job.flags & 4)) {
          job.flags &= ~1;
        }
      }
    }
  } finally {
    for (; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job) {
        job.flags &= -2;
      }
    }
    flushIndex = -1;
    queue.length = 0;
    flushPostFlushCbs();
    currentFlushPromise = null;
    if (queue.length || pendingPostFlushCbs.length) {
      flushJobs();
    }
  }
}
let currentRenderingInstance = null;
let currentScopeId = null;
function setCurrentRenderingInstance(instance) {
  const prev = currentRenderingInstance;
  currentRenderingInstance = instance;
  currentScopeId = instance && instance.type.__scopeId || null;
  return prev;
}
function withCtx(fn2, ctx = currentRenderingInstance, isNonScopedSlot) {
  if (!ctx) return fn2;
  if (fn2._n) {
    return fn2;
  }
  const renderFnWithContext = (...args) => {
    if (renderFnWithContext._d) {
      setBlockTracking(-1);
    }
    const prevInstance = setCurrentRenderingInstance(ctx);
    const prevStackSize = blockStack.length;
    let res;
    try {
      res = fn2(...args);
    } finally {
      for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
      setCurrentRenderingInstance(prevInstance);
      if (renderFnWithContext._d) {
        setBlockTracking(1);
      }
    }
    return res;
  };
  renderFnWithContext._n = true;
  renderFnWithContext._c = true;
  renderFnWithContext._d = true;
  return renderFnWithContext;
}
function withDirectives(vnode, directives) {
  if (currentRenderingInstance === null) {
    return vnode;
  }
  const instance = getComponentPublicInstance(currentRenderingInstance);
  const bindings = vnode.dirs || (vnode.dirs = []);
  for (let i = 0; i < directives.length; i++) {
    const directive = directives[i];
    let dir = directive[0];
    const value = directive[1];
    const arg = directive[2];
    const modifiers = directive[3] === void 0 ? EMPTY_OBJ : directive[3];
    if (dir) {
      if (isFunction(dir)) {
        dir = {
          mounted: dir,
          updated: dir
        };
      }
      if (dir.deep) {
        traverse(value);
      }
      bindings.push({
        dir,
        instance,
        value,
        oldValue: void 0,
        arg,
        modifiers
      });
    }
  }
  return vnode;
}
function invokeDirectiveHook(vnode, prevVNode, instance, name) {
  let hookVNode = vnode;
  if (name === "beforeMount") {
    vnode._mount = vnode;
  } else if (name === "beforeUpdate") {
    const mount = prevVNode && prevVNode._mount;
    if (mount) {
      mount._latest = vnode;
      vnode._mount = mount;
    }
  } else if (name === "mounted") {
    const latest = vnode._latest;
    vnode._mount = vnode._latest = void 0;
    if (latest) {
      hookVNode = latest;
      latest._mount = void 0;
    }
  }
  const bindings = hookVNode.dirs;
  const oldBindings = prevVNode && prevVNode.dirs;
  for (let i = 0; i < bindings.length; i++) {
    let binding = bindings[i];
    if (oldBindings) {
      binding.oldValue = oldBindings[i].value;
    } else if (name === "mounted" && binding.oldValue !== void 0) {
      binding = extend({}, binding, { oldValue: void 0 });
    }
    let hook = binding.dir[name];
    if (hook) {
      pauseTracking();
      callWithAsyncErrorHandling(hook, instance, 8, [
        vnode.el,
        binding,
        hookVNode,
        prevVNode
      ]);
      resetTracking();
    }
  }
}
function provide(key, value) {
  if (currentInstance) {
    let provides = currentInstance.provides;
    const parentProvides = currentInstance.parent && currentInstance.parent.provides;
    if (parentProvides === provides) {
      provides = currentInstance.provides = Object.create(parentProvides);
    }
    provides[key] = value;
  }
}
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = getCurrentInstance();
  if (instance || currentApp) {
    let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
    if (provides && key in provides) {
      return provides[key];
    } else if (arguments.length > 1) {
      return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
    } else ;
  }
}
function hasInjectionContext() {
  return !!(getCurrentInstance() || currentApp);
}
const ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
const useSSRContext = () => {
  {
    const ctx = inject(ssrContextKey);
    return ctx;
  }
};
function watch(source, cb, options) {
  return doWatch(source, cb, options);
}
function doWatch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, flush, once } = options;
  const baseWatchOptions = extend({}, options);
  const runsImmediately = cb && immediate || !cb && flush !== "post";
  let ssrCleanup;
  if (isInSSRComponentSetup) {
    if (flush === "sync") {
      const ctx = useSSRContext();
      ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
    } else if (!runsImmediately) {
      const watchStopHandle = () => {
      };
      watchStopHandle.stop = NOOP;
      watchStopHandle.resume = NOOP;
      watchStopHandle.pause = NOOP;
      return watchStopHandle;
    }
  }
  let instance = currentInstance;
  let watcherJob;
  if (instance && getCurrentScope() !== instance.scope) {
    if (instance.scope.active) {
      const ownerScope = instance.scope.run(() => new EffectScope());
      ownerScope.run(
        () => onScopeDispose(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              instance = null;
              if (watcherJob) watcherJob.i = null;
            })
          )
        )
      );
      baseWatchOptions.onStop = () => ownerScope.stop();
    } else {
      instance = null;
    }
  }
  baseWatchOptions.call = (fn2, type, args) => callWithAsyncErrorHandling(fn2, instance, type, args);
  let isPre = false;
  if (flush === "post") {
    baseWatchOptions.scheduler = (job) => {
      job.i = instance;
      queuePostRenderEffect(job, instance && instance.suspense);
    };
  } else if (flush !== "sync") {
    isPre = true;
    baseWatchOptions.scheduler = (job, isFirstRun) => {
      if (isFirstRun) {
        job();
      } else {
        queueJob(job);
      }
    };
  }
  baseWatchOptions.augmentJob = (job) => {
    watcherJob = job;
    if (cb) {
      job.flags |= 4;
    }
    if (isPre) {
      job.flags |= 2;
      if (instance) {
        job.id = instance.uid;
        job.i = instance;
      }
    }
  };
  const watchHandle = watch$1(source, cb, baseWatchOptions);
  if (isInSSRComponentSetup) {
    if (ssrCleanup) {
      ssrCleanup.push(watchHandle);
    } else if (runsImmediately) {
      watchHandle();
    }
  }
  return watchHandle;
}
function instanceWatch(source, value, options) {
  const publicThis = this.proxy;
  const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
  let cb;
  if (isFunction(value)) {
    cb = value;
  } else {
    cb = value.handler;
    options = value;
  }
  const reset = setCurrentInstance(this);
  const res = doWatch(getter, cb.bind(publicThis), options);
  reset();
  return res;
}
function createPathGetter(ctx, path) {
  const segments = path.split(".");
  return () => {
    let cur = ctx;
    for (let i = 0; i < segments.length && cur; i++) {
      cur = cur[segments[i]];
    }
    return cur;
  };
}
const pendingMounts = /* @__PURE__ */ new WeakMap();
const TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
const isTeleport = (type) => type.__isTeleport;
const isTeleportDisabled = (props) => props && (props.disabled || props.disabled === "");
const isTeleportDeferred = (props) => props && (props.defer || props.defer === "");
const isTargetSVG = (target) => typeof SVGElement !== "undefined" && target instanceof SVGElement;
const isTargetMathML = (target) => typeof MathMLElement === "function" && target instanceof MathMLElement;
const resolveTarget = (props, select) => {
  const targetSelector = props && props.to;
  if (isString(targetSelector)) {
    if (!select) {
      return null;
    } else {
      const target = select(targetSelector);
      return target;
    }
  } else {
    return targetSelector;
  }
};
const TeleportImpl = {
  name: "Teleport",
  __isTeleport: true,
  process(n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals) {
    const {
      mc: mountChildren,
      pc: patchChildren,
      pbc: patchBlockChildren,
      o: { insert, querySelector, createText, createComment, parentNode }
    } = internals;
    const disabled = isTeleportDisabled(n2.props);
    let { dynamicChildren } = n2;
    const mount = (vnode, container2, anchor2) => {
      if (vnode.shapeFlag & 16) {
        mountChildren(
          vnode.children,
          container2,
          anchor2,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    };
    const mountToTarget = (vnode = n2) => {
      const disabled2 = isTeleportDisabled(vnode.props);
      const target = vnode.target = resolveTarget(vnode.props, querySelector);
      const targetAnchor = prepareAnchor(target, vnode, createText, insert);
      if (target) {
        if (namespace !== "svg" && isTargetSVG(target)) {
          namespace = "svg";
        } else if (namespace !== "mathml" && isTargetMathML(target)) {
          namespace = "mathml";
        }
        if (parentComponent && parentComponent.isCE) {
          (parentComponent.ce._teleportTargets || (parentComponent.ce._teleportTargets = /* @__PURE__ */ new Set())).add(target);
        }
        if (!disabled2) {
          mount(vnode, target, targetAnchor);
          updateCssVars(vnode, false);
        }
      }
    };
    const queuePendingMount = (vnode) => {
      const mountJob = () => {
        if (pendingMounts.get(vnode) !== mountJob) return;
        pendingMounts.delete(vnode);
        if (isTeleportDisabled(vnode.props)) {
          const mountContainer = parentNode(vnode.el) || container;
          mount(vnode, mountContainer, vnode.anchor);
          updateCssVars(vnode, true);
        }
        mountToTarget(vnode);
      };
      pendingMounts.set(vnode, mountJob);
      queuePostRenderEffect(mountJob, parentSuspense);
    };
    if (n1 == null) {
      const placeholder = n2.el = createText("");
      const mainAnchor = n2.anchor = createText("");
      insert(placeholder, container, anchor);
      insert(mainAnchor, container, anchor);
      if (isTeleportDeferred(n2.props) || parentSuspense && parentSuspense.pendingBranch) {
        queuePendingMount(n2);
        return;
      }
      if (disabled) {
        mount(n2, container, mainAnchor);
        updateCssVars(n2, true);
      }
      mountToTarget();
    } else {
      n2.el = n1.el;
      const mainAnchor = n2.anchor = n1.anchor;
      const pendingMount = pendingMounts.get(n1);
      if (pendingMount) {
        pendingMount.flags |= 8;
        pendingMounts.delete(n1);
        queuePendingMount(n2);
        return;
      }
      n2.targetStart = n1.targetStart;
      const target = n2.target = n1.target;
      const targetAnchor = n2.targetAnchor = n1.targetAnchor;
      const wasDisabled = isTeleportDisabled(n1.props);
      const currentContainer = wasDisabled ? container : target;
      const currentAnchor = wasDisabled ? mainAnchor : targetAnchor;
      if (namespace === "svg" || isTargetSVG(target)) {
        namespace = "svg";
      } else if (namespace === "mathml" || isTargetMathML(target)) {
        namespace = "mathml";
      }
      if (dynamicChildren) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          currentContainer,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds
        );
        traverseStaticChildren(n1, n2, true);
      } else if (!optimized) {
        patchChildren(
          n1,
          n2,
          currentContainer,
          currentAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          false
        );
      }
      if (disabled) {
        if (!wasDisabled) {
          moveTeleport(
            n2,
            container,
            mainAnchor,
            internals,
            1
          );
        } else {
          if (n2.props && n1.props && n2.props.to !== n1.props.to) {
            n2.props.to = n1.props.to;
          }
        }
      } else {
        if ((n2.props && n2.props.to) !== (n1.props && n1.props.to)) {
          const nextTarget = resolveTarget(n2.props, querySelector);
          if (nextTarget) {
            n2.target = nextTarget;
            moveTeleport(
              n2,
              nextTarget,
              null,
              internals,
              0
            );
          }
        } else if (wasDisabled) {
          moveTeleport(
            n2,
            target,
            targetAnchor,
            internals,
            1
          );
        }
      }
      updateCssVars(n2, disabled);
    }
  },
  remove(vnode, parentComponent, parentSuspense, { um: unmount, o: { remove: hostRemove } }, doRemove) {
    const {
      shapeFlag,
      children,
      anchor,
      targetStart,
      targetAnchor,
      target,
      props
    } = vnode;
    const disabled = isTeleportDisabled(props);
    const shouldRemove = doRemove || !disabled;
    const pendingMount = pendingMounts.get(vnode);
    if (pendingMount) {
      pendingMount.flags |= 8;
      pendingMounts.delete(vnode);
    }
    if (target) {
      hostRemove(targetStart);
      hostRemove(targetAnchor);
    }
    doRemove && hostRemove(anchor);
    if (!pendingMount && (disabled || target) && shapeFlag & 16) {
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        unmount(
          child,
          parentComponent,
          parentSuspense,
          shouldRemove,
          !!child.dynamicChildren
        );
      }
    }
  },
  move: moveTeleport,
  hydrate: hydrateTeleport
};
function moveTeleport(vnode, container, parentAnchor, { o: { insert }, m: move }, moveType = 2) {
  if (moveType === 0) {
    if (vnode.targetStart) {
      insert(vnode.targetStart, container, parentAnchor);
    }
    insert(vnode.targetAnchor, container, parentAnchor);
    parentAnchor = vnode.targetAnchor;
  }
  const { el, anchor, shapeFlag, children, props } = vnode;
  const isReorder = moveType === 2;
  if (isReorder) {
    insert(el, container, parentAnchor);
  }
  if (!pendingMounts.has(vnode) && (!isReorder || isTeleportDisabled(props))) {
    if (shapeFlag & 16) {
      for (let i = 0; i < children.length; i++) {
        move(
          children[i],
          container,
          parentAnchor,
          2
        );
      }
    }
  }
  if (isReorder) {
    insert(anchor, container, parentAnchor);
  }
}
function hydrateTeleport(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized, {
  o: { nextSibling, parentNode, querySelector, insert, createText }
}, hydrateChildren) {
  function hydrateAnchor(target2, targetNode) {
    let targetAnchor = targetNode;
    while (targetAnchor) {
      if (targetAnchor && targetAnchor.nodeType === 8) {
        if (targetAnchor.data === "teleport start anchor") {
          vnode.targetStart = targetAnchor;
        } else if (targetAnchor.data === "teleport anchor") {
          vnode.targetAnchor = targetAnchor;
          target2._lpa = vnode.targetAnchor && nextSibling(vnode.targetAnchor);
          break;
        }
      }
      targetAnchor = nextSibling(targetAnchor);
    }
  }
  function hydrateDisabledTeleport(node2, vnode2) {
    vnode2.anchor = hydrateChildren(
      nextSibling(node2),
      vnode2,
      parentNode(node2),
      parentComponent,
      parentSuspense,
      slotScopeIds,
      optimized
    );
  }
  const target = vnode.target = resolveTarget(
    vnode.props,
    querySelector
  );
  const disabled = isTeleportDisabled(vnode.props);
  if (target) {
    const targetNode = target._lpa || target.firstChild;
    if (vnode.shapeFlag & 16) {
      if (disabled) {
        hydrateAnchor(target, targetNode);
        hydrateDisabledTeleport(node, vnode);
        if (!vnode.targetAnchor) {
          prepareAnchor(
            target,
            vnode,
            createText,
            insert,
            // if target is the same as the main view, insert anchors before current node
            // to avoid hydrating mismatch
            parentNode(node) === target ? node : null
          );
        }
      } else {
        vnode.anchor = nextSibling(node);
        hydrateAnchor(target, targetNode);
        const hasSSRAnchor = !!vnode.targetAnchor;
        if (!hasSSRAnchor) {
          prepareAnchor(target, vnode, createText, insert);
        }
        hydrateChildren(
          // #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
          hasSSRAnchor ? targetNode && nextSibling(targetNode) : null,
          vnode,
          target,
          parentComponent,
          parentSuspense,
          slotScopeIds,
          optimized,
          vnode.targetAnchor
        );
      }
    }
    updateCssVars(vnode, disabled);
  } else if (disabled) {
    if (vnode.shapeFlag & 16) {
      hydrateDisabledTeleport(node, vnode);
      vnode.targetStart = node;
      vnode.targetAnchor = nextSibling(node);
    }
  }
  return vnode.anchor && nextSibling(vnode.anchor);
}
const Teleport = TeleportImpl;
function updateCssVars(vnode, isDisabled) {
  const ctx = vnode.ctx;
  if (ctx && ctx.ut) {
    if (isDisabled) {
      ctx.ut(vnode.el, vnode.anchor);
    } else {
      ctx.ut(vnode.targetStart, vnode.targetAnchor);
    }
  }
}
function prepareAnchor(target, vnode, createText, insert, anchor = null) {
  const targetStart = vnode.targetStart = createText("");
  const targetAnchor = vnode.targetAnchor = createText("");
  targetStart[TeleportEndKey] = targetAnchor;
  if (target) {
    insert(targetStart, target, anchor);
    insert(targetAnchor, target, anchor);
  }
  return targetAnchor;
}
const leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
const enterCbKey$1 = /* @__PURE__ */ Symbol("_enterCb");
function useTransitionState() {
  const state = {
    isMounted: false,
    isLeaving: false,
    isUnmounting: false,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  onMounted(() => {
    state.isMounted = true;
  });
  onBeforeUnmount(() => {
    state.isUnmounting = true;
  });
  return state;
}
const TransitionHookValidator = [Function, Array];
const BaseTransitionPropsValidators = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: TransitionHookValidator,
  onEnter: TransitionHookValidator,
  onAfterEnter: TransitionHookValidator,
  onEnterCancelled: TransitionHookValidator,
  // leave
  onBeforeLeave: TransitionHookValidator,
  onLeave: TransitionHookValidator,
  onAfterLeave: TransitionHookValidator,
  onLeaveCancelled: TransitionHookValidator,
  // appear
  onBeforeAppear: TransitionHookValidator,
  onAppear: TransitionHookValidator,
  onAfterAppear: TransitionHookValidator,
  onAppearCancelled: TransitionHookValidator
};
const BaseTransitionImpl = {
  name: `BaseTransition`,
  props: BaseTransitionPropsValidators,
  setup(props, { slots }) {
    const instance = getCurrentInstance();
    const state = useTransitionState();
    return () => {
      const children = slots.default && getTransitionRawChildren(slots.default(), true);
      const child = children && children.length ? findNonCommentChild(children) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        instance.subTree ? createCommentVNode() : void 0
      );
      if (!child) {
        return;
      }
      const rawProps = /* @__PURE__ */ toRaw(props);
      const { mode } = rawProps;
      if (state.isLeaving) {
        return emptyPlaceholder(child);
      }
      const innerChild = getInnerChild$1(child);
      if (!innerChild) {
        return emptyPlaceholder(child);
      }
      const enterHooks = resolveTransitionHooks(
        innerChild,
        rawProps,
        state,
        instance
      );
      if (innerChild.type !== Comment) {
        setTransitionHooks(innerChild, enterHooks);
      }
      let oldInnerChild = instance.subTree && getInnerChild$1(instance.subTree);
      if (oldInnerChild && oldInnerChild.type !== Comment && !isSameVNodeType(oldInnerChild, innerChild) && getTransitionRoot(instance.subTree)) {
        let leavingHooks = resolveTransitionHooks(
          oldInnerChild,
          rawProps,
          state,
          instance
        );
        setTransitionHooks(oldInnerChild, leavingHooks);
        if (mode === "out-in" && innerChild.type !== Comment) {
          state.isLeaving = true;
          leavingHooks.afterLeave = () => {
            state.isLeaving = false;
            if (!(instance.job.flags & 8)) {
              if (instance.effect.flags & 2) {
                const job = () => {
                  if (!(instance.job.flags & 8)) {
                    instance.update();
                  }
                };
                job.i = instance;
                queueJob(job);
              } else {
                instance.update();
              }
            }
            delete leavingHooks.afterLeave;
            oldInnerChild = void 0;
          };
          return emptyPlaceholder(child);
        } else if (mode === "in-out" && innerChild.type !== Comment) {
          leavingHooks.delayLeave = (el, earlyRemove, delayedLeave) => {
            const leavingVNodesCache = getLeavingNodesForType(
              state,
              oldInnerChild
            );
            leavingVNodesCache[String(oldInnerChild.key)] = oldInnerChild;
            el[leaveCbKey] = () => {
              earlyRemove();
              el[leaveCbKey] = void 0;
              delete enterHooks.delayedLeave;
              delete leavingHooks.delayLeave;
              oldInnerChild = void 0;
            };
            enterHooks.delayedLeave = () => {
              delayedLeave();
              delete enterHooks.delayedLeave;
              delete leavingHooks.delayLeave;
              oldInnerChild = void 0;
            };
          };
        } else {
          oldInnerChild = void 0;
        }
      } else if (oldInnerChild) {
        oldInnerChild = void 0;
      }
      return child;
    };
  }
};
function findNonCommentChild(children) {
  let child = children[0];
  if (children.length > 1) {
    for (const c of children) {
      if (c.type !== Comment) {
        child = c;
        break;
      }
    }
  }
  return child;
}
const BaseTransition = BaseTransitionImpl;
function getLeavingNodesForType(state, vnode) {
  const { leavingVNodes } = state;
  let leavingVNodesCache = leavingVNodes.get(vnode.type);
  if (!leavingVNodesCache) {
    leavingVNodesCache = /* @__PURE__ */ Object.create(null);
    leavingVNodes.set(vnode.type, leavingVNodesCache);
  }
  return leavingVNodesCache;
}
function resolveTransitionHooks(vnode, props, state, instance) {
  const {
    appear,
    mode,
    persisted = false,
    onBeforeEnter,
    onEnter,
    onAfterEnter,
    onEnterCancelled,
    onBeforeLeave,
    onLeave,
    onAfterLeave,
    onLeaveCancelled,
    onBeforeAppear,
    onAppear,
    onAfterAppear,
    onAppearCancelled
  } = props;
  const key = String(vnode.key);
  const leavingVNodesCache = getLeavingNodesForType(state, vnode);
  const callHook2 = (hook, args) => {
    hook && callWithAsyncErrorHandling(
      hook,
      instance,
      9,
      args
    );
  };
  const callAsyncHook = (hook, args) => {
    const done = args[1];
    callHook2(hook, args);
    if (isArray(hook)) {
      if (hook.every((hook2) => hook2.length <= 1)) done();
    } else if (hook.length <= 1) {
      done();
    }
  };
  const hooks = {
    mode,
    persisted,
    beforeEnter(el) {
      let hook = onBeforeEnter;
      if (!state.isMounted) {
        if (appear) {
          hook = onBeforeAppear || onBeforeEnter;
        } else {
          return;
        }
      }
      if (el[leaveCbKey]) {
        el[leaveCbKey](
          true
          /* cancelled */
        );
      }
      const leavingVNode = leavingVNodesCache[key];
      if (leavingVNode && isSameVNodeType(vnode, leavingVNode)) {
        let leavingCb = leavingVNode.el[leaveCbKey];
        if (!leavingCb) {
          const leavingRoot = getTransitionRoot(leavingVNode);
          leavingCb = leavingRoot && leavingRoot.el[leaveCbKey];
        }
        if (leavingCb) {
          leavingCb();
        }
      }
      callHook2(hook, [el]);
    },
    enter(el) {
      if (el[leaveCbKey]) {
        if (hooks.delayedLeave) hooks.delayedLeave();
        return;
      }
      let hook = onEnter;
      let afterHook = onAfterEnter;
      let cancelHook = onEnterCancelled;
      if (!state.isMounted) {
        if (appear) {
          hook = onAppear || onEnter;
          afterHook = onAfterAppear || onAfterEnter;
          cancelHook = onAppearCancelled || onEnterCancelled;
        } else {
          return;
        }
      }
      let called = false;
      el[enterCbKey$1] = (cancelled) => {
        if (called) return;
        called = true;
        if (cancelled) {
          callHook2(cancelHook, [el]);
        } else {
          callHook2(afterHook, [el]);
        }
        if (hooks.delayedLeave) {
          hooks.delayedLeave();
        }
        el[enterCbKey$1] = void 0;
      };
      const done = el[enterCbKey$1].bind(null, false);
      if (hook) {
        callAsyncHook(hook, [el, done]);
      } else {
        done();
      }
    },
    leave(el, remove2) {
      const key2 = String(vnode.key);
      if (el[enterCbKey$1]) {
        el[enterCbKey$1](
          true
          /* cancelled */
        );
      }
      if (state.isUnmounting) {
        return remove2();
      }
      callHook2(onBeforeLeave, [el]);
      let called = false;
      el[leaveCbKey] = (cancelled) => {
        if (called) return;
        called = true;
        remove2();
        if (cancelled) {
          callHook2(onLeaveCancelled, [el]);
        } else {
          callHook2(onAfterLeave, [el]);
        }
        el[leaveCbKey] = void 0;
        if (leavingVNodesCache[key2] === vnode) {
          delete leavingVNodesCache[key2];
        }
      };
      const done = el[leaveCbKey].bind(null, false);
      leavingVNodesCache[key2] = vnode;
      if (onLeave) {
        callAsyncHook(onLeave, [el, done]);
      } else {
        done();
      }
    },
    clone(vnode2) {
      const cloned = resolveTransitionHooks(vnode2, props, state, instance);
      cloned.afterLeave = () => {
        if (hooks.afterLeave) hooks.afterLeave();
      };
      cloned.delayLeave = (el, earlyRemove, delayedLeave) => {
        if (hooks.delayLeave) {
          hooks.delayLeave(el, earlyRemove, delayedLeave);
        } else {
          delayedLeave();
        }
      };
      cloned.delayedLeave = () => {
        if (hooks.delayedLeave) hooks.delayedLeave();
      };
      return cloned;
    }
  };
  return hooks;
}
function emptyPlaceholder(vnode) {
  if (isKeepAlive(vnode)) {
    vnode = cloneVNode(vnode);
    vnode.children = null;
    return vnode;
  }
}
function getInnerChild$1(vnode) {
  if (!isKeepAlive(vnode)) {
    if (isTeleport(vnode.type) && vnode.children) {
      return findNonCommentChild(vnode.children);
    }
    return vnode;
  }
  if (vnode.component) {
    return vnode.component.subTree;
  }
  const { shapeFlag, children } = vnode;
  if (children) {
    if (shapeFlag & 16) {
      return children[0];
    }
    if (shapeFlag & 32 && isFunction(children.default)) {
      return children.default();
    }
  }
}
function setTransitionHooks(vnode, hooks) {
  if (vnode.shapeFlag & 6 && vnode.component) {
    vnode.transition = hooks;
    const subTree = vnode.component.subTree;
    setTransitionHooks(
      isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree,
      hooks
    );
  } else if (vnode.shapeFlag & 128) {
    const suspense = vnode.suspense;
    if (suspense) {
      const branch = suspense.isHydrating ? suspense.pendingBranch : suspense.activeBranch;
      if (branch) {
        setTransitionHooks(branch, hooks.clone(branch));
      }
    } else {
      vnode.ssContent.transition = hooks.clone(vnode.ssContent);
      vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
    }
  } else {
    vnode.transition = hooks;
    if (vnode.type === Fragment && isArray(vnode.children)) {
      const child = filterSingleRoot(vnode.children, false);
      if (child) {
        setTransitionHooks(child, hooks);
      }
    }
  }
}
function getTransitionRawChildren(children, keepComment = false, parentKey) {
  let ret = [];
  let keyedFragmentCount = 0;
  for (let i = 0; i < children.length; i++) {
    let child = children[i];
    const key = parentKey == null ? child.key : String(parentKey) + String(child.key != null ? child.key : i);
    if (child.type === Fragment) {
      if (child.patchFlag & 128) keyedFragmentCount++;
      ret = ret.concat(
        getTransitionRawChildren(child.children, keepComment, key)
      );
    } else if (keepComment || child.type !== Comment) {
      ret.push(key != null ? cloneVNode(child, { key }) : child);
    }
  }
  if (keyedFragmentCount > 1) {
    for (let i = 0; i < ret.length; i++) {
      ret[i].patchFlag = -2;
    }
  }
  return ret;
}
function getTransitionRoot(vnode) {
  if (vnode.component) {
    return getTransitionRoot(vnode.component.subTree);
  }
  if (vnode.type === Fragment) {
    const child = isArray(vnode.children) && filterSingleRoot(vnode.children, false);
    return child ? getTransitionRoot(child) : void 0;
  }
  if (vnode.type !== Comment) {
    return vnode;
  }
}
// @__NO_SIDE_EFFECTS__
function defineComponent(options, extraOptions) {
  return isFunction(options) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))()
  ) : options;
}
function useId() {
  const i = getCurrentInstance();
  if (i) {
    return (i.appContext.config.idPrefix || "v") + "-" + i.ids[0] + i.ids[1]++;
  }
  return "";
}
function markAsyncBoundary(instance) {
  instance.ids = [instance.ids[0] + instance.ids[2]++ + "-", 0, 0];
}
function isTemplateRefKey(refs, key) {
  let desc;
  return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
}
const pendingSetRefMap = /* @__PURE__ */ new WeakMap();
function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
  if (isArray(rawRef)) {
    rawRef.forEach(
      (r, i) => setRef(
        r,
        oldRawRef && (isArray(oldRawRef) ? oldRawRef[i] : oldRawRef),
        parentSuspense,
        vnode,
        isUnmount
      )
    );
    return;
  }
  if (isAsyncWrapper(vnode) && !isUnmount) {
    if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) {
      setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
    }
    return;
  }
  const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
  const value = isUnmount ? null : refValue;
  const { i: owner, r: ref3 } = rawRef;
  const oldRef = oldRawRef && oldRawRef.r;
  const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
  const setupState = owner.setupState;
  const rawSetupState = /* @__PURE__ */ toRaw(setupState);
  const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
    if (isTemplateRefKey(refs, key)) {
      return false;
    }
    return hasOwn(rawSetupState, key);
  };
  const canSetRef = (ref22, key) => {
    if (key && isTemplateRefKey(refs, key)) {
      return false;
    }
    return true;
  };
  if (oldRef != null && oldRef !== ref3) {
    invalidatePendingSetRef(oldRawRef);
    if (isString(oldRef)) {
      refs[oldRef] = null;
      if (canSetSetupRef(oldRef)) {
        setupState[oldRef] = null;
      }
    } else if (/* @__PURE__ */ isRef(oldRef)) {
      const oldRawRefAtom = oldRawRef;
      if (canSetRef(oldRef, oldRawRefAtom.k)) {
        oldRef.value = null;
      }
      if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
    }
  }
  if (isFunction(ref3)) {
    callWithErrorHandling(ref3, owner, 12, [value, refs]);
  } else {
    const _isString = isString(ref3);
    const _isRef = /* @__PURE__ */ isRef(ref3);
    if (_isString || _isRef) {
      const doSet = () => {
        if (rawRef.f) {
          const existing = _isString ? canSetSetupRef(ref3) ? setupState[ref3] : refs[ref3] : canSetRef() || !rawRef.k ? ref3.value : refs[rawRef.k];
          if (isUnmount) {
            isArray(existing) && remove(existing, refValue);
          } else {
            if (!isArray(existing)) {
              if (_isString) {
                refs[ref3] = [refValue];
                if (canSetSetupRef(ref3)) {
                  setupState[ref3] = refs[ref3];
                }
              } else {
                const newVal = [refValue];
                if (canSetRef(ref3, rawRef.k)) {
                  ref3.value = newVal;
                }
                if (rawRef.k) refs[rawRef.k] = newVal;
              }
            } else if (!existing.includes(refValue)) {
              existing.push(refValue);
            }
          }
        } else if (_isString) {
          refs[ref3] = value;
          if (canSetSetupRef(ref3)) {
            setupState[ref3] = value;
          }
        } else if (_isRef) {
          if (canSetRef(ref3, rawRef.k)) {
            ref3.value = value;
          }
          if (rawRef.k) refs[rawRef.k] = value;
        } else ;
      };
      if (value) {
        const job = () => {
          doSet();
          pendingSetRefMap.delete(rawRef);
        };
        job.id = -1;
        pendingSetRefMap.set(rawRef, job);
        queuePostRenderEffect(job, parentSuspense);
      } else {
        invalidatePendingSetRef(rawRef);
        doSet();
      }
    }
  }
}
function invalidatePendingSetRef(rawRef) {
  const pendingSetRef = pendingSetRefMap.get(rawRef);
  if (pendingSetRef) {
    pendingSetRef.flags |= 8;
    pendingSetRefMap.delete(rawRef);
  }
}
const isComment = (node) => node.nodeType === 8;
getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
function forEachElement(node, cb) {
  if (isComment(node) && node.data === "[") {
    let depth = 1;
    let next = node.nextSibling;
    while (next) {
      if (next.nodeType === 1) {
        const result = cb(next);
        if (result === false) {
          break;
        }
      } else if (isComment(next)) {
        if (next.data === "]") {
          if (--depth === 0) break;
        } else if (next.data === "[") {
          depth++;
        }
      }
      next = next.nextSibling;
    }
  } else {
    cb(node);
  }
}
const isAsyncWrapper = (i) => !!i.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function defineAsyncComponent(source) {
  if (isFunction(source)) {
    source = { loader: source };
  }
  const {
    loader,
    loadingComponent,
    errorComponent,
    delay = 200,
    hydrate: hydrateStrategy,
    timeout,
    // undefined = never times out
    suspensible = true,
    onError: userOnError
  } = source;
  let pendingRequest = null;
  let resolvedComp;
  let retries = 0;
  const retry = () => {
    retries++;
    pendingRequest = null;
    return load();
  };
  const load = () => {
    let thisRequest;
    return pendingRequest || (thisRequest = pendingRequest = loader().catch((err) => {
      err = err instanceof Error ? err : new Error(String(err));
      if (userOnError) {
        return new Promise((resolve2, reject) => {
          const userRetry = () => resolve2(retry());
          const userFail = () => reject(err);
          userOnError(err, userRetry, userFail, retries + 1);
        });
      } else {
        throw err;
      }
    }).then((comp) => {
      if (thisRequest !== pendingRequest && pendingRequest) {
        return pendingRequest;
      }
      if (comp && (comp.__esModule || comp[Symbol.toStringTag] === "Module")) {
        comp = comp.default;
      }
      resolvedComp = comp;
      return comp;
    }));
  };
  return /* @__PURE__ */ defineComponent({
    name: "AsyncComponentWrapper",
    __asyncLoader: load,
    __asyncHydrate(el, instance, hydrate) {
      const wasConnected = el.isConnected;
      let patched = false;
      (instance.bu || (instance.bu = [])).push(() => patched = true);
      const performHydrate = () => {
        if (patched) {
          return;
        }
        if (!el.parentNode || wasConnected && !el.isConnected) return;
        hydrate();
      };
      const doHydrate = hydrateStrategy ? () => {
        const teardown = hydrateStrategy(
          performHydrate,
          (cb) => forEachElement(el, cb)
        );
        if (teardown) {
          (instance.bum || (instance.bum = [])).push(teardown);
        }
      } : performHydrate;
      if (resolvedComp) {
        doHydrate();
      } else {
        load().then(() => !instance.isUnmounted && doHydrate());
      }
    },
    get __asyncResolved() {
      return resolvedComp;
    },
    setup() {
      const instance = currentInstance;
      markAsyncBoundary(instance);
      if (resolvedComp) {
        return () => createInnerComp(resolvedComp, instance);
      }
      const onError = (err) => {
        pendingRequest = null;
        handleError(
          err,
          instance,
          13,
          !errorComponent,
          true
        );
      };
      if (suspensible && instance.suspense || isInSSRComponentSetup) {
        return load().then((comp) => {
          return () => createInnerComp(comp, instance);
        }).catch((err) => {
          onError(err);
          return () => errorComponent ? createVNode(errorComponent, {
            error: err
          }) : null;
        });
      }
      const loaded = /* @__PURE__ */ ref(false);
      const error = /* @__PURE__ */ ref();
      const delayed = /* @__PURE__ */ ref(!!delay);
      let timeoutTimer;
      let delayTimer;
      onScopeDispose(() => {
        if (timeoutTimer != null) clearTimeout(timeoutTimer);
        if (delayTimer != null) clearTimeout(delayTimer);
      });
      if (delay) {
        delayTimer = setTimeout(() => {
          if (instance.isUnmounted) return;
          delayed.value = false;
        }, delay);
      }
      if (timeout != null) {
        timeoutTimer = setTimeout(() => {
          if (instance.isUnmounted) return;
          if (!loaded.value && !error.value) {
            const err = new Error(
              `Async component timed out after ${timeout}ms.`
            );
            onError(err);
            error.value = err;
          }
        }, timeout);
      }
      load().then(() => {
        if (instance.isUnmounted) return;
        loaded.value = true;
        if (instance.parent && isKeepAlive(instance.parent.vnode)) {
          instance.parent.update();
        }
      }).catch((err) => {
        if (instance.isUnmounted) {
          pendingRequest = null;
          return;
        }
        onError(err);
        error.value = err;
      });
      return () => {
        if (loaded.value && resolvedComp) {
          return createInnerComp(resolvedComp, instance);
        } else if (error.value && errorComponent) {
          return createVNode(errorComponent, {
            error: error.value
          });
        } else if (loadingComponent && !delayed.value) {
          return createInnerComp(
            loadingComponent,
            instance
          );
        }
      };
    }
  });
}
function createInnerComp(comp, parent) {
  const { ref: ref22, props, children, ce } = parent.vnode;
  const vnode = createVNode(comp, props, children);
  vnode.ref = ref22;
  vnode.ce = ce;
  delete parent.vnode.ce;
  return vnode;
}
const isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
const KeepAliveImpl = {
  name: `KeepAlive`,
  // Marker for special handling inside the renderer. We are not using a ===
  // check directly on KeepAlive in the renderer, because importing it directly
  // would prevent it from being tree-shaken.
  __isKeepAlive: true,
  props: {
    include: [String, RegExp, Array],
    exclude: [String, RegExp, Array],
    max: [String, Number]
  },
  setup(props, { slots }) {
    const instance = getCurrentInstance();
    const sharedContext = instance.ctx;
    if (!sharedContext.renderer) {
      return () => {
        const children = slots.default && slots.default();
        return children && children.length === 1 ? children[0] : children;
      };
    }
    const cache = /* @__PURE__ */ new Map();
    const keys = /* @__PURE__ */ new Set();
    let current = null;
    const parentSuspense = instance.suspense;
    const {
      renderer: {
        p: patch,
        m: move,
        um: _unmount,
        o: { createElement }
      }
    } = sharedContext;
    const storageContainer = createElement("div");
    sharedContext.activate = (vnode, container, anchor, namespace, optimized) => {
      const instance2 = vnode.component;
      move(vnode, container, anchor, 0, parentSuspense);
      patch(
        instance2.vnode,
        vnode,
        container,
        anchor,
        instance2,
        parentSuspense,
        namespace,
        vnode.slotScopeIds,
        optimized
      );
      queuePostRenderEffect(() => {
        instance2.isDeactivated = false;
        if (instance2.a) {
          invokeArrayFns(instance2.a);
        }
        const vnodeHook = vnode.props && vnode.props.onVnodeMounted;
        if (vnodeHook) {
          invokeVNodeHook(vnodeHook, instance2.parent, vnode);
        }
      }, parentSuspense);
    };
    sharedContext.deactivate = (vnode) => {
      const cached = cache.get(
        vnode.key == null ? vnode.type : vnode.key
      );
      if (!cached || cached.component !== vnode.component) {
        return false;
      }
      const instance2 = vnode.component;
      invalidateMount(instance2.m);
      invalidateMount(instance2.a);
      move(vnode, storageContainer, null, 1, parentSuspense);
      queuePostRenderEffect(() => {
        if (instance2.da) {
          invokeArrayFns(instance2.da);
        }
        const vnodeHook = vnode.props && vnode.props.onVnodeUnmounted;
        if (vnodeHook) {
          invokeVNodeHook(vnodeHook, instance2.parent, vnode);
        }
        instance2.isDeactivated = true;
      }, parentSuspense);
      return true;
    };
    function unmount(vnode) {
      resetShapeFlag(vnode);
      _unmount(vnode, instance, parentSuspense, true);
    }
    function pruneCache(filter) {
      cache.forEach((vnode, key) => {
        const name = getComponentName(
          isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : vnode.type
        );
        if (name && !filter(name)) {
          pruneCacheEntry(key);
        }
      });
    }
    function pruneCacheEntry(key) {
      const cached = cache.get(key);
      if (cached && (!current || !isSameVNodeType(cached, current))) {
        unmount(cached);
      } else if (current && (current.key == null ? current.type : current.key) === key) {
        resetShapeFlag(current);
        if (cached) resetShapeFlag(cached);
      }
      cache.delete(key);
      keys.delete(key);
    }
    watch(
      () => [props.include, props.exclude],
      ([include, exclude]) => {
        include && pruneCache((name) => matches(include, name));
        exclude && pruneCache((name) => !matches(exclude, name));
      },
      // prune post-render after `current` has been updated
      { flush: "post", deep: true }
    );
    let pendingCacheKey = null;
    const cacheSubtree = () => {
      if (pendingCacheKey != null) {
        if (isSuspense(instance.subTree.type)) {
          const cacheInnerChild = () => {
            const vnode = getInnerChild(instance.subTree);
            if (vnode.component) {
              cache.set(pendingCacheKey, vnode);
            }
          };
          if (instance.subTree.suspense.pendingBranch) {
            queuePostRenderEffect(cacheInnerChild, instance.subTree.suspense);
          } else {
            cacheInnerChild();
          }
        } else {
          cache.set(pendingCacheKey, getInnerChild(instance.subTree));
        }
      }
    };
    onMounted(cacheSubtree);
    onUpdated(cacheSubtree);
    onBeforeUnmount(() => {
      cache.forEach((cached) => {
        const { subTree, suspense } = instance;
        const vnode = getInnerChild(subTree);
        if (cached.type === vnode.type && cached.key === vnode.key) {
          resetShapeFlag(vnode);
          const da2 = vnode.component.da;
          da2 && queuePostRenderEffect(da2, suspense);
          return;
        }
        unmount(cached);
      });
    });
    return () => {
      pendingCacheKey = null;
      if (!slots.default) {
        return current = null;
      }
      const children = slots.default();
      const rawVNode = children[0];
      if (children.length > 1) {
        current = null;
        return children;
      } else if (!isVNode(rawVNode) || !(rawVNode.shapeFlag & 4) && !(rawVNode.shapeFlag & 128)) {
        current = null;
        return rawVNode;
      }
      let vnode = getInnerChild(rawVNode);
      if (vnode.type === Comment) {
        current = null;
        return vnode;
      }
      const comp = vnode.type;
      const name = getComponentName(
        isAsyncWrapper(vnode) ? vnode.type.__asyncResolved || {} : comp
      );
      const { include, exclude, max } = props;
      if (include && (!name || !matches(include, name)) || exclude && name && matches(exclude, name)) {
        vnode.shapeFlag &= -257;
        current = vnode;
        return rawVNode;
      }
      const key = vnode.key == null ? comp : vnode.key;
      const cachedVNode = cache.get(key);
      if (vnode.el) {
        vnode = cloneVNode(vnode);
        if (rawVNode.shapeFlag & 128) {
          rawVNode.ssContent = vnode;
        }
      }
      pendingCacheKey = key;
      if (cachedVNode) {
        vnode.el = cachedVNode.el;
        vnode.component = cachedVNode.component;
        if (vnode.transition) {
          setTransitionHooks(vnode, vnode.transition);
        }
        vnode.shapeFlag |= 512;
        keys.delete(key);
        keys.add(key);
      } else {
        keys.add(key);
        if (max && keys.size > parseInt(max, 10)) {
          pruneCacheEntry(keys.values().next().value);
        }
      }
      vnode.shapeFlag |= 256;
      current = vnode;
      return isSuspense(rawVNode.type) ? rawVNode : vnode;
    };
  }
};
const KeepAlive = KeepAliveImpl;
function matches(pattern, name) {
  if (isArray(pattern)) {
    return pattern.some((p2) => matches(p2, name));
  } else if (isString(pattern)) {
    return pattern.split(",").includes(name);
  } else if (isRegExp(pattern)) {
    pattern.lastIndex = 0;
    return pattern.test(name);
  }
  return false;
}
function onActivated(hook, target) {
  registerKeepAliveHook(hook, "a", target);
}
function onDeactivated(hook, target) {
  registerKeepAliveHook(hook, "da", target);
}
function registerKeepAliveHook(hook, type, target = currentInstance) {
  const wrappedHook = hook.__wdc || (hook.__wdc = () => {
    let current = target;
    while (current) {
      if (current.isDeactivated) {
        return;
      }
      current = current.parent;
    }
    return hook();
  });
  injectHook(type, wrappedHook, target);
  if (target) {
    let current = target.parent;
    while (current && current.parent) {
      if (isKeepAlive(current.parent.vnode)) {
        injectToKeepAliveRoot(wrappedHook, type, target, current);
      }
      current = current.parent;
    }
  }
}
function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
  const injected = injectHook(
    type,
    hook,
    keepAliveRoot,
    true
    /* prepend */
  );
  const removal = injectHook(
    "um",
    () => remove(keepAliveRoot[type], injected),
    target
  );
  removal.flags = 16;
}
function resetShapeFlag(vnode) {
  vnode.shapeFlag &= -257;
  vnode.shapeFlag &= -513;
}
function getInnerChild(vnode) {
  return vnode.shapeFlag & 128 ? vnode.ssContent : vnode;
}
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    const hooks = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      pauseTracking();
      const reset = setCurrentInstance(target);
      const res = callWithAsyncErrorHandling(hook, target, type, args);
      reset();
      resetTracking();
      return res;
    });
    if (prepend) {
      hooks.unshift(wrappedHook);
    } else {
      hooks.push(wrappedHook);
    }
    return wrappedHook;
  }
}
const createHook = (lifecycle) => (hook, target = currentInstance) => {
  if (!isInSSRComponentSetup || lifecycle === "sp") {
    injectHook(lifecycle, (...args) => hook(...args), target);
  }
};
const onBeforeMount = createHook("bm");
const onMounted = createHook("m");
const onBeforeUpdate = createHook(
  "bu"
);
const onUpdated = createHook("u");
const onBeforeUnmount = createHook(
  "bum"
);
const onUnmounted = createHook("um");
const onServerPrefetch = createHook(
  "sp"
);
const onRenderTriggered = createHook("rtg");
const onRenderTracked = createHook("rtc");
function onErrorCaptured(hook, target = currentInstance) {
  injectHook("ec", hook, target);
}
const COMPONENTS = "components";
const DIRECTIVES = "directives";
function resolveComponent(name, maybeSelfReference) {
  return resolveAsset(COMPONENTS, name, true, maybeSelfReference) || name;
}
const NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
function resolveDynamicComponent(component) {
  if (isString(component)) {
    return resolveAsset(COMPONENTS, component, false) || component;
  } else {
    return component || NULL_DYNAMIC_COMPONENT;
  }
}
function resolveDirective(name) {
  return resolveAsset(DIRECTIVES, name);
}
function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
  const instance = currentRenderingInstance || currentInstance;
  if (instance) {
    const Component = instance.type;
    if (type === COMPONENTS) {
      const selfName = getComponentName(
        Component,
        false
      );
      if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) {
        return Component;
      }
    }
    const res = (
      // local registration
      // check instance[type] first which is resolved for options API
      resolve(instance[type] || Component[type], name) || // global registration
      resolve(instance.appContext[type], name)
    );
    if (!res && maybeSelfReference) {
      return Component;
    }
    return res;
  }
}
function resolve(registry, name) {
  return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
}
function renderList(source, renderItem, cache, index) {
  let ret;
  const cached = cache;
  const sourceIsArray = isArray(source);
  if (sourceIsArray || isString(source)) {
    const sourceIsReactiveArray = sourceIsArray && /* @__PURE__ */ isReactive(source);
    let needsWrap = false;
    let isReadonlySource = false;
    if (sourceIsReactiveArray) {
      needsWrap = !/* @__PURE__ */ isShallow(source);
      isReadonlySource = /* @__PURE__ */ isReadonly(source);
      source = shallowReadArray(source);
    }
    ret = new Array(source.length);
    for (let i = 0, l = source.length; i < l; i++) {
      ret[i] = renderItem(
        needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i])) : toReactive(source[i]) : source[i],
        i,
        void 0,
        cached
      );
    }
  } else if (typeof source === "number") {
    if (!Number.isInteger(source) || source < 0) {
      ret = [];
    } else {
      ret = new Array(source);
      for (let i = 0; i < source; i++) {
        ret[i] = renderItem(i + 1, i, void 0, cached);
      }
    }
  } else if (isObject(source)) {
    if (source[Symbol.iterator]) {
      ret = Array.from(
        source,
        (item, i) => renderItem(item, i, void 0, cached)
      );
    } else {
      const keys = Object.keys(source);
      ret = new Array(keys.length);
      for (let i = 0, l = keys.length; i < l; i++) {
        const key = keys[i];
        ret[i] = renderItem(source[key], key, i, cached);
      }
    }
  } else {
    ret = [];
  }
  return ret;
}
function createSlots(slots, dynamicSlots) {
  for (let i = 0; i < dynamicSlots.length; i++) {
    const slot = dynamicSlots[i];
    if (isArray(slot)) {
      for (let j = 0; j < slot.length; j++) {
        slots[slot[j].name] = slot[j].fn;
      }
    } else if (slot) {
      slots[slot.name] = slot.key ? (...args) => {
        const res = slot.fn(...args);
        if (res) res.key = slot.key;
        return res;
      } : slot.fn;
    }
  }
  return slots;
}
function renderSlot(slots, name, props, fallback, noSlotted, branchKey) {
  if (props == null) props = {};
  if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
    const slotProps = branchKey != null && props.key == null ? extend({}, props, { key: branchKey }) : props;
    const hasProps = Object.keys(slotProps).length > 0;
    if (name !== "default") slotProps.name = name;
    return openBlock(), createBlock(
      Fragment,
      null,
      [createVNode("slot", slotProps, fallback && fallback())],
      hasProps ? -2 : 64
    );
  }
  let slot = slots[name];
  if (slot && slot._c) {
    slot._d = false;
  }
  const prevStackSize = blockStack.length;
  openBlock();
  let rendered;
  try {
    const validSlotContent = slot && ensureValidVNode(slot(props));
    const slotKey = props.key || branchKey || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    validSlotContent && validSlotContent.key;
    rendered = createBlock(
      Fragment,
      {
        key: (slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + // #7256 force differentiate fallback content from actual content
        (!validSlotContent && fallback ? "_fb" : "")
      },
      validSlotContent || (fallback ? fallback() : []),
      validSlotContent && slots._ === 1 ? 64 : -2
    );
  } catch (err) {
    for (let i = blockStack.length; i > prevStackSize; i--) closeBlock();
    throw err;
  } finally {
    if (slot && slot._c) {
      slot._d = true;
    }
  }
  if (rendered.scopeId) {
    rendered.slotScopeIds = [rendered.scopeId + "-s"];
  }
  return rendered;
}
function ensureValidVNode(vnodes) {
  return vnodes.some((child) => {
    if (!isVNode(child)) return true;
    if (child.type === Comment) return false;
    if (child.type === Fragment && !ensureValidVNode(child.children))
      return false;
    return true;
  }) ? vnodes : null;
}
function toHandlers(obj, preserveCaseIfNecessary) {
  const ret = {};
  for (const key in obj) {
    ret[/[A-Z]/.test(key) ? `on:${key}` : toHandlerKey(key)] = obj[key];
  }
  return ret;
}
const getPublicInstance = (i) => {
  if (!i) return null;
  if (isStatefulComponent(i)) return getComponentPublicInstance(i);
  return getPublicInstance(i.parent);
};
const publicPropertiesMap = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
    $: (i) => i,
    $el: (i) => i.vnode.el,
    $data: (i) => i.data,
    $props: (i) => i.props,
    $attrs: (i) => i.attrs,
    $slots: (i) => i.slots,
    $refs: (i) => i.refs,
    $parent: (i) => getPublicInstance(i.parent),
    $root: (i) => getPublicInstance(i.root),
    $host: (i) => i.ce,
    $emit: (i) => i.emit,
    $options: (i) => resolveMergedOptions(i),
    $forceUpdate: (i) => i.f || (i.f = () => {
      queueJob(i.update);
    }),
    $nextTick: (i) => i.n || (i.n = nextTick.bind(i.proxy)),
    $watch: (i) => instanceWatch.bind(i)
  })
);
const hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
const PublicInstanceProxyHandlers = {
  get({ _: instance }, key) {
    if (key === "__v_skip") {
      return true;
    }
    const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
    if (key[0] !== "$") {
      const n = accessCache[key];
      if (n !== void 0) {
        switch (n) {
          case 1:
            return setupState[key];
          case 2:
            return data[key];
          case 4:
            return ctx[key];
          case 3:
            return props[key];
        }
      } else if (hasSetupBinding(setupState, key)) {
        accessCache[key] = 1;
        return setupState[key];
      } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
        accessCache[key] = 2;
        return data[key];
      } else if (hasOwn(props, key)) {
        accessCache[key] = 3;
        return props[key];
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (shouldCacheAccess) {
        accessCache[key] = 0;
      }
    }
    const publicGetter = publicPropertiesMap[key];
    let cssModule, globalProperties;
    if (publicGetter) {
      if (key === "$attrs") {
        track(instance.attrs, "get", "");
      }
      return publicGetter(instance);
    } else if (
      // css module (injected by vue-loader)
      (cssModule = type.__cssModules) && (cssModule = cssModule[key])
    ) {
      return cssModule;
    } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
      accessCache[key] = 4;
      return ctx[key];
    } else if (
      // global properties
      globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
    ) {
      {
        return globalProperties[key];
      }
    } else ;
  },
  set({ _: instance }, key, value) {
    const { data, setupState, ctx } = instance;
    if (hasSetupBinding(setupState, key)) {
      setupState[key] = value;
      return true;
    } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
      data[key] = value;
      return true;
    } else if (hasOwn(instance.props, key)) {
      return false;
    }
    if (key[0] === "$" && key.slice(1) in instance) {
      return false;
    } else {
      {
        ctx[key] = value;
      }
    }
    return true;
  },
  has({
    _: { data, setupState, accessCache, ctx, appContext, props, type }
  }, key) {
    let cssModules;
    return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
  },
  defineProperty(target, key, descriptor) {
    if (descriptor.get != null) {
      target._.accessCache[key] = 0;
    } else if (hasOwn(descriptor, "value")) {
      this.set(target, key, descriptor.value, null);
    }
    return Reflect.defineProperty(target, key, descriptor);
  }
};
function useAttrs() {
  return getContext().attrs;
}
function getContext(calledFunctionName) {
  const i = getCurrentInstance();
  return i.setupContext || (i.setupContext = createSetupContext(i));
}
function normalizePropsOrEmits(props) {
  return isArray(props) ? props.reduce(
    (normalized, p2) => (normalized[p2] = null, normalized),
    {}
  ) : props;
}
let shouldCacheAccess = true;
function applyOptions(instance) {
  const options = resolveMergedOptions(instance);
  const publicThis = instance.proxy;
  const ctx = instance.ctx;
  shouldCacheAccess = false;
  if (options.beforeCreate) {
    callHook$1(options.beforeCreate, instance, "bc");
  }
  const {
    // state
    data: dataOptions,
    computed: computedOptions,
    methods,
    watch: watchOptions,
    provide: provideOptions,
    inject: injectOptions,
    // lifecycle
    created,
    beforeMount,
    mounted,
    beforeUpdate,
    updated,
    activated,
    deactivated,
    beforeDestroy,
    beforeUnmount,
    destroyed,
    unmounted,
    render: render2,
    renderTracked,
    renderTriggered,
    errorCaptured,
    serverPrefetch,
    // public API
    expose,
    inheritAttrs,
    // assets
    components,
    directives,
    filters
  } = options;
  const checkDuplicateProperties = null;
  if (injectOptions) {
    resolveInjections(injectOptions, ctx, checkDuplicateProperties);
  }
  if (methods) {
    for (const key in methods) {
      const methodHandler = methods[key];
      if (isFunction(methodHandler)) {
        {
          ctx[key] = methodHandler.bind(publicThis);
        }
      }
    }
  }
  if (dataOptions) {
    const data = dataOptions.call(publicThis, publicThis);
    if (!isObject(data)) ;
    else {
      instance.data = /* @__PURE__ */ reactive(data);
    }
  }
  shouldCacheAccess = true;
  if (computedOptions) {
    for (const key in computedOptions) {
      const opt = computedOptions[key];
      const get = isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP;
      const set = !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP;
      const c = computed({
        get,
        set
      });
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => c.value,
        set: (v) => c.value = v
      });
    }
  }
  if (watchOptions) {
    for (const key in watchOptions) {
      createWatcher(watchOptions[key], ctx, publicThis, key);
    }
  }
  if (provideOptions) {
    const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
    Reflect.ownKeys(provides).forEach((key) => {
      provide(key, provides[key]);
    });
  }
  if (created) {
    callHook$1(created, instance, "c");
  }
  function registerLifecycleHook(register, hook) {
    if (isArray(hook)) {
      hook.forEach((_hook) => register(_hook.bind(publicThis)));
    } else if (hook) {
      register(hook.bind(publicThis));
    }
  }
  registerLifecycleHook(onBeforeMount, beforeMount);
  registerLifecycleHook(onMounted, mounted);
  registerLifecycleHook(onBeforeUpdate, beforeUpdate);
  registerLifecycleHook(onUpdated, updated);
  registerLifecycleHook(onActivated, activated);
  registerLifecycleHook(onDeactivated, deactivated);
  registerLifecycleHook(onErrorCaptured, errorCaptured);
  registerLifecycleHook(onRenderTracked, renderTracked);
  registerLifecycleHook(onRenderTriggered, renderTriggered);
  registerLifecycleHook(onBeforeUnmount, beforeUnmount);
  registerLifecycleHook(onUnmounted, unmounted);
  registerLifecycleHook(onServerPrefetch, serverPrefetch);
  if (isArray(expose)) {
    if (expose.length) {
      const exposed = instance.exposed || (instance.exposed = {});
      expose.forEach((key) => {
        Object.defineProperty(exposed, key, {
          get: () => publicThis[key],
          set: (val) => publicThis[key] = val,
          enumerable: true
        });
      });
    } else if (!instance.exposed) {
      instance.exposed = {};
    }
  }
  if (render2 && instance.render === NOOP) {
    instance.render = render2;
  }
  if (inheritAttrs != null) {
    instance.inheritAttrs = inheritAttrs;
  }
  if (components) instance.components = components;
  if (directives) instance.directives = directives;
  if (serverPrefetch) {
    markAsyncBoundary(instance);
  }
}
function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
  if (isArray(injectOptions)) {
    injectOptions = normalizeInject(injectOptions);
  }
  for (const key in injectOptions) {
    const opt = injectOptions[key];
    let injected;
    if (isObject(opt)) {
      if ("default" in opt) {
        injected = inject(
          opt.from || key,
          opt.default,
          true
        );
      } else {
        injected = inject(opt.from || key);
      }
    } else {
      injected = inject(opt);
    }
    if (/* @__PURE__ */ isRef(injected)) {
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => injected.value,
        set: (v) => injected.value = v
      });
    } else {
      ctx[key] = injected;
    }
  }
}
function callHook$1(hook, instance, type) {
  callWithAsyncErrorHandling(
    isArray(hook) ? hook.map((h2) => h2.bind(instance.proxy)) : hook.bind(instance.proxy),
    instance,
    type
  );
}
function createWatcher(raw, ctx, publicThis, key) {
  let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
  if (isString(raw)) {
    const handler = ctx[raw];
    if (isFunction(handler)) {
      {
        watch(getter, handler);
      }
    }
  } else if (isFunction(raw)) {
    {
      watch(getter, raw.bind(publicThis));
    }
  } else if (isObject(raw)) {
    if (isArray(raw)) {
      raw.forEach((r) => createWatcher(r, ctx, publicThis, key));
    } else {
      const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
      if (isFunction(handler)) {
        watch(getter, handler, raw);
      }
    }
  } else ;
}
function resolveMergedOptions(instance) {
  const base = instance.type;
  const { mixins, extends: extendsOptions } = base;
  const {
    mixins: globalMixins,
    optionsCache: cache,
    config: { optionMergeStrategies }
  } = instance.appContext;
  const cached = cache.get(base);
  let resolved;
  if (cached) {
    resolved = cached;
  } else if (!globalMixins.length && !mixins && !extendsOptions) {
    resolved = base;
  } else {
    resolved = {};
    if (globalMixins.length) {
      globalMixins.forEach(
        (m) => mergeOptions(resolved, m, optionMergeStrategies, true)
      );
    }
    mergeOptions(resolved, base, optionMergeStrategies);
  }
  if (isObject(base)) {
    cache.set(base, resolved);
  }
  return resolved;
}
function mergeOptions(to, from, strats, asMixin = false) {
  const { mixins, extends: extendsOptions } = from;
  if (extendsOptions) {
    mergeOptions(to, extendsOptions, strats, true);
  }
  if (mixins) {
    mixins.forEach(
      (m) => mergeOptions(to, m, strats, true)
    );
  }
  for (const key in from) {
    if (asMixin && key === "expose") ;
    else {
      const strat = internalOptionMergeStrats[key] || strats && strats[key];
      to[key] = strat ? strat(to[key], from[key]) : from[key];
    }
  }
  return to;
}
const internalOptionMergeStrats = {
  data: mergeDataFn,
  props: mergeEmitsOrPropsOptions,
  emits: mergeEmitsOrPropsOptions,
  // objects
  methods: mergeObjectOptions,
  computed: mergeObjectOptions,
  // lifecycle
  beforeCreate: mergeAsArray,
  created: mergeAsArray,
  beforeMount: mergeAsArray,
  mounted: mergeAsArray,
  beforeUpdate: mergeAsArray,
  updated: mergeAsArray,
  beforeDestroy: mergeAsArray,
  beforeUnmount: mergeAsArray,
  destroyed: mergeAsArray,
  unmounted: mergeAsArray,
  activated: mergeAsArray,
  deactivated: mergeAsArray,
  errorCaptured: mergeAsArray,
  serverPrefetch: mergeAsArray,
  // assets
  components: mergeObjectOptions,
  directives: mergeObjectOptions,
  // watch
  watch: mergeWatchOptions,
  // provide / inject
  provide: mergeDataFn,
  inject: mergeInject
};
function mergeDataFn(to, from) {
  if (!from) {
    return to;
  }
  if (!to) {
    return from;
  }
  return function mergedDataFn() {
    return extend(
      isFunction(to) ? to.call(this, this) : to,
      isFunction(from) ? from.call(this, this) : from
    );
  };
}
function mergeInject(to, from) {
  return mergeObjectOptions(normalizeInject(to), normalizeInject(from));
}
function normalizeInject(raw) {
  if (isArray(raw)) {
    const res = {};
    for (let i = 0; i < raw.length; i++) {
      res[raw[i]] = raw[i];
    }
    return res;
  }
  return raw;
}
function mergeAsArray(to, from) {
  return to ? [...new Set([].concat(to, from))] : from;
}
function mergeObjectOptions(to, from) {
  return to ? extend(/* @__PURE__ */ Object.create(null), to, from) : from;
}
function mergeEmitsOrPropsOptions(to, from) {
  if (to) {
    if (isArray(to) && isArray(from)) {
      return [.../* @__PURE__ */ new Set([...to, ...from])];
    }
    return extend(
      /* @__PURE__ */ Object.create(null),
      normalizePropsOrEmits(to),
      normalizePropsOrEmits(from != null ? from : {})
    );
  } else {
    return from;
  }
}
function mergeWatchOptions(to, from) {
  if (!to) return from;
  if (!from) return to;
  const merged = extend(/* @__PURE__ */ Object.create(null), to);
  for (const key in from) {
    merged[key] = mergeAsArray(to[key], from[key]);
  }
  return merged;
}
function createAppContext() {
  return {
    app: null,
    config: {
      isNativeTag: NO,
      performance: false,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let uid$1 = 0;
function createAppAPI(render2, hydrate) {
  return function createApp2(rootComponent, rootProps = null) {
    if (!isFunction(rootComponent)) {
      rootComponent = extend({}, rootComponent);
    }
    if (rootProps != null && !isObject(rootProps)) {
      rootProps = null;
    }
    const context = createAppContext();
    const installedPlugins = /* @__PURE__ */ new WeakSet();
    const pluginCleanupFns = [];
    let isMounted = false;
    const app2 = context.app = {
      _uid: uid$1++,
      _component: rootComponent,
      _props: rootProps,
      _container: null,
      _context: context,
      _instance: null,
      version,
      get config() {
        return context.config;
      },
      set config(v) {
      },
      use(plugin, ...options) {
        if (installedPlugins.has(plugin)) ;
        else if (plugin && isFunction(plugin.install)) {
          installedPlugins.add(plugin);
          plugin.install(app2, ...options);
        } else if (isFunction(plugin)) {
          installedPlugins.add(plugin);
          plugin(app2, ...options);
        } else ;
        return app2;
      },
      mixin(mixin) {
        {
          if (!context.mixins.includes(mixin)) {
            context.mixins.push(mixin);
          }
        }
        return app2;
      },
      component(name, component) {
        if (!component) {
          return context.components[name];
        }
        context.components[name] = component;
        return app2;
      },
      directive(name, directive) {
        if (!directive) {
          return context.directives[name];
        }
        context.directives[name] = directive;
        return app2;
      },
      mount(rootContainer, isHydrate, namespace) {
        if (!isMounted) {
          const vnode = app2._ceVNode || createVNode(rootComponent, rootProps);
          vnode.appContext = context;
          if (namespace === true) {
            namespace = "svg";
          } else if (namespace === false) {
            namespace = void 0;
          }
          {
            render2(vnode, rootContainer, namespace);
          }
          isMounted = true;
          app2._container = rootContainer;
          rootContainer.__vue_app__ = app2;
          return getComponentPublicInstance(vnode.component);
        }
      },
      onUnmount(cleanupFn) {
        pluginCleanupFns.push(cleanupFn);
      },
      unmount() {
        if (isMounted) {
          callWithAsyncErrorHandling(
            pluginCleanupFns,
            app2._instance,
            16
          );
          render2(null, app2._container);
          delete app2._container.__vue_app__;
        }
      },
      provide(key, value) {
        context.provides[key] = value;
        return app2;
      },
      runWithContext(fn2) {
        const lastApp = currentApp;
        currentApp = app2;
        try {
          return fn2();
        } finally {
          currentApp = lastApp;
        }
      }
    };
    return app2;
  };
}
let currentApp = null;
const getModelModifiers = (props, modelName) => {
  return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
};
function emit(instance, event, ...rawArgs) {
  if (instance.isUnmounted) return;
  const props = instance.vnode.props || EMPTY_OBJ;
  let args = rawArgs;
  const isModelListener2 = event.startsWith("update:");
  const modifiers = isModelListener2 && getModelModifiers(props, event.slice(7));
  if (modifiers) {
    if (modifiers.trim) {
      args = rawArgs.map((a) => isString(a) ? a.trim() : a);
    }
    if (modifiers.number) {
      args = args.map(looseToNumber);
    }
  }
  let handlerName;
  let handler = props[handlerName = toHandlerKey(event)] || // also try camelCase event handler (#2249)
  props[handlerName = toHandlerKey(camelize(event))];
  if (!handler && isModelListener2) {
    handler = props[handlerName = toHandlerKey(hyphenate(event))];
  }
  if (handler) {
    callWithAsyncErrorHandling(
      handler,
      instance,
      6,
      args
    );
  }
  const onceHandler = props[handlerName + `Once`];
  if (onceHandler) {
    if (!instance.emitted) {
      instance.emitted = {};
    } else if (instance.emitted[handlerName]) {
      return;
    }
    instance.emitted[handlerName] = true;
    callWithAsyncErrorHandling(
      onceHandler,
      instance,
      6,
      args
    );
  }
}
const mixinEmitsCache = /* @__PURE__ */ new WeakMap();
function normalizeEmitsOptions(comp, appContext, asMixin = false) {
  const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
  const cached = cache.get(comp);
  if (cached !== void 0) {
    return cached;
  }
  const raw = comp.emits;
  let normalized = {};
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendEmits = (raw2) => {
      const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
      if (normalizedFromExtend) {
        hasExtends = true;
        extend(normalized, normalizedFromExtend);
      }
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendEmits);
    }
    if (comp.extends) {
      extendEmits(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendEmits);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, null);
    }
    return null;
  }
  if (isArray(raw)) {
    raw.forEach((key) => normalized[key] = null);
  } else {
    extend(normalized, raw);
  }
  if (isObject(comp)) {
    cache.set(comp, normalized);
  }
  return normalized;
}
function isEmitListener(options, key) {
  if (!options || !isOn(key)) {
    return false;
  }
  key = key.slice(2);
  key = key === "Once" ? key : key.replace(/Once$/, "");
  return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
}
function markAttrsAccessed() {
}
function renderComponentRoot(instance) {
  const {
    type: Component,
    vnode,
    proxy,
    withProxy,
    propsOptions: [propsOptions],
    slots,
    attrs,
    emit: emit2,
    render: render2,
    renderCache,
    props,
    data,
    setupState,
    ctx,
    inheritAttrs
  } = instance;
  const prev = setCurrentRenderingInstance(instance);
  let result;
  let fallthroughAttrs;
  try {
    if (vnode.shapeFlag & 4) {
      const proxyToUse = withProxy || proxy;
      const thisProxy = false ? new Proxy(proxyToUse, {
        get(target, key, receiver) {
          warn$1(
            `Property '${String(
              key
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          );
          return Reflect.get(target, key, receiver);
        }
      }) : proxyToUse;
      result = normalizeVNode(
        render2.call(
          thisProxy,
          proxyToUse,
          renderCache,
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          setupState,
          data,
          ctx
        )
      );
      fallthroughAttrs = attrs;
    } else {
      const render22 = Component;
      if (false) ;
      result = normalizeVNode(
        render22.length > 1 ? render22(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          false ? {
            get attrs() {
              markAttrsAccessed();
              return /* @__PURE__ */ shallowReadonly(attrs);
            },
            slots,
            emit: emit2
          } : { attrs, slots, emit: emit2 }
        ) : render22(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          null
        )
      );
      fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
    }
  } catch (err) {
    blockStack.length = 0;
    handleError(err, instance, 1);
    result = createVNode(Comment);
  }
  let root = result;
  if (fallthroughAttrs && inheritAttrs !== false) {
    const keys = Object.keys(fallthroughAttrs);
    const { shapeFlag } = root;
    if (keys.length) {
      if (shapeFlag & (1 | 6)) {
        if (propsOptions && keys.some(isModelListener)) {
          fallthroughAttrs = filterModelListeners(
            fallthroughAttrs,
            propsOptions
          );
        }
        root = cloneVNode(root, fallthroughAttrs, false, true);
      }
    }
  }
  if (vnode.dirs) {
    root = cloneVNode(root, null, false, true);
    root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
  }
  if (vnode.transition) {
    const child = isTeleport(root.type) ? getInnerChild$1(root) || root : root;
    setTransitionHooks(child, vnode.transition);
  }
  {
    result = root;
  }
  setCurrentRenderingInstance(prev);
  return result;
}
function filterSingleRoot(children, recurse = true) {
  let singleRoot;
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    if (isVNode(child)) {
      if (child.type !== Comment || child.children === "v-if") {
        if (singleRoot) {
          return;
        } else {
          singleRoot = child;
        }
      }
    } else {
      return;
    }
  }
  return singleRoot;
}
const getFunctionalFallthrough = (attrs) => {
  let res;
  for (const key in attrs) {
    if (key === "class" || key === "style" || isOn(key)) {
      (res || (res = {}))[key] = attrs[key];
    }
  }
  return res;
};
const filterModelListeners = (attrs, props) => {
  const res = {};
  for (const key in attrs) {
    if (!isModelListener(key) || !(key.slice(9) in props)) {
      res[key] = attrs[key];
    }
  }
  return res;
};
function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
  const { props: prevProps, children: prevChildren, component } = prevVNode;
  const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
  const emits = component.emitsOptions;
  if (nextVNode.dirs || nextVNode.transition) {
    return true;
  }
  if (optimized && patchFlag >= 0) {
    if (patchFlag & 1024) {
      return true;
    }
    if (patchFlag & 16) {
      if (!prevProps) {
        return !!nextProps;
      }
      return hasPropsChanged(prevProps, nextProps, emits);
    } else if (patchFlag & 8) {
      const dynamicProps = nextVNode.dynamicProps;
      for (let i = 0; i < dynamicProps.length; i++) {
        const key = dynamicProps[i];
        if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) {
          return true;
        }
      }
    }
  } else {
    if (prevChildren || nextChildren) {
      if (!nextChildren || !nextChildren.$stable) {
        return true;
      }
    }
    if (prevProps === nextProps) {
      return false;
    }
    if (!prevProps) {
      return !!nextProps;
    }
    if (!nextProps) {
      return true;
    }
    return hasPropsChanged(prevProps, nextProps, emits);
  }
  return false;
}
function hasPropsChanged(prevProps, nextProps, emitsOptions) {
  const nextKeys = Object.keys(nextProps);
  if (nextKeys.length !== Object.keys(prevProps).length) {
    return true;
  }
  for (let i = 0; i < nextKeys.length; i++) {
    const key = nextKeys[i];
    if (!hasOwn(prevProps, key) || hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) {
      return true;
    }
  }
  return false;
}
function hasPropValueChanged(nextProps, prevProps, key) {
  const nextProp = nextProps[key];
  const prevProp = prevProps[key];
  if (key === "style" && isObject(nextProp) && isObject(prevProp)) {
    return !looseEqual(nextProp, prevProp);
  }
  return nextProp !== prevProp;
}
function updateHOCHostEl({ vnode, parent, suspense }, el) {
  while (parent) {
    const root = parent.subTree;
    if (root.suspense && root.suspense.activeBranch === vnode) {
      root.suspense.vnode.el = root.el = el;
      vnode = root;
    }
    if (root === vnode) {
      (vnode = parent.vnode).el = el;
      parent = parent.parent;
    } else {
      break;
    }
  }
  if (suspense && suspense.activeBranch === vnode) {
    suspense.vnode.el = el;
  }
}
const internalObjectProto = {};
const createInternalObject = () => Object.create(internalObjectProto);
const isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
function initProps(instance, rawProps, isStateful, isSSR = false) {
  const props = {};
  const attrs = createInternalObject();
  instance.propsDefaults = /* @__PURE__ */ Object.create(null);
  setFullProps(instance, rawProps, props, attrs);
  for (const key in instance.propsOptions[0]) {
    if (!(key in props)) {
      props[key] = void 0;
    }
  }
  if (isStateful) {
    instance.props = isSSR ? props : /* @__PURE__ */ shallowReactive(props);
  } else {
    if (!instance.type.props) {
      instance.props = attrs;
    } else {
      instance.props = props;
    }
  }
  instance.attrs = attrs;
}
function updateProps(instance, rawProps, rawPrevProps, optimized) {
  const {
    props,
    attrs,
    vnode: { patchFlag }
  } = instance;
  const rawCurrentProps = /* @__PURE__ */ toRaw(props);
  const [options] = instance.propsOptions;
  let hasAttrsChanged = false;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (optimized || patchFlag > 0) && !(patchFlag & 16) && // In compat mode, native and ordinary listeners can share an attr key.
    // Use raw prop order when either listener is dynamic.
    true
  ) {
    if (patchFlag & 8) {
      const propsToUpdate = instance.vnode.dynamicProps;
      for (let i = 0; i < propsToUpdate.length; i++) {
        let key = propsToUpdate[i];
        if (isEmitListener(instance.emitsOptions, key)) {
          continue;
        }
        const value = rawProps[key];
        if (options) {
          if (hasOwn(attrs, key)) {
            if (value !== attrs[key]) {
              attrs[key] = value;
              hasAttrsChanged = true;
            }
          } else {
            const camelizedKey = camelize(key);
            props[camelizedKey] = resolvePropValue(
              options,
              rawCurrentProps,
              camelizedKey,
              value,
              instance,
              false
            );
          }
        } else {
          if (value !== attrs[key]) {
            attrs[key] = value;
            hasAttrsChanged = true;
          }
        }
      }
    }
  } else {
    if (setFullProps(instance, rawProps, props, attrs)) {
      hasAttrsChanged = true;
    }
    let kebabKey;
    for (const key in rawCurrentProps) {
      if (!rawProps || // for camelCase
      !hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
        if (options) {
          if (rawPrevProps && // for camelCase
          (rawPrevProps[key] !== void 0 || // for kebab-case
          rawPrevProps[kebabKey] !== void 0)) {
            props[key] = resolvePropValue(
              options,
              rawCurrentProps,
              key,
              void 0,
              instance,
              true
            );
          }
        } else {
          delete props[key];
        }
      }
    }
    if (attrs !== rawCurrentProps) {
      for (const key in attrs) {
        if (!rawProps || !hasOwn(rawProps, key) && true) {
          delete attrs[key];
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (hasAttrsChanged) {
    trigger(instance.attrs, "set", "");
  }
}
function setFullProps(instance, rawProps, props, attrs) {
  const [options, needCastKeys] = instance.propsOptions;
  let hasAttrsChanged = false;
  let rawCastValues;
  if (rawProps) {
    for (let key in rawProps) {
      if (isReservedProp(key)) {
        continue;
      }
      const value = rawProps[key];
      let camelKey;
      if (options && hasOwn(options, camelKey = camelize(key))) {
        if (!needCastKeys || !needCastKeys.includes(camelKey)) {
          props[camelKey] = value;
        } else {
          (rawCastValues || (rawCastValues = {}))[camelKey] = value;
        }
      } else if (!isEmitListener(instance.emitsOptions, key)) {
        if (!(key in attrs) || value !== attrs[key]) {
          attrs[key] = value;
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (needCastKeys) {
    const rawCurrentProps = /* @__PURE__ */ toRaw(props);
    const castValues = rawCastValues || EMPTY_OBJ;
    for (let i = 0; i < needCastKeys.length; i++) {
      const key = needCastKeys[i];
      props[key] = resolvePropValue(
        options,
        rawCurrentProps,
        key,
        castValues[key],
        instance,
        !hasOwn(castValues, key)
      );
    }
  }
  return hasAttrsChanged;
}
function resolvePropValue(options, props, key, value, instance, isAbsent) {
  const opt = options[key];
  if (opt != null) {
    const hasDefault = hasOwn(opt, "default");
    if (hasDefault && value === void 0) {
      const defaultValue = opt.default;
      if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
        const { propsDefaults } = instance;
        if (key in propsDefaults) {
          value = propsDefaults[key];
        } else {
          const reset = setCurrentInstance(instance);
          value = propsDefaults[key] = defaultValue.call(
            null,
            props
          );
          reset();
        }
      } else {
        value = defaultValue;
      }
      if (instance.ce) {
        instance.ce._setProp(key, value);
      }
    }
    if (opt[
      0
      /* shouldCast */
    ]) {
      if (isAbsent && !hasDefault) {
        value = false;
      } else if (opt[
        1
        /* shouldCastTrue */
      ] && (value === "" || value === hyphenate(key))) {
        value = true;
      }
    }
  }
  return value;
}
const mixinPropsCache = /* @__PURE__ */ new WeakMap();
function normalizePropsOptions(comp, appContext, asMixin = false) {
  const cache = asMixin ? mixinPropsCache : appContext.propsCache;
  const cached = cache.get(comp);
  if (cached) {
    return cached;
  }
  const raw = comp.props;
  const normalized = {};
  const needCastKeys = [];
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendProps = (raw2) => {
      hasExtends = true;
      const [props, keys] = normalizePropsOptions(raw2, appContext, true);
      extend(normalized, props);
      if (keys) needCastKeys.push(...keys);
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendProps);
    }
    if (comp.extends) {
      extendProps(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendProps);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, EMPTY_ARR);
    }
    return EMPTY_ARR;
  }
  if (isArray(raw)) {
    for (let i = 0; i < raw.length; i++) {
      const normalizedKey = camelize(raw[i]);
      if (validatePropName(normalizedKey)) {
        normalized[normalizedKey] = EMPTY_OBJ;
      }
    }
  } else if (raw) {
    for (const key in raw) {
      const normalizedKey = camelize(key);
      if (validatePropName(normalizedKey)) {
        const opt = raw[key];
        const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
        const propType = prop.type;
        let shouldCast = false;
        let shouldCastTrue = true;
        if (isArray(propType)) {
          for (let index = 0; index < propType.length; ++index) {
            const type = propType[index];
            const typeName = isFunction(type) && type.name;
            if (typeName === "Boolean") {
              shouldCast = true;
              break;
            } else if (typeName === "String") {
              shouldCastTrue = false;
            }
          }
        } else {
          shouldCast = isFunction(propType) && propType.name === "Boolean";
        }
        prop[
          0
          /* shouldCast */
        ] = shouldCast;
        prop[
          1
          /* shouldCastTrue */
        ] = shouldCastTrue;
        if (shouldCast || hasOwn(prop, "default")) {
          needCastKeys.push(normalizedKey);
        }
      }
    }
  }
  const res = [normalized, needCastKeys];
  if (isObject(comp)) {
    cache.set(comp, res);
  }
  return res;
}
function validatePropName(key) {
  if (key[0] !== "$" && !isReservedProp(key)) {
    return true;
  }
  return false;
}
const isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
const normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
const normalizeSlot = (key, rawSlot, ctx) => {
  if (rawSlot._n) {
    return rawSlot;
  }
  const normalized = withCtx((...args) => {
    if (false) ;
    return normalizeSlotValue(rawSlot(...args));
  }, ctx);
  normalized._c = false;
  return normalized;
};
const normalizeObjectSlots = (rawSlots, slots, instance) => {
  const ctx = rawSlots._ctx;
  for (const key in rawSlots) {
    if (isInternalKey(key)) continue;
    const value = rawSlots[key];
    if (isFunction(value)) {
      slots[key] = normalizeSlot(key, value, ctx);
    } else if (value != null) {
      const normalized = normalizeSlotValue(value);
      slots[key] = () => normalized;
    }
  }
};
const normalizeVNodeSlots = (instance, children) => {
  const normalized = normalizeSlotValue(children);
  instance.slots.default = () => normalized;
};
const assignSlots = (slots, children, optimized) => {
  for (const key in children) {
    if (optimized || !isInternalKey(key)) {
      slots[key] = children[key];
    }
  }
};
const initSlots = (instance, children, optimized) => {
  const slots = instance.slots = createInternalObject();
  if (instance.vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      assignSlots(slots, children, optimized);
      if (optimized) {
        def(slots, "_", type, true);
      }
    } else {
      normalizeObjectSlots(children, slots);
    }
  } else if (children) {
    normalizeVNodeSlots(instance, children);
  }
};
const updateSlots = (instance, children, optimized) => {
  const { vnode, slots } = instance;
  let needDeletionCheck = true;
  let deletionComparisonTarget = EMPTY_OBJ;
  if (vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      if (optimized && type === 1) {
        needDeletionCheck = false;
      } else {
        assignSlots(slots, children, optimized);
      }
    } else {
      needDeletionCheck = !children.$stable;
      normalizeObjectSlots(children, slots);
    }
    deletionComparisonTarget = children;
  } else if (children) {
    normalizeVNodeSlots(instance, children);
    deletionComparisonTarget = { default: 1 };
  }
  if (needDeletionCheck) {
    for (const key in slots) {
      if (!isInternalKey(key) && deletionComparisonTarget[key] == null) {
        delete slots[key];
      }
    }
  }
};
const queuePostRenderEffect = queueEffectWithSuspense;
function createRenderer(options) {
  return baseCreateRenderer(options);
}
function baseCreateRenderer(options, createHydrationFns) {
  const target = getGlobalThis();
  target.__VUE__ = true;
  const {
    insert: hostInsert,
    remove: hostRemove,
    patchProp: hostPatchProp,
    createElement: hostCreateElement,
    createText: hostCreateText,
    createComment: hostCreateComment,
    setText: hostSetText,
    setElementText: hostSetElementText,
    parentNode: hostParentNode,
    nextSibling: hostNextSibling,
    setScopeId: hostSetScopeId = NOOP,
    insertStaticContent: hostInsertStaticContent
  } = options;
  const patch = (n1, n2, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n2.dynamicChildren) => {
    if (n1 === n2) {
      return;
    }
    if (n1 && !isSameVNodeType(n1, n2)) {
      anchor = getNextHostNode(n1);
      unmount(n1, parentComponent, parentSuspense, true);
      n1 = null;
    }
    if (n2.patchFlag === -2) {
      optimized = false;
      n2.dynamicChildren = null;
    }
    if (n2.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
      if (n2.dynamicChildren === EMPTY_ARR) {
        n2.dynamicChildren = [];
      }
      n2.dynamicChildren.hasOnce = true;
    }
    const { type, ref: ref3, shapeFlag } = n2;
    switch (type) {
      case Text:
        processText(n1, n2, container, anchor);
        break;
      case Comment:
        processCommentNode(n1, n2, container, anchor);
        break;
      case Static:
        if (n1 == null) {
          mountStaticNode(n2, container, anchor, namespace);
        }
        break;
      case Fragment:
        processFragment(
          n1,
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        break;
      default:
        if (shapeFlag & 1) {
          processElement(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 6) {
          processComponent(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 64) {
          type.process(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else if (shapeFlag & 128) {
          type.process(
            n1,
            n2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else ;
    }
    if (ref3 != null && parentComponent) {
      setRef(ref3, n1 && n1.ref, parentSuspense, n2 || n1, !n2);
    } else if (ref3 == null && n1 && n1.ref != null) {
      setRef(n1.ref, null, parentSuspense, n1, true);
    }
  };
  const processText = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n2.el = hostCreateText(n2.children),
        container,
        anchor
      );
    } else {
      const el = n2.el = n1.el;
      if (n2.children !== n1.children) {
        hostSetText(el, n2.children);
      }
    }
  };
  const processCommentNode = (n1, n2, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n2.el = hostCreateComment(n2.children || ""),
        container,
        anchor
      );
    } else {
      n2.el = n1.el;
    }
  };
  const mountStaticNode = (n2, container, anchor, namespace) => {
    [n2.el, n2.anchor] = hostInsertStaticContent(
      n2.children,
      container,
      anchor,
      namespace,
      n2.el,
      n2.anchor
    );
  };
  const moveStaticNode = ({ el, anchor }, container, nextSibling) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostInsert(el, container, nextSibling);
      el = next;
    }
    hostInsert(anchor, container, nextSibling);
  };
  const removeStaticNode = ({ el, anchor }) => {
    let next;
    while (el && el !== anchor) {
      next = hostNextSibling(el);
      hostRemove(el);
      el = next;
    }
    hostRemove(anchor);
  };
  const processElement = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    if (n2.type === "svg") {
      namespace = "svg";
    } else if (n2.type === "math") {
      namespace = "mathml";
    }
    if (n1 == null) {
      mountElement(
        n2,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
      try {
        if (customElement) {
          customElement._beginPatch();
        }
        patchElement(
          n1,
          n2,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } finally {
        if (customElement) {
          customElement._endPatch();
        }
      }
    }
  };
  const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let el;
    let vnodeHook;
    const { props, shapeFlag, transition, dirs } = vnode;
    el = vnode.el = hostCreateElement(
      vnode.type,
      namespace,
      props && props.is,
      props
    );
    if (shapeFlag & 8) {
      hostSetElementText(el, vnode.children);
    } else if (shapeFlag & 16) {
      mountChildren(
        vnode.children,
        el,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(vnode, namespace),
        slotScopeIds,
        optimized
      );
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "created");
    }
    setScopeId(el, vnode, vnode.scopeId, slotScopeIds, parentComponent);
    if (props) {
      for (const key in props) {
        if (key !== "value" && !isReservedProp(key)) {
          hostPatchProp(el, key, null, props[key], namespace, parentComponent);
        }
      }
      if ("value" in props) {
        hostPatchProp(el, "value", null, props.value, namespace);
      }
      if (vnodeHook = props.onVnodeBeforeMount) {
        invokeVNodeHook(vnodeHook, parentComponent, vnode);
      }
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
    }
    const needCallTransitionHooks = needTransition(parentSuspense, transition);
    if (needCallTransitionHooks) {
      transition.beforeEnter(el);
    } else if (transition && !transition.persisted) {
      el[deferredEnterKey] = true;
    }
    hostInsert(el, container, anchor);
    if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
      queuePostRenderEffect(() => {
        try {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
          needCallTransitionHooks && transition.enter(el);
          dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
        } finally {
        }
      }, parentSuspense);
    }
  };
  const setScopeId = (el, vnode, scopeId, slotScopeIds, parentComponent) => {
    if (scopeId) {
      hostSetScopeId(el, scopeId);
    }
    if (slotScopeIds) {
      for (let i = 0; i < slotScopeIds.length; i++) {
        hostSetScopeId(el, slotScopeIds[i]);
      }
    }
    if (parentComponent) {
      let subTree = parentComponent.subTree;
      if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
        const parentVNode = parentComponent.vnode;
        setScopeId(
          el,
          parentVNode,
          parentVNode.scopeId,
          parentVNode.slotScopeIds,
          parentComponent.parent
        );
      }
    }
  };
  const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
    for (let i = start; i < children.length; i++) {
      const child = children[i] = optimized ? cloneIfMounted(children[i]) : normalizeVNode(children[i]);
      patch(
        null,
        child,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
  };
  const patchElement = (n1, n2, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const el = n2.el = n1.el;
    let { patchFlag, dynamicChildren, dirs } = n2;
    patchFlag |= n1.patchFlag & 16;
    const oldProps = n1.props || EMPTY_OBJ;
    const newProps = n2.props || EMPTY_OBJ;
    let vnodeHook;
    parentComponent && toggleRecurse(parentComponent, false);
    if (vnodeHook = newProps.onVnodeBeforeUpdate) {
      invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
    }
    if (dirs) {
      invokeDirectiveHook(n2, n1, parentComponent, "beforeUpdate");
    }
    parentComponent && toggleRecurse(parentComponent, true);
    if (
      // #6385 the old vnode may be a user-wrapped non-isomorphic block
      // Force full diff when block metadata is unstable.
      dynamicChildren && (!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)
    ) {
      patchFlag = 0;
      optimized = false;
      dynamicChildren = null;
    }
    if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) {
      hostSetElementText(el, "");
    }
    if (dynamicChildren) {
      patchBlockChildren(
        n1.dynamicChildren,
        dynamicChildren,
        el,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n2, namespace),
        slotScopeIds
      );
    } else if (!optimized) {
      patchChildren(
        n1,
        n2,
        el,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n2, namespace),
        slotScopeIds,
        false
      );
    }
    if (patchFlag > 0) {
      if (patchFlag & 16) {
        patchProps(el, oldProps, newProps, parentComponent, namespace);
      } else {
        if (patchFlag & 2) {
          if (oldProps.class !== newProps.class) {
            hostPatchProp(el, "class", null, newProps.class, namespace);
          }
        }
        if (patchFlag & 4) {
          hostPatchProp(el, "style", oldProps.style, newProps.style, namespace);
        }
        if (patchFlag & 8) {
          const propsToUpdate = n2.dynamicProps;
          for (let i = 0; i < propsToUpdate.length; i++) {
            const key = propsToUpdate[i];
            const prev = oldProps[key];
            const next = newProps[key];
            if (next !== prev || key === "value") {
              hostPatchProp(el, key, prev, next, namespace, parentComponent);
            }
          }
        }
      }
      if (patchFlag & 1) {
        if (n1.children !== n2.children) {
          hostSetElementText(el, n2.children);
        }
      }
    } else if (!optimized && dynamicChildren == null) {
      patchProps(el, oldProps, newProps, parentComponent, namespace);
    }
    if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n2, n1);
        dirs && invokeDirectiveHook(n2, n1, parentComponent, "updated");
      }, parentSuspense);
    }
  };
  const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
    for (let i = 0; i < newChildren.length; i++) {
      const oldVNode = oldChildren[i];
      const newVNode = newChildren[i];
      const oldEl = oldVNode.el || resolveAsyncComponentPlaceholder(oldVNode);
      const container = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oldEl && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
        oldVNode.shapeFlag & (6 | 64 | 128)) ? hostParentNode(oldEl) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          fallbackContainer
        )
      );
      patch(
        oldVNode,
        newVNode,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        true
      );
    }
  };
  const patchProps = (el, oldProps, newProps, parentComponent, namespace) => {
    if (oldProps !== newProps) {
      if (oldProps !== EMPTY_OBJ) {
        for (const key in oldProps) {
          if (!isReservedProp(key) && !(key in newProps)) {
            hostPatchProp(
              el,
              key,
              oldProps[key],
              null,
              namespace,
              parentComponent
            );
          }
        }
      }
      for (const key in newProps) {
        if (isReservedProp(key)) continue;
        const next = newProps[key];
        const prev = oldProps[key];
        if (next !== prev && key !== "value") {
          hostPatchProp(el, key, prev, next, namespace, parentComponent);
        }
      }
      if ("value" in newProps) {
        hostPatchProp(el, "value", oldProps.value, newProps.value, namespace);
      }
    }
  };
  const processFragment = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const fragmentStartAnchor = n2.el = n1 ? n1.el : hostCreateText("");
    const fragmentEndAnchor = n2.anchor = n1 ? n1.anchor : hostCreateText("");
    let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n2;
    if (fragmentSlotScopeIds) {
      slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
    }
    if (n1 == null) {
      hostInsert(fragmentStartAnchor, container, anchor);
      hostInsert(fragmentEndAnchor, container, anchor);
      mountChildren(
        // #10007
        // such fragment like `<></>` will be compiled into
        // a fragment which doesn't have a children.
        // In this case fallback to an empty array
        n2.children || [],
        container,
        fragmentEndAnchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
      // of renderSlot() with no valid children
      n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          container,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds
        );
        if (
          // #2080 if the stable fragment has a key, it's a <template v-for> that may
          //  get moved around. Make sure all root level vnodes inherit el.
          // #2134 or if it's a component root, it may also get moved around
          // as the component is being moved.
          n2.key != null || parentComponent && n2 === parentComponent.subTree
        ) {
          traverseStaticChildren(
            n1,
            n2,
            true
            /* shallow */
          );
        }
      } else {
        patchChildren(
          n1,
          n2,
          container,
          fragmentEndAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    }
  };
  const processComponent = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    n2.slotScopeIds = slotScopeIds;
    if (n1 == null) {
      if (n2.shapeFlag & 512) {
        parentComponent.ctx.activate(
          n2,
          container,
          anchor,
          namespace,
          optimized
        );
      } else {
        mountComponent(
          n2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          optimized
        );
      }
    } else {
      updateComponent(n1, n2, optimized);
    }
  };
  const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
    const instance = initialVNode.component = createComponentInstance(
      initialVNode,
      parentComponent,
      parentSuspense
    );
    if (isKeepAlive(initialVNode)) {
      instance.ctx.renderer = internals;
    }
    {
      setupComponent(instance, false, optimized);
    }
    if (instance.asyncDep) {
      parentSuspense && parentSuspense.registerDep(
        instance,
        setupRenderEffect,
        optimized,
        namespace
      );
      if (!initialVNode.el) {
        const placeholder = instance.subTree = createVNode(Comment);
        processCommentNode(null, placeholder, container, anchor);
        initialVNode.placeholder = placeholder.el;
      }
    } else {
      setupRenderEffect(
        instance,
        initialVNode,
        container,
        anchor,
        parentSuspense,
        namespace,
        optimized
      );
    }
  };
  const updateComponent = (n1, n2, optimized) => {
    const instance = n2.component = n1.component;
    if (shouldUpdateComponent(n1, n2, optimized)) {
      if (instance.asyncDep && !instance.asyncResolved) {
        n2.el = n1.el;
        n2.placeholder = n1.placeholder;
        updateComponentPreRender(instance, n2, optimized);
        return;
      } else {
        instance.next = n2;
        instance.update();
      }
    } else {
      n2.el = n1.el;
      n2.placeholder = n1.placeholder;
      instance.vnode = n2;
    }
  };
  const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
    const componentUpdateFn = () => {
      if (!instance.isMounted) {
        let vnodeHook;
        const { el, props } = initialVNode;
        const { bm, m, parent, root, type } = instance;
        const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
        toggleRecurse(instance, false);
        if (bm) {
          invokeArrayFns(bm);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
          invokeVNodeHook(vnodeHook, parent, initialVNode);
        }
        toggleRecurse(instance, true);
        {
          if (root.ce && root.ce._hasShadowRoot()) {
            root.ce._injectChildStyle(
              type,
              instance.parent ? instance.parent.type : void 0
            );
          }
          const subTree = instance.subTree = renderComponentRoot(instance);
          patch(
            null,
            subTree,
            container,
            anchor,
            instance,
            parentSuspense,
            namespace
          );
          initialVNode.el = subTree.el;
        }
        if (m) {
          queuePostRenderEffect(m, parentSuspense);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
          const scopedInitialVNode = initialVNode;
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
            parentSuspense
          );
        }
        if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) {
          instance.a && queuePostRenderEffect(instance.a, parentSuspense);
        }
        instance.isMounted = true;
        initialVNode = container = anchor = null;
      } else {
        let { next, bu, u, parent, vnode } = instance;
        {
          const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
          if (unresolvedAsyncRoot) {
            if (next) {
              next.el = vnode.el;
              updateComponentPreRender(instance, next, optimized);
            }
            unresolvedAsyncRoot.asyncDep.then(() => {
              const retry = () => {
                if (instance.job.flags & 8) return;
                if (parentSuspense && parentSuspense.pendingBranch) {
                  queuePostRenderEffect(retry, parentSuspense);
                } else {
                  update();
                }
              };
              retry.flags = 16 | 32;
              queuePostRenderEffect(retry, parentSuspense);
            });
            return;
          }
        }
        let originNext = next;
        let vnodeHook;
        toggleRecurse(instance, false);
        if (next) {
          next.el = vnode.el;
          updateComponentPreRender(instance, next, optimized);
        } else {
          next = vnode;
        }
        if (bu) {
          invokeArrayFns(bu);
        }
        if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) {
          invokeVNodeHook(vnodeHook, parent, next, vnode);
        }
        toggleRecurse(instance, true);
        const nextTree = renderComponentRoot(instance);
        const prevTree = instance.subTree;
        instance.subTree = nextTree;
        patch(
          prevTree,
          nextTree,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          hostParentNode(
            prevTree.el || resolveAsyncComponentPlaceholder(prevTree)
          ),
          // anchor may have changed if it's in a fragment
          getNextHostNode(prevTree),
          instance,
          parentSuspense,
          namespace
        );
        next.el = nextTree.el;
        if (originNext === null) {
          updateHOCHostEl(instance, nextTree.el);
        }
        if (u) {
          queuePostRenderEffect(u, parentSuspense);
        }
        if (vnodeHook = next.props && next.props.onVnodeUpdated) {
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent, next, vnode),
            parentSuspense
          );
        }
      }
    };
    instance.scope.on();
    const effect2 = instance.effect = new ReactiveEffect(componentUpdateFn);
    instance.scope.off();
    const update = instance.update = effect2.run.bind(effect2);
    const job = instance.job = effect2.runIfDirty.bind(effect2);
    job.i = instance;
    job.id = instance.uid;
    effect2.scheduler = () => queueJob(job);
    toggleRecurse(instance, true);
    update();
  };
  const updateComponentPreRender = (instance, nextVNode, optimized) => {
    nextVNode.component = instance;
    const prevProps = instance.vnode.props;
    instance.vnode = nextVNode;
    instance.next = null;
    updateProps(instance, nextVNode.props, prevProps, optimized);
    updateSlots(instance, nextVNode.children, optimized);
    pauseTracking();
    flushPreFlushCbs(instance);
    resetTracking();
  };
  const patchChildren = (n1, n2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
    const c1 = n1 && n1.children;
    const prevShapeFlag = n1 ? n1.shapeFlag : 0;
    const c2 = n2.children;
    const { patchFlag, shapeFlag } = n2;
    if (patchFlag > 0) {
      if (patchFlag & 128) {
        patchKeyedChildren(
          c1,
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      } else if (patchFlag & 256) {
        patchUnkeyedChildren(
          c1,
          c2,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      }
    }
    if (shapeFlag & 8) {
      if (prevShapeFlag & 16) {
        unmountChildren(c1, parentComponent, parentSuspense);
      }
      if (c2 !== c1) {
        hostSetElementText(container, c2);
      }
    } else {
      if (prevShapeFlag & 16) {
        if (shapeFlag & 16) {
          patchKeyedChildren(
            c1,
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          unmountChildren(c1, parentComponent, parentSuspense, true);
        }
      } else {
        if (prevShapeFlag & 8) {
          hostSetElementText(container, "");
        }
        if (shapeFlag & 16) {
          mountChildren(
            c2,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        }
      }
    }
  };
  const patchUnkeyedChildren = (c1, c2, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    c1 = c1 || EMPTY_ARR;
    c2 = c2 || EMPTY_ARR;
    const oldLength = c1.length;
    const newLength = c2.length;
    const commonLength = Math.min(oldLength, newLength);
    let i;
    for (i = 0; i < commonLength; i++) {
      const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      patch(
        c1[i],
        nextChild,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
    if (oldLength > newLength) {
      unmountChildren(
        c1,
        parentComponent,
        parentSuspense,
        true,
        false,
        commonLength
      );
    } else {
      mountChildren(
        c2,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized,
        commonLength
      );
    }
  };
  const patchKeyedChildren = (c1, c2, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let i = 0;
    const l2 = c2.length;
    let e1 = c1.length - 1;
    let e2 = l2 - 1;
    while (i <= e1 && i <= e2) {
      const n1 = c1[i];
      const n2 = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
      if (isSameVNodeType(n1, n2)) {
        patch(
          n1,
          n2,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      i++;
    }
    while (i <= e1 && i <= e2) {
      const n1 = c1[e1];
      const n2 = c2[e2] = optimized ? cloneIfMounted(c2[e2]) : normalizeVNode(c2[e2]);
      if (isSameVNodeType(n1, n2)) {
        patch(
          n1,
          n2,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      e1--;
      e2--;
    }
    if (i > e1) {
      if (i <= e2) {
        const nextPos = e2 + 1;
        const anchor = nextPos < l2 ? c2[nextPos].el : parentAnchor;
        while (i <= e2) {
          patch(
            null,
            c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]),
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          i++;
        }
      }
    } else if (i > e2) {
      while (i <= e1) {
        unmount(c1[i], parentComponent, parentSuspense, true);
        i++;
      }
    } else {
      const s1 = i;
      const s2 = i;
      const keyToNewIndexMap = /* @__PURE__ */ new Map();
      for (i = s2; i <= e2; i++) {
        const nextChild = c2[i] = optimized ? cloneIfMounted(c2[i]) : normalizeVNode(c2[i]);
        if (nextChild.key != null) {
          keyToNewIndexMap.set(nextChild.key, i);
        }
      }
      let j;
      let patched = 0;
      const toBePatched = e2 - s2 + 1;
      let moved = false;
      let maxNewIndexSoFar = 0;
      const newIndexToOldIndexMap = new Array(toBePatched);
      for (i = 0; i < toBePatched; i++) newIndexToOldIndexMap[i] = 0;
      for (i = s1; i <= e1; i++) {
        const prevChild = c1[i];
        if (patched >= toBePatched) {
          unmount(prevChild, parentComponent, parentSuspense, true);
          continue;
        }
        let newIndex;
        if (prevChild.key != null) {
          newIndex = keyToNewIndexMap.get(prevChild.key);
        } else {
          for (j = s2; j <= e2; j++) {
            if (newIndexToOldIndexMap[j - s2] === 0 && isSameVNodeType(prevChild, c2[j])) {
              newIndex = j;
              break;
            }
          }
        }
        if (newIndex === void 0) {
          unmount(prevChild, parentComponent, parentSuspense, true);
        } else {
          newIndexToOldIndexMap[newIndex - s2] = i + 1;
          if (newIndex >= maxNewIndexSoFar) {
            maxNewIndexSoFar = newIndex;
          } else {
            moved = true;
          }
          patch(
            prevChild,
            c2[newIndex],
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          patched++;
        }
      }
      const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
      j = increasingNewIndexSequence.length - 1;
      for (i = toBePatched - 1; i >= 0; i--) {
        const nextIndex = s2 + i;
        const nextChild = c2[nextIndex];
        const anchorVNode = c2[nextIndex + 1];
        const anchor = nextIndex + 1 < l2 ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode)
        ) : parentAnchor;
        if (newIndexToOldIndexMap[i] === 0) {
          patch(
            null,
            nextChild,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (moved) {
          if (j < 0 || i !== increasingNewIndexSequence[j]) {
            move(nextChild, container, anchor, 2);
          } else {
            j--;
          }
        }
      }
    }
  };
  const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
    const { el, type, transition, children, shapeFlag } = vnode;
    if (shapeFlag & 6) {
      move(vnode.component.subTree, container, anchor, moveType);
      return;
    }
    if (shapeFlag & 128) {
      vnode.suspense.move(container, anchor, moveType);
      return;
    }
    if (shapeFlag & 64) {
      type.move(vnode, container, anchor, internals);
      return;
    }
    if (type === Fragment) {
      hostInsert(el, container, anchor);
      for (let i = 0; i < children.length; i++) {
        move(children[i], container, anchor, moveType);
      }
      hostInsert(vnode.anchor, container, anchor);
      return;
    }
    if (type === Static) {
      moveStaticNode(vnode, container, anchor);
      return;
    }
    const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
    if (needTransition2) {
      if (moveType === 0) {
        if (transition.persisted && !el[leaveCbKey]) {
          hostInsert(el, container, anchor);
        } else {
          transition.beforeEnter(el);
          hostInsert(el, container, anchor);
          queuePostRenderEffect(() => transition.enter(el), parentSuspense);
        }
      } else {
        const { leave, delayLeave, afterLeave } = transition;
        const remove22 = () => {
          if (vnode.ctx.isUnmounted) {
            hostRemove(el);
          } else {
            hostInsert(el, container, anchor);
          }
        };
        const performLeave = () => {
          const wasLeaving = el._isLeaving || !!el[leaveCbKey];
          if (el._isLeaving) {
            el[leaveCbKey](
              true
              /* cancelled */
            );
          }
          if (transition.persisted && !wasLeaving) {
            remove22();
          } else {
            leave(el, () => {
              remove22();
              afterLeave && afterLeave();
            });
          }
        };
        if (delayLeave) {
          delayLeave(el, remove22, performLeave);
        } else {
          performLeave();
        }
      }
    } else {
      hostInsert(el, container, anchor);
    }
  };
  const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
    const {
      type,
      props,
      ref: ref3,
      children,
      dynamicChildren,
      shapeFlag,
      patchFlag,
      dirs,
      cacheIndex,
      memo
    } = vnode;
    if (patchFlag === -2 || dynamicChildren && dynamicChildren.hasOnce) {
      optimized = false;
    }
    if (ref3 != null) {
      pauseTracking();
      setRef(ref3, null, parentSuspense, vnode, true);
      resetTracking();
    }
    if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) {
      parentComponent.renderCache[cacheIndex] = void 0;
    }
    if (shapeFlag & 256 && parentComponent.ctx.deactivate(vnode)) {
      return;
    }
    const shouldInvokeDirs = shapeFlag & 1 && dirs;
    const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
    let vnodeHook;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
      invokeVNodeHook(vnodeHook, parentComponent, vnode);
    }
    if (shapeFlag & 6) {
      unmountComponent(vnode.component, parentSuspense, doRemove);
    } else {
      if (shapeFlag & 128) {
        vnode.suspense.unmount(parentSuspense, doRemove);
        return;
      }
      if (shouldInvokeDirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
      }
      if (shapeFlag & 64) {
        vnode.type.remove(
          vnode,
          parentComponent,
          parentSuspense,
          internals,
          doRemove
        );
      } else if (dynamicChildren && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (type !== Fragment || patchFlag > 0 && patchFlag & 64)) {
        unmountChildren(
          dynamicChildren,
          parentComponent,
          parentSuspense,
          false,
          true
        );
      } else if (type === Fragment && patchFlag & (128 | 256) || !optimized && shapeFlag & 16) {
        unmountChildren(children, parentComponent, parentSuspense);
      }
      if (doRemove) {
        remove2(vnode);
      }
    }
    const shouldInvalidateMemo = memo != null && cacheIndex == null;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
        shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
        if (shouldInvalidateMemo) {
          vnode.el = null;
        }
      }, parentSuspense);
    }
  };
  const remove2 = (vnode) => {
    const { type, el, anchor, transition } = vnode;
    const isFragment = type === Fragment;
    if (isFragment && !transition) {
      removeFragment(el, anchor);
      return;
    }
    if (type === Static) {
      removeStaticNode(vnode);
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
      return;
    }
    const leavingNode = isFragment ? getTransitionRoot(vnode) : vnode;
    const performRemove = () => {
      if (isFragment) {
        if (hostParentNode(el)) {
          removeFragment(el, anchor);
        }
      } else {
        hostRemove(el);
      }
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
    };
    if (leavingNode && leavingNode.shapeFlag & 1 && transition && !transition.persisted) {
      const { leave, delayLeave } = transition;
      const leavingEl = leavingNode.el;
      const performLeave = () => leave(leavingEl, performRemove);
      if (delayLeave) {
        delayLeave(leavingEl, performRemove, performLeave);
      } else {
        performLeave();
      }
    } else {
      performRemove();
    }
  };
  const removeFragment = (cur, end) => {
    let next;
    while (cur !== end) {
      next = hostNextSibling(cur);
      hostRemove(cur);
      cur = next;
    }
    hostRemove(end);
  };
  const unmountComponent = (instance, parentSuspense, doRemove) => {
    const { bum, scope, job, subTree, um, m, a } = instance;
    invalidateMount(m);
    invalidateMount(a);
    if (bum) {
      invokeArrayFns(bum);
    }
    scope.stop();
    if (job) {
      job.flags |= 8;
      unmount(subTree, instance, parentSuspense, doRemove);
    } else if (subTree) {
      subTree.transition = instance.vnode.transition;
      unmount(subTree, instance, parentSuspense, doRemove);
    }
    if (um) {
      queuePostRenderEffect(um, parentSuspense);
    }
    const markUnmounted = () => {
      instance.isUnmounted = true;
    };
    markUnmounted.flags = 16;
    queuePostRenderEffect(markUnmounted, parentSuspense);
  };
  const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
    for (let i = start; i < children.length; i++) {
      unmount(children[i], parentComponent, parentSuspense, doRemove, optimized);
    }
  };
  const getNextHostNode = (vnode) => {
    if (vnode.shapeFlag & 6) {
      return getNextHostNode(vnode.component.subTree);
    }
    if (vnode.shapeFlag & 128) {
      return vnode.suspense.next();
    }
    const el = hostNextSibling(vnode.anchor || vnode.el);
    const teleportEnd = el && el[TeleportEndKey];
    return teleportEnd ? hostNextSibling(teleportEnd) : el;
  };
  const render2 = (vnode, container, namespace) => {
    const minUid = vnode && container._vnode ? void 0 : vnode && vnode.component ? vnode.component.uid : getNextUid();
    flushOnAppMount(() => {
      if (vnode == null) {
        if (container._vnode) {
          unmount(container._vnode, null, null, true);
        }
      } else {
        patch(
          container._vnode || null,
          vnode,
          container,
          null,
          null,
          null,
          namespace
        );
      }
      container._vnode = vnode;
    }, minUid);
  };
  const internals = {
    p: patch,
    um: unmount,
    m: move,
    r: remove2,
    mt: mountComponent,
    mc: mountChildren,
    pc: patchChildren,
    pbc: patchBlockChildren,
    n: getNextHostNode,
    o: options
  };
  let hydrate;
  return {
    render: render2,
    hydrate,
    createApp: createAppAPI(render2)
  };
}
function resolveChildrenNamespace({ type, props }, currentNamespace) {
  return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
}
function toggleRecurse({ effect: effect2, job }, allowed) {
  if (allowed) {
    effect2.flags |= 32;
    job.flags |= 4;
  } else {
    effect2.flags &= -33;
    job.flags &= -5;
  }
}
function needTransition(parentSuspense, transition) {
  return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
}
function traverseStaticChildren(n1, n2, shallow = false) {
  const ch1 = n1.children;
  const ch2 = n2.children;
  if (isArray(ch1) && isArray(ch2)) {
    for (let i = 0; i < ch1.length; i++) {
      const c1 = ch1[i];
      let c2 = ch2[i];
      if (c2.shapeFlag & 1 && !c2.dynamicChildren) {
        if (c2.patchFlag <= 0 || c2.patchFlag === 32) {
          c2 = ch2[i] = cloneIfMounted(ch2[i]);
          c2.el = c1.el;
        }
        if (!shallow && c2.patchFlag !== -2)
          traverseStaticChildren(c1, c2);
      }
      if (c2.type === Text) {
        if (c2.patchFlag === -1) {
          c2 = ch2[i] = cloneIfMounted(c2);
        }
        c2.el = c1.el;
      }
      if (c2.type === Static) {
        c2 = ch2[i] = cloneIfMounted(c2);
        c2.el = c1.el;
        c2.anchor = c1.anchor;
      }
      if (c2.type === Comment && !c2.el) {
        c2.el = c1.el;
      }
    }
  }
}
function getSequence(arr) {
  const p2 = arr.slice();
  const result = [0];
  let i, j, u, v, c;
  const len = arr.length;
  for (i = 0; i < len; i++) {
    const arrI = arr[i];
    if (arrI !== 0) {
      j = result[result.length - 1];
      if (arr[j] < arrI) {
        p2[i] = j;
        result.push(i);
        continue;
      }
      u = 0;
      v = result.length - 1;
      while (u < v) {
        c = u + v >> 1;
        if (arr[result[c]] < arrI) {
          u = c + 1;
        } else {
          v = c;
        }
      }
      if (arrI < arr[result[u]]) {
        if (u > 0) {
          p2[i] = result[u - 1];
        }
        result[u] = i;
      }
    }
  }
  u = result.length;
  v = result[u - 1];
  while (u-- > 0) {
    result[u] = v;
    v = p2[v];
  }
  return result;
}
function locateUnresolvedAsyncRoot(instance) {
  const subComponent = instance.subTree.component;
  if (subComponent) {
    if (subComponent.asyncDep && !subComponent.asyncResolved) {
      return subComponent;
    } else {
      return locateUnresolvedAsyncRoot(subComponent);
    }
  }
}
function invalidateMount(hooks) {
  if (hooks) {
    for (let i = 0; i < hooks.length; i++)
      hooks[i].flags |= 8;
  }
}
function resolveAsyncComponentPlaceholder(anchorVnode) {
  if (anchorVnode.placeholder) {
    return anchorVnode.placeholder;
  }
  const instance = anchorVnode.component;
  if (instance) {
    return resolveAsyncComponentPlaceholder(instance.subTree);
  }
  const suspense = anchorVnode.suspense;
  if (suspense && suspense.activeBranch) {
    return resolveAsyncComponentPlaceholder(suspense.activeBranch);
  }
  return null;
}
const isSuspense = (type) => type.__isSuspense;
const deferredEnterKey = /* @__PURE__ */ Symbol("_deferredEnter");
function queueEffectWithSuspense(fn2, suspense) {
  if (suspense && suspense.pendingBranch) {
    if (isArray(fn2)) {
      suspense.effects.push(...fn2);
    } else {
      suspense.effects.push(fn2);
    }
  } else {
    queuePostFlushCb(fn2);
  }
}
const Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
const Text = /* @__PURE__ */ Symbol.for("v-txt");
const Comment = /* @__PURE__ */ Symbol.for("v-cmt");
const Static = /* @__PURE__ */ Symbol.for("v-stc");
const blockStack = [];
let currentBlock = null;
function openBlock(disableTracking = false) {
  blockStack.push(currentBlock = disableTracking ? null : []);
}
function closeBlock() {
  blockStack.pop();
  currentBlock = blockStack[blockStack.length - 1] || null;
}
let isBlockTreeEnabled = 1;
function setBlockTracking(value, inVOnce = false) {
  isBlockTreeEnabled += value;
  if (value < 0 && currentBlock && inVOnce) {
    currentBlock.hasOnce = true;
  }
}
function setupBlock(vnode) {
  vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
  closeBlock();
  if (isBlockTreeEnabled > 0 && currentBlock) {
    currentBlock.push(vnode);
  }
  return vnode;
}
function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
  return setupBlock(
    createBaseVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      shapeFlag,
      true
    )
  );
}
function createBlock(type, props, children, patchFlag, dynamicProps) {
  return setupBlock(
    createVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      true
    )
  );
}
function isVNode(value) {
  return value ? value.__v_isVNode === true : false;
}
function isSameVNodeType(n1, n2) {
  return n1.type === n2.type && n1.key === n2.key;
}
const normalizeKey = ({ key }) => key != null ? key : null;
const normalizeRef = ({
  ref: ref3,
  ref_key,
  ref_for
}) => {
  if (typeof ref3 === "number") {
    ref3 = "" + ref3;
  }
  return ref3 != null ? isString(ref3) || /* @__PURE__ */ isRef(ref3) || isFunction(ref3) ? { i: currentRenderingInstance, r: ref3, k: ref_key, f: !!ref_for } : ref3 : null;
};
function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
  const vnode = {
    __v_isVNode: true,
    __v_skip: true,
    type,
    props,
    key: props && normalizeKey(props),
    ref: props && normalizeRef(props),
    scopeId: currentScopeId,
    slotScopeIds: null,
    children,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag,
    patchFlag,
    dynamicProps,
    dynamicChildren: null,
    appContext: null,
    ctx: currentRenderingInstance
  };
  if (needFullChildrenNormalization) {
    normalizeChildren(vnode, children);
    if (shapeFlag & 128) {
      type.normalize(vnode);
    }
  } else if (children) {
    vnode.shapeFlag |= isString(children) ? 8 : 16;
  }
  if (isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
  !isBlockNode && // has current parent block
  currentBlock && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  vnode.patchFlag !== 32) {
    currentBlock.push(vnode);
  }
  return vnode;
}
const createVNode = _createVNode;
function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
  if (!type || type === NULL_DYNAMIC_COMPONENT) {
    type = Comment;
  }
  if (isVNode(type)) {
    const cloned = cloneVNode(
      type,
      props,
      true
      /* mergeRef: true */
    );
    if (children) {
      normalizeChildren(cloned, children);
    }
    if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
      const index = cloned.shapeFlag & 6 ? currentBlock.indexOf(type) : -1;
      if (index > -1) {
        currentBlock[index] = cloned;
      } else {
        currentBlock.push(cloned);
      }
    }
    cloned.patchFlag = -2;
    return cloned;
  }
  if (isClassComponent(type)) {
    type = type.__vccOpts;
  }
  if (props) {
    props = guardReactiveProps(props);
    let { class: klass, style } = props;
    if (klass && !isString(klass)) {
      props.class = normalizeClass(klass);
    }
    if (isObject(style)) {
      if (/* @__PURE__ */ isProxy(style) && !isArray(style)) {
        style = extend({}, style);
      }
      props.style = normalizeStyle(style);
    }
  }
  const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
  return createBaseVNode(
    type,
    props,
    children,
    patchFlag,
    dynamicProps,
    shapeFlag,
    isBlockNode,
    true
  );
}
function guardReactiveProps(props) {
  if (!props) return null;
  if (/* @__PURE__ */ isProxy(props)) return extend({}, props);
  return isInternalObject(props) ? extend({}, props[rawAttrsKey] || props) : props;
}
function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
  const { props, ref: ref3, patchFlag, children, transition } = vnode;
  const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
  const cloned = {
    __v_isVNode: true,
    __v_skip: true,
    type: vnode.type,
    props: mergedProps,
    key: mergedProps && normalizeKey(mergedProps),
    ref: extraProps && extraProps.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      mergeRef && ref3 ? isArray(ref3) ? ref3.concat(normalizeRef(extraProps)) : [ref3, normalizeRef(extraProps)] : normalizeRef(extraProps)
    ) : ref3,
    scopeId: vnode.scopeId,
    slotScopeIds: vnode.slotScopeIds,
    children,
    target: vnode.target,
    targetStart: vnode.targetStart,
    targetAnchor: vnode.targetAnchor,
    staticCount: vnode.staticCount,
    shapeFlag: vnode.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
    dynamicProps: vnode.dynamicProps,
    dynamicChildren: vnode.dynamicChildren,
    appContext: vnode.appContext,
    dirs: vnode.dirs,
    transition,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: vnode.component,
    suspense: vnode.suspense,
    ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
    ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
    placeholder: vnode.placeholder,
    el: vnode.el,
    anchor: vnode.anchor,
    ctx: vnode.ctx,
    ce: vnode.ce,
    cacheIndex: vnode.cacheIndex
  };
  if (transition && cloneTransition) {
    setTransitionHooks(
      cloned,
      transition.clone(cloned)
    );
  }
  return cloned;
}
function createTextVNode(text = " ", flag = 0) {
  return createVNode(Text, null, text, flag);
}
function createStaticVNode(content, numberOfNodes) {
  const vnode = createVNode(Static, null, content);
  vnode.staticCount = numberOfNodes;
  return vnode;
}
function createCommentVNode(text = "", asBlock = false) {
  return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
}
function normalizeVNode(child) {
  if (child == null || typeof child === "boolean") {
    return createVNode(Comment);
  } else if (isArray(child)) {
    return createVNode(
      Fragment,
      null,
      // #3666, avoid reference pollution when reusing vnode
      child.slice()
    );
  } else if (isVNode(child)) {
    return cloneIfMounted(child);
  } else {
    return createVNode(Text, null, String(child));
  }
}
function cloneIfMounted(child) {
  return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
}
function normalizeChildren(vnode, children) {
  let type = 0;
  const { shapeFlag } = vnode;
  if (children == null) {
    children = null;
  } else if (isArray(children)) {
    type = 16;
  } else if (typeof children === "object") {
    if (shapeFlag & (1 | 64)) {
      const slot = children.default;
      if (slot) {
        slot._c && (slot._d = false);
        normalizeChildren(vnode, slot());
        slot._c && (slot._d = true);
      }
      return;
    } else {
      type = 32;
      const slotFlag = children._;
      if (!slotFlag && !isInternalObject(children)) {
        children._ctx = currentRenderingInstance;
      } else if (slotFlag === 3 && currentRenderingInstance) {
        if (currentRenderingInstance.slots._ === 1) {
          children._ = 1;
        } else {
          children._ = 2;
          vnode.patchFlag |= 1024;
        }
      }
    }
  } else if (isFunction(children)) {
    if (shapeFlag & (1 | 64)) {
      normalizeChildren(vnode, { default: children });
      return;
    }
    children = { default: children, _ctx: currentRenderingInstance };
    type = 32;
  } else {
    children = String(children);
    if (shapeFlag & 64) {
      type = 16;
      children = [createTextVNode(children)];
    } else {
      type = 8;
    }
  }
  vnode.children = children;
  vnode.shapeFlag |= type;
}
function mergeProps(...args) {
  const ret = {};
  for (let i = 0; i < args.length; i++) {
    const toMerge = args[i];
    for (const key in toMerge) {
      if (key === "class") {
        if (ret.class !== toMerge.class) {
          ret.class = normalizeClass([ret.class, toMerge.class]);
        }
      } else if (key === "style") {
        ret.style = normalizeStyle([ret.style, toMerge.style]);
      } else if (isOn(key)) {
        const existing = ret[key];
        const incoming = toMerge[key];
        if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) {
          ret[key] = existing ? [].concat(existing, incoming) : incoming;
        } else if (incoming == null && existing == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !isModelListener(key)) {
          ret[key] = incoming;
        }
      } else if (key !== "") {
        ret[key] = toMerge[key];
      }
    }
  }
  return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
  callWithAsyncErrorHandling(hook, instance, 7, [
    vnode,
    prevVNode
  ]);
}
const emptyAppContext = /* @__PURE__ */ createAppContext();
let uid = 0;
function getNextUid() {
  return uid;
}
function createComponentInstance(vnode, parent, suspense) {
  const type = vnode.type;
  const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
  const instance = {
    uid: uid++,
    vnode,
    type,
    parent,
    appContext,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new EffectScope(
      true
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: parent ? parent.provides : Object.create(appContext.provides),
    ids: parent ? parent.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: normalizePropsOptions(type, appContext),
    emitsOptions: normalizeEmitsOptions(type, appContext),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: EMPTY_OBJ,
    // inheritAttrs
    inheritAttrs: type.inheritAttrs,
    // state
    ctx: EMPTY_OBJ,
    data: EMPTY_OBJ,
    props: EMPTY_OBJ,
    attrs: EMPTY_OBJ,
    slots: EMPTY_OBJ,
    refs: EMPTY_OBJ,
    setupState: EMPTY_OBJ,
    setupContext: null,
    // suspense related
    suspense,
    suspenseId: suspense ? suspense.pendingId : 0,
    asyncDep: null,
    asyncResolved: false,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: false,
    isUnmounted: false,
    isDeactivated: false,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  {
    instance.ctx = { _: instance };
  }
  instance.root = parent ? parent.root : instance;
  instance.emit = emit.bind(null, instance);
  if (vnode.ce) {
    vnode.ce(instance);
  }
  return instance;
}
let currentInstance = null;
const getCurrentInstance = () => currentInstance || currentRenderingInstance;
let internalSetCurrentInstance;
let setInSSRSetupState;
{
  const g = getGlobalThis();
  const registerGlobalSetter = (key, setter) => {
    let setters;
    if (!(setters = g[key])) setters = g[key] = [];
    setters.push(setter);
    return (v) => {
      if (setters.length > 1) setters.forEach((set) => set(v));
      else setters[0](v);
    };
  };
  internalSetCurrentInstance = registerGlobalSetter(
    `__VUE_INSTANCE_SETTERS__`,
    (v) => currentInstance = v
  );
  setInSSRSetupState = registerGlobalSetter(
    `__VUE_SSR_SETTERS__`,
    (v) => isInSSRComponentSetup = v
  );
}
const setCurrentInstance = (instance) => {
  const prev = currentInstance;
  internalSetCurrentInstance(instance);
  instance.scope.on();
  return () => {
    instance.scope.off();
    internalSetCurrentInstance(prev);
  };
};
const unsetCurrentInstance = () => {
  currentInstance && currentInstance.scope.off();
  internalSetCurrentInstance(null);
};
function isStatefulComponent(instance) {
  return instance.vnode.shapeFlag & 4;
}
let isInSSRComponentSetup = false;
function setupComponent(instance, isSSR = false, optimized = false) {
  isSSR && setInSSRSetupState(isSSR);
  const { props, children } = instance.vnode;
  const isStateful = isStatefulComponent(instance);
  initProps(instance, props, isStateful, isSSR);
  initSlots(instance, children, optimized || isSSR);
  const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
  isSSR && setInSSRSetupState(false);
  return setupResult;
}
function setupStatefulComponent(instance, isSSR) {
  const Component = instance.type;
  instance.accessCache = /* @__PURE__ */ Object.create(null);
  instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
  const { setup } = Component;
  if (setup) {
    pauseTracking();
    const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
    const reset = setCurrentInstance(instance);
    const setupResult = callWithErrorHandling(
      setup,
      instance,
      0,
      [
        instance.props,
        setupContext
      ]
    );
    const isAsyncSetup = isPromise(setupResult);
    resetTracking();
    reset();
    if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) {
      markAsyncBoundary(instance);
    }
    if (isAsyncSetup) {
      setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
      if (isSSR) {
        return setupResult.then((resolvedResult) => {
          setInSSRSetupState(true);
          try {
            handleSetupResult(instance, resolvedResult, isSSR);
          } finally {
            setInSSRSetupState(false);
          }
        }).catch((e2) => {
          handleError(e2, instance, 0, void 0, true);
          instance.ssrRender = (_, push) => push("<!---->");
        });
      } else {
        instance.asyncDep = setupResult;
      }
    } else {
      handleSetupResult(instance, setupResult);
    }
  } else {
    finishComponentSetup(instance);
  }
}
function handleSetupResult(instance, setupResult, isSSR) {
  if (isFunction(setupResult)) {
    if (instance.type.__ssrInlineRender) {
      instance.ssrRender = setupResult;
    } else {
      instance.render = setupResult;
    }
  } else if (isObject(setupResult)) {
    instance.setupState = proxyRefs(setupResult);
  } else ;
  finishComponentSetup(instance);
}
function finishComponentSetup(instance, isSSR, skipOptions) {
  const Component = instance.type;
  if (!instance.render) {
    instance.render = Component.render || NOOP;
  }
  {
    const reset = setCurrentInstance(instance);
    pauseTracking();
    try {
      applyOptions(instance);
    } finally {
      resetTracking();
      reset();
    }
  }
}
const rawAttrsKey = /* @__PURE__ */ Symbol();
const attrsProxyHandlers = {
  get(target, key) {
    track(target, "get", "");
    return key === rawAttrsKey ? target : target[key];
  }
};
function createSetupContext(instance) {
  const expose = (exposed) => {
    instance.exposed = exposed || {};
  };
  {
    return {
      attrs: new Proxy(instance.attrs, attrsProxyHandlers),
      slots: instance.slots,
      emit: instance.emit,
      expose
    };
  }
}
function getComponentPublicInstance(instance) {
  if (instance.exposed) {
    return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
      get(target, key) {
        if (key in target) {
          return target[key];
        } else if (key in publicPropertiesMap) {
          return publicPropertiesMap[key](instance);
        }
      },
      has(target, key) {
        return key in target || key in publicPropertiesMap;
      }
    }));
  } else {
    return instance.proxy;
  }
}
const classifyRE = /(?:^|[-_])\w/g;
const classify = (str) => str.replace(classifyRE, (c) => c.toUpperCase()).replace(/[-_]/g, "");
function getComponentName(Component, includeInferred = true) {
  return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
}
function formatComponentName(instance, Component, isRoot = false) {
  let name = getComponentName(Component);
  if (!name && Component.__file) {
    const match = Component.__file.match(/([^/\\]+)\.\w+$/);
    if (match) {
      name = match[1];
    }
  }
  if (!name && instance) {
    const inferFromRegistry = (registry) => {
      for (const key in registry) {
        if (registry[key] === Component) {
          return key;
        }
      }
    };
    name = inferFromRegistry(instance.components) || instance.parent && inferFromRegistry(
      instance.parent.type.components
    ) || inferFromRegistry(instance.appContext.components);
  }
  return name ? classify(name) : isRoot ? `App` : `Anonymous`;
}
function isClassComponent(value) {
  return isFunction(value) && "__vccOpts" in value;
}
const computed = (getterOrOptions, debugOptions) => {
  const c = /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
  return c;
};
function h(type, propsOrChildren, children) {
  try {
    setBlockTracking(-1);
    const l = arguments.length;
    if (l === 2) {
      if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
        if (isVNode(propsOrChildren)) {
          return createVNode(type, null, [propsOrChildren]);
        }
        return createVNode(type, propsOrChildren);
      } else {
        return createVNode(type, null, propsOrChildren);
      }
    } else {
      if (l > 3) {
        children = Array.prototype.slice.call(arguments, 2);
      } else if (l === 3 && isVNode(children)) {
        children = [children];
      }
      return createVNode(type, propsOrChildren, children);
    }
  } finally {
    setBlockTracking(1);
  }
}
const version = "3.5.48";
/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let policy = void 0;
const tt$1 = typeof window !== "undefined" && window.trustedTypes;
if (tt$1) {
  try {
    policy = /* @__PURE__ */ tt$1.createPolicy("vue", {
      createHTML: (val) => val
    });
  } catch (e2) {
  }
}
const unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
const svgNS = "http://www.w3.org/2000/svg";
const mathmlNS = "http://www.w3.org/1998/Math/MathML";
const doc = typeof document !== "undefined" ? document : null;
const templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
const nodeOps = {
  insert: (child, parent, anchor) => {
    parent.insertBefore(child, anchor || null);
  },
  remove: (child) => {
    const parent = child.parentNode;
    if (parent) {
      parent.removeChild(child);
    }
  },
  createElement: (tag, namespace, is, props) => {
    const el = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
    if (tag === "select" && props && props.multiple != null) {
      el.setAttribute("multiple", props.multiple);
    }
    return el;
  },
  createText: (text) => doc.createTextNode(text),
  createComment: (text) => doc.createComment(text),
  setText: (node, text) => {
    node.nodeValue = text;
  },
  setElementText: (el, text) => {
    el.textContent = text;
  },
  parentNode: (node) => node.parentNode,
  nextSibling: (node) => node.nextSibling,
  querySelector: (selector) => doc.querySelector(selector),
  setScopeId(el, id) {
    el.setAttribute(id, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(content, parent, anchor, namespace, start, end) {
    const before = anchor ? anchor.previousSibling : parent.lastChild;
    if (start && (start === end || start.nextSibling)) {
      while (true) {
        parent.insertBefore(start.cloneNode(true), anchor);
        if (start === end || !(start = start.nextSibling)) break;
      }
    } else {
      templateContainer.innerHTML = unsafeToTrustedHTML(
        namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content
      );
      const template = templateContainer.content;
      if (namespace === "svg" || namespace === "mathml") {
        const wrapper = template.firstChild;
        while (wrapper.firstChild) {
          template.appendChild(wrapper.firstChild);
        }
        template.removeChild(wrapper);
      }
      parent.insertBefore(template, anchor);
    }
    return [
      // first
      before ? before.nextSibling : parent.firstChild,
      // last
      anchor ? anchor.previousSibling : parent.lastChild
    ];
  }
};
const TRANSITION = "transition";
const ANIMATION = "animation";
const vtcKey = /* @__PURE__ */ Symbol("_vtc");
const DOMTransitionPropsValidators = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: true
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
};
const TransitionPropsValidators = /* @__PURE__ */ extend(
  {},
  BaseTransitionPropsValidators,
  DOMTransitionPropsValidators
);
const decorate$1 = (t) => {
  t.displayName = "Transition";
  t.props = TransitionPropsValidators;
  return t;
};
const Transition = /* @__PURE__ */ decorate$1(
  (props, { slots }) => h(BaseTransition, resolveTransitionProps(props), slots)
);
const callHook = (hook, args = []) => {
  if (isArray(hook)) {
    hook.forEach((h2) => h2(...args));
  } else if (hook) {
    hook(...args);
  }
};
const hasExplicitCallback = (hook) => {
  return hook ? isArray(hook) ? hook.some((h2) => h2.length > 1) : hook.length > 1 : false;
};
function resolveTransitionProps(rawProps) {
  const baseProps = {};
  for (const key in rawProps) {
    if (!(key in DOMTransitionPropsValidators)) {
      baseProps[key] = rawProps[key];
    }
  }
  if (rawProps.css === false) {
    return baseProps;
  }
  const {
    name = "v",
    type,
    duration,
    enterFromClass = `${name}-enter-from`,
    enterActiveClass = `${name}-enter-active`,
    enterToClass = `${name}-enter-to`,
    appearFromClass = enterFromClass,
    appearActiveClass = enterActiveClass,
    appearToClass = enterToClass,
    leaveFromClass = `${name}-leave-from`,
    leaveActiveClass = `${name}-leave-active`,
    leaveToClass = `${name}-leave-to`
  } = rawProps;
  const durations = normalizeDuration(duration);
  const enterDuration = durations && durations[0];
  const leaveDuration = durations && durations[1];
  const {
    onBeforeEnter,
    onEnter,
    onEnterCancelled,
    onLeave,
    onLeaveCancelled,
    onBeforeAppear = onBeforeEnter,
    onAppear = onEnter,
    onAppearCancelled = onEnterCancelled
  } = baseProps;
  const finishEnter = (el, isAppear, done, isCancelled) => {
    el._enterResolve = void 0;
    el._enterCancelled = isCancelled;
    removeTransitionClass(el, isAppear ? appearToClass : enterToClass);
    removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass);
    done && done();
  };
  const finishLeave = (el, done) => {
    el._leaveResolve = void 0;
    el._isLeaving = false;
    removeTransitionClass(el, leaveFromClass);
    removeTransitionClass(el, leaveToClass);
    removeTransitionClass(el, leaveActiveClass);
    done && done();
  };
  const makeEnterHook = (isAppear) => {
    return (el, done) => {
      const hook = isAppear ? onAppear : onEnter;
      const resolve2 = () => {
        if (el._enterResolve === resolve2) {
          finishEnter(el, isAppear, done);
        }
      };
      el._enterResolve = resolve2;
      callHook(hook, [el, resolve2]);
      nextFrame(() => {
        removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
        if (el._enterResolve !== resolve2) {
          return;
        }
        addTransitionClass(el, isAppear ? appearToClass : enterToClass);
        if (!hasExplicitCallback(hook)) {
          whenTransitionEnds(el, type, enterDuration, resolve2);
        }
      });
    };
  };
  return extend(baseProps, {
    onBeforeEnter(el) {
      callHook(onBeforeEnter, [el]);
      addTransitionClass(el, enterFromClass);
      addTransitionClass(el, enterActiveClass);
    },
    onBeforeAppear(el) {
      callHook(onBeforeAppear, [el]);
      addTransitionClass(el, appearFromClass);
      addTransitionClass(el, appearActiveClass);
    },
    onEnter: makeEnterHook(false),
    onAppear: makeEnterHook(true),
    onLeave(el, done) {
      el._isLeaving = true;
      const resolve2 = () => {
        if (el._leaveResolve === resolve2) {
          finishLeave(el, done);
        }
      };
      el._leaveResolve = resolve2;
      addTransitionClass(el, leaveFromClass);
      if (!el._enterCancelled) {
        forceReflow(el);
        addTransitionClass(el, leaveActiveClass);
      } else {
        addTransitionClass(el, leaveActiveClass);
        forceReflow(el);
      }
      nextFrame(() => {
        if (el._leaveResolve !== resolve2) {
          return;
        }
        removeTransitionClass(el, leaveFromClass);
        addTransitionClass(el, leaveToClass);
        if (!hasExplicitCallback(onLeave)) {
          whenTransitionEnds(el, type, leaveDuration, resolve2);
        }
      });
      callHook(onLeave, [el, resolve2]);
    },
    onEnterCancelled(el) {
      finishEnter(el, false, void 0, true);
      callHook(onEnterCancelled, [el]);
    },
    onAppearCancelled(el) {
      finishEnter(el, true, void 0, true);
      callHook(onAppearCancelled, [el]);
    },
    onLeaveCancelled(el) {
      finishLeave(el);
      callHook(onLeaveCancelled, [el]);
    }
  });
}
function normalizeDuration(duration) {
  if (duration == null) {
    return null;
  } else if (isObject(duration)) {
    return [NumberOf(duration.enter), NumberOf(duration.leave)];
  } else {
    const n = NumberOf(duration);
    return [n, n];
  }
}
function NumberOf(val) {
  const res = toNumber(val);
  return res;
}
function addTransitionClass(el, cls) {
  cls.split(/\s+/).forEach((c) => c && el.classList.add(c));
  (el[vtcKey] || (el[vtcKey] = /* @__PURE__ */ new Set())).add(cls);
}
function removeTransitionClass(el, cls) {
  cls.split(/\s+/).forEach((c) => c && el.classList.remove(c));
  const _vtc = el[vtcKey];
  if (_vtc) {
    _vtc.delete(cls);
    if (!_vtc.size) {
      el[vtcKey] = void 0;
    }
  }
}
function nextFrame(cb) {
  requestAnimationFrame(() => {
    requestAnimationFrame(cb);
  });
}
let endId = 0;
function whenTransitionEnds(el, expectedType, explicitTimeout, resolve2) {
  const id = el._endId = ++endId;
  const resolveIfNotStale = () => {
    if (id === el._endId) {
      resolve2();
    }
  };
  if (explicitTimeout != null) {
    return setTimeout(resolveIfNotStale, explicitTimeout);
  }
  const { type, timeout, propCount } = getTransitionInfo(el, expectedType);
  if (!type) {
    return resolve2();
  }
  const endEvent = type + "end";
  let ended = 0;
  const end = () => {
    el.removeEventListener(endEvent, onEnd);
    resolveIfNotStale();
  };
  const onEnd = (e2) => {
    if (e2.target === el && ++ended >= propCount) {
      end();
    }
  };
  setTimeout(() => {
    if (ended < propCount) {
      end();
    }
  }, timeout + 1);
  el.addEventListener(endEvent, onEnd);
}
function getTransitionInfo(el, expectedType) {
  const styles = window.getComputedStyle(el);
  const getStyleProperties = (key) => (styles[key] || "").split(", ");
  const transitionDelays = getStyleProperties(`${TRANSITION}Delay`);
  const transitionDurations = getStyleProperties(`${TRANSITION}Duration`);
  const transitionTimeout = getTimeout(transitionDelays, transitionDurations);
  const animationDelays = getStyleProperties(`${ANIMATION}Delay`);
  const animationDurations = getStyleProperties(`${ANIMATION}Duration`);
  const animationTimeout = getTimeout(animationDelays, animationDurations);
  let type = null;
  let timeout = 0;
  let propCount = 0;
  if (expectedType === TRANSITION) {
    if (transitionTimeout > 0) {
      type = TRANSITION;
      timeout = transitionTimeout;
      propCount = transitionDurations.length;
    }
  } else if (expectedType === ANIMATION) {
    if (animationTimeout > 0) {
      type = ANIMATION;
      timeout = animationTimeout;
      propCount = animationDurations.length;
    }
  } else {
    timeout = Math.max(transitionTimeout, animationTimeout);
    type = timeout > 0 ? transitionTimeout > animationTimeout ? TRANSITION : ANIMATION : null;
    propCount = type ? type === TRANSITION ? transitionDurations.length : animationDurations.length : 0;
  }
  const hasTransform = type === TRANSITION && /\b(?:transform|all)(?:,|$)/.test(
    getStyleProperties(`${TRANSITION}Property`).toString()
  );
  return {
    type,
    timeout,
    propCount,
    hasTransform
  };
}
function getTimeout(delays, durations) {
  while (delays.length < durations.length) {
    delays = delays.concat(delays);
  }
  return Math.max(...durations.map((d, i) => toMs(d) + toMs(delays[i])));
}
function toMs(s) {
  if (s === "auto") return 0;
  return Number(s.slice(0, -1).replace(",", ".")) * 1e3;
}
function forceReflow(el) {
  const targetDocument = el ? el.ownerDocument : document;
  return targetDocument.body.offsetHeight;
}
function patchClass(el, value, isSVG) {
  const transitionClasses = el[vtcKey];
  if (transitionClasses) {
    value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
  }
  if (value == null) {
    el.removeAttribute("class");
  } else if (isSVG) {
    el.setAttribute("class", value);
  } else {
    el.className = value;
  }
}
const vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
const vShowHidden = /* @__PURE__ */ Symbol("_vsh");
const vShow = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(el, { value }, vnode) {
    el[vShowOriginalDisplay] = resolveOriginalDisplay(el, vnode);
    const { transition } = vnode;
    if (transition && value) {
      transition.beforeEnter(el);
    } else {
      setDisplay(el, value);
    }
  },
  mounted(el, { value }, { transition }) {
    if (transition && value) {
      transition.enter(el);
    }
  },
  updated(el, { value, oldValue }, { transition }) {
    if (!value === !oldValue) return;
    if (transition) {
      if (value) {
        transition.beforeEnter(el);
        setDisplay(el, true);
        transition.enter(el);
      } else {
        transition.leave(el, () => {
          setDisplay(el, false);
        });
      }
    } else {
      setDisplay(el, value);
    }
  },
  beforeUnmount(el, { value }) {
    setDisplay(el, value);
  }
};
function setDisplay(el, value) {
  el.style.display = value ? el[vShowOriginalDisplay] : "none";
  el[vShowHidden] = !value;
}
let scratch;
function resolveOriginalDisplay(el, { props }) {
  let display = el.style.display;
  const style = props && props.style;
  if (display === "none" && style) {
    patchStyle(scratch || (scratch = document.createElement("div")), null, style);
    display = scratch.style.display;
    scratch.style.cssText = "";
  }
  return display === "none" ? "" : display;
}
const CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
const displayRE = /(?:^|;)\s*display\s*:/;
function patchStyle(el, prev, next) {
  const style = el.style;
  const isCssString = isString(next);
  let hasControlledDisplay = false;
  if (next && !isCssString) {
    if (prev) {
      if (!isString(prev)) {
        for (const key in prev) {
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      } else {
        for (const prevStyle of prev.split(";")) {
          const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      }
    }
    for (const key in next) {
      if (key === "display") {
        hasControlledDisplay = true;
      }
      const value = next[key];
      if (value != null) {
        if (!shouldPreserveTextareaResizeStyle(
          el,
          key,
          !isString(prev) && prev ? prev[key] : void 0,
          value
        )) {
          setStyle(style, key, value);
        }
      } else {
        setStyle(style, key, "");
      }
    }
  } else {
    if (isCssString) {
      if (prev !== next) {
        const cssVarText = style[CSS_VAR_TEXT];
        if (cssVarText) {
          next += ";" + cssVarText;
        }
        style.cssText = next;
        hasControlledDisplay = displayRE.test(next);
      }
    } else if (prev) {
      el.removeAttribute("style");
    }
  }
  if (vShowOriginalDisplay in el) {
    if (!isCssString || prev !== next) {
      el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
    }
    if (el[vShowHidden]) {
      style.display = "none";
    }
  }
}
const importantRE = /\s*!important$/;
function setStyle(style, name, val) {
  if (isArray(val)) {
    val.forEach((v) => setStyle(style, name, v));
  } else {
    if (val == null) val = "";
    if (name.startsWith("--")) {
      if (importantRE.test(val)) {
        style.setProperty(name, val.replace(importantRE, ""), "important");
      } else {
        style.setProperty(name, val);
      }
    } else {
      const prefixed = autoPrefix(style, name);
      if (importantRE.test(val)) {
        style.setProperty(
          hyphenate(prefixed),
          val.replace(importantRE, ""),
          "important"
        );
      } else {
        style[prefixed] = val;
      }
    }
  }
}
const prefixes = ["Webkit", "Moz", "ms"];
const prefixCache = {};
function autoPrefix(style, rawName) {
  const cached = prefixCache[rawName];
  if (cached) {
    return cached;
  }
  let name = camelize(rawName);
  if (name !== "filter" && name in style) {
    return prefixCache[rawName] = name;
  }
  name = capitalize(name);
  for (let i = 0; i < prefixes.length; i++) {
    const prefixed = prefixes[i] + name;
    if (prefixed in style) {
      return prefixCache[rawName] = prefixed;
    }
  }
  return rawName;
}
function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
  return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
}
const xlinkNS = "http://www.w3.org/1999/xlink";
function patchAttr(el, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
  if (isSVG && key.startsWith("xlink:")) {
    if (value == null) {
      el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
    } else {
      el.setAttributeNS(xlinkNS, key, value);
    }
  } else {
    if (value == null || isBoolean && !includeBooleanAttr(value)) {
      el.removeAttribute(key);
    } else {
      el.setAttribute(
        key,
        isBoolean ? "" : isSymbol(value) ? String(value) : value
      );
    }
  }
}
function patchDOMProp(el, key, value, parentComponent, attrName) {
  if (key === "innerHTML" || key === "textContent") {
    if (value != null) {
      el[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
    }
    return;
  }
  const tag = el.tagName;
  if (key === "value" && tag !== "PROGRESS" && // custom elements may use _value internally
  !tag.includes("-")) {
    const oldValue = tag === "OPTION" ? el.getAttribute("value") || "" : el.value;
    const newValue = value == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      el.type === "checkbox" ? "on" : ""
    ) : String(value);
    if (oldValue !== newValue || !("_value" in el)) {
      el.value = newValue;
    }
    if (value == null) {
      el.removeAttribute(key);
    }
    el._value = value;
    return;
  }
  let needRemove = false;
  if (value === "" || value == null) {
    const type = typeof el[key];
    if (type === "boolean") {
      value = includeBooleanAttr(value);
    } else if (value == null && type === "string") {
      value = "";
      needRemove = true;
    } else if (type === "number") {
      value = 0;
      needRemove = true;
    }
  }
  try {
    el[key] = value;
  } catch (e2) {
  }
  needRemove && el.removeAttribute(attrName || key);
}
function addEventListener(el, event, handler, options) {
  el.addEventListener(event, handler, options);
}
function removeEventListener(el, event, handler, options) {
  el.removeEventListener(event, handler, options);
}
const veiKey = /* @__PURE__ */ Symbol("_vei");
function patchEvent(el, rawName, prevValue, nextValue, instance = null) {
  const invokers = el[veiKey] || (el[veiKey] = {});
  const existingInvoker = invokers[rawName];
  if (nextValue && existingInvoker) {
    existingInvoker.value = nextValue;
  } else {
    const [name, options] = parseName(rawName);
    if (nextValue) {
      const invoker = invokers[rawName] = createInvoker(
        nextValue,
        instance
      );
      addEventListener(el, name, invoker, options);
    } else if (existingInvoker) {
      removeEventListener(el, name, existingInvoker, options);
      invokers[rawName] = void 0;
    }
  }
}
const optionsModifierRE = /(Once|Passive|Capture)$/;
const optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
function parseName(name) {
  let options;
  let m;
  while ((m = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
    if (!options) options = {};
    name = name.slice(0, name.length - m[1].length);
    options[m[1].toLowerCase()] = true;
  }
  const event = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
  return [event, options];
}
let cachedNow = 0;
const p = /* @__PURE__ */ Promise.resolve();
const getNow = () => cachedNow || (p.then(() => cachedNow = 0), cachedNow = Date.now());
function createInvoker(initialValue, instance) {
  const invoker = (e2) => {
    if (!e2._vts) {
      e2._vts = Date.now();
    } else if (e2._vts <= invoker.attached) {
      return;
    }
    const value = invoker.value;
    if (isArray(value)) {
      const originalStop = e2.stopImmediatePropagation;
      e2.stopImmediatePropagation = () => {
        originalStop.call(e2);
        e2._stopped = true;
      };
      const handlers = value.slice();
      const args = [e2];
      for (let i = 0; i < handlers.length; i++) {
        if (e2._stopped) {
          break;
        }
        const handler = handlers[i];
        if (handler) {
          callWithAsyncErrorHandling(
            handler,
            instance,
            5,
            args
          );
        }
      }
    } else {
      callWithAsyncErrorHandling(
        value,
        instance,
        5,
        [e2]
      );
    }
  };
  invoker.value = initialValue;
  invoker.attached = getNow();
  return invoker;
}
const isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // lowercase letter
key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
const patchProp = (el, key, prevValue, nextValue, namespace, parentComponent) => {
  const isSVG = namespace === "svg";
  if (key === "class") {
    patchClass(el, nextValue, isSVG);
  } else if (key === "style") {
    patchStyle(el, prevValue, nextValue);
  } else if (isOn(key)) {
    if (!isModelListener(key)) {
      patchEvent(el, key, prevValue, nextValue, parentComponent);
    }
  } else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, nextValue, isSVG)) {
    patchDOMProp(el, key, nextValue);
    if (!el.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) {
      patchAttr(el, key, nextValue, isSVG, parentComponent, key !== "value");
    }
  } else if (
    // #11081 force set props for possible async custom element
    el._isVueCE && // #12408 check if it's declared prop or it's async custom element
    (shouldSetAsPropForVueCE(el, key) || // @ts-expect-error _def is private
    el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))
  ) {
    patchDOMProp(el, camelize(key), nextValue, parentComponent, key);
  } else {
    if (key === "true-value") {
      el._trueValue = nextValue;
    } else if (key === "false-value") {
      el._falseValue = nextValue;
    }
    patchAttr(el, key, nextValue, isSVG);
  }
};
function shouldSetAsProp(el, key, value, isSVG) {
  if (isSVG) {
    if (key === "innerHTML" || key === "textContent") {
      return true;
    }
    if (key in el && isNativeOn(key) && isFunction(value)) {
      return true;
    }
    return false;
  }
  if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") {
    return false;
  }
  if (key === "sandbox" && el.tagName === "IFRAME") {
    return false;
  }
  if (key === "form") {
    return false;
  }
  if (key === "list" && el.tagName === "INPUT") {
    return false;
  }
  if (key === "type" && el.tagName === "TEXTAREA") {
    return false;
  }
  if (key === "width" || key === "height") {
    const tag = el.tagName;
    if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") {
      return false;
    }
  }
  if (isNativeOn(key) && isString(value)) {
    return false;
  }
  return key in el;
}
function shouldSetAsPropForVueCE(el, key) {
  const props = (
    // @ts-expect-error _def is private
    el._def.props
  );
  if (!props) {
    return false;
  }
  const camelKey = camelize(key);
  return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
}
const positionMap = /* @__PURE__ */ new WeakMap();
const newPositionMap = /* @__PURE__ */ new WeakMap();
const moveCbKey = /* @__PURE__ */ Symbol("_moveCb");
const enterCbKey = /* @__PURE__ */ Symbol("_enterCb");
const pendingGroups = /* @__PURE__ */ new WeakMap();
const decorate = (t) => {
  delete t.props.mode;
  return t;
};
const TransitionGroupImpl = /* @__PURE__ */ decorate({
  name: "TransitionGroup",
  props: /* @__PURE__ */ extend({}, TransitionPropsValidators, {
    tag: String,
    moveClass: String
  }),
  setup(props, { slots }) {
    const instance = getCurrentInstance();
    const state = useTransitionState();
    let prevChildren;
    let children;
    let origins;
    let moves;
    const willMove = () => {
      if (moves === void 0) {
        moves = prevChildren.length > 0 && hasCSSTransform(
          prevChildren[0].el,
          instance.vnode.el,
          resolveMoveClass(props)
        );
      }
      return moves;
    };
    onUpdated(() => {
      pendingGroups.delete(instance);
      if (!willMove()) {
        prevChildren = [];
        origins = void 0;
        return;
      }
      const moveClass = resolveMoveClass(props);
      prevChildren.forEach(callPendingCbs);
      const shift = origins && getOriginShift(origins, instance.vnode.el);
      origins = void 0;
      prevChildren.forEach((c) => recordPosition(c, shift));
      const movedChildren = prevChildren.filter(applyTranslation);
      forceReflow(instance.vnode.el);
      movedChildren.forEach((c) => {
        const el = c.el;
        const style = el.style;
        addTransitionClass(el, moveClass);
        style.transform = style.webkitTransform = style.transitionDuration = "";
        const cb = el[moveCbKey] = (e2) => {
          if (e2 && e2.target !== el) {
            return;
          }
          if (!e2 || e2.propertyName.endsWith("transform")) {
            el.removeEventListener("transitionend", cb);
            el[moveCbKey] = null;
            removeTransitionClass(el, moveClass);
          }
        };
        el.addEventListener("transitionend", cb);
      });
      prevChildren = [];
    });
    return () => {
      const rawProps = /* @__PURE__ */ toRaw(props);
      const cssTransitionProps = resolveTransitionProps(rawProps);
      let tag = rawProps.tag || Fragment;
      prevChildren = [];
      moves = void 0;
      if (children) {
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          if (child.el && child.el instanceof Element && // Hidden v-show nodes have no previous layout box to animate from.
          !child.el[vShowHidden]) {
            prevChildren.push(child);
            setTransitionHooks(
              child,
              resolveTransitionHooks(
                child,
                cssTransitionProps,
                state,
                instance
              )
            );
            positionMap.set(child, getPosition(child.el));
          }
        }
      }
      children = slots.default ? getTransitionRawChildren(slots.default()) : [];
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        if (child.key != null) {
          setTransitionHooks(
            child,
            resolveTransitionHooks(child, cssTransitionProps, state, instance)
          );
        }
      }
      if (prevChildren.length) {
        origins = getOrigins(instance);
        pendingGroups.set(instance, willMove);
      }
      return createVNode(tag, null, children);
    };
  }
});
const TransitionGroup = TransitionGroupImpl;
function callPendingCbs(c) {
  const el = c.el;
  if (el[moveCbKey]) {
    el[moveCbKey]();
  }
  if (el[enterCbKey]) {
    el[enterCbKey]();
  }
}
function resolveMoveClass(props) {
  return props.moveClass || `${props.name || "v"}-move`;
}
function recordPosition(c, shift) {
  newPositionMap.set(c, getPosition(c.el, shift));
}
function applyTranslation(c) {
  const oldPos = positionMap.get(c);
  const newPos = newPositionMap.get(c);
  const dx = oldPos.left - newPos.left;
  const dy = oldPos.top - newPos.top;
  if (dx || dy) {
    const el = c.el;
    const s = el.style;
    const rect = el.getBoundingClientRect();
    let scaleX = 1;
    let scaleY = 1;
    if (el.offsetWidth) scaleX = rect.width / el.offsetWidth;
    if (el.offsetHeight) scaleY = rect.height / el.offsetHeight;
    if (!Number.isFinite(scaleX) || scaleX === 0) scaleX = 1;
    if (!Number.isFinite(scaleY) || scaleY === 0) scaleY = 1;
    if (Math.abs(scaleX - 1) < 0.01) scaleX = 1;
    if (Math.abs(scaleY - 1) < 0.01) scaleY = 1;
    s.transform = s.webkitTransform = `translate(${dx / scaleX}px,${dy / scaleY}px)`;
    s.transitionDuration = "0s";
    return c;
  }
}
function getPosition(el, shift) {
  const rect = el.getBoundingClientRect();
  return {
    left: rect.left - (shift ? shift.left : 0),
    top: rect.top - (shift ? shift.top : 0)
  };
}
function getOrigins(instance) {
  let origins;
  for (let group = instance.parent; group; group = group.parent) {
    const willMove = pendingGroups.get(group);
    if (willMove) {
      const item = findItem(group.vnode.el, instance.vnode.el);
      if (item) {
        (origins || (origins = [])).push(
          extend(getPosition(item), { item, willMove })
        );
      }
    }
  }
  return origins;
}
function findItem(root, node) {
  const container = root.nodeType === 1 ? root : root.parentNode;
  while (node && node.parentNode !== container) {
    node = node.parentNode;
  }
  if (node && node.nodeType === 1) {
    return node;
  }
}
function getOriginShift(origins, root) {
  const origin = origins.find((o) => o.willMove() && o.item.contains(root));
  return origin && getPosition(origin.item, origin);
}
function hasCSSTransform(el, root, moveClass) {
  const clone = el.cloneNode();
  const _vtc = el[vtcKey];
  if (_vtc) {
    _vtc.forEach((cls) => {
      cls.split(/\s+/).forEach((c) => c && clone.classList.remove(c));
    });
  }
  moveClass.split(/\s+/).forEach((c) => c && clone.classList.add(c));
  clone.style.display = "none";
  const container = root.nodeType === 1 ? root : root.parentNode;
  container.appendChild(clone);
  const { hasTransform } = getTransitionInfo(clone);
  container.removeChild(clone);
  return hasTransform;
}
const getModelAssigner = (vnode) => {
  const fn2 = vnode.props["onUpdate:modelValue"] || false;
  return isArray(fn2) ? (value) => invokeArrayFns(fn2, value) : fn2;
};
function onCompositionStart(e2) {
  e2.target.composing = true;
}
function onCompositionEnd(e2) {
  const target = e2.target;
  if (target.composing) {
    target.composing = false;
    target.dispatchEvent(new Event("input"));
  }
}
const assignKey = /* @__PURE__ */ Symbol("_assign");
const initialValueKey = /* @__PURE__ */ Symbol("_initialValue");
function castValue(value, trim, number) {
  if (trim) value = value.trim();
  if (number) value = looseToNumber(value);
  return value;
}
const vModelText = {
  created(el, { modifiers: { lazy, trim, number } }, vnode) {
    if (el.parentNode) {
      if (el.type === "text") {
        el[initialValueKey] = el.defaultValue.replace(/[\r\n]/g, "");
      } else if (el.type === "textarea") {
        el[initialValueKey] = el.defaultValue.replace(/\r\n?/g, "\n");
      }
    }
    el[assignKey] = getModelAssigner(vnode);
    const castToNumber = number || vnode.props && vnode.props.type === "number";
    addEventListener(el, lazy ? "change" : "input", (e2) => {
      if (e2.target.composing) return;
      el[assignKey](castValue(el.value, trim, castToNumber));
    });
    if (trim || castToNumber) {
      addEventListener(el, "change", () => {
        el.value = castValue(el.value, trim, castToNumber);
      });
    }
    if (!lazy) {
      addEventListener(el, "compositionstart", onCompositionStart);
      addEventListener(el, "compositionend", onCompositionEnd);
      addEventListener(el, "change", onCompositionEnd);
    }
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(el, { value, modifiers: { trim, number } }) {
    const newValue = value == null ? "" : value;
    const initialValue = el[initialValueKey];
    delete el[initialValueKey];
    if (initialValue !== void 0 && (el.type === "text" || el.type === "textarea") && el.value !== initialValue) {
      el[assignKey](castValue(el.value, trim, number));
    } else {
      el.value = newValue;
    }
  },
  beforeUpdate(el, { value, oldValue, modifiers: { lazy, trim, number } }, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    if (el.composing) return;
    const elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
    const newValue = value == null ? "" : value;
    if (elValue === newValue) {
      return;
    }
    const rootNode = el.getRootNode();
    if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range") {
      if (lazy && value === oldValue) {
        return;
      }
      if (trim && el.value.trim() === newValue) {
        return;
      }
    }
    el.value = newValue;
  }
};
const vModelCheckbox = {
  // #4096 array checkboxes need to be deep traversed
  deep: true,
  created(el, _, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    addEventListener(el, "change", () => {
      const modelValue = el._modelValue;
      const elementValue = getValue(el);
      const checked = el.checked;
      const assign2 = el[assignKey];
      if (isArray(modelValue)) {
        const index = looseIndexOf(modelValue, elementValue);
        const found = index !== -1;
        if (checked && !found) {
          assign2(modelValue.concat(elementValue));
        } else if (!checked && found) {
          const filtered = [...modelValue];
          filtered.splice(index, 1);
          assign2(filtered);
        }
      } else if (isSet(modelValue)) {
        const cloned = new Set(modelValue);
        if (checked) {
          cloned.add(elementValue);
        } else {
          cloned.delete(elementValue);
        }
        assign2(cloned);
      } else {
        assign2(getCheckboxValue(el, checked));
      }
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: setChecked,
  beforeUpdate(el, binding, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    setChecked(el, binding, vnode);
  }
};
function setChecked(el, { value, oldValue }, vnode) {
  el._modelValue = value;
  let checked;
  if (isArray(value)) {
    checked = looseIndexOf(value, vnode.props.value) > -1;
  } else if (isSet(value)) {
    checked = value.has(vnode.props.value);
  } else {
    if (value === oldValue) return;
    checked = looseEqual(value, getCheckboxValue(el, true));
  }
  if (el.checked !== checked) {
    el.checked = checked;
  }
}
const vModelRadio = {
  created(el, { value }, vnode) {
    el.checked = looseEqual(value, vnode.props.value);
    el[assignKey] = getModelAssigner(vnode);
    addEventListener(el, "change", () => {
      el[assignKey](getValue(el));
    });
  },
  beforeUpdate(el, { value, oldValue }, vnode) {
    el[assignKey] = getModelAssigner(vnode);
    if (value !== oldValue) {
      el.checked = looseEqual(value, vnode.props.value);
    }
  }
};
const vModelSelect = {
  // <select multiple> value need to be deep traversed
  deep: true,
  created(el, { value, modifiers: { number } }, vnode) {
    el._modelValue = value;
    addEventListener(el, "change", () => {
      const selectedVal = Array.prototype.filter.call(el.options, (o) => o.selected).map(
        (o) => number ? looseToNumber(getValue(o)) : getValue(o)
      );
      const multiple = el.multiple;
      const assignedValue = multiple ? isSet(el._modelValue) ? new Set(selectedVal) : selectedVal : selectedVal[0];
      const pending = el._pendingValue = [
        multiple,
        multiple ? isArray(assignedValue) ? selectedVal.slice() : selectedVal : assignedValue
      ];
      try {
        el[assignKey](assignedValue);
      } finally {
        nextTick(() => {
          if (el._pendingValue === pending) {
            el._pendingValue = void 0;
          }
        });
      }
    });
    el[assignKey] = getModelAssigner(vnode);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(el, { value, modifiers: { number } }) {
    setSelected(el, value, number);
  },
  beforeUpdate(el, { value }, vnode) {
    el._modelValue = value;
    el[assignKey] = getModelAssigner(vnode);
  },
  updated(el, { value, modifiers: { number } }) {
    const pending = el._pendingValue;
    el._pendingValue = void 0;
    if (!pending || pending[0] !== el.multiple || !isSameSelectValue(value, pending[1], pending[0])) {
      setSelected(el, value, number);
    }
  }
};
function isSameSelectValue(value, assignedValue, multiple) {
  if (!multiple) return looseEqual(value, assignedValue);
  if (isArray(value)) return looseEqual(value, assignedValue);
  if (isSet(value)) {
    if (value.size !== assignedValue.length) return false;
    for (const item of assignedValue) {
      if (!value.has(item)) return false;
    }
    return true;
  }
  return false;
}
function setSelected(el, value, number = false) {
  const isMultiple = el.multiple;
  const isArrayValue = isArray(value);
  if (isMultiple && !isArrayValue && !isSet(value)) {
    return;
  }
  for (let i = 0, l = el.options.length; i < l; i++) {
    const option = el.options[i];
    const optionValue = getValue(option);
    if (isMultiple) {
      if (isArrayValue) {
        const optionType = typeof optionValue;
        if (optionType === "string" || optionType === "number") {
          option.selected = value.some((v) => String(v) === String(optionValue));
        } else {
          option.selected = looseIndexOf(value, optionValue) > -1;
        }
      } else {
        option.selected = value.has(optionValue) || number && typeof optionValue === "string" && value.has(looseToNumber(optionValue));
      }
    } else if (looseEqual(getValue(option), value)) {
      if (el.selectedIndex !== i) el.selectedIndex = i;
      return;
    }
  }
  if (!isMultiple && el.selectedIndex !== -1) {
    el.selectedIndex = -1;
  }
}
function getValue(el) {
  return "_value" in el ? el._value : el.value;
}
function getCheckboxValue(el, checked) {
  const key = checked ? "_trueValue" : "_falseValue";
  return key in el ? el[key] : checked;
}
const vModelDynamic = {
  created(el, binding, vnode) {
    callModelHook(el, binding, vnode, null, "created");
  },
  mounted(el, binding, vnode) {
    callModelHook(el, binding, vnode, null, "mounted");
  },
  beforeUpdate(el, binding, vnode, prevVNode) {
    callModelHook(el, binding, vnode, prevVNode, "beforeUpdate");
  },
  updated(el, binding, vnode, prevVNode) {
    callModelHook(el, binding, vnode, prevVNode, "updated");
  }
};
function resolveDynamicModel(tagName, type) {
  switch (tagName) {
    case "SELECT":
      return vModelSelect;
    case "TEXTAREA":
      return vModelText;
    default:
      switch (type) {
        case "checkbox":
          return vModelCheckbox;
        case "radio":
          return vModelRadio;
        default:
          return vModelText;
      }
  }
}
function callModelHook(el, binding, vnode, prevVNode, hook) {
  const modelToUse = resolveDynamicModel(
    el.tagName,
    vnode.props && vnode.props.type
  );
  const fn2 = modelToUse[hook];
  fn2 && fn2(el, binding, vnode, prevVNode);
}
const systemModifiers = ["ctrl", "shift", "alt", "meta"];
const modifierGuards = {
  stop: (e2) => e2.stopPropagation(),
  prevent: (e2) => e2.preventDefault(),
  self: (e2) => e2.target !== e2.currentTarget,
  ctrl: (e2) => !e2.ctrlKey,
  shift: (e2) => !e2.shiftKey,
  alt: (e2) => !e2.altKey,
  meta: (e2) => !e2.metaKey,
  left: (e2) => "button" in e2 && e2.button !== 0,
  middle: (e2) => "button" in e2 && e2.button !== 1,
  right: (e2) => "button" in e2 && e2.button !== 2,
  exact: (e2, modifiers) => systemModifiers.some((m) => e2[`${m}Key`] && !modifiers.includes(m))
};
const withModifiers = (fn2, modifiers) => {
  if (!fn2) return fn2;
  const cache = fn2._withMods || (fn2._withMods = {});
  const cacheKey = modifiers.join(".");
  return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
    for (let i = 0; i < modifiers.length; i++) {
      const guard = modifierGuards[modifiers[i]];
      if (guard && guard(event, modifiers)) return;
    }
    return fn2(event, ...args);
  }));
};
const keyNames = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
};
const withKeys = (fn2, modifiers) => {
  const cache = fn2._withKeys || (fn2._withKeys = {});
  const cacheKey = modifiers.join(".");
  const cached = cache[cacheKey];
  if (cached) return cached;
  const hasButtonModifier = modifiers.some((m) => m === "left" || m === "right");
  return cache[cacheKey] = ((event) => {
    if (!("key" in event)) {
      if (hasButtonModifier) {
        return fn2(event);
      }
      return;
    }
    const eventKey = hyphenate(event.key);
    if (modifiers.some(
      (k) => k === eventKey || keyNames[k] === eventKey
    )) {
      return fn2(event);
    }
  });
};
const rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
let renderer;
function ensureRenderer() {
  return renderer || (renderer = createRenderer(rendererOptions));
}
const render = ((...args) => {
  ensureRenderer().render(...args);
});
const createApp = ((...args) => {
  const app2 = ensureRenderer().createApp(...args);
  const { mount } = app2;
  app2.mount = (containerOrSelector) => {
    const container = normalizeContainer(containerOrSelector);
    if (!container) return;
    const component = app2._component;
    if (!isFunction(component) && !component.render && !component.template) {
      component.template = container.innerHTML;
    }
    if (container.nodeType === 1) {
      container.textContent = "";
    }
    const proxy = mount(container, false, resolveRootNamespace(container));
    if (container instanceof Element) {
      container.removeAttribute("v-cloak");
      container.setAttribute("data-v-app", "");
    }
    return proxy;
  };
  return app2;
});
function resolveRootNamespace(container) {
  if (container instanceof SVGElement) {
    return "svg";
  }
  if (typeof MathMLElement === "function" && container instanceof MathMLElement) {
    return "mathml";
  }
}
function normalizeContainer(container) {
  if (isString(container)) {
    const res = document.querySelector(container);
    return res;
  }
  return container;
}
var L = Object.defineProperty, le = (e2, t) => {
  let n = {};
  for (var r in e2) L(n, r, {
    get: e2[r],
    enumerable: true
  });
  return L(n, Symbol.toStringTag, { value: "Module" }), n;
}, ue = /* @__PURE__ */ reactive({
  on: "#app",
  breakpoints: {
    xs: 600,
    sm: 900,
    md: 1200,
    lg: 1700,
    xl: 9999
  },
  css: {
    prepend: false,
    colorShades: true,
    colorShadeCssVariables: false,
    breakpointSpaces: false,
    breakpointLayoutClasses: true,
    grid: 12,
    appClasses: ""
  },
  colors: {
    light: {
      primary: "#234781",
      secondary: "#d3ebff",
      info: "#3d9ff5",
      warning: "#f80",
      success: "#54b946",
      error: "#f65555"
    },
    dark: {
      primary: "#89b6d2",
      secondary: "#375b6a",
      info: "#3d9ff5",
      warning: "#f80",
      success: "#54b946",
      error: "#f65555"
    }
  },
  theme: "light",
  icons: [],
  iconsLigature: false,
  notificationManager: {
    align: "right",
    transition: "default"
  },
  ripple: true,
  presets: {}
}), de = (e2, t = ue) => {
  if (!Object.keys(t).length) t = Object.assign(t, e2);
  else for (let n in e2) {
    let r = e2[n];
    typeof r == "object" && typeof t[n] == "object" ? de(e2[n], t[n]) : t[n] = r;
  }
  return t;
}, fe = (e2) => console.warn(`Wave UI: ${e2}`), R = (e2) => console.error(`Wave UI: ${e2}`), pe = (e2) => {
  ["light", "dark"].forEach((t) => {
    var _a3, _b, _c;
    let n = e2.colors[t];
    n.shades = {};
    for (let e3 in n) {
      if (e3 === "shades") continue;
      let t2 = n[e3], r = {
        label: e3,
        color: (_c = (_b = ((_a3 = n[e3]) == null ? void 0 : _a3.color) ?? n[e3]) == null ? void 0 : _b.replace) == null ? void 0 : _c.call(_b, "#", "")
      }, i = r.color;
      if (i) {
        i.length === 3 && (r.color = `${i[0]}${i[0]}${i[1]}${i[1]}${i[2]}${i[2]}`);
        for (let e4 = 1; e4 <= 6; e4++) {
          let i2 = Se(`#${r.color}`, e4 * ((t2 == null ? void 0 : t2.lightIncrement) ?? 16) + ((t2 == null ? void 0 : t2.lightOffset) ?? 0)), a = Ce(`#${r.color}`, e4 * ((t2 == null ? void 0 : t2.darkIncrement) ?? 12.4) + ((t2 == null ? void 0 : t2.darkOffset) ?? 0));
          n.shades[`${r.label}-light${e4}`] = i2, n.shades[`${r.label}-dark${e4}`] = a;
        }
      }
    }
  });
}, z = (e2, t) => {
  let n = { ...t.reduce((e3, t2) => (e3[t2.label] = t2.color, (t2.shades || []).forEach((t3) => {
    e3[t3.label] = t3.color;
  }), e3), {
    ...e2,
    ...e2.shades
  }) };
  return delete n.shades, n;
};
function B(e2, t, n) {
  return Math.min(Math.max(e2, t), n);
}
function me(e2) {
  let t = e2.toString(16);
  return t.length === 1 && `0${t}` || t.length === 2 && t || R(`expected value from 0~255, got: ${e2}`) || "";
}
function he(e2) {
  return /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(e2);
}
function ge(e2) {
  return /^#[0-9a-f]{3}([0-9a-f])?$/i.test(e2);
}
function _e(e2) {
  return `#${e2.substring(1).split("").map((e3) => `${e3}${e3}`).join("")}`;
}
function ve(e2) {
  return he(e2) && e2 || ge(e2) && _e(e2) || R(`expected color hex string, got '${e2}'`) || "";
}
function ye(e2) {
  let t = ve(e2);
  return {
    red: parseInt(t.substring(1, 3), 16),
    green: parseInt(t.substring(3, 5), 16),
    blue: parseInt(t.substring(5, 7), 16),
    alpha: t.length === 9 ? parseInt(t.substring(7, 9), 16) / 255 : 1,
    hasAlpha: t.length === 9
  };
}
function be(e2, t, n, r) {
  return `#${me(e2)}${me(t)}${me(n)}${r ? me(Math.floor(r * 255)) : ""}`;
}
function xe(e2, t, n = 50) {
  let r = ye(e2), i = ye(t), a = B(n, 0, 100) / 100, o = 2 * a - 1, s = r.alpha - i.alpha, c = ((o * s === -1 ? o : (o + s) / (1 + o * s)) + 1) / 2, l = 1 - c, u = B(Math.round(r.red * c + i.red * l), 0, 255), d = B(Math.round(r.green * c + i.green * l), 0, 255), f = B(Math.round(r.blue * c + i.blue * l), 0, 255), p2 = r.alpha * a + i.alpha * (1 - a), m = [
    u,
    d,
    f
  ];
  return (r.hasAlpha || i.hasAlpha || p2 !== 1) && m.push(p2), be(...m);
}
function Se(e2, t = 15) {
  return xe("#ffffff", e2, t);
}
function Ce(e2, t = 12.4) {
  return xe("#000000", e2, t);
}
var V = [
  {
    label: "pink",
    color: "#e91e63",
    shades: [
      {
        label: "pink-light6",
        color: "#fdebf1"
      },
      {
        label: "pink-light5",
        color: "#faccdc"
      },
      {
        label: "pink-light4",
        color: "#f7adc6"
      },
      {
        label: "pink-light3",
        color: "#f48eb1"
      },
      {
        label: "pink-light2",
        color: "#f16f9b"
      },
      {
        label: "pink-light1",
        color: "#ee5085"
      },
      {
        label: "pink-dark1",
        color: "#d31555"
      },
      {
        label: "pink-dark2",
        color: "#b6124a"
      },
      {
        label: "pink-dark3",
        color: "#990f3e"
      },
      {
        label: "pink-dark4",
        color: "#7c0c32"
      },
      {
        label: "pink-dark5",
        color: "#600927"
      },
      {
        label: "pink-dark6",
        color: "#43071b"
      }
    ]
  },
  {
    label: "purple",
    color: "#a741b9",
    shades: [
      {
        label: "purple-light6",
        color: "#f9f2fa"
      },
      {
        label: "purple-light5",
        color: "#eed9f2"
      },
      {
        label: "purple-light4",
        color: "#e3c1e9"
      },
      {
        label: "purple-light3",
        color: "#d8a8e1"
      },
      {
        label: "purple-light2",
        color: "#cd90d8"
      },
      {
        label: "purple-light1",
        color: "#c277cf"
      },
      {
        label: "purple-dark1",
        color: "#9239a2"
      },
      {
        label: "purple-dark2",
        color: "#7d318a"
      },
      {
        label: "purple-dark3",
        color: "#682873"
      },
      {
        label: "purple-dark4",
        color: "#53205b"
      },
      {
        label: "purple-dark5",
        color: "#3d1844"
      },
      {
        label: "purple-dark6",
        color: "#28102d"
      }
    ]
  },
  {
    label: "deep-purple",
    color: "#673ab7",
    shades: [
      {
        label: "deep-purple-light6",
        color: "#f1edf9"
      },
      {
        label: "deep-purple-light5",
        color: "#daceef"
      },
      {
        label: "deep-purple-light4",
        color: "#c2afe6"
      },
      {
        label: "deep-purple-light3",
        color: "#ab90dc"
      },
      {
        label: "deep-purple-light2",
        color: "#9471d2"
      },
      {
        label: "deep-purple-light1",
        color: "#7c52c8"
      },
      {
        label: "deep-purple-dark1",
        color: "#5b33a1"
      },
      {
        label: "deep-purple-dark2",
        color: "#4e2c8b"
      },
      {
        label: "deep-purple-dark3",
        color: "#422575"
      },
      {
        label: "deep-purple-dark4",
        color: "#351e5f"
      },
      {
        label: "deep-purple-dark5",
        color: "#291749"
      },
      {
        label: "deep-purple-dark6",
        color: "#1c1033"
      }
    ]
  },
  {
    label: "indigo",
    color: "#3f51b5",
    shades: [
      {
        label: "indigo-light6",
        color: "#eff1fa"
      },
      {
        label: "indigo-light5",
        color: "#d1d6ef"
      },
      {
        label: "indigo-light4",
        color: "#b3bae4"
      },
      {
        label: "indigo-light3",
        color: "#949fda"
      },
      {
        label: "indigo-light2",
        color: "#7684cf"
      },
      {
        label: "indigo-light1",
        color: "#5869c5"
      },
      {
        label: "indigo-dark1",
        color: "#37479f"
      },
      {
        label: "indigo-dark2",
        color: "#303e8a"
      },
      {
        label: "indigo-dark3",
        color: "#283474"
      },
      {
        label: "indigo-dark4",
        color: "#212a5f"
      },
      {
        label: "indigo-dark5",
        color: "#192149"
      },
      {
        label: "indigo-dark6",
        color: "#121734"
      }
    ]
  },
  {
    label: "blue",
    color: "#2196f3",
    shades: [
      {
        label: "blue-light6",
        color: "#e6f3fe"
      },
      {
        label: "blue-light5",
        color: "#c6e4fc"
      },
      {
        label: "blue-light4",
        color: "#a5d4fa"
      },
      {
        label: "blue-light3",
        color: "#84c5f8"
      },
      {
        label: "blue-light2",
        color: "#63b5f7"
      },
      {
        label: "blue-light1",
        color: "#42a6f5"
      },
      {
        label: "blue-dark1",
        color: "#0c85e5"
      },
      {
        label: "blue-dark2",
        color: "#0b72c4"
      },
      {
        label: "blue-dark3",
        color: "#095fa3"
      },
      {
        label: "blue-dark4",
        color: "#074c82"
      },
      {
        label: "blue-dark5",
        color: "#053961"
      },
      {
        label: "blue-dark6",
        color: "#032540"
      }
    ]
  },
  {
    label: "light-blue",
    color: "#03a9f4",
    shades: [
      {
        label: "light-blue-light6",
        color: "#e7f7ff"
      },
      {
        label: "light-blue-light5",
        color: "#c0ebfe"
      },
      {
        label: "light-blue-light4",
        color: "#98defe"
      },
      {
        label: "light-blue-light3",
        color: "#71d2fd"
      },
      {
        label: "light-blue-light2",
        color: "#4ac5fd"
      },
      {
        label: "light-blue-light1",
        color: "#22b9fc"
      },
      {
        label: "light-blue-dark1",
        color: "#0393d5"
      },
      {
        label: "light-blue-dark2",
        color: "#027eb6"
      },
      {
        label: "light-blue-dark3",
        color: "#026896"
      },
      {
        label: "light-blue-dark4",
        color: "#015277"
      },
      {
        label: "light-blue-dark5",
        color: "#013d58"
      },
      {
        label: "light-blue-dark6",
        color: "#012739"
      }
    ]
  },
  {
    label: "cyan",
    color: "#04cbe5",
    shades: [
      {
        label: "cyan-light6",
        color: "#e9fcff"
      },
      {
        label: "cyan-light5",
        color: "#baf6fe"
      },
      {
        label: "cyan-light4",
        color: "#8bf0fd"
      },
      {
        label: "cyan-light3",
        color: "#5ceafc"
      },
      {
        label: "cyan-light2",
        color: "#2ce3fb"
      },
      {
        label: "cyan-light1",
        color: "#04d8f4"
      },
      {
        label: "cyan-dark1",
        color: "#04b2c8"
      },
      {
        label: "cyan-dark2",
        color: "#0398ac"
      },
      {
        label: "cyan-dark3",
        color: "#037f8f"
      },
      {
        label: "cyan-dark4",
        color: "#026673"
      },
      {
        label: "cyan-dark5",
        color: "#024c56"
      },
      {
        label: "cyan-dark6",
        color: "#01333a"
      }
    ]
  },
  {
    label: "teal",
    color: "#1db3a8",
    shades: [
      {
        label: "teal-light6",
        color: "#e2faf9"
      },
      {
        label: "teal-light5",
        color: "#b8f3ef"
      },
      {
        label: "teal-light4",
        color: "#8eede6"
      },
      {
        label: "teal-light3",
        color: "#64e6dc"
      },
      {
        label: "teal-light2",
        color: "#39dfd3"
      },
      {
        label: "teal-light1",
        color: "#20c7bb"
      },
      {
        label: "teal-dark1",
        color: "#199b92"
      },
      {
        label: "teal-dark2",
        color: "#15847c"
      },
      {
        label: "teal-dark3",
        color: "#116c65"
      },
      {
        label: "teal-dark4",
        color: "#0e544f"
      },
      {
        label: "teal-dark5",
        color: "#0a3c39"
      },
      {
        label: "teal-dark6",
        color: "#062523"
      }
    ]
  },
  {
    label: "green",
    color: "#4caf50",
    shades: [
      {
        label: "green-light6",
        color: "#edf7ed"
      },
      {
        label: "green-light5",
        color: "#d2ebd3"
      },
      {
        label: "green-light4",
        color: "#b7e0b8"
      },
      {
        label: "green-light3",
        color: "#9bd49e"
      },
      {
        label: "green-light2",
        color: "#80c883"
      },
      {
        label: "green-light1",
        color: "#65bc69"
      },
      {
        label: "green-dark1",
        color: "#439b47"
      },
      {
        label: "green-dark2",
        color: "#3a863d"
      },
      {
        label: "green-dark3",
        color: "#327234"
      },
      {
        label: "green-dark4",
        color: "#295e2b"
      },
      {
        label: "green-dark5",
        color: "#204a22"
      },
      {
        label: "green-dark6",
        color: "#173518"
      }
    ]
  },
  {
    label: "light-green",
    color: "#90d73f",
    shades: [
      {
        label: "light-green-light6",
        color: "#f4fbec"
      },
      {
        label: "light-green-light5",
        color: "#e5f6d3"
      },
      {
        label: "light-green-light4",
        color: "#d7f1b9"
      },
      {
        label: "light-green-light3",
        color: "#c8eba0"
      },
      {
        label: "light-green-light2",
        color: "#b9e687"
      },
      {
        label: "light-green-light1",
        color: "#abe16d"
      },
      {
        label: "light-green-dark1",
        color: "#80cc2a"
      },
      {
        label: "light-green-dark2",
        color: "#70b225"
      },
      {
        label: "light-green-dark3",
        color: "#609820"
      },
      {
        label: "light-green-dark4",
        color: "#4f7d1a"
      },
      {
        label: "light-green-dark5",
        color: "#3f6315"
      },
      {
        label: "light-green-dark6",
        color: "#2e490f"
      }
    ]
  },
  {
    label: "lime",
    color: "#cee029",
    shades: [
      {
        label: "lime-light6",
        color: "#fafce9"
      },
      {
        label: "lime-light5",
        color: "#f4f8ce"
      },
      {
        label: "lime-light4",
        color: "#edf4b2"
      },
      {
        label: "lime-light3",
        color: "#e7f097"
      },
      {
        label: "lime-light2",
        color: "#e1ec7b"
      },
      {
        label: "lime-light1",
        color: "#dae85f"
      },
      {
        label: "lime-dark1",
        color: "#bbcc1e"
      },
      {
        label: "lime-dark2",
        color: "#a1b01a"
      },
      {
        label: "lime-dark3",
        color: "#889516"
      },
      {
        label: "lime-dark4",
        color: "#6f7912"
      },
      {
        label: "lime-dark5",
        color: "#565d0e"
      },
      {
        label: "lime-dark6",
        color: "#3c420a"
      }
    ]
  },
  {
    label: "yellow",
    color: "#ffe70f",
    shades: [
      {
        label: "yellow-light6",
        color: "#fffce0"
      },
      {
        label: "yellow-light5",
        color: "#fff9c4"
      },
      {
        label: "yellow-light4",
        color: "#fff6a8"
      },
      {
        label: "yellow-light3",
        color: "#fff38c"
      },
      {
        label: "yellow-light2",
        color: "#fff170"
      },
      {
        label: "yellow-light1",
        color: "#ffee54"
      },
      {
        label: "yellow-dark1",
        color: "#eed700"
      },
      {
        label: "yellow-dark2",
        color: "#cfba00"
      },
      {
        label: "yellow-dark3",
        color: "#af9e00"
      },
      {
        label: "yellow-dark4",
        color: "#908100"
      },
      {
        label: "yellow-dark5",
        color: "#706500"
      },
      {
        label: "yellow-dark6",
        color: "#504800"
      }
    ]
  },
  {
    label: "amber",
    color: "#ffc107",
    shades: [
      {
        label: "amber-light6",
        color: "#fffaed"
      },
      {
        label: "amber-light5",
        color: "#fff1c6"
      },
      {
        label: "amber-light4",
        color: "#ffe7a0"
      },
      {
        label: "amber-light3",
        color: "#ffde7a"
      },
      {
        label: "amber-light2",
        color: "#ffd454"
      },
      {
        label: "amber-light1",
        color: "#ffcb2d"
      },
      {
        label: "amber-dark1",
        color: "#e6ad00"
      },
      {
        label: "amber-dark2",
        color: "#c79500"
      },
      {
        label: "amber-dark3",
        color: "#a77d00"
      },
      {
        label: "amber-dark4",
        color: "#886600"
      },
      {
        label: "amber-dark5",
        color: "#684e00"
      },
      {
        label: "amber-dark6",
        color: "#483600"
      }
    ]
  },
  {
    label: "orange",
    color: "#ff9800",
    shades: [
      {
        label: "orange-light6",
        color: "#fff5e6"
      },
      {
        label: "orange-light5",
        color: "#ffe5bf"
      },
      {
        label: "orange-light4",
        color: "#ffd699"
      },
      {
        label: "orange-light3",
        color: "#ffc673"
      },
      {
        label: "orange-light2",
        color: "#ffb74d"
      },
      {
        label: "orange-light1",
        color: "#ffa726"
      },
      {
        label: "orange-dark1",
        color: "#df8500"
      },
      {
        label: "orange-dark2",
        color: "#c07200"
      },
      {
        label: "orange-dark3",
        color: "#a05f00"
      },
      {
        label: "orange-dark4",
        color: "#814d00"
      },
      {
        label: "orange-dark5",
        color: "#613a00"
      },
      {
        label: "orange-dark6",
        color: "#412700"
      }
    ]
  },
  {
    label: "deep-orange",
    color: "#ff6825",
    shades: [
      {
        label: "deep-orange-light6",
        color: "#fff0e9"
      },
      {
        label: "deep-orange-light5",
        color: "#ffd9c8"
      },
      {
        label: "deep-orange-light4",
        color: "#ffc2a8"
      },
      {
        label: "deep-orange-light3",
        color: "#ffac87"
      },
      {
        label: "deep-orange-light2",
        color: "#ff9566"
      },
      {
        label: "deep-orange-light1",
        color: "#ff7f46"
      },
      {
        label: "deep-orange-dark1",
        color: "#ff5205"
      },
      {
        label: "deep-orange-dark2",
        color: "#e54600"
      },
      {
        label: "deep-orange-dark3",
        color: "#c53d00"
      },
      {
        label: "deep-orange-dark4",
        color: "#a63300"
      },
      {
        label: "deep-orange-dark5",
        color: "#862900"
      },
      {
        label: "deep-orange-dark6",
        color: "#661f00"
      }
    ]
  },
  {
    label: "red",
    color: "#fa3317",
    shades: [
      {
        label: "red-light6",
        color: "#fee3df"
      },
      {
        label: "red-light5",
        color: "#fec6be"
      },
      {
        label: "red-light4",
        color: "#fdaa9e"
      },
      {
        label: "red-light3",
        color: "#fc8d7d"
      },
      {
        label: "red-light2",
        color: "#fc705d"
      },
      {
        label: "red-light1",
        color: "#fb543c"
      },
      {
        label: "red-dark1",
        color: "#ec2205"
      },
      {
        label: "red-dark2",
        color: "#cd1d04"
      },
      {
        label: "red-dark3",
        color: "#ae1904"
      },
      {
        label: "red-dark4",
        color: "#8f1403"
      },
      {
        label: "red-dark5",
        color: "#701002"
      },
      {
        label: "red-dark6",
        color: "#520c02"
      }
    ]
  },
  {
    label: "brown",
    color: "#845848",
    shades: [
      {
        label: "brown-light6",
        color: "#f2eae7"
      },
      {
        label: "brown-light5",
        color: "#e2d1ca"
      },
      {
        label: "brown-light4",
        color: "#d2b7ad"
      },
      {
        label: "brown-light3",
        color: "#c39e90"
      },
      {
        label: "brown-light2",
        color: "#b38473"
      },
      {
        label: "brown-light1",
        color: "#a16b58"
      },
      {
        label: "brown-dark1",
        color: "#744d3f"
      },
      {
        label: "brown-dark2",
        color: "#634236"
      },
      {
        label: "brown-dark3",
        color: "#53372d"
      },
      {
        label: "brown-dark4",
        color: "#422c24"
      },
      {
        label: "brown-dark5",
        color: "#32211b"
      },
      {
        label: "brown-dark6",
        color: "#211612"
      }
    ]
  },
  {
    label: "blue-grey",
    color: "#6c8693",
    shades: [
      {
        label: "blue-grey-light6",
        color: "#f0f3f4"
      },
      {
        label: "blue-grey-light5",
        color: "#dae1e4"
      },
      {
        label: "blue-grey-light4",
        color: "#c4cfd4"
      },
      {
        label: "blue-grey-light3",
        color: "#aebcc4"
      },
      {
        label: "blue-grey-light2",
        color: "#98aab3"
      },
      {
        label: "blue-grey-light1",
        color: "#8298a3"
      },
      {
        label: "blue-grey-dark1",
        color: "#5f7581"
      },
      {
        label: "blue-grey-dark2",
        color: "#51656f"
      },
      {
        label: "blue-grey-dark3",
        color: "#44545c"
      },
      {
        label: "blue-grey-dark4",
        color: "#36444a"
      },
      {
        label: "blue-grey-dark5",
        color: "#293338"
      },
      {
        label: "blue-grey-dark6",
        color: "#1c2226"
      }
    ]
  },
  {
    label: "grey",
    color: "#848484",
    shades: [
      {
        label: "grey-light6",
        color: "#f7f7f7"
      },
      {
        label: "grey-light5",
        color: "#e4e4e4"
      },
      {
        label: "grey-light4",
        color: "#d1d1d1"
      },
      {
        label: "grey-light3",
        color: "#bdbdbd"
      },
      {
        label: "grey-light2",
        color: "#aaaaaa"
      },
      {
        label: "grey-light1",
        color: "#979797"
      },
      {
        label: "grey-dark1",
        color: "#747474"
      },
      {
        label: "grey-dark2",
        color: "#646464"
      },
      {
        label: "grey-dark3",
        color: "#555555"
      },
      {
        label: "grey-dark4",
        color: "#454545"
      },
      {
        label: "grey-dark5",
        color: "#353535"
      },
      {
        label: "grey-dark6",
        color: "#252525"
      }
    ]
  },
  {
    label: "black",
    color: "#000"
  },
  {
    label: "white",
    color: "#fff"
  },
  {
    label: "transparent",
    color: "transparent"
  },
  {
    label: "inherit",
    color: "inherit"
  }
], we = {
  cssScope: ".w-app",
  baseIncrement: 4
}, Te = {
  keys: [],
  values: []
}, Ee = null, De = (e2) => {
  let t = "";
  return e2.forEach(({ label: e3, color: n, shades: r = [] }) => {
    t += `--w-${e3}-color: ${n};`, r.forEach((e4) => {
      t += `--w-${e4.label}-color: ${e4.color};`;
    });
  }), `:root{${t}}`;
}, Oe = (e2, t, n = ":root") => {
  var _a3;
  let r = "", i = "", { info: a, warning: o, success: s, error: c, shades: l, ...u } = e2, { cssScope: d } = we;
  for (let e3 in u) r += `${d} .${e3}--bg{background-color:var(--w-${e3}-color)}${d} .${e3}{color:var(--w-${e3}-color)}`;
  for (let e3 in l) {
    let n2 = t ? `var(--w-${e3}-color)` : l[e3];
    r += `${d} .${e3}--bg{background-color:${n2}}${d} .${e3}{color:${n2}}`;
  }
  let f = {
    ...u,
    info: a,
    warning: o,
    success: s,
    error: c
  };
  for (let e3 in f) i += `--w-${e3}-color: ${((_a3 = f[e3]) == null ? void 0 : _a3.color) ?? f[e3]};`;
  if (t) for (let e3 in l) i += `--w-${e3}-color: ${l[e3]};`;
  return `${n}{${i}}${r}`;
}, H = (e2, t) => {
  let n = "", { cssScope: r } = we;
  return e2.forEach(({ min: e3, label: i }) => {
    if (i === "xs") for (let e4 = 0; e4 < t; e4++) n += `${r} .${i}${t - e4}{width:${parseFloat(((t - e4) * 100 / t).toFixed(4))}%;}`;
    else {
      n += `@media(min-width:${e3}px){`;
      for (let e4 = 0; e4 < t; e4++) n += `${r} .${i}${t - e4}{width:${parseFloat(((t - e4) * 100 / t).toFixed(4))}%;}`;
      n += "}";
    }
  }), n;
}, U = (e2) => {
  let t = "", { cssScope: n } = we, r = /* @__PURE__ */ "show{display:block}.hide{display:none}.d-flex{display:flex}.d-iflex{display:inline-flex}.d-block{display:block}.d-iblock{display:inline-block}.relative{position:relative}.absolute{position:absolute}.fixed{position:fixed}.sticky{position:sticky}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.text-nowrap{white-space:nowrap}.row{flex-direction:row}.column{flex-direction:column}.column-reverse{flex-direction:column-reverse}.grow{flex-grow:1;flex-basis:auto}.no-grow{flex-grow:0}.shrink{flex-shrink:1;margin-left:auto;margin-right:auto}.no-shrink{flex-shrink:0}.wrap{flex-wrap: wrap}.no-wrap{flex-wrap: nowrap}.fill-width{width:100%}.fill-height{height:100%}.h-auto{height:auto}.h-screen{height:100vh}.basis-zero{flex-basis:0}.align-start{align-items:flex-start}.align-center{align-items:center}.align-end{align-items:flex-end}.align-self-start{align-self:flex-start}.align-self-center{align-self:center}.align-self-end{align-self:flex-end}.align-self-stretch{align-self:stretch}.justify-start{justify-content:flex-start}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.justify-space-between{justify-content:space-between}.justify-space-around{justify-content:space-around}.justify-space-evenly{justify-content:space-evenly}".split("."), i = Array(12).fill();
  return e2.forEach(({ label: e3, min: a }) => {
    e3 !== "xs" && (t += `@media(min-width:${a}px){` + r.map((t2) => `${n} .${e3}u-${t2}`).join("") + i.map((t2, n2) => `.w-grid.${e3}u-columns${n2 + 1}{grid-template-columns:repeat(${n2 + 1},1fr);}`).join("") + i.map((t2, n2) => `.w-flex.${e3}u-gap${n2 + 1},.w-grid.${e3}u-gap${n2 + 1}{gap:calc(${n2 + 1} * var(--w-base-increment));}`).join("") + `.w-flex.${e3}u-gap0,.w-flex.${e3}u-gap0{gap:0}}`);
  }), e2.forEach(({ label: e3, min: a, max: o }) => {
    t += `@media (min-width:${a}px) and (max-width:${o}px){` + r.map((t2) => `${n} .${e3}-${t2}`).join("") + i.map((t2, n2) => `.w-grid.${e3}-columns${n2 + 1}{grid-template-columns:repeat(${n2 + 1},1fr);}`).join("") + i.map((t2, n2) => `.w-flex.${e3}-gap${n2 + 1},.w-grid.${e3}-gap${n2 + 1}{gap:calc(${n2 + 1} * var(--w-base-increment));}`).join("") + `.w-flex.${e3}-gap0,.w-flex.${e3}-gap0{gap:0}}`;
  }), e2.forEach(({ label: e3, max: a }) => {
    e3 !== "xl" && (t += `@media (max-width:${a}px){` + r.map((t2) => `${n} .${e3}d-${t2}`).join("") + i.map((t2, n2) => `.w-grid.${e3}d-columns${n2 + 1}{grid-template-columns:repeat(${n2 + 1},1fr);}`).join("") + i.map((t2, n2) => `.w-flex.${e3}d-gap${n2 + 1},.w-grid.${e3}d-gap${n2 + 1}{gap:calc(${n2 + 1} * var(--w-base-increment));}`).join("") + `.w-flex.${e3}d-gap0,.w-flex.${e3}d-gap0{gap:0}}`);
  }), t;
}, ke = (e2) => {
  let t = window.innerWidth, n = Te.values.slice(0);
  n.push(t), n.sort((e3, t2) => e3 - t2);
  let r = Te.keys[n.indexOf(t)] || "xl";
  r !== Ee && (Ee = r, e2.breakpoint = {
    name: r,
    xs: r === "xs",
    sm: r === "sm",
    md: r === "md",
    lg: r === "lg",
    xl: r === "xl",
    width: t
  }), e2.breakpoint.width = window.innerWidth;
}, W = (e2) => {
  let { config: t } = e2;
  if (Te = {
    keys: Object.keys(t.breakpoints),
    values: Object.values(t.breakpoints)
  }, !document.getElementById("wave-ui-styles")) {
    let e3 = document.createElement("style");
    e3.id = "wave-ui-styles", e3.innerHTML = je(t);
    let n = document.head.querySelectorAll('style,link[rel="stylesheet"]');
    if (t.css.prependCss) {
      let t2 = n[0];
      t2 ? t2.before(e3) : document.head.prepend(e3);
    } else {
      let t2 = n[n.length - 1];
      t2 ? t2.after(e3) : document.head.appendChild(e3);
    }
  }
  ke(e2), window.addEventListener("resize", () => ke(e2));
}, Ae = (e2, t, n) => {
  if (!document.getElementById("wave-ui-palette")) {
    let e3 = document.createElement("style");
    e3.id = "wave-ui-palette", e3.innerHTML = De(t);
    let n2 = document.head.querySelectorAll('style,link[rel="stylesheet"]')[0];
    n2 ? n2.before(e3) : document.head.appendChild(e3);
  }
  if (!document.getElementById("wave-ui-colors")) {
    let t2 = document.createElement("style");
    t2.id = "wave-ui-colors", t2.innerHTML = Oe(e2, n);
    let r = document.head.querySelectorAll('style,link[rel="stylesheet"]')[0];
    r ? r.before(t2) : document.head.appendChild(t2);
  }
}, je = (e2) => {
  let t = Object.entries(e2.breakpoints), n = t.map(([e3, n2], r2) => {
    let [, i2 = 0] = t[r2 - 1] || [];
    return {
      label: e3,
      min: i2 ? i2 + 1 : 0,
      max: n2
    };
  }), r = getComputedStyle(document.documentElement);
  we.cssScope = (r.getPropertyValue("--w-css-scope") || ".w-app").trim() || ".w-app", we.baseIncrement = parseInt(r.getPropertyValue("--w-base-increment"), 10);
  let i = "";
  return i += H(n, e2.css.grid), e2.css.breakpointLayoutClasses && (i += U(n)), i;
}, Me = ["innerHTML"];
function Ne(t, r, a, u, d, p2) {
  let m = resolveComponent("w-alert");
  return openBlock(), createBlock(Teleport, { to: ".w-app" }, [createVNode(TransitionGroup, {
    class: normalizeClass(["w-notification-manager", { "w-notification-manager--left": p2.conf.align === "left" }]),
    tag: "div",
    name: p2.transition,
    appear: ""
  }, {
    default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(p2.notifications, (t2) => (openBlock(), createElementBlock(Fragment, null, [t2._value ? (openBlock(), createBlock(m, mergeProps({
      class: "white--bg",
      key: t2._uid,
      modelValue: t2._value,
      "onUpdate:modelValue": (e2) => t2._value = e2,
      onClose: t2.dismiss
    }, { ref_for: true }, p2.notifProps(t2)), {
      default: withCtx(() => [createBaseVNode("div", { innerHTML: t2.message }, null, 8, Me)]),
      _: 2
    }, 1040, [
      "modelValue",
      "onUpdate:modelValue",
      "onClose"
    ])) : createCommentVNode("", true)], 64))), 256))]),
    _: 1
  }, 8, ["class", "name"])]);
}
var G = (e2, t) => {
  let n = e2.__vccOpts || e2;
  for (let [e3, r] of t) n[e3] = r;
  return n;
}, Pe = /* @__PURE__ */ G({
  name: "w-notification-manager",
  computed: {
    conf() {
      return this.$waveui.config.notificationManager;
    },
    notifications() {
      var _a3;
      return (_a3 = this.$waveui._notificationManager) == null ? void 0 : _a3.notifications;
    },
    transition() {
      return this.conf.transition ? this.conf.transition.replace("default", `slide-${this.conf.align === "left" ? "right" : "left"}`) : "";
    }
  },
  methods: { notifProps(e2) {
    let { _value: t, _uid: n, message: r, timeout: i, ...a } = e2;
    return a.dismiss && (a.dismiss = true), a;
  } }
}, [["render", Ne]]), Fe = (_a = class {
  constructor() {
    __publicField(this, "notifications");
    __publicField(this, "_uid");
    __publicField(this, "_notificationDefaults");
    if (__privateGet(_a, _e2)) return __privateGet(_a, _e2);
    this.notifications = [], this._uid = 0, this._notificationDefaults = {
      _uid: 0,
      _value: true,
      message: "",
      timeout: 4e3,
      dismiss: true
    }, __privateSet(_a, _e2, this);
  }
  notify(...e2) {
    let t = {
      ...this._notificationDefaults,
      _uid: this._uid++
    };
    if (typeof e2[0] == "object") t = {
      ...t,
      ...e2[0]
    };
    else {
      let [n, r, i] = e2;
      t = {
        ...t,
        message: n || "",
        [r === void 0 ? "info" : r]: true,
        timeout: i || i === 0 ? parseFloat(i) : 4e3
      };
    }
    t.dismiss && (t.dismiss = () => this.dismiss(t._uid)), this.notifications.push(t), ~~t.timeout !== 0 && setTimeout(() => this.dismiss(t._uid), t.timeout);
  }
  dismiss(e2) {
    this.notifications = this.notifications.filter((t) => t._uid !== e2);
  }
}, _e2 = new WeakMap(), __privateAdd(_a, _e2), _a), Ie = (e2) => {
  let t = document.createElement("div");
  document.body.appendChild(t);
  let n = h(Pe);
  n.appContext = e2._context, render(n, t), t.remove();
};
function Le(e2, t, n = {}) {
  var _a3, _b, _c;
  if (typeof window > "u" || typeof document > "u" || !(e2 == null ? void 0 : e2.ownerDocument) || n.disabled || ((_b = (_a3 = window.matchMedia) == null ? void 0 : _a3.call(window, "(prefers-reduced-motion: reduce)")) == null ? void 0 : _b.matches)) return;
  let r = typeof t.clientX == "number" ? t.clientX : null, i = typeof t.clientY == "number" ? t.clientY : null;
  if ((r == null || i == null) && ((_c = t.touches) == null ? void 0 : _c.length) && (r = t.touches[0].clientX, i = t.touches[0].clientY), r == null || i == null) return;
  let a = e2.getBoundingClientRect(), o = n.sizeRect || a, s = Math.max(o.width, o.height), c = Math.max(s * 2.5, 48), l = r - a.left - c / 2, u = i - a.top - c / 2, d = document.createElement("span");
  d.className = "w-ripple__ink-container", d.setAttribute("aria-hidden", "true");
  let f = document.createElement("span");
  f.className = "w-ripple__ink", f.style.width = `${c}px`, f.style.height = `${c}px`, f.style.left = `${l}px`, f.style.top = `${u}px`, d.appendChild(f), e2.appendChild(d);
  let p2 = () => {
    f.removeEventListener("animationend", p2), d.remove();
  };
  f.addEventListener("animationend", p2, { once: true }), window.setTimeout(() => {
    d.parentNode === e2 && d.remove();
  }, 600);
}
function Re(e2) {
  let t = e2 == null ? void 0 : e2.$waveui;
  return t && typeof t == "object" ? t : { config: { ripple: true } };
}
function ze(e2, t) {
  var _a3;
  return typeof e2 == "boolean" ? e2 : ((_a3 = t == null ? void 0 : t.config) == null ? void 0 : _a3.ripple) !== false;
}
function Be(e2) {
  let t = e2.value;
  return !!(t === false || t && typeof t == "object" && t.disabled);
}
function Ve(e2, t) {
  if (Be(e2)) return false;
  let n = Re(t);
  return e2.value === true ? ze(true, n) : ze(void 0, n);
}
var He = {
  mounted(e2, t) {
    e2.classList.add("w-ripple"), e2.__waveRippleLastBinding = t;
    let n = (t2) => {
      if (typeof t2.button == "number" && t2.button !== 0) return;
      let n2 = e2.__waveRippleLastBinding;
      Ve(n2, n2 == null ? void 0 : n2.instance) && Le(e2, t2);
    };
    e2.__waveRippleHandler = n, e2.addEventListener("pointerdown", n);
  },
  updated(e2, t) {
    e2.__waveRippleLastBinding = t;
  },
  unmounted(e2) {
    e2.removeEventListener("pointerdown", e2.__waveRippleHandler), delete e2.__waveRippleHandler, delete e2.__waveRippleLastBinding;
  }
}, Ue = /* @__PURE__ */ new Set(["w-menu", "w-tooltip"]);
function K(e2, t) {
  let n = e2;
  for (; n; ) {
    if (t(n)) return n;
    n = n.parent;
  }
  return null;
}
function We(e2) {
  var _a3, _b, _c;
  return ((_a3 = e2 == null ? void 0 : e2.type) == null ? void 0 : _a3.name) ?? ((_c = (_b = e2 == null ? void 0 : e2.proxy) == null ? void 0 : _b.$options) == null ? void 0 : _c.name);
}
function Ge(e2) {
  var _a3, _b, _c;
  return !!(((_a3 = e2 == null ? void 0 : e2.type) == null ? void 0 : _a3.focusable) || ((_c = (_b = e2 == null ? void 0 : e2.proxy) == null ? void 0 : _b.$options) == null ? void 0 : _c.focusable));
}
function Ke(e2) {
  return Ue.has(We(e2));
}
function qe(e2, t, n) {
  return K(t == null ? void 0 : t.component, n) || K(e2 == null ? void 0 : e2.component, n);
}
function Je(e2) {
  var _a3;
  return ((_a3 = K(e2 == null ? void 0 : e2.parent, Ke)) == null ? void 0 : _a3.proxy) ?? null;
}
function Ye(e2, t) {
  var _a3;
  return ((_a3 = qe(e2, t, Ke)) == null ? void 0 : _a3.proxy) ?? null;
}
function Xe(e2, t) {
  return qe(e2, t, Ge);
}
function Ze(e2, t) {
  var _a3, _b;
  let n = ((_a3 = e2 == null ? void 0 : e2.exposed) == null ? void 0 : _a3.focus) ?? ((_b = e2 == null ? void 0 : e2.proxy) == null ? void 0 : _b.focus);
  typeof n == "function" ? n() : q(t);
}
function Qe(e2, t, n) {
  e2.__waveUiDetachable = t, t.registerAutofocus({
    el: e2,
    focus: n
  });
}
function $e(e2) {
  var _a3;
  (_a3 = e2.__waveUiDetachable) == null ? void 0 : _a3.unregisterAutofocus(e2), delete e2.__waveUiDetachable;
}
function et(e2, t, n) {
  let r = Xe(t, n), i = () => Ze(r, e2), a = Ye(t, n);
  a ? Qe(e2, a, i) : nextTick(i);
}
function q(e2) {
  var _a3;
  (_a3 = e2 == null ? void 0 : e2.focus) == null ? void 0 : _a3.call(e2);
}
function tt(e2) {
  return !(e2.isDisabled || e2.isReadonly);
}
var nt = {
  mounted(e2, t, n, r) {
    Xe(n, r) || et(e2, n, r);
  },
  unmounted(e2) {
    $e(e2);
  }
};
function rt(e2) {
  var _a3;
  return !!((_a3 = e2 == null ? void 0 : e2.dirs) == null ? void 0 : _a3.some((e3) => e3.dir === nt));
}
function it(e2) {
  let t = e2 == null ? void 0 : e2.vnode;
  if (!rt(t)) return;
  let n = e2 == null ? void 0 : e2.proxy, r = t.el ?? (n == null ? void 0 : n.$el);
  if (!r) return;
  let i = () => {
    var _a3;
    return (_a3 = n == null ? void 0 : n.focus) == null ? void 0 : _a3.call(n);
  }, a = Je(e2);
  a ? Qe(r, a, i) : i();
}
var J = {
  mounted() {
    it(getCurrentInstance());
  },
  unmounted() {
    $e(this.$el);
  }
};
function at() {
  let e2 = null;
  onMounted(() => {
    var _a3, _b;
    let t = getCurrentInstance();
    e2 = ((_a3 = t == null ? void 0 : t.vnode) == null ? void 0 : _a3.el) ?? ((_b = t == null ? void 0 : t.proxy) == null ? void 0 : _b.$el), it(t);
  }), onUnmounted(() => {
    e2 && $e(e2);
  });
}
var ot = false, st = (e2) => {
  let t = window.matchMedia("(prefers-color-scheme: dark)");
  e2.preferredTheme = t.matches ? "dark" : "light", e2.switchTheme(e2.preferredTheme), t.addEventListener("change", (t2) => {
    e2.preferredTheme = t2.matches ? "dark" : "light", e2.switchTheme(e2.preferredTheme);
  });
}, ct = (e2, t) => {
  var _a3, _b;
  for (let n in t) if ((_a3 = e2.props) == null ? void 0 : _a3[n]) e2.props[n].default = t[n];
  else {
    let r = false;
    if (Array.isArray(e2.mixins) && e2.mixins.length) {
      for (let i of e2.mixins) if ((_b = i == null ? void 0 : i.props) == null ? void 0 : _b[n]) {
        i.props[n].default = t[n], r = true;
        break;
      }
      r || fe(`Attempting to set a preset on a prop that doesn't exist: \`${e2.name}.${n}\`.`);
    }
  }
}, lt = class e {
  constructor(e2, t = {}) {
    __publicField(this, "$waveui", {
      breakpoint: {
        name: "",
        xs: false,
        sm: false,
        md: false,
        lg: false,
        xl: false,
        width: null
      },
      config: {},
      colors: {},
      preferredTheme: null,
      theme: null,
      _notificationManager: null,
      notify(...e2) {
        this._notificationManager.notify(...e2);
      },
      switchTheme(e2) {
        var _a3, _b;
        this.theme !== e2 && ((_b = (_a3 = document.head.querySelector("#wave-ui-colors")) == null ? void 0 : _a3.remove) == null ? void 0 : _b.call(_a3)), this.theme = e2, document.documentElement.setAttribute("data-theme", e2);
        let t = this.config.colors[this.theme];
        Ae(t, V, this.config.css.colorShadeCssVariables), this.colors = z(t, V);
      },
      setAppClasses(...e2) {
        let t = document.querySelector(".w-app");
        t && (t.className = "w-app", e2.length && e2[0] && t.classList.add(...e2));
      },
      getSSRStyles(e2) {
        var _a3;
        let t = De(V), { colorShadeCssVariables: n } = this.config.css;
        return e2 ? {
          theme: e2,
          palette: t,
          colors: Oe(this.config.colors[e2], n)
        } : {
          theme: this.theme || ((_a3 = this.config) == null ? void 0 : _a3.theme) || "light",
          palette: t,
          colors: Oe(this.config.colors.light, n, '[data-theme="light"]') + Oe(this.config.colors.dark, n, '[data-theme="dark"]')
        };
      }
    });
    if (e2.config.globalProperties.$waveui) return;
    if (this.$waveui._notificationManager = new Fe(), t.theme || (t.theme = "light"), t.colors) {
      let e3 = { ...t.colors };
      t.colors.light || (t.colors.light = e3), t.colors.dark || (t.colors.dark = e3), t.colors = {
        light: t.colors.light,
        dark: t.colors.dark
      };
    }
    let { components: n, ...r } = t;
    r = this.$waveui.config = de(r), r.css.colorShades && pe(r);
    let i = /* @__PURE__ */ reactive(this.$waveui);
    e2.config.globalProperties.$waveui = i, e2.provide("$waveui", i), r.theme !== "auto" && (this.$waveui.theme = r.theme, this.$waveui.colors = z(r.colors[r.theme], V));
  }
  static resolveInitialTheme(e2 = "waveui-theme") {
    if (typeof window > "u") return "light";
    try {
      let t = localStorage.getItem(e2);
      if (t === "light" || t === "dark") return t;
    } catch {
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  static getThemeInitScript(e2 = "waveui-theme") {
    return `(function(){try{var t=localStorage.getItem(${JSON.stringify(e2)});if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);return}}catch(e){}if(window.matchMedia('(prefers-color-scheme:dark)').matches)document.documentElement.setAttribute('data-theme','dark')})()`;
  }
  static install(t, n = {}) {
    var _a3;
    t.directive("focus", nt), t.directive("scroll", { mounted: (e2, t2) => {
      let n2 = (r2) => {
        t2.value(r2, e2) && window.removeEventListener("scroll", n2);
      };
      window.addEventListener("scroll", n2);
    } }), t.directive("waveRipple", He);
    let { components: r = {} } = n || {};
    for (let e2 in r) {
      let i = r[e2];
      ((_a3 = n.presets) == null ? void 0 : _a3[i.name]) && ct(i, n.presets[i.name]), t.component(i.name, i);
    }
    t.mixin({ beforeMount() {
      if (!ot) {
        ot = true;
        let e2 = inject("$waveui"), { config: n2 } = e2, r2 = document.querySelector(n2.on) || document.body;
        if (r2.classList.add("w-app"), n2.css.appClasses) {
          let e3 = typeof n2.css.appClasses == "string" ? n2.css.appClasses.split(" ").filter((e4) => e4) : n2.css.appClasses;
          e3.length && r2.classList.add(...e3);
        }
        if (n2.theme === "auto") st(e2);
        else {
          let t2 = document.documentElement.getAttribute("data-theme");
          e2.switchTheme(t2 === "light" || t2 === "dark" ? t2 : n2.theme);
        }
        W(e2), Ie(t), t._context.mixins.find((e3) => e3.mounted && (e3.mounted = void 0));
      }
    } }), new e(t, n);
  }
}, Y = (e2 = {}) => (typeof e2 == "string" ? e2 = { [e2]: true } : Array.isArray(e2) && (e2 = { [e2.join(" ")]: true }), e2), X = {
  inject: { $waveui: {
    from: "$waveui",
    default: () => ({ config: { ripple: true } })
  } },
  props: { noRipple: {
    type: Boolean,
    default: void 0
  } },
  computed: { rippleActive() {
    return ze(!this.noRipple && void 0, this.$waveui);
  } },
  methods: { onRipple(e2, t, n) {
    var _a3, _b, _c;
    if (!this.rippleActive || !e2) return;
    let r = t ?? e2.currentTarget;
    if (!(r == null ? void 0 : r.getBoundingClientRect)) {
      let t2 = e2.target;
      r = ((_b = (_a3 = (t2 == null ? void 0 : t2.nodeType) === 1 ? t2 : t2 == null ? void 0 : t2.parentElement) == null ? void 0 : _a3.closest) == null ? void 0 : _b.call(_a3, ".w-ripple")) ?? null;
    }
    !(r == null ? void 0 : r.getBoundingClientRect) && this.$el instanceof Element && ((_c = this.$el.classList) == null ? void 0 : _c.contains("w-ripple")) && (r = this.$el), (r == null ? void 0 : r.getBoundingClientRect) && Le(r, e2, n);
  } }
}, ut = { class: "w-accordion__item-content" };
function dt(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("div", ut, [renderSlot(e2.$slots, "default")]);
}
var ft = /* @__PURE__ */ G({
  name: "accordion-content",
  props: { item: {
    type: Object,
    default: () => ({})
  } }
}, [["render", dt]]), pt = ["aria-expanded"], mt = ["tabindex"], ht = ["innerHTML"], gt = ["innerHTML"], _t = ["innerHTML"], vt = ["innerHTML"], yt = ["innerHTML"];
function bt(e2, n, r, i, a, u) {
  let d = resolveComponent("w-button"), p2 = resolveComponent("accordion-content"), m = resolveComponent("w-transition-expand");
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["w-accordion__item", u.itemClasses]),
    "aria-expanded": u.accordionItem._expanded ? "true" : "false"
  }, [createBaseVNode("div", {
    class: normalizeClass(["w-accordion__item-title", u.accordionTitleClasses]),
    onClick: n[4] || (n[4] = (e3) => !u.accordionItem._disabled && u.toggleItem(u.accordionItem, e3)),
    onPointerdown: n[5] || (n[5] = (...e3) => u.onAccordionTitlePointerDown && u.onAccordionTitlePointerDown(...e3)),
    onFocus: n[6] || (n[6] = (t) => e2.$emit("focus", u.accordionItem)),
    onKeypress: n[7] || (n[7] = withKeys((e3) => !u.accordionItem._disabled && u.toggleItem(u.accordionItem, e3), ["enter"])),
    tabindex: !u.accordionItem._disabled && 0
  }, [
    u.options.expandIcon && !u.options.expandIconRight ? (openBlock(), createBlock(d, {
      key: 0,
      class: normalizeClass(["w-accordion__expand-icon", {
        "w-accordion__expand-icon--expanded": u.accordionItem._expanded,
        "w-accordion__expand-icon--rotate90": u.options.expandIconRotate90
      }]),
      icon: u.accordionItem._expanded && u.options.collapseIcon || u.options.expandIcon,
      "icon-props": u.options.expandIconProps,
      disabled: u.accordionItem._disabled || null,
      tabindex: -1,
      text: "",
      onKeypress: n[0] || (n[0] = withModifiers(() => {
      }, ["stop"])),
      onClick: n[1] || (n[1] = withModifiers((e3) => !u.accordionItem._disabled && u.toggleItem(u.accordionItem, e3), ["stop"]))
    }, null, 8, [
      "icon",
      "icon-props",
      "disabled",
      "class"
    ])) : createCommentVNode("", true),
    renderSlot(e2.$slots, "title", {
      item: u.getOriginalItem(u.accordionItem),
      expanded: u.accordionItem._expanded,
      index: u.accordionItem._index + 1
    }, () => [createBaseVNode("div", {
      class: "grow",
      innerHTML: u.accordionItem[u.options.itemTitleKey]
    }, null, 8, ht)]),
    u.options.expandIcon && u.options.expandIconRight ? (openBlock(), createBlock(d, {
      key: 1,
      class: normalizeClass(["w-accordion__expand-icon", {
        "w-accordion__expand-icon--expanded": u.accordionItem._expanded,
        "w-accordion__expand-icon--rotate90": u.options.expandIconRotate90
      }]),
      icon: u.accordionItem._expanded && u.options.collapseIcon || u.options.expandIcon,
      text: "",
      onKeypress: n[2] || (n[2] = withModifiers(() => {
      }, ["stop"])),
      onClick: n[3] || (n[3] = withModifiers((e3) => !u.accordionItem._disabled && u.toggleItem(u.accordionItem, e3), ["stop"]))
    }, null, 8, ["icon", "class"])) : createCommentVNode("", true)
  ], 42, mt), u.options.keepInDom ? (openBlock(), createBlock(m, {
    key: 0,
    y: "",
    onAfterLeave: n[8] || (n[8] = (e3) => u.onEndOfCollapse(u.accordionItem)),
    duration: u.options.duration
  }, {
    default: withCtx(() => [withDirectives(createVNode(p2, {
      item: u.accordionItem,
      class: normalizeClass(u.contentClasses)
    }, {
      default: withCtx(() => [e2.$slots.content ? renderSlot(e2.$slots, "content", {
        item: u.getOriginalItem(u.accordionItem),
        expanded: u.accordionItem._expanded,
        index: u.accordionItem._index + 1
      }, () => [createBaseVNode("div", { innerHTML: u.accordionItem[u.options.itemContentKey] }, null, 8, gt)], void 0, 0) : renderSlot(e2.$slots, "default", {
        item: u.getOriginalItem(u.accordionItem),
        expanded: u.accordionItem._expanded,
        index: u.accordionItem._index + 1
      }, () => [createBaseVNode("div", { innerHTML: u.accordionItem[u.options.itemContentKey] }, null, 8, _t)], void 0, 1)]),
      _: 3
    }, 8, ["item", "class"]), [[vShow, u.accordionItem._expanded]])]),
    _: 3
  }, 8, ["duration"])) : (openBlock(), createBlock(m, {
    key: 1,
    y: "",
    onAfterLeave: n[9] || (n[9] = (e3) => u.onEndOfCollapse(u.accordionItem)),
    duration: u.options.duration
  }, {
    default: withCtx(() => [(openBlock(), createBlock(KeepAlive, { exclude: u.options.keepAlive ? "" : "accordion-content" }, [u.accordionItem._expanded ? (openBlock(), createBlock(p2, {
      key: u.accordionItem._cuid,
      item: u.accordionItem,
      class: normalizeClass(u.contentClasses)
    }, {
      default: withCtx(() => [e2.$slots.content ? renderSlot(e2.$slots, "content", {
        item: u.getOriginalItem(u.accordionItem),
        expanded: u.accordionItem._expanded,
        index: u.accordionItem._index + 1
      }, () => [createBaseVNode("div", { innerHTML: u.accordionItem[u.options.itemContentKey] }, null, 8, vt)], void 0, 0) : renderSlot(e2.$slots, "default", {
        item: u.getOriginalItem(u.accordionItem),
        expanded: u.accordionItem._expanded,
        index: u.accordionItem._index + 1
      }, () => [createBaseVNode("div", { innerHTML: u.accordionItem[u.options.itemContentKey] }, null, 8, yt)], void 0, 1)]),
      _: 3
    }, 8, ["item", "class"])) : createCommentVNode("", true)], 1032, ["exclude"]))]),
    _: 3
  }, 8, ["duration"]))], 10, pt);
}
var xt = /* @__PURE__ */ G({
  name: "w-accordion-item",
  focusable: true,
  expose: ["focus"],
  mixins: [X, J],
  setup() {
    return { accordionItemUid: useId() };
  },
  components: { AccordionContent: ft },
  props: {
    title: { type: String },
    content: { type: String },
    expanded: { type: Boolean },
    disabled: { type: Boolean }
  },
  inject: {
    options: { from: "options" },
    titleClasses: { from: "titleClasses" },
    contentClasses: { from: "contentClasses" },
    expandedClass: { from: "expandedClass" },
    onItemToggle: { from: "onItemToggle" },
    onEndOfCollapse: { from: "onEndOfCollapse" },
    getOriginalItem: { from: "getOriginalItem" },
    getAccordionItem: { from: "getAccordionItem" },
    registerItem: { from: "registerItem" },
    unregisterItem: { from: "unregisterItem" },
    getAccordionNoRipple: {
      from: "getAccordionNoRipple",
      default: () => void 0
    }
  },
  emits: ["focus"],
  computed: {
    rippleActive() {
      var _a3;
      let e2;
      if (typeof this.noRipple == "boolean") e2 = this.noRipple;
      else {
        let t = (_a3 = this.getAccordionNoRipple) == null ? void 0 : _a3.call(this);
        e2 = typeof t == "boolean" ? t : void 0;
      }
      return ze(!e2 && void 0, this.$waveui);
    },
    accordionTitleClasses() {
      return {
        ...this.titleClasses,
        "w-ripple": this.rippleActive
      };
    },
    accordionItem: {
      get() {
        return this.getAccordionItem(this.accordionItemUid);
      },
      set() {
      }
    },
    itemClasses() {
      return {
        "w-accordion__item--expanded": this.accordionItem._expanded,
        "w-accordion__item--disabled": this.accordionItem._disabled,
        [this.accordionItem[this.options.itemColorKey]]: this.accordionItem[this.options.itemColorKey],
        [this.expandedClass]: this.accordionItem._expanded
      };
    }
  },
  methods: {
    focus() {
      this.accordionItem._disabled || q(this.$el.querySelector(".w-accordion__item-title"));
    },
    onAccordionTitlePointerDown(e2) {
      var _a3, _b;
      this.accordionItem._disabled || ((_b = (_a3 = e2.target).closest) == null ? void 0 : _b.call(_a3, ".w-accordion__expand-icon")) || this.onRipple(e2);
    },
    toggleItem(e2, t) {
      e2._expanded = !e2._expanded, this.onItemToggle(e2), t.target.blur(), setTimeout(() => t.target.focus(), 300);
    }
  },
  created() {
    this.registerItem({
      _cuid: this.accordionItemUid,
      _index: 0,
      _expanded: this.expanded,
      _disabled: this.disabled,
      title: this.title,
      content: this.content
    });
  },
  beforeUnmount() {
    this.unregisterItem(this.accordionItemUid);
  }
}, [["render", bt]]);
function St(t, n, r, i, a, l) {
  let u = resolveComponent("w-accordion-item");
  return openBlock(), createElementBlock("div", { class: normalizeClass(["w-accordion", l.accordionClasses]) }, [l.accordionItemsProvided ? renderSlot(t.$slots, "default", {}, void 0, void 0, 0) : (r.items || []).length ? (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(r.items.length ? r.items : t.accordionItems, (e2, r2) => (openBlock(), createBlock(u, {
    key: r2,
    class: normalizeClass(l.itemClasses),
    title: e2.title,
    content: e2.content,
    expanded: e2.expanded || e2._expanded,
    disabled: e2.disabled || e2._disabled,
    onFocus: n[0] || (n[0] = (e3) => t.$emit("focus", e3))
  }, {
    title: withCtx(({ item: e3, expanded: n2, index: r3 }) => [t.$slots[`item-title.${e3.id || r3}`] ? renderSlot(t.$slots, `item-title.${e3.id || r3}`, {
      item: e3,
      expanded: n2,
      index: r3
    }, void 0, void 0, 0) : renderSlot(t.$slots, "item-title", {
      item: e3,
      expanded: n2,
      index: r3
    }, void 0, void 0, 1)]),
    content: withCtx(({ item: e3, expanded: n2, index: r3 }) => [t.$slots[`item-content.${e3.id || r3}`] ? renderSlot(t.$slots, `item-content.${e3.id || r3}`, {
      item: e3,
      expanded: n2,
      index: r3
    }, void 0, void 0, 0) : renderSlot(t.$slots, "item-content", {
      item: e3,
      expanded: n2,
      index: r3
    }, void 0, void 0, 1)]),
    _: 2
  }, 1032, [
    "class",
    "title",
    "content",
    "expanded",
    "disabled"
  ]))), 128)) : createCommentVNode("", true)], 2);
}
var Ct = /* @__PURE__ */ G({
  name: "w-accordion",
  mixins: [X],
  props: {
    modelValue: { type: Array },
    color: { type: String },
    bgColor: { type: String },
    items: { type: [Array, Number] },
    itemColorKey: {
      type: String,
      default: "color"
    },
    itemTitleKey: {
      type: String,
      default: "title"
    },
    itemContentKey: {
      type: String,
      default: "content"
    },
    itemClass: { type: [
      String,
      Array,
      Object
    ] },
    titleClass: { type: [
      String,
      Array,
      Object
    ] },
    contentClass: { type: [
      String,
      Array,
      Object
    ] },
    expandedClass: { type: [
      String,
      Array,
      Object
    ] },
    expandIcon: {
      type: [String, Boolean],
      default: "wi-triangle-down"
    },
    expandIconRight: { type: Boolean },
    expandIconRotate90: { type: Boolean },
    expandIconProps: {
      type: Object,
      default: () => ({})
    },
    expandSingle: { type: Boolean },
    collapseIcon: { type: String },
    shadow: { type: Boolean },
    duration: {
      type: Number,
      default: 250
    },
    dark: { type: Boolean },
    light: { type: Boolean },
    keepAlive: {
      type: Boolean,
      default: true
    },
    keepInDom: {
      type: Boolean,
      default: false
    }
  },
  components: { WAccordionItem: xt },
  emits: [
    "input",
    "update:modelValue",
    "focus",
    "item-expand",
    "item-collapsed"
  ],
  provide() {
    return {
      titleClasses: computed(() => this.titleClasses),
      contentClasses: computed(() => this.contentClasses),
      expandedClass: computed(() => this.expandedClass),
      onItemToggle: this.onItemToggle,
      onEndOfCollapse: this.onEndOfCollapse,
      getOriginalItem: this.getOriginalItem,
      options: this.$props,
      registerItem: this.registerItem,
      unregisterItem: this.unregisterItem,
      getAccordionItem: this.getAccordionItem,
      getAccordionNoRipple: () => this.noRipple
    };
  },
  data: () => ({ accordionItems: [] }),
  computed: {
    accordionItemsById() {
      return this.accordionItems.reduce((e2, t) => (e2[t._cuid] = t, e2), {});
    },
    accordionItemsProvided() {
      var _a3, _b;
      let e2 = ((_b = (_a3 = this.$slots).default) == null ? void 0 : _b.call(_a3)) || [];
      return this.hasAccordionItemVNodes(e2);
    },
    accordionClasses() {
      return {
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor,
        "w-accordion--dark": this.dark,
        "w-accordion--light": this.light,
        "w-accordion--shadow": this.shadow,
        "w-accordion--no-icon": !this.expandIcon && !this.collapseIcon,
        "w-accordion--icon-right": this.expandIcon && this.expandIconRight,
        "w-accordion--rotate-icon": this.expandIcon && !this.collapseIcon
      };
    },
    itemClasses() {
      let e2 = [this.itemClass];
      return this.expandedClass && e2.push(this.expandedClass), Y(e2);
    },
    titleClasses() {
      return Y(this.titleClass);
    },
    contentClasses() {
      return Y(this.contentClass);
    }
  },
  methods: {
    hasAccordionItemVNodes(t = []) {
      return t.some((t2) => {
        var _a3;
        return t2 ? t2.type === xt || ((_a3 = t2.type) == null ? void 0 : _a3.name) === "w-accordion-item" ? true : t2.type === Fragment && Array.isArray(t2.children) ? this.hasAccordionItemVNodes(t2.children) : false : false;
      });
    },
    getAccordionItem(e2) {
      return this.accordionItemsById[e2];
    },
    onItemToggle(e2) {
      this.expandSingle && this.accordionItems.forEach((t2) => t2._index !== e2._index && (t2._expanded = false));
      let t = this.accordionItems.map((e3) => e3._expanded || false);
      this.$emit("update:modelValue", t), this.$emit("input", t), this.$emit("item-expand", {
        item: e2,
        expanded: e2._expanded
      });
    },
    onEndOfCollapse(e2) {
      this.$emit("item-collapsed", {
        item: e2,
        expanded: e2._expanded
      });
    },
    getOriginalItem(e2) {
      var _a3;
      return ((_a3 = this.items) == null ? void 0 : _a3[e2._index]) || e2;
    },
    registerItem(e2) {
      var _a3, _b;
      e2._index = this.accordionItems.length, e2 = Object.assign(e2, (_a3 = this.items) == null ? void 0 : _a3[e2._index]), e2._expanded = ((_b = this.modelValue) == null ? void 0 : _b[e2._index]) ?? false, e2._disabled = !!e2._disabled, this.accordionItems.push(e2);
    },
    unregisterItem(e2) {
      var _a3;
      let t = (_a3 = this.getAccordionItem(e2)) == null ? void 0 : _a3._index;
      t !== void 0 && this.accordionItems.splice(t, 1);
    }
  },
  created() {
    isNaN(this.items) || R("Since version 3.17.3, the w-accordion `items` prop can no longer be a Number.\n        Please use the w-accordion-item component instead for advanced custom rendering.\n        https://antoniandre.github.io/wave-ui/w-accordion#w-accordion-item");
  },
  unmounted() {
    this.accordionItems = [];
  },
  watch: { modelValue(e2) {
    if (this.expandSingle) {
      let t = e2.findIndex((e3) => !!e3);
      t > -1 && (e2 = e2.fill(false, t + 1));
    }
    e2.forEach((e3, t) => (this.accordionItems[t] || {})._expanded = e3);
  } }
}, [["render", St]]), wt = ["role"], Tt = { class: "w-alert__content" };
function Et(t, n, r, i, a, u) {
  let f = resolveComponent("w-icon"), p2 = resolveComponent("w-button");
  return a.show ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: normalizeClass(["w-alert", u.classes]),
    role: u.ariaRole,
    "aria-atomic": "true"
  }, [u.type || r.icon || r.dismiss ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
    u.type || r.icon ? (openBlock(), createBlock(f, {
      key: 0,
      class: "w-alert__icon"
    }, {
      default: withCtx(() => [createTextVNode(toDisplayString(u.type ? u.typeIcon : r.icon), 1)]),
      _: 1
    })) : createCommentVNode("", true),
    createBaseVNode("div", Tt, [renderSlot(t.$slots, "default")]),
    r.dismiss ? (openBlock(), createBlock(p2, {
      key: 1,
      class: "w-alert__dismiss",
      onClick: n[0] || (n[0] = (e2) => {
        t.$emit("update:modelValue", a.show = false), t.$emit("input", false), t.$emit("close", false);
      }),
      "aria-label": "Dismiss",
      icon: "wi-cross",
      color: "inherit",
      sm: "",
      text: ""
    })) : createCommentVNode("", true)
  ], 64)) : renderSlot(t.$slots, "default", {}, void 0, void 0, 1)], 10, wt)) : createCommentVNode("", true);
}
var Dt = /* @__PURE__ */ G({
  name: "w-alert",
  props: {
    modelValue: { default: true },
    color: { type: String },
    bgColor: { type: String },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    round: { type: Boolean },
    icon: { type: String },
    iconOutside: { type: Boolean },
    plain: { type: Boolean },
    dismiss: { type: Boolean },
    bold: { type: Boolean },
    success: { type: Boolean },
    info: { type: Boolean },
    warning: { type: Boolean },
    error: { type: Boolean },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    border: { type: Boolean },
    borderLeft: { type: Boolean },
    borderRight: { type: Boolean },
    borderTop: { type: Boolean },
    borderBottom: { type: Boolean },
    outline: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "close"
  ],
  data() {
    return { show: this.modelValue };
  },
  computed: {
    typeIcon() {
      return this.type === "success" && "wi-check-circle" || this.type === "warning" && "wi-warning-circle" || this.type === "error" && "wi-cross-circle" || this.type === "info" && "wi-info-circle";
    },
    type() {
      return this.success && "success" || this.info && "info" || this.warning && "warning" || this.error && "error" || null;
    },
    ariaRole() {
      return this.error || this.warning ? "alert" : "status";
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    hasSingleBorder() {
      return this.borderLeft || this.borderRight || this.borderTop || this.borderBottom;
    },
    classes() {
      let e2 = this.bgColor || this.plain && this.type, t = this.color || !this.plain && this.type || !e2 && "primary";
      return {
        [`${e2}--bg w-alert--bg`]: e2,
        [t]: t,
        [`size--${this.presetSize}`]: this.presetSize,
        [`w-alert--${this.type}`]: this.type,
        "w-alert--has-icon": this.type || this.icon || this.dismiss,
        "w-alert--icon-outside": this.iconOutside,
        "w-alert--plain": this.type && this.plain,
        "w-alert--outline": this.outline,
        "w-alert--tile": this.tile,
        "w-alert--round": this.round,
        "w-alert--one-border": this.hasSingleBorder || this.iconOutside,
        "w-alert--border-left": this.borderLeft || this.iconOutside,
        "w-alert--border-right": this.borderRight,
        "w-alert--border-top": this.borderTop,
        "w-alert--border-bottom": this.borderBottom,
        "w-alert--border": this.border && !this.hasSingleBorder,
        "w-alert--shadow": this.shadow,
        "w-alert--bold": this.bold
      };
    }
  },
  watch: { modelValue(e2) {
    this.show = e2;
  } }
}, [["render", Et]]);
function Z() {
  return { waveUiUseId: useId() };
}
var Q = {
  inject: {
    formRegister: { default: null },
    formProps: { default: () => ({
      disabled: false,
      readonly: false
    }) }
  },
  props: {
    id: { type: String },
    name: { type: String },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    required: { type: Boolean },
    tabindex: { type: String },
    validators: { type: Array },
    noBlurValidation: { type: Boolean }
  },
  data: () => ({ valid: null }),
  computed: {
    inputId() {
      let e2 = this.$options.name || "w-field";
      return this.id || `${e2}--${this.waveUiUseId}`;
    },
    inputName() {
      return this.name || `${this.$options.name}--${this.waveUiUseId}`;
    },
    isDisabled() {
      return this.disabled || this.formProps.disabled;
    },
    isReadonly() {
      return this.readonly || this.formProps.readonly;
    },
    validationColor() {
      return this.formProps.validationColor;
    },
    labelClasses() {
      return {
        [this.labelColor]: this.labelColor && this.valid !== false,
        [this.validationColor]: this.valid === false
      };
    }
  },
  methods: { validate() {
    this.$refs.formEl.validate(this);
  } }
}, $ = {
  mixins: [J],
  focusable: true,
  methods: { focus() {
    if (!tt(this)) return;
    let e2 = this.$options.focusTargetRef || "input", t = () => {
      let t2 = this.$refs[e2];
      return t2 && q(t2), !!t2;
    };
    t() || this.$nextTick(() => {
      t() || this.$nextTick(() => t());
    });
  } }
}, Ot = ["for"], kt = ["innerHTML"], At = ["innerHTML"], jt = [
  "id",
  "value",
  "name",
  "disabled",
  "readonly",
  "tabindex"
], Mt = ["for"], Nt = ["innerHTML"], Pt = ["innerHTML"], Ft = ["for"];
function It(t, n, r, i, a, u) {
  let p2 = resolveComponent("w-icon"), m = resolveComponent("w-button"), h2 = resolveComponent("w-list"), _ = resolveComponent("w-menu");
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: u.selectionValue,
    disabled: t.isDisabled,
    readonly: t.isReadonly,
    isFocused: t.isFocused,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[9] || (n[9] = (e2) => t.valid = e2),
    onReset: u.onReset,
    wrap: u.hasLabel && r.labelPosition !== "inside",
    class: u.classes,
    style: t.$attrs.style
  }), {
    default: withCtx(() => [
      r.labelPosition === "left" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-autocomplete__label w-autocomplete__label--left w-form-el-shakable", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, Ot)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
      createVNode(_, mergeProps({
        ref: "menu",
        modelValue: t.menuOpen,
        "onUpdate:modelValue": n[8] || (n[8] = (e2) => t.menuOpen = e2),
        onClose: u.onMenuClose,
        "menu-class": `w-autocomplete__menu${r.menuClass ? " " + r.menuClass : ""}`,
        transition: "slide-fade-down",
        "append-to": u.menuPropsComputed.appendTo,
        "align-left": "",
        custom: "",
        "min-width": "activator"
      }, u.menuPropsComputed), {
        content: withCtx(() => [createBaseVNode("div", {
          class: "w-autocomplete__list-wrap",
          ref: "listWrap",
          onMousedownCapture: n[4] || (n[4] = (e2) => t.menuIsBeingClicked = true),
          onMouseupCapture: n[5] || (n[5] = (...e2) => u.setEndOfMenuClick && u.setEndOfMenuClick(...e2)),
          onTouchstartCapture: n[6] || (n[6] = (e2) => t.menuIsBeingClicked = true),
          onTouchendCapture: n[7] || (n[7] = (...e2) => u.setEndOfMenuClick && u.setEndOfMenuClick(...e2))
        }, [
          u.filteredItems.length ? (openBlock(), createBlock(h2, {
            key: 0,
            class: "w-autocomplete__list",
            ref: "list",
            items: u.listItems,
            "model-value": null,
            "item-label-key": r.itemLabelKey,
            "item-value-key": r.itemValueKey,
            color: r.color,
            "selection-color": r.color,
            onItemSelect: u.onListItemSelect
          }, {
            item: withCtx(({ item: e2 }) => [renderSlot(t.$slots, "item", {
              item: e2,
              highlighted: t.highlightedItem === e2.uid
            }, () => [createBaseVNode("span", { innerHTML: e2[r.itemLabelKey] }, null, 8, Nt)])]),
            _: 3
          }, 8, [
            "items",
            "item-label-key",
            "item-value-key",
            "color",
            "selection-color",
            "onItemSelect"
          ])) : createCommentVNode("", true),
          u.filteredItems.length ? createCommentVNode("", true) : (openBlock(), createElementBlock("div", {
            key: 1,
            class: normalizeClass(["w-autocomplete__no-match", { "w-autocomplete__no-match--default": !t.$slots["no-match"] }])
          }, [renderSlot(t.$slots, "no-match", {}, () => [createBaseVNode("div", {
            class: "caption",
            innerHTML: r.noMatch ?? "No match."
          }, null, 8, Pt)])], 2)),
          t.$slots["extra-item"] ? (openBlock(), createElementBlock("div", {
            key: 2,
            class: normalizeClass(["w-autocomplete__extra-item", { highlighted: t.highlightedItem === "extra-item" }]),
            onClick: n[3] || (n[3] = withModifiers((...e2) => u.selectExtraItem && u.selectExtraItem(...e2), ["stop"]))
          }, [renderSlot(t.$slots, "extra-item")], 2)) : createCommentVNode("", true)
        ], 544)]),
        default: withCtx(() => [createBaseVNode("div", {
          class: normalizeClass(["w-autocomplete__input-wrap", u.inputWrapClasses]),
          onClick: n[2] || (n[2] = (e2) => !t.isDisabled && !t.isReadonly && u.onWrapClick())
        }, [
          renderSlot(t.$slots, "icon-left", {}, () => [r.innerIconLeft ? (openBlock(), createBlock(p2, {
            key: 0,
            class: "w-autocomplete__icon w-autocomplete__icon--inner-left",
            tag: "label",
            for: t.inputId,
            onClick: n[0] || (n[0] = withModifiers((e2) => t.$emit("click:inner-icon-left", e2), ["stop"]))
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(r.innerIconLeft), 1)]),
            _: 1
          }, 8, ["for"])) : createCommentVNode("", true)]),
          t.selection.length ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(t.selection, (e2, n2) => (openBlock(), createElementBlock("div", {
            class: "w-autocomplete__selection",
            key: e2.uid
          }, [renderSlot(t.$slots, "selection", {
            item: e2,
            unselect: () => u.unselectItem(n2)
          }, () => [createBaseVNode("span", { innerHTML: e2[r.itemLabelKey] }, null, 8, kt), createVNode(m, {
            onClick: withModifiers((e3) => u.unselectItem(n2), ["stop"]),
            icon: "wi-cross",
            xs: "",
            text: "",
            color: "currentColor"
          }, null, 8, ["onClick"])])]))), 128)) : createCommentVNode("", true),
          !t.selection.length && !t.keywords && r.placeholder && !u.showFloatingLabel ? (openBlock(), createElementBlock("div", {
            key: 1,
            class: "w-autocomplete__placeholder",
            innerHTML: r.placeholder
          }, null, 8, At)) : createCommentVNode("", true),
          createBaseVNode("input", mergeProps({
            class: "w-autocomplete__input",
            ref: "input",
            id: t.inputId,
            value: t.keywords,
            name: t.inputName,
            disabled: t.isDisabled || null,
            readonly: t.isReadonly || null,
            tabindex: t.tabindex || null
          }, toHandlers(u.inputEventListeners, true), u.inputAttrs), null, 16, jt),
          r.labelPosition === "inside" && u.showLabelInside ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
            key: 0,
            class: normalizeClass(["w-autocomplete__label w-autocomplete__label--inside w-form-el-shakable", t.labelClasses]),
            for: t.inputId
          }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, Mt)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
          renderSlot(t.$slots, "icon-right", {}, () => [r.innerIconRight ? (openBlock(), createBlock(p2, {
            key: 0,
            class: "w-autocomplete__icon w-autocomplete__icon--inner-right",
            tag: "label",
            for: t.inputId,
            onClick: n[1] || (n[1] = withModifiers((e2) => t.$emit("click:inner-icon-right", e2), ["stop"]))
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(r.innerIconRight), 1)]),
            _: 1
          }, 8, ["for"])) : createCommentVNode("", true)])
        ], 2)]),
        _: 3
      }, 16, [
        "modelValue",
        "onClose",
        "menu-class",
        "append-to"
      ]),
      r.labelPosition === "right" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-autocomplete__label w-autocomplete__label--right w-form-el-shakable", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, Ft)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
    ]),
    _: 3
  }, 16, [
    "valid",
    "onReset",
    "wrap",
    "class",
    "style"
  ]);
}
var Lt = /* @__PURE__ */ G({
  name: "w-autocomplete",
  expose: ["focus"],
  mixins: [Q, $],
  inheritAttrs: false,
  setup() {
    return Z();
  },
  props: {
    items: {
      type: Array,
      required: true
    },
    modelValue: { type: [
      String,
      Number,
      Array
    ] },
    placeholder: { type: String },
    label: { type: String },
    labelPosition: {
      type: String,
      default: "inside"
    },
    staticLabel: { type: Boolean },
    innerIconLeft: { type: String },
    innerIconRight: { type: String },
    openOnKeydown: { type: Boolean },
    multiple: { type: Boolean },
    allowDuplicates: { type: Boolean },
    noMatch: { type: String },
    itemValueKey: {
      type: String,
      default: "value"
    },
    itemLabelKey: {
      type: String,
      default: "label"
    },
    itemSearchableKey: {
      type: String,
      default: "searchable"
    },
    color: {
      type: String,
      default: "primary"
    },
    bgColor: { type: String },
    labelColor: {
      type: String,
      default: "primary"
    },
    outline: { type: Boolean },
    round: { type: Boolean },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    dark: { type: Boolean },
    light: { type: Boolean },
    fitToContent: { type: Boolean },
    menuClass: { type: String },
    menuProps: { type: Object }
  },
  emits: [
    "update:modelValue",
    "input",
    "focus",
    "blur",
    "keydown",
    "item-click",
    "item-select",
    "extra-item-select",
    "click:inner-icon-left",
    "click:inner-icon-right"
  ],
  data: () => ({
    keywords: "",
    selection: [],
    menuOpen: false,
    highlightedItem: null,
    isFocused: false,
    menuIsBeingClicked: false
  }),
  computed: {
    normalizedKeywords() {
      return this.normalize(this.keywords);
    },
    optimizedItemsForSearch() {
      return this.items.map((e2, t) => ({
        ...e2,
        uid: t,
        searchable: this.normalize(e2[this.itemSearchableKey] || e2[this.itemLabelKey] || "")
      }));
    },
    filteredItems() {
      let e2 = this.optimizedItemsForSearch, t = (e3) => !this.selection.find((t2) => t2.uid === e3.uid);
      return this.keywords ? e2 = e2.filter((e3) => e3.searchable.includes(this.normalizedKeywords) ? this.multiple && !this.allowDuplicates ? t(e3) : true : false) : this.multiple && !this.allowDuplicates && (e2 = e2.filter(t)), e2;
    },
    highlightedItemIndex() {
      return this.highlightedItem === null ? -1 : this.highlightedItem === "extra-item" ? this.filteredItems.length : this.filteredItems.findIndex((e2) => e2.uid === this.highlightedItem);
    },
    listItems() {
      return this.filteredItems.map((e2) => ({
        ...e2,
        class: this.highlightedItem === e2.uid ? "highlighted" : void 0
      }));
    },
    hasValue() {
      return this.selection.length > 0 || !!this.keywords;
    },
    hasLabel() {
      return !!(this.label || this.$slots.default);
    },
    showFloatingLabel() {
      return this.hasLabel && this.labelPosition === "inside" && !this.staticLabel;
    },
    showLabelInside() {
      return !this.staticLabel || !this.hasValue && !this.placeholder;
    },
    selectionValue() {
      return this.selection.length ? this.multiple ? this.selection.map((e2) => e2[this.itemValueKey]) : this.selection[0][this.itemValueKey] : null;
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    menuPropsComputed() {
      let { appendTo: e2, ...t } = this.menuProps || {};
      return {
        appendTo: e2,
        ...t
      };
    },
    classes() {
      return {
        "w-autocomplete": true,
        "w-autocomplete--dark": this.dark,
        "w-autocomplete--light": this.light,
        "w-autocomplete--disabled": this.isDisabled,
        "w-autocomplete--readonly": this.isReadonly,
        "w-autocomplete--fit-to-content": this.fitToContent,
        [`w-autocomplete--${this.hasValue ? "filled" : "empty"}`]: true,
        "w-autocomplete--focused": (this.isFocused || this.menuOpen) && !this.isReadonly,
        "w-autocomplete--floating-label": this.showFloatingLabel,
        "w-autocomplete--no-padding": !this.outline && !this.bgColor && !this.shadow && !this.round,
        "w-autocomplete--has-placeholder": !!this.placeholder,
        "w-autocomplete--inner-icon-left": !!this.innerIconLeft,
        "w-autocomplete--inner-icon-right": !!this.innerIconRight,
        "w-autocomplete--open": this.menuOpen,
        "w-autocomplete--multiple": this.multiple,
        [`size--${this.presetSize}`]: !!this.presetSize,
        [this.$attrs.class]: !!this.$attrs.class
      };
    },
    inputWrapClasses() {
      return {
        [this.valid === false ? this.validationColor : this.color]: this.color || this.valid === false,
        [`${this.bgColor}--bg`]: this.bgColor,
        "w-autocomplete__input-wrap--round": this.round,
        "w-autocomplete__input-wrap--tile": this.tile,
        "w-autocomplete__input-wrap--box": this.outline || this.bgColor || this.shadow,
        "w-autocomplete__input-wrap--underline": !this.outline,
        "w-autocomplete__input-wrap--shadow": this.shadow,
        "w-autocomplete__input-wrap--no-padding": !this.outline && !this.bgColor && !this.shadow && !this.round,
        "w-autocomplete__input-wrap--inner-icon-left": !!this.innerIconLeft,
        "w-autocomplete__input-wrap--inner-icon-right": !!this.innerIconRight
      };
    },
    inputAttrs() {
      let { style: e2, class: t, ...n } = this.$attrs;
      return n;
    },
    inputEventListeners() {
      return {
        input: (e2) => {
          this.keywords = e2.target.value;
        },
        focus: (e2) => {
          this.menuIsBeingClicked || (this.isFocused = true, this.openOnKeydown || this.openMenu(), this.$emit("focus", e2));
        },
        blur: (e2) => {
          this.menuIsBeingClicked || (this.isFocused = false, this.$emit("blur", e2));
        },
        keydown: (e2) => {
          this.onKeydown(e2), this.$emit("keydown", e2);
        },
        drop: this.onDrop,
        compositionstart: this.onCompositionStart,
        compositionupdate: this.onCompositionUpdate
      };
    }
  },
  methods: {
    normalize(e2) {
      return String(e2).toLowerCase().normalize("NFKD").replace(new RegExp("\\p{Diacritic}", "gu"), "").replace(/œ/g, "oe");
    },
    findItemByValue(e2) {
      return this.optimizedItemsForSearch.find((t) => t[this.itemValueKey] === e2 || String(t[this.itemValueKey]) === String(e2));
    },
    selectItem(e2) {
      this.multiple || (this.selection = []), this.selection.push(e2), this.highlightedItem = e2.uid, this.keywords = "";
      let t = this.multiple ? this.selection.map((e3) => e3[this.itemValueKey]) : e2[this.itemValueKey];
      this.$emit("item-select", e2), this.$emit("update:modelValue", t), this.$emit("input", t), this.$nextTick(() => {
        var _a3;
        return (_a3 = this.$refs.input) == null ? void 0 : _a3.focus();
      }), this.multiple || this.closeMenu();
    },
    unselectItem(e2) {
      this.selection.splice(e2 ?? this.selection.length - 1, 1), this.highlightedItem = null;
      let t = this.multiple && this.selection.length ? this.selection.map((e3) => e3[this.itemValueKey]) : null;
      this.$emit("update:modelValue", t), this.$emit("input", t), this.$nextTick(() => {
        var _a3;
        return (_a3 = this.$refs.input) == null ? void 0 : _a3.focus();
      });
    },
    selectExtraItem() {
      this.keywords = "", this.$emit("extra-item-select"), this.closeMenu();
    },
    onItemClick(e2) {
      this.selectItem(e2), this.$emit("item-click", e2);
    },
    onListItemSelect(e2) {
      this.onItemClick(e2);
    },
    setEndOfMenuClick() {
      setTimeout(() => this.menuIsBeingClicked = false, 100);
    },
    onWrapClick() {
      var _a3;
      this.openOnKeydown || this.openMenu(), (_a3 = this.$refs.input) == null ? void 0 : _a3.focus();
    },
    onKeydown(e2) {
      var _a3, _b, _c;
      let t = this.filteredItems.length + +!!this.$slots["extra-item"];
      if (this.openOnKeydown && (!this.keywords && e2.key.length !== 1 || this.menuOpen) || this.openMenu(), e2.keyCode === 9) this.closeMenu();
      else if (e2.keyCode === 8 && (!this.keywords || !e2.target.selectionStart && !e2.target.selectionEnd)) this.unselectItem();
      else if (e2.keyCode === 13) e2.preventDefault(), this.highlightedItem === "extra-item" ? this.selectExtraItem() : this.highlightedItemIndex >= 0 && this.selectItem(this.filteredItems[this.highlightedItemIndex]);
      else if ([38, 40].includes(e2.keyCode)) {
        e2.preventDefault();
        let n = this.highlightedItemIndex;
        n = n === -1 ? e2.keyCode === 38 ? t - 1 : 0 : (n + (e2.keyCode === 38 ? -1 : 1) + t) % t, this.highlightedItem = this.$slots["extra-item"] && n === t - 1 ? "extra-item" : ((_a3 = this.filteredItems[n]) == null ? void 0 : _a3.uid) ?? 0;
        let r = this.$refs.listWrap;
        if (r) {
          if (this.$slots["extra-item"] && n === t - 1) r.scrollTop = r.scrollHeight;
          else {
            let e3 = (_c = (_b = this.$refs.list) == null ? void 0 : _b.$el) == null ? void 0 : _c.childNodes[n];
            if (e3) {
              let { offsetHeight: t2, offsetTop: n2 } = e3;
              r.scrollTop + r.offsetHeight - t2 < n2 ? r.scrollTop = n2 - r.offsetHeight + t2 : r.scrollTop > n2 && (r.scrollTop = n2);
            }
          }
        }
      } else !this.multiple && this.selection.length && e2.key.length === 1 && e2.preventDefault();
    },
    onDrop(e2) {
      !this.multiple && this.selection.length && e2.preventDefault();
    },
    onCompositionStart(e2) {
      !this.multiple && this.selection.length && e2.target.setAttribute("readonly", true);
    },
    onCompositionUpdate(e2) {
      !this.multiple && this.selection.length && setTimeout(() => e2.target.removeAttribute("readonly"), 200);
    },
    onReset() {
      this.selection = [], this.keywords = "", this.highlightedItem = null;
      let e2 = this.multiple ? [] : null;
      this.$emit("update:modelValue", e2), this.$emit("input", e2);
    },
    openMenu() {
      this.menuOpen || this.isDisabled || this.isReadonly || (this.menuOpen = true);
    },
    closeMenu() {
      this.menuOpen && (this.menuOpen = false, this.highlightedItem = null);
    },
    onMenuClose() {
      this.menuOpen = false, this.highlightedItem = null;
    }
  },
  created() {
    this.modelValue !== null && this.modelValue !== void 0 && (Array.isArray(this.modelValue) ? this.modelValue : [this.modelValue]).forEach((e2) => {
      let t = this.findItemByValue(e2);
      t && this.selection.push(t);
    });
  },
  watch: {
    modelValue(e2) {
      this.selection = [], e2 != null && (Array.isArray(e2) ? e2 : [e2]).forEach((e3) => {
        let t = this.findItemByValue(e3);
        t && this.selection.push(t);
      });
    },
    items() {
      let e2 = this.selection.map((e3) => e3[this.itemValueKey]);
      this.selection = [], e2.forEach((e3) => {
        let t = this.findItemByValue(e3);
        t && this.selection.push(t);
      });
    },
    filteredItems(e2, t) {
      this.menuOpen && e2.length !== t.length && this.$nextTick(() => {
        var _a3;
        return (_a3 = this.$refs.menu) == null ? void 0 : _a3.computeDetachableCoords();
      });
    }
  }
}, [["render", It]]), Rt = { class: "w-badge-wrap" }, zt = [
  "aria-hidden",
  "aria-atomic",
  "aria-label",
  "aria-live",
  "role"
];
function Bt(e2, t, n, i, a, o) {
  return openBlock(), createElementBlock("div", Rt, [renderSlot(e2.$slots, "default"), createVNode(Transition, { name: `${n.transition}` }, {
    default: withCtx(() => [n.modelValue ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: normalizeClass(["w-badge", o.classes]),
      style: normalizeStyle(o.styles),
      "aria-hidden": n.dot ? "true" : void 0,
      "aria-atomic": n.dot ? void 0 : "true",
      "aria-label": n.dot ? void 0 : n.ariaLabel || (n.modelValue === true ? "Badge" : String(n.modelValue)),
      "aria-live": n.dot ? void 0 : "polite",
      role: n.dot ? void 0 : "status"
    }, [n.dot ? createCommentVNode("", true) : renderSlot(e2.$slots, "badge", {}, () => [createTextVNode(toDisplayString(n.modelValue === true ? "" : n.modelValue || ""), 1)], void 0, 0)], 14, zt)) : createCommentVNode("", true)]),
    _: 3
  }, 8, ["name"])]);
}
var Vt = /* @__PURE__ */ G({
  name: "w-badge",
  props: {
    modelValue: { default: true },
    ariaLabel: { type: String },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    top: { type: Boolean },
    left: { type: Boolean },
    right: { type: Boolean },
    bottom: { type: Boolean },
    overlap: { type: Boolean },
    inline: { type: Boolean },
    color: { type: String },
    size: { type: [Number, String] },
    bgColor: {
      type: String,
      default: "primary"
    },
    badgeClass: { type: String },
    outline: { type: Boolean },
    shadow: { type: Boolean },
    dot: { type: Boolean },
    round: { type: Boolean },
    transition: {
      type: String,
      default: "fade"
    },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [],
  computed: {
    forcedSize() {
      return this.size && (isNaN(this.size) ? this.size : `${this.size}px`);
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || "md";
    },
    position() {
      return [this.top && "top" || this.bottom && "bottom" || "top", this.left && "left" || this.right && "right" || "right"];
    },
    classes() {
      var _a3, _b;
      let e2 = (_b = (_a3 = this.$slots).badge) == null ? void 0 : _b.call(_a3).map((e3) => e3.children).join("");
      return {
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor,
        [this.badgeClass]: this.badgeClass || null,
        "w-badge--round": this.round || (e2 || `${this.modelValue}` || "").length < 2,
        "w-badge--dark": this.dark,
        "w-badge--light": this.light,
        "w-badge--outline": this.outline,
        "w-badge--inline": this.inline,
        "w-badge--shadow": this.shadow,
        "w-badge--overlap": this.overlap,
        "w-badge--dot": this.dot,
        [`size--${this.presetSize}`]: this.presetSize && !this.forcedSize,
        [`w-badge--${this.position.join(" w-badge--")}`]: true
      };
    },
    styles() {
      return this.forcedSize && `font-size: ${this.forcedSize}`;
    }
  }
}, [["render", Bt]]), Ht = ["innerHTML"];
function Ut(t, n, r, i, a, l) {
  let u = resolveComponent("w-icon");
  return openBlock(), createElementBlock("nav", {
    class: normalizeClass(["w-breadcrumbs", l.classes]),
    "aria-label": "Breadcrumb"
  }, [(openBlock(true), createElementBlock(Fragment, null, renderList(r.items, (n2, i2) => (openBlock(), createElementBlock(Fragment, null, [i2 && t.$slots.separator ? (openBlock(), createElementBlock("span", {
    class: normalizeClass(["w-breadcrumbs__separator", r.separatorColor]),
    key: `${i2}a`
  }, [renderSlot(t.$slots, "separator", { index: i2 })], 2)) : i2 ? (openBlock(), createBlock(u, {
    class: normalizeClass(["w-breadcrumbs__separator", r.separatorColor]),
    key: `${i2}b`
  }, {
    default: withCtx(() => [createTextVNode(toDisplayString(r.icon), 1)]),
    _: 1
  }, 8, ["class"])) : createCommentVNode("", true), n2[r.itemRouteKey] && (i2 < r.items.length - 1 || r.linkLastItem) ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [t.$slots.item ? (openBlock(), createBlock(resolveDynamicComponent(l.hasRouter ? "router-link" : "a"), {
    class: normalizeClass(["w-breadcrumbs__item", l.breadcrumbLinkClasses]),
    key: `${i2}c`,
    to: l.hasRouter && n2[r.itemRouteKey],
    href: n2[r.itemRouteKey],
    onPointerdown: t.onRipple
  }, {
    default: withCtx(() => [renderSlot(t.$slots, "item", {
      item: n2,
      index: i2 + 1,
      isLast: i2 === r.items.length - 1
    })]),
    _: 2
  }, 1064, [
    "to",
    "href",
    "class",
    "onPointerdown"
  ])) : (openBlock(), createBlock(resolveDynamicComponent(l.hasRouter ? "router-link" : "a"), {
    class: normalizeClass(["w-breadcrumbs__item", l.breadcrumbLinkClasses]),
    key: `${i2}d`,
    to: l.hasRouter && n2[r.itemRouteKey],
    href: n2[r.itemRouteKey],
    innerHTML: n2[r.itemLabelKey],
    onPointerdown: t.onRipple
  }, null, 40, [
    "to",
    "href",
    "innerHTML",
    "class",
    "onPointerdown"
  ]))], 64)) : t.$slots.item ? renderSlot(t.$slots, "item", {
    key: `${i2}e`,
    item: n2,
    index: i2 + 1,
    isLast: i2 === r.items.length - 1
  }) : (openBlock(), createElementBlock("span", {
    key: `${i2}f`,
    "aria-current": "page",
    innerHTML: n2[r.itemLabelKey]
  }, null, 8, Ht))], 64))), 256))], 2);
}
var Wt = /* @__PURE__ */ G({
  name: "w-breadcrumbs",
  mixins: [X],
  props: {
    items: {
      type: Array,
      required: true
    },
    linkLastItem: { type: Boolean },
    color: { type: String },
    separatorColor: {
      type: String,
      default: "grey-light1"
    },
    icon: {
      type: String,
      default: "wi-chevron-right"
    },
    itemRouteKey: {
      type: String,
      default: "route"
    },
    itemLabelKey: {
      type: String,
      default: "label"
    },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean }
  },
  emits: [],
  computed: {
    breadcrumbLinkClasses() {
      return [this.color || null, { "w-ripple": this.rippleActive }];
    },
    hasRouter() {
      return "$router" in this;
    },
    size() {
      return this.xs && "xs" || this.sm && "sm" || this.lg && "lg" || this.xl && "xl" || "md";
    },
    classes() {
      return { [`size--${this.size}`]: true };
    }
  }
}, [["render", Ut]]), Gt = {
  key: 0,
  class: "w-button__loader"
};
function Kt(e2, t, n, i, a, u) {
  let p2 = resolveComponent("w-icon");
  return openBlock(), createBlock(resolveDynamicComponent(!n.disabled && n.route ? "a" : "button"), mergeProps({
    class: ["w-button", u.classes],
    type: !n.route && n.type,
    href: !n.disabled && n.route && (u.externalLink ? n.route : u.resolvedRoute) || null,
    disabled: !!n.disabled || null
  }, u.attrs, {
    style: u.styles,
    onPointerdown: u.onPointerDownRipple
  }), {
    default: withCtx(() => [n.icon ? (openBlock(), createBlock(p2, normalizeProps(mergeProps({ key: 0 }, n.iconProps || {})), {
      default: withCtx(() => [createTextVNode(toDisplayString(n.icon), 1)]),
      _: 1
    }, 16)) : renderSlot(e2.$slots, "default", {}, void 0, void 0, 1), createVNode(Transition, { name: "scale-fade" }, {
      default: withCtx(() => [n.loading ? (openBlock(), createElementBlock("div", Gt, [renderSlot(e2.$slots, "loading", {}, () => [t[0] || (t[0] = createBaseVNode("svg", { viewBox: "0 0 40 40" }, [createBaseVNode("circle", {
        cx: "20",
        cy: "20",
        r: "18",
        fill: "transparent",
        stroke: "currentColor",
        "stroke-width": "4",
        "stroke-linecap": "round"
      })], -1))])])) : createCommentVNode("", true)]),
      _: 3
    })]),
    _: 3
  }, 16, [
    "type",
    "href",
    "class",
    "disabled",
    "style",
    "onPointerdown"
  ]);
}
var qt = /* @__PURE__ */ G({
  inheritAttrs: false,
  mixins: [X],
  props: {
    color: { type: String },
    bgColor: { type: String },
    dark: { type: Boolean },
    light: { type: Boolean },
    outline: { type: Boolean },
    text: { type: Boolean },
    round: { type: Boolean },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    route: { type: [String, Object] },
    forceLink: { type: Boolean },
    type: {
      type: String,
      default: "button"
    },
    disabled: { type: Boolean },
    loading: { type: Boolean },
    icon: {
      type: String,
      default: null
    },
    iconProps: {
      type: Object,
      default: () => ({})
    },
    absolute: { type: Boolean },
    fixed: { type: Boolean },
    top: { type: Boolean },
    bottom: { type: Boolean },
    left: { type: Boolean },
    right: { type: Boolean },
    zIndex: { type: [Number, String] },
    width: { type: [Number, String] },
    height: { type: [Number, String] },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    active: { type: Boolean }
  },
  emits: [],
  methods: { onPointerDownRipple(e2) {
    this.disabled || this.loading || !this.rippleActive || this.onRipple(e2);
  } },
  computed: {
    hasRouter() {
      return "$router" in this;
    },
    resolvedRoute() {
      return this.hasRouter ? this.$router.resolve(this.route).href : this.route;
    },
    attrs() {
      let e2 = this.route && this.hasRouter && !this.forceLink && !this.externalLink, t = (e3) => {
        this.$attrs.onClick && this.$attrs.onClick(e3), this.$router.push(this.route), e3.stopPropagation(), e3.preventDefault();
      };
      return {
        ...this.$attrs,
        onClick: !this.disabled && !this.loading && (e2 ? t : this.$attrs.onClick)
      };
    },
    size() {
      return this.xs && "xs" || this.sm && "sm" || this.lg && "lg" || this.xl && "xl" || "md";
    },
    position() {
      return [this.top && "top" || this.bottom && "bottom" || "top", this.left && "left" || this.right && "right" || "right"];
    },
    externalLink() {
      return /^(https?:)?\/\/|mailto:|tel:/.test(this.route);
    },
    classes() {
      return {
        "w-ripple": this.rippleActive,
        "primary--bg": !this.bgColor && !this.color && !(this.outline || this.text),
        primary: !this.bgColor && !this.color && !this.dark && (this.outline || this.text),
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor,
        "w-button--dark": this.dark,
        "w-button--light": this.light,
        "w-button--outline": this.outline,
        "w-button--text": this.text,
        "w-button--round": this.round,
        "w-button--tile": this.tile,
        "w-button--shadow": this.shadow,
        "w-button--loading": this.loading,
        "w-button--icon": this.icon,
        [`size--${this.size}`]: true,
        "w-button--active": this.active,
        "w-button--absolute": this.absolute,
        "w-button--fixed": this.fixed,
        [`w-button--${this.position.join(" w-button--")}`]: this.absolute || this.fixed
      };
    },
    styles() {
      return {
        width: (isNaN(this.width) ? this.width : `${this.width}px`) || null,
        height: (isNaN(this.height) ? this.height : `${this.height}px`) || null,
        zIndex: this.zIndex || this.zIndex === 0 || null
      };
    }
  }
}, [["render", Kt]]), Jt = ["innerHTML"];
function Yt(e2, t, n, r, i, a) {
  let s = resolveComponent("button-partial");
  return n.tooltip ? (openBlock(), createBlock(resolveDynamicComponent("w-tooltip"), normalizeProps(mergeProps({ key: 0 }, n.tooltipProps)), {
    tooltip: withCtx(() => [createBaseVNode("div", { innerHTML: n.tooltip }, null, 8, Jt)]),
    default: withCtx(() => [createVNode(s, mergeProps({ ref: "button" }, a.buttonProps), {
      default: withCtx(() => [renderSlot(e2.$slots, "default")]),
      _: 3
    }, 16)]),
    _: 3
  }, 16)) : (openBlock(), createBlock(s, mergeProps({
    key: 1,
    ref: "button"
  }, a.buttonProps), {
    loading: withCtx(() => [renderSlot(e2.$slots, "loading")]),
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 16));
}
var Xt = /* @__PURE__ */ G({
  name: "w-button",
  expose: ["focus"],
  inheritAttrs: false,
  mixins: [$],
  props: {
    color: { type: String },
    bgColor: { type: String },
    dark: { type: Boolean },
    outline: { type: Boolean },
    text: { type: Boolean },
    round: { type: Boolean },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    tooltip: { type: String },
    tooltipProps: {
      type: Object,
      default: () => ({})
    },
    route: { type: [String, Object] },
    forceLink: { type: Boolean },
    type: {
      type: String,
      default: "button"
    },
    disabled: { type: Boolean },
    loading: { type: Boolean },
    icon: {
      type: String,
      default: null
    },
    iconProps: {
      type: Object,
      default: () => ({})
    },
    absolute: { type: Boolean },
    fixed: { type: Boolean },
    top: { type: Boolean },
    bottom: { type: Boolean },
    left: { type: Boolean },
    right: { type: Boolean },
    zIndex: { type: [Number, String] },
    width: { type: [Number, String] },
    height: { type: [Number, String] },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    noRipple: {
      type: Boolean,
      default: void 0
    },
    active: { type: Boolean }
  },
  components: { ButtonPartial: qt },
  inject: { buttonsGroup: {
    from: "wButtons",
    default: null
  } },
  emits: [],
  computed: {
    inSlotGroup() {
      return !(!this.buttonsGroup || this.buttonsGroup.items);
    },
    resolvedActive() {
      return this.inSlotGroup ? this.buttonsGroup.isSlotActive(this) : this.active;
    },
    buttonProps() {
      let { tooltip: e2, tooltipProps: t = {}, active: n, disabled: r, ...i } = this.$props;
      return {
        ...i,
        ...this.$attrs,
        disabled: this.inSlotGroup ? r || this.buttonsGroup.disabled : r,
        active: this.resolvedActive,
        "aria-pressed": this.inSlotGroup ? this.resolvedActive ? "true" : "false" : this.$attrs["aria-pressed"],
        class: [this.$attrs.class, this.inSlotGroup && { "w-buttons__btn--active": this.resolvedActive }]
      };
    }
  },
  methods: { focus() {
    var _a3;
    this.disabled || q((_a3 = this.$refs.button) == null ? void 0 : _a3.$el);
  } },
  mounted() {
    this.inSlotGroup && this.buttonsGroup.register(this);
  },
  beforeUnmount() {
    this.inSlotGroup && this.buttonsGroup.unregister(this);
  }
}, [["render", Yt]]);
function Zt(t, n, r, i, a, s) {
  let l = resolveComponent("w-button");
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["w-buttons", s.wrapperClasses]),
    style: normalizeStyle(s.wrapperStyle),
    role: "group",
    onClick: n[0] || (n[0] = (...e2) => s.onGroupClick && s.onGroupClick(...e2))
  }, [r.items ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(s.buttonItems, (e2, n2) => (openBlock(), createBlock(l, mergeProps({ key: n2 }, { ref_for: true }, s.btnProps(e2), { onClick: (t2) => s.onItemClick(e2, t2) }), {
    default: withCtx(() => [renderSlot(t.$slots, "default", {
      item: e2,
      index: n2,
      active: e2._active
    }, () => [createTextVNode(toDisplayString(e2.label), 1)])]),
    _: 2
  }, 1040, ["onClick"]))), 128)) : renderSlot(t.$slots, "default", {}, void 0, void 0, 1)], 6);
}
var Qt = /* @__PURE__ */ G({
  name: "w-buttons",
  inheritAttrs: false,
  props: {
    items: { type: Array },
    modelValue: { type: [
      Number,
      String,
      Array
    ] },
    itemValueKey: { type: String },
    multiple: { type: Boolean },
    mandatory: { type: Boolean },
    disabled: { type: Boolean },
    gap: {
      type: [Number, String],
      default: 0
    },
    buttonClass: { type: [
      String,
      Object,
      Array
    ] },
    color: { type: String },
    bgColor: { type: String },
    activeColor: { type: String },
    activeBgColor: { type: String },
    dark: { type: Boolean },
    light: { type: Boolean },
    outline: { type: Boolean },
    text: { type: Boolean },
    round: { type: Boolean },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    type: { type: String },
    noRipple: {
      type: Boolean,
      default: void 0
    },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    width: { type: [Number, String] },
    height: { type: [Number, String] }
  },
  emits: ["update:modelValue", "click"],
  provide() {
    return { wButtons: this };
  },
  created() {
    this.childButtons = [];
  },
  computed: {
    hasGap() {
      return !!~~this.gap;
    },
    resolvedValueKey() {
      var _a3, _b;
      return this.itemValueKey ? this.itemValueKey : ((_a3 = this.items) == null ? void 0 : _a3.length) && this.items.every((e2) => e2.id !== void 0) ? "id" : ((_b = this.items) == null ? void 0 : _b.length) && this.items.every((e2) => e2.value !== void 0) ? "value" : null;
    },
    buttonItems() {
      return (this.items || []).map((e2, t) => {
        let n = this.resolvedValueKey ? e2[this.resolvedValueKey] : t, r = this.modelValue !== void 0 && this.modelValue !== null ? this.multiple ? Array.isArray(this.modelValue) && this.modelValue.includes(n) : this.modelValue === n : !!e2.active;
        return {
          ...e2,
          _index: t,
          _val: n,
          _active: r
        };
      });
    },
    wrapperClasses() {
      return [
        "w-buttons",
        this.hasGap && "w-buttons--gap",
        this.round && "w-buttons--round",
        this.shadow && !this.hasGap && "w-buttons--shadow",
        this.tile && "w-buttons--tile"
      ];
    },
    wrapperStyle() {
      return this.hasGap ? { gap: `calc(var(--w-base-increment) * ${~~this.gap})` } : null;
    },
    sharedProps() {
      return {
        type: this.type,
        dark: this.dark || null,
        light: this.light || null,
        tile: this.tile || null,
        noRipple: this.noRipple,
        xs: this.xs || null,
        sm: this.sm || null,
        md: this.md || null,
        lg: this.lg || null,
        xl: this.xl || null,
        width: this.width,
        height: this.height
      };
    }
  },
  methods: {
    isActive(e2) {
      return this.modelValue === void 0 || this.modelValue === null ? false : this.multiple ? Array.isArray(this.modelValue) && this.modelValue.includes(e2) : this.modelValue === e2;
    },
    btnProps(e2) {
      let t = e2._active;
      return {
        ...this.sharedProps,
        color: t ? this.activeColor || e2.color || this.color : e2.color || this.color || null,
        bgColor: t && (this.activeBgColor || e2.bgColor) || null,
        outline: !t && this.outline || null,
        text: !t && !this.outline || null,
        shadow: this.hasGap && this.shadow || null,
        round: this.hasGap && this.round || null,
        icon: this.$slots.default ? null : e2.icon || null,
        iconProps: e2.iconProps,
        disabled: this.disabled || e2.disabled || null,
        active: t,
        "aria-pressed": t ? "true" : "false",
        class: [
          this.buttonClass,
          e2.class,
          { "w-buttons__btn--active": t }
        ]
      };
    },
    onItemClick(e2, t) {
      this.disabled || e2.disabled || (this.toggle(e2._val, e2._index), this.$emit("click", e2, e2._index, t));
    },
    onGroupClick(e2) {
      if (this.items || this.disabled) return;
      let t = this.childButtons.find((t2) => {
        var _a3, _b;
        return t2.$el === e2.target || ((_b = (_a3 = t2.$el) == null ? void 0 : _a3.contains) == null ? void 0 : _b.call(_a3, e2.target));
      });
      if (!t || t.disabled || t.loading) return;
      let n = this.childButtons.indexOf(t);
      this.toggle(n, n), this.$emit("click", null, n, e2);
    },
    register(e2) {
      var _a3;
      this.childButtons.includes(e2) || this.childButtons.push(e2), (_a3 = e2.$forceUpdate) == null ? void 0 : _a3.call(e2);
    },
    unregister(e2) {
      let t = this.childButtons.indexOf(e2);
      t >= 0 && this.childButtons.splice(t, 1);
    },
    isSlotActive(e2) {
      return this.isActive(this.childButtons.indexOf(e2));
    },
    toggle(e2, t) {
      let n;
      if (this.multiple) {
        let t2 = Array.isArray(this.modelValue) ? [...this.modelValue] : [];
        if (t2.indexOf(e2) === -1) n = [...t2, e2];
        else {
          if (this.mandatory && t2.length === 1) return;
          n = t2.filter((t3) => t3 !== e2);
        }
      } else if (this.modelValue === e2) {
        if (this.mandatory) return;
        n = null;
      } else n = e2;
      this.$emit("update:modelValue", n);
    }
  }
}, [["render", Zt]]), $t = ["id"], en = ["innerHTML", "id"];
function tn(e2, t, n, r, i, a) {
  let u = resolveComponent("w-image");
  return openBlock(), createElementBlock("div", { class: normalizeClass(["w-card", a.classes]) }, [
    e2.$slots.title ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: normalizeClass(["w-card__title", {
        "w-card__title--has-toolbar": e2.$slots.title && a.titleHasToolbar,
        ...a.titleClasses
      }]),
      id: n.titleId || void 0
    }, [renderSlot(e2.$slots, "title")], 10, $t)) : n.title ? (openBlock(), createElementBlock("div", {
      key: 1,
      class: normalizeClass(["w-card__title", {
        "w-card__title--has-toolbar": e2.$slots.title && a.titleHasToolbar,
        ...a.titleClasses
      }]),
      innerHTML: n.title,
      id: n.titleId || void 0
    }, null, 10, en)) : createCommentVNode("", true),
    n.image ? (openBlock(), createBlock(u, mergeProps({
      key: 2,
      class: "w-card__image",
      src: n.image
    }, a.imgProps), {
      default: withCtx(() => [renderSlot(e2.$slots, "image-content")]),
      _: 3
    }, 16, ["src"])) : createCommentVNode("", true),
    createBaseVNode("div", { class: normalizeClass(["w-card__content", a.contentClasses]) }, [renderSlot(e2.$slots, "default")], 2),
    e2.$slots.actions ? (openBlock(), createElementBlock("div", {
      key: 3,
      class: normalizeClass(["w-card__actions", { "w-card__actions--has-toolbar": a.actionsHasToolbar }])
    }, [renderSlot(e2.$slots, "actions")], 2)) : createCommentVNode("", true)
  ], 2);
}
var nn = /* @__PURE__ */ G({
  name: "w-card",
  props: {
    color: { type: String },
    bgColor: { type: String },
    shadow: { type: Boolean },
    noBorder: { type: Boolean },
    tile: { type: Boolean },
    title: { type: String },
    image: { type: String },
    imageProps: { type: Object },
    titleClass: { type: [
      String,
      Object,
      Array
    ] },
    contentClass: { type: [
      String,
      Object,
      Array
    ] },
    titleId: { type: String },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [],
  computed: {
    titleClasses() {
      return Y(this.titleClass);
    },
    contentClasses() {
      return Y(this.contentClass);
    },
    titleHasToolbar() {
      var _a3;
      let { title: e2 } = this.$slots;
      return (_a3 = e2 == null ? void 0 : e2()) == null ? void 0 : _a3.map((e3) => e3.type.name).join("").includes("w-toolbar");
    },
    actionsHasToolbar() {
      var _a3;
      let { actions: e2 } = this.$slots;
      return (_a3 = e2 == null ? void 0 : e2()) == null ? void 0 : _a3.map((e3) => e3.type.name).join("").includes("w-toolbar");
    },
    imgProps() {
      return {
        tag: "div",
        maxWidth: "100%",
        ratio: 1 / 2,
        ...this.imageProps
      };
    },
    classes() {
      return {
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor,
        "w-card--no-border": this.noBorder,
        "w-card--tile": this.tile,
        "w-card--shadow": this.shadow,
        "w-card--dark": this.dark,
        "w-card--light": this.light
      };
    }
  }
}, [["render", tn]]), rn = [
  "id",
  "name",
  "checked",
  "disabled",
  "required",
  "tabindex",
  "aria-checked",
  "aria-invalid"
], an = ["for"], on = ["for", "innerHTML"], sn = ["for"], cn = ["for", "innerHTML"];
function ln(t, n, r, i, a, u) {
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister && !u.wCheckboxes ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: a.isChecked,
    disabled: t.isDisabled,
    readonly: t.isReadonly,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[5] || (n[5] = (e2) => t.valid = e2),
    onReset: n[6] || (n[6] = (e2) => {
      t.$emit("update:modelValue", a.isChecked = null), t.$emit("input", null);
    }),
    class: u.classes
  }), {
    default: withCtx(() => [
      createBaseVNode("input", {
        ref: "input",
        id: t.inputId,
        type: "checkbox",
        name: t.inputName,
        checked: a.isChecked || null,
        disabled: t.isDisabled || t.isReadonly || null,
        required: t.required || null,
        tabindex: t.tabindex || null,
        onFocus: n[0] || (n[0] = (e2) => t.$emit("focus", e2)),
        onBlur: n[1] || (n[1] = (e2) => t.$emit("blur", e2)),
        onChange: n[2] || (n[2] = (e2) => u.onInput()),
        onKeypress: n[3] || (n[3] = withKeys((...e2) => u.onInput && u.onInput(...e2), ["enter"])),
        "aria-checked": a.isChecked || "false",
        "aria-invalid": t.valid === false ? "true" : void 0,
        role: "checkbox"
      }, null, 40, rn),
      u.hasLabel && r.labelOnLeft ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [t.$slots.default ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-checkbox__label w-form-el-shakable pr2", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, an)) : r.label ? (openBlock(), createElementBlock("label", {
        key: 1,
        class: normalizeClass(["w-checkbox__label w-form-el-shakable pr2", t.labelClasses]),
        for: t.inputId,
        innerHTML: r.label
      }, null, 10, on)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
      createBaseVNode("div", {
        class: normalizeClass(["w-checkbox__input", this.color]),
        onClick: n[4] || (n[4] = (e2) => {
          t.$refs.input.focus(), t.$refs.input.click();
        })
      }, [...n[7] || (n[7] = [createBaseVNode("svg", { viewBox: "-0.5 0 12 10" }, [createBaseVNode("polyline", { points: "1 5 4 8 10 2" })], -1)])], 2),
      u.hasLabel && !r.labelOnLeft ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [t.$slots.default ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-checkbox__label w-form-el-shakable pl2", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, sn)) : r.label ? (openBlock(), createElementBlock("label", {
        key: 1,
        class: normalizeClass(["w-checkbox__label w-form-el-shakable pl2", t.labelClasses]),
        for: t.inputId,
        innerHTML: r.label
      }, null, 10, cn)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
    ]),
    _: 3
  }, 16, ["valid", "class"]);
}
var un = /* @__PURE__ */ G({
  name: "w-checkbox",
  expose: ["focus"],
  mixins: [Q, $],
  setup() {
    return Z();
  },
  inject: { wCheckboxes: { default: null } },
  props: {
    modelValue: { default: false },
    returnValue: {},
    label: { type: String },
    labelOnLeft: { type: Boolean },
    color: {
      type: String,
      default: "primary"
    },
    labelColor: {
      type: String,
      default: "primary"
    },
    noRipple: { type: Boolean },
    indeterminate: { type: Boolean },
    round: { type: Boolean },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus",
    "blur"
  ],
  data() {
    return {
      isChecked: this.modelValue,
      ripple: {
        start: false,
        end: false,
        timeout: null
      }
    };
  },
  computed: {
    hasLabel() {
      return this.label || this.$slots.default;
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    classes() {
      return {
        [`w-checkbox w-checkbox--${this.isChecked ? "checked" : "unchecked"}`]: true,
        "w-checkbox--disabled": this.isDisabled,
        "w-checkbox--readonly": this.isReadonly,
        "w-checkbox--indeterminate": this.indeterminate,
        "w-checkbox--ripple": this.ripple.start,
        "w-checkbox--rippled": this.ripple.end,
        "w-checkbox--round": this.round,
        "w-checkbox--dark": this.dark,
        "w-checkbox--light": this.light,
        [`size--${this.presetSize}`]: !!this.presetSize
      };
    }
  },
  methods: { onInput() {
    this.isChecked = !this.isChecked;
    let e2 = this.isChecked && this.returnValue !== void 0 ? this.returnValue : this.isChecked;
    this.$emit("update:modelValue", e2), this.$emit("input", e2), this.noRipple || (this.isChecked ? (this.ripple.start = true, this.ripple.timeout = setTimeout(() => {
      this.ripple.start = false, this.ripple.end = true, setTimeout(() => this.ripple.end = false, 100);
    }, 700)) : (this.ripple.start = false, clearTimeout(this.ripple.timeout)));
  } },
  watch: { modelValue(e2) {
    this.isChecked = e2;
  } }
}, [["render", ln]]), dn = ["innerHTML"];
function fn(t, n, r, i, a, l) {
  let u = resolveComponent("w-checkbox");
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: l.checkboxItems.some((e2) => e2._isChecked),
    disabled: t.isDisabled,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[1] || (n[1] = (e2) => t.valid = e2),
    onReset: l.reset,
    column: !r.inline,
    wrap: r.inline,
    class: l.classes
  }), {
    default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(l.checkboxItems, (e2, i2) => (openBlock(), createBlock(u, mergeProps({
      ref_for: true,
      ref: "item",
      key: i2,
      "model-value": e2._isChecked,
      "onUpdate:modelValue": (t2) => l.toggleCheck(e2, t2),
      onFocus: n[0] || (n[0] = (e3) => t.$emit("focus", e3)),
      name: `${t.inputName}[]`
    }, { ref_for: true }, {
      label: e2.label,
      color: e2.color,
      labelOnLeft: r.labelOnLeft,
      labelColor: r.labelColor,
      round: r.round
    }, {
      disabled: t.isDisabled || null,
      readonly: t.isReadonly || null,
      class: { mt1: !r.inline && i2 }
    }), {
      default: withCtx(() => [t.$slots[`item.${i2 + 1}`] || t.$slots.item ? renderSlot(t.$slots, t.$slots[`item.${i2 + 1}`] ? `item.${i2 + 1}` : "item", {
        item: l.getOriginalItem(e2),
        checked: !!e2._isChecked,
        index: i2 + 1,
        innerHTML: e2.label
      }, void 0, void 0, 0) : e2.label ? (openBlock(), createElementBlock("div", {
        key: 1,
        innerHTML: e2.label
      }, null, 8, dn)) : createCommentVNode("", true)]),
      _: 2
    }, 1040, [
      "model-value",
      "onUpdate:modelValue",
      "name",
      "disabled",
      "readonly",
      "class"
    ]))), 128))]),
    _: 3
  }, 16, [
    "valid",
    "onReset",
    "column",
    "wrap",
    "class"
  ]);
}
var pn = /* @__PURE__ */ G({
  name: "w-checkboxes",
  focusable: true,
  expose: ["focus"],
  mixins: [Q, J],
  setup() {
    return Z();
  },
  props: {
    items: {
      type: Array,
      required: true
    },
    modelValue: { type: Array },
    returnValues: { type: Boolean },
    labelOnLeft: { type: Boolean },
    itemLabelKey: {
      type: String,
      default: "label"
    },
    itemValueKey: {
      type: String,
      default: "value"
    },
    itemColorKey: {
      type: String,
      default: "color"
    },
    inline: { type: Boolean },
    round: { type: Boolean },
    color: {
      type: String,
      default: "primary"
    },
    labelColor: {
      type: String,
      default: "primary"
    },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus"
  ],
  provide() {
    return { wCheckboxes: true };
  },
  computed: {
    checkboxItems() {
      return (this.items || []).map((e2, t) => {
        var _a3;
        let n = e2[this.itemValueKey] === void 0 ? e2[this.itemLabelKey] || t : e2[this.itemValueKey];
        return /* @__PURE__ */ reactive({
          ...e2,
          label: e2[this.itemLabelKey],
          _index: t,
          value: n,
          color: e2[this.itemColorKey] || this.color,
          _isChecked: (_a3 = this.modelValue) == null ? void 0 : _a3.includes(n)
        });
      });
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    classes() {
      return [
        "w-checkboxes",
        `w-checkboxes--${this.inline ? "inline" : "column"}`,
        this.presetSize && `size--${this.presetSize}`
      ];
    }
  },
  methods: {
    focus() {
      var _a3, _b;
      tt(this) && ((_b = (_a3 = [].concat(this.$refs.item || []).filter(Boolean).find((e2) => !e2.isDisabled && !e2.isReadonly)) == null ? void 0 : _a3.focus) == null ? void 0 : _b.call(_a3));
    },
    reset() {
      this.checkboxItems.forEach((e2) => e2._isChecked = null), this.$emit("update:modelValue", []), this.$emit("input", []);
    },
    toggleCheck(e2, t) {
      e2._isChecked = t;
      let n = this.checkboxItems.filter((e3) => e3._isChecked).map((e3) => this.returnValues ? e3.returnValue : e3.value);
      this.$emit("update:modelValue", n), this.$emit("input", n);
    },
    getOriginalItem(e2) {
      return this.items[e2._index];
    }
  }
}, [["render", fn]]);
function mn(e2, t, n, r, i, a) {
  let c = resolveComponent("w-button"), u = resolveComponent("w-flex"), p2 = resolveComponent("w-menu"), m = resolveDirective("focus");
  return openBlock(), createBlock(p2, mergeProps({
    modelValue: e2.showPopup,
    "onUpdate:modelValue": t[2] || (t[2] = (t2) => e2.showPopup = t2)
  }, a.wMenuProps, { disable: n.disablePrompt }), {
    content: withCtx(() => [createVNode(u, {
      column: !n.inline,
      "align-center": ""
    }, {
      default: withCtx(() => [createBaseVNode("div", null, [renderSlot(e2.$slots, "question", {}, () => [createTextVNode(toDisplayString(n.question), 1)])]), createBaseVNode("div", { class: normalizeClass(["w-flex justify-end", n.inline ? "ml2" : "mt2"]) }, [n.cancel === false ? createCommentVNode("", true) : (openBlock(), createBlock(c, mergeProps({
        key: 0,
        class: "mr2"
      }, a.cancelButtonProps, {
        "bg-color": (a.cancelButton || {}).bgColor || "error",
        onKeyup: t[0] || (t[0] = withKeys((e3) => !n.persistent && a.onCancel(), ["escape"])),
        onClick: a.onCancel
      }), {
        default: withCtx(() => [renderSlot(e2.$slots, "cancel", {}, () => [createTextVNode(toDisplayString(a.cancelButton.label), 1)])]),
        _: 3
      }, 16, ["bg-color", "onClick"])), withDirectives((openBlock(), createBlock(c, mergeProps(a.confirmButtonProps, {
        "bg-color": (a.confirmButton || {}).bgColor || "success",
        onKeyup: t[1] || (t[1] = withKeys((e3) => !n.persistent && a.onCancel(), ["escape"])),
        onClick: a.onConfirm
      }), {
        default: withCtx(() => [renderSlot(e2.$slots, "confirm", {}, () => [createTextVNode(toDisplayString(a.confirmButton.label), 1)])]),
        _: 3
      }, 16, ["bg-color", "onClick"])), [[m]])], 2)]),
      _: 3
    }, 8, ["column"])]),
    default: withCtx(() => [createVNode(c, mergeProps({ class: "w-confirm" }, {
      ...e2.$attrs,
      ...a.buttonProps
    }), {
      default: withCtx(() => [renderSlot(e2.$slots, "default")]),
      _: 3
    }, 16)]),
    _: 3
  }, 16, ["modelValue", "disable"]);
}
var hn = /* @__PURE__ */ G({
  name: "w-confirm",
  inheritAttrs: false,
  props: {
    bgColor: { type: String },
    color: { type: String },
    icon: { type: String },
    disablePrompt: { type: Boolean },
    mainButton: { type: Object },
    question: {
      type: String,
      default: "Are you sure?"
    },
    cancel: {
      type: [
        Boolean,
        Object,
        String
      ],
      default: void 0
    },
    confirm: { type: [Object, String] },
    inline: { type: Boolean },
    menu: {
      type: Object,
      default: () => ({})
    },
    tooltip: { type: [
      Boolean,
      Object,
      String
    ] },
    noArrow: { type: Boolean },
    top: { type: Boolean },
    bottom: { type: Boolean },
    left: { type: Boolean },
    right: { type: Boolean },
    alignTop: { type: Boolean },
    alignBottom: { type: Boolean },
    alignLeft: { type: Boolean },
    alignRight: { type: Boolean },
    persistent: { type: Boolean },
    transition: { type: String },
    dark: { type: Boolean },
    light: { type: Boolean },
    loading: { type: Boolean },
    outline: { type: Boolean },
    text: { type: Boolean },
    round: { type: Boolean },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    type: { type: String },
    disabled: { type: Boolean }
  },
  emits: ["cancel", "confirm"],
  data: () => ({
    showPopup: false,
    props: []
  }),
  computed: {
    cancelButton() {
      let e2 = { label: typeof this.cancel == "string" ? this.cancel : "Cancel" };
      return typeof this.cancel == "object" && (e2 = Object.assign({}, e2, this.cancel)), e2;
    },
    cancelButtonProps() {
      let { label: e2, ...t } = this.cancelButton;
      return t;
    },
    confirmButton() {
      let e2 = { label: typeof this.confirm == "string" ? this.confirm : "Confirm" };
      return typeof this.confirm == "object" && (e2 = Object.assign({}, e2, this.confirm)), e2;
    },
    confirmButtonProps() {
      let { label: e2, ...t } = this.confirmButton;
      return t;
    },
    wMenuProps() {
      return {
        top: this.top,
        bottom: this.bottom,
        left: this.left,
        right: this.right,
        arrow: !this.noArrow,
        alignTop: this.alignTop,
        alignBottom: this.alignBottom,
        alignLeft: this.alignLeft,
        alignRight: this.alignRight,
        persistent: this.persistent,
        transition: this.transition,
        ...this.menu
      };
    },
    tooltipObject() {
      let e2 = { label: typeof this.tooltip == "string" ? this.tooltip : "" };
      return typeof this.tooltip == "object" && (e2 = Object.assign({}, e2, this.tooltip)), e2;
    },
    buttonProps() {
      let { label: e2, ...t } = this.tooltipObject;
      return {
        bgColor: this.bgColor,
        color: this.color,
        icon: this.icon,
        dark: this.dark,
        light: this.light,
        loading: this.loading,
        outline: this.outline,
        text: this.text,
        round: this.round,
        shadow: this.shadow,
        tile: this.tile,
        type: this.type,
        disabled: this.disabled,
        tooltip: e2,
        tooltipProps: t,
        ...this.mainButton
      };
    }
  },
  methods: {
    onCancel() {
      this.$emit("cancel"), this.showPopup = false;
    },
    onConfirm() {
      this.$emit("confirm"), this.showPopup = false;
    }
  }
}, [["render", mn]]);
function gn(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["w-date-picker", a.classes]),
    style: normalizeStyle(a.styles)
  }, [renderSlot(e2.$slots, "default")], 6);
}
var _n = /* @__PURE__ */ G({
  name: "w-date-picker",
  props: {
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [],
  computed: {
    classes() {
      return {
        "w-date-picker--dark": this.dark,
        "w-date-picker--light": this.light
      };
    },
    styles() {
      return false;
    }
  }
}, [["render", gn]]);
function vn(e2, t, n, i, a, s) {
  let c = resolveComponent("w-card"), l = resolveComponent("w-overlay");
  return openBlock(), createBlock(l, {
    class: normalizeClass(["w-dialog", s.classes]),
    ref: "overlay",
    "model-value": a.showWrapper,
    persistent: n.persistent,
    "persistent-no-animation": n.persistentNoAnimation,
    onClick: s.onOutsideClick,
    onClose: s.onClose,
    "bg-color": n.overlayColor,
    opacity: n.overlayOpacity
  }, {
    default: withCtx(() => [createVNode(Transition, {
      name: n.transition,
      appear: "",
      onAfterLeave: s.onBeforeClose,
      persisted: ""
    }, {
      default: withCtx(() => [withDirectives(createVNode(c, {
        class: normalizeClass(["w-dialog__content", n.dialogClass]),
        ref: "dialog",
        "no-border": "",
        color: n.color,
        "bg-color": n.bgColor,
        "title-class": n.titleClass,
        "content-class": n.contentClass,
        title: n.title || void 0,
        "title-id": n.title || e2.$slots.title ? a.titleId : void 0,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": n.title || e2.$slots.title ? a.titleId : void 0,
        style: normalizeStyle(s.contentStyles)
      }, createSlots({
        default: withCtx(() => [renderSlot(e2.$slots, "default")]),
        _: 2
      }, [e2.$slots.title ? {
        name: "title",
        fn: withCtx(() => [renderSlot(e2.$slots, "title")]),
        key: "0"
      } : void 0, e2.$slots.actions ? {
        name: "actions",
        fn: withCtx(() => [renderSlot(e2.$slots, "actions")]),
        key: "1"
      } : void 0]), 1032, [
        "color",
        "bg-color",
        "class",
        "title-class",
        "content-class",
        "title",
        "title-id",
        "aria-labelledby",
        "style"
      ]), [[vShow, a.showContent]])]),
      _: 3
    }, 8, ["name", "onAfterLeave"])]),
    _: 3
  }, 8, [
    "model-value",
    "persistent",
    "persistent-no-animation",
    "onClick",
    "onClose",
    "bg-color",
    "opacity",
    "class"
  ]);
}
var yn = /* @__PURE__ */ G({
  name: "w-dialog",
  expose: ["focus"],
  props: {
    modelValue: { default: true },
    width: {
      type: [Number, String],
      default: 0
    },
    fullscreen: { type: Boolean },
    persistent: { type: Boolean },
    persistentNoAnimation: { type: Boolean },
    tile: { type: Boolean },
    title: { type: String },
    transition: {
      type: String,
      default: "fade"
    },
    titleClass: { type: [
      String,
      Object,
      Array
    ] },
    contentClass: { type: [
      String,
      Object,
      Array
    ] },
    dialogClass: { type: [
      String,
      Object,
      Array
    ] },
    overlayColor: { type: String },
    color: { type: String },
    bgColor: { type: String },
    overlayOpacity: { type: [
      Number,
      String,
      Boolean
    ] },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "before-close",
    "close"
  ],
  provide() {
    return { detachableDefaultRoot: () => this.$refs.dialog.$el || null };
  },
  data() {
    return {
      titleId: `w-dialog-title-${Math.random().toString(36).slice(2, 9)}`,
      showWrapper: this.modelValue,
      showContent: this.modelValue
    };
  },
  computed: {
    titleClasses() {
      return Y(this.titleClass);
    },
    contentClasses() {
      return Y(this.contentClass);
    },
    dialogClasses() {
      return Y(this.dialogClass);
    },
    maxWidth() {
      let e2 = this.width;
      return e2 && parseInt(e2) === +e2 && (e2 += "px"), e2;
    },
    classes() {
      return {
        "w-dialog--fullscreen": this.fullscreen,
        "w-dialog--dark": this.dark,
        "w-dialog--light": this.light
      };
    },
    contentStyles() {
      return { maxWidth: !this.fullscreen && this.maxWidth ? this.maxWidth : null };
    }
  },
  methods: {
    focus() {
      var _a3, _b;
      (_b = (_a3 = this.$refs.overlay) == null ? void 0 : _a3.focus) == null ? void 0 : _b.call(_a3);
    },
    onOutsideClick() {
      this.persistent || (this.showContent = false, this.transition === "fade" && this.onBeforeClose());
    },
    onBeforeClose() {
      this.showWrapper = false, this.$emit("before-close");
    },
    onClose() {
      this.$emit("update:modelValue", false), this.$emit("input", false), this.$emit("close");
    }
  },
  watch: { modelValue(e2) {
    this.showWrapper = e2, this.showContent = e2;
  } }
}, [["render", vn]]), bn = ["role", "aria-orientation"];
function xn(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["w-divider", a.classes]),
    role: e2.$slots.default ? null : "presentation",
    "aria-orientation": n.vertical ? "vertical" : "horizontal"
  }, [renderSlot(e2.$slots, "default")], 10, bn);
}
var Sn = /* @__PURE__ */ G({
  name: "w-divider",
  props: {
    vertical: { type: Boolean },
    color: { type: String },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [],
  computed: { classes() {
    return {
      [`w-divider--has-color ${this.color}`]: this.color,
      [`w-divider--${this.vertical ? "vertical" : "horizontal"}`]: true,
      "w-divider--has-content": this.$slots.default,
      "w-divider--dark": this.dark,
      "w-divider--light": this.light
    };
  } }
}, [["render", xn]]), Cn = { class: "w-drawer-wrap__pushable" };
function wn(t, n, i, a, u, d) {
  let p2 = resolveComponent("w-overlay");
  return u.showWrapper || i.pushContent ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: normalizeClass(["w-drawer-wrap", d.wrapperClasses])
  }, [i.pushContent ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: "w-drawer-wrap__track",
    style: normalizeStyle(d.trackStyles)
  }, [createBaseVNode("div", Cn, [i.noOverlay ? createCommentVNode("", true) : (openBlock(), createBlock(p2, {
    key: 0,
    ref: "overlay",
    modelValue: u.showDrawer,
    "onUpdate:modelValue": n[0] || (n[0] = (e2) => u.showDrawer = e2),
    onClick: d.onOutsideClick,
    persistent: i.persistent,
    "persistent-no-animation": "",
    "bg-color": i.overlayColor || "transparent",
    opacity: i.overlayOpacity
  }, null, 8, [
    "modelValue",
    "onClick",
    "persistent",
    "bg-color",
    "opacity"
  ])), renderSlot(t.$slots, "pushable")]), createVNode(Transition, {
    name: "fade",
    onBeforeLeave: d.onBeforeClose,
    onAfterLeave: d.onClose
  }, {
    default: withCtx(() => [u.showDrawer ? (openBlock(), createBlock(resolveDynamicComponent(i.tag || "aside"), {
      key: 0,
      class: normalizeClass(["w-drawer", d.drawerClasses]),
      ref: "drawer",
      role: "dialog",
      "aria-modal": i.noOverlay ? void 0 : "true",
      "aria-label": i.ariaLabel || void 0,
      style: normalizeStyle(d.styles),
      tabindex: i.noOverlay ? 0 : null,
      onKeydown: n[1] || (n[1] = withKeys(withModifiers((e2) => i.noOverlay && !i.persistent && d.onOutsideClick(), ["stop"]), ["escape"]))
    }, {
      default: withCtx(() => [renderSlot(t.$slots, "default")]),
      _: 3
    }, 40, [
      "aria-modal",
      "aria-label",
      "class",
      "style",
      "tabindex"
    ])) : createCommentVNode("", true)]),
    _: 3
  }, 8, ["onBeforeLeave", "onAfterLeave"])], 4)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [i.noOverlay ? createCommentVNode("", true) : (openBlock(), createBlock(p2, {
    key: 0,
    ref: "overlay",
    modelValue: u.showDrawer,
    "onUpdate:modelValue": n[2] || (n[2] = (e2) => u.showDrawer = e2),
    onClick: d.onOutsideClick,
    persistent: i.persistent,
    "persistent-no-animation": "",
    "bg-color": i.overlayColor,
    opacity: i.overlayOpacity
  }, null, 8, [
    "modelValue",
    "onClick",
    "persistent",
    "bg-color",
    "opacity"
  ])), createVNode(Transition, {
    name: d.transitionName,
    appear: "",
    onBeforeLeave: d.onBeforeClose,
    onAfterLeave: d.onClose
  }, {
    default: withCtx(() => [u.showDrawer ? (openBlock(), createBlock(resolveDynamicComponent(i.tag || "aside"), {
      key: 0,
      class: normalizeClass(["w-drawer", d.drawerClasses]),
      ref: "drawer",
      role: "dialog",
      "aria-modal": i.noOverlay ? void 0 : "true",
      "aria-label": i.ariaLabel || void 0,
      style: normalizeStyle(d.styles),
      tabindex: i.noOverlay ? 0 : null,
      onKeydown: n[3] || (n[3] = withKeys(withModifiers((e2) => i.noOverlay && !i.persistent && d.onOutsideClick(), ["stop"]), ["escape"]))
    }, {
      default: withCtx(() => [renderSlot(t.$slots, "default")]),
      _: 3
    }, 40, [
      "aria-modal",
      "aria-label",
      "class",
      "style",
      "tabindex"
    ])) : createCommentVNode("", true)]),
    _: 3
  }, 8, [
    "name",
    "onBeforeLeave",
    "onAfterLeave"
  ])], 64))], 2)) : createCommentVNode("", true);
}
var Tn = {
  left: "right",
  right: "left",
  top: "down",
  bottom: "up"
}, En = /* @__PURE__ */ G({
  name: "w-drawer",
  expose: ["focus"],
  props: {
    modelValue: { default: true },
    left: { type: Boolean },
    right: { type: Boolean },
    top: { type: Boolean },
    bottom: { type: Boolean },
    persistent: { type: Boolean },
    persistentNoAnimation: { type: Boolean },
    fitContent: { type: Boolean },
    width: { type: [
      Number,
      String,
      Boolean
    ] },
    height: { type: [
      Number,
      String,
      Boolean
    ] },
    zIndex: { type: [
      Number,
      String,
      Boolean
    ] },
    color: { type: String },
    bgColor: { type: String },
    noOverlay: { type: Boolean },
    pushContent: { type: Boolean },
    absolute: { type: Boolean },
    overlayColor: { type: String },
    overlayOpacity: { type: [
      Number,
      String,
      Boolean
    ] },
    drawerClass: { type: String },
    ariaLabel: { type: String },
    tag: {
      type: String,
      default: "aside"
    },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "before-close",
    "close"
  ],
  provide() {
    return { detachableDefaultRoot: () => this.$refs.drawer || null };
  },
  data() {
    return {
      showWrapper: this.modelValue,
      showDrawer: this.modelValue,
      persistentAnimate: false
    };
  },
  computed: {
    size() {
      let e2 = this.width || this.height;
      return e2 && parseInt(e2) == e2 && (e2 += "px"), e2 || false;
    },
    sizeProperty() {
      return ["left", "right"].includes(this.position) && "width" || "height";
    },
    position() {
      return this.left && "left" || this.right && "right" || this.top && "top" || this.bottom && "bottom" || "right";
    },
    wrapperClasses() {
      return {
        "w-drawer-wrap--fixed": !this.absolute && !this.pushContent,
        "w-drawer-wrap--absolute": this.absolute,
        "w-drawer-wrap--push-content": this.pushContent
      };
    },
    drawerClasses() {
      return {
        [this.drawerClass]: true,
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor,
        "w-drawer--open": !!this.showDrawer,
        [`w-drawer--${this.position}`]: true,
        "w-drawer--fit-content": this.fitContent,
        "w-drawer--persistent": this.persistent,
        "w-drawer--persistent-animate": this.persistent && this.persistentAnimate,
        "w-drawer--dark": this.dark,
        "w-drawer--light": this.light
      };
    },
    trackStyles() {
      return this.pushContent && this.showDrawer && { transform: `translateX(${this.position === "left" ? "" : "-"}${this.size || "200px"})` };
    },
    styles() {
      return {
        [`max-${this.sizeProperty}`]: this.size || null,
        zIndex: this.zIndex || this.zIndex === 0 || null
      };
    },
    unmountDrawer() {
      return !this.showWrapper;
    },
    transitionName() {
      return `slide-${Tn[this.position]}`;
    }
  },
  methods: {
    focus() {
      var _a3;
      this.$refs.overlay ? this.$refs.overlay.focus() : q(((_a3 = this.$refs.drawer) == null ? void 0 : _a3.$el) || this.$refs.drawer);
    },
    onBeforeClose() {
      this.$emit("before-close");
    },
    onClose() {
      this.showWrapper = false, this.$emit("update:modelValue", false), this.$emit("input", false), this.$emit("close");
    },
    onOutsideClick() {
      this.persistent ? this.persistentNoAnimation || (this.persistentAnimate = true, setTimeout(() => this.persistentAnimate = false, 200)) : this.showDrawer = false;
    }
  },
  watch: { modelValue(e2) {
    e2 && (this.showWrapper = true), this.showDrawer = e2;
  } }
}, [["render", wn]]);
function Dn(e2, t, n, r, i, a) {
  return openBlock(), createBlock(resolveDynamicComponent(n.tag), { class: normalizeClass(["w-flex", a.classes]) }, {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 8, ["class"]);
}
var On = /* @__PURE__ */ G({
  name: "w-flex",
  props: {
    tag: {
      type: String,
      default: "div"
    },
    column: { type: Boolean },
    grow: { type: Boolean },
    noGrow: { type: Boolean },
    shrink: { type: Boolean },
    noShrink: { type: Boolean },
    fillHeight: { type: Boolean },
    wrap: { type: Boolean },
    alignStart: { type: Boolean },
    alignCenter: { type: Boolean },
    alignEnd: { type: Boolean },
    justifyStart: { type: Boolean },
    justifyCenter: { type: Boolean },
    justifyEnd: { type: Boolean },
    justifySpaceBetween: { type: Boolean },
    justifySpaceAround: { type: Boolean },
    justifySpaceEvenly: { type: Boolean },
    basisZero: { type: Boolean },
    gap: {
      type: [Number, String],
      default: 0
    }
  },
  computed: { classes() {
    return {
      column: this.column,
      grow: this.grow,
      "no-grow": this.noGrow,
      shrink: this.shrink,
      "no-shrink": this.noShrink,
      "fill-height": this.fillHeight,
      wrap: this.wrap,
      "align-start": this.alignStart,
      "align-center": this.alignCenter,
      "align-end": this.alignEnd,
      "justify-start": this.justifyStart,
      "justify-center": this.justifyCenter,
      "justify-end": this.justifyEnd,
      "justify-space-between": this.justifySpaceBetween,
      "justify-space-around": this.justifySpaceAround,
      "justify-space-evenly": this.justifySpaceEvenly,
      "basis-zero": this.basisZero,
      [`gap${this.gap}`]: ~~this.gap
    };
  } }
}, [["render", Dn]]);
function kn(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("form", {
    class: normalizeClass(["w-form", a.classes]),
    onSubmit: t[0] || (t[0] = (...e3) => a.onSubmit && a.onSubmit(...e3)),
    onReset: t[1] || (t[1] = (...e3) => a.reset && a.reset(...e3)),
    novalidate: ""
  }, [renderSlot(e2.$slots, "default")], 34);
}
var An = async (e2, t) => {
  for (let n of e2) if (await t(n)) return true;
  return false;
}, jn = /* @__PURE__ */ G({
  name: "w-form",
  props: {
    modelValue: {},
    allowSubmit: { type: Boolean },
    noKeyupValidation: { type: Boolean },
    noBlurValidation: { type: Boolean },
    errorPlaceholders: { type: Boolean },
    validationColor: {
      type: String,
      default: "error"
    },
    disabled: { type: Boolean },
    readonly: { type: Boolean }
  },
  emits: [
    "submit",
    "before-validate",
    "validate",
    "success",
    "error",
    "reset",
    "input",
    "update:modelValue",
    "update:errorsCount"
  ],
  provide() {
    return {
      formRegister: this.register,
      formUnregister: this.unregister,
      validateElement: this.validateElement,
      formProps: this.$props
    };
  },
  data: () => ({
    formElements: [],
    status: null,
    errorsCount: 0
  }),
  computed: { classes() {
    return {
      "w-form--pristine": this.status === null,
      "w-form--error": this.status === false,
      "w-form--success": this.status === true,
      "w-form--error-placeholders": this.errorPlaceholders
    };
  } },
  methods: {
    register(e2) {
      this.formElements.push(e2);
    },
    unregister(e2) {
      this.formElements = this.formElements.filter((t) => t !== e2);
    },
    async validate(e2) {
      this.$emit("before-validate", {
        e: e2,
        errorsCount: this.errorsCount
      });
      let t = 0;
      return await (async () => {
        var _a3;
        for (let e3 of this.formElements) !((_a3 = e3.validators) == null ? void 0 : _a3.length) || e3.disabled || e3.readonly || (await this.checkElementValidators(e3), t += ~~!e3.Validation.isValid, e3.$emit("update:valid", e3.Validation.isValid));
      })(), this.updateErrorsCount(t), this.status = !t, this.$emit("validate", {
        e: e2,
        errorsCount: t
      }), this.$emit(this.status ? "success" : "error", {
        e: e2,
        errorsCount: t
      }), this.status;
    },
    async validateElement(e2) {
      return await this.checkElementValidators(e2), this.updateErrorsCount(), e2.Validation.isValid;
    },
    async checkElementValidators(e2) {
      let t = false, n = "";
      await An(e2.validators, async (r) => {
        let i = await (typeof r == "function" && r(e2.inputValue));
        return t = typeof i != "string", n = t ? "" : i, !t;
      }), e2.hasJustReset = false, e2.Validation.isValid = t, e2.Validation.message = n;
    },
    reset(e2) {
      this.status = null, this.formElements.forEach((e3) => e3.reset()), this.updateErrorsCount(0, true), this.$emit("reset", e2);
    },
    updateErrorsCount(e2 = null, t = false) {
      this.errorsCount = e2 === null ? this.formElements.reduce((e3, t2) => e3 + ~~(t2.Validation.isValid === false), 0) : e2, this.status = t ? null : !this.errorsCount, this.$emit("update:modelValue", this.status), this.$emit("input", this.status), this.$emit("update:errorsCount", this.errorsCount);
    },
    onSubmit(e2) {
      this.validate(e2), this.$emit("submit", e2), this.allowSubmit && this.status || e2.preventDefault();
    }
  },
  created() {
    this.status = this.modelValue || null;
  },
  watch: { modelValue(e2) {
    (this.status === false && e2 || e2 === null && this.status !== null) && this.reset(), this.status = e2;
  } }
}, [["render", kn]]);
function Mn(e2, t, n, r, i, a) {
  let o = resolveComponent("w-transition-expand");
  return openBlock(), createElementBlock("div", { class: normalizeClass(a.classes) }, [createBaseVNode("div", { class: normalizeClass(["w-flex grow", [n.column ? "column" : "align-center", n.wrap ? "wrap" : ""]]) }, [renderSlot(e2.$slots, "default")], 2), createVNode(o, { y: "" }, {
    default: withCtx(() => [e2.Validation.message ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: normalizeClass(["w-form-el__error", a.formProps.validationColor])
    }, [renderSlot(e2.$slots, "error-message", { message: e2.Validation.message }, () => [createTextVNode(toDisplayString(e2.Validation.message), 1)])], 2)) : createCommentVNode("", true)]),
    _: 3
  })], 2);
}
var Nn = /* @__PURE__ */ G({
  name: "w-form-element",
  props: {
    valid: { required: true },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    inputValue: { required: true },
    validators: { type: Array },
    noBlurValidation: { type: Boolean },
    isFocused: { default: false },
    column: { default: false },
    wrap: { default: false }
  },
  inject: {
    formRegister: { default: null },
    formUnregister: { default: null },
    validateElement: { default: null },
    formProps: { default: () => ({
      noKeyupValidation: false,
      noBlurValidation: false,
      validationColor: "error",
      disabled: false,
      readonly: false
    }) }
  },
  emits: ["reset", "update:valid"],
  data: () => ({
    Validation: {
      isValid: null,
      message: ""
    },
    hasJustReset: false
  }),
  computed: {
    classes() {
      return ["w-form-el", [
        "w-form-el--error error",
        "w-form-el--success",
        "w-form-el--pristine"
      ][this.Validation.isValid === null ? 2 : ~~this.Validation.isValid]];
    },
    shouldSkipBlurValidation() {
      return this.noBlurValidation === true || this.noBlurValidation !== false && !!this.formProps.noBlurValidation;
    }
  },
  methods: {
    reset() {
      this.$emit("reset"), this.$emit("update:valid", null), this.Validation.message = "", this.Validation.isValid = null, this.hasJustReset = true;
    },
    async validate() {
      this.$emit("update:valid", await this.validateElement(this));
    }
  },
  watch: {
    async inputValue() {
      if (this.hasJustReset) return this.hasJustReset = false;
      !this.formProps.noKeyupValidation && this.validators && this.$emit("update:valid", await this.validateElement(this));
    },
    async isFocused(e2) {
      e2 ? this.hasJustReset = false : !this.shouldSkipBlurValidation && this.validators && !this.readonly && this.$emit("update:valid", await this.validateElement(this));
    }
  },
  created() {
    this.formRegister && this.formRegister(this);
  },
  beforeUnmount() {
    this.formUnregister && this.formUnregister(this);
  }
}, [["render", Mn]]);
function Pn(e2, t, n, r, i, a) {
  return openBlock(), createBlock(resolveDynamicComponent(n.tag), { class: normalizeClass(["w-grid", a.classes]) }, {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 8, ["class"]);
}
var Fn = /* @__PURE__ */ G({
  name: "w-grid",
  props: {
    tag: {
      type: String,
      default: "div"
    },
    columns: { type: [
      Number,
      Object,
      String
    ] },
    gap: {
      type: [
        Number,
        Object,
        String
      ],
      default: 0
    }
  },
  computed: {
    breakpointsColumns() {
      let e2 = {
        xs: 0,
        sm: 0,
        md: 0,
        lg: 0,
        xl: 0
      };
      switch (typeof this.columns) {
        case "object":
          e2 = Object.assign(e2, this.columns);
          break;
        case "number":
        case "string":
          e2 = Object.keys(e2).reduce((e3, t) => e3[t] = ~~this.columns, {});
      }
      return e2;
    },
    breakpointsGap() {
      let e2 = {
        xs: 0,
        sm: 0,
        md: 0,
        lg: 0,
        xl: 0
      };
      switch (typeof this.gap) {
        case "object":
          e2 = Object.assign(e2, this.gap);
          break;
        case "number":
        case "string":
          e2 = Object.keys(e2).reduce((e3, t) => e3[t] = ~~this.gap, {});
      }
      return e2;
    },
    classes() {
      let e2 = null;
      typeof this.columns == "object" && (e2 = Object.entries(this.breakpointsColumns).reduce((e3, [t2, n]) => (e3[`${t2}-columns${n}`] = true, e3), {}));
      let t = null;
      return typeof this.gap == "object" && (t = Object.entries(this.breakpointsGap).reduce((e3, [t2, n]) => (e3[`${t2}-gap${n}`] = true, e3), {})), {
        ...e2 || { [`columns${this.columns}`]: this.columns },
        ...t || { [`gap${this.gap}`]: this.gap }
      };
    }
  }
}, [["render", Pn]]);
function In(t, n, r, i, a, l) {
  return openBlock(), createBlock(resolveDynamicComponent(r.tag || "i"), {
    class: normalizeClass(["w-icon", l.classes]),
    role: r.ariaLabel ? "img" : void 0,
    "aria-label": r.ariaLabel || void 0,
    "aria-hidden": r.ariaLabel ? void 0 : "true",
    style: normalizeStyle(l.readIcon() && l.styles)
  }, {
    default: withCtx(() => [l.hasLigature ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(t.icon), 1)], 64)) : createCommentVNode("", true)]),
    _: 1
  }, 8, [
    "class",
    "role",
    "aria-label",
    "aria-hidden",
    "style"
  ]);
}
var Ln = /* @__PURE__ */ G({
  name: "w-icon",
  props: {
    tag: {
      type: String,
      default: "i"
    },
    ariaLabel: { type: String },
    color: { type: String },
    bgColor: { type: String },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    spin: { type: Boolean },
    spinA: { type: Boolean },
    rotate135a: { type: Boolean },
    rotate90a: { type: Boolean },
    rotate45a: { type: Boolean },
    rotate45: { type: Boolean },
    rotate90: { type: Boolean },
    rotate135: { type: Boolean },
    rotate180: { type: Boolean },
    flipX: { type: Boolean },
    flipY: { type: Boolean },
    size: { type: [Number, String] }
  },
  emits: [],
  data: () => ({
    icon: "",
    fontName: ""
  }),
  computed: {
    hasLigature() {
      return this.$waveui.config.iconsLigature === this.fontName;
    },
    forcedSize() {
      return this.size && (isNaN(this.size) ? this.size : `${this.size}px`);
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    classes() {
      return {
        [this.fontName]: true,
        [!this.hasLigature && this.icon]: !this.hasLigature && this.icon,
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor,
        [`size--${this.presetSize}`]: this.presetSize && !this.forcedSize,
        "w-icon--spin": this.spin,
        "w-icon--spin-a": this.spinA,
        "w-icon--rotate45": this.rotate45,
        "w-icon--rotate90": this.rotate90,
        "w-icon--rotate135": this.rotate135,
        "w-icon--rotate180": this.rotate180,
        "w-icon--rotate-45": this.rotate45a,
        "w-icon--rotate-90": this.rotate90a,
        "w-icon--rotate-135": this.rotate135a,
        "w-icon--flip-x": this.flipX,
        "w-icon--flip-y": this.flipY
      };
    },
    styles() {
      return this.forcedSize && `font-size: ${this.forcedSize}`;
    }
  },
  methods: { readIcon() {
    var _a3, _b, _c, _d;
    let { default: e2 } = this.$slots, [t = "", n = ""] = typeof e2 == "function" && ((_d = (_c = (_b = (_a3 = e2()) == null ? void 0 : _a3[0]) == null ? void 0 : _b.children) == null ? void 0 : _c.trim()) == null ? void 0 : _d.split(" ")) || [];
    return this.fontName = t, this.icon = n, true;
  } }
}, [["render", In]]), Rn = {
  key: 0,
  class: "w-image__loader"
}, zn = ["innerHTML"];
function Bn(e2, t, n, i, a, l) {
  let u = resolveComponent("w-progress");
  return openBlock(), createBlock(resolveDynamicComponent(l.wrapperTag), {
    class: normalizeClass(["w-image", l.wrapperClasses]),
    ref: "imageWrap",
    style: normalizeStyle(l.wrapperStyles),
    onError: t[0] || (t[0] = (e3) => a.error = true)
  }, {
    default: withCtx(() => [
      createVNode(Transition, {
        name: n.transition,
        appear: ""
      }, {
        default: withCtx(() => [a.loaded ? (openBlock(), createBlock(resolveDynamicComponent(l.normalized.tag), {
          key: 0,
          class: normalizeClass(["w-image__image", l.imageClasses]),
          style: normalizeStyle(l.imageStyles),
          src: l.normalized.tag === "img" ? a.computedImg.src : null
        }, null, 8, [
          "class",
          "style",
          "src"
        ])) : createCommentVNode("", true)]),
        _: 1
      }, 8, ["name"]),
      !n.noSpinner && a.loading ? (openBlock(), createElementBlock("span", Rn, [e2.$slots.loading ? renderSlot(e2.$slots, "loading", {}, void 0, void 0, 0) : (openBlock(), createBlock(u, mergeProps({
        key: 1,
        circle: "",
        indeterminate: ""
      }, n.spinnerColor ? { color: n.spinnerColor } : {}), null, 16))])) : createCommentVNode("", true),
      e2.$slots.default ? (openBlock(), createBlock(resolveDynamicComponent(l.wrapperTag), {
        key: 1,
        class: normalizeClass(["w-image__content", n.contentClass])
      }, {
        default: withCtx(() => [renderSlot(e2.$slots, "default")]),
        _: 3
      }, 8, ["class"])) : createCommentVNode("", true),
      e2.$slots.caption ? (openBlock(), createElementBlock("figcaption", {
        key: 2,
        class: normalizeClass(["w-image__caption caption", n.captionClass])
      }, [renderSlot(e2.$slots, "caption")], 2)) : n.caption ? (openBlock(), createElementBlock("figcaption", {
        key: 3,
        class: normalizeClass(["w-image__caption caption", n.captionClass]),
        innerHTML: n.caption
      }, null, 10, zn)) : createCommentVNode("", true)
    ]),
    _: 3
  }, 40, ["class", "style"]);
}
var Vn = /* @__PURE__ */ G({
  name: "w-image",
  props: {
    tag: {
      type: String,
      default: "span"
    },
    src: { type: String },
    width: { type: [Number, String] },
    height: { type: [Number, String] },
    maxWidth: { type: [Number, String] },
    maxHeight: { type: [Number, String] },
    ratio: { type: [Number, String] },
    lazy: { type: Boolean },
    absolute: { type: Boolean },
    fixed: { type: Boolean },
    contain: { type: Boolean },
    noSpinner: { type: Boolean },
    spinnerColor: { type: String },
    fallback: { type: String },
    transition: {
      type: String,
      default: "fade"
    },
    contentClass: { type: [
      String,
      Array,
      Object
    ] },
    caption: { type: String },
    captionClass: { type: String }
  },
  emits: [
    "loading",
    "loaded",
    "error"
  ],
  data() {
    return {
      loading: false,
      loaded: false,
      error: false,
      computedImg: {
        src: "",
        width: 0,
        height: 0,
        ratio: 0
      }
    };
  },
  computed: {
    normalized() {
      return {
        width: (isNaN(this.width) ? this.width : `${this.width}px`) || null,
        height: (isNaN(this.height) ? this.height : `${this.height}px`) || null,
        maxWidth: (isNaN(this.maxWidth) ? this.maxWidth : `${this.maxWidth}px`) || null,
        maxHeight: (isNaN(this.maxHeight) ? this.maxHeight : `${this.maxHeight}px`) || null,
        ratio: parseFloat(this.ratio) || void 0,
        tag: this.tag === "img" || this.tag === "figure" || this.caption ? "img" : "span"
      };
    },
    wrapperTag() {
      return this.caption || this.tag === "figure" ? "figure" : ["span", "div"].includes(this.tag) ? this.tag : "span";
    },
    wrapperClasses() {
      return {
        "w-image--absolute": this.absolute,
        "w-image--fixed": this.fixed,
        "w-image--has-ratio": this.normalized.ratio,
        "w-image--error": this.error
      };
    },
    wrapperStyles() {
      let e2 = this.normalized.width, t = this.normalized.height, n = this.normalized.maxWidth, r = this.normalized.ratio;
      return r && !e2 && !t ? e2 = "100%" : !e2 && !t ? (e2 = "100%", n = this.normalized.maxWidth || `${this.computedImg.width}px`, r || (r = this.computedImg.width / this.computedImg.height)) : (e2 && !t || t && !e2) && (r || (r = this.computedImg.width / this.computedImg.height)), {
        width: e2,
        height: t,
        maxWidth: n,
        maxHeight: this.normalized.maxHeight,
        aspectRatio: r
      };
    },
    imageClasses() {
      return {
        "w-image__image--loading": this.loading,
        "w-image__image--loaded": this.loaded,
        "w-image__image--contain": this.contain
      };
    },
    imageStyles() {
      return { "background-image": this.normalized.tag !== "img" && this.loaded ? `url('${this.computedImg.src}')` : null };
    }
  },
  methods: { loadImage(e2 = false) {
    if (!this.loading) return this.loading = true, this.loaded = false, this.$emit("loading", e2 ? this.fallback : this.src), new Promise((t) => {
      let n = new Image();
      n.onload = (r) => (this.computedImg.width = r.target.width, this.computedImg.height = r.target.height, this.computedImg.ratio = r.target.height / r.target.width, this.loading = false, this.loaded = true, this.computedImg.src = e2 ? this.fallback : this.src, this.$emit("loaded", this.computedImg.src), t(n)), n.onerror = (t2) => {
        this.error = true, this.$emit("error", t2, this.$refs.imageWrap), this.fallback && !e2 ? (this.loading = false, this.loadImage(true)) : (this.loading = false, this.loaded = false);
      }, n.src = e2 ? this.fallback : this.src;
    });
  } },
  mounted() {
    if (!this.src) return fe("The w-image component was used without src.");
    if (this.lazy) {
      let e2 = new IntersectionObserver((t) => {
        var _a3;
        ((_a3 = t[0]) == null ? void 0 : _a3.isIntersecting) && (this.loadImage(), e2.disconnect());
      }, this.intersectionConfig);
      e2.observe(this.$el);
    } else this.loadImage();
  },
  watch: { src() {
    this.loadImage();
  } }
}, [["render", Bn]]), Hn = ["name"], Un = ["for"], Wn = [
  "id",
  "type",
  "name",
  "placeholder",
  "step",
  "min",
  "max",
  "minlength",
  "maxlength",
  "readonly",
  "aria-readonly",
  "aria-invalid",
  "disabled",
  "required",
  "tabindex"
], Gn = [
  "id",
  "name",
  "multiple",
  "disabled",
  "data-progress"
], Kn = {
  class: "w-input__no-file",
  key: "no-file"
}, qn = ["for"], Jn = ["src"], Yn = ["for"];
function Xn(t, n, r, a, u, p2) {
  let m = resolveComponent("w-icon"), h2 = resolveComponent("w-progress");
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: u.inputValue,
    disabled: t.isDisabled,
    readonly: t.isReadonly,
    isFocused: u.isFocused,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[10] || (n[10] = (e2) => t.valid = e2),
    onReset: n[11] || (n[11] = (e2) => {
      t.$emit("update:modelValue", u.inputValue = ""), t.$emit("input", "");
    }),
    wrap: p2.hasLabel && r.labelPosition !== "inside",
    class: p2.classes,
    style: t.$attrs.style
  }), {
    default: withCtx(() => [r.type === "hidden" ? withDirectives((openBlock(), createElementBlock("input", {
      key: 0,
      type: "hidden",
      name: t.name || null,
      "onUpdate:modelValue": n[0] || (n[0] = (e2) => u.inputValue = e2)
    }, null, 8, Hn)), [[vModelText, u.inputValue]]) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
      r.labelPosition === "left" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-input__label w-input__label--left w-form-el-shakable", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, Un)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
      createBaseVNode("div", { class: normalizeClass(["w-input__input-wrap", p2.inputWrapClasses]) }, [
        renderSlot(t.$slots, "icon-left", { inputId: t.inputId }, () => [r.innerIconLeft ? (openBlock(), createBlock(m, {
          key: 0,
          class: "w-input__icon w-input__icon--inner-left",
          tag: "label",
          for: t.inputId,
          onClick: n[1] || (n[1] = (e2) => t.$emit("click:inner-icon-left", e2))
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(r.innerIconLeft), 1)]),
          _: 1
        }, 8, ["for"])) : createCommentVNode("", true)]),
        r.type === "file" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createBaseVNode("input", mergeProps({
          ref: "input",
          id: t.inputId,
          type: "file",
          name: t.name || null,
          onFocus: n[6] || (n[6] = (...e2) => p2.onFocus && p2.onFocus(...e2)),
          onBlur: n[7] || (n[7] = (...e2) => p2.onBlur && p2.onBlur(...e2)),
          onChange: n[8] || (n[8] = (...e2) => p2.onFileChange && p2.onFileChange(...e2)),
          multiple: r.multiple || null
        }, p2.attrs, {
          disabled: t.isDisabled || null,
          "data-progress": p2.overallFilesProgress
        }), null, 16, Gn), createVNode(TransitionGroup, {
          class: "w-input__input w-input__input--file",
          tag: "label",
          name: "fade",
          for: t.inputId
        }, {
          default: withCtx(() => [!u.inputFiles.length && u.isFocused ? (openBlock(), createElementBlock("span", Kn, [renderSlot(t.$slots, "no-file", {}, () => [t.$slots["no-file"] === void 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode("No file")], 64)) : createCommentVNode("", true)])])) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(u.inputFiles, (e2, t2) => (openBlock(), createElementBlock("span", { key: e2.lastModified }, [
            createTextVNode(toDisplayString(t2 ? ", " : ""), 1),
            (openBlock(), createElementBlock("span", {
              class: "filename",
              key: `${t2}b`
            }, toDisplayString(e2.base), 1)),
            createTextVNode(toDisplayString(e2.extension ? `.${e2.extension}` : ""), 1)
          ]))), 128))]),
          _: 3
        }, 8, ["for"])], 64)) : withDirectives((openBlock(), createElementBlock("input", mergeProps({
          key: 0,
          class: "w-input__input",
          ref: "input",
          "onUpdate:modelValue": n[2] || (n[2] = (e2) => u.inputValue = e2),
          onInput: n[3] || (n[3] = (...e2) => p2.onInput && p2.onInput(...e2)),
          onFocus: n[4] || (n[4] = (...e2) => p2.onFocus && p2.onFocus(...e2)),
          onBlur: n[5] || (n[5] = (...e2) => p2.onBlur && p2.onBlur(...e2)),
          id: t.inputId,
          type: r.type,
          name: t.inputName,
          placeholder: r.placeholder || null,
          step: r.step || null,
          min: r.min || null,
          max: r.max || null,
          minlength: r.minlength || null,
          maxlength: r.maxlength || null,
          readonly: t.isReadonly || null,
          "aria-readonly": t.isReadonly ? "true" : "false",
          "aria-invalid": t.valid === false ? "true" : void 0,
          disabled: t.isDisabled || null,
          required: t.required || null,
          tabindex: t.tabindex || null
        }, p2.attrs, { class: r.inputClass }), null, 16, Wn)), [[vModelDynamic, u.inputValue]]),
        r.labelPosition === "inside" && p2.showLabelInside ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
          key: 0,
          class: normalizeClass(["w-input__label w-input__label--inside w-form-el-shakable", t.labelClasses])
        }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 2)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
        renderSlot(t.$slots, "icon-right", { inputId: t.inputId }, () => [r.innerIconRight ? (openBlock(), createBlock(m, {
          key: 0,
          class: "w-input__icon w-input__icon--inner-right",
          tag: "label",
          for: t.inputId,
          onClick: n[9] || (n[9] = (e2) => t.$emit("click:inner-icon-right", e2))
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(r.innerIconRight), 1)]),
          _: 1
        }, 8, ["for"])) : createCommentVNode("", true)]),
        p2.hasLoading || r.showProgress && (p2.uploadInProgress || p2.uploadComplete) ? (openBlock(), createBlock(h2, {
          key: 3,
          class: "fill-width",
          size: "2",
          color: r.progressColor || r.color,
          "model-value": r.showProgress ? (p2.uploadInProgress || p2.uploadComplete) && p2.overallFilesProgress : p2.loadingValue
        }, null, 8, ["color", "model-value"])) : createCommentVNode("", true)
      ], 2),
      r.type === "file" && r.preview && u.inputFiles.length ? (openBlock(), createElementBlock("label", {
        key: 1,
        class: "d-flex",
        for: t.inputId
      }, [(openBlock(true), createElementBlock(Fragment, null, renderList(u.inputFiles, (t2, n2) => (openBlock(), createElementBlock(Fragment, null, [t2.progress < 100 ? (openBlock(), createElementBlock("i", {
        class: "w-icon wi-spinner w-icon--spin size--sm w-input__file-preview primary",
        key: `${n2}a`
      })) : t2.preview ? (openBlock(), createElementBlock("img", {
        class: "w-input__file-preview",
        key: `${n2}b`,
        src: t2.preview,
        alt: ""
      }, null, 8, Jn)) : (openBlock(), createElementBlock("i", {
        class: normalizeClass(["w-icon w-input__file-preview primary size--md", r.preview && typeof r.preview == "string" ? r.preview : "wi-file"]),
        key: `${n2}c`
      }, null, 2))], 64))), 256))], 8, qn)) : createCommentVNode("", true),
      r.labelPosition === "right" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-input__label w-input__label--right w-form-el-shakable", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, Yn)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
    ], 64))]),
    _: 3
  }, 16, [
    "valid",
    "wrap",
    "class",
    "style"
  ]);
}
var Zn = /* @__PURE__ */ G({
  name: "w-input",
  expose: ["focus"],
  mixins: [Q, $],
  inheritAttrs: false,
  setup() {
    return Z();
  },
  props: {
    modelValue: { default: "" },
    type: {
      type: String,
      default: "text"
    },
    label: { type: String },
    labelPosition: {
      type: String,
      default: "inside"
    },
    innerIconLeft: { type: String },
    innerIconRight: { type: String },
    staticLabel: { type: Boolean },
    placeholder: { type: String },
    color: {
      type: String,
      default: "primary"
    },
    bgColor: { type: String },
    labelColor: {
      type: String,
      default: "primary"
    },
    progressColor: { type: String },
    minlength: { type: [Number, String] },
    maxlength: { type: [Number, String] },
    step: { type: [Number, String] },
    min: { type: [Number, String] },
    max: { type: [Number, String] },
    outline: { type: Boolean },
    round: { type: Boolean },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    multiple: { type: Boolean },
    preview: {
      type: [Boolean, String],
      default: true
    },
    loading: {
      type: [Boolean, Number],
      default: false
    },
    showProgress: { type: [Boolean] },
    files: { type: Array },
    dark: { type: Boolean },
    light: { type: Boolean },
    inputClass: { type: String }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus",
    "blur",
    "click:inner-icon-left",
    "click:inner-icon-right",
    "update:overallProgress"
  ],
  data() {
    return {
      inputValue: this.modelValue,
      inputNumberError: false,
      isFocused: false,
      inputFiles: [],
      fileReader: null,
      isAutofilled: false
    };
  },
  computed: {
    attrs() {
      let { class: e2, style: t, ...n } = this.$attrs;
      return this.type === "file" && !this.inputFiles.length && (n.value = null), n;
    },
    hasValue() {
      switch (this.type) {
        case "file":
          return !!this.inputFiles.length;
        case "number":
          return this.inputValue || this.inputValue === 0 || this.inputNumberError;
        case "date":
        case "time":
          return true;
        default:
          return this.inputValue || this.inputValue === 0;
      }
    },
    hasLabel() {
      return this.label || this.$slots.default;
    },
    hasLoading() {
      return ![void 0, false].includes(this.loading);
    },
    loadingValue() {
      let e2;
      return typeof this.loading == "number" ? e2 = this.loading : this.loading && (e2 = this.type === "file" && this.overallFilesProgress ? this.overallFilesProgress : void 0), e2;
    },
    showLabelInside() {
      return !this.staticLabel || !this.hasValue && !this.placeholder;
    },
    overallFilesProgress() {
      let e2 = +this.inputFiles.reduce((e3, t) => e3 + t.progress, 0) / this.inputFiles.length;
      return this.$emit("update:overallProgress", this.inputFiles.length ? e2 : 0), e2;
    },
    uploadInProgress() {
      return this.overallFilesProgress > 0 && this.overallFilesProgress < 100;
    },
    uploadComplete() {
      return this.overallFilesProgress === 100;
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    classes() {
      return {
        "w-input": true,
        "w-input--file": this.type === "file",
        "w-input--disabled": this.isDisabled,
        "w-input--readonly": this.isReadonly,
        [`w-input--${this.hasValue || this.isAutofilled ? "filled" : "empty"}`]: true,
        "w-input--focused": this.isFocused && !this.isReadonly,
        "w-input--dark": this.dark,
        "w-input--light": this.light,
        "w-input--floating-label": this.hasLabel && this.labelPosition === "inside" && !this.staticLabel,
        "w-input--no-padding": !this.outline && !this.bgColor && !this.shadow && !this.round,
        "w-input--has-placeholder": this.placeholder,
        "w-input--inner-icon-left": this.innerIconLeft,
        "w-input--inner-icon-right": this.innerIconRight,
        [`size--${this.presetSize}`]: !!this.presetSize,
        [this.$attrs.class]: !!this.$attrs.class
      };
    },
    inputWrapClasses() {
      return {
        [this.valid === false ? this.validationColor : this.color]: this.color || this.valid === false,
        [`${this.bgColor}--bg`]: this.bgColor,
        "w-input__input-wrap--file": this.type === "file",
        "w-input__input-wrap--round": this.round,
        "w-input__input-wrap--tile": this.tile,
        "w-input__input-wrap--box": this.outline || this.bgColor || this.shadow,
        "w-input__input-wrap--underline": !this.outline,
        "w-input__input-wrap--shadow": this.shadow,
        "w-input__input-wrap--no-padding": !this.outline && !this.bgColor && !this.shadow && !this.round,
        "w-input__input-wrap--loading": this.loading || this.showProgress && this.uploadInProgress,
        "w-input__input-wrap--upload-complete": this.uploadComplete
      };
    }
  },
  methods: {
    onInput(e2) {
      this.inputNumberError = e2.target.validity.badInput, this.$emit("update:modelValue", this.inputValue), this.$emit("input", this.inputValue);
    },
    onFocus(e2) {
      this.isFocused = true, this.$emit("focus", e2);
    },
    onBlur(e2) {
      this.isFocused = false, this.$emit("blur", e2);
    },
    onFileChange(e2) {
      this.inputFiles = [...e2.target.files].map((e3) => {
        let [, t2 = "", n = "", r = ""] = e3.name.match(/^(.*?)\.([^.]*)$|(.*)/), i = /* @__PURE__ */ reactive({
          name: e3.name,
          base: t2 || r,
          extension: n,
          type: e3.type,
          size: e3.size,
          lastModified: e3.lastModified,
          preview: null,
          progress: 0,
          file: e3
        });
        return this.readFile(e3, i), i;
      });
      let t = this.multiple ? this.inputFiles : this.inputFiles[0];
      this.$emit("update:modelValue", t), this.$emit("input", t);
    },
    readFile(e2, t) {
      var _a3;
      let n = new FileReader(), r = typeof this.preview == "string", i = (_a3 = e2.type) == null ? void 0 : _a3.startsWith("image/");
      this.preview && !r && i ? n.addEventListener("load", (e3) => {
        t.preview = e3.target.result;
      }) : delete t.preview, n.addEventListener("progress", (e3) => {
        e3.loaded && e3.total && (t.progress = e3.loaded * 100 / e3.total);
      }), n.readAsDataURL(e2);
    }
  },
  mounted() {
    setTimeout(() => {
      var _a3;
      ((_a3 = this.$refs.input) == null ? void 0 : _a3.matches(":-webkit-autofill")) && (this.isAutofilled = true);
    }, 400);
  },
  watch: { modelValue(e2) {
    this.inputValue = e2, !e2 && e2 !== 0 && (this.isAutofilled = false, this.inputFiles = []);
  } }
}, [["render", Xn]]);
function Qn(t, n, r, i, a, l) {
  let f = resolveComponent("w-icon"), p2 = resolveComponent("w-list", true);
  return openBlock(), createElementBlock("ul", { class: normalizeClass(["w-list", l.classes]) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(t.listItems, (e2, i2) => (openBlock(), createElementBlock("li", {
    class: normalizeClass(["w-list__item", { "w-list__item--parent": (e2.children || []).length }]),
    key: i2
  }, [
    r.icon ? (openBlock(), createBlock(f, {
      key: 0,
      class: "w-list__item-bullet"
    }, {
      default: withCtx(() => [createTextVNode(toDisplayString(r.icon), 1)]),
      _: 1
    })) : createCommentVNode("", true),
    t.$slots[`item.${i2 + 1}`] || t.$slots.item || t.$slots.default ? (openBlock(), createBlock(resolveDynamicComponent(r.checklist ? "w-checkbox" : r.nav && !e2.disabled && e2.route ? l.hasRouter ? "router-link" : "a" : "div"), mergeProps({
      key: 1,
      class: "w-list__item-label"
    }, { ref_for: true }, l.liLabelProps(e2, i2, e2._selected)), {
      default: withCtx(() => [t.$slots[`item.${i2 + 1}`] ? renderSlot(t.$slots, `item.${i2 + 1}`, {
        item: l.cleanLi(e2),
        index: i2 + 1,
        selected: e2._selected
      }, void 0, void 0, 0) : t.$slots.item ? renderSlot(t.$slots, "item", {
        item: l.cleanLi(e2),
        index: i2 + 1,
        selected: e2._selected
      }, void 0, void 0, 1) : renderSlot(t.$slots, "default", {
        item: l.cleanLi(e2),
        index: i2 + 1,
        selected: e2._selected
      }, () => [createTextVNode(toDisplayString(e2._label), 1)], void 0, 2)]),
      _: 2
    }, 1040)) : (openBlock(), createBlock(resolveDynamicComponent(r.checklist ? "w-checkbox" : r.nav && !e2.disabled && e2.route ? l.hasRouter ? "router-link" : "a" : "div"), mergeProps({
      key: 2,
      class: "w-list__item-label"
    }, { ref_for: true }, l.liLabelProps(e2, i2, e2._selected)), null, 16)),
    (e2.children || []).length ? (openBlock(), createBlock(p2, mergeProps({
      key: 3,
      ref_for: true
    }, t.$props, {
      items: e2.children,
      depth: r.depth + 1,
      "onUpdate:modelValue": n[0] || (n[0] = (e3) => t.$emit("update:modelValue", e3)),
      onInput: n[1] || (n[1] = (e3) => t.$emit("input", e3)),
      onItemClick: n[2] || (n[2] = (e3) => t.$emit("item-click", e3)),
      onItemSelect: n[3] || (n[3] = (e3) => t.$emit("item-select", e3))
    }), createSlots({ _: 2 }, [t.$slots.item ? {
      name: "item",
      fn: withCtx(({ item: e3, index: n2, selected: r2 }) => [renderSlot(t.$slots, "item", {
        item: l.cleanLi(e3),
        index: n2,
        selected: r2
      })]),
      key: "0"
    } : {
      name: "default",
      fn: withCtx(({ item: e3, index: n2, selected: i3 }) => [renderSlot(t.$slots, "default", {
        item: l.cleanLi(e3),
        index: n2,
        selected: i3
      }, () => [createTextVNode(toDisplayString(e3[r.itemLabelKey]), 1)])]),
      key: "1"
    }]), 1040, ["items", "depth"])) : createCommentVNode("", true)
  ], 2))), 128))], 2);
}
var $n = /* @__PURE__ */ G({
  name: "w-list",
  focusable: true,
  expose: ["focus"],
  mixins: [X, J],
  setup() {
    return { waveUiUseId: useId() };
  },
  props: {
    items: {
      type: [Array, Number],
      required: true
    },
    modelValue: {},
    checklist: { type: Boolean },
    roundCheckboxes: { type: Boolean },
    multiple: { type: Boolean },
    addIds: { type: [Boolean, String] },
    hover: { type: Boolean },
    color: { type: String },
    selectionColor: { type: String },
    bgColor: { type: String },
    nav: { type: Boolean },
    icon: {
      type: String,
      default: ""
    },
    itemLabelKey: {
      type: String,
      default: "label"
    },
    itemValueKey: {
      type: String,
      default: "value"
    },
    itemClassKey: {
      type: String,
      default: "class"
    },
    itemColorKey: {
      type: String,
      default: "color"
    },
    itemRouteKey: {
      type: String,
      default: "route"
    },
    itemClass: { type: String },
    depth: {
      type: Number,
      default: 0
    },
    returnObject: { type: Boolean },
    mandatory: { type: Boolean },
    noUnselect: { type: Boolean },
    arrowsNavigation: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "item-click",
    "item-select",
    "keydown:escape",
    "keydown:enter"
  ],
  data: () => ({ listItems: [] }),
  computed: {
    hasRouter() {
      return "$router" in this;
    },
    listId() {
      return this.addIds ? typeof this.addIds == "string" ? this.addIds : `w-list--${this.waveUiUseId}` : null;
    },
    selectedItems() {
      return this.listItems.filter((e2) => e2._selected);
    },
    enabledItemsIndexes() {
      return this.listItems.filter((e2) => !e2.disabled).map((e2) => e2.index);
    },
    isMultipleSelect() {
      return this.multiple || this.checklist;
    },
    isSelectable() {
      return this.modelValue !== void 0 || this.checklist || this.nav;
    },
    SelectionColor() {
      let e2 = this.selectionColor === void 0 ? !this.color && "primary" : this.selectionColor;
      return this.isSelectable && e2;
    },
    classes() {
      return {
        [this.color]: this.color || null,
        [`${this.bgColor}--bg`]: this.bgColor || null,
        "w-list--checklist": this.checklist,
        "w-list--navigation": this.nav,
        "w-list--icon": this.icon,
        [`w-list--child w-list--depth-${this.depth}`]: this.depth
      };
    }
  },
  methods: {
    focus() {
      let e2 = this.listItems.find((e3) => e3._selected && !e3.disabled) || this.listItems.find((e3) => !e3.disabled);
      e2 && (this.listId ? q(document.getElementById(`${this.listId}_item-${e2._index + 1}`)) : q(this.$el.querySelector('[role="option"][tabindex="0"]')));
    },
    getItemValue(e2) {
      return e2 && typeof e2 == "object" ? e2[this.itemValueKey] === void 0 ? e2[this.itemLabelKey] === void 0 ? e2.index : e2[this.itemLabelKey] : e2[this.itemValueKey] : e2;
    },
    selectItem(e2, t) {
      (!e2._selected || this.multiple || !this.mandatory && !this.noUnselect) && (e2._selected = t === void 0 ? !e2._selected : t, e2._selected && !this.isMultipleSelect && this.listItems.forEach((t2) => t2._index !== e2._index && (t2._selected = false)), this.emitSelection());
    },
    liLabelClasses(e2) {
      return {
        "w-ripple": this.rippleActive && !e2.disabled && (this.checklist || this.isSelectable || this.nav && e2[this.itemRouteKey]),
        "w-list__item-label--disabled": e2.disabled || this.nav && !e2[this.itemRouteKey] && !e2.children,
        "w-list__item-label--active": this.isSelectable && e2._selected || null,
        "w-list__item-label--focused": e2._focused,
        "w-list__item-label--hoverable": this.hover,
        "w-list__item-label--selectable": this.isSelectable,
        [e2[this.itemColorKey]]: !!e2[this.itemColorKey],
        [this.SelectionColor]: e2._selected && !e2[this.itemColorKey] && this.SelectionColor,
        [e2[this.itemClassKey] || this.itemClass]: e2[this.itemClassKey] || this.itemClass
      };
    },
    liLabelProps(e2, t, n) {
      let r = this.$slots[`item.${t + 1}`] || this.$slots.item, i = () => {
        if (!e2.disabled) {
          let t2 = this.cleanLi(e2);
          this.$emit("item-click", t2), this.$emit("item-select", t2);
        }
      }, a = this.isSelectable && ((t2) => {
        t2.stopPropagation(), this.onRipple(t2), !e2.disabled && this.selectItem(e2);
      }), o = this.isSelectable && ((t2) => {
        !e2.disabled && t2.keyCode === 13 ? (this.selectItem(e2), this.$emit("keydown:enter"), this.$emit("item-select", this.cleanLi(e2))) : t2.keyCode === 27 ? this.$emit("keydown:escape") : this.arrowsNavigation && [38, 40].includes(t2.keyCode) && (t2.preventDefault(), t2.keyCode === 38 && this.focusPrevNextItem(e2._index, false), t2.keyCode === 40 && this.focusPrevNextItem(e2._index, true));
      }), s = {
        class: this.liLabelClasses(e2),
        tabindex: e2.disabled || this.checklist ? null : "0",
        "aria-selected": n ? "true" : "false",
        id: this.listId ? `${this.listId}_item-${t + 1}` : null,
        role: "option"
      };
      return this.checklist ? (s.modelValue = e2._selected, s.color = e2[this.itemColorKey] || this.color, s.round = this.roundCheckboxes, s.disabled = e2.disabled, r || (s.label = e2._label || null), s.onFocus = () => e2._focused = true, s.onBlur = () => e2._focused = false, s.onInput = (t2) => this.selectItem(e2, t2), s.onPointerdown = (e3) => this.onRipple(e3), s.onClick = (e3) => {
        let t2 = e3.target.querySelector('input[type="checkbox"]');
        t2 && (t2.focus(), t2.click()), i();
      }) : this.nav ? (!e2.disabled && e2[this.itemRouteKey] && (s.onKeydown = o, s.onMousedown = a, s.onPointerdown = (e3) => this.onRipple(e3), this.$router ? (s.to = e2[this.itemRouteKey], s.onClick = (t2) => {
        t2.preventDefault(), this.$router.push(e2[this.itemRouteKey]), i();
      }) : (s.href = e2[this.itemRouteKey], s.onClick = i)), r || (s.innerHTML = e2._label)) : (this.isSelectable && (e2.disabled || (s.tabindex = 0), s.onClick = i, s.onKeydown = o, s.onMousedown = a), r || (s.innerHTML = e2._label)), s;
    },
    checkSelection(e2) {
      return e2 = Array.isArray(e2) ? e2 : e2 ? [e2] : [], this.returnObject && (e2 = e2.map(this.getItemValue)), e2;
    },
    emitSelection() {
      let e2 = this.selectedItems.map((e3) => {
        if (!this.returnObject) return e3._value;
        let { _value: t2, _selected: n, ...r } = e3;
        return r;
      }), t = this.isMultipleSelect ? e2 : e2[0] === void 0 ? null : e2[0];
      this.$emit("update:modelValue", t), this.$emit("input", t);
    },
    focusPrevNextItem(e2, t = true) {
      e2 = this.enabledItemsIndexes[this.enabledItemsIndexes.indexOf(e2) + (t ? 1 : -1)];
      let n = t ? 0 : this.enabledItemsIndexes.length - 1;
      e2 === void 0 && (e2 = this.enabledItemsIndexes[n]), this.$el.querySelector(`#${this.listId}_item-${e2 + 1}`).focus();
    },
    cleanLi(e2) {
      let { _index: t, _value: n, _label: r, _selected: i, _focused: a, ...o } = e2;
      return o;
    },
    refreshListItems() {
      let e2 = typeof this.items == "number" ? Array(this.items).fill({}) : this.items || [];
      this.listItems = e2.map((e3, t) => ({
        ...e3,
        _index: t,
        _value: e3[this.itemValueKey] === void 0 ? e3[this.itemLabelKey] || t : e3[this.itemValueKey],
        _selected: e3._selected || false,
        _label: e3[this.itemLabelKey] || "",
        _focused: false
      }));
    },
    applySelectionOnItems(e2) {
      this.isMultipleSelect || this.listItems.forEach((e3) => e3._selected = false);
      let t = this.checkSelection(e2);
      this.listItems.forEach((e3) => {
        e3._selected = t.find((t2) => e3._value === t2) !== void 0;
      });
    }
  },
  created() {
    this.refreshListItems(), this.applySelectionOnItems(this.modelValue);
  },
  watch: {
    items() {
      this.refreshListItems(), this.applySelectionOnItems(this.modelValue);
    },
    modelValue(e2) {
      this.applySelectionOnItems(e2);
    },
    multiple(e2) {
      if (!e2) {
        let e3 = null;
        this.listItems.forEach((t) => {
          t._selected && !e3 ? e3 = t : t._selected && (t._selected = false);
        }), this.emitSelection();
      }
    }
  }
}, [["render", Qn]]), er = 4;
function tr(e2) {
  return {
    top: "bottom",
    bottom: "top",
    left: "right",
    right: "left"
  }[e2] || "bottom";
}
var nr = {
  props: {
    appendTo: { type: [
      String,
      Boolean,
      Object
    ] },
    fixed: { type: Boolean },
    top: { type: Boolean },
    bottom: { type: Boolean },
    left: { type: Boolean },
    right: { type: Boolean },
    alignTop: { type: Boolean },
    alignBottom: { type: Boolean },
    alignLeft: { type: Boolean },
    alignRight: { type: Boolean },
    noPosition: { type: Boolean },
    zIndex: { type: [
      Number,
      String,
      Boolean
    ] },
    activator: { type: [String, Object] },
    disable: {
      type: Boolean,
      default: false
    }
  },
  inject: { detachableDefaultRoot: { default: null } },
  data: () => ({
    detachableDomReady: false,
    docEventListenersHandlers: [],
    openTimeout: null,
    viewportPlacementOverride: null,
    detachableReady: false,
    _contentEntered: false,
    _autofocusTargets: [],
    teleportTarget: null
  }),
  computed: {
    appendToTarget() {
      if (typeof document > "u") return null;
      let e2 = ".w-app";
      typeof this.detachableDefaultRoot == "function" && (e2 = this.detachableDefaultRoot() || e2);
      let t = this.appendTo || e2;
      return t === true ? t = e2 : this.appendTo === "activator" ? t = this.activatorEl : t && !["object", "string"].includes(typeof t) ? t = e2 : typeof t == "object" && !t.nodeType && (t = e2, fe(`Invalid node provided in ${this.$options.name} \`append-to\`. Falling back to .w-app.`)), typeof t == "string" && (t = document.querySelector(t)), t || (t = (fe(`Unable to locate ${this.appendTo ? `target ${this.appendTo}` : e2}`), document.querySelector(e2))), t;
    },
    detachableParentEl() {
      return this.appendToTarget;
    },
    hasSeparateActivator() {
      var _a3;
      if (this.$slots.activator) return false;
      let e2 = typeof this.activator == "string", t = (((_a3 = this.activator) == null ? void 0 : _a3.$el) || this.activator) instanceof HTMLElement;
      return e2 || t;
    },
    activatorEl: {
      get() {
        var _a3, _b;
        if (this.hasSeparateActivator) {
          let e2 = ((_a3 = this.activator) == null ? void 0 : _a3.$el) || this.activator;
          return e2 instanceof HTMLElement ? e2 : typeof document > "u" ? null : document.querySelector(this.activator);
        }
        return ((_b = this.$el) == null ? void 0 : _b.nextElementSibling) || null;
      },
      set() {
      }
    },
    position() {
      return this.top && "top" || this.bottom && "bottom" || this.left && "left" || this.right && "right" || "bottom";
    },
    alignment() {
      return ["top", "bottom"].includes(this.position) && this.alignLeft && "left" || ["top", "bottom"].includes(this.position) && this.alignRight && "right" || ["left", "right"].includes(this.position) && this.alignTop && "top" || ["left", "right"].includes(this.position) && this.alignBottom && "bottom" || "";
    },
    shouldShowOnClick() {
      return this.$options.props.showOnHover && !this.showOnHover || this.$options.props.showOnClick && this.showOnClick;
    },
    effectiveDetachablePosition() {
      return this.viewportPlacementOverride || this.position;
    }
  },
  methods: {
    onAfterLeave() {
      this.detachableReady = false, this.detachableEl = null, this._contentEntered = false, this._autofocusTargets = [];
    },
    onDetachableAfterEnter() {
      this._contentEntered = true, this._maybeFlushAutofocus();
    },
    registerAutofocus(e2) {
      this._autofocusTargets || (this._autofocusTargets = []), this._autofocusTargets.push(e2), this._maybeFlushAutofocus();
    },
    unregisterAutofocus(e2) {
      var _a3;
      ((_a3 = this._autofocusTargets) == null ? void 0 : _a3.length) && (this._autofocusTargets = this._autofocusTargets.filter((t) => t.el !== e2));
    },
    _maybeFlushAutofocus() {
      this.detachableReady && this._contentEntered && this.flushAutofocus();
    },
    flushAutofocus() {
      let e2 = this._autofocusTargets || [];
      this._autofocusTargets = [], e2.length && this.$nextTick(() => e2.forEach(({ focus: e3 }) => e3()));
    },
    unbindActivatorDocEvents() {
      typeof document < "u" && this.docEventListenersHandlers.length && (this.docEventListenersHandlers.forEach(({ eventName: e2, handler: t }) => {
        document.removeEventListener(e2, t);
      }), this.docEventListenersHandlers = []);
    },
    _handleActivatorEvent(e2) {
      let t = this.activatorEventHandlers[e2.type];
      t && t(e2);
    },
    _attachActivatorListeners() {
      var _a3, _b;
      if (typeof document > "u") return;
      let e2 = this.activatorEl;
      if (!e2) return;
      let t = {}, n = this.$slots.activator || this.$slots.default;
      n && (t = ((_b = (_a3 = n()) == null ? void 0 : _a3[0]) == null ? void 0 : _b.props) || {}), this._activatorDomEl = e2, this._activatorAttachedEvents = [], [
        "click",
        "mouseenter",
        "mouseleave",
        "focus",
        "blur"
      ].forEach((n2) => {
        let r = `on${n2.charAt(0).toUpperCase()}${n2.slice(1)}`;
        t[r] || (e2.addEventListener(n2, this._handleActivatorEvent), this._activatorAttachedEvents.push(n2));
      });
    },
    _detachActivatorListeners() {
      this._activatorDomEl && ((this._activatorAttachedEvents || []).forEach((e2) => {
        this._activatorDomEl.removeEventListener(e2, this._handleActivatorEvent);
      }), this._activatorDomEl = null, this._activatorAttachedEvents = []);
    },
    async open(e2) {
      var _a3;
      this.disable || (this.delay && await new Promise((e3) => this.openTimeout = setTimeout(e3, this.delay)), this.delay && !this.openTimeout || this.disable || (this.detachableReady = false, this._contentEntered = false, typeof document < "u" && (this.teleportTarget = this.appendToTarget), this.detachableVisible = true, this.activator && (this.activatorEl = e2.target), await this.$nextTick(), this.detachableEl = ((_a3 = this.$refs.detachable) == null ? void 0 : _a3.$el) || this.$refs.detachable, this.minWidth === "activator" && this.activatorEl && (this.activatorWidth = this.activatorEl.offsetWidth), this.noPosition ? (this.detachableReady = true, this._maybeFlushAutofocus()) : await this.computeDetachableCoords(), this.timeoutId = setTimeout(() => {
        this.$emit("update:modelValue", true), this.$emit("input", true), this.$emit("open");
      }, 0), typeof document < "u" && !this.persistent && document.addEventListener("mousedown", this.onOutsideMousedown), typeof window < "u" && !this.noPosition && window.addEventListener("resize", this.onResize)));
    },
    getActivatorCoordinates() {
      if (typeof window > "u" || typeof document > "u" || !this.activatorEl || !this.detachableParentEl) return {
        top: 0,
        left: 0,
        width: 0,
        height: 0
      };
      let { top: e2, left: t, width: n, height: r } = this.activatorEl.getBoundingClientRect(), i = {
        top: e2,
        left: t,
        width: n,
        height: r
      };
      if (!this.fixed) {
        let { top: n2, left: r2 } = this.detachableParentEl.getBoundingClientRect(), a = window.getComputedStyle(this.detachableParentEl, null);
        i = {
          ...i,
          top: e2 - n2 + this.detachableParentEl.scrollTop - parseInt(a.getPropertyValue("border-top-width")),
          left: t - r2 + this.detachableParentEl.scrollLeft - parseInt(a.getPropertyValue("border-left-width"))
        };
      }
      return i;
    },
    _applyDetachablePlacement(e2, t, n) {
      let { top: r, left: i, width: a, height: o } = t, s = this.detachableEl;
      switch (e2) {
        case "top":
          r -= s.offsetHeight, this.alignRight ? i += a - s.offsetWidth + parseInt(n.getPropertyValue("border-right-width"), 10) : this.alignLeft || (i += (a - s.offsetWidth) / 2);
          break;
        case "bottom":
          r += o, this.alignRight ? i += a - s.offsetWidth + parseInt(n.getPropertyValue("border-right-width"), 10) : this.alignLeft || (i += (a - s.offsetWidth) / 2);
          break;
        case "left":
          i -= s.offsetWidth, this.alignBottom ? r += o - s.offsetHeight : this.alignTop || (r += (o - s.offsetHeight) / 2);
          break;
        case "right":
          i += a, this.alignBottom ? r += o - s.offsetHeight + parseInt(n.getPropertyValue("margin-top"), 10) : this.alignTop || (r += (o - s.offsetHeight) / 2 + parseInt(n.getPropertyValue("margin-top"), 10));
      }
      return {
        top: r,
        left: i
      };
    },
    async computeDetachableCoords() {
      if (typeof window > "u" || !this.detachableEl || !this.activatorEl || !this.detachableParentEl) return;
      this.viewportPlacementOverride = null, this.detachableEl.style.display = "flex";
      let e2 = window.getComputedStyle(this.detachableEl, null), t = this.detachableEl.offsetWidth, n = this.detachableEl.offsetHeight, r = this.position;
      if (!this.noPosition) {
        let e3 = er, i2 = window.innerWidth, a2 = window.innerHeight, { top: o2, left: s, width: c, height: l } = this.activatorEl.getBoundingClientRect();
        (r === "bottom" && o2 + l + n > a2 - e3 && o2 - n >= e3 || r === "top" && o2 - n < e3 && o2 + l + n <= a2 - e3 || r === "right" && s + c + t > i2 - e3 && s - t >= e3 || r === "left" && s - t < e3 && s + c + t <= i2 - e3) && (r = tr(r), this.viewportPlacementOverride = r);
      }
      let i = this.getActivatorCoordinates(), { top: a, left: o } = this._applyDetachablePlacement(r, i, e2);
      this.detachableCoords = {
        top: a,
        left: o
      }, this.detachableReady = true, await this.$nextTick(), this._maybeFlushAutofocus(), this.detachableEl && (this.detachableVisible || (this.detachableEl.style.display = "none"));
    },
    onResize() {
      typeof window < "u" && (this.minWidth === "activator" && this.activatorEl && (this.activatorWidth = this.activatorEl.offsetWidth), this.computeDetachableCoords());
    },
    onOutsideMousedown(e2) {
      this.detachableEl && this.activatorEl && !this.detachableEl.contains(e2.target) && !this.activatorEl.contains(e2.target) && (this.$emit("update:modelValue", this.detachableVisible = false), this.$emit("input", false), this.$emit("close"), typeof document < "u" && document.removeEventListener("mousedown", this.onOutsideMousedown), typeof window < "u" && window.removeEventListener("resize", this.onResize));
    },
    bindActivatorEvents() {
      if (typeof document > "u") return;
      let e2 = typeof this.activator == "string";
      Object.entries(this.activatorEventHandlers).forEach(([t, n]) => {
        t = t.replace("mouseenter", "mouseover").replace("mouseleave", "mouseout");
        let r = (t2) => {
          var _a3, _b, _c;
          (e2 && ((_b = (_a3 = t2.target) == null ? void 0 : _a3.matches) == null ? void 0 : _b.call(_a3, this.activator)) || t2.target === this.activatorEl || ((_c = this.activatorEl) == null ? void 0 : _c.contains(t2.target))) && n(t2);
        };
        document.addEventListener(t, r), this.docEventListenersHandlers.push({
          eventName: t,
          handler: r
        });
      });
    }
  },
  mounted() {
    this.detachableDomReady = true, this.$nextTick(() => {
      var _a3;
      this.activator ? this.bindActivatorEvents() : this.$nextTick(() => {
        this.activator ? this.bindActivatorEvents() : this._attachActivatorListeners(), this.modelValue && !this.disable && this.open({ target: this.activatorEl });
      }), this.overlay && (this.overlayEl = (_a3 = this.$refs.overlay) == null ? void 0 : _a3.$el), this.modelValue && this.activator && !this.disable ? this.toggle({
        type: this.shouldShowOnClick ? "click" : "mouseenter",
        target: this.activatorEl
      }) : this.modelValue && !this.disable && this.open({ target: this.activatorEl });
    });
  },
  unmounted() {
    this.close(), this._detachActivatorListeners(), this.unbindActivatorDocEvents();
  },
  watch: {
    disable(e2) {
      this.activator && (this.unbindActivatorDocEvents(), e2 || this.bindActivatorEvents()), e2 ? this.close() : this.modelValue && this.open({ target: this.activatorEl });
    },
    modelValue(e2) {
      !!e2 !== this.detachableVisible && (e2 && !this.disable ? this.open({ target: this.activatorEl }) : e2 || this.close());
    },
    appendTo() {
      typeof document < "u" && (this.teleportTarget = this.appendToTarget);
    }
  }
};
function rr(t, i, a, l, d, p2) {
  let m = resolveComponent("w-card"), h2 = resolveComponent("w-overlay");
  return openBlock(), createElementBlock(Fragment, null, [
    renderSlot(t.$slots, "activator", { isOpen: t.detachableVisible }),
    t.$slots.activator ? createCommentVNode("", true) : renderSlot(t.$slots, "default", {}, void 0, void 0, 0),
    t.detachableDomReady ? (openBlock(), createBlock(Teleport, {
      key: 1,
      to: t.teleportTarget,
      disabled: !t.teleportTarget
    }, [createVNode(Transition, {
      name: p2.transitionName,
      appear: "",
      onAfterEnter: t.onDetachableAfterEnter,
      onAfterLeave: t.onAfterLeave
    }, {
      default: withCtx(() => [a.custom && t.detachableVisible ? (openBlock(), createElementBlock("div", mergeProps({
        key: 0,
        class: "w-menu",
        ref: "detachable"
      }, t.$attrs, {
        onClick: i[0] || (i[0] = (e2) => a.hideOnMenuClick && p2.close(true)),
        onMouseenter: i[1] || (i[1] = (e2) => a.showOnHover && (t.hoveringMenu = true)),
        onMouseleave: i[2] || (i[2] = (e2) => a.showOnHover && (t.hoveringMenu = false, p2.close())),
        class: p2.classes,
        style: p2.styles
      }), [t.$slots.activator ? renderSlot(t.$slots, "default", {}, void 0, void 0, 0) : renderSlot(t.$slots, "content", {}, void 0, void 0, 1)], 16)) : t.detachableVisible ? (openBlock(), createBlock(m, mergeProps({
        key: 1,
        class: "w-menu",
        ref: "detachable"
      }, t.$attrs, {
        onClick: i[3] || (i[3] = (e2) => a.hideOnMenuClick && p2.close(true)),
        onMouseenter: i[4] || (i[4] = (e2) => a.showOnHover && (t.hoveringMenu = true)),
        onMouseleave: i[5] || (i[5] = (e2) => a.showOnHover && (t.hoveringMenu = false, p2.close())),
        tile: a.tile,
        "title-class": p2.titleClasses,
        "content-class": p2.contentClasses,
        shadow: a.shadow,
        "no-border": a.noBorder,
        class: p2.classes,
        style: p2.styles
      }), createSlots({
        default: withCtx(() => [t.$slots.activator ? renderSlot(t.$slots, "default", {}, void 0, void 0, 0) : renderSlot(t.$slots, "content", {}, void 0, void 0, 1)]),
        _: 2
      }, [t.$slots.title ? {
        name: "title",
        fn: withCtx(() => [renderSlot(t.$slots, "title")]),
        key: "0"
      } : void 0, t.$slots.actions ? {
        name: "actions",
        fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
        key: "1"
      } : void 0]), 1040, [
        "tile",
        "title-class",
        "content-class",
        "shadow",
        "no-border",
        "class",
        "style"
      ])) : createCommentVNode("", true)]),
      _: 3
    }, 8, [
      "name",
      "onAfterEnter",
      "onAfterLeave"
    ]), a.overlay ? (openBlock(), createBlock(h2, mergeProps({
      key: 0,
      ref: "overlay",
      "model-value": t.detachableVisible,
      persistent: a.persistent,
      class: p2.overlayClasses
    }, a.overlayProps, {
      "z-index": (t.zIndex || 200) - 1,
      "onUpdate:modelValue": i[6] || (i[6] = (e2) => t.detachableVisible = false)
    }), null, 16, [
      "model-value",
      "persistent",
      "class",
      "z-index"
    ])) : createCommentVNode("", true)], 8, ["to", "disabled"])) : createCommentVNode("", true)
  ], 64);
}
var ir = /* @__PURE__ */ G({
  name: "w-menu",
  expose: ["focus", "computeDetachableCoords"],
  mixins: [nr],
  inheritAttrs: false,
  props: {
    modelValue: {},
    showOnHover: { type: Boolean },
    hideOnMenuClick: { type: Boolean },
    color: { type: String },
    bgColor: { type: String },
    shadow: { type: Boolean },
    custom: { type: Boolean },
    tile: { type: Boolean },
    round: { type: Boolean },
    noBorder: { type: Boolean },
    transition: { type: String },
    menuClass: { type: [
      String,
      Object,
      Array
    ] },
    titleClass: { type: [
      String,
      Object,
      Array
    ] },
    contentClass: { type: [
      String,
      Object,
      Array
    ] },
    arrow: { type: Boolean },
    minWidth: { type: [Number, String] },
    maxWidth: { type: [Number, String] },
    overlay: { type: Boolean },
    overlayClass: { type: [
      String,
      Object,
      Array
    ] },
    overlayProps: { type: Object },
    persistent: { type: Boolean },
    delay: { type: Number },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "open",
    "close"
  ],
  provide() {
    return { detachableDefaultRoot: () => {
      var _a3;
      return ((_a3 = this.$refs.detachable) == null ? void 0 : _a3.$el) || this.$refs.detachable || null;
    } };
  },
  data: () => ({
    detachableVisible: false,
    hoveringActivator: false,
    hoveringMenu: false,
    detachableCoords: {
      top: null,
      left: null
    },
    activatorWidth: 0,
    detachableEl: null,
    timeoutId: null
  }),
  computed: {
    transitionName() {
      return this.transition || "scale-fade";
    },
    menuMinWidth() {
      return this.minWidth === "activator" ? this.activatorWidth ? `${this.activatorWidth}px` : 0 : isNaN(this.minWidth) ? this.minWidth : this.minWidth ? `${this.minWidth}px` : 0;
    },
    menuMaxWidth() {
      return this.maxWidth === "activator" ? this.activatorWidth ? `${this.activatorWidth}px` : 0 : isNaN(this.maxWidth) ? this.maxWidth : this.maxWidth ? `${this.maxWidth}px` : 0;
    },
    menuClasses() {
      return Y(this.menuClass);
    },
    titleClasses() {
      return Y(this.titleClass);
    },
    contentClasses() {
      return Y(this.contentClass);
    },
    overlayClasses() {
      return {
        ...Y(this.overlayClass),
        "w-overlay--no-pointer-event": this.showOnHover
      };
    },
    classes() {
      return {
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor,
        ...this.menuClasses,
        [`w-menu--${this.effectiveDetachablePosition}`]: !this.noPosition,
        [`w-menu--align-${this.alignment}`]: !this.noPosition && this.alignment,
        "w-menu--tile": this.tile,
        "w-menu--card": !this.custom,
        "w-menu--round": this.round,
        "w-menu--arrow": this.arrow,
        "w-menu--shadow": this.shadow,
        "w-menu--fixed": this.fixed,
        "w-menu--dark": this.dark,
        "w-menu--light": this.light
      };
    },
    styles() {
      return {
        zIndex: this.zIndex || this.zIndex === 0 || this.overlay && !this.zIndex && 200 || null,
        top: Number.isFinite(this.detachableCoords.top) ? `${~~this.detachableCoords.top}px` : null,
        left: Number.isFinite(this.detachableCoords.left) ? `${~~this.detachableCoords.left}px` : null,
        minWidth: this.minWidth && this.menuMinWidth || null,
        maxWidth: this.maxWidth && this.menuMaxWidth || null,
        visibility: this.detachableReady ? null : "hidden",
        "--w-menu-bg-color": this.arrow ? this.$waveui.colors[this.bgColor] || "var(--w-base-bg-color)" : null
      };
    },
    activatorEventHandlers() {
      if (this.disable) return {};
      let e2 = {};
      return this.showOnHover ? (e2 = {
        focus: this.toggle,
        blur: this.toggle,
        mouseenter: (e3) => {
          this.hoveringActivator = true, this.open(e3);
        },
        mouseleave: () => {
          this.hoveringActivator = false, setTimeout(() => {
            this.hoveringMenu || this.close();
          }, 10);
        }
      }, typeof window < "u" && "ontouchstart" in window && (e2.click = this.toggle)) : e2 = { click: this.toggle }, e2;
    }
  },
  methods: {
    focus() {
      this.overlay && this.$refs.overlay ? this.$refs.overlay.focus() : q(this.activatorEl);
    },
    toggle(e2) {
      if (this.disable) return;
      let t = this.detachableVisible;
      typeof window < "u" && "ontouchstart" in window && this.showOnHover && e2.type === "click" || e2.type === "click" && !this.showOnHover ? t = !t : e2.type === "mouseenter" && this.showOnHover ? (this.hoveringActivator = true, t = true) : e2.type === "mouseleave" && this.showOnHover && (this.hoveringActivator = false, t = false), this.timeoutId = clearTimeout(this.timeoutId), t ? this.open(e2) : this.close();
    },
    async close(e2 = false) {
      this.openTimeout = clearTimeout(this.openTimeout), this.detachableVisible && (this.showOnHover && !e2 && (await new Promise((e3) => setTimeout(e3, 10)), this.showOnHover && (this.hoveringMenu || this.hoveringActivator)) || (this.$emit("update:modelValue", this.detachableVisible = false), this.$emit("input", false), this.$emit("close"), this.viewportPlacementOverride = null, typeof document < "u" && document.removeEventListener("mousedown", this.onOutsideMousedown), typeof window < "u" && window.removeEventListener("resize", this.onResize)));
    }
  }
}, [["render", rr]]);
function ar(e2, t, n, i, a, l) {
  let u = resolveComponent("w-alert");
  return openBlock(), createBlock(Transition, {
    name: l.transitionName,
    appear: ""
  }, {
    default: withCtx(() => [a.show ? (openBlock(), createElementBlock("div", {
      key: 0,
      class: normalizeClass(["w-notification", l.classes]),
      style: normalizeStyle(l.styles)
    }, [createVNode(u, mergeProps(l.alertProps, {
      class: l.alertClasses,
      "onUpdate:modelValue": t[0] || (t[0] = (t2) => {
        e2.$emit("update:modelValue", false), e2.$emit("input", false);
      })
    }), {
      default: withCtx(() => [renderSlot(e2.$slots, "default")]),
      _: 3
    }, 16, ["class"])], 6)) : createCommentVNode("", true)]),
    _: 3
  }, 8, ["name"]);
}
var or = /* @__PURE__ */ G({
  name: "w-notification",
  props: {
    modelValue: { default: true },
    transition: {
      type: [String, Boolean],
      default: ""
    },
    timeout: {
      type: [Number, String],
      default: 0
    },
    absolute: { type: Boolean },
    top: { type: Boolean },
    bottom: { type: Boolean },
    left: { type: Boolean },
    right: { type: Boolean },
    zIndex: { type: [
      Number,
      String,
      Boolean
    ] },
    success: { type: Boolean },
    info: { type: Boolean },
    warning: { type: Boolean },
    error: { type: Boolean },
    color: { type: String },
    bgColor: { type: String },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    round: { type: Boolean },
    plain: { type: Boolean },
    noBorder: { type: Boolean },
    borderLeft: { type: Boolean },
    borderRight: { type: Boolean },
    borderTop: { type: Boolean },
    borderBottom: { type: Boolean },
    outline: { type: Boolean },
    dismiss: { type: Boolean },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "close"
  ],
  data() {
    return {
      show: this.modelValue,
      timeoutId: null
    };
  },
  computed: {
    transitionName() {
      return this.transition === false ? "" : this.transition ? this.transition : `slide-${{
        top: "down",
        bottom: "up",
        left: "right",
        right: "left"
      }[this.position[this.position[1] === "center" ? 0 : 1]]}`;
    },
    position() {
      let e2 = [];
      return e2 = !this.top && !this.bottom && !this.left && !this.right ? ["top", "right"] : [this.top && "top" || this.bottom && "bottom" || "top", this.left && "left" || this.right && "right" || "center"], e2;
    },
    hasType() {
      return !!(this.success || this.info || this.warning || this.error);
    },
    alertProps() {
      return {
        modelValue: this.show,
        success: this.success,
        info: this.info,
        warning: this.warning,
        error: this.error,
        color: this.color,
        bgColor: this.bgColor || !this.hasType && "white" || "",
        shadow: this.shadow,
        tile: this.tile,
        round: this.round,
        plain: this.plain,
        noBorder: this.noBorder,
        borderLeft: this.borderLeft,
        borderRight: this.borderRight,
        borderTop: this.borderTop,
        borderBottom: this.borderBottom,
        outline: this.outline,
        dismiss: this.dismiss,
        xs: this.xs,
        sm: this.sm,
        md: this.md,
        lg: this.lg,
        xl: this.xl
      };
    },
    classes() {
      return {
        "w-notification--dark": this.dark,
        "w-notification--light": this.light,
        "w-notification--absolute": this.absolute,
        [`w-notification--${this.position.join(" w-notification--")}`]: true
      };
    },
    alertClasses() {
      return this.bgColor || (this.success || this.info || this.warning || this.error) && this.plain ? null : "white--bg";
    },
    styles() {
      return { zIndex: this.zIndex || this.zIndex === 0 || null };
    },
    timeoutVal() {
      return parseInt(this.timeout);
    }
  },
  methods: { countdown() {
    this.timeoutId = setTimeout(() => {
      this.$emit("update:modelValue", this.show = false), this.$emit("input", false), this.$emit("close");
    }, this.timeoutVal);
  } },
  created() {
    this.modelValue && this.timeoutVal && this.countdown();
  },
  watch: { modelValue(e2) {
    clearTimeout(this.timeoutId), this.show = e2, e2 && this.timeoutVal && this.countdown();
  } }
}, [["render", ar]]);
function sr(e2, t, n, i, a, l) {
  return openBlock(), createBlock(Transition, {
    name: "fade",
    appear: "",
    onAfterLeave: l.onClose
  }, {
    default: withCtx(() => [n.modelValue ? withDirectives((openBlock(), createElementBlock("div", {
      key: 0,
      class: normalizeClass(["w-overlay", l.classes]),
      ref: "overlay",
      style: normalizeStyle(n.modelValue && l.styles || null),
      onClick: t[0] || (t[0] = (...e3) => l.onClick && l.onClick(...e3)),
      tabindex: "0"
    }, [renderSlot(e2.$slots, "default")], 6)), [[vShow, e2.showOverlay]]) : createCommentVNode("", true)]),
    _: 3
  }, 8, ["onAfterLeave"]);
}
var cr = /* @__PURE__ */ G({
  name: "w-overlay",
  expose: ["focus"],
  props: {
    modelValue: {},
    opacity: { type: [
      Number,
      String,
      Boolean
    ] },
    bgColor: { type: String },
    absolute: { type: Boolean },
    zIndex: { type: [
      Number,
      String,
      Boolean
    ] },
    persistent: { type: Boolean },
    persistentNoAnimation: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "click",
    "before-close",
    "close"
  ],
  provide() {
    return { detachableDefaultRoot: () => this.$refs.overlay || null };
  },
  data: () => ({
    persistentAnimate: false,
    showOverlay: false,
    documentEscapeBound: false
  }),
  computed: {
    backgroundColor() {
      return this.bgColor || this.opacity && `rgba(0, 0, 0, ${this.opacity})` || false;
    },
    classes() {
      return {
        "w-overlay--persistent-animate": this.persistentAnimate,
        "w-overlay--absolute": this.absolute
      };
    },
    styles() {
      return {
        backgroundColor: this.backgroundColor,
        zIndex: this.zIndex || this.zIndex === 0 ? this.zIndex : false
      };
    }
  },
  methods: {
    focus() {
      q(this.$refs.overlay);
    },
    bindDocumentEscape() {
      this.documentEscapeBound || (this.documentEscapeBound = (document.addEventListener("keydown", this.onDocumentEscape), true));
    },
    unbindDocumentEscape() {
      this.documentEscapeBound && (this.documentEscapeBound = (document.removeEventListener("keydown", this.onDocumentEscape), false));
    },
    onDocumentEscape(e2) {
      e2.key === "Escape" && this.showOverlay && this.modelValue && this.dismiss(e2);
    },
    dismiss(e2) {
      this.persistent && !this.persistentNoAnimation ? (this.persistentAnimate = true, setTimeout(() => this.persistentAnimate = false, 150)) : this.persistent || (this.showOverlay = false, this.$emit("before-close")), this.$emit("click", e2);
    },
    onClick(e2) {
      e2.target.classList.contains("w-overlay") && this.dismiss(e2);
    },
    onClose() {
      this.unbindDocumentEscape(), this.$emit("update:modelValue", false), this.$emit("input", false), this.modelValue || this.$emit("close");
    }
  },
  created() {
    this.showOverlay = this.modelValue, this.modelValue && this.bindDocumentEscape();
  },
  unmounted() {
    this.unbindDocumentEscape();
  },
  watch: { modelValue(e2) {
    e2 ? (this.showOverlay = true, this.bindDocumentEscape()) : this.unbindDocumentEscape();
  } }
}, [["render", sr]]), lr = { class: "w-parallax" };
function ur(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("div", lr);
}
var dr = /* @__PURE__ */ G({
  name: "w-parallax",
  props: {},
  emits: [],
  data: () => ({})
}, [["render", ur]]), fr = [
  "aria-valuenow",
  "aria-valuemin",
  "aria-valuemax",
  "aria-valuetext",
  "aria-label"
], pr = ["viewBox"], mr = [
  "cx",
  "cy",
  "r",
  "stroke-dasharray",
  "stroke-width"
], hr = [
  "cx",
  "cy",
  "r",
  "stroke-width",
  "stroke-linecap",
  "stroke-dasharray"
];
function gr(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["w-progress", a.classes]),
    role: "progressbar",
    "aria-valuenow": a.progressValue > -1 ? a.progressValue : void 0,
    "aria-valuemin": a.progressValue > -1 ? 0 : void 0,
    "aria-valuemax": a.progressValue > -1 ? 100 : void 0,
    "aria-valuetext": a.progressValue === -1 ? "Loading" : void 0,
    "aria-label": n.ariaLabel || void 0,
    style: normalizeStyle(a.styles)
  }, [n.circle ? (openBlock(), createElementBlock("svg", {
    key: 1,
    viewBox: `${a.circleCenter / 2} ${a.circleCenter / 2} ${a.circleCenter} ${a.circleCenter}`
  }, [n.bgColor || this.progressValue > -1 ? (openBlock(), createElementBlock("circle", {
    key: 0,
    class: normalizeClass(["bg", n.bgColor || null]),
    cx: a.circleCenter,
    cy: a.circleCenter,
    r: e2.circleRadius,
    fill: "transparent",
    "stroke-dasharray": e2.circleCircumference,
    "stroke-width": n.stroke
  }, null, 10, mr)) : createCommentVNode("", true), createBaseVNode("circle", {
    class: "w-progress__progress",
    cx: a.circleCenter,
    cy: a.circleCenter,
    r: e2.circleRadius,
    fill: "transparent",
    "stroke-width": n.stroke,
    "stroke-linecap": n.roundCap && "round",
    "stroke-dasharray": e2.circleCircumference,
    style: normalizeStyle(`stroke-dashoffset: ${(1 - a.progressValue / 100) * e2.circleCircumference}`)
  }, null, 12, hr)], 8, pr)) : (openBlock(), createElementBlock("div", {
    key: 0,
    class: normalizeClass(["w-progress__progress", { full: a.progressValue === 100 }]),
    style: normalizeStyle(`width: ${a.progressValue}%`)
  }, null, 6)), n.label || e2.$slots.default ? (openBlock(), createElementBlock("div", {
    key: 2,
    class: normalizeClass(["w-progress__label", n.labelColor || false])
  }, [renderSlot(e2.$slots, "default", {}, () => [createTextVNode(toDisplayString(Math.round(a.progressValue)) + toDisplayString(n.circle ? "" : "%"), 1)])], 2)) : createCommentVNode("", true)], 14, fr);
}
var _r = 40, vr = _r / 2, yr = Math.round(_r * 3.14 * 100) / 100, br = /* @__PURE__ */ G({
  name: "w-progress",
  props: {
    modelValue: {
      type: [
        Number,
        String,
        Boolean
      ],
      default: -1
    },
    ariaLabel: { type: String },
    label: { type: Boolean },
    roundCap: { type: Boolean },
    color: {
      type: String,
      default: "primary"
    },
    bgColor: { type: String },
    labelColor: { type: String },
    size: { type: [Number, String] },
    circle: { type: Boolean },
    stroke: {
      type: [Number, String],
      default: 4
    },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    round: { type: Boolean },
    outline: { type: Boolean },
    stripes: { type: Boolean },
    absolute: { type: Boolean },
    fixed: { type: Boolean },
    top: { type: Boolean },
    bottom: { type: Boolean },
    zIndex: { type: [
      Number,
      String,
      Boolean
    ] }
  },
  emits: [],
  data: () => ({
    circleSize: _r,
    circleRadius: vr,
    circleCircumference: yr
  }),
  computed: {
    progressValue() {
      return parseFloat(this.modelValue);
    },
    circleCenter() {
      return _r + this.stroke;
    },
    forcedSize() {
      return this.size && (isNaN(this.size) ? this.size : `${this.size}px`);
    },
    position() {
      return this.top && "top" || this.bottom && "bottom" || "top";
    },
    classes() {
      return {
        [`w-progress--${this.circle ? "circular" : "linear"}`]: true,
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor && !this.circle,
        [`w-progress--${this.position}`]: !this.circle && (this.absolute || this.fixed),
        "w-progress--default-bg": !this.bgColor,
        "w-progress--indeterminate": this.modelValue === -1,
        "w-progress--outline": !this.circle && this.outline,
        "w-progress--tile": !this.circle && this.tile,
        "w-progress--stripes": !this.circle && this.stripes,
        "w-progress--round": !this.circle && this.round,
        "w-progress--shadow": this.shadow,
        "w-progress--absolute": !this.circle && this.absolute,
        "w-progress--fixed": !this.circle && !this.absolute && this.fixed,
        [`w-progress--${this.roundCap ? "round" : "flat"}-cap`]: true
      };
    },
    styles() {
      return { [this.circle ? "width" : "height"]: this.forcedSize || null };
    }
  }
}, [["render", gr]]), xr = [
  "id",
  "name",
  "checked",
  "disabled",
  "required",
  "tabindex",
  "aria-checked",
  "aria-invalid"
], Sr = ["for"], Cr = ["for", "innerHTML"], wr = ["for"], Tr = ["for", "innerHTML"];
function Er(t, n, r, i, a, u) {
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister && !u.wRadios ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: t.inputValue,
    disabled: t.isDisabled,
    readonly: t.isReadonly,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[3] || (n[3] = (e2) => t.valid = e2),
    onReset: n[4] || (n[4] = (e2) => {
      t.$emit("update:modelValue", t.inputValue = null), t.$emit("input", null);
    }),
    class: u.classes
  }), {
    default: withCtx(() => [
      createBaseVNode("input", {
        ref: "input",
        id: t.inputId,
        type: "radio",
        name: t.inputName,
        checked: t.inputValue || null,
        disabled: t.isDisabled || t.isReadonly || null,
        required: t.required || null,
        tabindex: t.tabindex || null,
        onFocus: n[0] || (n[0] = (e2) => t.$emit("focus", e2)),
        onChange: n[1] || (n[1] = (e2) => u.onInput(e2)),
        "aria-checked": t.inputValue || "false",
        "aria-invalid": t.valid === false ? "true" : void 0,
        role: "radio"
      }, null, 40, xr),
      u.hasLabel && r.labelOnLeft ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [t.$slots.default ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-radio__label w-form-el-shakable pr2", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, Sr)) : r.label ? (openBlock(), createElementBlock("label", {
        key: 1,
        class: normalizeClass(["w-radio__label w-form-el-shakable pr2", t.labelClasses]),
        for: t.inputId,
        innerHTML: r.label
      }, null, 10, Cr)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
      createBaseVNode("div", {
        class: normalizeClass(["w-radio__input", this.color]),
        onClick: n[2] || (n[2] = (e2) => {
          t.$refs.input.focus(), t.$refs.input.click();
        })
      }, null, 2),
      u.hasLabel && !r.labelOnLeft ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [t.$slots.default ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-radio__label w-form-el-shakable pl2", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, wr)) : r.label ? (openBlock(), createElementBlock("label", {
        key: 1,
        class: normalizeClass(["w-radio__label w-form-el-shakable pl2", t.labelClasses]),
        for: t.inputId,
        innerHTML: r.label
      }, null, 10, Tr)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
    ]),
    _: 3
  }, 16, ["valid", "class"]);
}
var Dr = /* @__PURE__ */ G({
  name: "w-radio",
  expose: ["focus"],
  mixins: [Q, $],
  setup() {
    return Z();
  },
  inject: { wRadios: { default: null } },
  props: {
    modelValue: { default: false },
    returnValue: {},
    label: { type: String },
    labelOnLeft: { type: Boolean },
    color: {
      type: String,
      default: "primary"
    },
    labelColor: {
      type: String,
      default: "primary"
    },
    noRipple: { type: Boolean },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus"
  ],
  data: () => ({
    inputValue: false,
    ripple: {
      start: false,
      end: false,
      timeout: null
    }
  }),
  computed: {
    hasLabel() {
      return this.label || this.$slots.default;
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    classes() {
      return {
        [`w-radio w-radio--${this.inputValue ? "checked" : "unchecked"}`]: true,
        "w-radio--disabled": this.isDisabled,
        "w-radio--readonly": this.isReadonly,
        "w-radio--ripple": this.ripple.start,
        "w-radio--rippled": this.ripple.end,
        "w-radio--dark": this.ripple.dark,
        "w-radio--light": this.ripple.light,
        [`size--${this.presetSize}`]: !!this.presetSize
      };
    }
  },
  methods: {
    toggleFromOutside() {
      this.inputValue = this.returnValue === void 0 ? this.modelValue : this.returnValue === this.modelValue;
    },
    onInput(e2) {
      this.inputValue = e2.target.checked;
      let t = this.inputValue && this.returnValue !== void 0 ? this.returnValue : this.inputValue;
      this.$emit("update:modelValue", t), this.$emit("input", t), this.noRipple || (this.inputValue ? (this.ripple.start = true, this.ripple.timeout = setTimeout(() => {
        this.ripple.start = false, this.ripple.end = true, setTimeout(() => this.ripple.end = false, 100);
      }, 700)) : (this.ripple.start = false, clearTimeout(this.ripple.timeout)));
    }
  },
  created() {
    this.modelValue !== void 0 && this.toggleFromOutside();
  },
  watch: { modelValue() {
    this.toggleFromOutside();
  } }
}, [["render", Er]]), Or = ["innerHTML"];
function kr(t, n, r, i, a, l) {
  let u = resolveComponent("w-radio");
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: t.inputValue,
    disabled: t.isDisabled,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[1] || (n[1] = (e2) => t.valid = e2),
    onReset: n[2] || (n[2] = (e2) => {
      t.$emit("update:modelValue", t.inputValue = null), t.$emit("input", null);
    }),
    column: !r.inline,
    wrap: r.inline,
    class: l.classes
  }), {
    default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(l.radioItems, (e2, i2) => (openBlock(), createBlock(u, mergeProps({
      ref_for: true,
      ref: "item",
      key: i2,
      "model-value": e2.value === r.modelValue,
      "onUpdate:modelValue": (t2) => l.onInput(e2),
      onFocus: n[0] || (n[0] = (e3) => t.$emit("focus", e3)),
      name: t.inputName
    }, { ref_for: true }, {
      label: e2.label,
      color: e2.color,
      labelOnLeft: r.labelOnLeft,
      labelColor: r.labelColor
    }, {
      disabled: t.isDisabled || null,
      readonly: t.isReadonly || null,
      class: { mt1: !r.inline && i2 }
    }), {
      default: withCtx(() => [t.$slots[`item.${i2 + 1}`] || t.$slots.item ? renderSlot(t.$slots, t.$slots[`item.${i2 + 1}`] ? `item.${i2 + 1}` : "item", {
        item: l.getOriginalItem(e2),
        index: i2 + 1,
        checked: e2.value === r.modelValue,
        innerHTML: e2.label
      }, void 0, void 0, 0) : e2.label ? (openBlock(), createElementBlock("div", {
        key: 1,
        innerHTML: e2.label
      }, null, 8, Or)) : createCommentVNode("", true)]),
      _: 2
    }, 1040, [
      "model-value",
      "onUpdate:modelValue",
      "name",
      "disabled",
      "readonly",
      "class"
    ]))), 128))]),
    _: 3
  }, 16, [
    "valid",
    "column",
    "wrap",
    "class"
  ]);
}
var Ar = /* @__PURE__ */ G({
  name: "w-radios",
  focusable: true,
  expose: ["focus"],
  mixins: [Q, J],
  setup() {
    return Z();
  },
  props: {
    items: {
      type: Array,
      required: true
    },
    modelValue: { type: [
      String,
      Number,
      Boolean
    ] },
    labelOnLeft: { type: Boolean },
    itemLabelKey: {
      type: String,
      default: "label"
    },
    itemValueKey: {
      type: String,
      default: "value"
    },
    itemColorKey: {
      type: String,
      default: "color"
    },
    inline: { type: Boolean },
    color: {
      type: String,
      default: "primary"
    },
    labelColor: {
      type: String,
      default: "primary"
    },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus"
  ],
  provide() {
    return { wRadios: true };
  },
  data: () => ({ inputValue: null }),
  computed: {
    radioItems() {
      return (this.items || []).map((e2, t) => ({
        ...e2,
        _index: t,
        label: e2[this.itemLabelKey],
        value: e2[this.itemValueKey] === void 0 ? e2[this.itemLabelKey] || t : e2[this.itemValueKey],
        color: e2[this.itemColorKey] || this.color
      }));
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    classes() {
      return [
        "w-radios",
        `w-radios--${this.inline ? "inline" : "column"}`,
        this.presetSize && `size--${this.presetSize}`
      ];
    }
  },
  methods: {
    focus() {
      var _a3, _b;
      tt(this) && ((_b = (_a3 = [].concat(this.$refs.item || []).filter(Boolean).find((e2) => !e2.isDisabled && !e2.isReadonly)) == null ? void 0 : _a3.focus) == null ? void 0 : _b.call(_a3));
    },
    onInput(e2) {
      this.inputValue = true, this.$emit("update:modelValue", e2.value), this.$emit("input", e2.value);
    },
    getOriginalItem(e2) {
      return this.items[e2._index];
    }
  }
}, [["render", kr]]), jr = [
  "id",
  "name",
  "value"
], Mr = ["aria-label"], Nr = [
  "disabled",
  "onMouseenter",
  "onClick",
  "aria-label",
  "aria-pressed",
  "tabindex"
];
function Pr(t, n, r, i, a, u) {
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: a.rating,
    disabled: t.isDisabled,
    readonly: t.isReadonly,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[4] || (n[4] = (e2) => t.valid = e2),
    onReset: n[5] || (n[5] = (e2) => {
      t.$emit("update:modelValue", a.rating = null), t.$emit("input", null);
    }),
    class: u.classes
  }), {
    default: withCtx(() => [createBaseVNode("input", {
      id: t.inputId,
      name: t.inputName,
      type: "hidden",
      value: a.rating
    }, null, 8, jr), createBaseVNode("div", {
      role: "group",
      "aria-label": r.ariaLabel || "Rating"
    }, [(openBlock(true), createElementBlock(Fragment, null, renderList(r.max, (i2) => (openBlock(), createElementBlock(Fragment, { key: i2 }, [t.$slots.item ? renderSlot(t.$slots, "item", { index: i2 + 1 }, void 0, void 0, 0) : createCommentVNode("", true), createBaseVNode("button", {
      class: normalizeClass(["w-rating__button", u.buttonClasses(i2)]),
      disabled: t.isDisabled || t.isReadonly,
      onMouseenter: (e2) => a.hover = i2,
      onMouseleave: n[0] || (n[0] = (e2) => a.hover = 0),
      onClick: (e2) => u.onButtonClick(i2),
      onFocus: n[1] || (n[1] = (...e2) => u.onFocus && u.onFocus(...e2)),
      onBlur: n[2] || (n[2] = (...e2) => u.onBlur && u.onBlur(...e2)),
      onKeydown: n[3] || (n[3] = (...e2) => u.onKeydown && u.onKeydown(...e2)),
      "aria-label": `${i2} of ${r.max}`,
      "aria-pressed": (a.rating >= i2).toString(),
      type: "button",
      tabindex: i2 === 1 ? 0 : -1
    }, [i2 - 1 === ~~a.rating && a.rating - ~~a.rating ? (openBlock(), createElementBlock("i", {
      key: 0,
      class: normalizeClass(["w-icon", `${r.icon} ${r.color}`]),
      "aria-hidden": "true",
      style: normalizeStyle(u.halfStarStyle)
    }, null, 6)) : createCommentVNode("", true)], 42, Nr)], 64))), 128))], 8, Mr)]),
    _: 3
  }, 16, ["valid", "class"]);
}
var Fr = /* @__PURE__ */ G({
  name: "w-rating",
  focusable: true,
  expose: ["focus"],
  mixins: [Q, J],
  setup() {
    return Z();
  },
  props: {
    modelValue: {},
    ariaLabel: { type: String },
    max: {
      type: [Number, String],
      default: 5
    },
    color: {
      type: String,
      default: "primary"
    },
    bgColor: { type: String },
    icon: {
      type: String,
      default: "wi-star"
    },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    noRipple: { type: Boolean },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus",
    "blur"
  ],
  data() {
    return {
      rating: parseFloat(this.modelValue || 0),
      hover: 0,
      hasFocus: 0,
      ripple: {
        start: false,
        end: false,
        timeout: null
      }
    };
  },
  computed: {
    size() {
      return this.xs && "xs" || this.sm && "sm" || this.lg && "lg" || this.xl && "xl" || "md";
    },
    classes() {
      return {
        "w-rating": true,
        "w-rating--dark": this.dark,
        "w-rating--light": this.light,
        "w-rating--focus": this.hasFocus,
        "w-rating--hover": this.hover,
        "w-rating--disabled": this.isDisabled,
        "w-rating--readonly": this.isReadonly,
        "w-rating--ripple": this.ripple.start,
        "w-rating--rippled": this.ripple.end
      };
    },
    halfStarStyle() {
      return { width: this.hover <= ~~this.rating && `${(this.rating - ~~this.rating) * 100}%` };
    }
  },
  methods: {
    focus() {
      tt(this) && q(this.$el.querySelector(".w-rating__button:not([disabled])"));
    },
    onButtonClick(e2) {
      this.rating = e2, this.$emit("update:modelValue", this.rating), this.$emit("input", this.rating), this.noRipple || (this.ripple.start = true, this.ripple.timeout = setTimeout(() => {
        this.ripple.start = false, this.ripple.end = true, setTimeout(() => this.ripple.end = false, 100);
      }, 700));
    },
    onFocus(e2) {
      this.hasFocus = true, this.$emit("focus", e2);
    },
    onBlur(e2) {
      this.hasFocus = false, this.$emit("blur", e2);
    },
    onKeydown(e2) {
      if ([
        37,
        38,
        39,
        40
      ].includes(e2.keyCode)) {
        [39, 40].includes(e2.keyCode) ? this.rating <= this.max - 1 && this.rating++ : this.rating > 1 && this.rating--;
        let t = this.$el.querySelectorAll("button")[this.rating - 1];
        t && (t.focus(), t.click()), e2.preventDefault();
      }
    },
    buttonClasses(e2) {
      let t = e2 - 1 === ~~this.rating && this.rating - ~~this.rating, n = this.hover >= e2 || !t && this.hover === 0 && this.rating >= e2;
      return {
        "w-rating__button--on": n,
        "w-rating__button--half": t,
        [this.icon]: true,
        [`size--${this.size}`]: true,
        [this.color]: n,
        [this.bgColor]: this.bgColor && !n
      };
    }
  },
  watch: { value(e2) {
    this.rating = parseFloat(e2);
  } }
}, [["render", Pr]]), Ir = ["tabindex", "aria-disabled"], Lr = ["id"], Rr = [
  "aria-controls",
  "aria-orientation",
  "aria-valuemax",
  "aria-valuenow",
  "aria-disabled",
  "aria-label"
], zr = 120, Br = 450, Vr = /* @__PURE__ */ Object.assign({
  name: "WScrollable",
  focusable: true
}, {
  __name: "w-scrollable",
  props: {
    color: {
      type: String,
      default: "primary"
    },
    bgColor: { type: String },
    width: { type: [Number, String] },
    height: { type: [Number, String] },
    contentClass: {
      type: [
        String,
        Object,
        Array
      ],
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: false
    },
    tabindex: {
      type: [Number, String],
      default: 0
    },
    wheelStep: {
      type: Number,
      default: 40
    },
    horizontal: {
      type: Boolean,
      default: false
    },
    scrollbar: {
      type: [Number, String],
      default: 1,
      validator: (e2) => e2 === 0 || e2 === 1 || e2 === "0" || e2 === "1" || e2 === "hover" || e2 === "interaction"
    },
    scrollPosition: {
      type: [Number, Object],
      default: null,
      validator: (e2) => e2 == null || typeof e2 == "number" && !Number.isNaN(e2) || typeof e2 == "object" && !!e2 && !Array.isArray(e2)
    }
  },
  emits: [
    "scroll",
    "scroll-start",
    "scroll-end"
  ],
  setup(e2, { expose: t, emit: n }) {
    at();
    let r = e2, i = n, o = {
      h: {
        direction: "horizontal",
        topOrLeft: "left",
        size: "width",
        offsetSize: "offsetWidth",
        scrollSize: "scrollWidth",
        clientSize: "clientWidth",
        clientXorY: "clientX",
        deltaXorY: "deltaX",
        scrollTopOrLeft: "scrollLeft"
      },
      v: {
        direction: "vertical",
        topOrLeft: "top",
        size: "height",
        offsetSize: "offsetHeight",
        scrollSize: "scrollHeight",
        clientSize: "clientHeight",
        clientXorY: "clientY",
        deltaXorY: "deltaY",
        scrollTopOrLeft: "scrollTop"
      }
    }, s = useId(), u = useAttrs(), d = /* @__PURE__ */ ref(null), f = /* @__PURE__ */ ref(null), p2 = /* @__PURE__ */ ref(null), m = /* @__PURE__ */ ref(null), h2 = /* @__PURE__ */ ref(false), y = /* @__PURE__ */ ref(false), x = /* @__PURE__ */ ref(false), C = /* @__PURE__ */ ref(0), ne = /* @__PURE__ */ ref(0), T = /* @__PURE__ */ ref("native"), D = /* @__PURE__ */ ref(false), re = /* @__PURE__ */ ref(false), O = /* @__PURE__ */ ref({
      offset: 0,
      trackStart: 0,
      trackSize: 0
    }), k = /* @__PURE__ */ ref(null), ie = null, j = null, M = null, N = "", F = computed(() => r.horizontal), L2 = computed(() => o[F.value ? "h" : "v"]), le2 = computed(() => r.disabled ? -1 : r.tabindex), ue2 = computed(() => {
      let e3 = r.scrollbar;
      return e3 === 0 || e3 === "0" ? "off" : e3 === 1 || e3 === "1" ? "always" : e3 === "hover" ? "hover" : e3 === "interaction" ? "interaction" : "always";
    }), de2 = computed(() => ue2.value !== "off"), fe2 = computed(() => ({
      [`w-scrollable--${L2.value.direction}`]: true,
      "w-scrollable--disabled": r.disabled,
      "w-scrollable--dragging": x.value,
      "w-scrollable--scrolling": y.value || x.value
    })), R2 = computed(() => ({
      [`w-scrollable__scrollbar--${L2.value.direction}`]: true,
      "w-scrollable__scrollbar--hidden": !be2.value,
      [`${r.bgColor}--bg`]: !!r.bgColor
    })), pe2 = computed(() => Y(r.contentClass ?? {})), z2 = computed(() => (ne.value, f.value ? f.value[L2.value.scrollSize] > f.value[L2.value.clientSize] + 1 : false)), B2 = computed(() => (ne.value, f.value ? Math.max(0, f.value[L2.value.scrollSize] - f.value[L2.value.clientSize]) : 0)), me2 = computed(() => F.value ? "horizontal" : "vertical"), he2 = computed(() => z2.value ? Math.max(0, Math.round(B2.value)) : 0), ge2 = computed(() => {
      if (!f.value) return 0;
      let e3 = Math.round(f.value[L2.value.scrollTopOrLeft]), t2 = he2.value;
      return t2 ? Math.min(t2, Math.max(0, e3)) : 0;
    }), _e3 = computed(() => {
      let e3 = u["aria-label"] ?? u.ariaLabel;
      return typeof e3 == "string" && e3 ? e3 : "";
    }), ve2 = computed(() => _e3.value ? `${_e3.value}, scroll position` : F.value ? "Horizontal scrollbar" : "Vertical scrollbar"), ye2 = computed(() => {
      if (ne.value, !f.value || !z2.value) return 100;
      let e3 = f.value[L2.value.clientSize], t2 = f.value[L2.value.scrollSize];
      return Math.max(8, Math.min(100, e3 * 100 / t2));
    }), be2 = computed(() => {
      let e3 = ue2.value;
      return !z2.value || e3 === "off" ? false : e3 === "always" ? true : e3 === "hover" ? h2.value || x.value || y.value : e3 !== "interaction" || x.value || y.value;
    });
    function xe2(e3) {
      if (e3 != null && e3 !== "") return typeof e3 == "number" ? `${e3}px` : typeof e3 == "string" && /^-?\d+(\.\d+)?$/.test(e3.trim()) ? `${e3.trim()}px` : e3;
    }
    let Se2 = computed(() => ({
      "max-width": xe2(r.width),
      "max-height": xe2(r.height)
    })), Ce2 = computed(() => {
      let e3 = Math.max(0, 100 - ye2.value), t2 = V2(C.value / 100 * e3, 0, e3);
      return {
        [L2.value.size]: `${ye2.value}%`,
        [L2.value.topOrLeft]: `${t2}%`
      };
    });
    function V2(e3, t2, n2) {
      return Math.max(t2, Math.min(e3, n2));
    }
    function we2(e3) {
      if (!e3 || e3 === d.value) return false;
      let t2 = e3.tagName;
      return t2 ? e3.isContentEditable ? true : [
        "INPUT",
        "TEXTAREA",
        "SELECT",
        "BUTTON"
      ].includes(t2) : false;
    }
    function Te2(e3 = "native") {
      if (!f.value) return {
        top: 0,
        left: 0,
        maxTop: 0,
        maxLeft: 0,
        topPercent: 0,
        leftPercent: 0,
        source: e3
      };
      let t2 = f.value.scrollTop, n2 = f.value.scrollLeft, r2 = Math.max(0, f.value.scrollHeight - f.value.clientHeight), i2 = Math.max(0, f.value.scrollWidth - f.value.clientWidth);
      return {
        top: t2,
        left: n2,
        maxTop: r2,
        maxLeft: i2,
        topPercent: r2 ? t2 / r2 * 100 : 0,
        leftPercent: i2 ? n2 / i2 * 100 : 0,
        source: e3
      };
    }
    function Ee2(e3 = "native") {
      let t2 = Te2(e3);
      i("scroll", t2), re.value || (re.value = true, i("scroll-start", t2)), ie && window.clearTimeout(ie), ie = window.setTimeout(() => {
        re.value = false, i("scroll-end", Te2("native"));
      }, zr);
    }
    function De2() {
      h2.value = true;
    }
    function Oe2() {
      h2.value = false;
    }
    function H2() {
      f.value && (C.value = B2.value ? f.value[L2.value.scrollTopOrLeft] * 100 / B2.value : 0);
    }
    function U2(e3, t2 = "api") {
      if (!f.value) return;
      let n2 = V2(e3, 0, B2.value), r2 = f.value[L2.value.scrollTopOrLeft];
      T.value = t2, Math.abs(r2 - n2) < 1 ? (H2(), Ee2(t2)) : ((t2 === "wheel" || t2 === "keyboard") && Me2(), D.value = true, f.value[L2.value.scrollTopOrLeft] = n2, H2(), Ee2(t2));
    }
    function ke2(e3, t2 = "api") {
      U2(V2(e3, 0, 100) / 100 * B2.value, t2);
    }
    function W2() {
      nextTick(() => {
        ne.value++, H2(), requestAnimationFrame(() => {
          ne.value++, H2();
        });
      });
    }
    function Ae2() {
      D.value ? D.value = false : (H2(), Ee2(T.value), T.value = "native");
    }
    function je2(e3) {
      let t2 = e3.deltaX || 0, n2 = e3.deltaY || 0, i2 = 0;
      return F.value ? (i2 = Math.abs(t2) >= Math.abs(n2) ? t2 : n2, !i2 && e3.shiftKey && (i2 = n2)) : i2 = Math.abs(n2) >= Math.abs(t2) ? n2 : t2, f.value ? e3.deltaMode === 1 ? i2 * r.wheelStep : e3.deltaMode === 2 ? i2 * f.value[L2.value.clientSize] : i2 : i2;
    }
    function Me2() {
      y.value = true, j && window.clearTimeout(j), j = window.setTimeout(() => {
        y.value = false, j = null;
      }, Br);
    }
    function Ne2() {
      let e3 = r.scrollPosition;
      if (e3 == null || !f.value) return;
      if (typeof e3 == "number") {
        if (Number.isNaN(e3)) return;
        U2(e3, "api");
        return;
      }
      if (typeof e3 != "object" || !e3) return;
      let t2 = f.value, n2 = Math.max(0, t2.scrollHeight - t2.clientHeight), i2 = Math.max(0, t2.scrollWidth - t2.clientWidth), a = "top" in e3 && e3.top != null && typeof e3.top == "number" && !Number.isNaN(e3.top), o2 = "left" in e3 && e3.left != null && typeof e3.left == "number" && !Number.isNaN(e3.left);
      if (a || o2) {
        D.value = true, a && (t2.scrollTop = V2(e3.top, 0, n2)), o2 && (t2.scrollLeft = V2(e3.left, 0, i2)), H2(), Ee2("api");
        return;
      }
      let s2 = F.value ? e3.left ?? e3.top : e3.top ?? e3.left;
      typeof s2 == "number" && !Number.isNaN(s2) && U2(s2, "api");
    }
    function G2(e3) {
      e3 ? (N = document.documentElement.style.cursor, document.documentElement.style.cursor = "grabbing") : (document.documentElement.style.cursor = N, N = "");
    }
    function Pe2() {
      document.addEventListener("pointermove", Ue2, true), document.addEventListener("pointerup", K2, true), document.addEventListener("pointercancel", K2, true);
    }
    function Fe2() {
      document.removeEventListener("pointermove", Ue2, true), document.removeEventListener("pointerup", K2, true), document.removeEventListener("pointercancel", K2, true);
    }
    function Ie2(e3) {
      if (r.disabled || !z2.value) return;
      if (e3.metaKey) {
        let t3 = je2(e3);
        if (!t3) return;
        e3.preventDefault(), U2(t3 < 0 ? 0 : B2.value, "wheel");
        return;
      }
      let t2 = je2(e3);
      if (!t2) return;
      let n2 = f.value[L2.value.scrollTopOrLeft], i2 = V2(n2 + t2, 0, B2.value), a = n2 <= 0 && t2 < 0, o2 = n2 >= B2.value && t2 > 0;
      a || o2 || (e3.preventDefault(), U2(i2, "wheel"));
    }
    function Le2(e3) {
      if (r.disabled || !z2.value || we2(e3.target)) return;
      let t2 = f.value[L2.value.scrollTopOrLeft], n2 = r.wheelStep, i2 = f.value[L2.value.clientSize], a = null;
      if (e3.metaKey) {
        if (e3.key === "ArrowUp" && !F.value) {
          e3.preventDefault(), U2(0, "keyboard");
          return;
        }
        if (e3.key === "ArrowDown" && !F.value) {
          e3.preventDefault(), U2(B2.value, "keyboard");
          return;
        }
        if (e3.key === "ArrowLeft" && F.value) {
          e3.preventDefault(), U2(0, "keyboard");
          return;
        }
        if (e3.key === "ArrowRight" && F.value) {
          e3.preventDefault(), U2(B2.value, "keyboard");
          return;
        }
      }
      switch (e3.key) {
        case "ArrowUp":
          F.value || (a = t2 - n2);
          break;
        case "ArrowDown":
          F.value || (a = t2 + n2);
          break;
        case "ArrowLeft":
          F.value && (a = t2 - n2);
          break;
        case "ArrowRight":
          F.value && (a = t2 + n2);
          break;
        case "PageUp":
          a = t2 - i2;
          break;
        case "PageDown":
          a = t2 + i2;
          break;
        case "Home":
          a = 0;
          break;
        case "End":
          a = B2.value;
      }
      a !== null && (e3.preventDefault(), U2(a, "keyboard"));
    }
    function Re2(e3, t2, n2) {
      var _a3;
      if (!p2.value) return;
      let r2 = p2.value.getBoundingClientRect();
      O.value.trackStart = r2[L2.value.topOrLeft], O.value.trackSize = r2[L2.value.size], O.value.offset = Number.isFinite(t2) ? t2 : 0, x.value = true;
      let i2 = n2 == null ? void 0 : n2.pointerId;
      if (i2 != null && ((_a3 = d.value) == null ? void 0 : _a3.setPointerCapture)) try {
        d.value.setPointerCapture(i2), k.value = i2;
      } catch {
        k.value = null;
      }
      G2(true), ze2(e3), Pe2();
    }
    function ze2(e3) {
      if (!x.value || !O.value.trackSize) return;
      let t2 = O.value.trackSize * (ye2.value / 100), n2 = Math.max(1, O.value.trackSize - t2);
      ke2(V2(e3 - O.value.trackStart - O.value.offset, 0, n2) / n2 * 100, "drag");
    }
    function Be2() {
      var _a3;
      if (k.value != null && ((_a3 = d.value) == null ? void 0 : _a3.releasePointerCapture)) {
        try {
          d.value.releasePointerCapture(k.value);
        } catch {
        }
        k.value = null;
      }
      G2(false), x.value = false, Fe2();
    }
    function Ve2(e3) {
      var _a3;
      if (r.disabled || e3.button !== 0 && e3.pointerType !== "touch") return;
      Be2();
      let t2 = (_a3 = m.value) == null ? void 0 : _a3.getBoundingClientRect(), n2 = t2 ? t2[L2.value.size] / 2 : 0;
      Re2(e3[L2.value.clientXorY], n2, e3);
    }
    function He2(e3) {
      var _a3;
      if (r.disabled || e3.button !== 0 && e3.pointerType !== "touch") return;
      Be2();
      let t2 = (_a3 = m.value) == null ? void 0 : _a3.getBoundingClientRect(), n2 = t2 ? e3[L2.value.clientXorY] - t2[L2.value.topOrLeft] : 0;
      Re2(e3[L2.value.clientXorY], n2, e3);
    }
    function Ue2(e3) {
      x.value && (e3.cancelable && e3.preventDefault(), ze2(e3[L2.value.clientXorY]));
    }
    function K2() {
      x.value && Be2();
    }
    function We2(e3 = C.value) {
      typeof e3 == "number" ? ke2(e3, "api") : e3 && typeof e3 == "object" && Ge2(e3);
    }
    function Ge2({ top: e3, left: t2, behavior: n2 = "auto" } = {}) {
      let r2 = F.value ? t2 ?? e3 : e3 ?? t2;
      typeof r2 == "number" && U2(r2, "api");
    }
    function Ke2({ top: e3 = 0, left: t2 = 0, behavior: n2 = "auto" } = {}) {
      if (!f.value) return;
      let r2 = F.value ? t2 : e3;
      U2(f.value[L2.value.scrollTopOrLeft] + r2, "api");
    }
    function qe2() {
      U2(0, "api");
    }
    function Je2() {
      U2(B2.value, "api");
    }
    function Ye2() {
      var _a3;
      (_a3 = d.value) == null ? void 0 : _a3.focus();
    }
    return onMounted(() => {
      W2(), window.addEventListener("resize", W2), typeof ResizeObserver < "u" && f.value && (M = new ResizeObserver(() => W2()), M.observe(f.value)), nextTick(() => {
        requestAnimationFrame(() => {
          Ne2(), H2();
        });
      });
    }), watch(() => [
      r.horizontal,
      r.width,
      r.height
    ], () => W2()), watch(() => r.scrollPosition, () => {
      r.scrollPosition != null && nextTick(() => {
        Ne2(), H2();
      });
    }, { deep: true }), watch(F, () => {
      r.scrollPosition != null && nextTick(() => {
        Ne2(), H2();
      });
    }), onBeforeUnmount(() => {
      window.removeEventListener("resize", W2), Be2(), ie && window.clearTimeout(ie), j && window.clearTimeout(j), M && f.value && M.unobserve(f.value), M = null;
    }), t({
      scroll: We2,
      scrollTo: Ge2,
      scrollBy: Ke2,
      scrollToStart: qe2,
      scrollToEnd: Je2,
      focus: Ye2,
      refresh: W2
    }), (e3, t2) => (openBlock(), createElementBlock("div", mergeProps({
      class: "w-scrollable",
      ref_key: "rootEl",
      ref: d
    }, e3.$attrs, {
      tabindex: le2.value,
      role: "region",
      "aria-disabled": r.disabled ? "true" : void 0,
      onMouseenter: De2,
      onMouseleave: Oe2,
      onWheel: Ie2,
      onKeydown: Le2,
      class: fe2.value,
      style: Se2.value
    }), [createBaseVNode("div", {
      class: normalizeClass(["w-scrollable__content", pe2.value]),
      id: unref(s),
      ref_key: "scrollableEl",
      ref: f,
      onScroll: Ae2
    }, [renderSlot(e3.$slots, "default")], 42, Lr), withDirectives(createBaseVNode("div", {
      class: normalizeClass(["w-scrollable__scrollbar", R2.value]),
      ref_key: "trackEl",
      ref: p2,
      role: "presentation",
      onPointerdown: withModifiers(Ve2, ["prevent"])
    }, [createBaseVNode("div", {
      class: normalizeClass(["w-scrollable__scrollbar-thumb", { [r.color]: !!r.color }]),
      ref_key: "thumbEl",
      ref: m,
      style: normalizeStyle(Ce2.value),
      role: "scrollbar",
      "aria-controls": unref(s),
      "aria-orientation": me2.value,
      "aria-valuemin": 0,
      "aria-valuemax": he2.value,
      "aria-valuenow": ge2.value,
      "aria-disabled": r.disabled ? "true" : void 0,
      "aria-label": ve2.value,
      tabindex: "-1",
      onPointerdown: withModifiers(He2, ["stop", "prevent"])
    }, null, 46, Rr)], 34), [[vShow, z2.value && de2.value]])], 16, Ir));
  }
}), Hr = [
  "aria-expanded",
  "aria-owns",
  "aria-activedescendant"
], Ur = {
  key: 0,
  class: "w-select__selection-slot"
}, Wr = ["innerHTML"], Gr = ["value", "name"];
function Kr(t, n, r, i, a, p2) {
  let m = resolveComponent("w-icon"), h2 = resolveComponent("w-list"), _ = resolveComponent("w-menu");
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: p2.selectionString,
    disabled: t.isDisabled,
    readonly: t.isReadonly,
    isFocused: t.isFocused,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[12] || (n[12] = (e2) => t.valid = e2),
    onReset: p2.onReset,
    wrap: p2.hasLabel && r.labelPosition !== "inside",
    class: p2.classes
  }), {
    default: withCtx(() => [
      r.labelPosition === "left" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-select__label w-select__label--left w-form-el-shakable", t.labelClasses]),
        onClick: n[0] || (n[0] = (e2) => t.$refs["selection-input"].click())
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 2)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
      createVNode(_, mergeProps({
        modelValue: t.showMenu,
        "onUpdate:modelValue": n[10] || (n[10] = (e2) => t.showMenu = e2),
        onClose: p2.closeMenu,
        "menu-class": `w-select__menu ${r.menuClass || ""}`,
        transition: "slide-fade-down",
        "append-to": (r.menuProps || {}).appendTo === void 0 ? void 0 : (r.menuProps || {}).appendTo,
        "align-left": "",
        custom: "",
        "min-width": "activator"
      }, r.menuProps || {}), {
        content: withCtx(() => [createVNode(h2, {
          ref: "w-list",
          "model-value": t.inputValue,
          "onUpdate:modelValue": p2.onInput,
          onItemClick: n[7] || (n[7] = (e2) => t.$emit("item-click", e2)),
          onItemSelect: p2.onListItemSelect,
          onKeydown: p2.onWListKeydown,
          "onKeydown:enter": n[8] || (n[8] = (e2) => (r.mandatory || r.noUnselect) && !r.multiple && p2.closeMenu()),
          "onKeydown:escape": n[9] || (n[9] = (e2) => t.showMenu && (t.showMenu = false)),
          items: p2.selectItems,
          multiple: r.multiple,
          "arrows-navigation": "",
          "return-object": "",
          "add-ids": i.selectListId,
          mandatory: r.mandatory || r.noUnselect,
          "selection-color": r.selectionColor,
          "item-color-key": r.itemColorKey,
          role: "listbox",
          tabindex: "-1"
        }, createSlots({ _: 2 }, [renderList(r.items.length, (e2) => ({
          name: `item.${e2}`,
          fn: withCtx(({ item: n2, selected: i2, index: a2 }) => [t.$slots[`item.${e2}`] && t.$slots[`item.${e2}`](n2, i2, a2) ? renderSlot(t.$slots, `item.${e2}`, {
            item: n2,
            selected: i2,
            index: a2
          }, () => [createTextVNode(toDisplayString(n2[r.itemLabelKey]), 1)], void 0, 0) : renderSlot(t.$slots, "item", {
            item: n2,
            selected: i2,
            index: a2
          }, () => [createTextVNode(toDisplayString(n2[r.itemLabelKey]), 1)], void 0, 1)])
        }))]), 1032, [
          "model-value",
          "onUpdate:modelValue",
          "onItemSelect",
          "onKeydown",
          "items",
          "multiple",
          "add-ids",
          "mandatory",
          "selection-color",
          "item-color-key"
        ])]),
        default: withCtx(() => [createBaseVNode("div", {
          class: normalizeClass(["w-select__selection-wrap", p2.inputWrapClasses]),
          onClick: n[6] || (n[6] = (e2) => !t.isDisabled && !t.isReadonly && p2.onInputFieldClick()),
          role: "button",
          "aria-haspopup": "listbox",
          "aria-expanded": t.showMenu ? "true" : "false",
          "aria-owns": i.selectListId,
          "aria-activedescendant": p2.activeDescendantId
        }, [
          renderSlot(t.$slots, "icon-left", {}, () => [r.innerIconLeft ? (openBlock(), createBlock(m, {
            key: 0,
            class: "w-select__icon w-select__icon--inner-left",
            tag: "label",
            onClick: n[1] || (n[1] = (e2) => t.$emit("click:inner-icon-left", e2))
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(r.innerIconLeft), 1)]),
            _: 1
          })) : createCommentVNode("", true)]),
          t.$slots.selection ? (openBlock(), createElementBlock("div", Ur, [renderSlot(t.$slots, "selection", { item: r.multiple ? t.inputValue : t.inputValue[0] })])) : createCommentVNode("", true),
          createBaseVNode("div", mergeProps({
            class: "w-select__selection",
            ref: "selection-input",
            onFocus: n[2] || (n[2] = (e2) => !t.isDisabled && !t.isReadonly && p2.onFocus(e2)),
            onBlur: n[3] || (n[3] = (...e2) => p2.onBlur && p2.onBlur(...e2)),
            onKeydown: n[4] || (n[4] = (e2) => !t.isDisabled && !t.isReadonly && p2.onKeydown(e2))
          }, p2.selectionAttributes, { innerHTML: p2.selectionHtml }), null, 16, Wr),
          (openBlock(true), createElementBlock(Fragment, null, renderList(t.inputValue.length ? t.inputValue : [{}], (e2, n2) => (openBlock(), createElementBlock("input", {
            key: n2,
            type: "hidden",
            value: e2.value === void 0 ? "" : e2.value.toString(),
            name: t.inputName + (r.multiple ? "[]" : "")
          }, null, 8, Gr))), 128)),
          r.labelPosition === "inside" && p2.showLabelInside ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
            key: 0,
            class: normalizeClass(["w-select__label w-select__label--inside w-form-el-shakable", t.labelClasses])
          }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 2)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
          renderSlot(t.$slots, "icon-right", {}, () => [r.innerIconRight ? (openBlock(), createBlock(m, {
            key: 0,
            class: "w-select__icon w-select__icon--inner-right",
            tag: "label",
            onClick: n[5] || (n[5] = (e2) => t.$emit("click:inner-icon-right", e2))
          }, {
            default: withCtx(() => [createTextVNode(toDisplayString(r.innerIconRight), 1)]),
            _: 1
          })) : createCommentVNode("", true)])
        ], 10, Hr)]),
        _: 3
      }, 16, [
        "modelValue",
        "onClose",
        "menu-class",
        "append-to"
      ]),
      r.labelPosition === "right" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-select__label w-select__label--right w-form-el-shakable", t.labelClasses]),
        onClick: n[11] || (n[11] = (e2) => t.$refs["selection-input"].click())
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 2)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
    ]),
    _: 3
  }, 16, [
    "valid",
    "onReset",
    "wrap",
    "class"
  ]);
}
var qr = /* @__PURE__ */ G({
  name: "w-select",
  expose: ["focus"],
  mixins: [Q, $],
  setup(e2) {
    let { waveUiUseId: t } = Z();
    return {
      waveUiUseId: t,
      selectListId: computed(() => e2.id ? `${e2.id}__listbox` : `w-select-menu--${t}`)
    };
  },
  props: {
    items: {
      type: Array,
      required: true
    },
    modelValue: {},
    multiple: { type: Boolean },
    placeholder: { type: String },
    label: { type: String },
    labelPosition: {
      type: String,
      default: "inside"
    },
    innerIconLeft: { type: String },
    innerIconRight: {
      type: String,
      default: "wi-triangle-down"
    },
    staticLabel: { type: Boolean },
    itemLabelKey: {
      type: String,
      default: "label"
    },
    itemColorKey: {
      type: String,
      default: "color"
    },
    itemValueKey: {
      type: String,
      default: "value"
    },
    itemClass: { type: String },
    menuClass: { type: String },
    color: {
      type: String,
      default: "primary"
    },
    bgColor: { type: String },
    labelColor: {
      type: String,
      default: "primary"
    },
    selectionColor: {
      type: String,
      default: "primary"
    },
    outline: { type: Boolean },
    round: { type: Boolean },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    returnObject: { type: Boolean },
    mandatory: { type: Boolean },
    noUnselect: { type: Boolean },
    menuProps: { type: Object },
    dark: { type: Boolean },
    light: { type: Boolean },
    fitToContent: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus",
    "blur",
    "item-click",
    "item-select",
    "click:inner-icon-left",
    "click:inner-icon-right"
  ],
  data: () => ({
    inputValue: [],
    showMenu: false,
    menuMinWidth: 0,
    isFocused: false,
    selectionWrapRef: void 0,
    quickLookup: {
      string: "",
      timeout: null
    }
  }),
  computed: {
    selectItems() {
      return this.items.map((e2, t) => {
        let n = { ...e2 };
        return n.value = n[this.itemValueKey] === void 0 ? n[this.itemLabelKey] || t : n[this.itemValueKey], n.index = t, n;
      });
    },
    hasLabel() {
      return this.label || this.$slots.default;
    },
    showLabelInside() {
      return !this.staticLabel || !this.inputValue.length && !this.placeholder;
    },
    selectionAttributes() {
      return {
        class: { "w-select__selection--placeholder": !this.$slots.selection && !this.selectionString && this.placeholder },
        disabled: this.isDisabled || null,
        readonly: true,
        "aria-readonly": "true",
        tabindex: this.tabindex ?? null,
        contenteditable: this.isDisabled || this.isReadonly ? "false" : "true"
      };
    },
    selectionString() {
      return this.inputValue.map((e2) => e2[this.itemValueKey] === void 0 ? e2[this.itemLabelKey] ?? e2 : e2[this.itemLabelKey]).join(", ");
    },
    activeDescendantId() {
      if (!this.showMenu || !this.selectListId) return;
      let e2 = this.inputValue[0];
      if (!e2) return `${this.selectListId}_item-1`;
      let t = this.selectItems.findIndex((t2) => t2.value === e2[this.itemValueKey] || t2.value === e2._value);
      return `${this.selectListId}_item-${t >= 0 ? t + 1 : 1}`;
    },
    selectionHtml() {
      return this.inputValue.length ? this.$slots.selection ? "" : this.selectionString : this.placeholder || "";
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    classes() {
      return {
        "w-select": true,
        "w-select--dark": this.dark,
        "w-select--light": this.light,
        "w-select--disabled": this.isDisabled,
        "w-select--fit-to-content": this.fitToContent,
        "w-select--readonly": this.isReadonly,
        [`w-select--${this.inputValue.length ? "filled" : "empty"}`]: true,
        "w-select--focused": (this.isFocused || this.showMenu) && !this.isReadonly,
        "w-select--floating-label": this.hasLabel && this.labelPosition === "inside" && !this.staticLabel,
        "w-select--no-padding": !this.outline && !this.bgColor && !this.shadow && !this.round,
        "w-select--has-placeholder": this.placeholder,
        "w-select--inner-icon-left": this.innerIconLeft,
        "w-select--inner-icon-right": this.innerIconRight,
        "w-select--open": this.showMenu,
        [`size--${this.presetSize}`]: !!this.presetSize
      };
    },
    inputWrapClasses() {
      return {
        [this.valid === false ? "error" : this.color]: this.color || this.valid === false,
        [`${this.bgColor}--bg`]: this.bgColor,
        "w-select__selection-wrap--round": this.round,
        "w-select__selection-wrap--tile": this.tile,
        "w-select__selection-wrap--box": this.outline || this.bgColor || this.shadow,
        "w-select__selection-wrap--underline": !this.outline,
        "w-select__selection-wrap--shadow": this.shadow,
        "w-select__selection-wrap--no-padding": !this.outline && !this.bgColor && !this.shadow && !this.round
      };
    }
  },
  methods: {
    focus() {
      tt(this) && (q(this.$refs["selection-input"]), this.showMenu || this.openMenu());
    },
    onFocus(e2) {
      if (!this.isFocused) return this.isFocused = true, this.$emit("focus", e2), false;
    },
    onBlur(e2) {
      this.showMenu || (this.isFocused = false, this.$emit("blur", e2));
    },
    onKeydown(e2) {
      if (!e2.metaKey && !e2.ctrlKey && e2.keyCode !== 9 && e2.preventDefault(), e2.keyCode === 27 && this.showMenu) this.closeMenu();
      else if ([13, 32].includes(e2.keyCode)) this.openMenu();
      else if ([38, 40].includes(e2.keyCode)) {
        if (this.multiple) this.openMenu();
        else {
          let { index: t } = this.inputValue[0] || {}, n = this.selectItems;
          if (t === void 0) t = e2.keyCode === 38 ? n.length - 1 : 0;
          else {
            let r2 = e2.keyCode === 38 ? -1 : 1;
            t = (t + n.length + r2) % n.length;
          }
          let r = false;
          if (n[t].disabled) {
            let i = e2.keyCode === 38 ? -1 : 1, a = (t + i + n.length) % n.length, o = n.length, s = 0;
            for (; s < o && n[a].disabled; ) a = (a + n.length + i) % n.length, s++;
            s >= o && (r = true), t = a;
          }
          r || this.onInput(n[t]);
        }
      } else e2.key.length === 1 && this.focusItemOnQuickLookup(e2);
    },
    onWListKeydown(e2) {
      e2.key.length === 1 && this.focusItemOnQuickLookup(e2);
    },
    focusItemOnQuickLookup(e2) {
      var _a3, _b, _c;
      this.quickLookup.timeout && clearTimeout(this.quickLookup.timeout), this.quickLookup.timeout = setTimeout(() => this.quickLookup.string = "", 1e3), this.quickLookup.string += e2.key;
      let t = RegExp(`^${this.quickLookup.string}`, "i"), n = this.selectItems.findIndex((e3) => !e3.disabled && e3[this.itemLabelKey].match(t)) + 1;
      if (n) {
        let e3 = `.w-list__item:nth-child(${n}) .w-list__item-label`;
        (_c = (_b = (_a3 = this.$refs["w-list"]) == null ? void 0 : _a3.$el) == null ? void 0 : _b.querySelector(e3)) == null ? void 0 : _c.focus();
      }
    },
    onInput(e2) {
      this.inputValue = e2 === null ? [] : this.multiple ? e2 : [e2], e2 = this.inputValue.map((e3) => this.returnObject ? this.items[e3.index] : e3.value);
      let t = this.multiple ? e2 : e2[0];
      this.$emit("update:modelValue", t), this.$emit("input", t);
    },
    onInputFieldClick() {
      this.showMenu ? this.showMenu = false : this.openMenu();
    },
    onListItemSelect(e2) {
      this.$emit("item-select", e2), this.multiple || (this.showMenu = false);
    },
    onReset() {
      this.inputValue = [];
      let e2 = this.multiple ? [] : null;
      this.$emit("update:modelValue", e2), this.$emit("input", e2);
    },
    checkSelection(e2) {
      e2 = Array.isArray(e2) ? e2 : e2 === void 0 ? [] : [e2];
      let t = this.selectItems.map((e3) => e3.value);
      return e2.map((e3) => {
        let n = e3;
        return e3 && typeof e3 == "object" && (n = e3[this.itemValueKey] ?? e3[this.itemLabelKey] ?? e3), this.selectItems[t.indexOf(n)];
      }).filter((e3) => e3 !== void 0);
    },
    openMenu() {
      this.showMenu = true, setTimeout(() => {
        var _a3;
        let e2 = this.inputValue.length ? this.inputValue[0].index : 0;
        (_a3 = document.getElementById(`${this.selectListId}_item-${e2 + 1}`)) == null ? void 0 : _a3.focus();
      }, 100);
    },
    closeMenu() {
      var _a3;
      ((_a3 = this.menuProps) == null ? void 0 : _a3.hideOnMenuClick) !== false && (this.showMenu = false, setTimeout(() => {
        var _a4;
        return (_a4 = this.$refs["selection-input"]) == null ? void 0 : _a4.focus();
      }, 50));
    }
  },
  created() {
    this.inputValue = this.checkSelection(this.modelValue);
  },
  watch: {
    modelValue(e2) {
      e2 !== this.inputValue && (this.inputValue = this.checkSelection(e2));
    },
    items() {
      this.inputValue = this.checkSelection(this.modelValue);
    }
  }
}, [["render", Kr]]), Jr = ["for"], Yr = ["for", "innerHTML"], Xr = { class: "w-slider__track-wrap" }, Zr = [
  "aria-valuemin",
  "aria-valuemax",
  "aria-valuenow",
  "aria-readonly"
], Qr = [
  "id",
  "name",
  "model-value",
  "disabled",
  "readonly",
  "aria-readonly",
  "tabindex"
], $r = ["for"], ei = { key: 0 }, ti = {
  key: 0,
  class: "w-slider__step-labels"
}, ni = ["onClick"], ri = ["for"], ii = ["for", "innerHTML"];
function ai(t, n, r, i, a, u) {
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: t.rangeValueScaled,
    disabled: t.isDisabled,
    readonly: t.isReadonly,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[8] || (n[8] = (e2) => t.valid = e2),
    onReset: n[9] || (n[9] = (e2) => {
      t.rangeValuePercent = 0, u.updateRangeValueScaled();
    }),
    wrap: t.formRegister || null,
    class: u.wrapperClasses
  }), {
    default: withCtx(() => [
      t.$slots["label-left"] ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-slider__label w-slider__label--left w-form-el-shakable", t.labelClasses]),
        for: u.thumbId
      }, [renderSlot(t.$slots, "label-left")], 10, Jr)) : r.labelLeft ? (openBlock(), createElementBlock("label", {
        key: 1,
        class: normalizeClass(["w-slider__label w-slider__label--left w-form-el-shakable", t.labelClasses]),
        for: u.thumbId,
        innerHTML: r.labelLeft
      }, null, 10, Yr)) : createCommentVNode("", true),
      createBaseVNode("div", Xr, [createBaseVNode("div", {
        class: normalizeClass(["w-slider__track", u.trackClasses]),
        ref: "track",
        onMousedown: n[4] || (n[4] = (...e2) => u.onTrackMouseDown && u.onTrackMouseDown(...e2)),
        onTouchstart: n[5] || (n[5] = (...e2) => u.onTrackMouseDown && u.onTrackMouseDown(...e2)),
        role: "slider",
        "aria-label": "Slider",
        "aria-valuemin": u.minVal,
        "aria-valuemax": u.maxVal,
        "aria-valuenow": t.rangeValueScaled,
        "aria-readonly": t.isReadonly ? "true" : "false",
        "aria-orientation": "horizontal"
      }, [createBaseVNode("div", {
        class: normalizeClass(["w-slider__range", u.rangeClasses]),
        style: normalizeStyle(u.rangeStyles)
      }, null, 6), createBaseVNode("div", {
        class: "w-slider__thumb",
        style: normalizeStyle(u.thumbStyles)
      }, [createBaseVNode("button", {
        class: normalizeClass(["w-slider__thumb-button", [r.color]]),
        ref: "thumb",
        id: u.thumbId,
        name: t.inputName,
        "model-value": t.rangeValueScaled,
        disabled: t.isDisabled || null,
        readonly: t.isReadonly || null,
        "aria-readonly": t.isReadonly ? "true" : "false",
        tabindex: t.isDisabled || t.isReadonly ? -1 : null,
        onKeydown: [n[0] || (n[0] = withKeys((e2) => u.onKeyDown(e2, -1), ["left"])), n[1] || (n[1] = withKeys((e2) => u.onKeyDown(e2, 1), ["right"]))],
        onFocus: n[2] || (n[2] = (e2) => t.$emit("focus", e2)),
        onClick: n[3] || (n[3] = withModifiers(() => {
        }, ["prevent"]))
      }, null, 42, Qr), r.thumbLabel ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-slider__thumb-label", u.thumbClasses]),
        for: u.thumbId
      }, [r.thumbLabel === "droplet" ? (openBlock(), createElementBlock("div", ei, [renderSlot(t.$slots, "label", { value: t.rangeValueScaled }, () => [createTextVNode(toDisplayString(~~t.rangeValueScaled), 1)])])) : renderSlot(t.$slots, "label", { value: t.rangeValueScaled }, () => [createTextVNode(toDisplayString(~~t.rangeValueScaled), 1)], void 0, 1)], 10, $r)) : createCommentVNode("", true)], 4)], 42, Zr), r.stepLabels && r.step ? (openBlock(), createElementBlock("div", ti, [
        createBaseVNode("div", {
          class: "w-slider__step-label",
          onClick: n[6] || (n[6] = (e2) => u.onStepLabelClick(0))
        }, toDisplayString(this.minVal), 1),
        (openBlock(true), createElementBlock(Fragment, null, renderList(~~u.numberOfSteps, (e2) => (openBlock(), createElementBlock("div", {
          class: "w-slider__step-label",
          key: e2,
          onClick: (t2) => u.onStepLabelClick(e2 * (100 / u.numberOfSteps)),
          style: normalizeStyle(`left: ${e2 * (100 / u.numberOfSteps)}%`)
        }, toDisplayString(u.percentToScaled(e2 * (100 / u.numberOfSteps))), 13, ni))), 128)),
        ~~u.numberOfSteps === u.numberOfSteps ? createCommentVNode("", true) : (openBlock(), createElementBlock("div", {
          key: 0,
          class: "w-slider__step-label",
          onClick: n[7] || (n[7] = (e2) => u.onStepLabelClick(100)),
          style: { left: "100%" }
        }, toDisplayString(this.maxVal), 1))
      ])) : createCommentVNode("", true)]),
      t.$slots["label-right"] ? (openBlock(), createElementBlock("label", {
        key: 2,
        class: normalizeClass(["w-slider__label w-slider__label--right w-form-el-shakable", t.labelClasses]),
        for: u.thumbId
      }, [renderSlot(t.$slots, "label-right")], 10, ri)) : r.labelRight ? (openBlock(), createElementBlock("label", {
        key: 3,
        class: normalizeClass(["w-slider__label w-slider__label--right w-form-el-shakable", t.labelClasses]),
        for: u.thumbId,
        innerHTML: r.labelRight
      }, null, 10, ii)) : createCommentVNode("", true)
    ]),
    _: 3
  }, 16, [
    "valid",
    "wrap",
    "class"
  ]);
}
var oi = /* @__PURE__ */ G({
  name: "w-slider",
  expose: ["focus"],
  focusTargetRef: "thumb",
  mixins: [Q, $],
  setup() {
    return Z();
  },
  props: {
    modelValue: {
      type: Number,
      default: 0
    },
    color: {
      type: String,
      default: "primary"
    },
    bgColor: { type: String },
    labelColor: {
      type: String,
      default: "primary"
    },
    stepLabels: { type: [Boolean, Array] },
    thumbLabel: { type: [Boolean, String] },
    thumbLabelClass: { type: String },
    trackClass: { type: String },
    rangeClass: { type: String },
    min: {
      type: [Number, String],
      default: 0
    },
    max: {
      type: [Number, String],
      default: 100
    },
    step: { type: [Number, String] },
    labelLeft: { type: String },
    labelRight: { type: String },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus"
  ],
  data: () => ({
    track: {
      el: null,
      left: 0,
      width: 0
    },
    dragging: false,
    rangeValuePercent: 0,
    rangeValueScaled: 0
  }),
  computed: {
    thumbId() {
      return this.id ? `${this.id}__thumb` : `button--${this.waveUiUseId}`;
    },
    minVal() {
      return parseFloat(this.min);
    },
    maxVal() {
      return parseFloat(this.max);
    },
    stepValPercent() {
      return Math.min(parseFloat(this.step), this.scaledRange) / this.scaledRange * 100;
    },
    scaledRange() {
      return this.maxVal - this.minVal;
    },
    numberOfSteps() {
      return 100 / this.stepValPercent;
    },
    rangeStyles() {
      return { width: `${this.rangeValuePercent}%` };
    },
    thumbStyles() {
      return { left: `${this.rangeValuePercent}%` };
    },
    rangeClasses() {
      return {
        [`${this.color}--bg`]: this.color,
        [this.rangeClass]: this.rangeClass || null
      };
    },
    trackClasses() {
      return {
        [`${this.bgColor}--bg`]: this.bgColor,
        [this.trackClass]: this.trackClass || null
      };
    },
    thumbClasses() {
      return {
        [this.thumbLabelClass]: this.thumbLabelClass || null,
        "w-slider__thumb-label--droplet": this.thumbLabel === "droplet"
      };
    },
    wrapperClasses() {
      return {
        "w-slider": true,
        "w-slider--dark": this.dark,
        "w-slider--light": this.light,
        "w-slider--dragging": this.dragging,
        "w-slider--disabled": this.isDisabled,
        "w-slider--readonly": this.isReadonly,
        "w-slider--has-step-labels": this.step && this.stepLabels
      };
    }
  },
  methods: {
    scaledToPercent(e2) {
      return Math.max(0, Math.min((e2 - this.minVal) / this.scaledRange * 100, 100));
    },
    percentToScaled(e2) {
      return Math.round((e2 / 100 * this.scaledRange + this.minVal) * 100) / 100;
    },
    onTrackMouseDown(e2) {
      if (this.isDisabled || this.isReadonly || "ontouchstart" in window && e2.type === "mousedown") return;
      let { left: t, width: n } = this.track.el.getBoundingClientRect();
      this.track.width = n, this.track.left = t, this.dragging = true, this.updateRange(e2.type === "touchstart" ? e2.touches[0].clientX : e2.clientX), document.addEventListener(e2.type === "touchstart" ? "touchmove" : "mousemove", this.onDrag), document.addEventListener(e2.type === "touchstart" ? "touchend" : "mouseup", this.onMouseUp, { once: true });
    },
    onDrag(e2) {
      this.updateRange(e2.type === "touchmove" ? e2.touches[0].clientX : e2.clientX);
    },
    onMouseUp(e2) {
      this.dragging = false, document.removeEventListener(e2.type === "touchend" ? "touchmove" : "mousemove", this.onDrag), this.$refs.thumb && this.$refs.thumb.focus();
    },
    onStepLabelClick(e2) {
      this.rangeValuePercent = e2, this.updateRangeValueScaled();
    },
    onKeyDown(e2, t) {
      this.isDisabled || this.isReadonly || (this.rangeValuePercent += t * (e2.shiftKey ? 5 : 1) * (this.stepValPercent || 1), this.rangeValuePercent = Math.max(0, Math.min(this.rangeValuePercent, 100)), this.updateRangeValueScaled());
    },
    updateRange(e2) {
      if (this.rangeValuePercent = Math.max(0, Math.min((e2 - this.track.left) / this.track.width * 100, 100)), this.step) {
        let e3 = this.rangeValuePercent + this.stepValPercent / 2;
        this.rangeValuePercent = e3 - e3 % this.stepValPercent;
      }
      this.updateRangeValueScaled();
    },
    updateRangeValueScaled() {
      this.rangeValueScaled = this.percentToScaled(this.rangeValuePercent), this.$emit("update:modelValue", this.rangeValueScaled), this.$emit("input", this.rangeValueScaled);
    }
  },
  beforeMount() {
    this.$nextTick(() => {
      this.track.el = this.$refs.track, this.rangeValueScaled = this.modelValue, this.rangeValuePercent = this.scaledToPercent(this.modelValue);
    });
  },
  watch: { modelValue(e2) {
    this.rangeValueScaled !== e2 && (this.rangeValueScaled = e2, this.rangeValuePercent = this.scaledToPercent(e2));
  } }
}, [["render", ai]]), si = ["aria-label"], ci = { key: 0 };
function li(e2, t, n, r, i, a) {
  return n.modelValue || n.modelValue === void 0 ? (openBlock(), createElementBlock("div", {
    key: 0,
    class: normalizeClass(["w-spinner", a.classes]),
    role: "status",
    "aria-label": n.ariaLabel || "Loading",
    style: normalizeStyle(a.styles)
  }, [a.isThreeDots ? (openBlock(), createElementBlock("span", ci)) : createCommentVNode("", true)], 14, si)) : createCommentVNode("", true);
}
var ui = /* @__PURE__ */ G({
  name: "w-spinner",
  props: {
    modelValue: {},
    ariaLabel: { type: String },
    color: {
      type: String,
      default: "primary"
    },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    size: { type: [Number, String] },
    bounce: { type: Boolean },
    fade: { type: Boolean }
  },
  emits: [],
  computed: {
    isThreeDots() {
      return !this.bounce && !this.fade;
    },
    forcedSize() {
      return this.size && (isNaN(this.size) ? this.size : `${this.size}px`);
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    styles() {
      return this.forcedSize && `font-size: ${this.forcedSize}` || null;
    },
    classes() {
      return {
        [this.color]: this.color,
        [`size--${this.presetSize}`]: this.presetSize && !this.forcedSize,
        "w-spinner--bounce": this.bounce,
        "w-spinner--fade": this.fade,
        "w-spinner--three-dots": this.isThreeDots
      };
    }
  }
}, [["render", li]]);
function di(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("div", { class: normalizeClass(["w-steps", a.classes]) }, null, 2);
}
var fi = /* @__PURE__ */ G({
  name: "w-steps",
  props: {
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [],
  data: () => ({}),
  computed: { classes() {
    return {
      "w-steps--dark": this.dark,
      "w-steps--light": this.light
    };
  } }
}, [["render", di]]), pi = [
  "id",
  "name",
  "checked",
  "disabled",
  "readonly",
  "aria-readonly",
  "required",
  "tabindex",
  "aria-checked"
], mi = ["for"], hi = {
  key: 0,
  class: "w-switch__track"
}, gi = { class: "w-switch__thumb" }, _i = { class: "w-switch__thumb-content" }, vi = ["for"];
function yi(t, n, r, i, a, u) {
  let f = resolveComponent("w-progress");
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: a.isOn,
    disabled: t.isDisabled,
    readonly: t.isReadonly,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[4] || (n[4] = (e2) => t.valid = e2),
    onMouseenter: n[5] || (n[5] = (e2) => t.$emit("mouseenter", e2)),
    onMouseleave: n[6] || (n[6] = (e2) => t.$emit("mouseleave", e2)),
    onReset: n[7] || (n[7] = (e2) => {
      t.$emit("update:modelValue", a.isOn = null), t.$emit("input", null);
    }),
    class: u.classes,
    style: t.$attrs.style
  }), {
    default: withCtx(() => [
      createBaseVNode("input", mergeProps({
        ref: "input",
        id: t.inputId,
        type: "checkbox",
        name: t.inputName,
        checked: a.isOn,
        disabled: t.isDisabled || t.isReadonly || null,
        readonly: t.isReadonly || null,
        "aria-readonly": t.isReadonly ? "true" : "false",
        required: t.required || null,
        tabindex: t.tabindex || null
      }, u.attrs, {
        onChange: n[0] || (n[0] = (e2) => u.onInput()),
        onFocus: n[1] || (n[1] = (e2) => t.$emit("focus", e2)),
        onBlur: n[2] || (n[2] = (e2) => t.$emit("blur", e2)),
        "aria-checked": a.isOn || "false",
        role: "switch"
      }), null, 16, pi),
      u.hasLabel && r.labelOnLeft ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-switch__label w-switch__label--left w-form-el-shakable", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, mi)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
      createBaseVNode("div", {
        class: normalizeClass(["w-switch__input", u.inputClasses]),
        onClick: n[3] || (n[3] = (e2) => {
          t.$refs.input.focus(), t.$refs.input.click();
        })
      }, [t.$slots.track ? (openBlock(), createElementBlock("div", hi, [renderSlot(t.$slots, "track")])) : createCommentVNode("", true), createBaseVNode("div", gi, [createBaseVNode("div", _i, [r.loading ? (openBlock(), createBlock(f, mergeProps({
        key: 0,
        circle: "",
        color: "inherit"
      }, typeof r.loading == "number" && { "model-value": r.loading }), null, 16)) : t.$slots.thumb ? renderSlot(t.$slots, "thumb", {}, void 0, void 0, 1) : createCommentVNode("", true)])])], 2),
      u.hasLabel && !r.labelOnLeft ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-switch__label w-switch__label--right w-form-el-shakable", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, vi)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
    ]),
    _: 3
  }, 16, [
    "valid",
    "class",
    "style"
  ]);
}
var bi = /* @__PURE__ */ G({
  name: "w-switch",
  expose: ["focus"],
  mixins: [Q, $],
  inheritAttrs: false,
  setup() {
    return Z();
  },
  props: {
    modelValue: { default: false },
    label: {
      type: String,
      default: ""
    },
    labelOnLeft: { type: Boolean },
    color: {
      type: String,
      default: "primary"
    },
    labelColor: {
      type: String,
      default: "primary"
    },
    thin: { type: Boolean },
    noRipple: { type: Boolean },
    loading: {
      type: [Boolean, Number],
      default: false
    },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus",
    "blur",
    "mouseenter",
    "mouseleave"
  ],
  data() {
    return {
      isOn: this.modelValue,
      ripple: {
        start: false,
        end: false,
        timeout: null
      }
    };
  },
  computed: {
    attrs() {
      let { class: e2, style: t, ...n } = this.$attrs;
      return n;
    },
    hasLabel() {
      return this.label || this.$slots.default;
    },
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.md && "md" || this.lg && "lg" || this.xl && "xl" || null;
    },
    classes() {
      return {
        [`w-switch w-switch--${this.isOn ? "on" : "off"}`]: true,
        "w-switch--thin": this.thin,
        "w-switch--disabled": this.isDisabled,
        "w-switch--readonly": this.isReadonly,
        "w-switch--ripple": this.ripple.start,
        "w-switch--custom-thumb": this.$slots.thumb,
        "w-switch--custom-track": this.$slots.track,
        "w-switch--loading": this.loading,
        "w-switch--rippled": this.ripple.end,
        "w-switch--dark": this.dark,
        "w-switch--light": this.light,
        [`size--${this.presetSize}`]: !!this.presetSize,
        [this.$attrs.class]: !!this.$attrs.class
      };
    },
    inputClasses() {
      let e2 = this.hasLabel && this.labelOnLeft ? "l" : "r";
      return [this.color, this.hasLabel ? this.thin ? `m${e2}3` : `m${e2}2` : ""];
    }
  },
  methods: { onInput() {
    this.isOn = !this.isOn, this.$emit("update:modelValue", this.isOn), this.$emit("input", this.isOn), this.noRipple || (this.isOn ? (this.ripple.start = true, this.ripple.timeout = setTimeout(() => {
      this.ripple.start = false, this.ripple.end = true, setTimeout(() => this.ripple.end = false, 100);
    }, 700)) : (this.ripple.start = false, clearTimeout(this.ripple.timeout)));
  } },
  watch: { modelValue(e2) {
    this.isOn = e2;
  } }
}, [["render", yi]]), xi = { class: "w-tabs__content" };
function Si(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("div", xi, [renderSlot(e2.$slots, "default", { item: n.item })]);
}
var Ci = /* @__PURE__ */ G({
  name: "tab-content",
  props: { item: Object }
}, [["render", Si]]), wi = [
  "onPointerdown",
  "onClick",
  "onFocus",
  "tabindex",
  "onKeypress",
  "aria-selected"
], Ti = ["innerHTML"], Ei = {
  key: 0,
  class: "w-tabs__bar-extra"
}, Di = {
  key: 0,
  class: "w-tabs__content-wrap"
}, Oi = ["innerHTML"], ki = ["innerHTML"];
function Ai(n, a, u, d, f, p2) {
  let m = resolveComponent("tab-content");
  return openBlock(), createElementBlock("div", { class: normalizeClass(["w-tabs", p2.tabsClasses]) }, [createBaseVNode("div", {
    class: normalizeClass(["w-tabs__bar", p2.tabsBarClasses]),
    ref: "tabs-bar"
  }, [
    (openBlock(true), createElementBlock(Fragment, null, renderList(n.tabs, (e2, t) => (openBlock(), createElementBlock("div", {
      class: normalizeClass(["w-tabs__bar-item", p2.barItemClasses(e2)]),
      key: t,
      onPointerdown: (t2) => p2.onTabsBarPointerDown(t2, e2),
      onClick: (t2) => !e2._disabled && e2._uid !== n.activeTabUid && p2.openTab(e2._uid),
      onFocus: (t2) => n.$emit("focus", p2.getOriginalItem(e2)),
      tabindex: !e2._disabled && 0,
      onKeypress: withKeys((t2) => !e2._disabled && p2.openTab(e2._uid), ["enter"]),
      "aria-selected": e2._uid === n.activeTabUid ? "true" : "false",
      role: "tab"
    }, [n.$slots[`item-title.${e2.id || t + 1}`] ? renderSlot(n.$slots, `item-title.${e2.id || t + 1}`, {
      item: p2.getOriginalItem(e2),
      index: t + 1,
      active: e2._uid === n.activeTabUid
    }, void 0, void 0, 0) : renderSlot(n.$slots, "item-title", {
      item: p2.getOriginalItem(e2),
      index: t + 1,
      active: e2._uid === n.activeTabUid
    }, () => [createBaseVNode("div", { innerHTML: e2[u.itemTitleKey] }, null, 8, Ti)], void 0, 1)], 42, wi))), 128)),
    n.$slots["tabs-bar-extra"] ? (openBlock(), createElementBlock("div", Ei, [renderSlot(n.$slots, "tabs-bar-extra")])) : createCommentVNode("", true),
    !u.noSlider && !u.card ? (openBlock(), createElementBlock("div", {
      key: 1,
      class: normalizeClass(["w-tabs__slider", u.sliderColor]),
      style: normalizeStyle(p2.sliderStyles)
    }, null, 6)) : createCommentVNode("", true)
  ], 2), n.tabs.length ? (openBlock(), createElementBlock("div", Di, [u.keepInDom ? (openBlock(), createBlock(TransitionGroup, {
    key: 0,
    name: p2.transitionName
  }, {
    default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(n.tabs, (e2, t) => withDirectives((openBlock(), createBlock(m, {
      key: e2._uid,
      item: e2,
      class: normalizeClass(p2.contentClasses)
    }, {
      default: withCtx(() => [n.$slots[`item-content.${e2._index + 1}`] ? renderSlot(n.$slots, `item-content.${e2._index + 1}`, {
        item: p2.getOriginalItem(e2),
        index: e2._index + 1,
        active: e2._index === p2.activeTab._index
      }, void 0, void 0, 0) : renderSlot(n.$slots, "item-content", {
        item: p2.getOriginalItem(e2),
        index: e2._index + 1,
        active: e2._index === p2.activeTab._index
      }, () => [e2[u.itemContentKey] ? (openBlock(), createElementBlock("div", {
        key: 0,
        innerHTML: e2[u.itemContentKey]
      }, null, 8, Oi)) : createCommentVNode("", true)], void 0, 1)]),
      _: 2
    }, 1032, ["item", "class"])), [[vShow, e2._uid === p2.activeTab._uid]])), 128))]),
    _: 3
  }, 8, ["name"])) : (openBlock(), createBlock(Transition, {
    key: 1,
    name: p2.transitionName,
    mode: p2.transitionMode
  }, {
    default: withCtx(() => [(openBlock(), createBlock(KeepAlive, { exclude: u.keepAlive ? "" : "tab-content" }, [(openBlock(), createBlock(m, {
      key: n.activeTabUid,
      item: p2.activeTab,
      class: normalizeClass(u.contentClass)
    }, {
      default: withCtx(({ item: t }) => [t ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [n.$slots[`item-content.${t._index + 1}`] ? renderSlot(n.$slots, `item-content.${t._index + 1}`, {
        item: p2.getOriginalItem(t),
        index: t._index + 1,
        active: t._uid === n.activeTabUid
      }, void 0, void 0, 0) : renderSlot(n.$slots, "item-content", {
        item: p2.getOriginalItem(t),
        index: t._index + 1,
        active: t._uid === n.activeTabUid
      }, () => [t[u.itemContentKey] ? (openBlock(), createElementBlock("div", {
        key: 0,
        innerHTML: t[u.itemContentKey]
      }, null, 8, ki)) : createCommentVNode("", true)], void 0, 1)], 64)) : createCommentVNode("", true)]),
      _: 3
    }, 8, ["item", "class"]))], 1032, ["exclude"]))]),
    _: 3
  }, 8, ["name", "mode"]))])) : createCommentVNode("", true)], 2);
}
var ji = /* @__PURE__ */ G({
  name: "w-tabs",
  focusable: true,
  expose: ["focus"],
  mixins: [X, J],
  setup() {
    return { tabsStableId: useId() };
  },
  props: {
    modelValue: { type: [Number, String] },
    color: { type: String },
    bgColor: { type: String },
    items: { type: [Array, Number] },
    itemIdKey: {
      type: String,
      default: "id"
    },
    itemTitleKey: {
      type: String,
      default: "title"
    },
    itemContentKey: {
      type: String,
      default: "content"
    },
    titleClass: { type: [
      String,
      Array,
      Object
    ] },
    activeClass: {
      type: [
        String,
        Array,
        Object
      ],
      default: "primary"
    },
    noSlider: { type: Boolean },
    pillSlider: { type: Boolean },
    sliderColor: {
      type: String,
      default: "primary"
    },
    contentClass: { type: [
      String,
      Array,
      Object
    ] },
    transition: {
      type: [String, Boolean],
      default: ""
    },
    fillBar: { type: Boolean },
    center: { type: Boolean },
    right: { type: Boolean },
    card: { type: Boolean },
    dark: { type: Boolean },
    light: { type: Boolean },
    keepAlive: {
      type: Boolean,
      default: true
    },
    keepInDom: {
      type: Boolean,
      default: false
    }
  },
  components: { TabContent: Ci },
  emits: [
    "input",
    "update:modelValue",
    "focus"
  ],
  data: () => ({
    tabs: [],
    activeTabEl: null,
    activeTabUid: null,
    activeTabIndex: 0,
    prevTabIndex: -1,
    slider: {
      left: 0,
      width: 0
    },
    init: true
  }),
  computed: {
    contentClasses() {
      return Y(this.contentClass);
    },
    transitionName() {
      return this.transition === false ? "" : this.transition || `w-tabs-slide-${this.direction}`;
    },
    transitionMode() {
      return ["w-tabs-slide-left", "w-tabs-slide-right"].includes(this.transitionName) ? "" : "out-in";
    },
    direction() {
      return this.activeTab._index < this.prevTabIndex ? "right" : "left";
    },
    activeTab() {
      return this.tabsByUid[this.activeTabUid] || this.tabs[0] || {};
    },
    tabsByUid() {
      return this.tabs.reduce((e2, t) => (e2[t._uid] = t) && e2, {});
    },
    tabsClasses() {
      return {
        "w-tabs--card": this.card,
        "w-tabs--no-slider": this.noSlider,
        "w-tabs--pill-slider": this.pillSlider,
        "w-tabs--fill-bar": this.fillBar,
        "w-tabs--init": this.init,
        "w-tabs--dark": this.dark,
        "w-tabs--light": this.light
      };
    },
    tabsBarClasses() {
      return {
        "w-tabs__bar--right": this.right,
        "w-tabs__bar--center": this.center
      };
    },
    sliderStyles() {
      return {
        left: this.slider.left,
        width: this.slider.width
      };
    }
  },
  methods: {
    focus() {
      let e2 = this.$refs["tabs-bar"];
      e2 && q(e2.querySelector('[role="tab"][aria-selected="true"]:not([tabindex="-1"])') || e2.querySelector('[role="tab"][tabindex="0"]'));
    },
    resolveTabUid(e2) {
      var _a3, _b, _c;
      if (!this.tabs.length) return null;
      if (e2 == null || e2 === "") return this.tabs[0]._uid;
      if (typeof e2 == "string") {
        if ((_a3 = this.tabsByUid[e2]) == null ? void 0 : _a3._uid) return e2;
        let t = Number.parseInt(e2, 10);
        return !Number.isNaN(t) && `${t}` === e2.trim() && ((_b = this.tabs[t]) == null ? void 0 : _b._uid) || null;
      }
      return typeof e2 == "number" && e2 >= 0 && ((_c = this.tabs[e2]) == null ? void 0 : _c._uid) || null;
    },
    syncActiveTabFromModelValue(e2 = this.modelValue) {
      var _a3;
      let t = this.resolveTabUid(e2) || ((_a3 = this.tabs[0]) == null ? void 0 : _a3._uid) || null, n = t ? this.tabsByUid[t] : null;
      this.activeTabUid = (n == null ? void 0 : n._uid) || null, this.activeTabIndex = (n == null ? void 0 : n._index) || 0;
    },
    shouldEmitUidModelValue() {
      return typeof this.modelValue == "string" && !/^\d+$/.test(this.modelValue.trim());
    },
    getModelValueForTab(e2) {
      return this.shouldEmitUidModelValue() ? e2[this.itemIdKey] ?? e2._uid : e2._index;
    },
    addTab(e2) {
      (e2[this.itemIdKey] ?? e2._uid ?? false) || (e2._uid = `${this.tabsStableId}-${this.tabs.length}`), this.tabs.push({
        _uid: e2[this.itemIdKey] ?? e2._uid,
        _index: this.tabs.length,
        ...e2,
        _disabled: !!e2.disabled
      });
    },
    refreshTabs() {
      let e2 = this.items;
      typeof e2 == "number" ? e2 = Array(e2).fill().map((e3, t) => this.tabs[t] || {}) : e2 || (e2 = []), this.tabs = e2.map((e3, t) => ((e3[this.itemIdKey] ?? e3._uid ?? false) || (e3._uid = `${this.tabsStableId}-${t}`), {
        ...e3,
        _uid: e3[this.itemIdKey] ?? e3._uid,
        _index: t,
        _disabled: !!e3.disabled
      }));
    },
    reopenTheActiveTab() {
      var _a3, _b, _c;
      if (this.tabs.length === 1) return this.openTab(this.tabs[0]._uid);
      let e2 = (_a3 = this.tabsByUid[this.activeTabUid]) == null ? void 0 : _a3._uid;
      e2 || (e2 = (_b = this.tabs[this.activeTabIndex]) == null ? void 0 : _b._uid), e2 || (e2 = (_c = this.tabs[Math.max(this.activeTabIndex - 1, this.tabs.length - 1)]) == null ? void 0 : _c._uid), e2 && this.openTab(e2);
    },
    onResize() {
      this.updateSlider(false);
    },
    barItemClasses(e2) {
      let t = e2._index === this.activeTabIndex;
      return {
        "w-ripple": this.rippleActive,
        [`${this.bgColor}--bg`]: this.bgColor,
        [this.color]: this.color && !e2._disabled && !(this.activeClass && t),
        "w-tabs__bar-item--active": t,
        "w-tabs__bar-item--disabled": e2._disabled,
        ...Y(this.titleClass),
        ...t ? Y(this.activeClass) : {}
      };
    },
    onTabsBarPointerDown(e2, t) {
      t._disabled || this.onRipple(e2);
    },
    openTab(e2) {
      this.prevTabIndex = this.activeTabIndex;
      let t = this.tabsByUid[e2];
      if (!t) return;
      this.activeTabIndex = t._index, this.activeTabUid = t._uid;
      let n = this.getModelValueForTab(t);
      this.$emit("update:modelValue", n), this.$emit("input", n), this.noSlider || this.$nextTick(this.updateSlider);
    },
    updateSlider(e2 = true) {
      let t = this.$refs["tabs-bar"];
      if ((e2 || !this.activeTabEl) && (this.activeTabEl = (t == null ? void 0 : t.querySelector(".w-tabs__bar-item--active")) || (t == null ? void 0 : t.querySelector(`.w-tabs__bar-item:nth-child(${this.activeTabIndex + 1})`))), !this.fillBar && this.activeTabEl) {
        let { left: e3, width: t2 } = this.activeTabEl.getBoundingClientRect(), n = this.activeTabEl.parentNode, { left: r } = n.getBoundingClientRect(), { borderLeftWidth: i } = getComputedStyle(n);
        this.slider.left = `${e3 - r - parseInt(i) + n.scrollLeft}px`, this.slider.width = `${t2}px`;
      } else !this.fillBar && e2 && this.tabs.length ? this.$nextTick(() => this.updateSlider(false)) : (this.slider.left = `${this.activeTab._index * 100 / this.tabs.length}%`, this.slider.width = `${100 / this.tabs.length}%`);
    },
    updateActiveTab(e2) {
      let t = this.resolveTabUid(e2), n = t ? this.tabsByUid[t] : null;
      (n == null ? void 0 : n._uid) && (this.openTab(n._uid), this.$nextTick(() => {
        let e3 = this.$refs["tabs-bar"];
        this.activeTabEl = e3 == null ? void 0 : e3.querySelector(`.w-tabs__bar-item:nth-child(${n._index + 1})`), this.activeTabEl && this.activeTabEl.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "nearest"
        });
      }));
    },
    getOriginalItem(e2) {
      return this.items[e2._index] || {};
    }
  },
  created() {
    this.tabs = [], (typeof this.items == "number" ? Array(this.items).fill().map(Object) : this.items || []).forEach(this.addTab), this.syncActiveTabFromModelValue(this.modelValue);
  },
  beforeMount() {
    this.$nextTick(() => {
      this.updateSlider(), setTimeout(() => this.init = false, 0);
    }), this.noSlider || window.addEventListener("resize", this.onResize);
  },
  beforeUnmount() {
    window.removeEventListener("resize", this.onResize);
  },
  watch: {
    modelValue(e2) {
      let t = this.resolveTabUid(e2);
      t && t !== this.activeTabUid && this.updateActiveTab(e2);
    },
    items: {
      handler() {
        this.refreshTabs(), this.syncActiveTabFromModelValue(this.modelValue), !this.activeTabUid && this.tabs.length && this.reopenTheActiveTab(), this.noSlider || this.$nextTick(this.updateSlider);
      },
      deep: true
    },
    fillBar() {
      this.noSlider || this.$nextTick(this.updateSlider);
    },
    noSlider(e2) {
      e2 ? window.removeEventListener("resize", this.onResize) : (this.updateSlider(), window.addEventListener("resize", this.onResize));
    }
  }
}, [["render", Ai]]), Mi = { class: "w-table__scroll-wrap" }, Ni = { ref: "colgroup" }, Pi = ["width"], Fi = { key: 0 }, Ii = ["onClick", "onPointerdown"], Li = ["innerHTML"], Ri = {
  key: 0,
  class: "w-table__progress-bar"
}, zi = ["colspan"], Bi = {
  key: 0,
  class: "w-table__progress-bar"
}, Vi = ["colspan"], Hi = { class: "w-table__loading-text" }, Ui = {
  key: 1,
  class: "no-data"
}, Wi = ["colspan"], Gi = ["onClick"], Ki = ["data-label"], qi = ["data-label"], Ji = ["innerHTML"], Yi = {
  key: 2,
  class: "w-table__row w-table__row--expansion"
}, Xi = ["colspan"], Zi = { key: 0 }, Qi = {
  key: 3,
  class: "w-table__extra-row"
}, $i = {
  key: 1,
  class: "w-table__footer"
}, ea = {
  key: 1,
  class: "w-table__row"
}, ta = ["colspan"], na = {
  key: 0,
  class: "w-table__pagination w-pagination"
}, ra = { class: "pages-wrap" }, ia = { class: "w-pagination__results" };
function aa(t, n, r, i, a, u) {
  let p2 = resolveComponent("w-icon"), m = resolveComponent("w-progress"), h2 = resolveComponent("w-transition-fade"), g = resolveComponent("w-transition-expand"), _ = resolveComponent("w-select"), y = resolveComponent("w-button");
  return openBlock(), createElementBlock("div", { class: normalizeClass(["w-table w-table--wrap", u.classes]) }, [createBaseVNode("div", Mi, [createBaseVNode("table", {
    class: normalizeClass(["w-table__table", r.tableClass]),
    onMousedown: n[2] || (n[2] = (...e2) => u.onMouseDown && u.onMouseDown(...e2)),
    onMouseover: n[3] || (n[3] = (...e2) => u.onMouseOver && u.onMouseOver(...e2)),
    onMouseout: n[4] || (n[4] = (...e2) => u.onMouseOut && u.onMouseOut(...e2))
  }, [
    createBaseVNode("colgroup", Ni, [(openBlock(true), createElementBlock(Fragment, null, renderList(r.headers, (e2, t2) => (openBlock(), createElementBlock("col", {
      class: normalizeClass(["w-table__col", u.colClasses[t2]]),
      key: t2,
      width: e2.width || null
    }, null, 10, Pi))), 128))], 512),
    r.noHeaders ? createCommentVNode("", true) : (openBlock(), createElementBlock("thead", Fi, [createBaseVNode("tr", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(r.headers, (i2, a2) => (openBlock(), createElementBlock("th", {
      class: normalizeClass(["w-table__header", u.headerClasses(i2)]),
      key: a2,
      onClick: (e2) => !t.colResizing.dragging && i2.sortable !== false && u.sortTable(i2),
      onPointerdown: (e2) => u.onHeaderPointerDown(e2, i2)
    }, [
      i2.sortable !== false && i2.align === "right" ? (openBlock(), createBlock(p2, {
        key: 0,
        class: normalizeClass(["w-table__header-sort", u.headerSortClasses(i2)])
      }, {
        default: withCtx(() => [...n[9] || (n[9] = [createTextVNode("wi-arrow-down", -1)])]),
        _: 1
      }, 8, ["class"])) : createCommentVNode("", true),
      i2.label ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [t.$slots["header-label"] ? renderSlot(t.$slots, "header-label", {
        header: i2,
        label: i2.label,
        index: a2 + 1
      }, () => [createTextVNode(toDisplayString(i2.label || ""), 1)], void 0, 0) : (openBlock(), createElementBlock("span", {
        key: 1,
        innerHTML: i2.label || ""
      }, null, 8, Li))], 64)) : createCommentVNode("", true),
      i2.sortable !== false && i2.align !== "right" ? (openBlock(), createBlock(p2, {
        key: 2,
        class: normalizeClass(["w-table__header-sort", u.headerSortClasses(i2)])
      }, {
        default: withCtx(() => [...n[10] || (n[10] = [createTextVNode("wi-arrow-down", -1)])]),
        _: 1
      }, 8, ["class"])) : createCommentVNode("", true),
      a2 < r.headers.length - 1 && r.resizableColumns ? (openBlock(), createElementBlock("span", {
        key: 3,
        class: normalizeClass(["w-table__col-resizer", {
          "w-table__col-resizer--hover": t.colResizing.hover === a2,
          "w-table__col-resizer--active": t.colResizing.columnIndex === a2
        }]),
        onClick: n[0] || (n[0] = withModifiers(() => {
        }, ["stop"]))
      }, null, 2)) : createCommentVNode("", true)
    ], 42, Ii))), 128))]), createVNode(h2, null, {
      default: withCtx(() => [r.loading === "header" ? (openBlock(), createElementBlock("tr", Ri, [createBaseVNode("td", { colspan: r.headers.length }, [createVNode(m, { tile: "" })], 8, zi)])) : createCommentVNode("", true)]),
      _: 1
    })])),
    createBaseVNode("tbody", null, [
      r.loading === true ? (openBlock(), createElementBlock("tr", Bi, [createBaseVNode("td", { colspan: r.headers.length }, [createVNode(m, { tile: "" }), createBaseVNode("div", Hi, [renderSlot(t.$slots, "loading", {}, () => [n[11] || (n[11] = createTextVNode("Loading...", -1))])])], 8, Vi)])) : u.tableItems.length ? createCommentVNode("", true) : (openBlock(), createElementBlock("tr", Ui, [createBaseVNode("td", {
        class: "w-table__cell text-center",
        colspan: r.headers.length
      }, [renderSlot(t.$slots, "no-data", {}, () => [n[12] || (n[12] = createTextVNode("No data to show.", -1))])], 8, Wi)])),
      u.tableItems.length && r.loading !== true ? (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(u.paginatedItems, (i2, a2) => (openBlock(), createElementBlock(Fragment, { key: a2 }, [t.$slots.item ? renderSlot(t.$slots, "item", {
        item: i2,
        index: a2 + 1,
        select: () => u.doSelectRow(i2, a2),
        classes: {
          "w-table__row": true,
          "w-table__row--selected": u.selectedRowsByUid[i2._uid] !== void 0,
          "w-table__row--expanded": u.expandedRowsByUid[i2._uid] !== void 0
        }
      }, void 0, void 0, 0) : (openBlock(), createElementBlock("tr", {
        key: 1,
        class: normalizeClass(["w-table__row", [{
          "w-table__row--selected": u.selectedRowsByUid[i2._uid] !== void 0,
          "w-table__row--expanded": u.expandedRowsByUid[i2._uid] !== void 0,
          [i2.class]: i2.class
        }, r.itemClass]]),
        onClick: (e2) => u.doSelectRow(i2, a2),
        onPointerdown: n[1] || (n[1] = (...e2) => u.onRowPointerDown && u.onRowPointerDown(...e2))
      }, [(openBlock(true), createElementBlock(Fragment, null, renderList(r.headers, (n2, o) => (openBlock(), createElementBlock(Fragment, null, [t.$slots[`item-cell.${n2.key}`] || t.$slots[`item-cell.${o + 1}`] || t.$slots["item-cell"] ? (openBlock(), createElementBlock("td", {
        class: normalizeClass(["w-table__cell", u.cellClasses(n2)]),
        key: `${o}-a`,
        "data-label": n2.label
      }, [t.$slots[`item-cell.${n2.key}`] ? renderSlot(t.$slots, `item-cell.${n2.key}`, {
        header: n2,
        item: i2,
        label: i2[n2.key] || "",
        index: a2 + 1
      }, void 0, void 0, 0) : t.$slots[`item-cell.${o + 1}`] ? renderSlot(t.$slots, `item-cell.${o + 1}`, {
        header: n2,
        item: i2,
        label: i2[n2.key] || "",
        index: a2 + 1
      }, void 0, void 0, 1) : t.$slots["item-cell"] ? renderSlot(t.$slots, "item-cell", {
        header: n2,
        item: i2,
        label: i2[n2.key] || "",
        index: a2 + 1
      }, void 0, void 0, 2) : createCommentVNode("", true), o < r.headers.length - 1 && r.resizableColumns ? (openBlock(), createElementBlock("span", {
        key: 3,
        class: normalizeClass(["w-table__col-resizer", {
          "w-table__col-resizer--hover": t.colResizing.hover === o,
          "w-table__col-resizer--active": t.colResizing.columnIndex === o
        }])
      }, null, 2)) : createCommentVNode("", true)], 10, Ki)) : (openBlock(), createElementBlock("td", {
        class: normalizeClass(["w-table__cell", u.cellClasses(n2)]),
        key: `${o}-b`,
        "data-label": n2.label
      }, [createBaseVNode("div", { innerHTML: i2[n2.key] || "" }, null, 8, Ji), o < r.headers.length - 1 && r.resizableColumns ? (openBlock(), createElementBlock("span", {
        key: 0,
        class: normalizeClass(["w-table__col-resizer", {
          "w-table__col-resizer--hover": t.colResizing.hover === o,
          "w-table__col-resizer--active": t.colResizing.columnIndex === o
        }])
      }, null, 2)) : createCommentVNode("", true)], 10, qi))], 64))), 256))], 42, Gi)), u.expandedRowsByUid[i2._uid] ? (openBlock(), createElementBlock("tr", Yi, [createBaseVNode("td", {
        class: "w-table__cell",
        colspan: r.headers.length
      }, [createVNode(g, { y: "" }, {
        default: withCtx(() => [u.expandedRowsByUid[i2._uid] ? (openBlock(), createElementBlock("div", Zi, [renderSlot(t.$slots, "row-expansion", {
          item: i2,
          index: a2 + 1
        })])) : createCommentVNode("", true), a2 < r.headers.length - 1 && r.resizableColumns ? (openBlock(), createElementBlock("span", {
          key: 1,
          class: normalizeClass(["w-table__col-resizer", {
            "w-table__col-resizer--hover": t.colResizing.hover === a2,
            "w-table__col-resizer--active": t.colResizing.columnIndex === t.j
          }])
        }, null, 2)) : createCommentVNode("", true)]),
        _: 2
      }, 1024)], 8, Xi)])) : createCommentVNode("", true)], 64))), 128)) : createCommentVNode("", true),
      t.$slots["extra-row"] ? (openBlock(), createElementBlock("div", Qi, [renderSlot(t.$slots, "extra-row")])) : createCommentVNode("", true)
    ]),
    t.$slots.footer || t.$slots["footer-row"] ? (openBlock(), createElementBlock("tfoot", $i, [t.$slots["footer-row"] ? renderSlot(t.$slots, "footer-row", {}, void 0, void 0, 0) : t.$slots.footer ? (openBlock(), createElementBlock("tr", ea, [createBaseVNode("td", {
      class: "w-table__cell",
      colspan: r.headers.length
    }, [renderSlot(t.$slots, "footer")], 8, ta)])) : createCommentVNode("", true)])) : createCommentVNode("", true)
  ], 34)]), r.pagination && t.paginationConfig ? (openBlock(), createElementBlock("div", na, [renderSlot(t.$slots, "pagination", {
    range: `${t.paginationConfig.start}-${t.paginationConfig.end}`,
    total: t.paginationConfig.total,
    pagesCount: t.paginationConfig.pagesCount,
    page: t.paginationConfig.page,
    goToPage: u.goToPage
  }, () => [
    t.paginationConfig.itemsPerPageOptions ? (openBlock(), createBlock(_, {
      key: 0,
      class: "w-pagination__items-per-page",
      modelValue: t.paginationConfig.itemsPerPage,
      "onUpdate:modelValue": n[5] || (n[5] = (e2) => t.paginationConfig.itemsPerPage = e2),
      onInput: n[6] || (n[6] = (e2) => u.updatePaginationConfig({ itemsPerPage: t.paginationConfig.itemsPerPage })),
      items: t.paginationConfig.itemsPerPageOptions,
      "label-position": "left",
      label: "Items per page",
      "label-color": "inherit"
    }, null, 8, ["modelValue", "items"])) : createCommentVNode("", true),
    createBaseVNode("div", ra, [
      createVNode(y, {
        class: "w-pagination__arrow w-pagination__arrow--prev",
        onClick: n[7] || (n[7] = (e2) => u.goToPage("-1")),
        disabled: t.paginationConfig.page <= 1,
        icon: "wi-chevron-left",
        text: "",
        lg: ""
      }, null, 8, ["disabled"]),
      t.paginationConfig.pagesCount > 7 ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(t.paginationConfig.pagesCount, (r2) => (openBlock(), createElementBlock(Fragment, { key: r2 }, [[
        1,
        t.paginationConfig.pagesCount,
        t.paginationConfig.page - 1,
        t.paginationConfig.page,
        t.paginationConfig.page + 1
      ].includes(r2) ? (openBlock(), createBlock(y, {
        key: 0,
        class: normalizeClass(["w-pagination__page", { "w-pagination__page--active": r2 === t.paginationConfig.page }]),
        onClick: (e2) => r2 !== t.paginationConfig.page && u.goToPage(r2),
        round: "",
        lg: ""
      }, {
        default: withCtx(() => [createTextVNode(toDisplayString(r2), 1)]),
        _: 2
      }, 1032, ["onClick", "class"])) : [
        1,
        t.paginationConfig.pagesCount,
        t.paginationConfig.page - 1,
        t.paginationConfig.page,
        t.paginationConfig.page + 1
      ].includes(r2 - 1) ? (openBlock(), createBlock(y, {
        key: 1,
        class: normalizeClass(["w-pagination__page", { "w-pagination__page--active": r2 === t.paginationConfig.page }]),
        onClick: (e2) => r2 !== t.paginationConfig.page && u.goToPage(r2),
        round: "",
        lg: ""
      }, {
        default: withCtx(() => [...n[13] || (n[13] = [createTextVNode("...", -1)])]),
        _: 1
      }, 8, ["onClick", "class"])) : createCommentVNode("", true)], 64))), 128)) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(t.paginationConfig.pagesCount, (e2) => (openBlock(), createBlock(y, {
        class: normalizeClass(["w-pagination__page", { "w-pagination__page--active": e2 === t.paginationConfig.page }]),
        key: e2,
        onClick: (n2) => e2 !== t.paginationConfig.page && u.goToPage(e2),
        round: "",
        lg: ""
      }, {
        default: withCtx(() => [createTextVNode(toDisplayString(e2), 1)]),
        _: 2
      }, 1032, ["onClick", "class"]))), 128)),
      createVNode(y, {
        class: "w-pagination__arrow w-pagination__arrow--next",
        onClick: n[8] || (n[8] = (e2) => u.goToPage("+1")),
        disabled: t.paginationConfig.page >= t.paginationConfig.pagesCount,
        icon: "wi-chevron-right",
        text: "",
        lg: ""
      }, null, 8, ["disabled"])
    ]),
    createBaseVNode("span", ia, toDisplayString(t.paginationConfig.start) + "-" + toDisplayString(t.paginationConfig.end || t.paginationConfig.total) + " of " + toDisplayString(t.paginationConfig.total), 1)
  ])])) : createCommentVNode("", true)], 2);
}
var oa = 15, sa = /* @__PURE__ */ G({
  name: "w-table",
  mixins: [X],
  props: {
    items: {
      type: Array,
      required: true
    },
    headers: {
      type: Array,
      required: true
    },
    noHeaders: { type: Boolean },
    fixedLayout: { type: Boolean },
    fixedHeaders: { type: Boolean },
    fixedFooter: { type: Boolean },
    loading: { type: [Boolean, String] },
    sort: { type: [String, Array] },
    sortFunction: { type: Function },
    filter: { type: Function },
    fetch: { type: Function },
    expandableRows: { validator: (e2) => ([
      void 0,
      true,
      false,
      1,
      "1",
      ""
    ].includes(e2) || R(`Wrong value for the w-table's \`expandableRows\` prop. Given: "${e2}", expected one of: [undefined, true, false, 1, '1', ''].`), true) },
    expandedRows: { type: Array },
    selectableRows: { validator: (e2) => ([
      void 0,
      true,
      false,
      1,
      "1",
      ""
    ].includes(e2) || R(`Wrong value for the w-table's \`selectableRows\` prop. Given: "${e2}", expected one of: [undefined, true, false, 1, '1', ''].`), true) },
    selectedRows: { type: Array },
    forceSelection: { type: Boolean },
    uidKey: {
      type: String,
      default: "id"
    },
    mobileBreakpoint: {
      type: Number,
      default: 0
    },
    resizableColumns: { type: Boolean },
    pagination: {
      type: [
        Boolean,
        Object,
        String
      ],
      validator: (e2) => e2 && typeof e2 == "object" && (!e2.itemsPerPage || e2.page && isNaN(e2.page)) ? (R("Wrong pagination config received in the w-table's `pagination` prop (received: `" + JSON.stringify(e2) + "`). \nExpected object: { itemsPerPage: Integer, page: Integer } or { itemsPerPage: Integer, start: Integer }."), false) : true
    },
    tableClass: { type: [
      String,
      Array,
      Object
    ] },
    headerClass: { type: [
      String,
      Array,
      Object
    ] },
    itemClass: { type: [
      String,
      Array,
      Object
    ] }
  },
  emits: [
    "row-select",
    "row-expand",
    "row-click",
    "update:sort",
    "update:selected-rows",
    "update:expanded-rows",
    "column-resize"
  ],
  data: () => ({
    activeSorting: [],
    selectedRowsInternal: [],
    expandedRowsInternal: [],
    colResizing: {
      dragging: false,
      hover: false,
      columnIndex: null,
      startCursorX: null,
      colWidth: null,
      nextColWidth: null,
      columnEl: null,
      nextColumnEl: null
    },
    paginationConfig: {
      itemsPerPage: 0,
      itemsPerPageOptions: {},
      start: void 0,
      end: void 0,
      page: 1,
      total: 0
    }
  }),
  computed: {
    tableItems() {
      return this.items.map((e2, t) => (e2._uid = e2[this.uidKey] ?? t, e2));
    },
    filteredItems() {
      return typeof this.filter == "function" ? this.tableItems.filter(this.filter) : this.tableItems;
    },
    sortedItems() {
      if (!this.activeSorting.length || this.sortFunction || this.fetch) return this.filteredItems;
      let e2 = this.activeSorting[0].replace(/^[+-]/, ""), t = this.activeSorting[0][0] === "-";
      return [...this.filteredItems].sort((n, r) => (n = n[e2], r = r[e2], !isNaN(n) && !isNaN(r) && (n = parseFloat(n), r = parseFloat(r)), (n > r ? 1 : -1) * (t ? -1 : 1)));
    },
    paginatedItems() {
      return typeof this.fetch == "function" ? this.sortedItems : this.sortedItems.slice(this.paginationConfig.start - 1, this.paginationConfig.end);
    },
    activeSortingKeys() {
      return this.activeSorting.reduce((e2, t) => (e2[t.replace(/^[+-]/, "")] = t[0], e2), {});
    },
    classes() {
      return {
        "w-table--loading": this.loading,
        "w-table--loading-in-header": this.loading === "header",
        "w-table--fixed-layout": this.fixedLayout || this.resizableColumns || this.hasStickyColumn,
        "w-table--mobile": this.isMobile || null,
        "w-table--resizable-cols": this.resizableColumns || null,
        "w-table--resizing": this.colResizing.dragging,
        "w-table--fixed-header": this.fixedHeaders,
        "w-table--fixed-footer": this.fixedFooter,
        "w-table--sticky-column": this.hasStickyColumn
      };
    },
    colClasses() {
      return this.headers.map((e2) => ({ "w-table__col--highlighted": this.activeSortingKeys[e2.key] })) || [];
    },
    isMobile() {
      return ~~this.mobileBreakpoint && this.$waveui.breakpoint.width <= ~~this.mobileBreakpoint;
    },
    hasStickyColumn() {
      return this.headers.find((e2) => e2.sticky);
    },
    hasClickableRows() {
      return this.expandableRows === "" || !!this.expandableRows || this.selectableRows === "" || !!this.selectableRows;
    },
    selectedRowsByUid() {
      return this.selectedRowsInternal.reduce((e2, t) => (e2[t] = true) && e2, {});
    },
    expandedRowsByUid() {
      return this.expandedRowsInternal.reduce((e2, t) => (e2[t] = true) && e2, {});
    }
  },
  methods: {
    headerClasses(e2) {
      return [{
        "w-ripple": this.rippleActive && e2.sortable !== false,
        "w-table__header--sortable": e2.sortable !== false,
        "w-table__header--sticky": e2.sticky,
        "w-table__header--resizable": !!this.resizableColumns,
        [`text-${e2.align || "left"}`]: true
      }, this.headerClass];
    },
    cellClasses(e2) {
      return {
        "w-ripple": this.rippleActive && this.hasClickableRows,
        [`text-${e2.align || "left"}`]: true,
        "w-table__cell--sticky": e2.sticky
      };
    },
    headerSortClasses(e2) {
      let t = this.activeSortingKeys[e2.key];
      return [
        `w-table__header-sort--${t ? "active" : "inactive"}`,
        `w-table__header-sort--${t === "-" ? "desc" : "asc"}`,
        `m${e2.align === "right" ? "r" : "l"}1`
      ];
    },
    async sortTable(e2) {
      let t = this.activeSortingKeys[e2.key];
      t && this.activeSortingKeys[e2.key] === "-" ? this.activeSorting = [] : this.activeSorting[0] = (t ? "-" : "+") + e2.key, this.$emit("update:sort", this.activeSorting), typeof this.sortFunction == "function" ? await this.sortFunction(this.activeSorting) : typeof this.fetch == "function" && await this.callApiFetch();
    },
    onHeaderPointerDown(e2, t) {
      var _a3, _b;
      t.sortable === false || ((_b = (_a3 = e2.target).closest) == null ? void 0 : _b.call(_a3, ".w-table__col-resizer")) || this.onRipple(e2);
    },
    onRowPointerDown(e2) {
      var _a3, _b;
      if (!this.hasClickableRows || ((_b = (_a3 = e2.target).closest) == null ? void 0 : _b.call(_a3, ".w-table__col-resizer"))) return;
      let t = e2.currentTarget, n = t.getBoundingClientRect();
      t.querySelectorAll(":scope > .w-table__cell").forEach((t2) => {
        this.onRipple(e2, t2, { sizeRect: n });
      });
    },
    doSelectRow(e2, t) {
      let n = this.expandableRows === "" || this.expandableRows, r = this.selectableRows === "" || this.selectableRows;
      if (n) {
        let n2 = this.expandedRowsByUid[e2._uid] === void 0;
        n2 ? this.expandableRows.toString() === "1" ? this.expandedRowsInternal = [e2._uid] : this.expandedRowsInternal.push(e2._uid) : this.expandedRowsInternal = this.expandedRowsInternal.filter((t2) => t2 !== e2._uid), this.$emit("row-expand", {
          item: e2,
          index: t,
          expanded: n2,
          expandedRows: this.expandedRowsInternal.map((e3) => this.filteredItems[e3])
        }), this.$emit("update:expanded-rows", this.expandedRowsInternal);
      } else if (r) {
        let n2 = false, r2 = this.selectedRowsByUid[e2._uid] === void 0;
        r2 ? (this.selectableRows.toString() === "1" ? this.selectedRowsInternal = [e2._uid] : this.selectedRowsInternal.push(e2._uid), n2 = true) : (!this.forceSelection || this.selectedRowsInternal.length > 1) && (this.selectedRowsInternal = this.selectedRowsInternal.filter((t2) => t2 !== e2._uid), n2 = true), n2 && (this.$emit("row-select", {
          item: e2,
          index: t,
          selected: r2,
          selectedRows: this.selectedRowsInternal.map((e3) => this.filteredItems[e3])
        }), this.$emit("update:selected-rows", this.selectedRowsInternal));
      }
      this.$emit("row-click", {
        item: e2,
        index: t
      });
    },
    onMouseDown(e2) {
      e2.target.classList.contains("w-table__col-resizer") && (this.colResizing.columnIndex = +e2.target.parentNode.cellIndex, this.colResizing.startCursorX = e2.pageX, this.colResizing.columnEl = this.$el.querySelector(`col:nth-child(${this.colResizing.columnIndex + 1})`), this.colResizing.nextColumnEl = this.colResizing.columnEl.nextSibling, this.colResizing.colWidth = this.colResizing.columnEl.offsetWidth, this.colResizing.nextColWidth = this.colResizing.nextColumnEl.offsetWidth, document.addEventListener("mousemove", this.onResizerMouseMove), document.addEventListener("mouseup", this.onResizerMouseUp));
    },
    onMouseOver({ target: e2 }) {
      e2.classList.contains("w-table__col-resizer") && (this.colResizing.hover = +e2.parentNode.cellIndex);
    },
    onMouseOut({ target: e2 }) {
      e2.classList.contains("w-table__col-resizer") && (this.colResizing.hover = false);
    },
    onResizerMouseMove(e2) {
      let { startCursorX: t, columnEl: n, nextColumnEl: r, colWidth: i, nextColWidth: a } = this.colResizing;
      this.colResizing.dragging = true;
      let o = e2.pageX - t, s = i + a, c = i + o, l = a - o;
      n.style.width = `${i + o}px`, r.style.width = `${a - o}px`;
      let u = o < 0 && n.offsetWidth > c || n.offsetWidth <= oa, d = o > 0 && r.offsetWidth > l;
      if (u) {
        let e3 = Math.max(n.offsetWidth, oa);
        n.style.width = `${e3}px`, r.style.width = `${s - e3}px`;
      } else d && (n.style.width = `${s - r.offsetWidth}px`, r.style.width = `${r.offsetWidth}px`);
    },
    onResizerMouseUp() {
      document.removeEventListener("mousemove", this.onResizerMouseMove), document.removeEventListener("mouseup", this.onResizerMouseUp), setTimeout(() => {
        let e2 = [...this.$refs.colgroup.children].map((e3) => {
          var _a3;
          return ((_a3 = e3.style) == null ? void 0 : _a3.width) || e3.offsetWidth;
        });
        this.$emit("column-resize", {
          index: this.colResizing.columnIndex,
          widths: e2
        }), this.colResizing.dragging = false, this.colResizing.columnIndex = null, this.colResizing.startCursorX = null, this.colResizing.columnEl = null, this.colResizing.nextColumnEl = null, this.colResizing.colWidth = null, this.colResizing.nextColWidth = null;
      }, 0);
    },
    initPagination() {
      var _a3, _b;
      let e2 = ((_a3 = this.pagination) == null ? void 0 : _a3.itemsPerPage) ?? 20, t = ((_b = this.pagination) == null ? void 0 : _b.itemsPerPageOptions) || [
        20,
        100,
        {
          label: "All",
          value: 0
        }
      ];
      t.find((t2) => ((t2 == null ? void 0 : t2.value) ?? t2) === +e2) || t.push(e2), this.paginationConfig.itemsPerPageOptions = t.map((e3) => ({
        label: ["string", "number"].includes(typeof e3) ? e3.toString() : e3.label || e3.value,
        value: ["string", "number"].includes(typeof e3) ? ~~e3 : e3.value ?? e3.label
      })), this.paginationConfig.itemsPerPageOptions.sort((e3, t2) => e3.value < t2.value ? -1 : 1);
      let n = this.paginationConfig.itemsPerPageOptions.shift();
      this.paginationConfig.itemsPerPageOptions.push(n), this.updatePaginationConfig({
        itemsPerPage: e2,
        page: this.pagination.page || 1,
        total: this.pagination.total || this.items.length
      });
    },
    updatePaginationConfig({ itemsPerPage: e2, page: t, total: n }) {
      if (n && (this.paginationConfig.total = n), e2 !== void 0) {
        this.paginationConfig.itemsPerPage = e2, e2 || (e2 = this.paginationConfig.total), this.paginationConfig.page = t || this.paginationConfig.page || 1, t = this.paginationConfig.page, n = this.paginationConfig.total;
        let r = e2 * t;
        this.paginationConfig.start = 1, this.paginationConfig.end = n >= r ? r : n % r, this.paginationConfig.pagesCount = Math.ceil(n / e2);
      }
      t && this.goToPage(t);
    },
    async goToPage(e2) {
      ["-1", "+1"].includes(e2) ? this.paginationConfig.page += +e2 : this.paginationConfig.page = e2;
      let { itemsPerPage: t, total: n } = this.paginationConfig;
      this.paginationConfig.page = Math.max(1, this.paginationConfig.page), this.paginationConfig.start = t * (this.paginationConfig.page - 1) + 1, this.paginationConfig.end = this.paginationConfig.start - 1 + (t || n), typeof this.fetch == "function" && await this.callApiFetch();
    },
    async callApiFetch() {
      let { page: e2, start: t, end: n, total: r, itemsPerPage: i } = this.paginationConfig;
      return await this.fetch({
        page: e2,
        start: t,
        end: n || r,
        total: r,
        itemsPerPage: i || r,
        sorting: this.activeSorting
      });
    }
  },
  created() {
    this.activeSorting = this.sort ? Array.isArray(this.sort) ? this.sort : [this.sort] : [], (this.expandedRows || []).length && (this.expandedRowsInternal = this.expandedRows), (this.selectedRows || []).length && (this.selectedRowsInternal = this.selectedRows), this.pagination && this.initPagination();
  },
  watch: {
    sort(e2) {
      this.activeSorting = e2 ? Array.isArray(e2) ? e2 : [e2] : [];
    },
    expandableRows(e2) {
      e2 ? e2.toString() === "1" && (this.expandedRowsInternal = this.expandedRowsInternal.slice(0, 1)) : this.expandedRowsInternal = [];
    },
    expandedRows(e2) {
      this.expandedRowsInternal = Array.isArray(e2) && e2.length ? this.expandedRows : [];
    },
    selectableRows(e2) {
      e2 ? e2.toString() === "1" && (this.selectedRowsInternal = this.selectedRowsInternal.slice(0, 1)) : this.selectedRowsInternal = [];
    },
    selectedRows(e2) {
      this.selectedRowsInternal = Array.isArray(e2) && e2.length ? this.selectedRows : [];
    },
    "pagination.page"(e2) {
      this.updatePaginationConfig({ page: e2 });
    },
    "pagination.itemsPerPage"(e2) {
      this.updatePaginationConfig({ itemsPerPage: e2 });
    },
    "pagination.total"(e2) {
      this.updatePaginationConfig({ total: e2 });
    }
  }
}, [["render", aa]]), ca = [
  "role",
  "aria-pressed",
  "tabindex"
];
function la(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("span", {
    class: normalizeClass(["w-tag", a.classes]),
    onClick: t[1] || (t[1] = (t2) => {
      e2.$emit("update:modelValue", !n.modelValue), e2.$emit("input", !n.modelValue);
    }),
    onPointerdown: t[2] || (t[2] = (...e3) => a.onTagPointerDown && a.onTagPointerDown(...e3)),
    onKeypress: t[3] || (t[3] = withKeys((t2) => {
      e2.$emit("update:modelValue", !n.modelValue), e2.$emit("input", !n.modelValue);
    }, ["enter"])),
    role: n.modelValue !== -1 && "button",
    "aria-pressed": n.modelValue !== -1 && (n.modelValue ? "true" : "false"),
    tabindex: n.modelValue !== -1 && 0,
    style: normalizeStyle(a.styles)
  }, [renderSlot(e2.$slots, "default"), n.closable && n.modelValue ? (openBlock(), createElementBlock("button", {
    key: 0,
    class: "w-icon w-tag__closable wi-cross",
    onClick: t[0] || (t[0] = withModifiers((t2) => {
      e2.$emit("update:modelValue", false), e2.$emit("input", false);
    }, ["stop"])),
    type: "button",
    "aria-label": "Remove"
  })) : createCommentVNode("", true)], 46, ca);
}
var ua = /* @__PURE__ */ G({
  name: "w-tag",
  focusable: true,
  expose: ["focus"],
  mixins: [X, J],
  props: {
    modelValue: {
      type: [Boolean, Number],
      default: -1
    },
    color: { type: String },
    bgColor: { type: String },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    round: { type: Boolean },
    closable: { type: Boolean },
    outline: { type: Boolean },
    noBorder: { type: Boolean },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    width: { type: [Number, String] },
    height: { type: [Number, String] },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: ["input", "update:modelValue"],
  methods: { focus() {
    this.modelValue !== -1 && q(this.$el);
  } },
  computed: {
    presetSize() {
      return this.xs && "xs" || this.sm && "sm" || this.lg && "lg" || this.xl && "xl" || "md";
    },
    classes() {
      return {
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor,
        [`size--${this.presetSize}`]: true,
        "w-ripple": this.rippleActive && this.modelValue !== -1,
        "w-tag--dark": this.dark,
        "w-tag--light": this.light,
        "w-tag--clickable": this.modelValue !== -1,
        "w-tag--outline": this.outline,
        "w-tag--no-border": this.noBorder || this.shadow,
        "w-tag--tile": this.tile,
        "w-tag--round": this.round,
        "w-tag--shadow": this.shadow
      };
    },
    styles() {
      return {
        width: (isNaN(this.width) ? this.width : `${this.width}px`) || null,
        height: (isNaN(this.height) ? this.height : `${this.height}px`) || null
      };
    }
  },
  methods: { onTagPointerDown(e2) {
    var _a3, _b;
    this.modelValue !== -1 && (((_b = (_a3 = e2.target).closest) == null ? void 0 : _b.call(_a3, ".w-tag__closable")) || this.onRipple(e2));
  } }
}, [["render", la]]), da = ["for"], fa = [
  "id",
  "name",
  "placeholder",
  "rows",
  "cols",
  "readonly",
  "aria-readonly",
  "aria-invalid",
  "disabled",
  "required",
  "tabindex"
], pa = ["for"];
function ma(t, n, r, i, a, u) {
  let f = resolveComponent("w-icon");
  return openBlock(), createBlock(resolveDynamicComponent(t.formRegister ? "w-form-element" : "div"), mergeProps({ ref: "formEl" }, t.formRegister && {
    validators: t.validators,
    inputValue: a.inputValue,
    disabled: t.isDisabled,
    readonly: t.isReadonly,
    isFocused: a.isFocused,
    noBlurValidation: t.noBlurValidation
  }, {
    valid: t.valid,
    "onUpdate:valid": n[6] || (n[6] = (e2) => t.valid = e2),
    wrap: u.hasLabel && r.labelPosition !== "inside",
    onReset: n[7] || (n[7] = (e2) => {
      t.$emit("update:modelValue", a.inputValue = ""), t.$emit("input", "");
    }),
    class: u.classes,
    style: t.$attrs.style
  }), {
    default: withCtx(() => [
      r.labelPosition === "left" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-textarea__label w-textarea__label--left w-form-el-shakable", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, da)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
      createBaseVNode("div", { class: normalizeClass(["w-textarea__textarea-wrap", u.inputWrapClasses]) }, [
        renderSlot(t.$slots, "icon-left", { inputId: t.inputId }, () => [r.innerIconLeft ? (openBlock(), createBlock(f, {
          key: 0,
          class: "w-textarea__icon w-textarea__icon--inner-left",
          tag: "label",
          for: t.inputId,
          onClick: n[0] || (n[0] = (e2) => t.$emit("click:inner-icon-left", e2))
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(r.innerIconLeft), 1)]),
          _: 1
        }, 8, ["for"])) : createCommentVNode("", true)]),
        withDirectives(createBaseVNode("textarea", mergeProps({
          class: "w-textarea__textarea",
          ref: "textarea",
          "onUpdate:modelValue": n[1] || (n[1] = (e2) => a.inputValue = e2)
        }, u.attrs, {
          onInput: n[2] || (n[2] = (...e2) => u.onInput && u.onInput(...e2)),
          onFocus: n[3] || (n[3] = (...e2) => u.onFocus && u.onFocus(...e2)),
          onBlur: n[4] || (n[4] = (...e2) => u.onBlur && u.onBlur(...e2)),
          id: t.inputId,
          name: t.inputName,
          placeholder: r.placeholder || null,
          rows: r.rows || null,
          cols: r.cols || null,
          readonly: t.isReadonly || null,
          "aria-readonly": t.isReadonly ? "true" : "false",
          "aria-invalid": t.valid === false ? "true" : void 0,
          disabled: t.isDisabled || null,
          required: t.required || null,
          tabindex: t.tabindex || null
        }), null, 16, fa), [[vModelText, a.inputValue]]),
        r.labelPosition === "inside" && u.showLabelInside ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
          key: 0,
          class: normalizeClass(["w-textarea__label w-textarea__label--inside w-form-el-shakable", t.labelClasses])
        }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 2)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true),
        renderSlot(t.$slots, "icon-right", { inputId: t.inputId }, () => [r.innerIconRight ? (openBlock(), createBlock(f, {
          key: 0,
          class: "w-textarea__icon w-textarea__icon--inner-right",
          tag: "label",
          for: t.inputId,
          onClick: n[5] || (n[5] = (e2) => t.$emit("click:inner-icon-right", e2))
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(r.innerIconRight), 1)]),
          _: 1
        }, 8, ["for"])) : createCommentVNode("", true)])
      ], 2),
      r.labelPosition === "right" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [t.$slots.default || r.label ? (openBlock(), createElementBlock("label", {
        key: 0,
        class: normalizeClass(["w-textarea__label w-textarea__label--right w-form-el-shakable", t.labelClasses]),
        for: t.inputId
      }, [renderSlot(t.$slots, "default", {}, () => [createTextVNode(toDisplayString(r.label), 1)])], 10, pa)) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)
    ]),
    _: 3
  }, 16, [
    "valid",
    "wrap",
    "class",
    "style"
  ]);
}
var ha = /* @__PURE__ */ G({
  name: "w-textarea",
  expose: ["focus"],
  focusTargetRef: "textarea",
  mixins: [Q, $],
  inheritAttrs: false,
  setup() {
    return Z();
  },
  props: {
    modelValue: { default: "" },
    label: { type: String },
    labelPosition: {
      type: String,
      default: "inside"
    },
    innerIconLeft: { type: String },
    innerIconRight: { type: String },
    staticLabel: { type: Boolean },
    placeholder: { type: String },
    color: {
      type: String,
      default: "primary"
    },
    bgColor: { type: String },
    labelColor: {
      type: String,
      default: "primary"
    },
    outline: { type: Boolean },
    shadow: { type: Boolean },
    noAutogrow: { type: Boolean },
    resizable: { type: Boolean },
    tile: { type: Boolean },
    rows: {
      type: [Number, String],
      default: 3
    },
    cols: { type: [Number, String] },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "focus",
    "blur",
    "click:inner-icon-left",
    "click:inner-icon-right"
  ],
  data() {
    return {
      inputValue: this.modelValue,
      isFocused: false,
      height: null,
      lineHeight: null,
      paddingY: null
    };
  },
  computed: {
    attrs() {
      let { class: e2, style: t, ...n } = this.$attrs;
      return n;
    },
    hasValue() {
      return this.inputValue || this.inputValue === 0;
    },
    hasLabel() {
      return this.label || this.$slots.default;
    },
    showLabelInside() {
      return !this.staticLabel || !this.hasValue && !this.placeholder;
    },
    classes() {
      return {
        "w-textarea": true,
        "w-textarea--disabled": this.isDisabled,
        "w-textarea--readonly": this.isReadonly,
        [`w-textarea--${this.hasValue ? "filled" : "empty"}`]: true,
        "w-textarea--focused": this.isFocused && !this.isReadonly,
        "w-textarea--dark": this.dark,
        "w-textarea--light": this.light,
        "w-textarea--resizable": this.resizable,
        "w-textarea--floating-label": this.hasLabel && this.labelPosition === "inside" && !this.staticLabel,
        "w-textarea--no-padding": !this.outline && !this.bgColor && !this.shadow,
        "w-textarea--has-placeholder": this.placeholder,
        "w-textarea--inner-icon-left": this.innerIconLeft,
        "w-textarea--inner-icon-right": this.innerIconRight,
        [this.$attrs.class]: !!this.$attrs.class
      };
    },
    inputWrapClasses() {
      return {
        [this.valid === false ? this.validationColor : this.color]: this.color || this.valid === false,
        [`${this.bgColor}--bg`]: this.bgColor,
        "w-textarea__textarea-wrap--tile": this.tile,
        "w-textarea__textarea-wrap--box": this.outline || this.bgColor || this.shadow,
        "w-textarea__textarea-wrap--underline": !this.outline,
        "w-textarea__textarea-wrap--shadow": this.shadow,
        "w-textarea__textarea-wrap--no-padding": !this.outline && !this.bgColor && !this.shadow
      };
    },
    textareaStyles() {
      return this.noAutogrow || this.resizable ? {} : { height: this.height ? `${this.height}px` : null };
    }
  },
  methods: {
    onInput() {
      !this.noAutogrow && !this.resizable && this.computeHeight(), this.$emit("update:modelValue", this.inputValue), this.$emit("input", this.inputValue);
    },
    onFocus(e2) {
      this.isFocused = true, this.$emit("focus", e2);
    },
    onBlur(e2) {
      this.isFocused = false, this.$emit("blur", e2);
    },
    computeHeight() {
      this.$refs.textarea.style.height = "";
      let e2 = (this.$refs.textarea.scrollHeight - this.paddingY) / this.lineHeight, t = Math.max(e2, this.rows) * this.lineHeight + this.paddingY;
      this.$refs.textarea.style.height = `${t}px`;
    },
    getLineHeight() {
      let e2 = window.getComputedStyle(this.$refs.textarea, null);
      this.lineHeight = parseFloat(e2.getPropertyValue("line-height")), this.paddingY = parseFloat(e2.getPropertyValue("padding-top")), this.paddingY += parseFloat(e2.getPropertyValue("padding-bottom"));
    }
  },
  mounted() {
    !this.noAutogrow && !this.resizable && (this.getLineHeight(), this.computeHeight());
  },
  watch: {
    modelValue(e2) {
      this.inputValue = e2, this.$nextTick(this.computeHeight);
    },
    resizable(e2) {
      e2 ? this.height = null : this.noAutogrow || this.getLineHeight();
    },
    noAutogrow(e2) {
      e2 ? this.getLineHeight() : this.height = null;
    }
  }
}, [["render", ma]]), ga = ["innerHTML"], _a2 = ["innerHTML"];
function va(t, n, r, i, a, s) {
  return openBlock(), createElementBlock("ul", { class: normalizeClass(["w-timeline", s.classes]) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(r.items, (e2, n2) => (openBlock(), createElementBlock("li", {
    class: "w-timeline-item",
    key: n2
  }, [(openBlock(), createBlock(resolveDynamicComponent(e2[r.itemIconKey] || r.icon ? "w-icon" : "div"), { class: normalizeClass(["w-timeline-item__bullet", { [e2[r.itemColorKey] || r.color]: e2[r.itemColorKey] || r.color }]) }, {
    default: withCtx(() => [createTextVNode(toDisplayString(e2[r.itemIconKey] || r.icon), 1)]),
    _: 2
  }, 1032, ["class"])), t.$slots[`item.${n2 + 1}`] ? renderSlot(t.$slots, `item.${n2 + 1}`, {
    item: e2,
    index: n2 + 1
  }, void 0, void 0, 1) : renderSlot(t.$slots, "item", {
    item: e2,
    index: n2 + 1
  }, () => [createBaseVNode("div", {
    class: normalizeClass(["w-timeline-item__title", { [e2[r.itemColorKey] || r.color]: e2[r.itemColorKey] || r.color }]),
    innerHTML: e2[r.itemTitleKey]
  }, null, 10, ga), createBaseVNode("div", {
    class: "w-timeline-item__content",
    innerHTML: e2[r.itemContentKey]
  }, null, 8, _a2)], void 0, 0)]))), 128))], 2);
}
var ya = /* @__PURE__ */ G({
  name: "w-timeline",
  props: {
    items: {
      type: [Array, Number],
      required: true
    },
    color: { type: String },
    icon: { type: String },
    itemTitleKey: {
      type: String,
      default: "title"
    },
    itemContentKey: {
      type: String,
      default: "content"
    },
    itemIconKey: {
      type: String,
      default: "icon"
    },
    itemColorKey: {
      type: String,
      default: "color"
    },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [],
  computed: { classes() {
    return {
      "w-timeline--dark": this.dark,
      "w-timeline--light": this.light
    };
  } }
}, [["render", va]]), ba = ["aria-label"];
function xa(e2, t, n, r, i, a) {
  return openBlock(), createElementBlock("div", {
    class: normalizeClass(["w-toolbar", a.classes]),
    role: "toolbar",
    "aria-label": n.ariaLabel || void 0,
    style: normalizeStyle(a.styles)
  }, [renderSlot(e2.$slots, "default")], 14, ba);
}
var Sa = /* @__PURE__ */ G({
  name: "w-toolbar",
  props: {
    ariaLabel: { type: String },
    color: { type: String },
    bgColor: { type: String },
    absolute: { type: Boolean },
    fixed: { type: Boolean },
    bottom: { type: Boolean },
    vertical: { type: Boolean },
    left: { type: Boolean },
    right: { type: Boolean },
    width: {
      type: [Number, String],
      default: null
    },
    height: {
      type: [Number, String],
      default: null
    },
    noBorder: { type: Boolean },
    shadow: { type: Boolean },
    dark: { type: Boolean },
    light: { type: Boolean }
  },
  emits: [],
  computed: {
    toolbarHeight() {
      let e2 = this.height;
      return e2 && parseInt(e2) === e2 ? `${e2}px` : e2;
    },
    toolbarWidth() {
      let e2 = this.width;
      return e2 && parseInt(e2) === e2 ? `${e2}px` : e2;
    },
    classes() {
      return {
        [this.color]: !!this.color,
        [`${this.bgColor}--bg`]: !!this.bgColor,
        "w-toolbar--dark": this.dark,
        "w-toolbar--light": this.light,
        "w-toolbar--absolute": !!this.absolute,
        "w-toolbar--fixed": !!this.fixed,
        [`w-toolbar--${this.bottom ? "bottom" : "top"}`]: !this.vertical,
        [`w-toolbar--vertical w-toolbar--${this.right ? "right" : "left"}`]: this.vertical,
        "w-toolbar--no-border": this.noBorder,
        "w-toolbar--shadow": !!this.shadow
      };
    },
    styles() {
      return {
        height: this.height && !this.vertical ? this.toolbarHeight : null,
        width: this.width && this.vertical ? this.toolbarWidth : null
      };
    }
  }
}, [["render", xa]]), Ca = ["id"];
function wa(t, i, a, l, u, p2) {
  return openBlock(), createElementBlock(Fragment, null, [
    renderSlot(t.$slots, "activator", { tooltipId: l.tooltipInstanceId }),
    t.$slots.activator ? createCommentVNode("", true) : renderSlot(t.$slots, "default", {}, void 0, void 0, 0),
    t.detachableDomReady ? (openBlock(), createBlock(Teleport, {
      key: 1,
      to: t.teleportTarget,
      disabled: !t.teleportTarget
    }, [createVNode(Transition, {
      name: p2.transitionName,
      appear: "",
      onAfterEnter: t.onDetachableAfterEnter,
      onAfterLeave: t.onAfterLeave
    }, {
      default: withCtx(() => [t.detachableVisible ? (openBlock(), createElementBlock("div", {
        class: normalizeClass(["w-tooltip", p2.classes]),
        ref: "detachable",
        id: l.tooltipInstanceId,
        role: "tooltip",
        key: l.tooltipInstanceId,
        style: normalizeStyle(p2.styles)
      }, [a.tooltip ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(a.tooltip), 1)], 64)) : t.$slots.tooltip ? renderSlot(t.$slots, "tooltip", {}, void 0, void 0, 1) : t.$slots.activator ? renderSlot(t.$slots, "default", {}, void 0, void 0, 2) : createCommentVNode("", true)], 14, Ca)) : createCommentVNode("", true)]),
      _: 3
    }, 8, [
      "name",
      "onAfterEnter",
      "onAfterLeave"
    ])], 8, ["to", "disabled"])) : createCommentVNode("", true)
  ], 64);
}
var Ta = /* @__PURE__ */ G({
  name: "w-tooltip",
  mixins: [nr],
  setup() {
    return { tooltipInstanceId: useId() };
  },
  props: {
    modelValue: {},
    tooltip: { type: String },
    showOnClick: { type: Boolean },
    color: { type: String },
    bgColor: { type: String },
    noBorder: { type: Boolean },
    shadow: { type: Boolean },
    tile: { type: Boolean },
    round: { type: Boolean },
    transition: { type: String },
    tooltipClass: { type: [
      String,
      Object,
      Array
    ] },
    persistent: { type: Boolean },
    delay: { type: Number },
    dark: { type: Boolean },
    light: { type: Boolean },
    caption: { type: Boolean },
    xs: { type: Boolean },
    sm: { type: Boolean },
    md: { type: Boolean },
    lg: { type: Boolean },
    xl: { type: Boolean },
    enableTouch: { type: Boolean }
  },
  emits: [
    "input",
    "update:modelValue",
    "open",
    "close"
  ],
  data: () => ({
    detachableVisible: false,
    hoveringActivator: false,
    detachableCoords: {
      top: null,
      left: null
    },
    detachableEl: null,
    timeoutId: null
  }),
  computed: {
    tooltipClasses() {
      return Y(this.tooltipClass);
    },
    transitionName() {
      let e2 = this.effectiveDetachablePosition.replace(/top|bottom/, (e3) => ({
        top: "up",
        bottom: "down"
      })[e3]);
      return this.transition || `w-tooltip-slide-fade-${e2}`;
    },
    size() {
      return this.xs && "xs" || this.sm && "sm" || this.sm && "md" || this.lg && "lg" || this.xl && "xl" || (this.caption ? "sm" : "md");
    },
    classes() {
      return {
        [this.color]: this.color,
        [`${this.bgColor}--bg`]: this.bgColor,
        ...this.tooltipClasses,
        [`w-tooltip--${this.effectiveDetachablePosition}`]: !this.noPosition,
        [`w-tooltip--align-${this.alignment}`]: !this.noPosition && this.alignment,
        "w-tooltip--dark": this.dark,
        "w-tooltip--light": this.light,
        "w-tooltip--tile": this.tile,
        "w-tooltip--round": this.round,
        caption: this.caption,
        [`size--${this.size}`]: true,
        "w-tooltip--shadow": this.shadow,
        "w-tooltip--fixed": this.fixed,
        "w-tooltip--no-border": this.noBorder || this.bgColor,
        "w-tooltip--custom-transition": this.transition
      };
    },
    styles() {
      return {
        zIndex: this.zIndex || this.zIndex === 0 || null,
        top: Number.isFinite(this.detachableCoords.top) ? `${~~this.detachableCoords.top}px` : null,
        left: Number.isFinite(this.detachableCoords.left) ? `${~~this.detachableCoords.left}px` : null,
        visibility: this.detachableReady ? null : "hidden",
        "--w-tooltip-bg-color": this.$waveui.colors[this.bgColor] || "var(--w-base-bg-color)"
      };
    },
    activatorEventHandlers() {
      if (this.disable) return {};
      let e2 = {}, t = typeof window < "u" && "ontouchstart" in window;
      return !this.showOnClick && !t ? e2 = {
        focus: this.open,
        blur: this.close,
        mouseenter: (e3) => {
          this.hoveringActivator = true, this.open(e3);
        },
        mouseleave: () => {
          this.hoveringActivator = false, this.close();
        }
      } : (this.enableTouch || this.showOnClick) && (e2 = { click: this.toggle }), e2;
    }
  },
  methods: {
    toggle(e2) {
      if (this.disable) return;
      let t = this.detachableVisible;
      typeof window < "u" && "ontouchstart" in window ? t = !this.enableTouch && !this.showOnClick ? false : !t : e2.type === "click" && this.showOnClick ? t = !t : ["mouseenter", "focus"].includes(e2.type) && !this.showOnClick ? t = true : ["mouseleave", "blur"].includes(e2.type) && !this.showOnClick && (t = false), this.timeoutId = clearTimeout(this.timeoutId), t ? this.open(e2) : this.close();
    },
    async close(e2 = false) {
      this.detachableVisible && (this.showOnHover && !e2 && (await new Promise((e3) => setTimeout(e3, 10)), this.showOnHover && this.hoveringActivator) || (this.$emit("update:modelValue", this.detachableVisible = false), this.$emit("input", false), this.$emit("close"), this.viewportPlacementOverride = null, typeof document < "u" && document.removeEventListener("mousedown", this.onOutsideMousedown), typeof window < "u" && window.removeEventListener("resize", this.onResize)));
    }
  }
}, [["render", wa]]);
function Ea(e2, t, n, i, a, s) {
  return openBlock(), createBlock(Transition, mergeProps({ name: "bounce" }, e2.$props), {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 16);
}
var Da = /* @__PURE__ */ G({
  name: "w-transition-bounce",
  props: {
    appear: { type: Boolean },
    duration: { type: [Number, String] },
    mode: { type: String }
  }
}, [["render", Ea]]);
function Oa(e2, t, n, i, a, s) {
  return openBlock(), createBlock(Transition, {
    name: "expand",
    mode: n.mode,
    css: false,
    onBeforeAppear: s.beforeAppear,
    onAppear: s.appear,
    onAfterAppear: s.afterAppear,
    onBeforeEnter: s.beforeEnter,
    onEnter: s.enter,
    onAfterEnter: s.afterEnter,
    onBeforeLeave: s.beforeLeave,
    onLeave: s.leave,
    onAfterLeave: s.afterLeave
  }, {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 8, [
    "mode",
    "onBeforeAppear",
    "onAppear",
    "onAfterAppear",
    "onBeforeEnter",
    "onEnter",
    "onAfterEnter",
    "onBeforeLeave",
    "onLeave",
    "onAfterLeave"
  ]);
}
var ka = /* @__PURE__ */ G({
  name: "w-transition-expand",
  props: {
    x: { type: Boolean },
    y: { type: Boolean },
    duration: {
      type: Number,
      default: 250
    },
    mode: {
      type: String,
      default: "out-in"
    }
  },
  data: () => ({
    el: {
      savedState: false,
      originalStyles: "",
      width: 0,
      height: 0,
      marginLeft: 0,
      marginRight: 0,
      marginTop: 0,
      marginBottom: 0,
      paddingLeft: 0,
      paddingRight: 0,
      paddingTop: 0,
      paddingBottom: 0,
      borderLeftWidth: 0,
      borderRightWidth: 0,
      borderTopWidth: 0,
      borderBottomWidth: 0
    },
    cleanTransitionCycle: true
  }),
  computed: {
    animX() {
      return this.x || !this.y;
    },
    animY() {
      return this.y || !this.x;
    }
  },
  methods: {
    beforeAppear(e2) {
      this.cleanTransitionCycle && this.saveOriginalInlineStyles(e2), this.cleanTransitionCycle = false;
    },
    appear(e2, t) {
      this.show(e2), setTimeout(t, this.duration), this.cleanTransitionCycle = false;
    },
    afterAppear(e2) {
      this.applyOriginalStyles(e2), e2.style.cssText = e2.style.cssText.replace("display: none;", ""), this.cleanTransitionCycle = false;
    },
    beforeEnter(e2) {
      this.cleanTransitionCycle && this.saveOriginalInlineStyles(e2), this.cleanTransitionCycle = false;
    },
    enter(e2, t) {
      this.show(e2), setTimeout(t, this.duration), this.cleanTransitionCycle = false;
    },
    afterEnter(e2) {
      this.applyOriginalStyles(e2), e2.style.cssText = e2.style.cssText.replace("display: none;", ""), this.cleanTransitionCycle = false;
    },
    beforeLeave(e2) {
      this.el.savedState || this.saveComputedStyles(e2), this.beforeHide(e2), this.cleanTransitionCycle = false;
    },
    leave(e2, t) {
      this.hide(e2), setTimeout(t, this.duration), this.cleanTransitionCycle = false;
    },
    afterLeave(e2) {
      this.applyOriginalStyles(e2), this.cleanTransitionCycle = true, this.el.savedState = false;
    },
    applyHideStyles(e2) {
      this.animX && (e2.style.width = 0, e2.style.marginLeft = 0, e2.style.marginRight = 0, e2.style.paddingLeft = 0, e2.style.paddingRight = 0, e2.style.borderLeftWidth = 0, e2.style.borderRightWidth = 0), this.animY && (e2.style.height = 0, e2.style.marginTop = 0, e2.style.marginBottom = 0, e2.style.paddingTop = 0, e2.style.paddingBottom = 0, e2.style.borderTopWidth = 0, e2.style.borderBottomWidth = 0), e2.style.overflow = "hidden";
    },
    applyShowStyles(e2) {
      this.animX && (e2.style.width = `${this.el.width}px`, e2.style.marginLeft = this.el.marginLeft, e2.style.marginRight = this.el.marginRight, e2.style.paddingLeft = this.el.paddingLeft, e2.style.paddingRight = this.el.paddingRight, e2.style.borderLeftWidth = this.el.borderLeftWidth, e2.style.borderRightWidth = this.el.borderRightWidth), this.animY && (e2.style.height = `${this.el.height}px`, e2.style.marginTop = this.el.marginTop, e2.style.marginBottom = this.el.marginBottom, e2.style.paddingTop = this.el.paddingTop, e2.style.paddingBottom = this.el.paddingBottom, e2.style.borderTopWidth = this.el.borderTopWidth, e2.style.borderBottomWidth = this.el.borderBottomWidth), e2.style.transition = `${this.duration}ms ease-in-out`;
    },
    applyOriginalStyles(e2) {
      e2.style.cssText = this.el.originalStyles;
    },
    saveOriginalInlineStyles(e2) {
      this.el.originalStyles = e2.style.cssText;
    },
    show(e2) {
      this.saveComputedStyles(e2), this.applyHideStyles(e2), setTimeout(() => this.applyShowStyles(e2), 20);
    },
    beforeHide(e2) {
      this.applyShowStyles(e2);
    },
    hide(e2) {
      setTimeout(() => this.applyHideStyles(e2), 20);
    },
    saveComputedStyles(e2) {
      let t = window.getComputedStyle(e2, null);
      this.animX && (this.el.width = e2.offsetWidth, this.el.marginLeft = t.getPropertyValue("marginLeft"), this.el.marginRight = t.getPropertyValue("marginRight"), this.el.paddingLeft = t.getPropertyValue("paddingLeft"), this.el.paddingRight = t.getPropertyValue("paddingRight"), this.el.borderLeftWidth = t.getPropertyValue("borderLeftWidth"), this.el.borderRightWidth = t.getPropertyValue("borderRightWidth")), this.animY && (this.el.height = e2.offsetHeight, this.el.marginTop = t.getPropertyValue("marginTop"), this.el.marginBottom = t.getPropertyValue("marginBottom"), this.el.paddingTop = t.getPropertyValue("paddingTop"), this.el.paddingBottom = t.getPropertyValue("paddingBottom"), this.el.borderTopWidth = t.getPropertyValue("borderTopWidth"), this.el.borderBottomWidth = t.getPropertyValue("borderBottomWidth")), this.el.savedState = true;
    }
  }
}, [["render", Oa]]);
function Aa(e2, t, n, i, a, s) {
  return openBlock(), createBlock(Transition, mergeProps({ name: "fade" }, e2.$props), {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 16);
}
var ja = /* @__PURE__ */ G({
  name: "w-transition-fade",
  props: {
    appear: { type: Boolean },
    duration: { type: [Number, String] },
    mode: { type: String }
  }
}, [["render", Aa]]);
function Ma(e2, t, n, i, a, s) {
  return openBlock(), createBlock(Transition, mergeProps({ name: "scale" }, e2.$props), {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 16);
}
var Na = /* @__PURE__ */ G({
  name: "w-transition-scale",
  props: {
    appear: { type: Boolean },
    duration: { type: [Number, String] },
    mode: { type: String }
  }
}, [["render", Ma]]);
function Pa(e2, t, n, i, a, s) {
  return openBlock(), createBlock(Transition, mergeProps({ name: "scale-fade" }, e2.$props), {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 16);
}
var Fa = /* @__PURE__ */ G({
  name: "w-transition-scale-fade",
  props: {
    appear: { type: Boolean },
    duration: { type: [Number, String] },
    mode: { type: String }
  }
}, [["render", Pa]]);
function Ia(e2, t, n, i, a, s) {
  return openBlock(), createBlock(Transition, mergeProps({ name: s.transitionName }, e2.$props), {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 16, ["name"]);
}
var La = /* @__PURE__ */ G({
  name: "w-transition-slide",
  props: {
    appear: { type: Boolean },
    left: { type: Boolean },
    right: { type: Boolean },
    up: { type: Boolean },
    down: { type: Boolean },
    duration: { type: [Number, String] },
    mode: { type: String }
  },
  computed: {
    direction() {
      return this.up && "up" || this.down && "down" || this.left && "left" || this.right && "right" || "down";
    },
    transitionName() {
      return `slide-${this.direction}`;
    }
  }
}, [["render", Ia]]);
function Ra(e2, t, n, i, a, s) {
  return openBlock(), createBlock(Transition, mergeProps({ name: s.transitionName }, e2.$props), {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 16, ["name"]);
}
var za = /* @__PURE__ */ G({
  name: "w-transition-slide-fade",
  props: {
    appear: { type: Boolean },
    left: { type: Boolean },
    right: { type: Boolean },
    up: { type: Boolean },
    down: { type: Boolean },
    duration: { type: [Number, String] },
    mode: { type: String }
  },
  computed: {
    direction() {
      return this.up && "up" || this.down && "down" || this.left && "left" || this.right && "right" || "down";
    },
    transitionName() {
      return `slide-fade-${this.direction}`;
    }
  }
}, [["render", Ra]]);
function Ba(e2, t, n, i, a, s) {
  return openBlock(), createBlock(Transition, mergeProps({ name: "twist" }, e2.$props), {
    default: withCtx(() => [renderSlot(e2.$slots, "default")]),
    _: 3
  }, 16);
}
var Va = /* @__PURE__ */ G({
  name: "w-transition-twist",
  props: {
    appear: { type: Boolean },
    duration: { type: [Number, String] },
    mode: { type: String }
  }
}, [["render", Ba]]), Ha = ["innerHTML"], Ua = {
  key: 1,
  class: "ml1"
};
function Wa(t, n, r, i, a, u) {
  let f = resolveComponent("w-button"), p2 = resolveComponent("w-icon"), m = resolveComponent("w-tree", true);
  return openBlock(), createElementBlock("ul", { class: normalizeClass(["w-tree", u.classes]) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(t.currentDepthItems, (e2, i2) => (openBlock(), createElementBlock("li", {
    class: normalizeClass(["w-tree__item", u.itemClasses(e2)]),
    key: i2
  }, [(openBlock(), createBlock(resolveDynamicComponent(u.getTreeItemComponent(e2)), mergeProps({ class: "w-tree__item-label" }, { ref_for: true }, e2.route && { [!t.$router || u.hasExternalLink(e2) ? "href" : "to"]: e2.route }, {
    onClick: (t2) => !r.disabled && !e2.disabled && u.onLabelClick(e2, t2),
    onPointerdown: (t2) => u.onLabelPointerDown(e2, t2),
    onKeydown: (t2) => !r.disabled && !e2.disabled && u.onLabelKeydown(e2, t2),
    class: u.itemLabelClasses(e2),
    tabindex: u.getTreeItemTabindex(e2)
  }), {
    default: withCtx(() => [(e2.children || e2.branch) && (r.expandOpenIcon && e2.open || r.expandIcon) && (!r.unexpandableEmpty || e2.children) ? (openBlock(), createBlock(f, {
      key: 0,
      class: "w-tree__item-expand",
      onClick: withModifiers((t2) => !r.disabled && !e2.disabled && u.onLabelClick(e2, t2), ["stop"]),
      color: "inherit",
      icon: e2.open && r.expandOpenIcon || r.expandIcon,
      "icon-props": { rotate90a: !e2.open },
      tabindex: -1,
      disabled: r.disabled || e2.disabled,
      text: "",
      sm: ""
    }, null, 8, [
      "onClick",
      "icon",
      "icon-props",
      "disabled"
    ])) : createCommentVNode("", true), renderSlot(t.$slots, "item", {
      item: e2.originalItem,
      depth: r.depth,
      path: e2.path,
      open: e2.open
    }, () => {
      var _a3;
      return [
        u.itemIcon(e2) ? (openBlock(), createBlock(p2, {
          key: 0,
          class: "w-tree__item-icon",
          color: e2.originalItem[r.itemIconColorKey] || r.iconColor
        }, {
          default: withCtx(() => [createTextVNode(toDisplayString(u.itemIcon(e2)), 1)]),
          _: 2
        }, 1032, ["color"])) : createCommentVNode("", true),
        createBaseVNode("span", { innerHTML: e2.label }, null, 8, Ha),
        r.counts && (e2.children || e2.branch) ? (openBlock(), createElementBlock("span", Ua, "(" + toDisplayString(((_a3 = e2.originalItem.children) == null ? void 0 : _a3.length) || 0) + ")", 1)) : createCommentVNode("", true)
      ];
    })]),
    _: 2
  }, 1040, [
    "onClick",
    "onPointerdown",
    "onKeydown",
    "class",
    "tabindex"
  ])), (openBlock(), createBlock(resolveDynamicComponent(r.noTransition ? "div" : "w-transition-expand"), {
    y: !r.noTransition || null,
    onAfterEnter: (n2) => t.$emit("open", u.emitPayload(e2)),
    onAfterLeave: (n2) => t.$emit("close", u.emitPayload(e2))
  }, {
    default: withCtx(() => [e2.children && e2.open ? (openBlock(), createBlock(m, mergeProps({
      key: 0,
      ref_for: true
    }, t.$props, {
      depth: r.depth + 1,
      data: e2.originalItem.children,
      parent: e2,
      onBeforeOpen: n[0] || (n[0] = (e3) => t.$emit("before-open", e3)),
      onOpen: n[1] || (n[1] = (e3) => t.$emit("open", e3)),
      onBeforeClose: n[2] || (n[2] = (e3) => t.$emit("before-close", e3)),
      onClose: n[3] || (n[3] = (e3) => t.$emit("close", e3)),
      onClick: n[4] || (n[4] = (e3) => t.$emit("click", e3)),
      onSelect: n[5] || (n[5] = (e3) => t.$emit("select", e3)),
      "onUpdate:modelValue": n[6] || (n[6] = (e3) => t.$emit("update:model-value", e3))
    }), {
      item: withCtx(({ item: e3, depth: n2, path: r2, open: i3 }) => [renderSlot(t.$slots, "item", {
        item: e3,
        depth: n2,
        path: r2,
        open: i3
      })]),
      _: 2
    }, 1040, [
      "depth",
      "data",
      "parent"
    ])) : createCommentVNode("", true)]),
    _: 2
  }, 1064, [
    "y",
    "onAfterEnter",
    "onAfterLeave"
  ]))], 2))), 128))], 2);
}
var Ga = /* @__PURE__ */ G({
  name: "w-tree",
  focusable: true,
  expose: ["focus"],
  mixins: [X, J],
  props: {
    modelValue: { type: [Object, Array] },
    data: {
      type: [Object, Array],
      required: true
    },
    depth: {
      type: Number,
      default: 0
    },
    parent: {
      type: Object,
      default: null
    },
    branchClass: { type: String },
    leafClass: { type: String },
    branchIcon: { type: String },
    branchOpenIcon: { type: String },
    leafIcon: { type: String },
    expandIcon: {
      type: [Boolean, String],
      default: "wi-triangle-down"
    },
    expandOpenIcon: { type: [Boolean, String] },
    expandAll: { type: Boolean },
    unexpandableEmpty: { type: Boolean },
    disabled: { type: Boolean },
    noTransition: { type: Boolean },
    selectable: { type: Boolean },
    deepReactivity: { type: Boolean },
    counts: { type: Boolean },
    itemIconKey: {
      type: String,
      default: "icon"
    },
    iconColor: { type: String },
    itemLabelKey: {
      type: String,
      default: "label"
    },
    itemIconColorKey: {
      type: String,
      default: "iconColor"
    },
    itemRouteKey: {
      type: String,
      default: "route"
    },
    itemDisabledKey: {
      type: String,
      default: "disabled"
    },
    itemOpenKey: {
      type: String,
      default: "open"
    }
  },
  emits: [
    "update:model-value",
    "before-open",
    "open",
    "before-close",
    "close",
    "click",
    "select"
  ],
  data: () => ({
    currentDepthItems: [],
    dataPropUnwatch: null
  }),
  computed: { classes() {
    return {
      [`w-tree--depth${this.depth}`]: true,
      "w-tree--expand-icon": this.expandIcon && !this.depth,
      "w-tree--selectable": this.selectable,
      "w-tree--disabled": this.disabled && !this.depth,
      "w-tree--no-expand-button": !this.expandIcon
    };
  } },
  methods: {
    focus() {
      this.disabled || q(this.$el.querySelector('.w-tree__item-label[tabindex="0"]'));
    },
    updateCurrentDepthTree(e2, t = []) {
      if (this.currentDepthItems = [], !Array.isArray(e2) && typeof e2 != "object") return fe(`[w-tree] the tree items must be of type array or object, ${typeof e2} received.`);
      Array.isArray(e2) || (e2 = [e2]), e2.forEach((e3, n) => {
        var _a3, _b;
        let r = {
          originalItem: e3,
          _uid: this.depth.toString() + (n + 1),
          label: e3[this.itemLabelKey],
          children: !!e3.children,
          branch: e3.branch,
          route: e3[this.itemRouteKey],
          disabled: e3[this.itemDisabledKey],
          selected: ((_a3 = t[n]) == null ? void 0 : _a3.selected) || false,
          depth: this.depth,
          open: !!(((_b = t[n]) == null ? void 0 : _b.open) || this.expandAll || e3[this.itemOpenKey]),
          parent: this.parent || null,
          path: []
        };
        r.path = this.getTreeItemPath(r), this.currentDepthItems.push(r);
      });
    },
    getTreeItemComponent(e2) {
      return !this.disabled && !e2.disabled && e2.route ? !this.$router || this.hasExternalLink(e2) ? "a" : "router-link" : "div";
    },
    getTreeItemTabindex(e2) {
      return !this.disabled && !e2.disabled && (e2.children || e2.branch || this.selectable) && (!this.unexpandableEmpty || e2.children) ? 0 : null;
    },
    getTreeItemPath(e2) {
      let t = [e2], n = e2.parent;
      for (; n; ) t.push(n), n = n.parent;
      return t.reverse(), t;
    },
    getTreeItemPathForOutput(e2) {
      return e2.path.map((e3) => e3.originalItem);
    },
    expandDepth(e2, t) {
      e2.open = typeof t == "boolean" ? t : !e2.open;
      let n = this.emitPayload(e2);
      return this.$emit(e2.open ? "before-open" : "before-close", n), !this.unexpandableEmpty && !e2.children && this.$emit(e2.open ? "open" : "close", n), true;
    },
    isItemRippleActive(e2) {
      return this.rippleActive && this.selectable && !this.disabled && !e2.disabled;
    },
    itemLabelClasses(e2) {
      return { "w-ripple": this.isItemRippleActive(e2) };
    },
    onLabelClick(e2, t) {
      e2[this.itemRouteKey] && this.$router && !this.hasExternalLink(e2) && t.preventDefault(), (e2.children || e2.branch && !this.unexpandableEmpty) && this.expandDepth(e2), this.selectable && (e2.selected = !e2.selected);
      let n = this.emitPayload(e2, t);
      this.$emit("click", n), this.emitItemSelection(e2, t);
    },
    onLabelPointerDown(e2, t) {
      var _a3, _b;
      this.isItemRippleActive(e2) && !((_b = (_a3 = t.target).closest) == null ? void 0 : _b.call(_a3, ".w-tree__item-expand")) && this.onRipple(t);
    },
    onLabelKeydown(e2, t) {
      if (!(t.metaKey || t.ctrlKey || t.altKey || t.shiftKey) && [
        13,
        32,
        37,
        38,
        39,
        40
      ].includes(t.keyCode) && ((e2.children || e2.branch) && ([13, 32].includes(t.keyCode) ? this.expandDepth(e2) && t.preventDefault() : t.keyCode === 37 ? this.expandDepth(e2, false) && t.preventDefault() : t.keyCode === 39 && this.expandDepth(e2, true) && t.preventDefault()), [38, 40].includes(t.keyCode))) {
        let e3 = this.$el.closest(".w-tree--depth0").querySelectorAll('.w-tree__item-label[tabindex="0"]'), n = t.target.closest(".w-tree__item-label"), r = t.keyCode === 38 ? -1 : 1;
        [...e3].some((t2, i) => t2.isSameNode(n) ? (e3[i + r] && e3[i + r].focus(), true) : false);
      }
      t.keyCode === 13 && (this.selectable && (e2.selected = !e2.selected), this.emitItemSelection(e2, t));
    },
    emitItemSelection(e2, t) {
      let n = this.emitPayload(e2, t);
      this.$emit("update:model-value", n), this.selectable && this.$emit("select", n);
    },
    emitPayload(e2, t) {
      let n = {
        item: e2.originalItem,
        depth: this.depth,
        path: this.getTreeItemPathForOutput(e2)
      };
      return t && (n.e = t), (e2.children || e2.branch && !this.unexpandableEmpty) && (n.open = e2.open), this.selectable && (n.selected = e2.selected), n;
    },
    getPreviousSibling(e2, t) {
      for (; t && (e2 = e2.previousElementSibling); ) if (e2.matches(t)) return e2;
      return false;
    },
    getNextSibling(e2, t) {
      for (; t && (e2 = e2.nextElementSibling); ) if (e2.matches(t)) return e2;
      return false;
    },
    focusTreeItem(e2) {
      e2 == null ? void 0 : e2.querySelector(".w-tree__item-label").focus();
    },
    itemIcon(e2) {
      return e2.originalItem[this.itemIconKey] || !e2.children && !e2.branch && this.leafIcon || (e2.children || e2.branch) && (e2.open && this.branchOpenIcon || this.branchIcon);
    },
    hasExternalLink(e2) {
      return /^(https?:)?\/\/|mailto:|tel:/.test(e2[this.itemRouteKey]);
    },
    itemClasses(e2) {
      return {
        [e2.children || e2.branch ? "w-tree__item--branch" : "w-tree__item--leaf"]: true,
        "w-tree__item--disabled": e2[this.itemDisabledKey],
        "w-tree__item--selected": e2.selected,
        "w-tree__item--empty": e2.branch && !e2.children,
        "w-tree__item--unexpandable": e2.branch && !e2.children && this.unexpandableEmpty
      };
    }
  },
  created() {
    this.updateCurrentDepthTree(this.data), this.dataPropUnwatch = this.$watch("data", (e2) => this.updateCurrentDepthTree(e2, this.currentDepthItems), { deep: !!this.deepReactivity });
  },
  unmounted() {
    this.dataPropUnwatch();
  }
}, [["render", Wa]]), Ka = /* @__PURE__ */ le({
  WAccordion: () => Ct,
  WAccordionItem: () => xt,
  WAlert: () => Dt,
  WAutocomplete: () => Lt,
  WBadge: () => Vt,
  WBreadcrumbs: () => Wt,
  WButton: () => Xt,
  WButtons: () => Qt,
  WCard: () => nn,
  WCheckbox: () => un,
  WCheckboxes: () => pn,
  WConfirm: () => hn,
  WDatePicker: () => _n,
  WDialog: () => yn,
  WDivider: () => Sn,
  WDrawer: () => En,
  WFlex: () => On,
  WForm: () => jn,
  WFormElement: () => Nn,
  WGrid: () => Fn,
  WIcon: () => Ln,
  WImage: () => Vn,
  WInput: () => Zn,
  WList: () => $n,
  WMenu: () => ir,
  WNotification: () => or,
  WOverlay: () => cr,
  WParallax: () => dr,
  WProgress: () => br,
  WRadio: () => Dr,
  WRadios: () => Ar,
  WRating: () => Fr,
  WScrollable: () => Vr,
  WSelect: () => qr,
  WSlider: () => oi,
  WSpinner: () => ui,
  WSteps: () => fi,
  WSwitch: () => bi,
  WTable: () => sa,
  WTabs: () => ji,
  WTag: () => ua,
  WTextarea: () => ha,
  WTimeline: () => ya,
  WToolbar: () => Sa,
  WTooltip: () => Ta,
  WTransitionBounce: () => Da,
  WTransitionExpand: () => ka,
  WTransitionFade: () => ja,
  WTransitionScale: () => Na,
  WTransitionScaleFade: () => Fa,
  WTransitionSlide: () => La,
  WTransitionSlideFade: () => za,
  WTransitionTwist: () => Va,
  WTree: () => Ga
}), qa = lt.install;
lt.install = (e2, t = {}) => qa.call(lt, e2, {
  components: Ka,
  ...t
});
var Ja = lt;
/*!
 * pinia v3.0.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
let activePinia;
const setActivePinia = (pinia) => activePinia = pinia;
const piniaSymbol = (
  /* istanbul ignore next */
  Symbol()
);
function isPlainObject(o) {
  return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
}
var MutationType;
(function(MutationType2) {
  MutationType2["direct"] = "direct";
  MutationType2["patchObject"] = "patch object";
  MutationType2["patchFunction"] = "patch function";
})(MutationType || (MutationType = {}));
function createPinia() {
  const scope = effectScope(true);
  const state = scope.run(() => /* @__PURE__ */ ref({}));
  let _p = [];
  let toBeInstalled = [];
  const pinia = markRaw({
    install(app2) {
      setActivePinia(pinia);
      pinia._a = app2;
      app2.provide(piniaSymbol, pinia);
      app2.config.globalProperties.$pinia = pinia;
      toBeInstalled.forEach((plugin) => _p.push(plugin));
      toBeInstalled = [];
    },
    use(plugin) {
      if (!this._a) {
        toBeInstalled.push(plugin);
      } else {
        _p.push(plugin);
      }
      return this;
    },
    _p,
    // it's actually undefined here
    // @ts-expect-error
    _a: null,
    _e: scope,
    _s: /* @__PURE__ */ new Map(),
    state
  });
  return pinia;
}
const noop = () => {
};
function addSubscription(subscriptions, callback, detached, onCleanup = noop) {
  subscriptions.add(callback);
  const removeSubscription = () => {
    const isDel = subscriptions.delete(callback);
    isDel && onCleanup();
  };
  if (!detached && getCurrentScope()) {
    onScopeDispose(removeSubscription);
  }
  return removeSubscription;
}
function triggerSubscriptions(subscriptions, ...args) {
  subscriptions.forEach((callback) => {
    callback(...args);
  });
}
const fallbackRunWithContext = (fn2) => fn2();
const ACTION_MARKER = Symbol();
const ACTION_NAME = Symbol();
function mergeReactiveObjects(target, patchToApply) {
  if (target instanceof Map && patchToApply instanceof Map) {
    patchToApply.forEach((value, key) => target.set(key, value));
  } else if (target instanceof Set && patchToApply instanceof Set) {
    patchToApply.forEach(target.add, target);
  }
  for (const key in patchToApply) {
    if (!patchToApply.hasOwnProperty(key))
      continue;
    const subPatch = patchToApply[key];
    const targetValue = target[key];
    if (isPlainObject(targetValue) && isPlainObject(subPatch) && target.hasOwnProperty(key) && !/* @__PURE__ */ isRef(subPatch) && !/* @__PURE__ */ isReactive(subPatch)) {
      target[key] = mergeReactiveObjects(targetValue, subPatch);
    } else {
      target[key] = subPatch;
    }
  }
  return target;
}
const skipHydrateSymbol = (
  /* istanbul ignore next */
  Symbol()
);
function shouldHydrate(obj) {
  return !isPlainObject(obj) || !Object.prototype.hasOwnProperty.call(obj, skipHydrateSymbol);
}
const { assign } = Object;
function isComputed(o) {
  return !!(/* @__PURE__ */ isRef(o) && o.effect);
}
function createOptionsStore(id, options, pinia, hot) {
  const { state, actions, getters } = options;
  const initialState = pinia.state.value[id];
  let store;
  function setup() {
    if (!initialState && true) {
      pinia.state.value[id] = state ? state() : {};
    }
    const localState = /* @__PURE__ */ toRefs(pinia.state.value[id]);
    return assign(localState, actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
      computedGetters[name] = markRaw(computed(() => {
        setActivePinia(pinia);
        const store2 = pinia._s.get(id);
        return getters[name].call(store2, store2);
      }));
      return computedGetters;
    }, {}));
  }
  store = createSetupStore(id, setup, options, pinia, hot, true);
  return store;
}
function createSetupStore($id, setup, options = {}, pinia, hot, isOptionsStore) {
  let scope;
  const optionsForPlugin = assign({ actions: {} }, options);
  const $subscribeOptions = { deep: true };
  let isListening;
  let isSyncListening;
  let subscriptions = /* @__PURE__ */ new Set();
  let actionSubscriptions = /* @__PURE__ */ new Set();
  let debuggerEvents;
  const initialState = pinia.state.value[$id];
  if (!isOptionsStore && !initialState && true) {
    pinia.state.value[$id] = {};
  }
  let activeListener;
  function $patch(partialStateOrMutator) {
    let subscriptionMutation;
    isListening = isSyncListening = false;
    if (typeof partialStateOrMutator === "function") {
      partialStateOrMutator(pinia.state.value[$id]);
      subscriptionMutation = {
        type: MutationType.patchFunction,
        storeId: $id,
        events: debuggerEvents
      };
    } else {
      mergeReactiveObjects(pinia.state.value[$id], partialStateOrMutator);
      subscriptionMutation = {
        type: MutationType.patchObject,
        payload: partialStateOrMutator,
        storeId: $id,
        events: debuggerEvents
      };
    }
    const myListenerId = activeListener = Symbol();
    nextTick().then(() => {
      if (activeListener === myListenerId) {
        isListening = true;
      }
    });
    isSyncListening = true;
    triggerSubscriptions(subscriptions, subscriptionMutation, pinia.state.value[$id]);
  }
  const $reset = isOptionsStore ? function $reset2() {
    const { state } = options;
    const newState = state ? state() : {};
    this.$patch(($state) => {
      assign($state, newState);
    });
  } : (
    /* istanbul ignore next */
    noop
  );
  function $dispose() {
    scope.stop();
    subscriptions.clear();
    actionSubscriptions.clear();
    pinia._s.delete($id);
  }
  const action = (fn2, name = "") => {
    if (ACTION_MARKER in fn2) {
      fn2[ACTION_NAME] = name;
      return fn2;
    }
    const wrappedAction = function() {
      setActivePinia(pinia);
      const args = Array.from(arguments);
      const afterCallbackSet = /* @__PURE__ */ new Set();
      const onErrorCallbackSet = /* @__PURE__ */ new Set();
      function after(callback) {
        afterCallbackSet.add(callback);
      }
      function onError(callback) {
        onErrorCallbackSet.add(callback);
      }
      triggerSubscriptions(actionSubscriptions, {
        args,
        name: wrappedAction[ACTION_NAME],
        store,
        after,
        onError
      });
      let ret;
      try {
        ret = fn2.apply(this && this.$id === $id ? this : store, args);
      } catch (error) {
        triggerSubscriptions(onErrorCallbackSet, error);
        throw error;
      }
      if (ret instanceof Promise) {
        return ret.then((value) => {
          triggerSubscriptions(afterCallbackSet, value);
          return value;
        }).catch((error) => {
          triggerSubscriptions(onErrorCallbackSet, error);
          return Promise.reject(error);
        });
      }
      triggerSubscriptions(afterCallbackSet, ret);
      return ret;
    };
    wrappedAction[ACTION_MARKER] = true;
    wrappedAction[ACTION_NAME] = name;
    return wrappedAction;
  };
  const partialStore = {
    _p: pinia,
    // _s: scope,
    $id,
    $onAction: addSubscription.bind(null, actionSubscriptions),
    $patch,
    $reset,
    $subscribe(callback, options2 = {}) {
      const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () => stopWatcher());
      const stopWatcher = scope.run(() => watch(() => pinia.state.value[$id], (state) => {
        if (options2.flush === "sync" ? isSyncListening : isListening) {
          callback({
            storeId: $id,
            type: MutationType.direct,
            events: debuggerEvents
          }, state);
        }
      }, assign({}, $subscribeOptions, options2)));
      return removeSubscription;
    },
    $dispose
  };
  const store = /* @__PURE__ */ reactive(partialStore);
  pinia._s.set($id, store);
  const runWithContext = pinia._a && pinia._a.runWithContext || fallbackRunWithContext;
  const setupStore = runWithContext(() => pinia._e.run(() => (scope = effectScope()).run(() => setup({ action }))));
  for (const key in setupStore) {
    const prop = setupStore[key];
    if (/* @__PURE__ */ isRef(prop) && !isComputed(prop) || /* @__PURE__ */ isReactive(prop)) {
      if (!isOptionsStore) {
        if (initialState && shouldHydrate(prop)) {
          if (/* @__PURE__ */ isRef(prop)) {
            prop.value = initialState[key];
          } else {
            mergeReactiveObjects(prop, initialState[key]);
          }
        }
        pinia.state.value[$id][key] = prop;
      }
    } else if (typeof prop === "function") {
      const actionValue = action(prop, key);
      setupStore[key] = actionValue;
      optionsForPlugin.actions[key] = prop;
    } else ;
  }
  assign(store, setupStore);
  assign(/* @__PURE__ */ toRaw(store), setupStore);
  Object.defineProperty(store, "$state", {
    get: () => pinia.state.value[$id],
    set: (state) => {
      $patch(($state) => {
        assign($state, state);
      });
    }
  });
  pinia._p.forEach((extender) => {
    {
      assign(store, scope.run(() => extender({
        store,
        app: pinia._a,
        pinia,
        options: optionsForPlugin
      })));
    }
  });
  if (initialState && isOptionsStore && options.hydrate) {
    options.hydrate(store.$state, initialState);
  }
  isListening = true;
  isSyncListening = true;
  return store;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function defineStore(id, setup, setupOptions) {
  let options;
  const isSetupStore = typeof setup === "function";
  options = isSetupStore ? setupOptions : setup;
  function useStore(pinia, hot) {
    const hasContext = hasInjectionContext();
    pinia = // in test mode, ignore the argument provided as we can always retrieve a
    // pinia instance with getActivePinia()
    pinia || (hasContext ? inject(piniaSymbol, null) : null);
    if (pinia)
      setActivePinia(pinia);
    pinia = activePinia;
    if (!pinia._s.has(id)) {
      if (isSetupStore) {
        createSetupStore(id, setup, options, pinia);
      } else {
        createOptionsStore(id, options, pinia);
      }
    }
    const store = pinia._s.get(id);
    return store;
  }
  useStore.$id = id;
  return useStore;
}
function mapState(useStore, keysOrMapper) {
  return Array.isArray(keysOrMapper) ? keysOrMapper.reduce((reduced, key) => {
    reduced[key] = function() {
      return useStore(this.$pinia)[key];
    };
    return reduced;
  }, {}) : Object.keys(keysOrMapper).reduce((reduced, key) => {
    reduced[key] = function() {
      const store = useStore(this.$pinia);
      const storeKey = keysOrMapper[key];
      return typeof storeKey === "function" ? storeKey.call(this, store) : (
        // @ts-expect-error: FIXME: should work?
        store[storeKey]
      );
    };
    return reduced;
  }, {});
}
function mapWritableState(useStore, keysOrMapper) {
  return Array.isArray(keysOrMapper) ? keysOrMapper.reduce((reduced, key) => {
    reduced[key] = {
      get() {
        return useStore(this.$pinia)[key];
      },
      set(value) {
        return useStore(this.$pinia)[key] = value;
      }
    };
    return reduced;
  }, {}) : Object.keys(keysOrMapper).reduce((reduced, key) => {
    reduced[key] = {
      get() {
        return useStore(this.$pinia)[keysOrMapper[key]];
      },
      set(value) {
        return useStore(this.$pinia)[keysOrMapper[key]] = value;
      }
    };
    return reduced;
  }, {});
}
const scriptRel = "modulepreload";
const assetsURL = function(dep, importerUrl) {
  return new URL(dep, importerUrl).href;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    let allSettled2 = function(promises) {
      return Promise.all(
        promises.map(
          (p2) => Promise.resolve(p2).then(
            (value) => ({ status: "fulfilled", value }),
            (reason) => ({ status: "rejected", reason })
          )
        )
      );
    };
    const links = document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = (cspNonceMeta == null ? void 0 : cspNonceMeta.nonce) || (cspNonceMeta == null ? void 0 : cspNonceMeta.getAttribute("nonce"));
    promise = allSettled2(
      deps.map((dep) => {
        dep = assetsURL(dep, importerUrl);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        const isBaseRelative = !!importerUrl;
        if (isBaseRelative) {
          for (let i = links.length - 1; i >= 0; i--) {
            const link2 = links[i];
            if (link2.href === dep && (!isCss || link2.rel === "stylesheet")) {
              return;
            }
          }
        } else if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e2 = new Event("vite:preloadError", {
      cancelable: true
    });
    e2.payload = err;
    window.dispatchEvent(e2);
    if (!e2.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
const initialLayerStates = {
  sightings: true,
  sightings_individual: false,
  cth_marine_parks: true,
  cth_marine_parks_labels: true,
  zone: true,
  zone_labels: true,
  state_marine_protected_areas: false,
  state_marine_protected_areas_labels: false,
  max_area_fished: true,
  wells: true,
  bycatch: false
};
const useLayersStore = /* @__PURE__ */ defineStore("layers", () => {
  const visibleLayers = /* @__PURE__ */ ref(initialLayerStates);
  function toggleLayer(layerId, visible) {
    visibleLayers.value[layerId] = visible;
  }
  function setLayerVisibility(layerId, visible) {
    visibleLayers.value[layerId] = visible;
  }
  return { visibleLayers, toggleLayer, setLayerVisibility };
});
const layerDefs = {
  sightings: {
    title: "Where dolphins are recorded most often",
    desc: "Brighter areas are where more dolphin records have been made. Choose a species, or narrow the records to state waters, Commonwealth waters or a time period.",
    group: "Sightings"
  },
  sightings_individual: {
    title: "Individual sightings, 2016 onwards",
    group: "Sightings",
    desc: "Individual records you can click for species, year, source and licence.",
    desktopOnly: true
  },
  cth_marine_parks: {
    title: "Commonwealth marine parks",
    group: "Protected areas"
  },
  zone: {
    title: "Marine park zones (current)",
    desc: "How each part of a Commonwealth marine park is managed today, in the official Australian Marine Parks zone colours.",
    group: "Protected areas"
  },
  state_marine_protected_areas: {
    title: "State marine parks",
    desc: "Marine parks, aquatic reserves, fish habitat areas and other protected areas managed by state governments, inside 3 nautical miles. Click one for its type.",
    group: "Protected areas"
  },
  max_area_fished: {
    title: "Maximum area fished",
    desc: "Every one degree grid square (about 110 km across) where Commonwealth fisheries fished at least once from 2010 to 2024, all fisheries combined. The brighter the square, the more years it was fished. Click one for the years.",
    group: "Pressures on dolphins"
  },
  wells: {
    title: "Offshore oil and gas wells",
    desc: "Red is a well inside a production licence that is still current. Orange is a live exploration title. Grey means the title has lapsed, paler the older the well.",
    group: "Pressures on dolphins"
  },
  bycatch: {
    title: "Bycatch and strandings",
    desc: "561 bycatch and stranding records, from the Victorian Biodiversity Atlas, the Queensland Shark Control Program and the Western Australian Museum. Brighter means more records.",
    group: "Pressures on dolphins"
  }
};
function isLayerFeatureInfoable(layer) {
  return /^sightings-|^cth-|^zone-/.test(layer.id);
}
const _hoisted_1$3 = {
  class: "pa4",
  id: "LayerSelector"
};
const _hoisted_2$3 = { class: "layer mb4" };
const _hoisted_3$3 = { class: "ml8" };
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "LayerSelector",
  props: {
    smallScreen: Boolean
  },
  setup(__props) {
    const props = __props;
    const groups = [
      ...new Set(
        Object.values(layerDefs).map((def2) => def2.group).filter(Boolean)
      )
    ];
    const layersStore = useLayersStore();
    const { visibleLayers } = layersStore;
    const layerIds = Object.keys(layerDefs);
    const sightingsSpecies = /* @__PURE__ */ ref("all");
    watch(
      visibleLayers,
      (newVal) => {
        for (const layerId of Object.keys(newVal)) {
          window.map.U.toggle(new RegExp(`^${layerId}-`), newVal[layerId]);
        }
      },
      { deep: true }
    );
    const sightingsSppeciesOptions = [
      { id: "all", label: "All species" },
      //Australian humpback, Snubfin, Burrunan, Indo-Pacific bottlenose
      { id: "australian_humpback", label: "Australian humpback" },
      { id: "snubfin", label: "Snubfin" },
      { id: "burrunan", label: "Burrunan" },
      { id: "indo_pacific_bottlenose", label: "Indo-Pacific bottlenose" }
    ];
    return (_ctx, _cache) => {
      const _component_w_switch = resolveComponent("w-switch");
      const _component_w_buttons = resolveComponent("w-buttons");
      return openBlock(), createElementBlock("div", _hoisted_1$3, [
        _cache[1] || (_cache[1] = createBaseVNode("h1", null, "Map layers", -1)),
        (openBlock(), createElementBlock(Fragment, null, renderList(groups, (group) => {
          return createBaseVNode("div", { key: group }, [
            createBaseVNode("h2", null, toDisplayString(group), 1),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(layerIds).filter((id) => unref(layerDefs)[id].group === group && (!unref(layerDefs)[id].desktopOnly || !props.smallScreen)), (layerId) => {
              return openBlock(), createElementBlock("div", _hoisted_2$3, [
                (openBlock(), createBlock(_component_w_switch, {
                  class: "layer mb4",
                  key: layerId,
                  modelValue: unref(visibleLayers)[layerId],
                  "onUpdate:modelValue": ($event) => unref(visibleLayers)[layerId] = $event
                }, {
                  default: withCtx(() => [
                    createBaseVNode("label", null, [
                      createBaseVNode("h3", null, toDisplayString(unref(layerDefs)[layerId].title), 1),
                      createBaseVNode("p", null, toDisplayString(unref(layerDefs)[layerId].desc), 1)
                    ])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "onUpdate:modelValue"])),
                createBaseVNode("div", _hoisted_3$3, [
                  layerId === "sightings" && unref(visibleLayers)[layerId] ? (openBlock(), createBlock(_component_w_buttons, {
                    key: 0,
                    modelValue: sightingsSpecies.value,
                    "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => sightingsSpecies.value = $event),
                    items: sightingsSppeciesOptions,
                    xs: ""
                  }, null, 8, ["modelValue"])) : createCommentVNode("", true)
                ])
              ]);
            }), 256))
          ]);
        }), 64))
      ]);
    };
  }
});
const AFISHED_YEARS = 15;
function addAreaFished(map) {
  map.addLayer({
    id: "max_area_fished-fill",
    type: "fill",
    source: "combined",
    "source-layer": "max_area_fished",
    layout: {
      visibility: initialLayerStates.max_area_fished ? "visible" : "none"
    },
    paint: {
      "fill-color": [
        "interpolate",
        ["linear"],
        ["to-number", ["get", "years_fished"]],
        1,
        "#c48a1f",
        AFISHED_YEARS,
        "#ffc23d"
      ],
      "fill-opacity": [
        "interpolate",
        ["linear"],
        ["to-number", ["get", "years_fished"]],
        1,
        0.65,
        AFISHED_YEARS,
        0.8
      ]
    }
  });
}
const _hoisted_1$2 = { id: "Legend" };
const _hoisted_2$2 = {
  key: 0,
  class: "legend-layer"
};
const _hoisted_3$2 = { class: "legend-item" };
const _hoisted_4 = {
  key: 1,
  class: "legend-layer"
};
const _hoisted_5 = {
  key: 2,
  class: "legend-layer"
};
const _hoisted_6 = {
  key: 3,
  class: "legend-layer"
};
const _hoisted_7 = { class: "legend-item" };
const __default__$2 = {
  props: ["full"],
  data: () => ({}),
  computed: {
    ...mapWritableState(useLayersStore, ["visibleLayers"])
  },
  created() {
    window.Legend = this;
  }
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  ...__default__$2,
  __name: "Legend",
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$2, [
        _ctx.visibleLayers["cth_marine_parks"] ? (openBlock(), createElementBlock("div", _hoisted_2$2, [
          createBaseVNode("div", _hoisted_3$2, [
            _cache[0] || (_cache[0] = createBaseVNode("span", {
              class: "swline",
              style: { "background": "#5FBF87", "height": "2px" }
            }, null, -1)),
            createTextVNode(toDisplayString(unref(layerDefs)["cth_marine_parks"].title), 1)
          ])
        ])) : createCommentVNode("", true),
        _ctx.visibleLayers["zone"] ? (openBlock(), createElementBlock("div", _hoisted_4, [..._cache[1] || (_cache[1] = [
          createStaticVNode('<div class="legend-item"><div class="swatch" style="background:#E8E4D9;"></div>Sanctuary Zone (IUCN Ia)</div><div class="legend-item"><div class="swatch" style="background:#4F9E4C;"></div>National Park Zone (IUCN II)</div><div class="legend-item"><div class="swatch" style="background:#C3CE4A;"></div>Habitat Protection Zone (IUCN IV)</div><div class="legend-item"><div class="swatch" style="background:#F2D14A;"></div>Recreational Use Zone (IUCN IV)</div><div class="legend-item"><div class="swatch" style="background:#A7CDE6;"></div>Multiple Use Zone (IUCN VI)</div><div class="legend-item"><div class="swatch" style="background:#4A90C2;"></div>Special Purpose Zone (IUCN VI)</div><div class="legend-note">How each part of a Commonwealth marine park is managed today, in the official Australian Marine Parks zone colours.</div>', 7)
        ])])) : createCommentVNode("", true),
        _ctx.visibleLayers.state ? (openBlock(), createElementBlock("div", _hoisted_5, [..._cache[2] || (_cache[2] = [
          createBaseVNode("div", { class: "legend-item" }, [
            createBaseVNode("div", {
              class: "swatch",
              style: { "background": "#48C9D9" }
            }),
            createTextVNode("State marine protected area")
          ], -1),
          createBaseVNode("div", { class: "legend-note" }, "Marine parks, aquatic reserves, fish habitat areas and other protected areas managed by state governments, inside 3 nautical miles. Names appear once you zoom in to the coast.", -1)
        ])])) : createCommentVNode("", true),
        _ctx.visibleLayers["max_area_fished"] ? (openBlock(), createElementBlock("div", _hoisted_6, [
          _cache[4] || (_cache[4] = createBaseVNode("div", { class: "legend-item" }, [
            createBaseVNode("div", {
              class: "swatch",
              style: { "background": "#c48a1f" }
            }),
            createTextVNode("Fished 1 year during 2010-2024")
          ], -1)),
          createBaseVNode("div", _hoisted_7, [
            _cache[3] || (_cache[3] = createBaseVNode("div", {
              class: "swatch",
              style: { "background": "#ffc23d" }
            }, null, -1)),
            createTextVNode("Fished " + toDisplayString(unref(AFISHED_YEARS)) + " years during 2010-2024", 1)
          ]),
          _cache[5] || (_cache[5] = createBaseVNode("div", { class: "legend-note" }, "One degree grid squares where any Commonwealth fishery operated at least once in a year, from ABARES. A footprint, not a measure of how much fishing happened.", -1))
        ])) : createCommentVNode("", true)
      ]);
    };
  }
});
const useSelectedFeatureStore = /* @__PURE__ */ defineStore("selectedFeature", () => {
  const selectedFeature = /* @__PURE__ */ ref(null);
  function setSelectedFeature(feature) {
    selectedFeature.value = feature;
  }
  function clearSelectedFeature() {
    selectedFeature.value = null;
  }
  function toggleSelectedFeature(feature) {
    var _a3;
    if (((_a3 = selectedFeature.value) == null ? void 0 : _a3.id) === feature.id) {
      clearSelectedFeature();
    } else {
      setSelectedFeature(feature);
    }
  }
  return {
    selectedFeature,
    setSelectedFeature,
    clearSelectedFeature,
    setSelectedFeature: toggleSelectedFeature
  };
});
const _hoisted_1$1 = { class: "properties" };
const _hoisted_2$1 = { style: { "color": "var(--text-second)" } };
const _hoisted_3$1 = {
  class: "ml2",
  style: { "color": "var(--text-main)", "font-weight": "800" }
};
const __default__$1 = /* @__PURE__ */ defineComponent({
  props: {
    isFloating: {
      type: Boolean,
      default: true
    }
  },
  created() {
    window.FeatureInfo = this;
  },
  computed: {
    ...mapWritableState(useSelectedFeatureStore, ["selectedFeature"]),
    getTitle() {
      var _a3, _b;
      if (!this.selectedFeature) return "";
      const feature = this.selectedFeature;
      const layerId = (_a3 = feature.layer) == null ? void 0 : _a3["source-layer"];
      return ((_b = layerDefs[layerId]) == null ? void 0 : _b.title) || "";
    }
  }
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  ...__default__$1,
  __name: "FeatureInfo",
  setup(__props) {
    function titleCase(str) {
      return str.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return (_ctx, _cache) => {
      return _ctx.selectedFeature && unref(isLayerFeatureInfoable)(_ctx.selectedFeature.layer) ? (openBlock(), createElementBlock("div", {
        key: 0,
        id: "FeatureInfo",
        class: normalizeClass({ "floating-panel": _ctx.isFloating })
      }, [
        _ctx.isFloating ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "close-btn",
          onClick: _cache[0] || (_cache[0] = ($event) => _ctx.selectedFeature = null)
        }, [..._cache[1] || (_cache[1] = [
          createBaseVNode("span", null, "×", -1)
        ])])) : createCommentVNode("", true),
        createBaseVNode("h3", null, toDisplayString(_ctx.getTitle), 1),
        createBaseVNode("div", _hoisted_1$1, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(Object.entries(_ctx.selectedFeature.properties), ([key, value], i) => {
            return openBlock(), createElementBlock("div", { key }, [
              createBaseVNode("span", _hoisted_2$1, toDisplayString(titleCase(key)) + ":", 1),
              createBaseVNode("span", _hoisted_3$1, toDisplayString(value), 1)
            ]);
          }), 128))
        ])
      ], 2)) : createCommentVNode("", true);
    };
  }
});
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const FeatureInfo = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-32e30318"]]);
const _hoisted_1 = {
  class: "map-wrapper",
  style: { "flex": "1", "position": "relative" }
};
const _hoisted_2 = {
  key: 0,
  class: "sidebar no-shrink",
  style: { "width": "326px", "background": "var(--navy-deep)", "height": "100vh", "overflow-y": "auto", "flex-shrink": "0" }
};
const _hoisted_3 = {
  class: "pa4",
  style: { "background": "var(--navy-deep)", "overflow-y": "auto" }
};
const __default__ = {
  data: () => ({
    sidebarOpen: true
  }),
  created() {
    window.App = this;
  },
  computed: {
    smallScreen() {
      return this.$waveui.breakpoint.width < 800;
    },
    ...mapState(useSelectedFeatureStore, ["selectedFeature"])
  },
  watch: {
    smallScreen() {
      if (!this.smallScreen) {
        this.sidebarOpen = true;
      }
    },
    selectedFeature() {
      if (this.selectedFeature) {
        console.log("opening");
        this.sidebarOpen = true;
      }
    }
  }
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  ...__default__,
  __name: "App",
  setup(__props) {
    const Mapping = /* @__PURE__ */ defineAsyncComponent(() => __vitePreload(() => import("./Mapping-qUObn6Ky.js"), true ? __vite__mapDeps([0,1]) : void 0, import.meta.url));
    return (_ctx, _cache) => {
      const _component_w_flex = resolveComponent("w-flex");
      const _component_w_drawer = resolveComponent("w-drawer");
      return openBlock(), createElementBlock(Fragment, null, [
        createVNode(_component_w_flex, { style: { "overflow": "hidden", "height": "100vh" } }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_1, [
              createVNode(unref(Mapping), { style: { "flex": "1" } }),
              !_ctx.smallScreen ? (openBlock(), createBlock(FeatureInfo, {
                key: 0,
                isFloating: !_ctx.smallScreen
              }, null, 8, ["isFloating"])) : createCommentVNode("", true)
            ]),
            !_ctx.smallScreen ? (openBlock(), createElementBlock("div", _hoisted_2, [
              createVNode(_sfc_main$2, { full: "" }),
              createVNode(_sfc_main$3, { smallScreen: _ctx.smallScreen }, null, 8, ["smallScreen"])
            ])) : createCommentVNode("", true)
          ]),
          _: 1
        }),
        _ctx.smallScreen ? (openBlock(), createBlock(_component_w_drawer, {
          key: 0,
          bottom: _ctx.smallScreen,
          modelValue: _ctx.sidebarOpen,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.sidebarOpen = $event),
          "push-content": !_ctx.smallScreen,
          persistent: !_ctx.smallScreen,
          "overlay-opacity": 0.15,
          width: _ctx.smallScreen ? "" : "326px",
          height: _ctx.smallScreen ? "40vh" : "",
          onClose: _cache[1] || (_cache[1] = ($event) => console.log("closing"))
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_3, [
              createVNode(FeatureInfo, { isFloating: false }),
              createVNode(_sfc_main$2, { full: "" }),
              createVNode(_sfc_main$3, { smallScreen: _ctx.smallScreen }, null, 8, ["smallScreen"])
            ])
          ]),
          _: 1
        }, 8, ["bottom", "modelValue", "push-content", "persistent", "width", "height"])) : createCommentVNode("", true),
        _ctx.smallScreen ? (openBlock(), createBlock(_component_w_drawer, {
          key: 1,
          class: "navy-deep",
          bottom: "",
          "model-value": !_ctx.sidebarOpen,
          "no-overlay": "",
          height: "40px",
          onClick: _cache[2] || (_cache[2] = ($event) => _ctx.sidebarOpen = !_ctx.sidebarOpen)
        }, {
          default: withCtx(() => [..._cache[3] || (_cache[3] = [
            createBaseVNode("div", {
              class: "navy-deep",
              style: { "width": "100%" }
            }, [
              createBaseVNode("h3", { style: { "color": "var(--text-main)" } }, "Layers")
            ], -1)
          ])]),
          _: 1
        }, 8, ["model-value"])) : createCommentVNode("", true)
      ], 64);
    };
  }
});
const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f650ebb6"]]);
const app = createApp(App);
app.use(createPinia());
app.use(Ja);
app.mount("#app");
export {
  Fragment as F,
  _export_sfc as _,
  createBaseVNode as a,
  createCommentVNode as b,
  createElementBlock as c,
  defineComponent as d,
  createVNode as e,
  isLayerFeatureInfoable as f,
  addAreaFished as g,
  initialLayerStates as i,
  layerDefs as l,
  openBlock as o,
  renderList as r,
  toDisplayString as t,
  useSelectedFeatureStore as u
};
//# sourceMappingURL=index-Bq5-UiOp.js.map
