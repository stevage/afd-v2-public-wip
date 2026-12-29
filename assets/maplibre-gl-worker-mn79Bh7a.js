(function() {
  "use strict";
  /**
  * MapLibre GL JS
  * @license 3-Clause BSD. Full text of license: https://github.com/maplibre/maplibre-gl-js/blob/v6.23.1/LICENSE.txt
  */
  var _a2, _b, _c2, _d2;
  var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e3, t3) => () => (t3 || (e3((t3 = { exports: {} }).exports, t3, t3.exports), e3 = null), t3.exports), s = (e3, i3, o3, s3) => {
    if (i3 && typeof i3 == `object` || typeof i3 == `function`) for (let c3 of r(i3)) !a.call(e3, c3) && c3 !== o3 && (s3 = n(i3, c3), t(e3, c3, { get: s3 && s3.get && !s3.configurable ? s3.get : () => i3[c3], enumerable: !s3 || s3.enumerable }));
    return e3;
  }, c = (n3, r3, o3) => (o3 = n3 == null ? {} : e(i(n3)), s(t(o3, `default`, { value: n3, enumerable: true }), n3));
  function l(e3, t3) {
    this.x = e3, this.y = t3;
  }
  l.prototype = { clone() {
    return new l(this.x, this.y);
  }, add(e3) {
    return this.clone()._add(e3);
  }, sub(e3) {
    return this.clone()._sub(e3);
  }, multByPoint(e3) {
    return this.clone()._multByPoint(e3);
  }, divByPoint(e3) {
    return this.clone()._divByPoint(e3);
  }, mult(e3) {
    return this.clone()._mult(e3);
  }, div(e3) {
    return this.clone()._div(e3);
  }, rotate(e3) {
    return this.clone()._rotate(e3);
  }, rotateAround(e3, t3) {
    return this.clone()._rotateAround(e3, t3);
  }, matMult(e3) {
    return this.clone()._matMult(e3);
  }, unit() {
    return this.clone()._unit();
  }, perp() {
    return this.clone()._perp();
  }, round() {
    return this.clone()._round();
  }, mag() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }, equals(e3) {
    return this.x === e3.x && this.y === e3.y;
  }, dist(e3) {
    return Math.sqrt(this.distSqr(e3));
  }, distSqr(e3) {
    let t3 = e3.x - this.x, n3 = e3.y - this.y;
    return t3 * t3 + n3 * n3;
  }, angle() {
    return Math.atan2(this.y, this.x);
  }, angleTo(e3) {
    return Math.atan2(this.y - e3.y, this.x - e3.x);
  }, angleWith(e3) {
    return this.angleWithSep(e3.x, e3.y);
  }, angleWithSep(e3, t3) {
    return Math.atan2(this.x * t3 - this.y * e3, this.x * e3 + this.y * t3);
  }, _matMult(e3) {
    let t3 = e3[0] * this.x + e3[1] * this.y, n3 = e3[2] * this.x + e3[3] * this.y;
    return this.x = t3, this.y = n3, this;
  }, _add(e3) {
    return this.x += e3.x, this.y += e3.y, this;
  }, _sub(e3) {
    return this.x -= e3.x, this.y -= e3.y, this;
  }, _mult(e3) {
    return this.x *= e3, this.y *= e3, this;
  }, _div(e3) {
    return this.x /= e3, this.y /= e3, this;
  }, _multByPoint(e3) {
    return this.x *= e3.x, this.y *= e3.y, this;
  }, _divByPoint(e3) {
    return this.x /= e3.x, this.y /= e3.y, this;
  }, _unit() {
    return this._div(this.mag()), this;
  }, _perp() {
    let e3 = this.y;
    return this.y = this.x, this.x = -e3, this;
  }, _rotate(e3) {
    let t3 = Math.cos(e3), n3 = Math.sin(e3), r3 = t3 * this.x - n3 * this.y, i3 = n3 * this.x + t3 * this.y;
    return this.x = r3, this.y = i3, this;
  }, _rotateAround(e3, t3) {
    let n3 = Math.cos(e3), r3 = Math.sin(e3), i3 = t3.x + n3 * (this.x - t3.x) - r3 * (this.y - t3.y), a3 = t3.y + r3 * (this.x - t3.x) + n3 * (this.y - t3.y);
    return this.x = i3, this.y = a3, this;
  }, _round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }, constructor: l }, l.convert = function(e3) {
    if (e3 instanceof l) return e3;
    if (Array.isArray(e3)) return new l(+e3[0], +e3[1]);
    if (e3.x !== void 0 && e3.y !== void 0) return new l(+e3.x, +e3.y);
    throw Error(`Expected [x, y] or {x, y} point format`);
  };
  let d;
  function f() {
    return d ?? (d = typeof OffscreenCanvas < `u` && !!new OffscreenCanvas(1, 1).getContext(`2d`) && typeof createImageBitmap == `function`);
  }
  let p;
  function m() {
    if (p == null && (p = false, f())) {
      let e3 = new OffscreenCanvas(5, 5).getContext(`2d`, { willReadFrequently: true });
      if (e3) {
        for (let t5 = 0; t5 < 25; t5++) {
          let n3 = t5 * 4;
          e3.fillStyle = `rgb(${n3},${n3 + 1},${n3 + 2})`, e3.fillRect(t5 % 5, Math.floor(t5 / 5), 1, 1);
        }
        let t3 = e3.getImageData(0, 0, 5, 5).data;
        for (let e5 = 0; e5 < 100; e5++) if (e5 % 4 != 3 && t3[e5] !== e5) {
          p = true;
          break;
        }
      }
    }
    return p || false;
  }
  var h = typeof Float32Array < `u` ? Float32Array : Array;
  function g(e3) {
    return e3[0] = 1, e3[1] = 0, e3[2] = 0, e3[3] = 0, e3[4] = 0, e3[5] = 1, e3[6] = 0, e3[7] = 0, e3[8] = 0, e3[9] = 0, e3[10] = 1, e3[11] = 0, e3[12] = 0, e3[13] = 0, e3[14] = 0, e3[15] = 1, e3;
  }
  function _(e3, t3, n3) {
    var r3 = t3[0], i3 = t3[1], a3 = t3[2], o3 = t3[3], s3 = t3[4], c3 = t3[5], l3 = t3[6], u = t3[7], d3 = t3[8], f3 = t3[9], p3 = t3[10], m3 = t3[11], h3 = t3[12], g3 = t3[13], _3 = t3[14], v3 = t3[15], y3 = n3[0], b3 = n3[1], x3 = n3[2], S3 = n3[3];
    return e3[0] = y3 * r3 + b3 * s3 + x3 * d3 + S3 * h3, e3[1] = y3 * i3 + b3 * c3 + x3 * f3 + S3 * g3, e3[2] = y3 * a3 + b3 * l3 + x3 * p3 + S3 * _3, e3[3] = y3 * o3 + b3 * u + x3 * m3 + S3 * v3, y3 = n3[4], b3 = n3[5], x3 = n3[6], S3 = n3[7], e3[4] = y3 * r3 + b3 * s3 + x3 * d3 + S3 * h3, e3[5] = y3 * i3 + b3 * c3 + x3 * f3 + S3 * g3, e3[6] = y3 * a3 + b3 * l3 + x3 * p3 + S3 * _3, e3[7] = y3 * o3 + b3 * u + x3 * m3 + S3 * v3, y3 = n3[8], b3 = n3[9], x3 = n3[10], S3 = n3[11], e3[8] = y3 * r3 + b3 * s3 + x3 * d3 + S3 * h3, e3[9] = y3 * i3 + b3 * c3 + x3 * f3 + S3 * g3, e3[10] = y3 * a3 + b3 * l3 + x3 * p3 + S3 * _3, e3[11] = y3 * o3 + b3 * u + x3 * m3 + S3 * v3, y3 = n3[12], b3 = n3[13], x3 = n3[14], S3 = n3[15], e3[12] = y3 * r3 + b3 * s3 + x3 * d3 + S3 * h3, e3[13] = y3 * i3 + b3 * c3 + x3 * f3 + S3 * g3, e3[14] = y3 * a3 + b3 * l3 + x3 * p3 + S3 * _3, e3[15] = y3 * o3 + b3 * u + x3 * m3 + S3 * v3, e3;
  }
  function v(e3, t3, n3) {
    var r3 = n3[0], i3 = n3[1], a3 = n3[2], o3, s3, c3, l3, u, d3, f3, p3, m3, h3, g3, _3;
    return t3 === e3 ? (e3[12] = t3[0] * r3 + t3[4] * i3 + t3[8] * a3 + t3[12], e3[13] = t3[1] * r3 + t3[5] * i3 + t3[9] * a3 + t3[13], e3[14] = t3[2] * r3 + t3[6] * i3 + t3[10] * a3 + t3[14], e3[15] = t3[3] * r3 + t3[7] * i3 + t3[11] * a3 + t3[15]) : (o3 = t3[0], s3 = t3[1], c3 = t3[2], l3 = t3[3], u = t3[4], d3 = t3[5], f3 = t3[6], p3 = t3[7], m3 = t3[8], h3 = t3[9], g3 = t3[10], _3 = t3[11], e3[0] = o3, e3[1] = s3, e3[2] = c3, e3[3] = l3, e3[4] = u, e3[5] = d3, e3[6] = f3, e3[7] = p3, e3[8] = m3, e3[9] = h3, e3[10] = g3, e3[11] = _3, e3[12] = o3 * r3 + u * i3 + m3 * a3 + t3[12], e3[13] = s3 * r3 + d3 * i3 + h3 * a3 + t3[13], e3[14] = c3 * r3 + f3 * i3 + g3 * a3 + t3[14], e3[15] = l3 * r3 + p3 * i3 + _3 * a3 + t3[15]), e3;
  }
  function y(e3, t3, n3) {
    var r3 = n3[0], i3 = n3[1], a3 = n3[2];
    return e3[0] = t3[0] * r3, e3[1] = t3[1] * r3, e3[2] = t3[2] * r3, e3[3] = t3[3] * r3, e3[4] = t3[4] * i3, e3[5] = t3[5] * i3, e3[6] = t3[6] * i3, e3[7] = t3[7] * i3, e3[8] = t3[8] * a3, e3[9] = t3[9] * a3, e3[10] = t3[10] * a3, e3[11] = t3[11] * a3, e3[12] = t3[12], e3[13] = t3[13], e3[14] = t3[14], e3[15] = t3[15], e3;
  }
  function b() {
    var e3 = new h(4);
    return h != Float32Array && (e3[0] = 0, e3[1] = 0, e3[2] = 0, e3[3] = 0), e3;
  }
  function x(e3, t3, n3) {
    var r3 = t3[0], i3 = t3[1], a3 = t3[2], o3 = t3[3];
    return e3[0] = n3[0] * r3 + n3[4] * i3 + n3[8] * a3 + n3[12] * o3, e3[1] = n3[1] * r3 + n3[5] * i3 + n3[9] * a3 + n3[13] * o3, e3[2] = n3[2] * r3 + n3[6] * i3 + n3[10] * a3 + n3[14] * o3, e3[3] = n3[3] * r3 + n3[7] * i3 + n3[11] * a3 + n3[15] * o3, e3;
  }
  (function() {
    var e3 = b();
    return function(t3, n3, r3, i3, a3, o3) {
      var s3, c3;
      for (n3 || (n3 = 4), r3 || (r3 = 0), c3 = i3 ? Math.min(i3 * n3 + r3, t3.length) : t3.length, s3 = r3; s3 < c3; s3 += n3) e3[0] = t3[s3], e3[1] = t3[s3 + 1], e3[2] = t3[s3 + 2], e3[3] = t3[s3 + 3], a3(e3, e3, o3), t3[s3] = e3[0], t3[s3 + 1] = e3[1], t3[s3 + 2] = e3[2], t3[s3 + 3] = e3[3];
      return t3;
    };
  })();
  const S = 8192;
  function C(e3) {
    return e3 instanceof Error ? e3 : Error(typeof e3 == `string` ? e3 : String(e3));
  }
  function w() {
    let e3 = /* @__PURE__ */ new Float32Array(16);
    return g(e3), e3;
  }
  function T(e3, t3) {
    return (e3 % t3 + t3) % t3;
  }
  function E(e3) {
    if (e3 <= 0) return 0;
    if (e3 >= 1) return 1;
    let t3 = e3 * e3, n3 = t3 * e3;
    return 4 * (e3 < 0.5 ? n3 : 3 * (e3 - t3) + n3 - 0.75);
  }
  function D(e3, t3, n3) {
    return Math.min(n3, Math.max(t3, e3));
  }
  function te(e3, t3, n3) {
    let r3 = n3 - t3, i3 = ((e3 - t3) % r3 + r3) % r3 + t3;
    return i3 === t3 ? n3 : i3;
  }
  function O(e3) {
    return Math.log(e3) / Math.LN2 % 1 == 0;
  }
  function ne(e3) {
    return 2 ** e3;
  }
  function re(e3, t3, n3) {
    let r3 = {};
    for (let i3 in e3) t3.call(this, e3[i3], i3, e3) && (r3[i3] = e3[i3]);
    return r3;
  }
  function ie(e3, t3) {
    if (Array.isArray(e3)) {
      if (!Array.isArray(t3) || e3.length !== t3.length) return false;
      for (let n3 = 0; n3 < e3.length; n3++) if (!ie(e3[n3], t3[n3])) return false;
      return true;
    }
    if (typeof e3 == `object` && e3 && t3 !== null) {
      if (typeof t3 != `object` || Object.keys(e3).length !== Object.keys(t3).length) return false;
      for (let n3 in e3) if (!ie(e3[n3], t3[n3])) return false;
      return true;
    }
    return e3 === t3;
  }
  function ae(e3) {
    return Array.isArray(e3) ? e3.map(ae) : typeof e3 == `object` && e3 ? Object.fromEntries(Object.entries(e3).map(([e5, t3]) => [e5, ae(t3)])) : e3;
  }
  const oe = {};
  function k(e3) {
    oe[e3] || (typeof console < `u` && console.warn(e3), oe[e3] = true);
  }
  function se(e3, t3, n3) {
    return (n3.y - e3.y) * (t3.x - e3.x) > (t3.y - e3.y) * (n3.x - e3.x);
  }
  function ce(e3) {
    return typeof WorkerGlobalScope < `u` && e3 !== void 0 && e3 instanceof WorkerGlobalScope;
  }
  function le(e3) {
    return typeof ImageBitmap < `u` && e3 instanceof ImageBitmap;
  }
  function ue(e3, t3, n3, r3, i3) {
    let a3 = Math.max(-t3, 0) * 4, o3 = (Math.max(0, n3) - n3) * r3 * 4 + a3, s3 = r3 * 4, c3 = Math.max(0, t3), l3 = Math.max(0, n3), u = Math.min(e3.width, t3 + r3), d3 = Math.min(e3.height, n3 + i3);
    return { rect: { x: c3, y: l3, width: u - c3, height: d3 - l3 }, layout: [{ offset: o3, stride: s3 }] };
  }
  async function de(e3, t3, n3, r3, i3) {
    if (typeof VideoFrame > `u`) throw Error(`VideoFrame not supported`);
    let a3 = new VideoFrame(e3, { timestamp: 0 });
    try {
      let o3 = a3 == null ? void 0 : a3.format;
      if (!o3 || !(o3.startsWith(`BGR`) || o3.startsWith(`RGB`))) throw Error(`Unrecognized format ${o3}`);
      let s3 = o3.startsWith(`BGR`), c3 = new Uint8ClampedArray(r3 * i3 * 4);
      if (await a3.copyTo(c3, ue(e3, t3, n3, r3, i3)), s3) for (let e5 = 0; e5 < c3.length; e5 += 4) {
        let t5 = c3[e5];
        c3[e5] = c3[e5 + 2], c3[e5 + 2] = t5;
      }
      return c3;
    } finally {
      a3.close();
    }
  }
  let fe, pe;
  function me(e3, t3, n3, r3, i3) {
    let a3 = e3.width, o3 = e3.height;
    fe && pe || (fe = new OffscreenCanvas(a3, o3), pe = fe.getContext(`2d`, { willReadFrequently: true })), fe.width = a3, fe.height = o3, pe.drawImage(e3, 0, 0, a3, o3);
    let s3 = pe.getImageData(t3, n3, r3, i3);
    return pe.clearRect(0, 0, a3, o3), s3.data;
  }
  async function he(e3, t3, n3, r3, i3) {
    if (m()) try {
      return await de(e3, t3, n3, r3, i3);
    } catch {
    }
    return me(e3, t3, n3, r3, i3);
  }
  function ge(e3, t3, n3, r3) {
    return e3.addEventListener(t3, n3, r3), { unsubscribe: () => {
      e3.removeEventListener(t3, n3, r3);
    } };
  }
  function A(e3, t3, n3) {
    var _a3;
    ((_a3 = n3[e3]) == null ? void 0 : _a3.includes(t3)) || (n3[e3] || (n3[e3] = []), n3[e3].push(t3));
  }
  function j(e3, t3, n3) {
    if (n3 == null ? void 0 : n3[e3]) {
      let r3 = n3[e3].indexOf(t3);
      r3 !== -1 && n3[e3].splice(r3, 1);
    }
  }
  function _e(e3, t3) {
    if (t3) for (let [n3, r3] of Object.entries(t3)) Object.defineProperty(e3, n3, { value: r3, writable: true, enumerable: true, configurable: true });
  }
  var ve = class {
    constructor(e3, t3 = {}) {
      _e(this, t3), this.type = e3;
    }
  }, ye = class extends ve {
    constructor(e3, t3 = {}) {
      super(`error`, { error: e3, ...t3 });
    }
  }, M = class {
    on(e3, t3) {
      return this._listeners || (this._listeners = {}), A(e3, t3, this._listeners), { unsubscribe: () => {
        this.off(e3, t3);
      } };
    }
    off(e3, t3) {
      return j(e3, t3, this._listeners), j(e3, t3, this._oneTimeListeners), this;
    }
    once(e3, t3) {
      return t3 ? (this._oneTimeListeners || (this._oneTimeListeners = {}), A(e3, t3, this._oneTimeListeners), this) : new Promise((t5) => this.once(e3, t5));
    }
    fire(e3, t3) {
      var _a3, _b2, _c3, _d3;
      let n3 = typeof e3 == `string` ? new ve(e3, t3 || {}) : e3, r3 = n3.type;
      if (this.listens(r3)) {
        n3.target = this;
        let e5 = ((_b2 = (_a3 = this._listeners) == null ? void 0 : _a3[r3]) == null ? void 0 : _b2.slice()) ?? [];
        for (let t6 of e5) t6.call(this, n3);
        let t5 = ((_d3 = (_c3 = this._oneTimeListeners) == null ? void 0 : _c3[r3]) == null ? void 0 : _d3.slice()) ?? [];
        for (let e6 of t5) j(r3, e6, this._oneTimeListeners), e6.call(this, n3);
        let i3 = this._eventedParent;
        i3 && (_e(n3, typeof this._eventedParentData == `function` ? this._eventedParentData() : this._eventedParentData), i3.fire(n3));
      } else n3 instanceof ye && console.error(n3.error);
      return this;
    }
    listens(e3) {
      var _a3, _b2, _c3, _d3, _e2;
      return !!(((_b2 = (_a3 = this._listeners) == null ? void 0 : _a3[e3]) == null ? void 0 : _b2.length) || ((_d3 = (_c3 = this._oneTimeListeners) == null ? void 0 : _c3[e3]) == null ? void 0 : _d3.length) || ((_e2 = this._eventedParent) == null ? void 0 : _e2.listens(e3)));
    }
    setEventedParent(e3, t3) {
      return this._eventedParent = e3, this._eventedParentData = t3, this;
    }
  };
  const be = `AbortError`;
  var xe = class extends Error {
    constructor(e3 = be) {
      super(e3 instanceof Error ? e3.message : e3), this.name = be, e3 instanceof Error && e3.stack && (this.stack = e3.stack);
    }
  };
  function Se(e3) {
    return e3 instanceof Error && e3.name === `AbortError`;
  }
  function Ce(e3) {
    if (e3.aborted) throw new xe(e3.reason);
  }
  var we = class e3 {
    constructor(e5, t3, n3) {
      let r3 = this.cells = [];
      if (e5 instanceof ArrayBuffer) {
        this.arrayBuffer = e5;
        let i4 = new Int32Array(this.arrayBuffer);
        e5 = i4[0], t3 = i4[1], n3 = i4[2], this.d = t3 + 2 * n3;
        for (let e6 = 0; e6 < this.d * this.d; e6++) {
          let t5 = i4[3 + e6], n4 = i4[3 + e6 + 1];
          r3.push(t5 === n4 ? null : i4.subarray(t5, n4));
        }
        let a3 = i4[3 + r3.length], o3 = i4[3 + r3.length + 1];
        this.keys = i4.subarray(a3, o3), this.bboxes = i4.subarray(o3), this.insert = this._insertReadonly;
      } else {
        this.d = t3 + 2 * n3;
        for (let e6 = 0; e6 < this.d * this.d; e6++) r3.push([]);
        this.keys = [], this.bboxes = [];
      }
      this.n = t3, this.extent = e5, this.padding = n3, this.scale = t3 / e5, this.uid = 0;
      let i3 = n3 / t3 * e5;
      this.min = -i3, this.max = e5 + i3;
    }
    insert(e5, t3, n3, r3, i3) {
      this._forEachCell(t3, n3, r3, i3, this._insertCell, this.uid++, void 0, void 0), this.keys.push(e5), this.bboxes.push(t3), this.bboxes.push(n3), this.bboxes.push(r3), this.bboxes.push(i3);
    }
    _insertReadonly() {
      throw Error(`Cannot insert into a GridIndex created from an ArrayBuffer.`);
    }
    _insertCell(e5, t3, n3, r3, i3, a3) {
      this.cells[i3].push(a3);
    }
    query(e5, t3, n3, r3, i3) {
      let a3 = this.min, o3 = this.max;
      if (e5 <= a3 && t3 <= a3 && o3 <= n3 && o3 <= r3 && !i3) return [...this.keys];
      {
        let a4 = [];
        return this._forEachCell(e5, t3, n3, r3, this._queryCell, a4, {}, i3), a4;
      }
    }
    _queryCell(e5, t3, n3, r3, i3, a3, o3, s3) {
      let c3 = this.cells[i3];
      if (c3 !== null) {
        let i4 = this.keys, l3 = this.bboxes;
        for (let u of c3) if (o3[u] === void 0) {
          let c4 = u * 4;
          (s3 ? s3(l3[c4 + 0], l3[c4 + 1], l3[c4 + 2], l3[c4 + 3]) : e5 <= l3[c4 + 2] && t3 <= l3[c4 + 3] && n3 >= l3[c4 + 0] && r3 >= l3[c4 + 1]) ? (o3[u] = true, a3.push(i4[u])) : o3[u] = false;
        }
      }
    }
    _forEachCell(e5, t3, n3, r3, i3, a3, o3, s3) {
      let c3 = this._convertToCellCoord(e5), l3 = this._convertToCellCoord(t3), u = this._convertToCellCoord(n3), d3 = this._convertToCellCoord(r3);
      for (let f3 = c3; f3 <= u; f3++) for (let c4 = l3; c4 <= d3; c4++) {
        let l4 = this.d * c4 + f3;
        if ((!s3 || s3(this._convertFromCellCoord(f3), this._convertFromCellCoord(c4), this._convertFromCellCoord(f3 + 1), this._convertFromCellCoord(c4 + 1))) && i3.call(this, e5, t3, n3, r3, l4, a3, o3, s3)) return;
      }
    }
    _convertFromCellCoord(e5) {
      return (e5 - this.padding) / this.scale;
    }
    _convertToCellCoord(e5) {
      return Math.max(0, Math.min(this.d - 1, Math.floor(e5 * this.scale) + this.padding));
    }
    toArrayBuffer() {
      if (this.arrayBuffer) return this.arrayBuffer;
      let e5 = this.cells, t3 = 3 + this.cells.length + 1 + 1, n3 = 0;
      for (let e6 of this.cells) n3 += e6.length;
      let r3 = new Int32Array(t3 + n3 + this.keys.length + this.bboxes.length);
      r3[0] = this.extent, r3[1] = this.n, r3[2] = this.padding;
      let i3 = t3;
      for (let t5 = 0; t5 < e5.length; t5++) {
        let n4 = e5[t5];
        r3[3 + t5] = i3, r3.set(n4, i3), i3 += n4.length;
      }
      return r3[3 + e5.length] = i3, r3.set(this.keys, i3), i3 += this.keys.length, r3[3 + e5.length + 1] = i3, r3.set(this.bboxes, i3), i3 += this.bboxes.length, r3.buffer;
    }
    static serialize(e5, t3) {
      let n3 = e5.toArrayBuffer();
      return t3 && t3.push(n3), { buffer: n3 };
    }
    static deserialize(t3) {
      return new e3(t3.buffer);
    }
  };
  const N = { $version: 8, $root: { version: { required: true, type: `enum`, values: [8] }, name: { type: `string` }, metadata: { type: `*` }, center: { type: `array`, value: `number`, length: 2 }, centerAltitude: { type: `number` }, zoom: { type: `number` }, bearing: { type: `number`, default: 0, period: 360, units: `degrees` }, pitch: { type: `number`, default: 0, units: `degrees` }, roll: { type: `number`, default: 0, units: `degrees` }, state: { type: `state`, default: {} }, light: { type: `light` }, sky: { type: `sky` }, projection: { type: `projection` }, terrain: { type: `terrain` }, sources: { required: true, type: `sources` }, sprite: { type: `sprite` }, glyphs: { type: `string` }, "font-faces": { type: `fontFaces` }, transition: { type: `transition` }, layers: { required: true, type: `array`, value: `layer` } }, sources: { "*": { type: `source` } }, source: [`source_vector`, `source_raster`, `source_raster_dem`, `source_geojson`, `source_video`, `source_image`], source_vector: { type: { required: true, type: `enum`, values: { vector: {} } }, url: { type: `string` }, tiles: { type: `array`, value: `string` }, bounds: { type: `array`, value: `number`, length: 4, default: [-180, -85.051129, 180, 85.051129] }, scheme: { type: `enum`, values: { xyz: {}, tms: {} }, default: `xyz` }, sparse: { type: `boolean`, default: false }, minzoom: { type: `number`, default: 0 }, maxzoom: { type: `number`, default: 22 }, attribution: { type: `string` }, promoteId: { type: `promoteId` }, volatile: { type: `boolean`, default: false }, encoding: { type: `enum`, values: { mvt: {}, mlt: {} }, default: `mvt` }, "*": { type: `*` } }, source_raster: { type: { required: true, type: `enum`, values: { raster: {} } }, url: { type: `string` }, tiles: { type: `array`, value: `string` }, bounds: { type: `array`, value: `number`, length: 4, default: [-180, -85.051129, 180, 85.051129] }, minzoom: { type: `number`, default: 0 }, maxzoom: { type: `number`, default: 22 }, tileSize: { type: `number`, default: 512, units: `pixels` }, scheme: { type: `enum`, values: { xyz: {}, tms: {} }, default: `xyz` }, attribution: { type: `string` }, volatile: { type: `boolean`, default: false }, "*": { type: `*` } }, source_raster_dem: { type: { required: true, type: `enum`, values: { "raster-dem": {} } }, url: { type: `string` }, tiles: { type: `array`, value: `string` }, bounds: { type: `array`, value: `number`, length: 4, default: [-180, -85.051129, 180, 85.051129] }, minzoom: { type: `number`, default: 0 }, maxzoom: { type: `number`, default: 22 }, tileSize: { type: `number`, default: 512, units: `pixels` }, attribution: { type: `string` }, encoding: { type: `enum`, values: { terrarium: {}, mapbox: {}, custom: {} }, default: `mapbox` }, redFactor: { type: `number`, default: 1 }, blueFactor: { type: `number`, default: 1 }, greenFactor: { type: `number`, default: 1 }, baseShift: { type: `number`, default: 0 }, volatile: { type: `boolean`, default: false }, "*": { type: `*` } }, source_geojson: { type: { required: true, type: `enum`, values: { geojson: {} } }, data: { required: true, type: `*` }, maxzoom: { type: `number`, default: 18 }, attribution: { type: `string` }, buffer: { type: `number`, default: 128, maximum: 512, minimum: 0 }, filter: { type: `filter` }, tolerance: { type: `number`, default: 0.375 }, cluster: { type: `boolean`, default: false }, clusterRadius: { type: `number`, default: 50, minimum: 0 }, clusterMaxZoom: { type: `number` }, clusterMinPoints: { type: `number` }, clusterProperties: { type: `*` }, lineMetrics: { type: `boolean`, default: false }, generateId: { type: `boolean`, default: false }, promoteId: { type: `promoteId` } }, source_video: { type: { required: true, type: `enum`, values: { video: {} } }, urls: { required: true, type: `array`, value: `string` }, coordinates: { required: true, type: `array`, length: 4, value: { type: `array`, length: 2, value: `number` } } }, source_image: { type: { required: true, type: `enum`, values: { image: {} } }, url: { type: `string` }, coordinates: { required: true, type: `array`, length: 4, value: { type: `array`, length: 2, value: `number` } } }, layer: { id: { type: `string`, required: true }, type: { type: `enum`, values: { fill: {}, line: {}, symbol: {}, circle: {}, heatmap: {}, "fill-extrusion": {}, raster: {}, hillshade: {}, "color-relief": {}, background: {} }, required: true }, metadata: { type: `*` }, source: { type: `string` }, "source-layer": { type: `string` }, minzoom: { type: `number`, minimum: 0, maximum: 24 }, maxzoom: { type: `number`, minimum: 0, maximum: 24 }, filter: { type: `filter` }, layout: { type: `layout` }, paint: { type: `paint` } }, layout: [`layout_fill`, `layout_line`, `layout_circle`, `layout_heatmap`, `layout_fill-extrusion`, `layout_symbol`, `layout_raster`, `layout_hillshade`, `layout_color-relief`, `layout_background`], layout_background: { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_fill: { "fill-sort-key": { type: `number`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_circle: { "circle-sort-key": { type: `number`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_heatmap: { "heatmap-geometry-mode": { type: `enum`, values: { point: {}, line: {}, polygon: {} }, default: `point`, "property-type": `constant` }, visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, "layout_fill-extrusion": { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` }, "fill-extrusion-rounded-corner-distance": { type: `number`, default: 0, minimum: 0, units: `meters`, "property-type": `constant` }, "fill-extrusion-roof-shape": { type: `enum`, values: { flat: {}, skillion: {}, gabled: {}, hipped: {}, half_hipped: {}, pyramidal: {}, mansard: {}, gambrel: {}, saltbox: {}, round: {}, dome: {} }, default: `flat`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "fill-extrusion-roof-direction": { type: `number`, minimum: 0, maximum: 360, units: `degrees`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` } }, layout_line: { "line-cap": { type: `enum`, values: { butt: {}, round: {}, square: {} }, default: `butt`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "line-join": { type: `enum`, values: { bevel: {}, round: {}, miter: {} }, default: `miter`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "line-miter-limit": { type: `number`, default: 2, requires: [{ "line-join": `miter` }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "line-round-limit": { type: `number`, default: 1.05, requires: [{ "line-join": `round` }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "line-sort-key": { type: `number`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_symbol: { "symbol-placement": { type: `enum`, values: { point: {}, line: {}, "line-center": {} }, default: `point`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "symbol-spacing": { type: `number`, default: 250, minimum: 1, units: `pixels`, requires: [{ "symbol-placement": `line` }], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "symbol-avoid-edges": { type: `boolean`, default: false, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "symbol-sort-key": { type: `number`, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "symbol-z-order": { type: `enum`, values: { auto: {}, "viewport-y": {}, source: {} }, default: `auto`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-allow-overlap": { type: `boolean`, default: false, requires: [`icon-image`, { "!": `icon-overlap` }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-overlap": { type: `enum`, values: { never: {}, always: {}, cooperative: {} }, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-ignore-placement": { type: `boolean`, default: false, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-optional": { type: `boolean`, default: false, requires: [`icon-image`, `text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-rotation-alignment": { type: `enum`, values: { map: {}, viewport: {}, auto: {} }, default: `auto`, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-size": { type: `number`, default: 1, minimum: 0, units: `factor of the original icon size`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-text-fit": { type: `enum`, values: { none: {}, width: {}, height: {}, both: {} }, default: `none`, requires: [`icon-image`, `text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-text-fit-padding": { type: `array`, value: `number`, length: 4, default: [0, 0, 0, 0], units: `pixels`, requires: [`icon-image`, `text-field`, { "icon-text-fit": [`both`, `width`, `height`] }], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-image": { type: `resolvedImage`, tokens: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-rotate": { type: `number`, default: 0, period: 360, units: `degrees`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-padding": { type: `padding`, default: [2], units: `pixels`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-keep-upright": { type: `boolean`, default: false, requires: [`icon-image`, { "icon-rotation-alignment": `map` }, { "symbol-placement": [`line`, `line-center`] }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-offset": { type: `array`, value: `number`, length: 2, default: [0, 0], requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-anchor": { type: `enum`, values: { center: {}, left: {}, right: {}, top: {}, bottom: {}, "top-left": {}, "top-right": {}, "bottom-left": {}, "bottom-right": {} }, default: `center`, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "icon-pitch-alignment": { type: `enum`, values: { map: {}, viewport: {}, auto: {} }, default: `auto`, requires: [`icon-image`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-pitch-alignment": { type: `enum`, values: { map: {}, viewport: {}, auto: {} }, default: `auto`, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-rotation-alignment": { type: `enum`, values: { map: {}, viewport: {}, "viewport-glyph": {}, auto: {} }, default: `auto`, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-field": { type: `formatted`, default: ``, tokens: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-font": { type: `array`, value: `string`, default: [`Open Sans Regular`, `Arial Unicode MS Regular`], requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-size": { type: `number`, default: 16, minimum: 0, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-max-width": { type: `number`, default: 10, minimum: 0, units: `ems`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-line-height": { type: `number`, default: 1.2, units: `ems`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-letter-spacing": { type: `number`, default: 0, units: `ems`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-justify": { type: `enum`, values: { auto: {}, left: {}, center: {}, right: {} }, default: `center`, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-radial-offset": { type: `number`, units: `ems`, default: 0, requires: [`text-field`], "property-type": `data-driven`, expression: { interpolated: true, parameters: [`zoom`, `feature`] } }, "text-variable-anchor": { type: `array`, value: `enum`, values: { center: {}, left: {}, right: {}, top: {}, bottom: {}, "top-left": {}, "top-right": {}, "bottom-left": {}, "bottom-right": {} }, requires: [`text-field`, { "symbol-placement": [`point`] }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-variable-anchor-offset": { type: `variableAnchorOffsetCollection`, requires: [`text-field`, { "symbol-placement": [`point`] }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-anchor": { type: `enum`, values: { center: {}, left: {}, right: {}, top: {}, bottom: {}, "top-left": {}, "top-right": {}, "bottom-left": {}, "bottom-right": {} }, default: `center`, requires: [`text-field`, { "!": `text-variable-anchor` }], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-max-angle": { type: `number`, default: 45, units: `degrees`, requires: [`text-field`, { "symbol-placement": [`line`, `line-center`] }], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-writing-mode": { type: `array`, value: `enum`, values: { horizontal: {}, vertical: {} }, requires: [`text-field`, { "symbol-placement": [`point`] }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-rotate": { type: `number`, default: 0, period: 360, units: `degrees`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-padding": { type: `number`, default: 2, minimum: 0, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-keep-upright": { type: `boolean`, default: true, requires: [`text-field`, { "text-rotation-alignment": `map` }, { "symbol-placement": [`line`, `line-center`] }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-transform": { type: `enum`, values: { none: {}, uppercase: {}, lowercase: {} }, default: `none`, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-offset": { type: `array`, value: `number`, units: `ems`, length: 2, default: [0, 0], requires: [`text-field`, { "!": `text-radial-offset` }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "text-allow-overlap": { type: `boolean`, default: false, requires: [`text-field`, { "!": `text-overlap` }], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-overlap": { type: `enum`, values: { never: {}, always: {}, cooperative: {} }, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-ignore-placement": { type: `boolean`, default: false, requires: [`text-field`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-optional": { type: `boolean`, default: false, requires: [`text-field`, `icon-image`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "symbol-height-offset": { type: `number`, default: 0, units: `meters`, requires: [{ "symbol-placement": [`point`] }], expression: { interpolated: true, parameters: [`zoom`, `feature`] }, "property-type": `data-driven` }, "symbol-height-anchor": { type: `enum`, values: { ground: {}, absolute: {} }, default: `ground`, requires: [`symbol-height-offset`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_raster: { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, layout_hillshade: { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, "layout_color-relief": { visibility: { type: `enum`, values: { visible: {}, none: {} }, default: `visible`, expression: { interpolated: false, parameters: [`global-state`] }, "property-type": `data-constant` } }, filter: { type: `boolean`, expression: { interpolated: false, parameters: [`zoom`, `feature`, `pitch`, `bearing`, `distance-from-camera`] }, "property-type": `data-driven` }, filter_operator: { type: `enum`, values: { "==": {}, "!=": {}, ">": {}, ">=": {}, "<": {}, "<=": {}, in: {}, "!in": {}, all: {}, any: {}, none: {}, has: {}, "!has": {} } }, geometry_type: { type: `enum`, values: { Point: {}, LineString: {}, Polygon: {} } }, function: { expression: { type: `expression` }, stops: { type: `array`, value: `function_stop` }, base: { type: `number`, default: 1, minimum: 0 }, property: { type: `string`, default: `$zoom` }, type: { type: `enum`, values: { identity: {}, exponential: {}, interval: {}, categorical: {} }, default: `exponential` }, colorSpace: { type: `enum`, values: { rgb: {}, lab: {}, hcl: {}, oklch: {}, oklab: {} }, default: `rgb` }, default: { type: `*`, required: false } }, function_stop: { type: `array`, minimum: 0, maximum: 24, value: [`number`, `color`], length: 2 }, expression: { type: `array`, value: `expression_name`, minimum: 1 }, light: { anchor: { type: `enum`, default: `viewport`, values: { map: {}, viewport: {} }, "property-type": `data-constant`, transition: false, expression: { interpolated: false, parameters: [`zoom`] } }, position: { type: `array`, default: [1.15, 210, 30], length: 3, value: `number`, "property-type": `data-constant`, transition: true, expression: { interpolated: true, parameters: [`zoom`] } }, color: { type: `color`, "property-type": `data-constant`, default: `#ffffff`, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, intensity: { type: `number`, "property-type": `data-constant`, default: 0.5, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "shadow-intensity": { type: `number`, "property-type": `data-constant`, default: 0, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "ambient-color": { type: `color`, "property-type": `data-constant`, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "ambient-intensity": { type: `number`, "property-type": `data-constant`, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true } }, sky: { "sky-color": { type: `color`, "property-type": `data-constant`, default: `#88C6FC`, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "horizon-color": { type: `color`, "property-type": `data-constant`, default: `#ffffff`, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "fog-color": { type: `color`, "property-type": `data-constant`, default: `#ffffff`, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "fog-ground-blend": { type: `number`, "property-type": `data-constant`, default: 0.5, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "horizon-fog-blend": { type: `number`, "property-type": `data-constant`, default: 0.8, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "sky-horizon-blend": { type: `number`, "property-type": `data-constant`, default: 0.8, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true }, "atmosphere-blend": { type: `number`, "property-type": `data-constant`, default: 0.8, minimum: 0, maximum: 1, expression: { interpolated: true, parameters: [`zoom`] }, transition: true } }, terrain: { source: { type: `string`, required: true }, exaggeration: { type: `number`, minimum: 0, default: 1 } }, projection: { type: { type: `projectionDefinition`, default: `mercator`, "property-type": `data-constant`, transition: false, expression: { interpolated: true, parameters: [`zoom`] } } }, paint: [`paint_fill`, `paint_line`, `paint_circle`, `paint_heatmap`, `paint_fill-extrusion`, `paint_symbol`, `paint_raster`, `paint_hillshade`, `paint_color-relief`, `paint_background`], paint_fill: { "fill-antialias": { type: `boolean`, default: true, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-layer-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `global-state`] }, "property-type": `data-constant` }, "fill-layer-blend": { type: `enum`, values: { normal: {}, multiply: {}, color: {}, luminosity: {}, "plus-lighter": {}, screen: {}, overlay: {}, difference: {}, exclusion: {}, "soft-light": {}, "hard-light": {}, darken: {}, lighten: {}, "color-dodge": {}, "color-burn": {}, hue: {}, saturation: {} }, default: `normal`, "property-type": `constant`, transition: false }, "fill-color": { type: `color`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-outline-color": { type: `color`, transition: true, requires: [{ "!": `fill-pattern` }, { "fill-antialias": true }], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`fill-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-pattern": { type: `resolvedImage`, transition: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `cross-faded-data-driven` }, "fill-rounded-corner-distance": { type: `number`, default: 0, minimum: 0, units: `meters`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` } }, "paint_fill-extrusion": { "fill-extrusion-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-extrusion-color": { type: `color`, default: `#000000`, transition: true, requires: [{ "!": `fill-extrusion-pattern` }], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`, `elevation`] }, "property-type": `data-driven` }, "fill-extrusion-roof-color": { type: `color`, transition: true, requires: [{ "!": `fill-extrusion-pattern` }], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-extrusion-roof-height": { type: `number`, minimum: 0, units: `meters`, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-extrusion-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-extrusion-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`fill-extrusion-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-extrusion-pattern": { type: `resolvedImage`, transition: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `cross-faded-data-driven` }, "fill-extrusion-height": { type: `number`, default: 0, units: `meters`, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-extrusion-base": { type: `number`, default: 0, units: `meters`, transition: true, requires: [`fill-extrusion-height`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "fill-extrusion-vertical-gradient": { type: `boolean`, default: true, transition: false, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-extrusion-ambient-occlusion-wall-intensity": { type: `number`, default: 0, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-extrusion-ambient-occlusion-wall-radius": { type: `number`, default: 3, minimum: 0, units: `meters`, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-extrusion-ambient-occlusion-ground-intensity": { type: `number`, default: 0, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "fill-extrusion-ambient-occlusion-ground-radius": { type: `number`, default: 3, minimum: 0, units: `meters`, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_line: { "line-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-layer-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `global-state`] }, "property-type": `data-constant` }, "line-layer-blend": { type: `enum`, values: { normal: {}, multiply: {}, color: {}, luminosity: {}, "plus-lighter": {}, screen: {}, overlay: {}, difference: {}, exclusion: {}, "soft-light": {}, "hard-light": {}, darken: {}, lighten: {}, "color-dodge": {}, "color-burn": {}, hue: {}, saturation: {} }, default: `normal`, "property-type": `constant`, transition: false }, "line-color": { type: `color`, default: `#000000`, transition: true, requires: [{ "!": `line-pattern` }], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "line-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`line-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "line-width": { type: `number`, default: 1, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-gap-width": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-offset": { type: `number`, default: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-blur": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "line-dasharray": { type: `array`, value: `number`, minimum: 0, transition: true, units: `line widths`, requires: [{ "!": `line-pattern` }], expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `cross-faded-data-driven` }, "line-pattern": { type: `resolvedImage`, transition: true, expression: { interpolated: false, parameters: [`zoom`, `feature`] }, "property-type": `cross-faded-data-driven` }, "line-gradient": { type: `color`, transition: false, requires: [{ "!": `line-dasharray` }, { "!": `line-pattern` }, { source: `geojson`, has: { lineMetrics: true } }], expression: { interpolated: true, parameters: [`line-progress`] }, "property-type": `color-ramp` } }, paint_circle: { "circle-radius": { type: `number`, default: 5, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-color": { type: `color`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-blur": { type: `number`, default: 0, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "circle-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`circle-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "circle-pitch-scale": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "circle-pitch-alignment": { type: `enum`, values: { map: {}, viewport: {} }, default: `viewport`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "circle-stroke-width": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-stroke-color": { type: `color`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "circle-stroke-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` } }, paint_heatmap: { "heatmap-radius": { type: `number`, default: 30, minimum: 1, transition: true, units: `pixels`, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "heatmap-weight": { type: `number`, default: 1, minimum: 0, transition: false, expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "heatmap-intensity": { type: `number`, default: 1, minimum: 0, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "heatmap-color": { type: `color`, default: [`interpolate`, [`linear`], [`heatmap-density`], 0, `rgba(0, 0, 255, 0)`, 0.1, `royalblue`, 0.3, `cyan`, 0.5, `lime`, 0.7, `yellow`, 1, `red`], transition: false, expression: { interpolated: true, parameters: [`heatmap-density`] }, "property-type": `color-ramp` }, "heatmap-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_symbol: { "icon-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-color": { type: `color`, default: `#000000`, transition: true, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-halo-color": { type: `color`, default: `rgba(0, 0, 0, 0)`, transition: true, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-halo-width": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-halo-blur": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "icon-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, requires: [`icon-image`], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "icon-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`icon-image`, `icon-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-color": { type: `color`, default: `#000000`, transition: true, overridable: true, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-halo-color": { type: `color`, default: `rgba(0, 0, 0, 0)`, transition: true, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-halo-width": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-halo-blur": { type: `number`, default: 0, minimum: 0, transition: true, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`, `feature`, `feature-state`] }, "property-type": `data-driven` }, "text-translate": { type: `array`, value: `number`, length: 2, default: [0, 0], transition: true, units: `pixels`, requires: [`text-field`], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "text-translate-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `map`, requires: [`text-field`, `text-translate`], expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_raster: { "raster-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-layer-blend": { type: `enum`, values: { normal: {}, multiply: {}, color: {}, luminosity: {}, "plus-lighter": {}, screen: {}, overlay: {}, difference: {}, exclusion: {}, "soft-light": {}, "hard-light": {}, darken: {}, lighten: {}, "color-dodge": {}, "color-burn": {}, hue: {}, saturation: {} }, default: `normal`, "property-type": `constant`, transition: false }, "raster-hue-rotate": { type: `number`, default: 0, period: 360, transition: true, units: `degrees`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-brightness-min": { type: `number`, default: 0, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-brightness-max": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-saturation": { type: `number`, default: 0, minimum: -1, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-contrast": { type: `number`, default: 0, minimum: -1, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, resampling: { type: `enum`, values: { linear: {}, nearest: {} }, default: `linear`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-resampling": { type: `enum`, values: { linear: {}, nearest: {} }, default: `linear`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "raster-fade-duration": { type: `number`, default: 300, minimum: 0, transition: false, units: `milliseconds`, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_hillshade: { "hillshade-illumination-direction": { type: `numberArray`, default: 335, minimum: 0, maximum: 360, transition: false, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-illumination-altitude": { type: `numberArray`, default: 45, minimum: 0, maximum: 90, transition: false, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-illumination-anchor": { type: `enum`, values: { map: {}, viewport: {} }, default: `viewport`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-exaggeration": { type: `number`, default: 0.5, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-shadow-color": { type: `colorArray`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-highlight-color": { type: `colorArray`, default: `#FFFFFF`, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-accent-color": { type: `color`, default: `#000000`, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "hillshade-method": { type: `enum`, values: { standard: {}, basic: {}, combined: {}, igor: {}, multidirectional: {} }, default: `standard`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` }, resampling: { type: `enum`, values: { linear: {}, nearest: {} }, default: `linear`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` } }, "paint_color-relief": { "color-relief-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "color-relief-color": { type: `color`, transition: false, expression: { interpolated: true, parameters: [`elevation`] }, "property-type": `color-ramp` }, resampling: { type: `enum`, values: { linear: {}, nearest: {} }, default: `linear`, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `data-constant` } }, paint_background: { "background-color": { type: `color`, default: `#000000`, transition: true, requires: [{ "!": `background-pattern` }], expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` }, "background-pattern": { type: `resolvedImage`, transition: true, expression: { interpolated: false, parameters: [`zoom`] }, "property-type": `cross-faded` }, "background-opacity": { type: `number`, default: 1, minimum: 0, maximum: 1, transition: true, expression: { interpolated: true, parameters: [`zoom`] }, "property-type": `data-constant` } }, transition: { duration: { type: `number`, default: 300, minimum: 0, units: `milliseconds` }, delay: { type: `number`, default: 0, minimum: 0, units: `milliseconds` } }, "property-type": { "data-driven": { type: `property-type` }, "cross-faded": { type: `property-type` }, "cross-faded-data-driven": { type: `property-type` }, "color-ramp": { type: `property-type` }, "data-constant": { type: `property-type` }, constant: { type: `property-type` } }, promoteId: { "*": { type: `string` } }, interpolation: { type: `array`, value: `interpolation_name`, minimum: 1 }, interpolation_name: { type: `enum`, values: { linear: { syntax: { overloads: [{ parameters: [], "output-type": `interpolation` }], parameters: [] } }, exponential: { syntax: { overloads: [{ parameters: [`base`], "output-type": `interpolation` }], parameters: [{ name: `base`, type: `number literal` }] } }, "cubic-bezier": { syntax: { overloads: [{ parameters: [`x1`, `y1`, `x2`, `y2`], "output-type": `interpolation` }], parameters: [{ name: `x1`, type: `number literal` }, { name: `y1`, type: `number literal` }, { name: `x2`, type: `number literal` }, { name: `y2`, type: `number literal` }] } } } } }, Te = [`type`, `source`, `source-layer`, `minzoom`, `maxzoom`, `filter`, `layout`];
  var Ee = class extends Error {
    constructor(e3, t3) {
      super(t3), this.message = t3, this.key = e3;
    }
  }, De = class e3 {
    constructor(e5, t3 = []) {
      this.parent = e5, this.bindings = new Map(t3);
    }
    concat(t3) {
      return new e3(this, t3);
    }
    get(e5) {
      if (this.bindings.has(e5)) return this.bindings.get(e5);
      if (this.parent) return this.parent.get(e5);
      throw Error(`${e5} not found in scope.`);
    }
    has(e5) {
      return this.bindings.has(e5) ? true : this.parent ? this.parent.has(e5) : false;
    }
  };
  const Oe = { kind: `null` }, P = { kind: `number` }, F = { kind: `string` }, I = { kind: `boolean` }, ke = { kind: `color` }, Ae = { kind: `projectionDefinition` }, je = { kind: `object` }, L = { kind: `value` }, Me = { kind: `error` }, Ne = { kind: `collator` }, Pe = { kind: `formatted` }, Fe = { kind: `padding` }, Ie = { kind: `colorArray` }, Le = { kind: `numberArray` }, Re = { kind: `resolvedImage` }, ze = { kind: `variableAnchorOffsetCollection` };
  function Be(e3, t3) {
    return { kind: `array`, itemType: e3, N: t3 };
  }
  function R(e3) {
    if (e3.kind === `array`) {
      let t3 = R(e3.itemType);
      return typeof e3.N == `number` ? `array<${t3}, ${e3.N}>` : e3.itemType.kind === `value` ? `array` : `array<${t3}>`;
    }
    return e3.kind;
  }
  const Ve = [Oe, P, F, I, ke, Ae, Pe, je, Be(L), Fe, Le, Ie, Re, ze];
  function He(e3, t3) {
    if (t3.kind === `error`) return null;
    if (e3.kind === `array`) {
      if (t3.kind === `array` && (t3.N === 0 && t3.itemType.kind === `value` || !He(e3.itemType, t3.itemType)) && (typeof e3.N != `number` || e3.N === t3.N)) return null;
    } else if (e3.kind === t3.kind) return null;
    else if (e3.kind === `value`) {
      for (let e5 of Ve) if (!He(e5, t3)) return null;
    }
    return `Expected ${R(e3)} but found ${R(t3)} instead.`;
  }
  function Ue(e3, t3) {
    return t3.some((t5) => t5.kind === e3.kind);
  }
  function We(e3, t3) {
    return t3.some((t5) => t5 === `null` ? e3 === null : t5 === `array` ? Array.isArray(e3) : t5 === `object` ? e3 && !Array.isArray(e3) && typeof e3 == `object` : t5 === typeof e3);
  }
  function z(e3, t3) {
    return e3.kind === `array` && t3.kind === `array` ? e3.itemType.kind === t3.itemType.kind && typeof e3.N == `number` : e3.kind === t3.kind;
  }
  const Ge = 0.96422, Ke = 0.82521, qe = 4 / 29, Je = 6 / 29, Ye = 3 * Je * Je, Xe = Math.PI / 180, Ze = 180 / Math.PI;
  function Qe(e3) {
    return e3 %= 360, e3 < 0 && (e3 += 360), e3;
  }
  function $e([e3, t3, n3, r3]) {
    e3 = et(e3), t3 = et(t3), n3 = et(n3);
    let i3, a3, o3 = tt(0.2225045 * e3 + 0.7168786 * t3 + 0.0606169 * n3);
    return e3 === t3 && t3 === n3 ? i3 = a3 = o3 : (i3 = tt((0.4360747 * e3 + 0.3850649 * t3 + 0.1430804 * n3) / Ge), a3 = tt((0.0139322 * e3 + 0.0971045 * t3 + 0.7141733 * n3) / Ke)), [116 * o3 - 16, 500 * (i3 - o3), 200 * (o3 - a3), r3];
  }
  function et(e3) {
    let t3 = Math.abs(e3);
    return t3 <= 0.04045 ? e3 / 12.92 : Math.sign(e3) * ((t3 + 0.055) / 1.055) ** 2.4;
  }
  function tt(e3) {
    return e3 > 0.008856451679035631 ? e3 ** (1 / 3) : e3 / Ye + qe;
  }
  function nt([e3, t3, n3, r3]) {
    let i3 = (e3 + 16) / 116, a3 = isNaN(t3) ? i3 : i3 + t3 / 500, o3 = isNaN(n3) ? i3 : i3 - n3 / 200;
    return i3 = +it(i3), a3 = Ge * it(a3), o3 = Ke * it(o3), [rt(3.1338561 * a3 - 1.6168667 * i3 - 0.4906146 * o3), rt(-0.9787684 * a3 + 1.9161415 * i3 + 0.033454 * o3), rt(0.0719453 * a3 - 0.2289914 * i3 + 1.4052427 * o3), r3];
  }
  function rt(e3) {
    let t3 = Math.abs(e3);
    return t3 <= 304e-5 ? 12.92 * e3 : Math.sign(e3) * (1.055 * t3 ** (1 / 2.4) - 0.055);
  }
  function it(e3) {
    return e3 > Je ? e3 * e3 * e3 : Ye * (e3 - qe);
  }
  function at(e3) {
    let [t3, n3, r3, i3] = $e(e3), a3 = Math.sqrt(n3 * n3 + r3 * r3);
    return [Math.round(a3 * 1e4) ? Qe(Math.atan2(r3, n3) * Ze) : NaN, a3, t3, i3];
  }
  function ot([e3, t3, n3, r3]) {
    return e3 = isNaN(e3) ? 0 : e3 * Xe, nt([n3, Math.cos(e3) * t3, Math.sin(e3) * t3, r3]);
  }
  function st([e3, t3, n3, r3]) {
    e3 = Qe(e3), t3 /= 100, n3 /= 100;
    function i3(r4) {
      let i4 = (r4 + e3 / 30) % 12, a3 = t3 * Math.min(n3, 1 - n3);
      return n3 - a3 * Math.max(-1, Math.min(i4 - 3, 9 - i4, 1));
    }
    return [i3(0), i3(8), i3(4), r3];
  }
  const ct = [[506752 / 1228815, 87881 / 245763, 12673 / 70218], [87098 / 409605, 175762 / 245763, 12673 / 175545], [7918 / 409605, 87881 / 737289, 1001167 / 1053270]], lt = [[12831 / 3959, -329 / 214, -1974 / 3959], [-851781 / 878810, 1648619 / 878810, 36519 / 878810], [705 / 12673, -2585 / 12673, 705 / 667]], ut = [[0.819022437996703, 0.3619062600528904, -0.1288737815209879], [0.0329836539323885, 0.9292868615863434, 0.0361446663506424], [0.0481771893596242, 0.2642395317527308, 0.6335478284694309]], dt = [[0.210454268309314, 0.7936177747023054, -0.0040720430116193], [1.9779985324311684, -2.42859224204858, 0.450593709617411], [0.0259040424655478, 0.7827717124575296, -0.8086757549230774]], ft = [[1, 0.3963377773761749, 0.2158037573099136], [1, -0.1055613458156586, -0.0638541728258133], [1, -0.0894841775298119, -1.2914855480194092]], pt = [[1.2268798758459243, -0.5578149944602171, 0.2813910456659647], [-0.0405757452148008, 1.112286803280317, -0.0717110580655164], [-0.0763729366746601, -0.4214933324022432, 1.5869240198367816]];
  function mt(e3, [t3, n3, r3]) {
    return [e3[0][0] * t3 + e3[0][1] * n3 + e3[0][2] * r3, e3[1][0] * t3 + e3[1][1] * n3 + e3[1][2] * r3, e3[2][0] * t3 + e3[2][1] * n3 + e3[2][2] * r3];
  }
  function ht(e3) {
    let t3 = Math.abs(e3);
    return t3 > 31308e-7 ? Math.sign(e3) * (1.055 * t3 ** (1 / 2.4) - 0.055) : 12.92 * e3;
  }
  function gt([e3, t3, n3]) {
    let [r3, i3, a3] = mt(ut, mt(ct, [et(e3), et(t3), et(n3)]));
    return mt(dt, [Math.cbrt(r3), Math.cbrt(i3), Math.cbrt(a3)]);
  }
  function _t(e3) {
    let [t3, n3, r3] = mt(ft, e3), [i3, a3, o3] = mt(lt, mt(pt, [t3 * t3 * t3, n3 * n3 * n3, r3 * r3 * r3]));
    return [ht(i3), ht(a3), ht(o3)];
  }
  function vt([e3, t3, n3, r3]) {
    let [i3, a3, o3] = gt([e3, t3, n3]);
    return [i3, a3, o3, r3];
  }
  function yt([e3, t3, n3, r3]) {
    let [i3, a3, o3] = gt([e3, t3, n3]), s3 = Math.sqrt(a3 * a3 + o3 * o3);
    return s3 <= 4e-6 ? [i3, 0, NaN, r3] : [i3, s3, Qe(Math.atan2(o3, a3) * Ze), r3];
  }
  function bt([e3, t3, n3, r3]) {
    let i3 = isNaN(n3) ? 0 : n3 * Xe, a3 = Math.min(t3, 1e6), [o3, s3, c3] = _t([e3, a3 * Math.cos(i3), a3 * Math.sin(i3)]);
    return [o3, s3, c3, r3];
  }
  function xt([e3, t3, n3, r3]) {
    return bt([e3, Math.hypot(t3, n3), Math.atan2(n3, t3) * Ze, r3]);
  }
  const St = [[608311 / 1250200, 189793 / 714400, 198249 / 1000160], [35783 / 156275, 247089 / 357200, 198249 / 2500400], [0, 32229 / 714400, 5220557 / 5000800]], Ct = [[446124 / 178915, -333277 / 357830, -72051 / 178915], [-14852 / 17905, 63121 / 35810, 423 / 17905], [11844 / 330415, -50337 / 660830, 316169 / 330415]];
  function wt([e3, t3, n3, r3]) {
    let [i3, a3, o3] = [e3, t3, n3].map((e5) => et(Math.min(Math.max(e5, -1e6), 1e6))), [s3, c3, l3] = mt(lt, mt(St, [i3, a3, o3])).map(ht);
    return [s3, c3, l3, r3];
  }
  function Tt([e3, t3, n3, r3]) {
    let [i3, a3, o3] = mt(Ct, mt(ct, [et(e3), et(t3), et(n3)])).map((e5) => Math.min(Math.max(ht(e5), 0), 1));
    return [i3, a3, o3, r3];
  }
  const Et = Object.hasOwn || function(e3, t3) {
    return Object.prototype.hasOwnProperty.call(e3, t3);
  };
  function Dt(e3, t3) {
    return Et(e3, t3) ? e3[t3] : void 0;
  }
  function Ot(e3) {
    if (e3 = e3.toLowerCase().trim(), e3 === `transparent`) return [0, 0, 0, 0];
    let t3 = Dt(Rt, e3);
    if (t3) {
      let [e5, n4, r4] = t3;
      return [e5 / 255, n4 / 255, r4 / 255, 1];
    }
    if (e3.startsWith(`#`) && /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(e3)) {
      let t5 = e3.length < 6 ? 1 : 2, n4 = 1;
      return [Pt(e3.slice(n4, n4 += t5)), Pt(e3.slice(n4, n4 += t5)), Pt(e3.slice(n4, n4 += t5)), Pt(e3.slice(n4, n4 + t5) || `ff`)];
    }
    if (e3.startsWith(`rgb`)) {
      let t5 = e3.match(/^rgba?\(\s*([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s+|\s*(,)\s*)([\de.+-]+)(%)?(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
      if (t5) {
        let [e5, n4, r4, i4, a4, o3, s3, c3, l3, u, d3, f3] = t5, p3 = [i4 || ` `, s3 || ` `, u].join(``);
        if (p3 === `  ` || p3 === `  /` || p3 === `,,` || p3 === `,,,`) {
          let e6 = [r4, o3, l3].join(``), t6 = e6 === `%%%` ? 100 : e6 === `` ? 255 : 0;
          if (t6) {
            let e7 = [It(+n4 / t6, 0, 1), It(+a4 / t6, 0, 1), It(+c3 / t6, 0, 1), d3 ? Ft(+d3, f3) : 1];
            if (Lt(e7)) return e7;
          }
        }
        return;
      }
    }
    let n3 = e3.match(/^hsla?\(\s*([\de.+-]+)(?:deg)?(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s+|\s*(,)\s*)([\de.+-]+)%(?:\s*([,\/])\s*([\de.+-]+)(%)?)?\s*\)$/);
    if (n3) {
      let [e5, t5, r4, i4, a4, o3, s3, c3, l3] = n3, u = [r4 || ` `, a4 || ` `, s3].join(``);
      if (u === `  ` || u === `  /` || u === `,,` || u === `,,,`) {
        let e6 = [+t5, It(+i4, 0, 100), It(+o3, 0, 100), c3 ? Ft(+c3, l3) : 1];
        if (Lt(e6)) return st(e6);
      }
    }
    let r3 = e3.match(At);
    if (r3) {
      let [, e5, t5, n4, i4] = r3, a4 = [B(e5, 1), B(t5, 0.4), B(n4, 1), i4 === void 0 ? 1 : B(i4, 1)];
      if (a4.every(Number.isFinite)) return bt([It(a4[0], 0, 1), Math.max(a4[1], 0), a4[2] % 360, It(a4[3], 0, 1)]);
    }
    let i3 = e3.match(jt);
    if (i3) {
      let [, e5, t5, n4, r4] = i3, a4 = [B(e5, 1), B(t5, 0.4), B(n4, 0.4), r4 === void 0 ? 1 : B(r4, 1)];
      if (a4.every(Number.isFinite)) return xt([It(a4[0], 0, 1), a4[1], a4[2], It(a4[3], 0, 1)]);
    }
    let a3 = e3.match(Mt);
    if (a3) {
      let [, e5, t5, n4, r4] = a3, i4 = [B(e5, 1), B(t5, 1), B(n4, 1), r4 === void 0 ? 1 : B(r4, 1)];
      if (i4.every(Number.isFinite)) return wt([i4[0], i4[1], i4[2], It(i4[3], 0, 1)]);
    }
  }
  const kt = `[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:e[+-]?\\d+)?`, At = RegExp(`^oklch\\(\\s*(none|${kt}%?)\\s+(none|${kt}%?)\\s+(none|${kt}(?:deg|grad|rad|turn)?)\\s*(?:\\/\\s*(none|${kt}%?)\\s*)?\\)$`), jt = RegExp(`^oklab\\(\\s*(none|${kt}%?)\\s+(none|${kt}%?)\\s+(none|${kt}%?)\\s*(?:\\/\\s*(none|${kt}%?)\\s*)?\\)$`), Mt = RegExp(`^color\\(\\s*display-p3\\s+(none|${kt}%?)\\s+(none|${kt}%?)\\s+(none|${kt}%?)\\s*(?:\\/\\s*(none|${kt}%?)\\s*)?\\)$`), Nt = { deg: 1, grad: 0.9, rad: 180 / Math.PI, turn: 360 };
  function B(e3, t3) {
    if (e3 === `none`) return 0;
    let [, n3, r3] = e3.match(/^(.+?)(%|[a-z]+)?$/);
    return r3 === `%` ? n3 / 100 * t3 : r3 ? +n3 % (360 / Nt[r3]) * Nt[r3] : +n3;
  }
  function Pt(e3) {
    return parseInt(e3.padEnd(2, e3), 16) / 255;
  }
  function Ft(e3, t3) {
    return It(t3 ? e3 / 100 : e3, 0, 1);
  }
  function It(e3, t3, n3) {
    return Math.min(Math.max(t3, e3), n3);
  }
  function Lt(e3) {
    return !e3.some(Number.isNaN);
  }
  const Rt = { aliceblue: [240, 248, 255], antiquewhite: [250, 235, 215], aqua: [0, 255, 255], aquamarine: [127, 255, 212], azure: [240, 255, 255], beige: [245, 245, 220], bisque: [255, 228, 196], black: [0, 0, 0], blanchedalmond: [255, 235, 205], blue: [0, 0, 255], blueviolet: [138, 43, 226], brown: [165, 42, 42], burlywood: [222, 184, 135], cadetblue: [95, 158, 160], chartreuse: [127, 255, 0], chocolate: [210, 105, 30], coral: [255, 127, 80], cornflowerblue: [100, 149, 237], cornsilk: [255, 248, 220], crimson: [220, 20, 60], cyan: [0, 255, 255], darkblue: [0, 0, 139], darkcyan: [0, 139, 139], darkgoldenrod: [184, 134, 11], darkgray: [169, 169, 169], darkgreen: [0, 100, 0], darkgrey: [169, 169, 169], darkkhaki: [189, 183, 107], darkmagenta: [139, 0, 139], darkolivegreen: [85, 107, 47], darkorange: [255, 140, 0], darkorchid: [153, 50, 204], darkred: [139, 0, 0], darksalmon: [233, 150, 122], darkseagreen: [143, 188, 143], darkslateblue: [72, 61, 139], darkslategray: [47, 79, 79], darkslategrey: [47, 79, 79], darkturquoise: [0, 206, 209], darkviolet: [148, 0, 211], deeppink: [255, 20, 147], deepskyblue: [0, 191, 255], dimgray: [105, 105, 105], dimgrey: [105, 105, 105], dodgerblue: [30, 144, 255], firebrick: [178, 34, 34], floralwhite: [255, 250, 240], forestgreen: [34, 139, 34], fuchsia: [255, 0, 255], gainsboro: [220, 220, 220], ghostwhite: [248, 248, 255], gold: [255, 215, 0], goldenrod: [218, 165, 32], gray: [128, 128, 128], green: [0, 128, 0], greenyellow: [173, 255, 47], grey: [128, 128, 128], honeydew: [240, 255, 240], hotpink: [255, 105, 180], indianred: [205, 92, 92], indigo: [75, 0, 130], ivory: [255, 255, 240], khaki: [240, 230, 140], lavender: [230, 230, 250], lavenderblush: [255, 240, 245], lawngreen: [124, 252, 0], lemonchiffon: [255, 250, 205], lightblue: [173, 216, 230], lightcoral: [240, 128, 128], lightcyan: [224, 255, 255], lightgoldenrodyellow: [250, 250, 210], lightgray: [211, 211, 211], lightgreen: [144, 238, 144], lightgrey: [211, 211, 211], lightpink: [255, 182, 193], lightsalmon: [255, 160, 122], lightseagreen: [32, 178, 170], lightskyblue: [135, 206, 250], lightslategray: [119, 136, 153], lightslategrey: [119, 136, 153], lightsteelblue: [176, 196, 222], lightyellow: [255, 255, 224], lime: [0, 255, 0], limegreen: [50, 205, 50], linen: [250, 240, 230], magenta: [255, 0, 255], maroon: [128, 0, 0], mediumaquamarine: [102, 205, 170], mediumblue: [0, 0, 205], mediumorchid: [186, 85, 211], mediumpurple: [147, 112, 219], mediumseagreen: [60, 179, 113], mediumslateblue: [123, 104, 238], mediumspringgreen: [0, 250, 154], mediumturquoise: [72, 209, 204], mediumvioletred: [199, 21, 133], midnightblue: [25, 25, 112], mintcream: [245, 255, 250], mistyrose: [255, 228, 225], moccasin: [255, 228, 181], navajowhite: [255, 222, 173], navy: [0, 0, 128], oldlace: [253, 245, 230], olive: [128, 128, 0], olivedrab: [107, 142, 35], orange: [255, 165, 0], orangered: [255, 69, 0], orchid: [218, 112, 214], palegoldenrod: [238, 232, 170], palegreen: [152, 251, 152], paleturquoise: [175, 238, 238], palevioletred: [219, 112, 147], papayawhip: [255, 239, 213], peachpuff: [255, 218, 185], peru: [205, 133, 63], pink: [255, 192, 203], plum: [221, 160, 221], powderblue: [176, 224, 230], purple: [128, 0, 128], rebeccapurple: [102, 51, 153], red: [255, 0, 0], rosybrown: [188, 143, 143], royalblue: [65, 105, 225], saddlebrown: [139, 69, 19], salmon: [250, 128, 114], sandybrown: [244, 164, 96], seagreen: [46, 139, 87], seashell: [255, 245, 238], sienna: [160, 82, 45], silver: [192, 192, 192], skyblue: [135, 206, 235], slateblue: [106, 90, 205], slategray: [112, 128, 144], slategrey: [112, 128, 144], snow: [255, 250, 250], springgreen: [0, 255, 127], steelblue: [70, 130, 180], tan: [210, 180, 140], teal: [0, 128, 128], thistle: [216, 191, 216], tomato: [255, 99, 71], turquoise: [64, 224, 208], violet: [238, 130, 238], wheat: [245, 222, 179], white: [255, 255, 255], whitesmoke: [245, 245, 245], yellow: [255, 255, 0], yellowgreen: [154, 205, 50] };
  function zt(e3, t3, n3) {
    return e3 + n3 * (t3 - e3);
  }
  function Bt(e3, t3, n3) {
    return e3.map((e5, r3) => zt(e5, t3[r3], n3));
  }
  function Vt(e3) {
    return e3 === `rgb` || e3 === `hcl` || e3 === `lab` || e3 === `oklch` || e3 === `oklab`;
  }
  var V = (_a2 = class {
    constructor(e3, t3, n3, r3 = 1, i3 = true) {
      !i3 && (Math.min(e3, t3, n3) < 0 || Math.max(e3, t3, n3) > 1) && (this.overwriteGetter(`unclippedRgb`, [e3, t3, n3, r3]), e3 = Math.min(Math.max(e3, 0), 1), t3 = Math.min(Math.max(t3, 0), 1), n3 = Math.min(Math.max(n3, 0), 1)), this.r = e3, this.g = t3, this.b = n3, this.a = r3, i3 || (this.r *= r3, this.g *= r3, this.b *= r3, r3 || this.overwriteGetter(`rgb`, [e3, t3, n3, r3]));
    }
    static parse(t3) {
      if (t3 instanceof _a2) return t3;
      if (typeof t3 != `string`) return;
      let n3 = Ot(t3);
      if (n3) return new _a2(...n3, false);
    }
    get rgb() {
      let { r: e3, g: t3, b: n3, a: r3 } = this, i3 = r3 || 1 / 0;
      return this.overwriteGetter(`rgb`, [e3 / i3, t3 / i3, n3 / i3, r3]);
    }
    get hcl() {
      return this.overwriteGetter(`hcl`, at(this.unclippedRgb));
    }
    get lab() {
      return this.overwriteGetter(`lab`, $e(this.unclippedRgb));
    }
    get oklch() {
      return this.overwriteGetter(`oklch`, yt(this.unclippedRgb));
    }
    get oklab() {
      return this.overwriteGetter(`oklab`, vt(this.unclippedRgb));
    }
    get displayP3() {
      return this.overwriteGetter(`displayP3`, Tt(this.unclippedRgb));
    }
    get unclippedRgb() {
      return this.rgb;
    }
    overwriteGetter(e3, t3) {
      return Object.defineProperty(this, e3, { value: t3 }), t3;
    }
    toString() {
      let [e3, t3, n3, r3] = this.rgb;
      return `rgba(${[e3, t3, n3].map((e5) => Math.round(e5 * 255)).join(`,`)},${r3})`;
    }
    static interpolate(t3, n3, r3, i3 = `rgb`) {
      switch (i3) {
        case `rgb`: {
          let [i4, a3, o3, s3] = Bt(t3.unclippedRgb, n3.unclippedRgb, r3);
          return new _a2(i4, a3, o3, s3, false);
        }
        case `hcl`: {
          let [i4, a3, o3, s3] = t3.hcl, [c3, l3, u, d3] = n3.hcl, f3, p3;
          if (!isNaN(i4) && !isNaN(c3)) {
            let e3 = c3 - i4;
            c3 > i4 && e3 > 180 ? e3 -= 360 : c3 < i4 && i4 - c3 > 180 && (e3 += 360), f3 = i4 + r3 * e3;
          } else isNaN(i4) ? isNaN(c3) ? f3 = NaN : (f3 = c3, (o3 === 1 || o3 === 0) && (p3 = l3)) : (f3 = i4, (u === 1 || u === 0) && (p3 = a3));
          let [m3, h3, g3, _3] = ot([f3, p3 ?? zt(a3, l3, r3), zt(o3, u, r3), zt(s3, d3, r3)]);
          return new _a2(m3, h3, g3, _3, false);
        }
        case `lab`: {
          let [i4, a3, o3, s3] = nt(Bt(t3.lab, n3.lab, r3));
          return new _a2(i4, a3, o3, s3, false);
        }
        case `oklch`: {
          let [i4, a3, o3, s3] = t3.oklch, [c3, l3, u, d3] = n3.oklch, f3 = isNaN(o3) ? u : o3, p3 = isNaN(u) ? o3 : u;
          p3 - f3 > 180 ? f3 += 360 : p3 - f3 < -180 && (p3 += 360);
          let m3 = zt(s3, d3, r3), h3 = m3 === 0 ? 1 : m3, [g3, _3, v3] = bt([zt(i4 * s3, c3 * d3, r3) / h3, zt(a3 * s3, l3 * d3, r3) / h3, zt(f3, p3, r3), m3]);
          return new _a2(g3, _3, v3, m3, false);
        }
        case `oklab`: {
          let [i4, a3, o3, s3] = t3.oklab, [c3, l3, u, d3] = n3.oklab, f3 = zt(s3, d3, r3), p3 = f3 === 0 ? 1 : f3, [m3, h3, g3] = xt([zt(i4 * s3, c3 * d3, r3) / p3, zt(a3 * s3, l3 * d3, r3) / p3, zt(o3 * s3, u * d3, r3) / p3, f3]);
          return new _a2(m3, h3, g3, f3, false);
        }
      }
    }
  }, _a2.black = new _a2(0, 0, 0, 1), _a2.white = new _a2(1, 1, 1, 1), _a2.transparent = new _a2(0, 0, 0, 0), _a2.red = new _a2(1, 0, 0, 1), _a2), Ht = class {
    constructor(e3, t3, n3) {
      this.sensitivity = e3 ? t3 ? `variant` : `case` : t3 ? `accent` : `base`, this.locale = n3, this.collator = new Intl.Collator(this.locale ? this.locale : [], { sensitivity: this.sensitivity, usage: `search` });
    }
    compare(e3, t3) {
      return this.collator.compare(e3, t3);
    }
    resolvedLocale() {
      return new Intl.Collator(this.locale ? this.locale : []).resolvedOptions().locale;
    }
  };
  const Ut = [`bottom`, `center`, `top`];
  var Wt = class {
    constructor(e3, t3, n3, r3, i3, a3) {
      this.text = e3, this.image = t3, this.scale = n3, this.fontStack = r3, this.textColor = i3, this.verticalAlign = a3;
    }
  }, Gt = class e3 {
    constructor(e5) {
      this.sections = e5;
    }
    static fromString(t3) {
      return new e3([new Wt(t3, null, null, null, null, null)]);
    }
    isEmpty() {
      return this.sections.length === 0 || !this.sections.some((e5) => e5.text.length !== 0 || e5.image && e5.image.name.length !== 0);
    }
    static factory(t3) {
      return t3 instanceof e3 ? t3 : e3.fromString(t3);
    }
    toString() {
      return this.sections.length === 0 ? `` : this.sections.map((e5) => e5.text).join(``);
    }
  }, Kt = class e3 {
    constructor(e5) {
      this.values = e5.slice();
    }
    static parse(t3) {
      if (t3 instanceof e3) return t3;
      if (typeof t3 == `number`) return new e3([t3, t3, t3, t3]);
      if (Array.isArray(t3) && !(t3.length < 1 || t3.length > 4)) {
        for (let e5 of t3) if (typeof e5 != `number`) return;
        switch (t3.length) {
          case 1:
            t3 = [t3[0], t3[0], t3[0], t3[0]];
            break;
          case 2:
            t3 = [t3[0], t3[1], t3[0], t3[1]];
            break;
          case 3:
            t3 = [t3[0], t3[1], t3[2], t3[1]];
        }
        return new e3(t3);
      }
    }
    toString() {
      return JSON.stringify(this.values);
    }
    static interpolate(t3, n3, r3) {
      return new e3(Bt(t3.values, n3.values, r3));
    }
  }, qt = class e3 {
    constructor(e5) {
      this.values = e5.slice();
    }
    static parse(t3) {
      if (t3 instanceof e3) return t3;
      if (typeof t3 == `number`) return new e3([t3]);
      if (Array.isArray(t3)) {
        for (let e5 of t3) if (typeof e5 != `number`) return;
        return new e3(t3);
      }
    }
    toString() {
      return JSON.stringify(this.values);
    }
    static interpolate(t3, n3, r3) {
      return new e3(Bt(t3.values, n3.values, r3));
    }
  }, Jt = class e3 {
    constructor(e5) {
      this.values = e5.slice();
    }
    static parse(t3) {
      if (t3 instanceof e3) return t3;
      if (typeof t3 == `string`) {
        let n4 = V.parse(t3);
        return n4 ? new e3([n4]) : void 0;
      }
      if (!Array.isArray(t3)) return;
      let n3 = [];
      for (let e5 of t3) {
        if (typeof e5 != `string`) return;
        let t5 = V.parse(e5);
        if (!t5) return;
        n3.push(t5);
      }
      return new e3(n3);
    }
    toString() {
      return JSON.stringify(this.values);
    }
    static interpolate(t3, n3, r3, i3 = `rgb`) {
      let a3 = [];
      if (t3.values.length != n3.values.length) throw Error(`colorArray: Arrays have mismatched length (${t3.values.length} vs. ${n3.values.length}), cannot interpolate.`);
      for (let e5 = 0; e5 < t3.values.length; e5++) a3.push(V.interpolate(t3.values[e5], n3.values[e5], r3, i3));
      return new e3(a3);
    }
  }, H = class extends Error {
    constructor(e3, t3) {
      super(e3), this.name = `RuntimeError`, this.path = t3;
    }
    toJSON() {
      return this.message;
    }
  };
  const Yt = /* @__PURE__ */ new Set([`center`, `left`, `right`, `top`, `bottom`, `top-left`, `top-right`, `bottom-left`, `bottom-right`]);
  var Xt = class e3 {
    constructor(e5) {
      this.values = e5.slice();
    }
    static parse(t3) {
      if (t3 instanceof e3) return t3;
      if (!(!Array.isArray(t3) || t3.length < 1 || t3.length % 2 != 0)) {
        for (let e5 = 0; e5 < t3.length; e5 += 2) {
          let n3 = t3[e5], r3 = t3[e5 + 1];
          if (typeof n3 != `string` || !Yt.has(n3) || !Array.isArray(r3) || r3.length !== 2 || typeof r3[0] != `number` || typeof r3[1] != `number`) return;
        }
        return new e3(t3);
      }
    }
    toString() {
      return JSON.stringify(this.values);
    }
    static interpolate(t3, n3, r3, i3) {
      let a3 = t3.values, o3 = n3.values;
      if (a3.length !== o3.length) throw new H(`Cannot interpolate values of different length. from: ${t3.toString()}, to: ${n3.toString()}`, i3);
      let s3 = [];
      for (let e5 = 0; e5 < a3.length; e5 += 2) {
        if (a3[e5] !== o3[e5]) throw new H(`Cannot interpolate values containing mismatched anchors. from[${e5}]: ${a3[e5]}, to[${e5}]: ${o3[e5]}`, i3);
        s3.push(a3[e5]);
        let [t5, n4] = a3[e5 + 1], [c3, l3] = o3[e5 + 1];
        s3.push([zt(t5, c3, r3), zt(n4, l3, r3)]);
      }
      return new e3(s3);
    }
  }, Zt = class e3 {
    constructor(e5) {
      this.name = e5.name, this.available = e5.available;
    }
    toString() {
      return this.name;
    }
    static fromString(t3) {
      return t3 ? new e3({ name: t3, available: false }) : null;
    }
  }, Qt = class e3 {
    constructor(e5, t3, n3) {
      this.from = e5, this.to = t3, this.transition = n3;
    }
    toString() {
      return this.from === this.to && this.transition === 1 ? this.from : JSON.stringify([this.from, this.to, this.transition]);
    }
    static interpolate(t3, n3, r3) {
      return new e3(t3, n3, r3);
    }
    static parse(t3) {
      if (t3 instanceof e3) return t3;
      if (Array.isArray(t3) && t3.length === 3 && typeof t3[0] == `string` && typeof t3[1] == `string` && typeof t3[2] == `number`) return new e3(t3[0], t3[1], t3[2]);
      if (typeof t3 == `object` && typeof t3.from == `string` && typeof t3.to == `string` && typeof t3.transition == `number`) return new e3(t3.from, t3.to, t3.transition);
      if (typeof t3 == `string`) return new e3(t3, t3, 1);
    }
  };
  function $t(e3, t3, n3, r3) {
    return typeof e3 == `number` && e3 >= 0 && e3 <= 255 && typeof t3 == `number` && t3 >= 0 && t3 <= 255 && typeof n3 == `number` && n3 >= 0 && n3 <= 255 ? r3 === void 0 || typeof r3 == `number` && r3 >= 0 && r3 <= 1 ? null : `Invalid rgba value [${[e3, t3, n3, r3].join(`, `)}]: 'a' must be between 0 and 1.` : `Invalid rgba value [${(typeof r3 == `number` ? [e3, t3, n3, r3] : [e3, t3, n3]).join(`, `)}]: 'r', 'g', and 'b' must be between 0 and 255.`;
  }
  function en(e3) {
    if (e3 === null || typeof e3 == `string` || typeof e3 == `boolean` || typeof e3 == `number` || e3 instanceof Qt || e3 instanceof V || e3 instanceof Ht || e3 instanceof Gt || e3 instanceof Kt || e3 instanceof qt || e3 instanceof Jt || e3 instanceof Xt || e3 instanceof Zt) return true;
    if (Array.isArray(e3)) {
      for (let t3 of e3) if (!en(t3)) return false;
      return true;
    }
    if (typeof e3 == `object`) {
      for (let t3 in e3) if (!en(e3[t3])) return false;
      return true;
    }
    return false;
  }
  function U(e3) {
    if (e3 === null) return Oe;
    if (typeof e3 == `string`) return F;
    if (typeof e3 == `boolean`) return I;
    if (typeof e3 == `number`) return P;
    if (e3 instanceof V) return ke;
    if (e3 instanceof Qt) return Ae;
    if (e3 instanceof Ht) return Ne;
    if (e3 instanceof Gt) return Pe;
    if (e3 instanceof Kt) return Fe;
    if (e3 instanceof qt) return Le;
    if (e3 instanceof Jt) return Ie;
    if (e3 instanceof Xt) return ze;
    if (e3 instanceof Zt) return Re;
    if (Array.isArray(e3)) {
      let t3 = e3.length, n3;
      for (let t5 of e3) {
        let e5 = U(t5);
        if (!n3) n3 = e5;
        else if (n3 === e5) continue;
        else {
          n3 = L;
          break;
        }
      }
      return Be(n3 || L, t3);
    }
    return je;
  }
  function tn(e3) {
    let t3 = typeof e3;
    return e3 === null ? `` : t3 === `string` || t3 === `number` || t3 === `boolean` ? String(e3) : e3 instanceof V || e3 instanceof Qt || e3 instanceof Gt || e3 instanceof Kt || e3 instanceof qt || e3 instanceof Jt || e3 instanceof Xt || e3 instanceof Zt ? e3.toString() : JSON.stringify(e3);
  }
  var nn = class e3 {
    constructor(e5, t3) {
      this.type = e5, this.value = t3;
    }
    static parse(t3, n3) {
      if (t3.length !== 2) return n3.error(`'literal' expression requires exactly one argument, but found ${t3.length - 1} instead.`);
      if (!en(t3[1])) return n3.error(`invalid value of type "${typeof t3[1]}"`);
      let r3 = t3[1], i3 = U(r3), a3 = n3.expectedType;
      return i3.kind === `array` && i3.N === 0 && a3 && a3.kind === `array` && (typeof a3.N != `number` || a3.N === 0) && (i3 = a3), new e3(i3, r3);
    }
    evaluate() {
      return this.value;
    }
    eachChild() {
    }
    outputDefined() {
      return true;
    }
  };
  const rn = { string: F, number: P, boolean: I, object: je };
  var an = class e3 {
    constructor(e5, t3, n3) {
      this.type = e5, this.args = t3, this.key = n3;
    }
    static parse(t3, n3) {
      if (t3.length < 2) return n3.error(`Expected at least one argument.`);
      let r3 = 1, i3, a3 = t3[0];
      if (a3 === `array`) {
        let e5;
        if (t3.length > 2) {
          let i4 = t3[1];
          if (typeof i4 != `string` || !(i4 in rn) || i4 === `object`) return n3.error(`The item type argument of "array" must be one of string, number, boolean`, 1);
          e5 = rn[i4], r3++;
        } else e5 = L;
        let a4;
        if (t3.length > 3) {
          if (t3[2] !== null && (typeof t3[2] != `number` || t3[2] < 0 || t3[2] !== Math.floor(t3[2]))) return n3.error(`The length argument to "array" must be a positive integer literal`, 2);
          a4 = t3[2], r3++;
        }
        i3 = Be(e5, a4);
      } else {
        if (!rn[a3]) throw Error(`Types doesn't contain name = ${a3}`);
        i3 = rn[a3];
      }
      let o3 = [];
      for (; r3 < t3.length; r3++) {
        let e5 = n3.parse(t3[r3], r3, L);
        if (!e5) return null;
        o3.push(e5);
      }
      return new e3(i3, o3, n3.key);
    }
    evaluate(e5) {
      for (let t3 = 0; t3 < this.args.length; t3++) {
        let n3 = this.args[t3].evaluate(e5);
        if (!He(this.type, U(n3))) return n3;
        if (t3 === this.args.length - 1) throw new H(`Expected value to be of type ${R(this.type)}, but found ${R(U(n3))} instead.`, this.key);
      }
      throw Error();
    }
    eachChild(e5) {
      this.args.forEach(e5);
    }
    outputDefined() {
      return this.args.every((e5) => e5.outputDefined());
    }
  };
  const on = { "to-boolean": I, "to-color": ke, "to-number": P, "to-string": F };
  var sn = class e3 {
    constructor(e5, t3, n3) {
      this.type = e5, this.args = t3, this.key = n3;
    }
    static parse(t3, n3) {
      if (t3.length < 2) return n3.error(`Expected at least one argument.`);
      let r3 = t3[0];
      if (!on[r3]) throw Error(`Can't parse ${r3} as it is not part of the known types`);
      if ((r3 === `to-boolean` || r3 === `to-string`) && t3.length !== 2) return n3.error(`Expected one argument.`);
      let i3 = on[r3], a3 = [];
      for (let e5 = 1; e5 < t3.length; e5++) {
        let r4 = n3.parse(t3[e5], e5, L);
        if (!r4) return null;
        a3.push(r4);
      }
      return new e3(i3, a3, n3.key);
    }
    evaluate(e5) {
      switch (this.type.kind) {
        case `boolean`:
          return !!this.args[0].evaluate(e5);
        case `color`: {
          let t3, n3;
          for (let r3 of this.args) {
            if (t3 = r3.evaluate(e5), n3 = null, t3 instanceof V) return t3;
            if (typeof t3 == `string`) {
              let n4 = e5.parseColor(t3);
              if (n4) return n4;
            } else if (Array.isArray(t3) && (n3 = t3.length < 3 || t3.length > 4 ? `Invalid rgba value ${JSON.stringify(t3)}: expected an array containing either three or four numeric values.` : $t(t3[0], t3[1], t3[2], t3[3]), !n3)) return new V(t3[0] / 255, t3[1] / 255, t3[2] / 255, t3[3]);
          }
          throw new H(n3 || `Could not parse color from value '${typeof t3 == `string` ? t3 : JSON.stringify(t3)}'`, this.key);
        }
        case `padding`: {
          let t3;
          for (let n3 of this.args) {
            t3 = n3.evaluate(e5);
            let r3 = Kt.parse(t3);
            if (r3) return r3;
          }
          throw new H(`Could not parse padding from value '${typeof t3 == `string` ? t3 : JSON.stringify(t3)}'`, this.key);
        }
        case `numberArray`: {
          let t3;
          for (let n3 of this.args) {
            t3 = n3.evaluate(e5);
            let r3 = qt.parse(t3);
            if (r3) return r3;
          }
          throw new H(`Could not parse numberArray from value '${typeof t3 == `string` ? t3 : JSON.stringify(t3)}'`, this.key);
        }
        case `colorArray`: {
          let t3;
          for (let n3 of this.args) {
            t3 = n3.evaluate(e5);
            let r3 = Jt.parse(t3);
            if (r3) return r3;
          }
          throw new H(`Could not parse colorArray from value '${typeof t3 == `string` ? t3 : JSON.stringify(t3)}'`, this.key);
        }
        case `variableAnchorOffsetCollection`: {
          let t3;
          for (let n3 of this.args) {
            t3 = n3.evaluate(e5);
            let r3 = Xt.parse(t3);
            if (r3) return r3;
          }
          throw new H(`Could not parse variableAnchorOffsetCollection from value '${typeof t3 == `string` ? t3 : JSON.stringify(t3)}'`, this.key);
        }
        case `number`: {
          let t3 = null;
          for (let n3 of this.args) {
            if (t3 = n3.evaluate(e5), t3 === null) return 0;
            let r3 = Number(t3);
            if (!isNaN(r3)) return r3;
          }
          throw new H(`Could not convert ${JSON.stringify(t3)} to number.`, this.key);
        }
        case `formatted`:
          return Gt.fromString(tn(this.args[0].evaluate(e5)));
        case `resolvedImage`:
          return Zt.fromString(tn(this.args[0].evaluate(e5)));
        case `projectionDefinition`: {
          let t3 = this.args[0].evaluate(e5);
          if (Qt.parse(t3)) return t3;
          throw new H(`Could not parse projectionDefinition from value '${typeof t3 == `string` ? t3 : JSON.stringify(t3)}'`, this.key);
        }
        default:
          return tn(this.args[0].evaluate(e5));
      }
    }
    eachChild(e5) {
      this.args.forEach(e5);
    }
    outputDefined() {
      return this.args.every((e5) => e5.outputDefined());
    }
  };
  const cn = [`Unknown`, `Point`, `LineString`, `Polygon`];
  var ln = class {
    constructor() {
      this.globals = null, this.feature = null, this.featureState = null, this.formattedSection = null, this._parseColorCache = /* @__PURE__ */ new Map(), this.availableImages = null, this.canonical = null;
    }
    id() {
      return this.feature && `id` in this.feature ? this.feature.id : null;
    }
    geometryType() {
      return this.feature ? typeof this.feature.type == `number` ? cn[this.feature.type] : this.feature.type : null;
    }
    geometry() {
      return this.feature && `geometry` in this.feature ? this.feature.geometry : null;
    }
    canonicalID() {
      return this.canonical;
    }
    properties() {
      return this.feature && this.feature.properties || {};
    }
    parseColor(e3) {
      let t3 = this._parseColorCache.get(e3);
      return t3 || (t3 = V.parse(e3), this._parseColorCache.set(e3, t3)), t3;
    }
  }, un = class e3 {
    constructor(e5, t3, n3 = [], r3, i3 = new De(), a3 = []) {
      this.registry = e5, this.path = n3, this.key = n3.map((e6) => `[${e6}]`).join(``), this.scope = i3, this.errors = a3, this.expectedType = r3, this._isConstant = t3;
    }
    parse(e5, t3, n3, r3, i3 = {}) {
      return t3 == null ? this._parse(e5, i3) : this.concat(t3, n3, r3)._parse(e5, i3);
    }
    _parse(e5, t3) {
      (e5 === null || typeof e5 == `string` || typeof e5 == `boolean` || typeof e5 == `number`) && (e5 = [`literal`, e5]);
      let n3 = this.key;
      function r3(e6, t5, r4) {
        return r4 === `assert` ? new an(t5, [e6], n3) : r4 === `coerce` ? new sn(t5, [e6], n3) : e6;
      }
      if (Array.isArray(e5)) {
        if (e5.length === 0) return this.error(`Expected an array with at least one element. If you wanted a literal array, use ["literal", []].`);
        let n4 = e5[0];
        if (typeof n4 != `string`) return this.error(`Expression name must be a string, but found ${typeof n4} instead. If you wanted a literal array, use ["literal", [...]].`, 0), null;
        let i3 = Dt(this.registry, n4);
        if (i3) {
          let n5 = i3.parse(e5, this);
          if (!n5) return null;
          if (this.expectedType) {
            let e6 = this.expectedType, i4 = n5.type;
            if ((e6.kind === `string` || e6.kind === `number` || e6.kind === `boolean` || e6.kind === `object` || e6.kind === `array`) && i4.kind === `value`) n5 = r3(n5, e6, t3.typeAnnotation || `assert`);
            else if (e6.kind === `projectionDefinition` && [`string`, `array`, `value`].includes(i4.kind) || [`color`, `formatted`, `resolvedImage`].includes(e6.kind) && [`value`, `string`].includes(i4.kind) || [`padding`, `numberArray`].includes(e6.kind) && [`value`, `number`, `array`].includes(i4.kind) || e6.kind === `colorArray` && [`value`, `string`, `array`].includes(i4.kind) || e6.kind === `variableAnchorOffsetCollection` && [`value`, `array`].includes(i4.kind)) n5 = r3(n5, e6, t3.typeAnnotation || `coerce`);
            else if (this.checkSubtype(e6, i4)) return null;
          }
          if (!(n5 instanceof nn) && n5.type.kind !== `resolvedImage` && this._isConstant(n5)) {
            let e6 = new ln();
            try {
              n5 = new nn(n5.type, n5.evaluate(e6));
            } catch (e7) {
              return this.error(e7.message), null;
            }
          }
          return n5;
        }
        return this.error(`Unknown expression "${n4}". If you wanted a literal array, use ["literal", [...]].`, 0);
      }
      return e5 === void 0 ? this.error(`'undefined' value invalid. Use null instead.`) : typeof e5 == `object` ? this.error(`Bare objects invalid. Use ["literal", {...}] instead.`) : this.error(`Expected an array, but found ${typeof e5} instead.`);
    }
    concat(t3, n3, r3) {
      let i3 = typeof t3 == `number` ? this.path.concat(t3) : this.path, a3 = r3 ? this.scope.concat(r3) : this.scope;
      return new e3(this.registry, this._isConstant, i3, n3 || null, a3, this.errors);
    }
    error(e5, ...t3) {
      let n3 = `${this.key}${t3.map((e6) => `[${e6}]`).join(``)}`;
      this.errors.push(new Ee(n3, e5));
    }
    checkSubtype(e5, t3) {
      let n3 = He(e5, t3);
      return n3 && this.error(n3), n3;
    }
  }, dn = class e3 {
    constructor(e5, t3) {
      this.type = t3.type, this.bindings = [].concat(e5), this.result = t3;
    }
    evaluate(e5) {
      return this.result.evaluate(e5);
    }
    eachChild(e5) {
      for (let t3 of this.bindings) e5(t3[1]);
      e5(this.result);
    }
    static parse(t3, n3) {
      if (t3.length < 4) return n3.error(`Expected at least 3 arguments, but found ${t3.length - 1} instead.`);
      let r3 = [];
      for (let e5 = 1; e5 < t3.length - 1; e5 += 2) {
        let i4 = t3[e5];
        if (typeof i4 != `string`) return n3.error(`Expected string, but found ${typeof i4} instead.`, e5);
        if (/[^a-zA-Z0-9_]/.test(i4)) return n3.error(`Variable names must contain only alphanumeric characters or '_'.`, e5);
        let a3 = n3.parse(t3[e5 + 1], e5 + 1);
        if (!a3) return null;
        r3.push([i4, a3]);
      }
      let i3 = n3.parse(t3[t3.length - 1], t3.length - 1, n3.expectedType, r3);
      return i3 ? new e3(r3, i3) : null;
    }
    outputDefined() {
      return this.result.outputDefined();
    }
  }, fn = class e3 {
    constructor(e5, t3) {
      this.type = t3.type, this.name = e5, this.boundExpression = t3;
    }
    static parse(t3, n3) {
      if (t3.length !== 2 || typeof t3[1] != `string`) return n3.error(`'var' expression requires exactly one string literal argument.`);
      let r3 = t3[1];
      return n3.scope.has(r3) ? new e3(r3, n3.scope.get(r3)) : n3.error(`Unknown variable "${r3}". Make sure "${r3}" has been bound in an enclosing "let" expression before using it.`, 1);
    }
    evaluate(e5) {
      return this.boundExpression.evaluate(e5);
    }
    eachChild() {
    }
    outputDefined() {
      return false;
    }
  }, pn = class e3 {
    constructor(e5, t3, n3, r3) {
      this.type = e5, this.index = t3, this.input = n3, this.key = r3;
    }
    static parse(t3, n3) {
      if (t3.length !== 3) return n3.error(`Expected 2 arguments, but found ${t3.length - 1} instead.`);
      let r3 = n3.parse(t3[1], 1, P), i3 = n3.parse(t3[2], 2, Be(n3.expectedType || L));
      if (!r3 || !i3) return null;
      let a3 = i3.type;
      return new e3(a3.itemType, r3, i3, n3.key);
    }
    evaluate(e5) {
      let t3 = this.index.evaluate(e5), n3 = this.input.evaluate(e5);
      if (t3 < 0) throw new H(`Array index out of bounds: ${t3} < 0.`, this.key);
      if (t3 >= n3.length) throw new H(`Array index out of bounds: ${t3} > ${n3.length - 1}.`, this.key);
      if (t3 !== Math.floor(t3)) throw new H(`Array index must be an integer, but found ${t3} instead.`, this.key);
      return n3[t3];
    }
    eachChild(e5) {
      e5(this.index), e5(this.input);
    }
    outputDefined() {
      return false;
    }
  }, mn = class e3 {
    constructor(e5, t3, n3) {
      this.needle = e5, this.haystack = t3, this.key = n3, this.type = I;
    }
    static parse(t3, n3) {
      if (t3.length !== 3) return n3.error(`Expected 2 arguments, but found ${t3.length - 1} instead.`);
      let r3 = n3.parse(t3[1], 1, L), i3 = n3.parse(t3[2], 2, L);
      return !r3 || !i3 ? null : Ue(r3.type, [I, F, P, Oe, L]) ? new e3(r3, i3, n3.key) : n3.error(`Expected first argument to be of type boolean, string, number or null, but found ${R(r3.type)} instead`);
    }
    evaluate(e5) {
      let t3 = this.needle.evaluate(e5), n3 = this.haystack.evaluate(e5);
      if (!n3) return false;
      if (!We(t3, [`boolean`, `string`, `number`, `null`])) throw new H(`Expected first argument to be of type boolean, string, number or null, but found ${R(U(t3))} instead.`, this.key);
      if (!We(n3, [`string`, `array`])) throw new H(`Expected second argument to be of type array or string, but found ${R(U(n3))} instead.`, this.key);
      return n3.indexOf(t3) >= 0;
    }
    eachChild(e5) {
      e5(this.needle), e5(this.haystack);
    }
    outputDefined() {
      return true;
    }
  }, hn = class e3 {
    constructor(e5, t3, n3, r3) {
      this.needle = e5, this.haystack = t3, this.key = n3, this.fromIndex = r3, this.type = P;
    }
    static parse(t3, n3) {
      if (t3.length <= 2 || t3.length >= 5) return n3.error(`Expected 2 or 3 arguments, but found ${t3.length - 1} instead.`);
      let r3 = n3.parse(t3[1], 1, L), i3 = n3.parse(t3[2], 2, L);
      if (!r3 || !i3) return null;
      if (!Ue(r3.type, [I, F, P, Oe, L])) return n3.error(`Expected first argument to be of type boolean, string, number or null, but found ${R(r3.type)} instead`);
      if (t3.length === 4) {
        let a3 = n3.parse(t3[3], 3, P);
        return a3 ? new e3(r3, i3, n3.key, a3) : null;
      }
      return new e3(r3, i3, n3.key);
    }
    evaluate(e5) {
      let t3 = this.needle.evaluate(e5), n3 = this.haystack.evaluate(e5);
      if (!We(t3, [`boolean`, `string`, `number`, `null`])) throw new H(`Expected first argument to be of type boolean, string, number or null, but found ${R(U(t3))} instead.`, this.key);
      let r3;
      if (this.fromIndex && (r3 = this.fromIndex.evaluate(e5)), We(n3, [`string`])) {
        let e6 = n3.indexOf(t3, r3);
        return e6 === -1 ? -1 : [...n3.slice(0, e6)].length;
      }
      if (We(n3, [`array`])) return n3.indexOf(t3, r3);
      throw new H(`Expected second argument to be of type array or string, but found ${R(U(n3))} instead.`, this.key);
    }
    eachChild(e5) {
      e5(this.needle), e5(this.haystack), this.fromIndex && e5(this.fromIndex);
    }
    outputDefined() {
      return false;
    }
  }, gn = class e3 {
    constructor(e5, t3, n3, r3, i3, a3) {
      this.inputType = e5, this.type = t3, this.input = n3, this.cases = r3, this.outputs = i3, this.otherwise = a3;
    }
    static parse(t3, n3) {
      if (t3.length < 5) return n3.error(`Expected at least 4 arguments, but found only ${t3.length - 1}.`);
      if (t3.length % 2 != 1) return n3.error(`Expected an even number of arguments.`);
      let r3, i3;
      n3.expectedType && n3.expectedType.kind !== `value` && (i3 = n3.expectedType);
      let a3 = {}, o3 = [];
      for (let e5 = 2; e5 < t3.length - 1; e5 += 2) {
        let s4 = t3[e5], c4 = t3[e5 + 1];
        Array.isArray(s4) || (s4 = [s4]);
        let l3 = n3.concat(e5);
        if (s4.length === 0) return l3.error(`Expected at least one branch label.`);
        for (let e6 of s4) {
          if (typeof e6 != `number` && typeof e6 != `string`) return l3.error(`Branch labels must be numbers or strings.`);
          if (typeof e6 == `number` && Math.abs(e6) > 2 ** 53 - 1) return l3.error(`Branch labels must be integers no larger than ${2 ** 53 - 1}.`);
          if (typeof e6 == `number` && Math.floor(e6) !== e6) return l3.error(`Numeric branch labels must be integer values.`);
          if (!r3) r3 = U(e6);
          else if (l3.checkSubtype(r3, U(e6))) return null;
          if (a3[String(e6)] !== void 0) return l3.error(`Branch labels must be unique.`);
          a3[String(e6)] = o3.length;
        }
        let u = n3.parse(c4, e5, i3);
        if (!u) return null;
        i3 || (i3 = u.type), o3.push(u);
      }
      let s3 = n3.parse(t3[1], 1, L);
      if (!s3) return null;
      let c3 = n3.parse(t3[t3.length - 1], t3.length - 1, i3);
      return !c3 || s3.type.kind !== `value` && n3.concat(1).checkSubtype(r3, s3.type) ? null : new e3(r3, i3, s3, a3, o3, c3);
    }
    evaluate(e5) {
      let t3 = this.input.evaluate(e5);
      return (U(t3) === this.inputType && this.outputs[this.cases[t3]] || this.otherwise).evaluate(e5);
    }
    eachChild(e5) {
      e5(this.input), this.outputs.forEach(e5), e5(this.otherwise);
    }
    outputDefined() {
      return this.outputs.every((e5) => e5.outputDefined()) && this.otherwise.outputDefined();
    }
  }, _n = class e3 {
    constructor(e5, t3, n3) {
      this.type = e5, this.branches = t3, this.otherwise = n3;
    }
    static parse(t3, n3) {
      if (t3.length < 4) return n3.error(`Expected at least 3 arguments, but found only ${t3.length - 1}.`);
      if (t3.length % 2 != 0) return n3.error(`Expected an odd number of arguments.`);
      let r3;
      n3.expectedType && n3.expectedType.kind !== `value` && (r3 = n3.expectedType);
      let i3 = [];
      for (let e5 = 1; e5 < t3.length - 1; e5 += 2) {
        let a4 = n3.parse(t3[e5], e5, I);
        if (!a4) return null;
        let o3 = n3.parse(t3[e5 + 1], e5 + 1, r3);
        if (!o3) return null;
        i3.push([a4, o3]), r3 || (r3 = o3.type);
      }
      let a3 = n3.parse(t3[t3.length - 1], t3.length - 1, r3);
      if (!a3) return null;
      if (!r3) throw Error(`Can't infer output type`);
      return new e3(r3, i3, a3);
    }
    evaluate(e5) {
      for (let [t3, n3] of this.branches) if (t3.evaluate(e5)) return n3.evaluate(e5);
      return this.otherwise.evaluate(e5);
    }
    eachChild(e5) {
      for (let [t3, n3] of this.branches) e5(t3), e5(n3);
      e5(this.otherwise);
    }
    outputDefined() {
      return this.branches.every(([e5, t3]) => t3.outputDefined()) && this.otherwise.outputDefined();
    }
  }, vn = class e3 {
    constructor(e5, t3, n3, r3, i3) {
      this.type = e5, this.input = t3, this.beginIndex = n3, this.key = r3, this.endIndex = i3;
    }
    static parse(t3, n3) {
      if (t3.length <= 2 || t3.length >= 5) return n3.error(`Expected 2 or 3 arguments, but found ${t3.length - 1} instead.`);
      let r3 = n3.parse(t3[1], 1, L), i3 = n3.parse(t3[2], 2, P);
      if (!r3 || !i3) return null;
      if (!Ue(r3.type, [Be(L), F, L])) return n3.error(`Expected first argument to be of type array or string, but found ${R(r3.type)} instead`);
      if (t3.length === 4) {
        let a3 = n3.parse(t3[3], 3, P);
        return a3 ? new e3(r3.type, r3, i3, n3.key, a3) : null;
      }
      return new e3(r3.type, r3, i3, n3.key);
    }
    evaluate(e5) {
      let t3 = this.input.evaluate(e5), n3 = this.beginIndex.evaluate(e5), r3;
      if (this.endIndex && (r3 = this.endIndex.evaluate(e5)), We(t3, [`string`])) return [...t3].slice(n3, r3).join(``);
      if (We(t3, [`array`])) return t3.slice(n3, r3);
      throw new H(`Expected first argument to be of type array or string, but found ${R(U(t3))} instead.`, this.key);
    }
    eachChild(e5) {
      e5(this.input), e5(this.beginIndex), this.endIndex && e5(this.endIndex);
    }
    outputDefined() {
      return false;
    }
  };
  function yn(e3, t3, n3) {
    let r3 = e3.length - 1, i3 = 0, a3 = r3, o3 = 0, s3, c3;
    for (; i3 <= a3; ) if (o3 = Math.floor((i3 + a3) / 2), s3 = e3[o3], c3 = e3[o3 + 1], s3 <= t3) {
      if (o3 === r3 || t3 < c3) return o3;
      i3 = o3 + 1;
    } else if (s3 > t3) a3 = o3 - 1;
    else throw new H(`Input is not a number.`, n3);
    return 0;
  }
  var bn = class e3 {
    constructor(e5, t3, n3, r3) {
      this.type = e5, this.input = t3, this.key = r3, this.labels = [], this.outputs = [];
      for (let [e6, t5] of n3) this.labels.push(e6), this.outputs.push(t5);
    }
    static parse(t3, n3) {
      if (t3.length - 1 < 4) return n3.error(`Expected at least 4 arguments, but found only ${t3.length - 1}.`);
      if ((t3.length - 1) % 2 != 0) return n3.error(`Expected an even number of arguments.`);
      let r3 = n3.parse(t3[1], 1, P);
      if (!r3) return null;
      let i3 = [], a3 = null;
      n3.expectedType && n3.expectedType.kind !== `value` && (a3 = n3.expectedType);
      for (let e5 = 1; e5 < t3.length; e5 += 2) {
        let r4 = e5 === 1 ? -1 / 0 : t3[e5], o3 = t3[e5 + 1], s3 = e5, c3 = e5 + 1;
        if (typeof r4 != `number`) return n3.error(`Input/output pairs for "step" expressions must be defined using literal numeric values (not computed expressions) for the input values.`, s3);
        if (i3.length && i3[i3.length - 1][0] >= r4) return n3.error(`Input/output pairs for "step" expressions must be arranged with input values in strictly ascending order.`, s3);
        let l3 = n3.parse(o3, c3, a3);
        if (!l3) return null;
        a3 || (a3 = l3.type), i3.push([r4, l3]);
      }
      return new e3(a3, r3, i3, n3.key);
    }
    evaluate(e5) {
      let t3 = this.labels, n3 = this.outputs;
      if (t3.length === 1) return n3[0].evaluate(e5);
      let r3 = this.input.evaluate(e5);
      if (r3 <= t3[0]) return n3[0].evaluate(e5);
      let i3 = t3.length;
      return r3 >= t3[i3 - 1] ? n3[i3 - 1].evaluate(e5) : n3[yn(t3, r3, this.key)].evaluate(e5);
    }
    eachChild(e5) {
      e5(this.input);
      for (let t3 of this.outputs) e5(t3);
    }
    outputDefined() {
      return this.outputs.every((e5) => e5.outputDefined());
    }
  };
  function xn(e3, t3, n3, r3) {
    let i3 = 3 * e3, a3 = 3 * (n3 - e3) - i3, o3 = 1 - i3 - a3, s3 = 3 * t3, c3 = 3 * (r3 - t3) - s3, l3 = 1 - s3 - c3;
    return function(e5, t5 = 1e-6) {
      if (e5 <= 0) return 0;
      if (e5 >= 1) return 1;
      let n4 = e5;
      for (let r5 = 0; r5 < 8; r5++) {
        let r6 = ((o3 * n4 + a3) * n4 + i3) * n4 - e5;
        if (Math.abs(r6) < t5) return ((l3 * n4 + c3) * n4 + s3) * n4;
        let u3 = (3 * o3 * n4 + 2 * a3) * n4 + i3;
        if (Math.abs(u3) < 1e-6) break;
        n4 -= r6 / u3;
      }
      let r4 = 0, u = 1;
      n4 = e5;
      for (let s4 = 0; s4 < 20; s4++) {
        let s5 = ((o3 * n4 + a3) * n4 + i3) * n4;
        if (Math.abs(s5 - e5) < t5) break;
        e5 > s5 ? r4 = n4 : u = n4, n4 = (r4 + u) * 0.5;
      }
      return ((l3 * n4 + c3) * n4 + s3) * n4;
    };
  }
  function Sn(e3, t3) {
    if (!(e3 instanceof t3)) return false;
    try {
      return t3.prototype.valueOf.call(e3), true;
    } catch {
      return false;
    }
  }
  function Cn(e3) {
    return Sn(e3, Number) || Sn(e3, String) || Sn(e3, Boolean) ? e3.valueOf() : e3;
  }
  function wn(e3) {
    let t3 = Cn(e3);
    return typeof t3 == `object` && t3 ? JSON.stringify(t3) : String(t3);
  }
  var Tn = class e3 {
    constructor(e5, t3, n3, r3, i3, a3) {
      this.type = e5, this.operator = t3, this.interpolation = n3, this.input = r3, this.key = a3, this.labels = [], this.outputs = [];
      for (let [e6, t5] of i3) this.labels.push(e6), this.outputs.push(t5);
    }
    static interpolationFactor(e5, t3, n3, r3) {
      let i3 = 0;
      if (e5.name === `exponential`) i3 = En(t3, e5.base, n3, r3);
      else if (e5.name === `linear`) i3 = En(t3, 1, n3, r3);
      else if (e5.name === `cubic-bezier`) {
        let a3 = e5.controlPoints;
        i3 = xn(a3[0], a3[1], a3[2], a3[3])(En(t3, 1, n3, r3));
      }
      return i3;
    }
    static parse(t3, n3) {
      let [r3, i3, a3, ...o3] = t3;
      if (!Array.isArray(i3) || i3.length === 0) return n3.error(`Expected an interpolation type expression.`, 1);
      if (i3[0] === `linear`) i3 = { name: `linear` };
      else if (i3[0] === `exponential`) {
        let e5 = i3[1];
        if (typeof e5 != `number`) return n3.error(`Exponential interpolation requires a numeric base.`, 1, 1);
        i3 = { name: `exponential`, base: e5 };
      } else if (i3[0] === `cubic-bezier`) {
        let e5 = i3.slice(1);
        if (e5.length !== 4 || e5.some((e6) => typeof e6 != `number` || e6 < 0 || e6 > 1)) return n3.error(`Cubic bezier interpolation requires four numeric arguments with values between 0 and 1.`, 1);
        i3 = { name: `cubic-bezier`, controlPoints: e5 };
      } else return n3.error(`Unknown interpolation type ${wn(i3[0])}`, 1, 0);
      if (t3.length - 1 < 4) return n3.error(`Expected at least 4 arguments, but found only ${t3.length - 1}.`);
      if ((t3.length - 1) % 2 != 0) return n3.error(`Expected an even number of arguments.`);
      if (a3 = n3.parse(a3, 2, P), !a3) return null;
      let s3 = [], c3 = null;
      (r3 === `interpolate-hcl` || r3 === `interpolate-lab` || r3 === `interpolate-oklch` || r3 === `interpolate-oklab`) && n3.expectedType != Ie ? c3 = ke : n3.expectedType && n3.expectedType.kind !== `value` && (c3 = n3.expectedType);
      for (let e5 = 0; e5 < o3.length; e5 += 2) {
        let t5 = o3[e5], r4 = o3[e5 + 1], i4 = e5 + 3, a4 = e5 + 4;
        if (typeof t5 != `number`) return n3.error(`Input/output pairs for "interpolate" expressions must be defined using literal numeric values (not computed expressions) for the input values.`, i4);
        if (s3.length && s3[s3.length - 1][0] >= t5) return n3.error(`Input/output pairs for "interpolate" expressions must be arranged with input values in strictly ascending order.`, i4);
        let l3 = n3.parse(r4, a4, c3);
        if (!l3) return null;
        c3 || (c3 = l3.type), s3.push([t5, l3]);
      }
      return !z(c3, P) && !z(c3, Ae) && !z(c3, ke) && !z(c3, Fe) && !z(c3, Le) && !z(c3, Ie) && !z(c3, ze) && !z(c3, Be(P)) ? n3.error(`Type ${R(c3)} is not interpolatable.`) : new e3(c3, r3, i3, a3, s3, n3.key);
    }
    evaluate(t3) {
      let n3 = this.labels, r3 = this.outputs;
      if (n3.length === 1) return r3[0].evaluate(t3);
      let i3 = this.input.evaluate(t3);
      if (i3 <= n3[0]) return r3[0].evaluate(t3);
      let a3 = n3.length;
      if (i3 >= n3[a3 - 1]) return r3[a3 - 1].evaluate(t3);
      let o3 = yn(n3, i3, this.key), s3 = n3[o3], c3 = n3[o3 + 1], l3 = e3.interpolationFactor(this.interpolation, i3, s3, c3), u = r3[o3].evaluate(t3), d3 = r3[o3 + 1].evaluate(t3);
      switch (this.operator) {
        case `interpolate`:
          switch (this.type.kind) {
            case `number`:
              return zt(u, d3, l3);
            case `color`:
              return V.interpolate(u, d3, l3);
            case `padding`:
              return Kt.interpolate(u, d3, l3);
            case `colorArray`:
              return Jt.interpolate(u, d3, l3);
            case `numberArray`:
              return qt.interpolate(u, d3, l3);
            case `variableAnchorOffsetCollection`:
              return Xt.interpolate(u, d3, l3, this.key);
            case `array`:
              return Bt(u, d3, l3);
            case `projectionDefinition`:
              return Qt.interpolate(u, d3, l3);
          }
        case `interpolate-hcl`:
          switch (this.type.kind) {
            case `color`:
              return V.interpolate(u, d3, l3, `hcl`);
            case `colorArray`:
              return Jt.interpolate(u, d3, l3, `hcl`);
          }
        case `interpolate-lab`:
          switch (this.type.kind) {
            case `color`:
              return V.interpolate(u, d3, l3, `lab`);
            case `colorArray`:
              return Jt.interpolate(u, d3, l3, `lab`);
          }
        case `interpolate-oklch`:
          switch (this.type.kind) {
            case `color`:
              return V.interpolate(u, d3, l3, `oklch`);
            case `colorArray`:
              return Jt.interpolate(u, d3, l3, `oklch`);
          }
        case `interpolate-oklab`:
          switch (this.type.kind) {
            case `color`:
              return V.interpolate(u, d3, l3, `oklab`);
            case `colorArray`:
              return Jt.interpolate(u, d3, l3, `oklab`);
          }
      }
    }
    eachChild(e5) {
      e5(this.input);
      for (let t3 of this.outputs) e5(t3);
    }
    outputDefined() {
      return this.outputs.every((e5) => e5.outputDefined());
    }
  };
  function En(e3, t3, n3, r3) {
    let i3 = r3 - n3, a3 = e3 - n3;
    return i3 === 0 ? 0 : t3 === 1 ? a3 / i3 : (t3 ** +a3 - 1) / (t3 ** +i3 - 1);
  }
  const Dn = { color: V.interpolate, number: zt, padding: Kt.interpolate, numberArray: qt.interpolate, colorArray: Jt.interpolate, variableAnchorOffsetCollection: Xt.interpolate, array: Bt };
  var On = class e3 {
    constructor(e5, t3) {
      this.type = e5, this.args = t3;
    }
    static parse(t3, n3) {
      if (t3.length < 2) return n3.error(`Expected at least one argument.`);
      let r3 = null, i3 = n3.expectedType;
      i3 && i3.kind !== `value` && (r3 = i3);
      let a3 = [];
      for (let e5 of t3.slice(1)) {
        let t5 = n3.parse(e5, 1 + a3.length, r3, void 0, { typeAnnotation: `omit` });
        if (!t5) return null;
        r3 || (r3 = t5.type), a3.push(t5);
      }
      if (!r3) throw Error(`No output type`);
      return i3 && a3.some((e5) => He(i3, e5.type)) ? new e3(L, a3) : new e3(r3, a3);
    }
    evaluate(e5) {
      let t3 = null, n3 = 0, r3;
      for (let i3 of this.args) if (n3++, t3 = i3.evaluate(e5), t3 && t3 instanceof Zt && !t3.available && (r3 || (r3 = t3.name), t3 = null, n3 === this.args.length && (t3 = r3)), t3 !== null) break;
      return t3;
    }
    eachChild(e5) {
      this.args.forEach(e5);
    }
    outputDefined() {
      return this.args.every((e5) => e5.outputDefined());
    }
  };
  function kn(e3, t3) {
    return e3 === `==` || e3 === `!=` ? t3.kind === `boolean` || t3.kind === `string` || t3.kind === `number` || t3.kind === `null` || t3.kind === `value` : t3.kind === `string` || t3.kind === `number` || t3.kind === `value`;
  }
  function An(e3, t3, n3) {
    return t3 === n3;
  }
  function jn(e3, t3, n3) {
    return t3 !== n3;
  }
  function Mn(e3, t3, n3) {
    return t3 < n3;
  }
  function Nn(e3, t3, n3) {
    return t3 > n3;
  }
  function Pn(e3, t3, n3) {
    return t3 <= n3;
  }
  function Fn(e3, t3, n3) {
    return t3 >= n3;
  }
  function In(e3, t3, n3, r3) {
    return r3.compare(t3, n3) === 0;
  }
  function Ln(e3, t3, n3, r3) {
    return !In(e3, t3, n3, r3);
  }
  function Rn(e3, t3, n3, r3) {
    return r3.compare(t3, n3) < 0;
  }
  function zn(e3, t3, n3, r3) {
    return r3.compare(t3, n3) > 0;
  }
  function Bn(e3, t3, n3, r3) {
    return r3.compare(t3, n3) <= 0;
  }
  function Vn(e3, t3, n3, r3) {
    return r3.compare(t3, n3) >= 0;
  }
  function Hn(e3, t3, n3) {
    let r3 = e3 !== `==` && e3 !== `!=`;
    return class i3 {
      constructor(e5, t5, n4, r4) {
        this.lhs = e5, this.rhs = t5, this.key = n4, this.collator = r4, this.type = I, this.hasUntypedArgument = e5.type.kind === `value` || t5.type.kind === `value`;
      }
      static parse(e5, t5) {
        if (e5.length !== 3 && e5.length !== 4) return t5.error(`Expected two or three arguments.`);
        let n4 = e5[0], a3 = t5.parse(e5[1], 1, L);
        if (!a3) return null;
        if (!kn(n4, a3.type)) return t5.concat(1).error(`"${n4}" comparisons are not supported for type '${R(a3.type)}'.`);
        let o3 = t5.parse(e5[2], 2, L);
        if (!o3) return null;
        if (!kn(n4, o3.type)) return t5.concat(2).error(`"${n4}" comparisons are not supported for type '${R(o3.type)}'.`);
        if (a3.type.kind !== o3.type.kind && a3.type.kind !== `value` && o3.type.kind !== `value`) return t5.error(`Cannot compare types '${R(a3.type)}' and '${R(o3.type)}'.`);
        r3 && (a3.type.kind === `value` && o3.type.kind !== `value` ? a3 = new an(o3.type, [a3], t5.key) : a3.type.kind !== `value` && o3.type.kind === `value` && (o3 = new an(a3.type, [o3], t5.key)));
        let s3 = null;
        if (e5.length === 4) {
          if (a3.type.kind !== `string` && o3.type.kind !== `string` && a3.type.kind !== `value` && o3.type.kind !== `value`) return t5.error(`Cannot use collator to compare non-string types.`);
          if (s3 = t5.parse(e5[3], 3, Ne), !s3) return null;
        }
        return new i3(a3, o3, t5.key, s3);
      }
      evaluate(i4) {
        let a3 = this.lhs.evaluate(i4), o3 = this.rhs.evaluate(i4);
        if (r3 && this.hasUntypedArgument) {
          let t5 = U(a3), n4 = U(o3);
          if (t5.kind !== n4.kind || t5.kind !== `string` && t5.kind !== `number`) throw new H(`Expected arguments for "${e3}" to be (string, string) or (number, number), but found (${t5.kind}, ${n4.kind}) instead.`, this.key);
        }
        if (this.collator && !r3 && this.hasUntypedArgument) {
          let e5 = U(a3), n4 = U(o3);
          if (e5.kind !== `string` || n4.kind !== `string`) return t3(i4, a3, o3);
        }
        return this.collator ? n3(i4, a3, o3, this.collator.evaluate(i4)) : t3(i4, a3, o3);
      }
      eachChild(e5) {
        e5(this.lhs), e5(this.rhs), this.collator && e5(this.collator);
      }
      outputDefined() {
        return true;
      }
    };
  }
  const Un = Hn(`==`, An, In), Wn = Hn(`!=`, jn, Ln), Gn = Hn(`<`, Mn, Rn), Kn = Hn(`>`, Nn, zn), qn = Hn(`<=`, Pn, Bn), Jn = Hn(`>=`, Fn, Vn);
  var Yn = class e3 {
    constructor(e5, t3, n3) {
      this.type = Ne, this.locale = n3, this.caseSensitive = e5, this.diacriticSensitive = t3;
    }
    static parse(t3, n3) {
      if (t3.length !== 2) return n3.error(`Expected one argument.`);
      let r3 = t3[1];
      if (typeof r3 != `object` || !r3 || Array.isArray(r3)) return n3.error(`Collator options argument must be an object.`);
      let i3 = n3.parse(r3[`case-sensitive`] !== void 0 && r3[`case-sensitive`], 1, I);
      if (!i3) return null;
      let a3 = n3.parse(r3[`diacritic-sensitive`] !== void 0 && r3[`diacritic-sensitive`], 1, I);
      if (!a3) return null;
      let o3 = null;
      return r3.locale && (o3 = n3.parse(r3.locale, 1, F), !o3) ? null : new e3(i3, a3, o3);
    }
    evaluate(e5) {
      return new Ht(this.caseSensitive.evaluate(e5), this.diacriticSensitive.evaluate(e5), this.locale ? this.locale.evaluate(e5) : null);
    }
    eachChild(e5) {
      e5(this.caseSensitive), e5(this.diacriticSensitive), this.locale && e5(this.locale);
    }
    outputDefined() {
      return false;
    }
  }, Xn = class e3 {
    constructor(e5, t3, n3, r3, i3, a3) {
      this.type = F, this.number = e5, this.locale = t3, this.currency = n3, this.unit = r3, this.minFractionDigits = i3, this.maxFractionDigits = a3;
    }
    static parse(t3, n3) {
      if (t3.length !== 3) return n3.error(`Expected two arguments.`);
      let r3 = n3.parse(t3[1], 1, P);
      if (!r3) return null;
      let i3 = t3[2];
      if (typeof i3 != `object` || !i3 || Array.isArray(i3)) return n3.error(`NumberFormat options argument must be an object.`);
      let a3 = null;
      if (i3.locale && (a3 = n3.parse(i3.locale, 1, F), !a3)) return null;
      let o3 = null;
      if (i3.currency && (o3 = n3.parse(i3.currency, 1, F), !o3)) return null;
      let s3 = null;
      if (i3.unit && (s3 = n3.parse(i3.unit, 1, F), !s3)) return null;
      if (o3 && s3) return n3.error("NumberFormat options `currency` and `unit` are mutually exclusive");
      let c3 = null;
      if (i3[`min-fraction-digits`] != null && (c3 = n3.parse(i3[`min-fraction-digits`], 1, P), !c3)) return null;
      let l3 = null;
      return i3[`max-fraction-digits`] != null && (l3 = n3.parse(i3[`max-fraction-digits`], 1, P), !l3) ? null : new e3(r3, a3, o3, s3, c3, l3);
    }
    evaluate(e5) {
      return new Intl.NumberFormat(this.locale ? this.locale.evaluate(e5) : [], { style: this.currency ? `currency` : this.unit ? `unit` : `decimal`, currency: this.currency ? this.currency.evaluate(e5) : void 0, unit: this.unit ? this.unit.evaluate(e5) : void 0, minimumFractionDigits: this.minFractionDigits ? this.minFractionDigits.evaluate(e5) : void 0, maximumFractionDigits: this.maxFractionDigits ? this.maxFractionDigits.evaluate(e5) : void 0 }).format(this.number.evaluate(e5));
    }
    eachChild(e5) {
      e5(this.number), this.locale && e5(this.locale), this.currency && e5(this.currency), this.unit && e5(this.unit), this.minFractionDigits && e5(this.minFractionDigits), this.maxFractionDigits && e5(this.maxFractionDigits);
    }
    outputDefined() {
      return false;
    }
  }, Zn = class e3 {
    constructor(e5) {
      this.type = Pe, this.sections = e5;
    }
    static parse(t3, n3) {
      if (t3.length < 2) return n3.error(`Expected at least one argument.`);
      let r3 = t3[1];
      if (!Array.isArray(r3) && typeof r3 == `object`) return n3.error(`First argument must be an image or text section.`);
      let i3 = [], a3 = false;
      for (let e5 = 1; e5 <= t3.length - 1; ++e5) {
        let r4 = t3[e5];
        if (a3 && typeof r4 == `object` && r4 && !Array.isArray(r4)) {
          a3 = false;
          let e6 = null;
          if (r4[`font-scale`] && (e6 = n3.parse(r4[`font-scale`], 1, P), !e6)) return null;
          let t5 = null;
          if (r4[`text-font`] && (t5 = n3.parse(r4[`text-font`], 1, Be(F)), !t5)) return null;
          let o3 = null;
          if (r4[`text-color`] && (o3 = n3.parse(r4[`text-color`], 1, ke), !o3)) return null;
          let s3 = null;
          if (r4[`vertical-align`]) {
            if (typeof r4[`vertical-align`] == `string` && !Ut.includes(r4[`vertical-align`])) return n3.error(`'vertical-align' must be one of: 'bottom', 'center', 'top' but found '${r4[`vertical-align`]}' instead.`);
            if (s3 = n3.parse(r4[`vertical-align`], 1, F), !s3) return null;
          }
          let c3 = i3[i3.length - 1];
          c3.scale = e6, c3.font = t5, c3.textColor = o3, c3.verticalAlign = s3;
        } else {
          let r5 = n3.parse(t3[e5], 1, L);
          if (!r5) return null;
          let o3 = r5.type.kind;
          if (o3 !== `string` && o3 !== `value` && o3 !== `null` && o3 !== `resolvedImage`) return n3.error(`Formatted text type must be 'string', 'value', 'image' or 'null'.`);
          a3 = true, i3.push({ content: r5, scale: null, font: null, textColor: null, verticalAlign: null });
        }
      }
      return new e3(i3);
    }
    evaluate(e5) {
      return new Gt(this.sections.map((t3) => {
        let n3 = t3.content.evaluate(e5);
        return U(n3) === Re ? new Wt(``, n3, null, null, null, t3.verticalAlign ? t3.verticalAlign.evaluate(e5) : null) : new Wt(tn(n3), null, t3.scale ? t3.scale.evaluate(e5) : null, t3.font ? t3.font.evaluate(e5).join(`,`) : null, t3.textColor ? t3.textColor.evaluate(e5) : null, t3.verticalAlign ? t3.verticalAlign.evaluate(e5) : null);
      }));
    }
    eachChild(e5) {
      for (let t3 of this.sections) e5(t3.content), t3.scale && e5(t3.scale), t3.font && e5(t3.font), t3.textColor && e5(t3.textColor), t3.verticalAlign && e5(t3.verticalAlign);
    }
    outputDefined() {
      return false;
    }
  }, Qn = class e3 {
    constructor(e5) {
      this.type = Re, this.input = e5;
    }
    static parse(t3, n3) {
      if (t3.length !== 2) return n3.error(`Expected two arguments.`);
      let r3 = n3.parse(t3[1], 1, F);
      return r3 ? new e3(r3) : n3.error(`No image name provided.`);
    }
    evaluate(e5) {
      let t3 = this.input.evaluate(e5), n3 = Zt.fromString(t3);
      return n3 && e5.availableImages && (n3.available = e5.availableImages.indexOf(t3) > -1), n3;
    }
    eachChild(e5) {
      e5(this.input);
    }
    outputDefined() {
      return false;
    }
  }, $n = class e3 {
    constructor(e5, t3) {
      this.input = e5, this.key = t3, this.type = P;
    }
    static parse(t3, n3) {
      if (t3.length !== 2) return n3.error(`Expected 1 argument, but found ${t3.length - 1} instead.`);
      let r3 = n3.parse(t3[1], 1);
      return r3 ? r3.type.kind !== `array` && r3.type.kind !== `string` && r3.type.kind !== `value` ? n3.error(`Expected argument of type string or array, but found ${R(r3.type)} instead.`) : new e3(r3, n3.key) : null;
    }
    evaluate(e5) {
      let t3 = this.input.evaluate(e5);
      if (typeof t3 == `string`) return [...t3].length;
      if (Array.isArray(t3)) return t3.length;
      throw new H(`Expected value to be of type string or array, but found ${R(U(t3))} instead.`, this.key);
    }
    eachChild(e5) {
      e5(this.input);
    }
    outputDefined() {
      return false;
    }
  };
  const er = { Point: 0, MultiPoint: 1, LineString: 1, MultiLineString: 2, Polygon: 2, MultiPolygon: 3 };
  function tr(e3, t3) {
    return Array.isArray(e3) ? t3 === 0 ? e3.length >= 2 && e3.every((e5) => typeof e5 == `number`) : e3.every((e5) => tr(e5, t3 - 1)) : false;
  }
  function nr(e3) {
    if (typeof e3 != `object` || !e3) return false;
    let { type: t3, coordinates: n3 } = e3;
    return typeof t3 == `string` && Object.keys(er).includes(t3) && tr(n3, er[t3]);
  }
  function rr(e3) {
    if (typeof e3 != `object` || !e3) return null;
    let { type: t3, geometry: n3, features: r3 } = e3, i3;
    if (t3 === `FeatureCollection`) {
      if (!Array.isArray(r3)) return null;
      i3 = [];
      for (let e5 of r3) {
        if (typeof e5 != `object` || !e5) return null;
        e5.geometry !== null && i3.push(e5.geometry);
      }
    } else if (t3 === `Feature`) i3 = [n3];
    else return nr(e3) ? [e3] : null;
    let a3 = [];
    for (let e5 of i3) if (nr(e5)) a3.push(e5);
    else if ((e5 == null ? void 0 : e5.type) !== `GeometryCollection`) return null;
    return a3;
  }
  const ir = 8192;
  function ar(e3, t3) {
    let n3 = sr(e3[0]), r3 = lr(e3[1]), i3 = 2 ** t3.z;
    return [Math.round(n3 * i3 * ir), Math.round(r3 * i3 * ir)];
  }
  function or(e3, t3) {
    let n3 = 2 ** t3.z, r3 = (e3[0] / ir + t3.x) / n3, i3 = (e3[1] / ir + t3.y) / n3;
    return [cr(r3), ur(i3)];
  }
  function sr(e3) {
    return (180 + e3) / 360;
  }
  function cr(e3) {
    return e3 * 360 - 180;
  }
  function lr(e3) {
    return (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e3 * Math.PI / 360))) / 360;
  }
  function ur(e3) {
    return 360 / Math.PI * Math.atan(Math.exp((180 - e3 * 360) * Math.PI / 180)) - 90;
  }
  function dr(e3, t3) {
    e3[0] = Math.min(e3[0], t3[0]), e3[1] = Math.min(e3[1], t3[1]), e3[2] = Math.max(e3[2], t3[0]), e3[3] = Math.max(e3[3], t3[1]);
  }
  function fr(e3, t3) {
    return !(e3[0] <= t3[0] || e3[2] >= t3[2] || e3[1] <= t3[1] || e3[3] >= t3[3]);
  }
  function pr(e3, t3, n3) {
    return t3[1] > e3[1] != n3[1] > e3[1] && e3[0] < (n3[0] - t3[0]) * (e3[1] - t3[1]) / (n3[1] - t3[1]) + t3[0];
  }
  function mr(e3, t3, n3) {
    let r3 = e3[0] - t3[0], i3 = e3[1] - t3[1], a3 = e3[0] - n3[0], o3 = e3[1] - n3[1];
    return r3 * o3 - a3 * i3 === 0 && r3 * a3 <= 0 && i3 * o3 <= 0;
  }
  function hr(e3, t3, n3, r3) {
    let i3 = [t3[0] - e3[0], t3[1] - e3[1]];
    return xr([r3[0] - n3[0], r3[1] - n3[1]], i3) !== 0 && !!(Sr(e3, t3, n3, r3) && Sr(n3, r3, e3, t3));
  }
  function gr(e3, t3, n3) {
    for (let r3 of n3) for (let n4 = 0; n4 < r3.length - 1; ++n4) if (hr(e3, t3, r3[n4], r3[n4 + 1])) return true;
    return false;
  }
  function _r(e3, t3, n3 = false) {
    let r3 = false;
    for (let i3 of t3) for (let t5 = 0; t5 < i3.length - 1; t5++) {
      if (mr(e3, i3[t5], i3[t5 + 1])) return n3;
      pr(e3, i3[t5], i3[t5 + 1]) && (r3 = !r3);
    }
    return r3;
  }
  function vr(e3, t3) {
    for (let n3 of t3) if (_r(e3, n3)) return true;
    return false;
  }
  function yr(e3, t3) {
    for (let n3 of e3) if (!_r(n3, t3)) return false;
    for (let n3 = 0; n3 < e3.length - 1; ++n3) if (gr(e3[n3], e3[n3 + 1], t3)) return false;
    return true;
  }
  function br(e3, t3) {
    for (let n3 of t3) if (yr(e3, n3)) return true;
    return false;
  }
  function xr(e3, t3) {
    return e3[0] * t3[1] - e3[1] * t3[0];
  }
  function Sr(e3, t3, n3, r3) {
    let i3 = e3[0] - n3[0], a3 = e3[1] - n3[1], o3 = t3[0] - n3[0], s3 = t3[1] - n3[1], c3 = r3[0] - n3[0], l3 = r3[1] - n3[1], u = i3 * l3 - c3 * a3, d3 = o3 * l3 - c3 * s3;
    return u > 0 && d3 < 0 || u < 0 && d3 > 0;
  }
  function Cr(e3, t3, n3) {
    let r3 = [];
    for (let i3 = 0; i3 < e3.length; i3++) {
      let a3 = [];
      for (let r4 = 0; r4 < e3[i3].length; r4++) {
        let o3 = ar(e3[i3][r4], n3);
        dr(t3, o3), a3.push(o3);
      }
      r3.push(a3);
    }
    return r3;
  }
  function wr(e3, t3, n3) {
    let r3 = [];
    for (let i3 = 0; i3 < e3.length; i3++) {
      let a3 = Cr(e3[i3], t3, n3);
      r3.push(a3);
    }
    return r3;
  }
  function Tr(e3, t3, n3, r3) {
    if (e3[0] < n3[0] || e3[0] > n3[2]) {
      let t5 = r3 * 0.5, i3 = e3[0] - n3[0] > t5 ? -r3 : n3[0] - e3[0] > t5 ? r3 : 0;
      i3 === 0 && (i3 = e3[0] - n3[2] > t5 ? -r3 : n3[2] - e3[0] > t5 ? r3 : 0), e3[0] += i3;
    }
    dr(t3, e3);
  }
  function Er(e3) {
    e3[0] = e3[1] = 1 / 0, e3[2] = e3[3] = -1 / 0;
  }
  function Dr(e3, t3, n3, r3) {
    let i3 = 2 ** r3.z * ir, a3 = [r3.x * ir, r3.y * ir], o3 = [];
    for (let r4 of e3) for (let e5 of r4) {
      let r5 = [e5.x + a3[0], e5.y + a3[1]];
      Tr(r5, t3, n3, i3), o3.push(r5);
    }
    return o3;
  }
  function Or(e3, t3, n3, r3) {
    let i3 = 2 ** r3.z * ir, a3 = [r3.x * ir, r3.y * ir], o3 = [];
    for (let n4 of e3) {
      let e5 = [];
      for (let r4 of n4) {
        let n5 = [r4.x + a3[0], r4.y + a3[1]];
        dr(t3, n5), e5.push(n5);
      }
      o3.push(e5);
    }
    if (t3[2] - t3[0] <= i3 / 2) {
      Er(t3);
      for (let e5 of o3) for (let r4 of e5) Tr(r4, t3, n3, i3);
    }
    return o3;
  }
  function kr(e3, t3) {
    let n3 = [1 / 0, 1 / 0, -1 / 0, -1 / 0], r3 = [1 / 0, 1 / 0, -1 / 0, -1 / 0], i3 = e3.canonicalID();
    if (t3.type === `Polygon`) {
      let a3 = Cr(t3.coordinates, r3, i3), o3 = Dr(e3.geometry(), n3, r3, i3);
      if (!fr(n3, r3)) return false;
      for (let e5 of o3) if (!_r(e5, a3)) return false;
    }
    if (t3.type === `MultiPolygon`) {
      let a3 = wr(t3.coordinates, r3, i3), o3 = Dr(e3.geometry(), n3, r3, i3);
      if (!fr(n3, r3)) return false;
      for (let e5 of o3) if (!vr(e5, a3)) return false;
    }
    return true;
  }
  function Ar(e3, t3) {
    let n3 = [1 / 0, 1 / 0, -1 / 0, -1 / 0], r3 = [1 / 0, 1 / 0, -1 / 0, -1 / 0], i3 = e3.canonicalID();
    if (t3.type === `Polygon`) {
      let a3 = Cr(t3.coordinates, r3, i3), o3 = Or(e3.geometry(), n3, r3, i3);
      if (!fr(n3, r3)) return false;
      for (let e5 of o3) if (!yr(e5, a3)) return false;
    }
    if (t3.type === `MultiPolygon`) {
      let a3 = wr(t3.coordinates, r3, i3), o3 = Or(e3.geometry(), n3, r3, i3);
      if (!fr(n3, r3)) return false;
      for (let e5 of o3) if (!br(e5, a3)) return false;
    }
    return true;
  }
  var jr = class e3 {
    constructor(e5, t3) {
      this.type = I, this.geojson = e5, this.geometries = t3;
    }
    static parse(t3, n3) {
      if (t3.length !== 2) return n3.error(`'within' expression requires exactly one argument, but found ${t3.length - 1} instead.`);
      let r3 = en(t3[1]) ? rr(t3[1]) : null;
      if (r3) {
        let n4 = t3[1];
        if (n4.type === `FeatureCollection`) {
          let t5 = [];
          for (let { type: e5, coordinates: n5 } of r3) e5 === `Polygon` && t5.push(n5), e5 === `MultiPolygon` && t5.push(...n5);
          if (t5.length) return new e3(n4, { type: `MultiPolygon`, coordinates: t5 });
        } else {
          let t5 = r3[0];
          if ((t5 == null ? void 0 : t5.type) === `Polygon` || (t5 == null ? void 0 : t5.type) === `MultiPolygon`) return new e3(n4, t5);
        }
      }
      return n3.error(`'within' expression requires valid geojson object that contains polygon geometry type.`);
    }
    evaluate(e5) {
      if (e5.geometry() != null && e5.canonicalID() != null) {
        if (e5.geometryType() === `Point`) return kr(e5, this.geometries);
        if (e5.geometryType() === `LineString`) return Ar(e5, this.geometries);
      }
      return false;
    }
    eachChild() {
    }
    outputDefined() {
      return true;
    }
  }, Mr = class {
    constructor(e3 = [], t3 = (e5, t5) => e5 < t5 ? -1 : +(e5 > t5)) {
      if (this.data = e3, this.length = this.data.length, this.compare = t3, this.length > 0) for (let e5 = (this.length >> 1) - 1; e5 >= 0; e5--) this._down(e5);
    }
    push(e3) {
      this.data.push(e3), this._up(this.length++);
    }
    pop() {
      if (this.length === 0) return;
      let e3 = this.data[0], t3 = this.data.pop();
      return --this.length > 0 && (this.data[0] = t3, this._down(0)), e3;
    }
    peek() {
      return this.data[0];
    }
    _up(e3) {
      let { data: t3, compare: n3 } = this, r3 = t3[e3];
      for (; e3 > 0; ) {
        let i3 = e3 - 1 >> 1, a3 = t3[i3];
        if (n3(r3, a3) >= 0) break;
        t3[e3] = a3, e3 = i3;
      }
      t3[e3] = r3;
    }
    _down(e3) {
      let { data: t3, compare: n3 } = this, r3 = this.length >> 1, i3 = t3[e3];
      for (; e3 < r3; ) {
        let r4 = (e3 << 1) + 1, a3 = r4 + 1;
        if (a3 < this.length && n3(t3[a3], t3[r4]) < 0 && (r4 = a3), n3(t3[r4], i3) >= 0) break;
        t3[e3] = t3[r4], e3 = r4;
      }
      t3[e3] = i3;
    }
  };
  function Nr(e3, t3, n3 = 0, r3 = e3.length - 1, i3 = Fr) {
    for (; r3 > n3; ) {
      if (r3 - n3 > 600) {
        let a4 = r3 - n3 + 1, o4 = t3 - n3 + 1, s4 = Math.log(a4), c3 = 0.5 * Math.exp(2 * s4 / 3), l3 = 0.5 * Math.sqrt(s4 * c3 * (a4 - c3) / a4) * (o4 - a4 / 2 < 0 ? -1 : 1);
        Nr(e3, t3, Math.max(n3, Math.floor(t3 - o4 * c3 / a4 + l3)), Math.min(r3, Math.floor(t3 + (a4 - o4) * c3 / a4 + l3)), i3);
      }
      let a3 = e3[t3], o3 = n3, s3 = r3;
      for (Pr(e3, n3, t3), i3(e3[r3], a3) > 0 && Pr(e3, n3, r3); o3 < s3; ) {
        for (Pr(e3, o3, s3), o3++, s3--; i3(e3[o3], a3) < 0; ) o3++;
        for (; i3(e3[s3], a3) > 0; ) s3--;
      }
      i3(e3[n3], a3) === 0 ? Pr(e3, n3, s3) : (s3++, Pr(e3, s3, r3)), s3 <= t3 && (n3 = s3 + 1), t3 <= s3 && (r3 = s3 - 1);
    }
  }
  function Pr(e3, t3, n3) {
    let r3 = e3[t3];
    e3[t3] = e3[n3], e3[n3] = r3;
  }
  function Fr(e3, t3) {
    return e3 < t3 ? -1 : +(e3 > t3);
  }
  function Ir(e3, t3) {
    if (e3.length <= 1) return [e3];
    let n3 = [], r3, i3;
    for (let t5 of e3) {
      let e5 = Rr(t5);
      e5 !== 0 && (t5.area = Math.abs(e5), i3 === void 0 && (i3 = e5 < 0), i3 === e5 < 0 ? (r3 && n3.push(r3), r3 = [t5]) : r3.push(t5));
    }
    if (r3 && n3.push(r3), t3 > 1) for (let e5 = 0; e5 < n3.length; e5++) n3[e5].length <= t3 || (Nr(n3[e5], t3, 1, n3[e5].length - 1, Lr), n3[e5] = n3[e5].slice(0, t3));
    return n3;
  }
  function Lr(e3, t3) {
    return t3.area - e3.area;
  }
  function Rr(e3) {
    let t3 = 0;
    for (let n3 = 0, r3 = e3.length, i3 = r3 - 1, a3, o3; n3 < r3; i3 = n3++) a3 = e3[n3], o3 = e3[i3], t3 += (o3.x - a3.x) * (a3.y + o3.y);
    return t3;
  }
  const zr = Math.PI / 180;
  var Br = class {
    constructor(e3) {
      let t3 = zr * 6378.137 * 1e3, n3 = Math.cos(e3 * zr), r3 = 1 / (1 - 0.0066943799901413165 * (1 - n3 * n3)), i3 = Math.sqrt(r3);
      this.kx = t3 * i3 * n3, this.ky = t3 * i3 * r3 * 0.9933056200098587;
    }
    distance(e3, t3) {
      let n3 = this.wrap(e3[0] - t3[0]) * this.kx, r3 = (e3[1] - t3[1]) * this.ky;
      return Math.sqrt(n3 * n3 + r3 * r3);
    }
    pointOnLine(e3, t3) {
      let n3 = 1 / 0, r3, i3, a3, o3;
      for (let s3 = 0; s3 < e3.length - 1; s3++) {
        let c3 = e3[s3][0], l3 = e3[s3][1], u = this.wrap(e3[s3 + 1][0] - c3) * this.kx, d3 = (e3[s3 + 1][1] - l3) * this.ky, f3 = 0;
        (u !== 0 || d3 !== 0) && (f3 = (this.wrap(t3[0] - c3) * this.kx * u + (t3[1] - l3) * this.ky * d3) / (u * u + d3 * d3), f3 > 1 ? (c3 = e3[s3 + 1][0], l3 = e3[s3 + 1][1]) : f3 > 0 && (c3 += u / this.kx * f3, l3 += d3 / this.ky * f3)), u = this.wrap(t3[0] - c3) * this.kx, d3 = (t3[1] - l3) * this.ky;
        let p3 = u * u + d3 * d3;
        p3 < n3 && (n3 = p3, r3 = c3, i3 = l3, a3 = s3, o3 = f3);
      }
      return { point: [r3, i3], index: a3, t: Math.max(0, Math.min(1, o3)) };
    }
    wrap(e3) {
      for (; e3 < -180; ) e3 += 360;
      for (; e3 > 180; ) e3 -= 360;
      return e3;
    }
  };
  function Vr(e3, t3) {
    return t3[0] - e3[0];
  }
  function Hr(e3) {
    return e3[1] - e3[0] + 1;
  }
  function Ur(e3, t3) {
    return e3[1] >= e3[0] && e3[1] < t3;
  }
  function Wr(e3, t3) {
    if (e3[0] > e3[1]) return [null, null];
    let n3 = Hr(e3);
    if (t3) {
      if (n3 === 2) return [e3, null];
      let t5 = Math.floor(n3 / 2);
      return [[e3[0], e3[0] + t5], [e3[0] + t5, e3[1]]];
    }
    if (n3 === 1) return [e3, null];
    let r3 = Math.floor(n3 / 2) - 1;
    return [[e3[0], e3[0] + r3], [e3[0] + r3 + 1, e3[1]]];
  }
  function Gr(e3, t3) {
    if (!Ur(t3, e3.length)) return [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    let n3 = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    for (let r3 = t3[0]; r3 <= t3[1]; ++r3) dr(n3, e3[r3]);
    return n3;
  }
  function Kr(e3) {
    let t3 = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    for (let n3 of e3) for (let e5 of n3) dr(t3, e5);
    return t3;
  }
  function qr(e3) {
    return e3[0] !== -1 / 0 && e3[1] !== -1 / 0 && e3[2] !== 1 / 0 && e3[3] !== 1 / 0;
  }
  function Jr(e3, t3, n3) {
    if (!qr(e3) || !qr(t3)) return NaN;
    let r3 = 0, i3 = 0;
    return e3[2] < t3[0] && (r3 = t3[0] - e3[2]), e3[0] > t3[2] && (r3 = e3[0] - t3[2]), e3[1] > t3[3] && (i3 = e3[1] - t3[3]), e3[3] < t3[1] && (i3 = t3[1] - e3[3]), n3.distance([0, 0], [r3, i3]);
  }
  function Yr(e3, t3, n3) {
    let r3 = n3.pointOnLine(t3, e3);
    return n3.distance(e3, r3.point);
  }
  function Xr(e3, t3, n3, r3, i3) {
    let a3 = Math.min(Yr(e3, [n3, r3], i3), Yr(t3, [n3, r3], i3)), o3 = Math.min(Yr(n3, [e3, t3], i3), Yr(r3, [e3, t3], i3));
    return Math.min(a3, o3);
  }
  function Zr(e3, t3, n3, r3, i3) {
    if (!(Ur(t3, e3.length) && Ur(r3, n3.length))) return 1 / 0;
    let a3 = 1 / 0;
    for (let o3 = t3[0]; o3 < t3[1]; ++o3) {
      let t5 = e3[o3], s3 = e3[o3 + 1];
      for (let e5 = r3[0]; e5 < r3[1]; ++e5) {
        let r4 = n3[e5], o4 = n3[e5 + 1];
        if (hr(t5, s3, r4, o4)) return 0;
        a3 = Math.min(a3, Xr(t5, s3, r4, o4, i3));
      }
    }
    return a3;
  }
  function Qr(e3, t3, n3, r3, i3) {
    if (!(Ur(t3, e3.length) && Ur(r3, n3.length))) return NaN;
    let a3 = 1 / 0;
    for (let o3 = t3[0]; o3 <= t3[1]; ++o3) for (let t5 = r3[0]; t5 <= r3[1]; ++t5) if (a3 = Math.min(a3, i3.distance(e3[o3], n3[t5])), a3 === 0) return a3;
    return a3;
  }
  function $r(e3, t3, n3) {
    if (_r(e3, t3, true)) return 0;
    let r3 = 1 / 0;
    for (let i3 of t3) {
      let t5 = i3[0], a3 = i3[i3.length - 1];
      if (t5 !== a3 && (r3 = Math.min(r3, Yr(e3, [a3, t5], n3)), r3 === 0)) return r3;
      let o3 = n3.pointOnLine(i3, e3);
      if (r3 = Math.min(r3, n3.distance(e3, o3.point)), r3 === 0) return r3;
    }
    return r3;
  }
  function ei(e3, t3, n3, r3) {
    if (!Ur(t3, e3.length)) return NaN;
    for (let r4 = t3[0]; r4 <= t3[1]; ++r4) if (_r(e3[r4], n3, true)) return 0;
    let i3 = 1 / 0;
    for (let a3 = t3[0]; a3 < t3[1]; ++a3) {
      let t5 = e3[a3], o3 = e3[a3 + 1];
      for (let e5 of n3) for (let n4 = 0, a4 = e5.length, s3 = a4 - 1; n4 < a4; s3 = n4++) {
        let a5 = e5[s3], c3 = e5[n4];
        if (hr(t5, o3, a5, c3)) return 0;
        i3 = Math.min(i3, Xr(t5, o3, a5, c3, r3));
      }
    }
    return i3;
  }
  function ti(e3, t3) {
    for (let n3 of e3) for (let e5 of n3) if (_r(e5, t3, true)) return true;
    return false;
  }
  function ni(e3, t3, n3, r3 = 1 / 0) {
    let i3 = Kr(e3), a3 = Kr(t3);
    if (r3 !== 1 / 0 && Jr(i3, a3, n3) >= r3) return r3;
    if (fr(i3, a3)) {
      if (ti(e3, t3)) return 0;
    } else if (ti(t3, e3)) return 0;
    let o3 = 1 / 0;
    for (let r4 of e3) for (let e5 = 0, i4 = r4.length, a4 = i4 - 1; e5 < i4; a4 = e5++) {
      let i5 = r4[a4], s3 = r4[e5];
      for (let e6 of t3) for (let t5 = 0, r5 = e6.length, a5 = r5 - 1; t5 < r5; a5 = t5++) {
        let r6 = e6[a5], c3 = e6[t5];
        if (hr(i5, s3, r6, c3)) return 0;
        o3 = Math.min(o3, Xr(i5, s3, r6, c3, n3));
      }
    }
    return o3;
  }
  function ri(e3, t3, n3, r3, i3, a3) {
    if (!a3) return;
    let o3 = Jr(Gr(r3, a3), i3, n3);
    o3 < t3 && e3.push([o3, a3, [0, 0]]);
  }
  function ii(e3, t3, n3, r3, i3, a3, o3) {
    if (!a3 || !o3) return;
    let s3 = Jr(Gr(r3, a3), Gr(i3, o3), n3);
    s3 < t3 && e3.push([s3, a3, o3]);
  }
  function ai(e3, t3, n3, r3, i3 = 1 / 0) {
    let a3 = Math.min(r3.distance(e3[0], n3[0][0]), i3);
    if (a3 === 0) return a3;
    let o3 = new Mr([[0, [0, e3.length - 1], [0, 0]]], Vr), s3 = Kr(n3);
    for (; o3.length > 0; ) {
      let i4 = o3.pop();
      if (i4[0] >= a3) continue;
      let c3 = i4[1], l3 = t3 ? 50 : 100;
      if (Hr(c3) <= l3) {
        if (!Ur(c3, e3.length)) return NaN;
        if (t3) {
          let t5 = ei(e3, c3, n3, r3);
          if (isNaN(t5) || t5 === 0) return t5;
          a3 = Math.min(a3, t5);
        } else for (let t5 = c3[0]; t5 <= c3[1]; ++t5) {
          let i5 = $r(e3[t5], n3, r3);
          if (a3 = Math.min(a3, i5), a3 === 0) return 0;
        }
      } else {
        let n4 = Wr(c3, t3);
        ri(o3, a3, r3, e3, s3, n4[0]), ri(o3, a3, r3, e3, s3, n4[1]);
      }
    }
    return a3;
  }
  function oi(e3, t3, n3, r3, i3, a3 = 1 / 0) {
    let o3 = Math.min(a3, i3.distance(e3[0], n3[0]));
    if (o3 === 0) return o3;
    let s3 = new Mr([[0, [0, e3.length - 1], [0, n3.length - 1]]], Vr);
    for (; s3.length > 0; ) {
      let a4 = s3.pop();
      if (a4[0] >= o3) continue;
      let c3 = a4[1], l3 = a4[2], u = t3 ? 50 : 100, d3 = r3 ? 50 : 100;
      if (Hr(c3) <= u && Hr(l3) <= d3) {
        if (!Ur(c3, e3.length) && Ur(l3, n3.length)) return NaN;
        let a5;
        if (t3 && r3) a5 = Zr(e3, c3, n3, l3, i3), o3 = Math.min(o3, a5);
        else if (t3 && !r3) {
          let t5 = e3.slice(c3[0], c3[1] + 1);
          for (let e5 = l3[0]; e5 <= l3[1]; ++e5) if (a5 = Yr(n3[e5], t5, i3), o3 = Math.min(o3, a5), o3 === 0) return o3;
        } else if (!t3 && r3) {
          let t5 = n3.slice(l3[0], l3[1] + 1);
          for (let n4 = c3[0]; n4 <= c3[1]; ++n4) if (a5 = Yr(e3[n4], t5, i3), o3 = Math.min(o3, a5), o3 === 0) return o3;
        } else a5 = Qr(e3, c3, n3, l3, i3), o3 = Math.min(o3, a5);
      } else {
        let a5 = Wr(c3, t3), u3 = Wr(l3, r3);
        ii(s3, o3, i3, e3, n3, a5[0], u3[0]), ii(s3, o3, i3, e3, n3, a5[0], u3[1]), ii(s3, o3, i3, e3, n3, a5[1], u3[0]), ii(s3, o3, i3, e3, n3, a5[1], u3[1]);
      }
    }
    return o3;
  }
  function si(e3, t3) {
    let n3 = e3.geometry(), r3 = n3.flat().map((t5) => or([t5.x, t5.y], e3.canonical));
    if (n3.length === 0) return NaN;
    let i3 = new Br(r3[0][1]), a3 = 1 / 0;
    for (let e5 of t3) {
      switch (e5.type) {
        case `Point`:
          a3 = Math.min(a3, oi(r3, false, [e5.coordinates], false, i3, a3));
          break;
        case `LineString`:
          a3 = Math.min(a3, oi(r3, false, e5.coordinates, true, i3, a3));
          break;
        case `Polygon`:
          a3 = Math.min(a3, ai(r3, false, e5.coordinates, i3, a3));
      }
      if (a3 === 0) return a3;
    }
    return a3;
  }
  function ci(e3, t3) {
    let n3 = e3.geometry(), r3 = n3.flat().map((t5) => or([t5.x, t5.y], e3.canonical));
    if (n3.length === 0) return NaN;
    let i3 = new Br(r3[0][1]), a3 = 1 / 0;
    for (let e5 of t3) {
      switch (e5.type) {
        case `Point`:
          a3 = Math.min(a3, oi(r3, true, [e5.coordinates], false, i3, a3));
          break;
        case `LineString`:
          a3 = Math.min(a3, oi(r3, true, e5.coordinates, true, i3, a3));
          break;
        case `Polygon`:
          a3 = Math.min(a3, ai(r3, true, e5.coordinates, i3, a3));
      }
      if (a3 === 0) return a3;
    }
    return a3;
  }
  function li(e3, t3) {
    let n3 = e3.geometry();
    if (n3.length === 0 || n3[0].length === 0) return NaN;
    let r3 = Ir(n3, 0).map((t5) => t5.map((t6) => t6.map((t7) => or([t7.x, t7.y], e3.canonical)))), i3 = new Br(r3[0][0][0][1]), a3 = 1 / 0;
    for (let e5 of t3) for (let t5 of r3) {
      switch (e5.type) {
        case `Point`:
          a3 = Math.min(a3, ai([e5.coordinates], false, t5, i3, a3));
          break;
        case `LineString`:
          a3 = Math.min(a3, ai(e5.coordinates, true, t5, i3, a3));
          break;
        case `Polygon`:
          a3 = Math.min(a3, ni(t5, e5.coordinates, i3, a3));
      }
      if (a3 === 0) return a3;
    }
    return a3;
  }
  function ui(e3) {
    return e3.type === `MultiPolygon` ? e3.coordinates.map((e5) => ({ type: `Polygon`, coordinates: e5 })) : e3.type === `MultiLineString` ? e3.coordinates.map((e5) => ({ type: `LineString`, coordinates: e5 })) : e3.type === `MultiPoint` ? e3.coordinates.map((e5) => ({ type: `Point`, coordinates: e5 })) : [e3];
  }
  var di = class e3 {
    constructor(e5, t3) {
      this.type = P, this.geojson = e5, this.geometries = t3;
    }
    static parse(t3, n3) {
      if (t3.length !== 2) return n3.error(`'distance' expression requires exactly one argument, but found ${t3.length - 1} instead.`);
      let r3 = en(t3[1]) ? rr(t3[1]) : null;
      return r3 ? new e3(t3[1], r3.flatMap((e5) => ui(e5))) : n3.error(`'distance' expression requires valid geojson object that contains polygon geometry type.`);
    }
    evaluate(e5) {
      if (e5.geometry() != null && e5.canonicalID() != null) {
        if (e5.geometryType() === `Point`) return si(e5, this.geometries);
        if (e5.geometryType() === `LineString`) return ci(e5, this.geometries);
        if (e5.geometryType() === `Polygon`) return li(e5, this.geometries);
      }
      return NaN;
    }
    eachChild() {
    }
    outputDefined() {
      return true;
    }
  }, fi = class e3 {
    constructor(e5) {
      let t3 = null;
      for (let n3 of e5) if (!t3) t3 = n3.type;
      else if (t3 === n3.type) continue;
      else {
        t3 = L;
        break;
      }
      this.type = Be(t3 ?? L, e5.length), this.arr = e5;
    }
    static parse(t3, n3) {
      if (t3.length !== 2) return n3.error(`'semiliteral' expression requires exactly one argument, but found ${t3.length - 1} instead.`);
      if (!en(t3[1])) return n3.error(`invalid value of type "${typeof t3[1]}"`);
      let r3 = t3[1], i3 = U(r3);
      if (i3.kind === `array`) {
        let t5 = r3, i4 = n3.concat(1), a3 = [];
        for (let e5 = 0; e5 < t5.length; e5++) {
          let n4 = i4.parse(t5[e5], e5, L);
          if (!n4) return null;
          a3.push(n4);
        }
        return new e3(a3);
      }
      return new nn(i3, r3);
    }
    evaluate(e5) {
      return this.arr.map((t3) => t3.evaluate(e5));
    }
    eachChild(e5) {
      this.arr.forEach(e5);
    }
    outputDefined() {
      return this.arr.every((e5) => e5.outputDefined());
    }
  }, pi = class e3 {
    constructor(e5) {
      this.key = e5, this.type = L;
    }
    static parse(t3, n3) {
      if (t3.length !== 2) return n3.error(`Expected 1 argument, but found ${t3.length - 1} instead.`);
      let r3 = t3[1];
      return r3 == null ? n3.error(`Global state property must be defined.`) : typeof r3 == `string` ? new e3(r3) : n3.error(`Global state property must be string, but found ${typeof t3[1]} instead.`);
    }
    evaluate(e5) {
      var _a3;
      let t3 = (_a3 = e5.globals) == null ? void 0 : _a3.globalState;
      return !t3 || Object.keys(t3).length === 0 ? null : Dt(t3, this.key) ?? null;
    }
    eachChild() {
    }
    outputDefined() {
      return false;
    }
  };
  const mi = { "==": Un, "!=": Wn, ">": Kn, "<": Gn, ">=": Jn, "<=": qn, array: an, at: pn, boolean: an, case: _n, coalesce: On, collator: Yn, format: Zn, image: Qn, in: mn, "index-of": hn, interpolate: Tn, "interpolate-hcl": Tn, "interpolate-lab": Tn, "interpolate-oklch": Tn, "interpolate-oklab": Tn, length: $n, let: dn, literal: nn, match: gn, number: an, "number-format": Xn, object: an, semiliteral: fi, slice: vn, step: bn, string: an, "to-boolean": sn, "to-color": sn, "to-number": sn, "to-string": sn, var: fn, within: jr, distance: di, "global-state": pi }, hi = [`pitch`, `bearing`, `distance-from-camera`];
  var gi = class e3 {
    constructor(e5, t3, n3, r3, i3) {
      this.name = e5, this.type = t3, this._evaluate = n3, this.args = r3, this.key = i3;
    }
    evaluate(e5) {
      return this._evaluate(e5, this.args, this.key);
    }
    eachChild(e5) {
      this.args.forEach(e5);
    }
    outputDefined() {
      return false;
    }
    static parse(t3, n3) {
      let r3 = t3[0], i3 = e3.definitions[r3];
      if (!i3) return n3.error(`Unknown expression "${r3}". If you wanted a literal array, use ["literal", [...]].`, 0);
      let a3 = Array.isArray(i3) ? i3[0] : i3.type, o3 = Array.isArray(i3) ? [[i3[1], i3[2]]] : i3.overloads, s3 = o3.filter(([e5]) => !Array.isArray(e5) || e5.length === t3.length - 1), c3 = null;
      for (let [i4, o4] of s3) {
        c3 = new un(n3.registry, Ci, n3.path, null, n3.scope);
        let s4 = [], l3 = false;
        for (let e5 = 1; e5 < t3.length; e5++) {
          let n4 = t3[e5], r4 = Array.isArray(i4) ? i4[e5 - 1] : i4.type, a4 = c3.parse(n4, 1 + s4.length, r4);
          if (!a4) {
            l3 = true;
            break;
          }
          s4.push(a4);
        }
        if (!l3) {
          if (Array.isArray(i4) && i4.length !== s4.length) c3.error(`Expected ${i4.length} arguments, but found ${s4.length} instead.`);
          else {
            for (let e5 = 0; e5 < s4.length; e5++) {
              let t5 = Array.isArray(i4) ? i4[e5] : i4.type, n4 = s4[e5];
              c3.concat(e5 + 1).checkSubtype(t5, n4.type);
            }
            if (c3.errors.length === 0) return new e3(r3, a3, o4, s4, n3.key);
          }
        }
      }
      if (s3.length === 1) n3.errors.push(...c3.errors);
      else {
        let e5 = (s3.length ? s3 : o3).map(([e6]) => Si(e6)).join(` | `), r4 = [];
        for (let e6 = 1; e6 < t3.length; e6++) {
          let i4 = n3.parse(t3[e6], 1 + r4.length);
          if (!i4) return null;
          r4.push(R(i4.type));
        }
        n3.error(`Expected arguments of type ${e5}, but found (${r4.join(`, `)}) instead.`);
      }
      return null;
    }
    static register(t3, n3) {
      e3.definitions = n3;
      for (let r3 in n3) t3[r3] = e3;
    }
  };
  function _i(e3, [t3, n3, r3, i3], a3) {
    t3 = t3.evaluate(e3), n3 = n3.evaluate(e3), r3 = r3.evaluate(e3);
    let o3 = i3 ? i3.evaluate(e3) : 1, s3 = $t(t3, n3, r3, o3);
    if (s3) throw new H(s3, a3);
    return new V(t3 / 255, n3 / 255, r3 / 255, o3, false);
  }
  function vi(e3, t3) {
    return e3 in t3 && t3[e3] !== void 0;
  }
  function yi(e3, t3) {
    let n3 = t3[e3];
    return n3 === void 0 ? null : n3;
  }
  function bi(e3, t3, n3, r3) {
    for (; n3 <= r3; ) {
      let i3 = n3 + r3 >> 1;
      if (t3[i3] === e3) return true;
      t3[i3] > e3 ? r3 = i3 - 1 : n3 = i3 + 1;
    }
    return false;
  }
  function xi(e3) {
    return { type: e3 };
  }
  gi.register(mi, { error: [Me, [F], (e3, [t3], n3) => {
    throw new H(t3.evaluate(e3), n3);
  }], typeof: [F, [L], (e3, [t3]) => R(U(t3.evaluate(e3)))], "to-rgba": [Be(P, 4), [ke], (e3, [t3]) => {
    let [n3, r3, i3, a3] = t3.evaluate(e3).rgb;
    return [n3 * 255, r3 * 255, i3 * 255, a3];
  }], rgb: [ke, [P, P, P], _i], rgba: [ke, [P, P, P, P], _i], has: { type: I, overloads: [[[F], (e3, [t3]) => vi(t3.evaluate(e3), e3.properties())], [[F, je], (e3, [t3, n3]) => vi(t3.evaluate(e3), n3.evaluate(e3))]] }, get: { type: L, overloads: [[[F], (e3, [t3]) => yi(t3.evaluate(e3), e3.properties())], [[F, je], (e3, [t3, n3]) => yi(t3.evaluate(e3), n3.evaluate(e3))]] }, "feature-state": [L, [F], (e3, [t3]) => yi(t3.evaluate(e3), e3.featureState || {})], properties: [je, [], (e3) => e3.properties()], "geometry-type": [F, [], (e3) => e3.geometryType()], id: [L, [], (e3) => e3.id()], zoom: [P, [], (e3) => e3.globals.zoom], pitch: [P, [], (e3) => e3.globals.pitch || 0], bearing: [P, [], (e3) => e3.globals.bearing || 0], "distance-from-camera": [P, [], (e3) => e3.globals.distanceFromCamera ?? 1], "heatmap-density": [P, [], (e3) => e3.globals.heatmapDensity || 0], elevation: [P, [], (e3) => e3.globals.elevation || 0], "line-progress": [P, [], (e3) => e3.globals.lineProgress || 0], accumulated: [L, [], (e3) => e3.globals.accumulated === void 0 ? null : e3.globals.accumulated], "+": [P, xi(P), (e3, t3) => {
    let n3 = 0;
    for (let r3 of t3) n3 += r3.evaluate(e3);
    return n3;
  }], "*": [P, xi(P), (e3, t3) => {
    let n3 = 1;
    for (let r3 of t3) n3 *= r3.evaluate(e3);
    return n3;
  }], "-": { type: P, overloads: [[[P, P], (e3, [t3, n3]) => t3.evaluate(e3) - n3.evaluate(e3)], [[P], (e3, [t3]) => -t3.evaluate(e3)]] }, "/": [P, [P, P], (e3, [t3, n3]) => t3.evaluate(e3) / n3.evaluate(e3)], "%": [P, [P, P], (e3, [t3, n3]) => t3.evaluate(e3) % n3.evaluate(e3)], ln2: [P, [], () => Math.LN2], pi: [P, [], () => Math.PI], e: [P, [], () => Math.E], "^": [P, [P, P], (e3, [t3, n3]) => t3.evaluate(e3) ** +n3.evaluate(e3)], sqrt: [P, [P], (e3, [t3]) => Math.sqrt(t3.evaluate(e3))], log10: [P, [P], (e3, [t3]) => Math.log(t3.evaluate(e3)) / Math.LN10], ln: [P, [P], (e3, [t3]) => Math.log(t3.evaluate(e3))], log2: [P, [P], (e3, [t3]) => Math.log(t3.evaluate(e3)) / Math.LN2], sin: [P, [P], (e3, [t3]) => Math.sin(t3.evaluate(e3))], cos: [P, [P], (e3, [t3]) => Math.cos(t3.evaluate(e3))], tan: [P, [P], (e3, [t3]) => Math.tan(t3.evaluate(e3))], asin: [P, [P], (e3, [t3]) => Math.asin(t3.evaluate(e3))], acos: [P, [P], (e3, [t3]) => Math.acos(t3.evaluate(e3))], atan: [P, [P], (e3, [t3]) => Math.atan(t3.evaluate(e3))], min: [P, xi(P), (e3, t3) => Math.min(...t3.map((t5) => t5.evaluate(e3)))], max: [P, xi(P), (e3, t3) => Math.max(...t3.map((t5) => t5.evaluate(e3)))], abs: [P, [P], (e3, [t3]) => Math.abs(t3.evaluate(e3))], round: [P, [P], (e3, [t3]) => {
    let n3 = t3.evaluate(e3);
    return n3 < 0 ? -Math.round(-n3) : Math.round(n3);
  }], floor: [P, [P], (e3, [t3]) => Math.floor(t3.evaluate(e3))], ceil: [P, [P], (e3, [t3]) => Math.ceil(t3.evaluate(e3))], "filter-==": [I, [F, L], (e3, [t3, n3]) => e3.properties()[t3.value] === n3.value], "filter-id-==": [I, [L], (e3, [t3]) => e3.id() === t3.value], "filter-type-==": [I, [F], (e3, [t3]) => e3.geometryType() === t3.value], "filter-<": [I, [F, L], (e3, [t3, n3]) => {
    let r3 = e3.properties()[t3.value], i3 = n3.value;
    return typeof r3 == typeof i3 && r3 < i3;
  }], "filter-id-<": [I, [L], (e3, [t3]) => {
    let n3 = e3.id(), r3 = t3.value;
    return typeof n3 == typeof r3 && n3 < r3;
  }], "filter->": [I, [F, L], (e3, [t3, n3]) => {
    let r3 = e3.properties()[t3.value], i3 = n3.value;
    return typeof r3 == typeof i3 && r3 > i3;
  }], "filter-id->": [I, [L], (e3, [t3]) => {
    let n3 = e3.id(), r3 = t3.value;
    return typeof n3 == typeof r3 && n3 > r3;
  }], "filter-<=": [I, [F, L], (e3, [t3, n3]) => {
    let r3 = e3.properties()[t3.value], i3 = n3.value;
    return typeof r3 == typeof i3 && r3 <= i3;
  }], "filter-id-<=": [I, [L], (e3, [t3]) => {
    let n3 = e3.id(), r3 = t3.value;
    return typeof n3 == typeof r3 && n3 <= r3;
  }], "filter->=": [I, [F, L], (e3, [t3, n3]) => {
    let r3 = e3.properties()[t3.value], i3 = n3.value;
    return typeof r3 == typeof i3 && r3 >= i3;
  }], "filter-id->=": [I, [L], (e3, [t3]) => {
    let n3 = e3.id(), r3 = t3.value;
    return typeof n3 == typeof r3 && n3 >= r3;
  }], "filter-has": [I, [L], (e3, [t3]) => {
    let n3 = t3.value, r3 = e3.properties();
    return n3 in r3 && r3[n3] !== void 0;
  }], "filter-has-id": [I, [], (e3) => e3.id() !== null && e3.id() !== void 0], "filter-type-in": [I, [Be(F)], (e3, [t3]) => t3.value.indexOf(e3.geometryType()) >= 0], "filter-id-in": [I, [Be(L)], (e3, [t3]) => t3.value.indexOf(e3.id()) >= 0], "filter-in-small": [I, [F, Be(L)], (e3, [t3, n3]) => n3.value.indexOf(e3.properties()[t3.value]) >= 0], "filter-in-large": [I, [F, Be(L)], (e3, [t3, n3]) => bi(e3.properties()[t3.value], n3.value, 0, n3.value.length - 1)], all: { type: I, overloads: [[[I, I], (e3, [t3, n3]) => t3.evaluate(e3) && n3.evaluate(e3)], [xi(I), (e3, t3) => {
    for (let n3 of t3) if (!n3.evaluate(e3)) return false;
    return true;
  }]] }, any: { type: I, overloads: [[[I, I], (e3, [t3, n3]) => t3.evaluate(e3) || n3.evaluate(e3)], [xi(I), (e3, t3) => {
    for (let n3 of t3) if (n3.evaluate(e3)) return true;
    return false;
  }]] }, "!": [I, [I], (e3, [t3]) => !t3.evaluate(e3)], "is-supported-script": [I, [F], (e3, [t3]) => {
    let n3 = e3.globals && e3.globals.isSupportedScript;
    return !n3 || n3(t3.evaluate(e3));
  }], upcase: [F, [F], (e3, [t3]) => t3.evaluate(e3).toUpperCase()], downcase: [F, [F], (e3, [t3]) => t3.evaluate(e3).toLowerCase()], concat: [F, xi(L), (e3, t3) => t3.map((t5) => tn(t5.evaluate(e3))).join(``)], split: [Be(F), [F, F], (e3, [t3, n3]) => t3.evaluate(e3).split(n3.evaluate(e3))], join: [F, [Be(F), F], (e3, [t3, n3]) => t3.evaluate(e3).join(n3.evaluate(e3))], "resolved-locale": [F, [Ne], (e3, [t3]) => t3.evaluate(e3).resolvedLocale()] });
  function Si(e3) {
    return Array.isArray(e3) ? `(${e3.map(R).join(`, `)})` : `(${R(e3.type)}...)`;
  }
  function Ci(e3) {
    if (e3 instanceof fn) return Ci(e3.boundExpression);
    if (e3 instanceof gi && e3.name === `error` || e3 instanceof Yn || e3 instanceof jr || e3 instanceof di || e3 instanceof pi) return false;
    let t3 = e3 instanceof sn || e3 instanceof an, n3 = true;
    return e3.eachChild((e5) => {
      n3 && (n3 = t3 ? Ci(e5) : e5 instanceof nn);
    }), n3 ? wi(e3) && Ei(e3, [`zoom`, ...hi, `heatmap-density`, `elevation`, `line-progress`, `accumulated`, `is-supported-script`]) : false;
  }
  function wi(e3) {
    if (e3 instanceof gi && (e3.name === `get` && e3.args.length === 1 || e3.name === `feature-state` || e3.name === `has` && e3.args.length === 1 || e3.name === `properties` || e3.name === `geometry-type` || e3.name === `id` || /^filter-/.test(e3.name)) || e3 instanceof jr || e3 instanceof di) return false;
    let t3 = true;
    return e3.eachChild((e5) => {
      t3 && !wi(e5) && (t3 = false);
    }), t3;
  }
  function Ti(e3) {
    if (e3 instanceof gi && e3.name === `feature-state`) return false;
    let t3 = true;
    return e3.eachChild((e5) => {
      t3 && !Ti(e5) && (t3 = false);
    }), t3;
  }
  function Ei(e3, t3) {
    if (e3 instanceof gi && t3.indexOf(e3.name) >= 0) return false;
    let n3 = true;
    return e3.eachChild((e5) => {
      n3 && !Ei(e5, t3) && (n3 = false);
    }), n3;
  }
  function Di(e3) {
    return { result: `success`, value: e3 };
  }
  function Oi(e3) {
    return { result: `error`, value: e3 };
  }
  function ki(e3) {
    return e3[`property-type`] === `data-driven` || e3[`property-type`] === `cross-faded-data-driven`;
  }
  function Ai(e3) {
    return !!e3.expression && e3.expression.parameters.indexOf(`zoom`) > -1;
  }
  function ji(e3) {
    return !!e3.expression && e3.expression.interpolated;
  }
  function Mi(e3) {
    return Sn(e3, Number) ? `number` : Sn(e3, String) ? `string` : Sn(e3, Boolean) ? `boolean` : Array.isArray(e3) ? `array` : e3 === null ? `null` : typeof e3;
  }
  function Ni(e3) {
    return typeof e3 == `object` && !!e3 && !Array.isArray(e3) && U(e3) === je;
  }
  function Pi(e3) {
    return e3;
  }
  function Fi(e3) {
    switch (e3.type) {
      case `color`:
        return V.parse;
      case `padding`:
        return Kt.parse;
      case `numberArray`:
        return qt.parse;
      case `colorArray`:
        return Jt.parse;
      default:
        return null;
    }
  }
  function Ii(e3) {
    switch (e3) {
      case `exponential`:
        return Vi;
      case `interval`:
        return Bi;
      case `categorical`:
        return zi;
      case `identity`:
        return Hi;
      default:
        throw Error(`Unknown function type "${e3}"`);
    }
  }
  function Li(e3, t3) {
    let n3 = e3.stops && typeof e3.stops[0][0] == `object`, r3 = n3 || e3.property !== void 0, i3 = n3 || !r3, a3 = e3.type || (ji(t3) ? `exponential` : `interval`), o3 = Fi(t3);
    if (o3 && (e3 = { ...e3 }, e3.stops && (e3.stops = e3.stops.map((e5) => [e5[0], o3(e5[1])])), e3.default ? e3.default = o3(e3.default) : e3.default = o3(t3.default)), e3.colorSpace && !Vt(e3.colorSpace)) throw Error(`Unknown color space: "${e3.colorSpace}"`);
    let s3 = Ii(a3), c3, l3;
    if (a3 === `categorical`) {
      c3 = /* @__PURE__ */ Object.create(null);
      for (let t5 of e3.stops) c3[t5[0]] = t5[1];
      l3 = typeof e3.stops[0][0];
    }
    if (n3) {
      let n4 = {}, r4 = [];
      for (let t5 = 0; t5 < e3.stops.length; t5++) {
        let i5 = e3.stops[t5], a5 = i5[0].zoom;
        n4[a5] === void 0 && (n4[a5] = { zoom: a5, type: e3.type, property: e3.property, default: e3.default, colorSpace: e3.colorSpace, stops: [] }, r4.push(a5)), n4[a5].stops.push([i5[0].value, i5[1]]);
      }
      let i4 = [];
      for (let e5 of r4) i4.push([n4[e5].zoom, Li(n4[e5], t3)]);
      let a4 = { name: `linear` };
      return { kind: `composite`, interpolationType: a4, interpolationFactor: Tn.interpolationFactor.bind(void 0, a4), zoomStops: i4.map((e5) => e5[0]), evaluate({ zoom: n5 }, r5) {
        return Vi({ stops: i4, base: e3.base, colorSpace: e3.colorSpace }, t3, n5).evaluate(n5, r5);
      } };
    }
    if (i3) {
      let n4 = a3 === `exponential` ? { name: `exponential`, base: e3.base === void 0 ? 1 : e3.base } : null;
      return { kind: `camera`, interpolationType: n4, interpolationFactor: Tn.interpolationFactor.bind(void 0, n4), zoomStops: e3.stops.map((e5) => e5[0]), evaluate: ({ zoom: n5 }) => s3(e3, t3, n5, c3, l3) };
    }
    return { kind: `source`, evaluate(n4, r4) {
      let i4 = r4 && r4.properties ? r4.properties[e3.property] : void 0;
      return i4 === void 0 ? Ri(e3.default, t3.default) : s3(e3, t3, i4, c3, l3);
    } };
  }
  function Ri(e3, t3, n3) {
    if (e3 !== void 0) return e3;
    if (t3 !== void 0) return t3;
    if (n3 !== void 0) return n3;
  }
  function zi(e3, t3, n3, r3, i3) {
    return Ri(typeof n3 === i3 ? r3[n3] : void 0, e3.default, t3.default);
  }
  function Bi(e3, t3, n3) {
    if (Mi(n3) !== `number`) return Ri(e3.default, t3.default);
    let r3 = e3.stops.length;
    if (r3 === 1 || n3 <= e3.stops[0][0]) return e3.stops[0][1];
    if (n3 >= e3.stops[r3 - 1][0]) return e3.stops[r3 - 1][1];
    let i3 = yn(e3.stops.map((e5) => e5[0]), n3, ``);
    return e3.stops[i3][1];
  }
  function Vi(e3, t3, n3) {
    let r3 = e3.base === void 0 ? 1 : e3.base;
    if (Mi(n3) !== `number`) return Ri(e3.default, t3.default);
    let i3 = e3.stops.length;
    if (i3 === 1 || n3 <= e3.stops[0][0]) return e3.stops[0][1];
    if (n3 >= e3.stops[i3 - 1][0]) return e3.stops[i3 - 1][1];
    let a3 = yn(e3.stops.map((e5) => e5[0]), n3, ``), o3 = Ui(n3, r3, e3.stops[a3][0], e3.stops[a3 + 1][0]), s3 = e3.stops[a3][1], c3 = e3.stops[a3 + 1][1], l3 = Dn[t3.type] || Pi;
    return typeof s3.evaluate == `function` ? { evaluate(...t5) {
      let n4 = s3.evaluate.apply(void 0, t5), r4 = c3.evaluate.apply(void 0, t5);
      if (n4 !== void 0 && r4 !== void 0) return l3(n4, r4, o3, e3.colorSpace);
    } } : l3(s3, c3, o3, e3.colorSpace);
  }
  function Hi(e3, t3, n3) {
    switch (t3.type) {
      case `color`:
        n3 = V.parse(n3);
        break;
      case `formatted`:
        n3 = Gt.fromString(n3.toString());
        break;
      case `resolvedImage`:
        n3 = Zt.fromString(n3.toString());
        break;
      case `padding`:
        n3 = Kt.parse(n3);
        break;
      case `colorArray`:
        n3 = Jt.parse(n3);
        break;
      case `numberArray`:
        n3 = qt.parse(n3);
        break;
      default:
        Mi(n3) === t3.type || t3.type === `enum` && t3.values[n3] || (n3 = void 0);
    }
    return Ri(n3, e3.default, t3.default);
  }
  function Ui(e3, t3, n3, r3) {
    let i3 = r3 - n3, a3 = e3 - n3;
    return i3 === 0 ? 0 : t3 === 1 ? a3 / i3 : (t3 ** +a3 - 1) / (t3 ** +i3 - 1);
  }
  var Wi = class {
    constructor(e3, t3, n3, r3) {
      this.expression = e3, this._warningHistory = {}, this._evaluator = new ln(), this._defaultValue = n3 ? ia(n3) : null, this._enumValues = n3 && n3.type === `enum` ? n3.values : null, this._globalState = r3, this._rootKey = t3;
    }
    evaluateWithoutErrorHandling(e3, t3, n3, r3, i3, a3) {
      return this._globalState && (e3 = aa(e3, this._globalState)), this._evaluator.globals = e3, this._evaluator.feature = t3, this._evaluator.featureState = n3, this._evaluator.canonical = r3, this._evaluator.availableImages = i3 || null, this._evaluator.formattedSection = a3, this.expression.evaluate(this._evaluator);
    }
    evaluate(e3, t3, n3, r3, i3, a3) {
      this._globalState && (e3 = aa(e3, this._globalState)), this._evaluator.globals = e3, this._evaluator.feature = t3 || null, this._evaluator.featureState = n3 || null, this._evaluator.canonical = r3, this._evaluator.availableImages = i3 || null, this._evaluator.formattedSection = a3 || null;
      try {
        let e5 = this.expression.evaluate(this._evaluator);
        if (e5 == null || typeof e5 == `number` && e5 !== e5) return this._defaultValue;
        if (this._enumValues && !(e5 in this._enumValues)) throw new H(`Expected value to be one of ${Object.keys(this._enumValues).map((e6) => JSON.stringify(e6)).join(`, `)}, but found ${JSON.stringify(e5)} instead.`, ``);
        return e5;
      } catch (e5) {
        let t5 = e5 instanceof H ? e5.path : ``, n4 = `${t5}|${e5.message}`;
        return this._warningHistory[n4] || (this._warningHistory[n4] = true, typeof console < `u` && console.warn(Gi(this._rootKey, t5, e5.message, this._defaultValue))), this._defaultValue;
      }
    }
  };
  function Gi(e3, t3, n3, r3) {
    return `${e3}${t3}: ${n3}${r3 == null ? `` : ` Falling back to ${String(r3)}.`}`;
  }
  function Ki(e3) {
    if (!e3) throw Error(`rootKey must identify the location of the expression in the style JSON, e.g. "layers[3].paint.line-width".`);
  }
  function qi(e3) {
    return Array.isArray(e3) && e3.length > 0 && typeof e3[0] == `string` && Dt(mi, e3[0]) !== void 0;
  }
  function Ji(e3, t3, n3, r3) {
    Ki(t3);
    let i3 = new un(mi, Ci, [], n3 ? ra(n3) : void 0), a3 = i3.parse(e3, void 0, void 0, void 0, n3 && n3.type === `string` ? { typeAnnotation: `coerce` } : void 0);
    return a3 ? Di(new Wi(a3, t3, n3, r3)) : Oi(i3.errors);
  }
  var Yi = class {
    constructor(e3, t3, n3) {
      this.kind = e3, this._styleExpression = t3, this.isStateDependent = e3 !== `constant` && !Ti(t3.expression), this.globalStateRefs = na(t3.expression), this._globalState = n3;
    }
    evaluateWithoutErrorHandling(e3, t3, n3, r3, i3, a3) {
      return this._globalState && (e3 = aa(e3, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e3, t3, n3, r3, i3, a3);
    }
    evaluate(e3, t3, n3, r3, i3, a3) {
      return this._globalState && (e3 = aa(e3, this._globalState)), this._styleExpression.evaluate(e3, t3, n3, r3, i3, a3);
    }
  }, Xi = class {
    constructor(e3, t3, n3, r3, i3) {
      this.kind = e3, this.zoomStops = n3, this._styleExpression = t3, this.isStateDependent = e3 !== `camera` && !Ti(t3.expression), this.globalStateRefs = na(t3.expression), this.interpolationType = r3, this._globalState = i3;
    }
    evaluateWithoutErrorHandling(e3, t3, n3, r3, i3, a3) {
      return this._globalState && (e3 = aa(e3, this._globalState)), this._styleExpression.evaluateWithoutErrorHandling(e3, t3, n3, r3, i3, a3);
    }
    evaluate(e3, t3, n3, r3, i3, a3) {
      return this._globalState && (e3 = aa(e3, this._globalState)), this._styleExpression.evaluate(e3, t3, n3, r3, i3, a3);
    }
    interpolationFactor(e3, t3, n3) {
      return this.interpolationType ? Tn.interpolationFactor(this.interpolationType, e3, t3, n3) : 0;
    }
  };
  function Zi(e3) {
    return e3._styleExpression !== void 0;
  }
  function Qi(e3, t3, n3, r3) {
    let i3 = Ji(e3, t3, n3, r3);
    if (i3.result === `error`) return i3;
    let a3 = i3.value.expression, o3 = wi(a3);
    if (!o3 && !ki(n3)) return Oi([new Ee(``, `data expressions not supported`)]);
    let s3 = Ei(a3, [`zoom`]);
    if (!s3 && !Ai(n3)) return Oi([new Ee(``, `zoom expressions not supported`)]);
    if (!Ei(a3, hi)) return Oi([new Ee(``, `"pitch", "bearing" and "distance-from-camera" expressions are only supported in symbol layer filters.`)]);
    let c3 = ta(a3);
    if (!c3 && !s3) return Oi([new Ee(``, `"zoom" expression may only be used as input to a top-level "step" or "interpolate" expression.`)]);
    if (c3 instanceof Ee) return Oi([c3]);
    if (c3 instanceof Tn && !ji(n3)) return Oi([new Ee(``, `"interpolate" expressions cannot be used with this property`)]);
    if (!c3) return Di(o3 ? new Yi(`constant`, i3.value, r3) : new Yi(`source`, i3.value, r3));
    let l3 = c3 instanceof Tn ? c3.interpolation : void 0;
    return Di(o3 ? new Xi(`camera`, i3.value, c3.labels, l3, r3) : new Xi(`composite`, i3.value, c3.labels, l3, r3));
  }
  var $i = class e3 {
    constructor(e5, t3, n3) {
      this.isStateDependent = false, this.globalStateRefs = /* @__PURE__ */ new Set(), this._globalState = null, Ki(t3), this._parameters = e5, this._specification = n3, this._rootKey = t3, this._defaultValue = ia(n3), this._warningHistory = {};
      let r3 = Li(this._parameters, this._specification);
      this.kind = r3.kind, this.interpolationFactor = r3.interpolationFactor, this.zoomStops = r3.zoomStops, this.interpolationType = r3.interpolationType, this._innerEvaluate = r3.evaluate;
    }
    evaluate(e5, t3) {
      try {
        return this._innerEvaluate(e5, t3);
      } catch (e6) {
        let t5 = e6 instanceof Error ? e6.message : String(e6), n3 = `|${t5}`;
        return this._warningHistory[n3] || (this._warningHistory[n3] = true, typeof console < `u` && console.warn(Gi(this._rootKey, ``, t5, this._defaultValue))), this._defaultValue;
      }
    }
    static deserialize(t3) {
      return new e3(t3._parameters, t3._rootKey, t3._specification);
    }
    static serialize(e5) {
      return { _parameters: e5._parameters, _specification: e5._specification, _rootKey: e5._rootKey };
    }
  };
  function ea(e3, t3, n3, r3) {
    if (Ni(e3)) return new $i(e3, t3, n3);
    if (qi(e3)) {
      let i3 = Qi(e3, t3, n3, r3);
      if (i3.result === `error`) throw Error(i3.value.map((e5) => `${e5.key}: ${e5.message}`).join(`, `));
      return i3.value;
    }
    {
      let t5 = e3;
      return n3.type === `color` && typeof e3 == `string` ? t5 = V.parse(e3) : n3.type === `padding` && (typeof e3 == `number` || Array.isArray(e3)) ? t5 = Kt.parse(e3) : n3.type === `numberArray` && (typeof e3 == `number` || Array.isArray(e3)) ? t5 = qt.parse(e3) : n3.type === `colorArray` && (typeof e3 == `string` || Array.isArray(e3)) ? t5 = Jt.parse(e3) : n3.type === `variableAnchorOffsetCollection` && Array.isArray(e3) ? t5 = Xt.parse(e3) : n3.type === `projectionDefinition` && typeof e3 == `string` && (t5 = Qt.parse(e3)), { globalStateRefs: /* @__PURE__ */ new Set(), _globalState: null, kind: `constant`, evaluate: () => t5 };
    }
  }
  function ta(e3, t3 = /* @__PURE__ */ new Map()) {
    if (t3.has(e3)) return t3.get(e3);
    let n3 = null;
    if (e3 instanceof dn) n3 = ta(e3.result, t3);
    else if (e3 instanceof On) {
      for (let r3 of e3.args) if (n3 = ta(r3, t3)) break;
    } else (e3 instanceof bn || e3 instanceof Tn) && e3.input instanceof gi && e3.input.name === `zoom` && (n3 = e3);
    return n3 instanceof Ee ? (t3.set(e3, n3), n3) : (e3.eachChild((e5) => {
      let r3 = ta(e5, t3);
      r3 instanceof Ee ? n3 = r3 : !n3 && r3 ? n3 = new Ee(``, `"zoom" expression may only be used as input to a top-level "step" or "interpolate" expression.`) : n3 && r3 && n3 !== r3 && (n3 = new Ee(``, `Only one zoom-based "step" or "interpolate" subexpression may be used in an expression.`));
    }), t3.set(e3, n3), n3);
  }
  function na(e3, t3 = /* @__PURE__ */ new Set()) {
    return e3 instanceof pi && t3.add(e3.key), e3.eachChild((e5) => {
      na(e5, t3);
    }), t3;
  }
  function ra(e3) {
    let t3 = { color: ke, string: F, number: P, enum: F, boolean: I, formatted: Pe, padding: Fe, numberArray: Le, colorArray: Ie, projectionDefinition: Ae, resolvedImage: Re, variableAnchorOffsetCollection: ze };
    return e3.type === `array` ? Be(t3[e3.value] || L, e3.length) : t3[e3.type];
  }
  function ia(e3) {
    if (e3.type === `color` && Ni(e3.default)) return new V(0, 0, 0, 0);
    switch (e3.type) {
      case `color`:
        return V.parse(e3.default) || null;
      case `padding`:
        return Kt.parse(e3.default) || null;
      case `numberArray`:
        return qt.parse(e3.default) || null;
      case `colorArray`:
        return Jt.parse(e3.default) || null;
      case `variableAnchorOffsetCollection`:
        return Xt.parse(e3.default) || null;
      case `projectionDefinition`:
        return Qt.parse(e3.default) || null;
      default:
        return e3.default === void 0 ? null : e3.default;
    }
  }
  function aa(e3, t3) {
    let { zoom: n3, pitch: r3, bearing: i3, distanceFromCamera: a3, heatmapDensity: o3, elevation: s3, lineProgress: c3, isSupportedScript: l3, accumulated: u } = e3 ?? {};
    return { zoom: n3, pitch: r3, bearing: i3, distanceFromCamera: a3, heatmapDensity: o3, elevation: s3, lineProgress: c3, isSupportedScript: l3, accumulated: u, globalState: t3 };
  }
  function oa(e3) {
    let t3 = false;
    for (let n3 of e3) {
      let e5 = sa(n3);
      if (e5 === `expression`) return `expression`;
      e5 === `legacy` && (t3 = true);
    }
    return t3 ? `legacy` : `neutral`;
  }
  function sa(e3) {
    if (typeof e3 == `boolean`) return `neutral`;
    if (!Array.isArray(e3) || e3.length === 0) return `legacy`;
    switch (e3[0]) {
      case `has`:
        return e3.length < 2 || e3[1] === `$id` || e3[1] === `$type` ? `legacy` : e3.length === 2 ? `neutral` : `expression`;
      case `in`:
        return e3.length >= 3 && (typeof e3[1] != `string` || Array.isArray(e3[2])) ? `expression` : `legacy`;
      case `!in`:
      case `!has`:
        return `legacy`;
      case `==`:
      case `!=`:
      case `>`:
      case `>=`:
      case `<`:
      case `<=`:
        return e3.length !== 3 || Array.isArray(e3[1]) || Array.isArray(e3[2]) ? `expression` : `legacy`;
      case `none`:
        return `legacy`;
      case `any`:
      case `all`:
        return oa(e3.slice(1));
      default:
        return `expression`;
    }
  }
  function ca(e3) {
    return sa(e3) !== `legacy`;
  }
  function la(e3) {
    return e3 === `$type` ? [`geometry-type`] : e3 === `$id` ? [`id`] : [`get`, e3];
  }
  function ua(e3) {
    switch (e3[0]) {
      case `==`:
      case `!=`:
      case `<`:
      case `<=`:
      case `>`:
      case `>=`:
        return e3.length !== 3 || typeof e3[1] != `string` ? null : [e3[0], la(e3[1]), e3[2]];
      case `in`:
      case `!in`: {
        if (e3.length < 2 || typeof e3[1] != `string`) return null;
        let t3 = [`in`, la(e3[1]), [`literal`, e3.slice(2)]];
        return e3[0] === `!in` ? [`!`, t3] : t3;
      }
      case `has`:
      case `!has`: {
        if (e3.length !== 2 || typeof e3[1] != `string` || e3[1] === `$type` || e3[1] === `$id`) return null;
        let t3 = [`has`, e3[1]];
        return e3[0] === `!has` ? [`!`, t3] : t3;
      }
      default:
        return null;
    }
  }
  function da(e3) {
    if ((e3[0] === `<` || e3[0] === `<=` || e3[0] === `>` || e3[0] === `>=`) && e3[1] === `$type`) return `"$type" cannot be use with operator "${e3[0]}"`;
    let t3 = ua(e3);
    return t3 ? `Mixing deprecated filter syntax with expression syntax is not supported. Replace ${JSON.stringify(e3)} with ${JSON.stringify(t3)}.` : `Mixing deprecated filter syntax with expression syntax is not supported. Convert ${JSON.stringify(e3)} to expression syntax.`;
  }
  function fa(e3, t3, n3) {
    let r3 = n3[e3];
    return Array.isArray(r3) ? ca(r3) ? pa(r3, t3.concat(e3)) : { path: t3.concat(e3), legacyFilter: r3 } : null;
  }
  function pa(e3, t3 = []) {
    if (!Array.isArray(e3) || e3.length < 1) return null;
    switch (e3[0]) {
      case `all`:
      case `any`:
      case `none`:
        for (let n3 = 1; n3 < e3.length; n3++) {
          let r3 = fa(n3, t3, e3);
          if (r3) return r3;
        }
        break;
      case `!`: {
        let n3 = fa(1, t3, e3);
        if (n3) return n3;
        break;
      }
      case `case`:
        for (let n3 = 1; n3 < e3.length - 1; n3 += 2) {
          let r3 = fa(n3, t3, e3);
          if (r3) return r3;
        }
    }
    return null;
  }
  function ma(e3, t3) {
    let n3 = pa(e3);
    if (!n3 || typeof console > `u`) return;
    let r3 = n3.path.map((e5) => `[${e5}]`).join(``);
    console.warn(`${t3}${r3}: ${da(n3.legacyFilter)}`);
  }
  const ha = { type: `boolean`, default: false, transition: false, "property-type": `data-driven`, expression: { interpolated: false, parameters: [`zoom`, `feature`, `pitch`, `bearing`, `distance-from-camera`] } };
  function ga(e3, t3, n3) {
    if (e3 == null) return { filter: () => true, needGeometry: false, needCamera: false, getGlobalStateRefs: () => /* @__PURE__ */ new Set() };
    ca(e3) ? ma(e3, t3) : e3 = ba(e3);
    let r3 = Ji(e3, t3, ha, n3);
    if (r3.result === `error`) throw Error(r3.value.map((e5) => `${e5.key}: ${e5.message}`).join(`, `));
    return { filter: (e5, t5, n4) => r3.value.evaluate(e5, t5, {}, n4), needGeometry: ya(e3), needCamera: !Ei(r3.value.expression, hi), getGlobalStateRefs: () => na(r3.value.expression) };
  }
  function _a(e3, t3) {
    if (e3 == null) return;
    if (!ca(e3)) return e3;
    let n3 = Ji(e3, t3, ha);
    if (n3.result === `error`) return e3;
    let r3 = n3.value.expression;
    if (Ei(r3, hi)) return e3;
    if (!(r3 instanceof gi && r3.name === `all`)) return;
    let i3 = e3.slice(1).filter((e5, t5) => Ei(r3.args[t5], hi));
    return i3.length > 0 ? [`all`, ...i3] : void 0;
  }
  function va(e3, t3) {
    return e3 < t3 ? -1 : +(e3 > t3);
  }
  function ya(e3) {
    if (!Array.isArray(e3)) return false;
    if (e3[0] === `within` || e3[0] === `distance`) return true;
    for (let t3 = 1; t3 < e3.length; t3++) if (ya(e3[t3])) return true;
    return false;
  }
  function ba(e3) {
    if (!e3) return true;
    let t3 = e3[0];
    return e3.length <= 1 ? t3 !== `any` : t3 === `==` ? xa(e3[1], e3[2], `==`) : t3 === `!=` ? Ta(xa(e3[1], e3[2], `==`)) : t3 === `<` || t3 === `>` || t3 === `<=` || t3 === `>=` ? xa(e3[1], e3[2], t3) : t3 === `any` ? Sa(e3.slice(1)) : t3 === `all` ? [`all`].concat(e3.slice(1).map(ba)) : t3 === `none` ? [`all`].concat(e3.slice(1).map(ba).map(Ta)) : t3 === `in` ? Ca(e3[1], e3.slice(2)) : t3 === `!in` ? Ta(Ca(e3[1], e3.slice(2))) : t3 === `has` ? wa(e3[1]) : t3 !== `!has` || Ta(wa(e3[1]));
  }
  function xa(e3, t3, n3) {
    switch (e3) {
      case `$type`:
        return [`filter-type-${n3}`, t3];
      case `$id`:
        return [`filter-id-${n3}`, t3];
      default:
        return [`filter-${n3}`, e3, t3];
    }
  }
  function Sa(e3) {
    return [`any`].concat(e3.map(ba));
  }
  function Ca(e3, t3) {
    if (t3.length === 0) return false;
    switch (e3) {
      case `$type`:
        return [`filter-type-in`, [`literal`, t3]];
      case `$id`:
        return [`filter-id-in`, [`literal`, t3]];
      default:
        return t3.length > 200 && !t3.some((e5) => typeof e5 != typeof t3[0]) ? [`filter-in-large`, e3, [`literal`, t3.sort(va)]] : [`filter-in-small`, e3, [`literal`, t3]];
    }
  }
  function wa(e3) {
    switch (e3) {
      case `$type`:
        return true;
      case `$id`:
        return [`filter-has-id`];
      default:
        return [`filter-has`, e3];
    }
  }
  function Ta(e3) {
    return [`!`, e3];
  }
  function Ea(e3) {
    let t3 = typeof e3;
    if (t3 === `number` || t3 === `boolean` || t3 === `string` || e3 == null) return JSON.stringify(e3);
    if (Array.isArray(e3)) {
      let t5 = `[`;
      for (let n4 of e3) t5 += `${Ea(n4)},`;
      return `${t5}]`;
    }
    let n3 = Object.keys(e3).sort(), r3 = `{`;
    for (let t5 = 0; t5 < n3.length; t5++) r3 += `${JSON.stringify(n3[t5])}:${Ea(e3[n3[t5]])},`;
    return `${r3}}`;
  }
  function Da(e3) {
    let t3 = ``;
    for (let n3 of Te) t3 += `/${Ea(e3[n3])}`;
    return t3;
  }
  function Oa(e3, t3) {
    let n3 = {};
    for (let r4 = 0; r4 < e3.length; r4++) {
      let i3 = t3 && t3[e3[r4].id] || Da(e3[r4]);
      t3 && (t3[e3[r4].id] = i3);
      let a3 = n3[i3];
      a3 || (a3 = n3[i3] = []), a3.push(e3[r4]);
    }
    let r3 = [];
    for (let e5 in n3) r3.push(n3[e5]);
    return r3;
  }
  const ka = { type: `enum`, "property-type": `data-constant`, expression: { interpolated: false, parameters: [`global-state`] }, values: { visible: {}, none: {} }, transition: false, default: `visible` };
  var Aa = class {
    constructor(e3, t3, n3) {
      this._rootKey = t3, this._globalState = n3, this.setValue(e3);
    }
    evaluate() {
      return this._literalValue ?? this._compiledValue.evaluate({});
    }
    setValue(e3) {
      if (e3 == null || e3 === `visible` || e3 === `none`) {
        this._literalValue = e3 === `none` ? `none` : `visible`, this._compiledValue = void 0, this._globalStateRefs = /* @__PURE__ */ new Set();
        return;
      }
      let t3 = Ji(e3, this._rootKey, ka, this._globalState);
      if (t3.result === `error`) throw this._literalValue = `visible`, this._compiledValue = void 0, Error(t3.value.map((e5) => `${e5.key}: ${e5.message}`).join(`, `));
      this._literalValue = void 0, this._compiledValue = t3.value, this._globalStateRefs = na(t3.value.expression);
    }
    getGlobalStateRefs() {
      return this._globalStateRefs;
    }
  };
  function ja(e3, t3, n3) {
    return new Aa(e3, t3, n3);
  }
  const Ma = { REGISTERED_PROTOCOLS: {} };
  function Na(e3) {
    return Ma.REGISTERED_PROTOCOLS[e3.substring(0, e3.indexOf(`://`))];
  }
  function Pa(e3, t3) {
    Ma.REGISTERED_PROTOCOLS[e3] = t3;
  }
  function Fa(e3) {
    delete Ma.REGISTERED_PROTOCOLS[e3];
  }
  const Ia = `global-dispatcher`;
  var La = class extends Error {
    constructor(e3, t3, n3, r3) {
      super(`AJAXError: ${t3} (${e3}): ${n3}`), this.status = e3, this.statusText = t3, this.url = n3, this.body = r3;
    }
  };
  function Ra() {
    var _a3;
    if (ce(self)) return (_a3 = self.worker) == null ? void 0 : _a3.referrer;
    if (window.location.protocol === `blob:`) try {
      return window.parent.location.href;
    } catch {
    }
    return window.location.href;
  }
  const za = (e3) => {
    var _a3;
    return e3.startsWith(`file:`) || ((_a3 = Ra()) == null ? void 0 : _a3.startsWith(`file:`)) && !/^\w+:/.test(e3);
  };
  async function Ba(e3, t3) {
    let n3 = new Request(e3.url, { method: e3.method || `GET`, body: e3.body, credentials: e3.credentials, headers: e3.headers, cache: e3.cache, referrer: Ra(), referrerPolicy: e3.referrerPolicy, signal: t3.signal });
    e3.type === `json` && !n3.headers.has(`Accept`) && n3.headers.set(`Accept`, `application/json`);
    let r3;
    try {
      r3 = await fetch(n3);
    } catch (t5) {
      throw Se(t5) ? t5 : new La(0, C(t5).message, e3.url, new Blob());
    }
    if (!r3.ok) {
      let t5 = await r3.blob();
      throw new La(r3.status, r3.statusText, e3.url, t5);
    }
    let i3;
    i3 = e3.type === `arrayBuffer` || e3.type === `image` ? r3.arrayBuffer() : e3.type === `json` ? r3.json() : r3.text();
    let a3 = await i3;
    return Ce(t3.signal), { data: a3, cacheControl: r3.headers.get(`Cache-Control`), expires: r3.headers.get(`Expires`), etag: r3.headers.get(`ETag`) };
  }
  function Va(e3, t3) {
    return new Promise((n3, r3) => {
      var _a3;
      let i3 = new XMLHttpRequest();
      i3.open(e3.method || `GET`, e3.url, true), (e3.type === `arrayBuffer` || e3.type === `image`) && (i3.responseType = `arraybuffer`);
      for (let t5 in e3.headers) i3.setRequestHeader(t5, e3.headers[t5]);
      e3.type === `json` && (i3.responseType = `text`, ((_a3 = e3.headers) == null ? void 0 : _a3.Accept) || i3.setRequestHeader(`Accept`, `application/json`)), i3.withCredentials = e3.credentials === `include`, i3.onerror = () => {
        r3(Error(i3.statusText));
      }, i3.onload = () => {
        if (!t3.signal.aborted) {
          if ((i3.status >= 200 && i3.status < 300 || i3.status === 0) && i3.response !== null) {
            let t5 = i3.response;
            if (e3.type === `json`) try {
              t5 = JSON.parse(i3.response);
            } catch (e5) {
              r3(e5);
              return;
            }
            n3({ data: t5, cacheControl: i3.getResponseHeader(`Cache-Control`), expires: i3.getResponseHeader(`Expires`), etag: i3.getResponseHeader(`ETag`) });
          } else {
            let t5 = new Blob([i3.response], { type: i3.getResponseHeader(`Content-Type`) });
            r3(new La(i3.status, i3.statusText, e3.url, t5));
          }
        }
      }, t3.signal.addEventListener(`abort`, () => {
        i3.abort(), r3(new xe(t3.signal.reason));
      }), i3.send(e3.body);
    });
  }
  const Ha = async function(e3, t3) {
    var _a3, _b2;
    if (e3.url.includes(`://`) && !/^https?:|^file:/.test(e3.url)) {
      let n3 = Na(e3.url);
      if (n3) {
        let r3 = await n3(e3, t3);
        return !r3.data && e3.type === `arrayBuffer` ? { ...r3, data: /* @__PURE__ */ new ArrayBuffer(0) } : r3;
      }
      if (ce(self) && ((_a3 = self.worker) == null ? void 0 : _a3.actor)) return self.worker.actor.sendAsync({ type: `GR`, data: e3, targetMapId: Ia }, t3);
    }
    if (!za(e3.url)) {
      if (fetch && Request && AbortController && Object.hasOwn(Request.prototype, `signal`)) return Ba(e3, t3);
      if (ce(self) && ((_b2 = self.worker) == null ? void 0 : _b2.actor)) return self.worker.actor.sendAsync({ type: `GR`, data: e3, mustQueue: true, targetMapId: Ia }, t3);
    }
    return Va(e3, t3);
  }, Ua = (e3, t3) => Ha({ ...e3, type: `json` }, t3), Wa = (e3, t3) => Ha({ ...e3, type: `arrayBuffer` }, t3), Ga = {};
  function W(e3, t3, n3 = {}) {
    if (Ga[e3]) throw Error(`${e3} is already registered.`);
    Object.defineProperty(t3, "_classRegistryKey", { value: e3, writeable: false }), Ga[e3] = { klass: t3, omit: n3.omit || [], shallow: n3.shallow || [] };
  }
  W(`Object`, Object), W(`Set`, Set), W(`TransferableGridIndex`, we), W(`Color`, V), W(`Error`, Error), W(`AJAXError`, La), W(`ResolvedImage`, Zt), W(`StylePropertyFunction`, $i), W(`StyleExpression`, Wi, { omit: [`_evaluator`] }), W(`ZoomDependentExpression`, Xi), W(`ZoomConstantExpression`, Yi), W(`CompoundExpression`, gi, { omit: [`_evaluate`] });
  for (let e3 in mi) mi[e3]._classRegistryKey || W(`Expression_${e3}`, mi[e3]);
  function Ka(e3) {
    var _a3;
    return e3 && typeof ArrayBuffer < `u` && (e3 instanceof ArrayBuffer || ((_a3 = e3.constructor) == null ? void 0 : _a3.name) === `ArrayBuffer`);
  }
  function qa(e3) {
    let t3 = e3.constructor;
    return e3.$name || t3._classRegistryKey;
  }
  function Ja(e3) {
    if (typeof e3 != `object` || !e3) return false;
    let t3 = qa(e3);
    return t3 && t3 !== `Object`;
  }
  function Ya(e3) {
    return !Ja(e3) && (e3 == null || typeof e3 == `boolean` || typeof e3 == `number` || typeof e3 == `string` || e3 instanceof Boolean || e3 instanceof Number || e3 instanceof String || e3 instanceof Date || e3 instanceof RegExp || e3 instanceof Blob || e3 instanceof Error || Ka(e3) || le(e3) || ArrayBuffer.isView(e3) || e3 instanceof ImageData);
  }
  function Xa(e3, t3) {
    if (Ya(e3)) return (Ka(e3) || le(e3)) && t3 && t3.push(e3), ArrayBuffer.isView(e3) && t3 && t3.push(e3.buffer), e3 instanceof ImageData && t3 && t3.push(e3.data.buffer), e3;
    if (Array.isArray(e3)) {
      let n4 = [];
      for (let r4 of e3) n4.push(Xa(r4, t3));
      return n4;
    }
    if (typeof e3 != `object`) throw Error(`can't serialize object of type ${typeof e3}`);
    let n3 = qa(e3);
    if (!n3) throw Error(`can't serialize object of unregistered class ${e3.constructor.name}`);
    if (!Ga[n3]) throw Error(`${n3} is not registered.`);
    let { klass: r3 } = Ga[n3], i3 = r3.serialize ? r3.serialize(e3, t3) : {};
    if (!r3.serialize) {
      for (let r4 in e3) {
        if (!e3.hasOwnProperty(r4) || Ga[n3].omit.includes(r4)) continue;
        let a3 = e3[r4];
        a3 !== void 0 && (i3[r4] = Ga[n3].shallow.includes(r4) ? a3 : Xa(a3, t3));
      }
      e3 instanceof Error && (i3.message = e3.message);
    } else if (i3 === (t3 == null ? void 0 : t3[t3.length - 1])) throw Error(`statically serialized object won't survive transfer of $name property`);
    if (i3.$name) throw Error(`$name property is reserved for worker serialization logic.`);
    return n3 !== `Object` && (i3.$name = n3), i3;
  }
  function Za(e3) {
    if (Ya(e3)) return e3;
    if (Array.isArray(e3)) return e3.map(Za);
    if (typeof e3 != `object`) throw Error(`can't deserialize object of type ${typeof e3}`);
    let t3 = qa(e3) || `Object`;
    if (!Ga[t3]) throw Error(`can't deserialize unregistered class ${t3}`);
    let { klass: n3 } = Ga[t3];
    if (!n3) throw Error(`can't deserialize unregistered class ${t3}`);
    if (n3.deserialize) return n3.deserialize(e3);
    let r3 = Object.create(n3.prototype);
    for (let n4 of Object.keys(e3)) {
      if (n4 === `$name`) continue;
      let i3 = e3[n4];
      r3[n4] = Ga[t3].shallow.includes(n4) ? i3 : Za(i3);
    }
    return r3;
  }
  var Qa = class {
    constructor(e3) {
      this._methodToThrottle = e3, this._triggered = false, this._channel = new MessageChannel(), this._channel.port2.onmessage = () => this._invoke();
    }
    trigger() {
      var _a3;
      this._triggered || (this._triggered = true, (_a3 = this._channel) == null ? void 0 : _a3.port1.postMessage(true), setTimeout(() => this._invoke(), 0));
    }
    _invoke() {
      this._triggered && (this._triggered = false, this._methodToThrottle());
    }
    remove() {
      delete this._channel, this._methodToThrottle = () => {
      };
    }
  };
  const $a = { once: true };
  var eo = class {
    constructor(e3, t3) {
      this.target = e3, this.mapId = t3, this.resolveRejects = {}, this.tasks = {}, this.taskQueue = [], this.abortControllers = {}, this.messageHandlers = {}, this.invoker = new Qa(() => this.process()), this.subscription = ge(this.target, `message`, (e5) => this.receive(e5), false), this.globalScope = ce(self) ? e3 : window;
    }
    registerMessageHandler(e3, t3) {
      this.messageHandlers[e3] = t3;
    }
    unregisterMessageHandler(e3) {
      delete this.messageHandlers[e3];
    }
    sendAsync(e3, t3) {
      return new Promise((n3, r3) => {
        let i3 = Math.round(Math.random() * 1e18).toString(36).substring(0, 10), a3 = t3 ? ge(t3.signal, `abort`, () => {
          a3 == null ? void 0 : a3.unsubscribe(), delete this.resolveRejects[i3];
          let n4 = { id: i3, type: `<cancel>`, origin: location.origin, targetMapId: e3.targetMapId, sourceMapId: this.mapId };
          this.target.postMessage(n4), r3(new xe(t3.signal.reason));
        }, $a) : null;
        this.resolveRejects[i3] = { resolve: (e5) => {
          a3 == null ? void 0 : a3.unsubscribe(), n3(e5);
        }, reject: (e5) => {
          a3 == null ? void 0 : a3.unsubscribe(), r3(e5);
        } };
        let o3 = [], s3 = { ...e3, id: i3, sourceMapId: this.mapId, origin: location.origin, data: Xa(e3.data, o3) };
        this.target.postMessage(s3, { transfer: o3 });
      });
    }
    receive(e3) {
      let t3 = e3.data, n3 = t3.id, r3 = [`file://`, `resource://android`, `null`], i3 = [t3.origin, location.origin], a3 = t3.origin === location.origin, o3 = i3.some((e5) => r3.includes(e5));
      if ((a3 || o3) && !(t3.targetMapId && this.mapId !== t3.targetMapId)) {
        if (t3.type === `<cancel>`) {
          delete this.tasks[n3];
          let e5 = this.abortControllers[n3];
          delete this.abortControllers[n3], e5 && e5.abort();
        } else ce(self) || t3.mustQueue ? (this.tasks[n3] = t3, this.taskQueue.push(n3), this.invoker.trigger()) : this.processTask(n3, t3);
      }
    }
    process() {
      if (this.taskQueue.length === 0) return;
      let e3 = this.taskQueue.shift(), t3 = this.tasks[e3];
      delete this.tasks[e3], this.taskQueue.length > 0 && this.invoker.trigger(), t3 && this.processTask(e3, t3);
    }
    async processTask(e3, t3) {
      if (t3.type === `<response>`) {
        let n4 = this.resolveRejects[e3];
        if (delete this.resolveRejects[e3], !n4) return;
        t3.error ? n4.reject(C(Za(t3.error))) : n4.resolve(Za(t3.data));
        return;
      }
      if (!this.messageHandlers[t3.type]) {
        this.completeTask(e3, null, null);
        return;
      }
      let n3 = Za(t3.data), r3 = new AbortController();
      this.abortControllers[e3] = r3;
      try {
        let i3 = await this.messageHandlers[t3.type](t3.sourceMapId, n3, r3);
        this.completeTask(e3, null, i3);
      } catch (t5) {
        this.completeTask(e3, C(t5));
      }
    }
    completeTask(e3, t3, n3) {
      let r3 = [];
      delete this.abortControllers[e3];
      let i3 = { id: e3, type: `<response>`, sourceMapId: this.mapId, origin: location.origin, error: t3 ? Xa(t3) : null, data: Xa(n3, r3) };
      this.target.postMessage(i3, { transfer: r3 });
    }
    remove() {
      this.invoker.remove(), this.subscription.unsubscribe();
    }
  }, to = class {
    constructor() {
      this.first = true;
    }
    update(e3, t3) {
      let n3 = Math.floor(e3);
      return this.first ? (this.first = false, this.lastIntegerZoom = n3, this.lastIntegerZoomTime = 0, this.lastZoom = e3, this.lastFloorZoom = n3, true) : (this.lastFloorZoom > n3 ? (this.lastIntegerZoom = n3 + 1, this.lastIntegerZoomTime = t3) : this.lastFloorZoom < n3 && (this.lastIntegerZoom = n3, this.lastIntegerZoomTime = t3), e3 !== this.lastZoom && (this.lastZoom = e3, this.lastFloorZoom = n3, true));
    }
  }, G = class {
    constructor(e3, t3) {
      this.zoom = e3, t3 ? (this.now = t3.now || 0, this.fadeDuration = t3.fadeDuration || 0, this.zoomHistory = t3.zoomHistory || new to(), this.transition = t3.transition || {}) : (this.now = 0, this.fadeDuration = 0, this.zoomHistory = new to(), this.transition = {});
    }
    crossFadingFactor() {
      return this.fadeDuration === 0 ? 1 : Math.min((this.now - this.zoomHistory.lastIntegerZoomTime) / this.fadeDuration, 1);
    }
    getCrossfadeParameters() {
      let e3 = this.zoom, t3 = e3 - Math.floor(e3), n3 = this.crossFadingFactor();
      return e3 > this.zoomHistory.lastIntegerZoom ? { fromScale: 2, toScale: 1, t: t3 + (1 - t3) * n3 } : { fromScale: 0.5, toScale: 1, t: 1 - (1 - n3) * t3 };
    }
  }, no = class {
    constructor(e3, t3, n3, r3) {
      this.property = e3, this.value = t3, this.expression = ea(t3 === void 0 ? e3.specification.default : t3, n3, e3.specification, r3);
    }
    isDataDriven() {
      return this.expression.kind === `source` || this.expression.kind === `composite`;
    }
    getGlobalStateRefs() {
      return this.expression.globalStateRefs || /* @__PURE__ */ new Set();
    }
    readsGlobalState(e3) {
      let t3 = this.getGlobalStateRefs();
      return e3.some((e5) => t3.has(e5));
    }
    possiblyEvaluate(e3, t3, n3) {
      return this.property.possiblyEvaluate(this, e3, t3, n3);
    }
  }, ro = class {
    constructor(e3, t3, n3) {
      this.property = e3, this.value = new no(e3, void 0, t3, n3);
    }
    transitioned(e3, t3) {
      return t3.value === this.value ? t3 : new ao(this.property, this.value, t3, { ...e3.transition, ...this.transition }, e3.now);
    }
    untransitioned() {
      return new ao(this.property, this.value, null, {}, 0);
    }
  }, io = class {
    constructor(e3, t3, n3) {
      this._properties = e3, this._values = Object.create(e3.defaultTransitionablePropertyValues), this._globalState = n3, this._rootKey = t3;
    }
    _propertyRootKey(e3) {
      return `${this._rootKey}.${String(e3)}`;
    }
    hasProperty(e3) {
      return e3 in this._properties.defaultTransitionablePropertyValues;
    }
    getValue(e3) {
      return ae(this._values[e3].value.value);
    }
    setValue(e3, t3) {
      Object.hasOwn(this._values, e3) || (this._values[e3] = new ro(this._values[e3].property, this._propertyRootKey(e3), this._globalState)), this._values[e3].value = new no(this._values[e3].property, t3 === null ? void 0 : ae(t3), this._propertyRootKey(e3), this._globalState);
    }
    setValues(e3) {
      for (let t3 in e3) {
        let n3 = e3[t3];
        t3.endsWith(`-transition`) ? this.setTransition(t3.slice(0, -11), n3) : ie(this._values[t3].value.value, n3) || this.setValue(t3, n3);
      }
    }
    getTransition(e3) {
      return ae(this._values[e3].transition);
    }
    setTransition(e3, t3) {
      Object.hasOwn(this._values, e3) || (this._values[e3] = new ro(this._values[e3].property, this._propertyRootKey(e3), this._globalState)), this._values[e3].transition = ae(t3) || void 0;
    }
    retainPriorGlobalState(e3, t3, n3) {
      for (let r3 of Object.keys(n3._values)) for (let i3 = n3._values[r3]; i3; i3 = i3.prior) {
        let { value: n4 } = i3;
        n4.property.specification.transition && !n4.isDataDriven() && n4.expression._globalState === this._globalState && n4.readsGlobalState(e3) && (i3.value = new no(n4.property, n4.value, this._propertyRootKey(r3), t3));
      }
    }
    applyGlobalStateChange(e3, t3, n3, r3) {
      this.retainPriorGlobalState(e3, t3, n3);
      let i3 = false;
      for (let t5 of Object.keys(this._values)) {
        let { value: n4 } = this._values[t5];
        n4.readsGlobalState(e3) && (this.setValue(t5, n4.value), i3 = true);
      }
      return i3 ? this.transitioned(r3, n3) : n3;
    }
    serialize() {
      let e3 = {};
      for (let t3 of Object.keys(this._values)) {
        let n3 = this.getValue(t3);
        n3 !== void 0 && (e3[t3] = n3);
        let r3 = this.getTransition(t3);
        r3 !== void 0 && (e3[`${t3}-transition`] = r3);
      }
      return e3;
    }
    transitioned(e3, t3) {
      let n3 = new oo(this._properties);
      for (let r3 of Object.keys(this._values)) n3._values[r3] = this._values[r3].transitioned(e3, t3._values[r3]);
      return n3;
    }
    untransitioned() {
      let e3 = new oo(this._properties);
      for (let t3 of Object.keys(this._values)) e3._values[t3] = this._values[t3].untransitioned();
      return e3;
    }
  }, ao = class {
    constructor(e3, t3, n3, r3, i3) {
      this.property = e3, this.value = t3, this.begin = i3 + r3.delay || 0, this.end = this.begin + r3.duration || 0, e3.specification.transition && (r3.delay || r3.duration) && (this.prior = n3);
    }
    possiblyEvaluate(e3, t3, n3) {
      let r3 = e3.now || 0, i3 = this.value.possiblyEvaluate(e3, t3, n3), a3 = this.prior;
      if (!a3) return i3;
      if (r3 > this.end || this.value.isDataDriven()) return this.prior = null, i3;
      if (r3 < this.begin) return a3.possiblyEvaluate(e3, t3, n3);
      {
        let o3 = (r3 - this.begin) / (this.end - this.begin);
        return this.property.interpolate(a3.possiblyEvaluate(e3, t3, n3), i3, E(o3));
      }
    }
  }, oo = class {
    constructor(e3) {
      this._properties = e3, this._values = Object.create(e3.defaultTransitioningPropertyValues);
    }
    possiblyEvaluate(e3, t3, n3) {
      let r3 = new lo(this._properties);
      for (let i3 of Object.keys(this._values)) r3._values[i3] = this._values[i3].possiblyEvaluate(e3, t3, n3);
      return r3;
    }
    hasTransition() {
      for (let e3 of Object.keys(this._values)) if (this._values[e3].prior) return true;
      return false;
    }
  }, so = class {
    constructor(e3, t3, n3) {
      this._properties = e3, this._values = Object.create(e3.defaultPropertyValues), this._globalState = n3, this._rootKey = t3;
    }
    _propertyRootKey(e3) {
      return `${this._rootKey}.${String(e3)}`;
    }
    hasValue(e3) {
      return this._values[e3].value !== void 0;
    }
    hasProperty(e3) {
      return e3 in this._properties.defaultPropertyValues;
    }
    getValue(e3) {
      return ae(this._values[e3].value);
    }
    setValue(e3, t3) {
      this._values[e3] = new no(this._values[e3].property, t3 === null ? void 0 : ae(t3), this._propertyRootKey(e3), this._globalState);
    }
    serialize() {
      let e3 = {};
      for (let t3 of Object.keys(this._values)) {
        let n3 = this.getValue(t3);
        n3 !== void 0 && (e3[t3] = n3);
      }
      return e3;
    }
    possiblyEvaluate(e3, t3, n3) {
      let r3 = new lo(this._properties);
      for (let i3 of Object.keys(this._values)) r3._values[i3] = this._values[i3].possiblyEvaluate(e3, t3, n3);
      return r3;
    }
  }, co = class {
    constructor(e3, t3, n3) {
      this.property = e3, this.value = t3, this.parameters = n3;
    }
    isConstant() {
      return this.value.kind === `constant`;
    }
    constantOr(e3) {
      return this.value.kind === `constant` ? this.value.value : e3;
    }
    evaluate(e3, t3, n3, r3) {
      return this.property.evaluate(this.value, this.parameters, e3, t3, n3, r3);
    }
  }, lo = class {
    constructor(e3) {
      this._properties = e3, this._values = Object.create(e3.defaultPossiblyEvaluatedValues);
    }
    get(e3) {
      return this._values[e3];
    }
  };
  function uo(e3) {
    if (Array.isArray(e3)) return e3.length;
    let t3 = e3 == null ? void 0 : e3.values;
    return Array.isArray(t3) ? t3.length : void 0;
  }
  function fo(e3, t3) {
    let n3 = uo(e3), r3 = uo(t3);
    return n3 !== void 0 && r3 !== void 0 && n3 !== r3;
  }
  var K = class {
    constructor(e3, t3) {
      this.specification = e3, this.name = t3;
    }
    possiblyEvaluate(e3, t3) {
      if (e3.isDataDriven()) throw Error(`Value should not be data driven`);
      return e3.expression.evaluate(t3);
    }
    interpolate(e3, t3, n3) {
      if (e3 === void 0 || t3 === void 0) return;
      if (fo(e3, t3)) return k(`Property "${this.name}" is trying to interpolate arrays of different lengths. Rendering may 'jump'.`), t3;
      let r3 = this.specification.type, i3 = Dn[r3];
      return i3 ? i3(e3, t3, n3) : e3;
    }
  }, q = class {
    constructor(e3, t3, n3) {
      this.specification = e3, this.name = t3, this.overrides = n3;
    }
    possiblyEvaluate(e3, t3, n3, r3) {
      return e3.expression.kind === `constant` || e3.expression.kind === `camera` ? new co(this, { kind: `constant`, value: e3.expression.evaluate(t3, null, {}, n3, r3) }, t3) : new co(this, e3.expression, t3);
    }
    interpolate(e3, t3, n3) {
      if (e3.value.kind !== `constant` || t3.value.kind !== `constant`) return e3;
      if (e3.value.value === void 0 || t3.value.value === void 0) return new co(this, { kind: `constant`, value: void 0 }, e3.parameters);
      if (fo(e3.value.value, t3.value.value)) return k(`Property "${this.name}" is trying to interpolate arrays of different lengths. Rendering may 'jump'.`), t3;
      let r3 = this.specification.type, i3 = Dn[r3];
      if (i3) {
        let r4 = i3(e3.value.value, t3.value.value, n3);
        return new co(this, { kind: `constant`, value: r4 }, e3.parameters);
      }
      return e3;
    }
    evaluate(e3, t3, n3, r3, i3, a3) {
      return e3.kind === `constant` ? e3.value : e3.evaluate(t3, n3, r3, i3, a3);
    }
  }, po = class extends q {
    possiblyEvaluate(e3, t3, n3, r3) {
      if (e3.value === void 0) return new co(this, { kind: `constant`, value: void 0 }, t3);
      if (e3.expression.kind === `constant`) {
        let i3 = e3.expression.evaluate(t3, null, {}, n3, r3), a3 = e3.property.specification.type === `resolvedImage` && typeof i3 != `string` ? i3.name : i3, o3 = this._calculate(a3, a3, a3, t3);
        return new co(this, { kind: `constant`, value: o3 }, t3);
      }
      if (e3.expression.kind === `camera`) {
        let n4 = this._calculate(e3.expression.evaluate({ zoom: t3.zoom - 1 }), e3.expression.evaluate({ zoom: t3.zoom }), e3.expression.evaluate({ zoom: t3.zoom + 1 }), t3);
        return new co(this, { kind: `constant`, value: n4 }, t3);
      }
      return new co(this, e3.expression, t3);
    }
    evaluate(e3, t3, n3, r3, i3, a3) {
      if (e3.kind === `source`) {
        let o3 = e3.evaluate(t3, n3, r3, i3, a3);
        return this._calculate(o3, o3, o3, t3);
      }
      return e3.kind === `composite` ? this._calculate(e3.evaluate({ zoom: Math.floor(t3.zoom) - 1 }, n3, r3), e3.evaluate({ zoom: Math.floor(t3.zoom) }, n3, r3), e3.evaluate({ zoom: Math.floor(t3.zoom) + 1 }, n3, r3), t3) : e3.value;
    }
    _calculate(e3, t3, n3, r3) {
      return r3.zoom > r3.zoomHistory.lastIntegerZoom ? { from: e3, to: t3 } : { from: n3, to: t3 };
    }
    interpolate(e3) {
      return e3;
    }
  }, mo = class {
    constructor(e3, t3) {
      this.specification = e3, this.name = t3;
    }
    possiblyEvaluate(e3, t3, n3, r3) {
      if (e3.value !== void 0) {
        if (e3.expression.kind === `constant`) {
          let i3 = e3.expression.evaluate(t3, null, {}, n3, r3);
          return this._calculate(i3, i3, i3, t3);
        }
        return this._calculate(e3.expression.evaluate(new G(Math.floor(t3.zoom - 1), t3)), e3.expression.evaluate(new G(Math.floor(t3.zoom), t3)), e3.expression.evaluate(new G(Math.floor(t3.zoom + 1), t3)), t3);
      }
    }
    _calculate(e3, t3, n3, r3) {
      return r3.zoom > r3.zoomHistory.lastIntegerZoom ? { from: e3, to: t3 } : { from: n3, to: t3 };
    }
    interpolate(e3) {
      return e3;
    }
  }, ho = class {
    constructor(e3, t3) {
      this.specification = e3, this.name = t3;
    }
    possiblyEvaluate(e3, t3, n3, r3) {
      return !!e3.expression.evaluate(t3, null, {}, n3, r3);
    }
    interpolate() {
      return false;
    }
  }, go = class {
    constructor(e3) {
      this.properties = e3, this.defaultPropertyValues = {}, this.defaultTransitionablePropertyValues = {}, this.defaultTransitioningPropertyValues = {}, this.defaultPossiblyEvaluatedValues = {}, this.overridableProperties = [];
      for (let t3 in e3) {
        let n3 = e3[t3];
        n3.specification.overridable && this.overridableProperties.push(t3);
        let r3 = this.defaultPropertyValues[t3] = new no(n3, void 0, n3.name, void 0), i3 = this.defaultTransitionablePropertyValues[t3] = new ro(n3, n3.name, void 0);
        this.defaultTransitioningPropertyValues[t3] = i3.untransitioned(), this.defaultPossiblyEvaluatedValues[t3] = r3.possiblyEvaluate({});
      }
    }
  };
  W(`DataDrivenProperty`, q), W(`DataConstantProperty`, K), W(`CrossFadedDataDrivenProperty`, po), W(`CrossFadedProperty`, mo), W(`ColorRampProperty`, ho);
  const _o = ` is a PAINT property not a LAYOUT property. Use get/setPaintProperty instead?`, vo = ` is a LAYOUT property not a PAINT property. Use get/setLayoutProperty instead?`;
  var yo = class extends M {
    constructor(e3, t3, n3) {
      if (super(), this.id = e3.id, this.type = e3.type, this._globalState = n3, this._featureFilter = { filter: () => true, needGeometry: false, needCamera: false, getGlobalStateRefs: () => /* @__PURE__ */ new Set() }, this._visibilityExpression = ja(this.visibility, `layers[${this.id}].layout.visibility`, n3), e3.type !== `custom` && (this.metadata = e3.metadata, this.minzoom = e3.minzoom, this.maxzoom = e3.maxzoom, e3.type !== `background` && (this.source = e3.source, this.sourceLayer = e3[`source-layer`], this.filter = e3.filter, this._featureFilter = ga(e3.filter, `layers[${this.id}].filter`, n3)), t3.layout && (this._unevaluatedLayout = new so(t3.layout, `layers[${this.id}].layout`, n3)), t3.paint)) {
        this._transitionablePaint = new io(t3.paint, `layers[${this.id}].paint`, n3);
        for (let t5 in e3.paint) this.setPaintProperty(t5, e3.paint[t5]);
        for (let t5 in e3.layout) this.setLayoutProperty(t5, e3.layout[t5]);
        this._transitioningPaint = this._transitionablePaint.untransitioned(), this.paint = new lo(t3.paint);
      }
    }
    setFilter(e3) {
      this._featureFilter = ga(e3, `layers[${this.id}].filter`, this._globalState), this.filter = e3;
    }
    getTileFilter() {
      if (!this._featureFilter.needCamera) return this._featureFilter;
      let e3 = `layers[${this.id}].filter`;
      return ga(_a(this.filter, e3), e3, this._globalState);
    }
    getCrossfadeParameters() {
      return this._crossfadeParameters;
    }
    getLayoutProperty(e3) {
      var _a3;
      if (e3 === `visibility`) return this.visibility;
      if ((_a3 = this._transitionablePaint) == null ? void 0 : _a3.hasProperty(e3)) throw Error(e3 + _o);
      if (!this._unevaluatedLayout) throw Error(`Cannot get layout property "${e3}" on layer type "${this.type}" which has no layout properties.`);
      return this._unevaluatedLayout.getValue(e3);
    }
    getLayoutAffectingGlobalStateRefs() {
      let e3 = /* @__PURE__ */ new Set();
      for (let t3 of this._visibilityExpression.getGlobalStateRefs()) e3.add(t3);
      if (this._unevaluatedLayout) for (let t3 in this._unevaluatedLayout._values) {
        let n3 = this._unevaluatedLayout._values[t3];
        for (let t5 of n3.getGlobalStateRefs()) e3.add(t5);
      }
      for (let t3 of this._featureFilter.getGlobalStateRefs()) e3.add(t3);
      return e3;
    }
    getPaintAffectingGlobalStateRefs() {
      let e3 = new globalThis.Map();
      if (this._transitionablePaint) for (let t3 in this._transitionablePaint._values) {
        let n3 = this._transitionablePaint._values[t3].value;
        for (let r3 of n3.getGlobalStateRefs()) {
          let i3 = e3.get(r3) ?? [];
          i3.push({ name: t3, value: n3.value }), e3.set(r3, i3);
        }
      }
      return e3;
    }
    getVisibilityAffectingGlobalStateRefs() {
      return this._visibilityExpression.getGlobalStateRefs();
    }
    setLayoutProperty(e3, t3) {
      var _a3;
      e3 === `visibility` ? (this.visibility = t3, this._visibilityExpression.setValue(t3), this.recalculateVisibility()) : ((_a3 = this._transitionablePaint) == null ? void 0 : _a3.hasProperty(e3)) ? this.fire(new ye(/* @__PURE__ */ Error(e3 + _o))) : this._unevaluatedLayout.setValue(e3, t3);
    }
    getPaintProperty(e3) {
      var _a3, _b2;
      if (e3.endsWith(`-transition`)) {
        let t3 = e3.slice(0, -11);
        if (t3 === `visibility` || ((_a3 = this._unevaluatedLayout) == null ? void 0 : _a3.hasProperty(t3))) throw Error(e3 + vo);
        return this._transitionablePaint.getTransition(t3);
      }
      if (e3 === `visibility` || ((_b2 = this._unevaluatedLayout) == null ? void 0 : _b2.hasProperty(e3))) throw Error(e3 + vo);
      return this._transitionablePaint.getValue(e3);
    }
    setPaintProperty(e3, t3) {
      var _a3;
      if (e3 === `visibility` || ((_a3 = this._unevaluatedLayout) == null ? void 0 : _a3.hasProperty(e3))) return this.fire(new ye(/* @__PURE__ */ Error(e3 + vo))), false;
      if (e3.endsWith(`-transition`)) return this._transitionablePaint.setTransition(e3.slice(0, -11), t3 || void 0), false;
      {
        let n3 = this._transitionablePaint._values[e3], r3 = n3.property.specification[`property-type`] === `cross-faded-data-driven`, i3 = n3.value.isDataDriven(), a3 = n3.value;
        this._transitionablePaint.setValue(e3, t3), this._handleSpecialPaintPropertyUpdate(e3);
        let o3 = this._transitionablePaint._values[e3].value;
        return o3.isDataDriven() || i3 || r3 || this._paintPropertyRequiresRelayout(e3, a3, o3);
      }
    }
    _handleSpecialPaintPropertyUpdate(e3) {
    }
    _paintPropertyRequiresRelayout(e3, t3, n3) {
      return false;
    }
    isHidden(e3 = this.minzoom, t3 = false) {
      return this.minzoom && e3 < (t3 ? Math.floor(this.minzoom) : this.minzoom) || this.maxzoom && e3 >= this.maxzoom ? true : this._evaluatedVisibility === `none`;
    }
    updateTransitions(e3) {
      this._transitioningPaint = this._transitionablePaint.transitioned(e3, this._transitioningPaint);
    }
    retainPriorGlobalState(e3, t3) {
      var _a3;
      (_a3 = this._transitionablePaint) == null ? void 0 : _a3.retainPriorGlobalState(e3, t3, this._transitioningPaint);
    }
    hasTransition() {
      return this._transitioningPaint.hasTransition();
    }
    recalculateVisibility() {
      this._evaluatedVisibility = this._visibilityExpression.evaluate();
    }
    recalculate(e3, t3) {
      e3.getCrossfadeParameters && (this._crossfadeParameters = e3.getCrossfadeParameters()), this._unevaluatedLayout && (this.layout = this._unevaluatedLayout.possiblyEvaluate(e3, void 0, t3)), this.paint = this._transitioningPaint.possiblyEvaluate(e3, void 0, t3);
    }
    serialize() {
      var _a3, _b2;
      let e3 = { id: this.id, type: this.type, source: this.source, "source-layer": this.sourceLayer, metadata: this.metadata, minzoom: this.minzoom, maxzoom: this.maxzoom, filter: this.filter, layout: (_a3 = this._unevaluatedLayout) == null ? void 0 : _a3.serialize(), paint: (_b2 = this._transitionablePaint) == null ? void 0 : _b2.serialize() };
      return this.visibility && (e3.layout || (e3.layout = {}), e3.layout.visibility = this.visibility), re(e3, (e5, t3) => e5 !== void 0 && !(t3 === `layout` && !Object.keys(e5).length) && !(t3 === `paint` && !Object.keys(e5).length));
    }
    is3D() {
      return false;
    }
    isTileClipped() {
      return false;
    }
    hasOffscreenPass() {
      return false;
    }
    resize() {
    }
    isStateDependent() {
      for (let e3 in this.paint._values) {
        let t3 = this.paint.get(e3);
        if (t3 instanceof co && ki(t3.property.specification) && (t3.value.kind === `source` || t3.value.kind === `composite`) && t3.value.isStateDependent) return true;
      }
      return false;
    }
  };
  function bo(e3, t3) {
    for (let n3 of e3) if (Ao(t3, n3)) return true;
    for (let n3 of t3) if (Ao(e3, n3)) return true;
    return To(e3, t3);
  }
  function xo(e3, t3, n3) {
    return Ao(e3, t3) ? true : Do(t3, e3, n3);
  }
  function So(e3, t3) {
    if (e3.length === 1) return ko(t3, e3[0]);
    for (let n3 of t3) for (let t5 of n3) if (Ao(e3, t5)) return true;
    for (let n3 of e3) if (ko(t3, n3)) return true;
    for (let n3 of t3) if (To(e3, n3)) return true;
    return false;
  }
  function Co(e3, t3, n3) {
    for (let r3 of t3) {
      if (e3.length >= 3) {
        for (let t5 of r3) if (Ao(e3, t5)) return true;
      }
      if (wo(e3, r3, n3)) return true;
    }
    return false;
  }
  function wo(e3, t3, n3) {
    if (e3.length > 1) {
      if (To(e3, t3)) return true;
      for (let r3 of t3) if (Do(r3, e3, n3)) return true;
    }
    for (let r3 of e3) if (Do(r3, t3, n3)) return true;
    return false;
  }
  function To(e3, t3) {
    if (e3.length === 0 || t3.length === 0) return false;
    for (let n3 = 0; n3 < e3.length - 1; n3++) {
      let r3 = e3[n3], i3 = e3[n3 + 1];
      for (let e5 = 0; e5 < t3.length - 1; e5++) if (Eo(r3, i3, t3[e5], t3[e5 + 1])) return true;
    }
    return false;
  }
  function Eo(e3, t3, n3, r3) {
    return se(e3, n3, r3) !== se(t3, n3, r3) && se(e3, t3, n3) !== se(e3, t3, r3);
  }
  function Do(e3, t3, n3) {
    let r3 = n3 * n3;
    if (t3.length === 1) return e3.distSqr(t3[0]) < r3;
    for (let n4 = 1; n4 < t3.length; n4++) if (Oo(e3, t3[n4 - 1], t3[n4]) < r3) return true;
    return false;
  }
  function Oo(e3, t3, n3) {
    let r3 = t3.distSqr(n3);
    if (r3 === 0) return e3.distSqr(t3);
    let i3 = ((e3.x - t3.x) * (n3.x - t3.x) + (e3.y - t3.y) * (n3.y - t3.y)) / r3;
    return i3 < 0 ? e3.distSqr(t3) : i3 > 1 ? e3.distSqr(n3) : e3.distSqr(n3.sub(t3)._mult(i3)._add(t3));
  }
  function ko(e3, t3) {
    let n3 = false, r3, i3, a3;
    for (let o3 of e3) {
      r3 = o3;
      for (let e5 = 0, o4 = r3.length - 1; e5 < r3.length; o4 = e5++) i3 = r3[e5], a3 = r3[o4], i3.y > t3.y != a3.y > t3.y && t3.x < (a3.x - i3.x) * (t3.y - i3.y) / (a3.y - i3.y) + i3.x && (n3 = !n3);
    }
    return n3;
  }
  function Ao(e3, t3) {
    let n3 = false;
    for (let r3 = 0, i3 = e3.length - 1; r3 < e3.length; i3 = r3++) {
      let a3 = e3[r3], o3 = e3[i3];
      a3.y > t3.y != o3.y > t3.y && t3.x < (o3.x - a3.x) * (t3.y - a3.y) / (o3.y - a3.y) + a3.x && (n3 = !n3);
    }
    return n3;
  }
  function jo(e3, t3, n3, r3, i3) {
    for (let a4 of e3) if (t3 <= a4.x && n3 <= a4.y && r3 >= a4.x && i3 >= a4.y) return true;
    let a3 = [new l(t3, n3), new l(t3, i3), new l(r3, i3), new l(r3, n3)];
    if (e3.length > 2) {
      for (let t5 of a3) if (Ao(e3, t5)) return true;
    }
    for (let t5 = 0; t5 < e3.length - 1; t5++) if (Mo(e3[t5], e3[t5 + 1], a3)) return true;
    return false;
  }
  function Mo(e3, t3, n3) {
    let r3 = n3[0], i3 = n3[2];
    if (e3.x < r3.x && t3.x < r3.x || e3.x > i3.x && t3.x > i3.x || e3.y < r3.y && t3.y < r3.y || e3.y > i3.y && t3.y > i3.y) return false;
    let a3 = se(e3, t3, n3[0]);
    return a3 !== se(e3, t3, n3[1]) || a3 !== se(e3, t3, n3[2]) || a3 !== se(e3, t3, n3[3]);
  }
  var No = class e3 {
    constructor() {
      this.minX = 1 / 0, this.maxX = -1 / 0, this.minY = 1 / 0, this.maxY = -1 / 0;
    }
    extend(e5) {
      return this.minX = Math.min(this.minX, e5.x), this.minY = Math.min(this.minY, e5.y), this.maxX = Math.max(this.maxX, e5.x), this.maxY = Math.max(this.maxY, e5.y), this;
    }
    expandBy(e5) {
      return this.minX -= e5, this.minY -= e5, this.maxX += e5, this.maxY += e5, (this.minX > this.maxX || this.minY > this.maxY) && (this.minX = 1 / 0, this.maxX = -1 / 0, this.minY = 1 / 0, this.maxY = -1 / 0), this;
    }
    shrinkBy(e5) {
      return this.expandBy(-e5);
    }
    map(t3) {
      let n3 = new e3();
      return n3.extend(t3(new l(this.minX, this.minY))), n3.extend(t3(new l(this.maxX, this.minY))), n3.extend(t3(new l(this.minX, this.maxY))), n3.extend(t3(new l(this.maxX, this.maxY))), n3;
    }
    static fromPoints(t3) {
      let n3 = new e3();
      for (let e5 of t3) n3.extend(e5);
      return n3;
    }
    contains(e5) {
      return e5.x >= this.minX && e5.x <= this.maxX && e5.y >= this.minY && e5.y <= this.maxY;
    }
    empty() {
      return this.minX > this.maxX;
    }
    width() {
      return this.maxX - this.minX;
    }
    height() {
      return this.maxY - this.minY;
    }
    covers(e5) {
      return !this.empty() && !e5.empty() && e5.minX >= this.minX && e5.maxX <= this.maxX && e5.minY >= this.minY && e5.maxY <= this.maxY;
    }
    intersects(e5) {
      return !this.empty() && !e5.empty() && e5.minX <= this.maxX && e5.maxX >= this.minX && e5.minY <= this.maxY && e5.maxY >= this.minY;
    }
  };
  const Po = 63710088e-1;
  var Fo = class e3 {
    constructor(e5, t3) {
      if (isNaN(e5) || isNaN(t3)) throw Error(`Invalid LngLat object: (${e5}, ${t3})`);
      if (this.lng = +e5, this.lat = +t3, this.lat > 90 || this.lat < -90) throw Error(`Invalid LngLat latitude value: must be between -90 and 90`);
    }
    wrap() {
      return new e3(te(this.lng, -180, 180), this.lat);
    }
    toArray() {
      return [this.lng, this.lat];
    }
    toString() {
      return `LngLat(${this.lng}, ${this.lat})`;
    }
    distanceTo(e5) {
      let t3 = Math.PI / 180, n3 = this.lat * t3, r3 = e5.lat * t3, i3 = (e5.lng - this.lng) * t3, a3 = Math.sin(n3), o3 = Math.cos(n3), s3 = Math.sin(r3), c3 = Math.cos(r3), l3 = Math.cos(i3), u = c3 * Math.sin(i3), d3 = o3 * s3 - a3 * c3 * l3, f3 = Math.sqrt(u * u + d3 * d3), p3 = a3 * s3 + o3 * c3 * l3;
      return Po * Math.atan2(f3, p3);
    }
    static convert(t3) {
      if (t3 instanceof e3) return t3;
      if (Array.isArray(t3) && (t3.length === 2 || t3.length === 3)) return new e3(Number(t3[0]), Number(t3[1]));
      if (!Array.isArray(t3) && typeof t3 == `object` && t3) return new e3(Number(`lng` in t3 ? t3.lng : t3.lon), Number(t3.lat));
      throw Error("`LngLatLike` argument must be specified as a LngLat instance, an object {lng: <lng>, lat: <lat>}, an object {lon: <lng>, lat: <lat>}, or an array of [<lng>, <lat>]");
    }
  };
  function Io(e3) {
    return e3.projection === `globe` ? e3.globeness > 0 ? e3.verticalPerspective : e3.mercator : e3;
  }
  const Lo = 6378137, Ro = { origin: [-Math.PI * Lo, Math.PI * Lo], extentAtZoom0: 2 * Math.PI * Lo }, zo = 2 * Math.PI * Po;
  function Bo(e3) {
    return zo * Math.cos(e3 * Math.PI / 180);
  }
  function Vo(e3) {
    return (180 + e3) / 360;
  }
  function Ho(e3) {
    return (180 - 180 / Math.PI * Math.log(Math.tan(Math.PI / 4 + e3 * Math.PI / 360))) / 360;
  }
  function Uo(e3, t3) {
    return e3 / Bo(t3);
  }
  function Wo(e3) {
    return e3 * 360 - 180;
  }
  function Go(e3) {
    let t3 = 180 - e3 * 360;
    return 360 / Math.PI * Math.atan(Math.exp(t3 * Math.PI / 180)) - 90;
  }
  function Ko(e3, t3) {
    return e3 * Bo(Go(t3));
  }
  function qo(e3) {
    return 1 / Math.cos(e3 * Math.PI / 180);
  }
  var Jo = class e3 {
    constructor(e5, t3, n3 = 0) {
      this.x = +e5, this.y = +t3, this.z = +n3;
    }
    static fromLngLat(t3, n3 = 0) {
      let r3 = Fo.convert(t3);
      return new e3(Vo(r3.lng), Ho(r3.lat), Uo(n3, r3.lat));
    }
    toLngLat() {
      return new Fo(Wo(this.x), Go(this.y));
    }
    toAltitude() {
      return Ko(this.z, this.y);
    }
    meterInMercatorCoordinateUnits() {
      return 1 / zo * qo(Go(this.y));
    }
  };
  const Yo = new class {
    constructor() {
      this.name = `mercator`, this.wraps = true, this.tileMatrixSet = Ro;
    }
    worldFromLngLat(e3, t3, n3) {
      return new Jo(Vo(e3), Ho(t3), n3 === void 0 ? 0 : Uo(n3, t3));
    }
    lngLatFromWorld(e3, t3) {
      return new Fo(Wo(e3), Go(t3));
    }
    hasLngLat(e3, t3) {
      return true;
    }
    metersPerWorldUnit(e3, t3) {
      return 1 / (1 / zo * qo(Go(t3)));
    }
    worldZFromAltitude(e3, t3) {
      return Uo(e3, t3.lat);
    }
  }();
  function Xo(e3, t3, n3) {
    return !(e3 < 0 || e3 > 25 || n3 < 0 || n3 >= 2 ** e3 || t3 < 0 || t3 >= 2 ** e3);
  }
  var Zo = class {
    constructor(e3, t3, n3) {
      if (!Xo(e3, t3, n3)) throw Error(`x=${t3}, y=${n3}, z=${e3} outside of bounds. 0<=x<${2 ** e3}, 0<=y<${2 ** e3} 0<=z<=25 `);
      this.z = e3, this.x = t3, this.y = n3, this.key = es(0, e3, e3, t3, n3);
    }
    equals(e3) {
      return this.z === e3.z && this.x === e3.x && this.y === e3.y;
    }
    url(e3, t3, n3, r3 = Ro) {
      let i3 = ns(this.z, this.x, this.y);
      return e3[(this.x + this.y) % e3.length].replace(/{prefix}/g, (this.x % 16).toString(16) + (this.y % 16).toString(16)).replace(/{z}/g, String(this.z)).replace(/{x}/g, String(this.x)).replace(/{y}/g, String(n3 === `tms` ? 2 ** this.z - this.y - 1 : this.y)).replace(/{ratio}/g, t3 > 1 ? `@2x` : ``).replace(/{quadkey}/g, i3).replace(/{bbox-epsg-3857}/g, () => ts(this.x, this.y, this.z, Ro)).replace(/{bbox}/g, () => ts(this.x, this.y, this.z, r3));
    }
    isChildOf(e3) {
      let t3 = this.z - e3.z;
      return t3 > 0 && e3.x === this.x >> t3 && e3.y === this.y >> t3;
    }
    getTilePoint(e3) {
      let t3 = 2 ** this.z;
      return new l((e3.x * t3 - this.x) * S, (e3.y * t3 - this.y) * S);
    }
    toString() {
      return `${this.z}/${this.x}/${this.y}`;
    }
  }, Qo = class {
    constructor(e3, t3) {
      this.wrap = e3, this.canonical = t3, this.key = es(e3, t3.z, t3.z, t3.x, t3.y);
    }
  }, $o = class e3 {
    constructor(e5, t3, n3, r3, i3) {
      if (this.terrainRttPosMatrix32f = null, e5 < n3) throw Error(`overscaledZ should be >= z; overscaledZ = ${e5}; z = ${n3}`);
      this.overscaledZ = e5, this.wrap = t3, this.canonical = new Zo(n3, +r3, +i3), this.key = es(t3, e5, n3, r3, i3);
    }
    clone() {
      return new e3(this.overscaledZ, this.wrap, this.canonical.z, this.canonical.x, this.canonical.y);
    }
    equals(e5) {
      return this.overscaledZ === e5.overscaledZ && this.wrap === e5.wrap && this.canonical.equals(e5.canonical);
    }
    scaledTo(t3) {
      if (t3 > this.overscaledZ) throw Error(`targetZ > this.overscaledZ; targetZ = ${t3}; overscaledZ = ${this.overscaledZ}`);
      let n3 = this.canonical.z - t3;
      return t3 > this.canonical.z ? new e3(t3, this.wrap, this.canonical.z, this.canonical.x, this.canonical.y) : new e3(t3, this.wrap, t3, this.canonical.x >> n3, this.canonical.y >> n3);
    }
    isOverscaled() {
      return this.overscaledZ > this.canonical.z;
    }
    calculateScaledKey(e5, t3) {
      if (e5 > this.overscaledZ) throw Error(`targetZ > this.overscaledZ; targetZ = ${e5}; overscaledZ = ${this.overscaledZ}`);
      let n3 = this.canonical.z - e5;
      return e5 > this.canonical.z ? es(this.wrap * +t3, e5, this.canonical.z, this.canonical.x, this.canonical.y) : es(this.wrap * +t3, e5, e5, this.canonical.x >> n3, this.canonical.y >> n3);
    }
    isChildOf(e5) {
      if (e5.wrap !== this.wrap || this.overscaledZ - e5.overscaledZ <= 0) return false;
      if (e5.overscaledZ === 0) return this.overscaledZ > 0;
      let t3 = this.canonical.z - e5.canonical.z;
      return t3 < 0 ? false : e5.canonical.x === this.canonical.x >> t3 && e5.canonical.y === this.canonical.y >> t3;
    }
    children(t3) {
      if (this.overscaledZ >= t3) return [new e3(this.overscaledZ + 1, this.wrap, this.canonical.z, this.canonical.x, this.canonical.y)];
      let n3 = this.canonical.z + 1, r3 = this.canonical.x * 2, i3 = this.canonical.y * 2;
      return [new e3(n3, this.wrap, n3, r3, i3), new e3(n3, this.wrap, n3, r3 + 1, i3), new e3(n3, this.wrap, n3, r3, i3 + 1), new e3(n3, this.wrap, n3, r3 + 1, i3 + 1)];
    }
    isLessThan(e5) {
      return this.wrap < e5.wrap ? true : this.wrap > e5.wrap ? false : this.overscaledZ < e5.overscaledZ ? true : this.overscaledZ > e5.overscaledZ ? false : this.canonical.x < e5.canonical.x ? true : this.canonical.x > e5.canonical.x ? false : this.canonical.y < e5.canonical.y;
    }
    wrapped() {
      return new e3(this.overscaledZ, 0, this.canonical.z, this.canonical.x, this.canonical.y);
    }
    unwrapTo(t3) {
      return new e3(this.overscaledZ, t3, this.canonical.z, this.canonical.x, this.canonical.y);
    }
    overscaleFactor() {
      return 2 ** (this.overscaledZ - this.canonical.z);
    }
    toUnwrapped() {
      return new Qo(this.wrap, this.canonical);
    }
    toString() {
      return `${this.overscaledZ}/${this.canonical.x}/${this.canonical.y}`;
    }
    getTilePoint(e5) {
      return this.canonical.getTilePoint(new Jo(e5.x - this.wrap, e5.y));
    }
    normalizeCoordinates(t3, n3, r3 = S) {
      if (t3 >= 0 && t3 < r3 && n3 >= 0 && n3 < r3) return { tileID: this, x: t3, y: n3 };
      let i3 = Math.floor(t3 / r3), a3 = Math.floor(n3 / r3), o3 = t3 - i3 * r3, s3 = n3 - a3 * r3, c3 = this.canonical.z, l3 = 1 << c3, u = this.canonical.y + a3;
      if (u < 0 || u >= l3) return null;
      let d3 = this.canonical.x + i3, f3 = this.wrap;
      return d3 < 0 ? (f3 -= Math.ceil(-d3 / l3), d3 = (d3 % l3 + l3) % l3) : d3 >= l3 && (f3 += Math.floor(d3 / l3), d3 %= l3), { tileID: new e3(this.overscaledZ, f3, c3, d3, u), x: o3, y: s3 };
    }
  };
  function es(e3, t3, n3, r3, i3) {
    e3 *= 2, e3 < 0 && (e3 = e3 * -1 - 1);
    let a3 = 1 << n3;
    return (a3 * a3 * e3 + a3 * i3 + r3).toString(36) + n3.toString(36) + t3.toString(36);
  }
  function ts(e3, t3, n3, r3) {
    let i3 = 2 ** n3, a3 = r3.extentAtZoom0 / i3, [o3, s3] = r3.origin, c3 = s3 - r3.extentAtZoom0, l3 = i3 - t3 - 1;
    return `${o3 + e3 * a3},${c3 + l3 * a3},${o3 + (e3 + 1) * a3},${c3 + (l3 + 1) * a3}`;
  }
  function ns(e3, t3, n3) {
    let r3 = ``;
    for (let i3 = e3; i3 > 0; i3--) {
      let e5 = 1 << i3 - 1;
      r3 += (t3 & e5 ? 1 : 0) + (n3 & e5 ? 2 : 0);
    }
    return r3;
  }
  W(`CanonicalTileID`, Zo), W(`OverscaledTileID`, $o, { omit: [`terrainRttPosMatrix32f`] });
  function rs(e3, t3, n3) {
    let r3 = 1 / (1 << n3.z);
    return new Jo(e3 / S * r3 + n3.x * r3, t3 / S * r3 + n3.y * r3);
  }
  function is(e3, t3, n3) {
    return rs(e3, t3, n3).toLngLat();
  }
  function as(e3, t3) {
    let n3 = e3.canonical, r3 = t3 / ne(n3.z), i3 = n3.x + 2 ** n3.z * e3.wrap, a3 = /* @__PURE__ */ new Float64Array(16);
    return g(a3), v(a3, a3, [i3 * r3, n3.y * r3, 0]), y(a3, a3, [r3 / S, r3 / S, 1]), a3;
  }
  function os(e3, t3, n3) {
    let r3 = t3[0], i3 = t3[1];
    return e3[0] = n3[0] * r3 + n3[4] * i3 + n3[12], e3[1] = n3[1] * r3 + n3[5] * i3 + n3[13], e3[3] = n3[3] * r3 + n3[7] * i3 + n3[15], e3;
  }
  const ss = /* @__PURE__ */ new WeakMap();
  function cs(e3) {
    let t3 = ss.get(e3);
    return t3 || (t3 = { posMatrices: /* @__PURE__ */ new Map(), alignedPosMatrices: /* @__PURE__ */ new Map(), fogMatrices: /* @__PURE__ */ new Map() }, ss.set(e3, t3)), t3;
  }
  function ls(e3, t3, n3 = false, r3 = false) {
    let i3 = t3.key ?? es(t3.wrap, t3.canonical.z, t3.canonical.z, t3.canonical.x, t3.canonical.y), a3 = n3 ? cs(e3).alignedPosMatrices : cs(e3).posMatrices;
    if (a3.has(i3)) {
      let e5 = a3.get(i3);
      return r3 ? e5.f32 : e5.f64;
    }
    let o3 = as(t3, e3.worldSize);
    _(o3, n3 ? e3.alignedModelViewProjectionMatrix : e3.modelViewProjectionMatrix, o3);
    let s3 = { f64: o3, f32: new Float32Array(o3) };
    return a3.set(i3, s3), r3 ? s3.f32 : s3.f64;
  }
  function us(e3, t3, n3, r3, i3) {
    let a3 = ls(e3, r3), o3 = [t3, n3, i3 ?? 0, 1];
    i3 == null ? os(o3, o3, a3) : x(o3, o3, a3);
    let s3 = o3[3];
    return { point: new l(o3[0] / s3, o3[1] / s3), signedDistanceFromCamera: s3, isOccluded: false };
  }
  function ds(e3, t3, n3, r3, i3) {
    let a3 = 1 / (1 << i3), o3 = e3 / S * a3 + n3 * a3, s3 = t3 / S * a3 + r3 * a3, c3 = T(o3 * Math.PI * 2 + Math.PI, Math.PI * 2), l3 = 2 * Math.atan(Math.exp(Math.PI - s3 * Math.PI * 2)) - Math.PI * 0.5, u = Math.cos(l3), d3 = /* @__PURE__ */ new Float64Array(3);
    return d3[0] = Math.sin(c3) * u, d3[1] = Math.sin(l3), d3[2] = Math.cos(c3) * u, d3;
  }
  function fs(e3) {
    return 1 + e3 / Po;
  }
  function ps(e3) {
    return Math.min(0, e3);
  }
  function ms(e3) {
    return fs(ps(e3));
  }
  function hs(e3, t3, n3, r3) {
    let i3 = e3.cameraPosition, a3 = t3 - i3[0], o3 = n3 - i3[1], s3 = r3 - i3[2], c3 = a3 * a3 + o3 * o3 + s3 * s3;
    if (c3 === 0) return false;
    let l3 = D(-(i3[0] * a3 + i3[1] * o3 + i3[2] * s3) / c3, 0, 1), u = i3[0] + l3 * a3, d3 = i3[1] + l3 * o3, f3 = i3[2] + l3 * s3, p3 = ms(e3.elevation);
    return u * u + d3 * d3 + f3 * f3 < p3 * p3;
  }
  w();
  function gs(e3, t3, n3, r3, i3) {
    let a3 = r3.canonical, o3 = ds(t3, n3, a3.x, a3.y, a3.z), s3 = fs(i3 ?? 0), c3 = o3[0] * s3, u = o3[1] * s3, d3 = o3[2] * s3, f3 = [c3, u, d3, 1];
    x(f3, f3, e3.modelViewProjectionMatrix);
    let p3;
    if (s3 <= 1) {
      let t5 = e3.clippingPlane;
      p3 = t5[0] * o3[0] + t5[1] * o3[1] + t5[2] * o3[2] + t5[3] < 0;
    } else p3 = hs(e3, c3, u, d3);
    return { point: new l(f3[0] / f3[3], f3[1] / f3[3]), signedDistanceFromCamera: f3[3], isOccluded: p3 };
  }
  function _s(e3, t3, n3) {
    let r3 = t3.paint.get(e3).value;
    return r3.kind === `constant` ? r3.value : n3.programConfigurations.get(t3.id).getMaxValue(e3);
  }
  function vs(e3) {
    return Math.sqrt(e3[0] * e3[0] + e3[1] * e3[1]);
  }
  function ys(e3, t3, n3, r3, i3) {
    if (!t3[0] && !t3[1]) return e3;
    let a3 = l.convert(t3)._mult(i3);
    n3 === `viewport` && a3._rotate(-r3);
    let o3 = [];
    for (let t5 of e3) o3.push(t5.sub(a3));
    return o3;
  }
  function bs(e3) {
    let t3 = [];
    for (let n3 = 0; n3 < e3.length; n3++) {
      let r3 = e3[n3], i3 = t3.at(-1);
      (n3 === 0 || i3 && !r3.equals(i3)) && t3.push(r3);
    }
    return t3;
  }
  function xs(e3, t3) {
    let n3 = [];
    for (let r3 of e3) {
      let e5 = bs(r3), i3 = [];
      for (let n4 = 0; n4 < e5.length; n4++) {
        let r4 = e5[n4], a3 = e5[n4 - 1], o3 = e5[n4 + 1], s3 = n4 === 0 ? new l(0, 0) : r4.sub(a3)._unit()._perp(), c3 = n4 === e5.length - 1 ? new l(0, 0) : o3.sub(r4)._unit()._perp(), u = s3._add(c3)._unit(), d3 = u.x * c3.x + u.y * c3.y;
        d3 !== 0 && u._mult(1 / d3), i3.push(u._mult(t3)._add(r4));
      }
      n3.push(i3);
    }
    return n3;
  }
  function Ss(e3, t3, n3, r3, i3) {
    let a3 = Io(e3);
    return a3.projection === `mercator` ? us(a3, t3, n3, r3, i3) : gs(a3, t3, n3, r3, i3);
  }
  function Cs({ queryGeometry: e3, size: t3 }, n3) {
    return xo(e3, n3, t3);
  }
  function ws({ queryGeometry: e3, size: t3, projectedCamera: n3, unwrappedTileID: r3, getElevation: i3 }, a3) {
    return xo(e3, a3, t3 * (Os(a3, n3, r3, i3).signedDistanceFromCamera / n3.cameraToCenterDistance));
  }
  function Ts({ queryGeometry: e3, size: t3, projectedCamera: n3, unwrappedTileID: r3, getElevation: i3 }, a3) {
    let o3 = Os(a3, n3, r3, i3), s3 = t3 * (n3.cameraToCenterDistance / o3.signedDistanceFromCamera);
    return xo(e3, ks(o3.point, n3), s3);
  }
  function Es({ queryGeometry: e3, size: t3, projectedCamera: n3, unwrappedTileID: r3, getElevation: i3 }, a3) {
    return xo(e3, ks(Os(a3, n3, r3, i3).point, n3), t3);
  }
  function Ds(e3, t3) {
    let { pitchAlignment: n3 = `map`, pitchScale: r3 = `map` } = e3, i3 = n3 === `map` ? r3 === `map` ? Cs : ws : r3 === `map` ? Ts : Es;
    for (let n4 of t3) for (let t5 of n4) if (i3(e3, t5)) return true;
    return false;
  }
  function Os(e3, t3, n3, r3) {
    return Ss(t3, e3.x, e3.y, n3, r3 == null ? void 0 : r3(e3.x, e3.y));
  }
  function ks(e3, t3) {
    return new l((e3.x * 0.5 + 0.5) * t3.width, (-e3.y * 0.5 + 0.5) * t3.height);
  }
  function As(e3, t3, n3, r3) {
    return e3.map((e5) => ks(Os(e5, t3, n3, r3).point, t3));
  }
  let js;
  const Ms = () => js || (js = new go({ "circle-sort-key": new q(N.layout_circle[`circle-sort-key`], `circle-sort-key`) }));
  let Ns;
  const Ps = () => Ns || (Ns = new go({ "circle-radius": new q(N.paint_circle[`circle-radius`], `circle-radius`), "circle-color": new q(N.paint_circle[`circle-color`], `circle-color`), "circle-blur": new q(N.paint_circle[`circle-blur`], `circle-blur`), "circle-opacity": new q(N.paint_circle[`circle-opacity`], `circle-opacity`), "circle-translate": new K(N.paint_circle[`circle-translate`], `circle-translate`), "circle-translate-anchor": new K(N.paint_circle[`circle-translate-anchor`], `circle-translate-anchor`), "circle-pitch-scale": new K(N.paint_circle[`circle-pitch-scale`], `circle-pitch-scale`), "circle-pitch-alignment": new K(N.paint_circle[`circle-pitch-alignment`], `circle-pitch-alignment`), "circle-stroke-width": new q(N.paint_circle[`circle-stroke-width`], `circle-stroke-width`), "circle-stroke-color": new q(N.paint_circle[`circle-stroke-color`], `circle-stroke-color`), "circle-stroke-opacity": new q(N.paint_circle[`circle-stroke-opacity`], `circle-stroke-opacity`) }));
  var Fs = { get paint() {
    return Ps();
  }, get layout() {
    return Ms();
  } }, Is = class extends yo {
    constructor(e3, t3) {
      super(e3, Fs, t3);
    }
    queryRadius(e3) {
      let t3 = e3;
      return _s(`circle-radius`, this, t3) + _s(`circle-stroke-width`, this, t3) + vs(this.paint.get(`circle-translate`));
    }
    queryIntersectsFeature({ queryGeometry: e3, feature: t3, featureState: n3, geometry: r3, projectedCamera: i3, pixelsToTileUnits: a3, unwrappedTileID: o3, getElevation: s3 }) {
      let c3 = ys(e3, this.paint.get(`circle-translate`), this.paint.get(`circle-translate-anchor`), -i3.bearingInRadians, a3), l3 = this.paint.get(`circle-radius`).evaluate(t3, n3) + this.paint.get(`circle-stroke-width`).evaluate(t3, n3), u = this.paint.get(`circle-pitch-scale`), d3 = this.paint.get(`circle-pitch-alignment`), f3, p3;
      return d3 === `map` ? (f3 = c3, p3 = l3 * a3) : (f3 = As(c3, i3, o3, s3), p3 = l3), Ds({ queryGeometry: f3, size: p3, projectedCamera: i3, unwrappedTileID: o3, getElevation: s3, pitchAlignment: d3, pitchScale: u }, r3);
    }
  };
  let Ls;
  const Rs = () => Ls || (Ls = new go({ "fill-sort-key": new q(N.layout_fill[`fill-sort-key`], `fill-sort-key`) }));
  let zs;
  const Bs = () => zs || (zs = new go({ "fill-antialias": new K(N.paint_fill[`fill-antialias`], `fill-antialias`), "fill-opacity": new q(N.paint_fill[`fill-opacity`], `fill-opacity`), "fill-layer-opacity": new K(N.paint_fill[`fill-layer-opacity`], `fill-layer-opacity`), "fill-layer-blend": new K(N.paint_fill[`fill-layer-blend`], `fill-layer-blend`), "fill-color": new q(N.paint_fill[`fill-color`], `fill-color`), "fill-outline-color": new q(N.paint_fill[`fill-outline-color`], `fill-outline-color`), "fill-translate": new K(N.paint_fill[`fill-translate`], `fill-translate`), "fill-translate-anchor": new K(N.paint_fill[`fill-translate-anchor`], `fill-translate-anchor`), "fill-pattern": new po(N.paint_fill[`fill-pattern`], `fill-pattern`), "fill-rounded-corner-distance": new K(N.paint_fill[`fill-rounded-corner-distance`], `fill-rounded-corner-distance`) }));
  var Vs = { get paint() {
    return Bs();
  }, get layout() {
    return Rs();
  } }, Hs = class extends yo {
    constructor(e3, t3) {
      super(e3, Vs, t3);
    }
    recalculate(e3, t3) {
      super.recalculate(e3, t3);
      let n3 = this.paint._values[`fill-outline-color`];
      n3.value.kind === `constant` && n3.value.value === void 0 && (this.paint._values[`fill-outline-color`] = this.paint._values[`fill-color`]);
    }
    _paintPropertyRequiresRelayout(e3) {
      return e3 === `fill-rounded-corner-distance`;
    }
    queryRadius() {
      return vs(this.paint.get(`fill-translate`));
    }
    queryIntersectsFeature({ queryGeometry: e3, geometry: t3, projectedCamera: n3, pixelsToTileUnits: r3 }) {
      return So(ys(e3, this.paint.get(`fill-translate`), this.paint.get(`fill-translate-anchor`), -n3.bearingInRadians, r3), t3);
    }
    isTileClipped() {
      return true;
    }
  };
  const Us = { Int8: Int8Array, Uint8: Uint8Array, Int16: Int16Array, Uint16: Uint16Array, Int32: Int32Array, Uint32: Uint32Array, Float32: Float32Array };
  var Ws = class {
    constructor(e3, t3) {
      this._structArray = e3, this._pos1 = t3 * this.size, this._pos2 = this._pos1 / 2, this._pos4 = this._pos1 / 4, this._pos8 = this._pos1 / 8;
    }
  }, J = class {
    constructor() {
      this.isTransferred = false, this.capacity = -1, this.resize(0);
    }
    static serialize(e3, t3) {
      return e3._trim(), t3 && (e3.isTransferred = true, t3.push(e3.arrayBuffer)), { length: e3.length, arrayBuffer: e3.arrayBuffer };
    }
    static deserialize(e3) {
      let t3 = Object.create(this.prototype);
      return t3.arrayBuffer = e3.arrayBuffer, t3.length = e3.length, t3.capacity = e3.arrayBuffer.byteLength / t3.bytesPerElement, t3._refreshViews(), t3;
    }
    _trim() {
      this.length !== this.capacity && (this.capacity = this.length, this.arrayBuffer = this.arrayBuffer.slice(0, this.length * this.bytesPerElement), this._refreshViews());
    }
    clear() {
      this.length = 0;
    }
    resize(e3) {
      this.reserve(e3), this.length = e3;
    }
    reserve(e3) {
      if (e3 > this.capacity) {
        this.capacity = Math.max(e3, Math.floor(this.capacity * 5), 128), this.arrayBuffer = new ArrayBuffer(this.capacity * this.bytesPerElement);
        let t3 = this.uint8;
        this._refreshViews(), t3 && this.uint8.set(t3);
      }
    }
    _refreshViews() {
      throw Error(`_refreshViews() must be implemented by each concrete StructArray layout`);
    }
    freeBufferAfterUpload() {
      this.arrayBuffer = /* @__PURE__ */ new ArrayBuffer(0), this._refreshViews();
    }
  };
  function Y(e3, t3 = 1) {
    let n3 = 0, r3 = 0;
    return { members: e3.map((e5) => {
      let i3 = Gs(e5.type), a3 = n3 = Ks(n3, Math.max(t3, i3)), o3 = e5.components || 1;
      return r3 = Math.max(r3, i3), n3 += i3 * o3, { name: e5.name, type: e5.type, components: o3, offset: a3 };
    }), size: Ks(n3, Math.max(r3, t3)), alignment: t3 };
  }
  function Gs(e3) {
    return Us[e3].BYTES_PER_ELEMENT;
  }
  function Ks(e3, t3) {
    return Math.ceil(e3 / t3) * t3;
  }
  var qs = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3) {
      let n3 = this.length;
      return this.resize(n3 + 1), this.emplace(n3, e3, t3);
    }
    emplace(e3, t3, n3) {
      let r3 = e3 * 2;
      return this.int16[r3 + 0] = t3, this.int16[r3 + 1] = n3, e3;
    }
  };
  qs.prototype.bytesPerElement = 4, W(`StructArrayLayout2i4`, qs);
  var Js = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3) {
      let r3 = this.length;
      return this.resize(r3 + 1), this.emplace(r3, e3, t3, n3);
    }
    emplace(e3, t3, n3, r3) {
      let i3 = e3 * 3;
      return this.int16[i3 + 0] = t3, this.int16[i3 + 1] = n3, this.int16[i3 + 2] = r3, e3;
    }
  };
  Js.prototype.bytesPerElement = 6, W(`StructArrayLayout3i6`, Js);
  var Ys = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3) {
      let i3 = this.length;
      return this.resize(i3 + 1), this.emplace(i3, e3, t3, n3, r3);
    }
    emplace(e3, t3, n3, r3, i3) {
      let a3 = e3 * 4;
      return this.int16[a3 + 0] = t3, this.int16[a3 + 1] = n3, this.int16[a3 + 2] = r3, this.int16[a3 + 3] = i3, e3;
    }
  };
  Ys.prototype.bytesPerElement = 8, W(`StructArrayLayout4i8`, Ys);
  var Xs = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3) {
      let o3 = this.length;
      return this.resize(o3 + 1), this.emplace(o3, e3, t3, n3, r3, i3, a3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3) {
      let s3 = e3 * 6;
      return this.int16[s3 + 0] = t3, this.int16[s3 + 1] = n3, this.int16[s3 + 2] = r3, this.int16[s3 + 3] = i3, this.int16[s3 + 4] = a3, this.int16[s3 + 5] = o3, e3;
    }
  };
  Xs.prototype.bytesPerElement = 12, W(`StructArrayLayout2i4i12`, Xs);
  var Zs = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.int8 = new Int8Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3, o3, s3) {
      let c3 = this.length;
      return this.resize(c3 + 1), this.emplace(c3, e3, t3, n3, r3, i3, a3, o3, s3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
      let l3 = e3 * 5, u = e3 * 10;
      return this.int16[l3 + 0] = t3, this.int16[l3 + 1] = n3, this.uint8[u + 4] = r3, this.uint8[u + 5] = i3, this.uint8[u + 6] = a3, this.uint8[u + 7] = o3, this.int8[u + 8] = s3, this.int8[u + 9] = c3, e3;
    }
  };
  Zs.prototype.bytesPerElement = 10, W(`StructArrayLayout2i4ub2b10`, Zs);
  var Qs = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3) {
      let n3 = this.length;
      return this.resize(n3 + 1), this.emplace(n3, e3, t3);
    }
    emplace(e3, t3, n3) {
      let r3 = e3 * 2;
      return this.float32[r3 + 0] = t3, this.float32[r3 + 1] = n3, e3;
    }
  };
  Qs.prototype.bytesPerElement = 8, W(`StructArrayLayout2f8`, Qs);
  var $s = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e3) {
      let t3 = this.length;
      return this.resize(t3 + 1), this.emplace(t3, e3);
    }
    emplace(e3, t3) {
      let n3 = +e3;
      return this.float32[n3 + 0] = t3, e3;
    }
  };
  $s.prototype.bytesPerElement = 4, W(`StructArrayLayout1f4`, $s);
  var ec = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3) {
      let u = this.length;
      return this.resize(u + 1), this.emplace(u, e3, t3, n3, r3, i3, a3, o3, s3, c3, l3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u) {
      let d3 = e3 * 10;
      return this.uint16[d3 + 0] = t3, this.uint16[d3 + 1] = n3, this.uint16[d3 + 2] = r3, this.uint16[d3 + 3] = i3, this.uint16[d3 + 4] = a3, this.uint16[d3 + 5] = o3, this.uint16[d3 + 6] = s3, this.uint16[d3 + 7] = c3, this.uint16[d3 + 8] = l3, this.uint16[d3 + 9] = u, e3;
    }
  };
  ec.prototype.bytesPerElement = 20, W(`StructArrayLayout10ui20`, ec);
  var tc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3, o3, s3) {
      let c3 = this.length;
      return this.resize(c3 + 1), this.emplace(c3, e3, t3, n3, r3, i3, a3, o3, s3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
      let l3 = e3 * 8;
      return this.uint16[l3 + 0] = t3, this.uint16[l3 + 1] = n3, this.uint16[l3 + 2] = r3, this.uint16[l3 + 3] = i3, this.uint16[l3 + 4] = a3, this.uint16[l3 + 5] = o3, this.uint16[l3 + 6] = s3, this.uint16[l3 + 7] = c3, e3;
    }
  };
  tc.prototype.bytesPerElement = 16, W(`StructArrayLayout8ui16`, tc);
  var nc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3) {
      let p3 = this.length;
      return this.resize(p3 + 1), this.emplace(p3, e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3) {
      let m3 = e3 * 14, h3 = e3 * 7;
      return this.int16[m3 + 0] = t3, this.int16[m3 + 1] = n3, this.int16[m3 + 2] = r3, this.int16[m3 + 3] = i3, this.uint16[m3 + 4] = a3, this.uint16[m3 + 5] = o3, this.uint16[m3 + 6] = s3, this.uint16[m3 + 7] = c3, this.int16[m3 + 8] = l3, this.int16[m3 + 9] = u, this.int16[m3 + 10] = d3, this.int16[m3 + 11] = f3, this.float32[h3 + 6] = p3, e3;
    }
  };
  nc.prototype.bytesPerElement = 28, W(`StructArrayLayout4i4ui4i1f28`, nc);
  var rc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3) {
      let r3 = this.length;
      return this.resize(r3 + 1), this.emplace(r3, e3, t3, n3);
    }
    emplace(e3, t3, n3, r3) {
      let i3 = e3 * 3;
      return this.float32[i3 + 0] = t3, this.float32[i3 + 1] = n3, this.float32[i3 + 2] = r3, e3;
    }
  };
  rc.prototype.bytesPerElement = 12, W(`StructArrayLayout3f12`, rc);
  var ic = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer);
    }
    emplaceBack(e3) {
      let t3 = this.length;
      return this.resize(t3 + 1), this.emplace(t3, e3);
    }
    emplace(e3, t3) {
      let n3 = +e3;
      return this.uint32[n3 + 0] = t3, e3;
    }
  };
  ic.prototype.bytesPerElement = 4, W(`StructArrayLayout1ul4`, ic);
  var ac = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
      let l3 = this.length;
      return this.resize(l3 + 1), this.emplace(l3, e3, t3, n3, r3, i3, a3, o3, s3, c3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3) {
      let u = e3 * 10, d3 = e3 * 5;
      return this.int16[u + 0] = t3, this.int16[u + 1] = n3, this.int16[u + 2] = r3, this.int16[u + 3] = i3, this.int16[u + 4] = a3, this.int16[u + 5] = o3, this.uint32[d3 + 3] = s3, this.uint16[u + 8] = c3, this.uint16[u + 9] = l3, e3;
    }
  };
  ac.prototype.bytesPerElement = 20, W(`StructArrayLayout6i1ul2ui20`, ac);
  var oc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3) {
      let o3 = this.length;
      return this.resize(o3 + 1), this.emplace(o3, e3, t3, n3, r3, i3, a3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3) {
      let s3 = e3 * 6;
      return this.int16[s3 + 0] = t3, this.int16[s3 + 1] = n3, this.int16[s3 + 2] = r3, this.int16[s3 + 3] = i3, this.int16[s3 + 4] = a3, this.int16[s3 + 5] = o3, e3;
    }
  };
  oc.prototype.bytesPerElement = 12, W(`StructArrayLayout2i2i2i12`, oc);
  var sc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3) {
      let a3 = this.length;
      return this.resize(a3 + 1), this.emplace(a3, e3, t3, n3, r3, i3);
    }
    emplace(e3, t3, n3, r3, i3, a3) {
      let o3 = e3 * 4, s3 = e3 * 8;
      return this.float32[o3 + 0] = t3, this.float32[o3 + 1] = n3, this.float32[o3 + 2] = r3, this.int16[s3 + 6] = i3, this.int16[s3 + 7] = a3, e3;
    }
  };
  sc.prototype.bytesPerElement = 16, W(`StructArrayLayout2f1f2i16`, sc);
  var cc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3) {
      let o3 = this.length;
      return this.resize(o3 + 1), this.emplace(o3, e3, t3, n3, r3, i3, a3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3) {
      let s3 = e3 * 16, c3 = e3 * 4, l3 = e3 * 8;
      return this.uint8[s3 + 0] = t3, this.uint8[s3 + 1] = n3, this.float32[c3 + 1] = r3, this.float32[c3 + 2] = i3, this.int16[l3 + 6] = a3, this.int16[l3 + 7] = o3, e3;
    }
  };
  cc.prototype.bytesPerElement = 16, W(`StructArrayLayout2ub2f2i16`, cc);
  var lc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3) {
      let r3 = this.length;
      return this.resize(r3 + 1), this.emplace(r3, e3, t3, n3);
    }
    emplace(e3, t3, n3, r3) {
      let i3 = e3 * 3;
      return this.uint16[i3 + 0] = t3, this.uint16[i3 + 1] = n3, this.uint16[i3 + 2] = r3, e3;
    }
  };
  lc.prototype.bytesPerElement = 6, W(`StructArrayLayout3ui6`, lc);
  var uc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3, m3, h3, g3, _3) {
      let v3 = this.length;
      return this.resize(v3 + 1), this.emplace(v3, e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3, m3, h3, g3, _3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3, m3, h3, g3, _3, v3) {
      let y3 = e3 * 28, b3 = e3 * 14, x3 = e3 * 56;
      return this.int16[y3 + 0] = t3, this.int16[y3 + 1] = n3, this.uint32[b3 + 1] = r3, this.uint16[y3 + 4] = i3, this.uint32[b3 + 3] = a3, this.uint32[b3 + 4] = o3, this.uint32[b3 + 5] = s3, this.uint16[y3 + 12] = c3, this.uint16[y3 + 13] = l3, this.uint16[y3 + 14] = u, this.float32[b3 + 8] = d3, this.float32[b3 + 9] = f3, this.uint8[x3 + 40] = p3, this.uint8[x3 + 41] = m3, this.uint8[x3 + 42] = h3, this.uint32[b3 + 11] = g3, this.int16[y3 + 24] = _3, this.float32[b3 + 13] = v3, e3;
    }
  };
  uc.prototype.bytesPerElement = 56, W(`StructArrayLayout2i1ul1ui3ul3ui2f3ub1ul1i1f56`, uc);
  var dc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.int16 = new Int16Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3, m3, h3, g3, _3, v3, y3, b3, x3, S3, C3, w3, T3, E3, ee, D3) {
      let te2 = this.length;
      return this.resize(te2 + 1), this.emplace(te2, e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3, m3, h3, g3, _3, v3, y3, b3, x3, S3, C3, w3, T3, E3, ee, D3);
    }
    emplace(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3, m3, h3, g3, _3, v3, y3, b3, x3, S3, C3, w3, T3, E3, ee, D3, te2) {
      let O3 = e3 * 34, ne2 = e3 * 17;
      return this.int16[O3 + 0] = t3, this.int16[O3 + 1] = n3, this.int16[O3 + 2] = r3, this.int16[O3 + 3] = i3, this.int16[O3 + 4] = a3, this.int16[O3 + 5] = o3, this.int16[O3 + 6] = s3, this.int16[O3 + 7] = c3, this.uint16[O3 + 8] = l3, this.uint16[O3 + 9] = u, this.uint16[O3 + 10] = d3, this.uint16[O3 + 11] = f3, this.uint16[O3 + 12] = p3, this.uint16[O3 + 13] = m3, this.uint16[O3 + 14] = h3, this.uint16[O3 + 15] = g3, this.uint16[O3 + 16] = _3, this.uint16[O3 + 17] = v3, this.uint16[O3 + 18] = y3, this.uint16[O3 + 19] = b3, this.uint16[O3 + 20] = x3, this.uint16[O3 + 21] = S3, this.uint16[O3 + 22] = C3, this.uint32[ne2 + 12] = w3, this.float32[ne2 + 13] = T3, this.float32[ne2 + 14] = E3, this.uint16[O3 + 30] = ee, this.uint16[O3 + 31] = D3, this.float32[ne2 + 16] = te2, e3;
    }
  };
  dc.prototype.bytesPerElement = 68, W(`StructArrayLayout8i15ui1ul2f2ui1f68`, dc);
  var fc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3) {
      let r3 = this.length;
      return this.resize(r3 + 1), this.emplace(r3, e3, t3, n3);
    }
    emplace(e3, t3, n3, r3) {
      let i3 = e3 * 6, a3 = e3 * 3;
      return this.uint16[i3 + 0] = t3, this.float32[a3 + 1] = n3, this.float32[a3 + 2] = r3, e3;
    }
  };
  fc.prototype.bytesPerElement = 12, W(`StructArrayLayout1ui2f12`, fc);
  var pc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint32 = new Uint32Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3) {
      let r3 = this.length;
      return this.resize(r3 + 1), this.emplace(r3, e3, t3, n3);
    }
    emplace(e3, t3, n3, r3) {
      let i3 = e3 * 2, a3 = e3 * 4;
      return this.uint32[i3 + 0] = t3, this.uint16[a3 + 2] = n3, this.uint16[a3 + 3] = r3, e3;
    }
  };
  pc.prototype.bytesPerElement = 8, W(`StructArrayLayout1ul2ui8`, pc);
  var mc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3) {
      let n3 = this.length;
      return this.resize(n3 + 1), this.emplace(n3, e3, t3);
    }
    emplace(e3, t3, n3) {
      let r3 = e3 * 2;
      return this.uint16[r3 + 0] = t3, this.uint16[r3 + 1] = n3, e3;
    }
  };
  mc.prototype.bytesPerElement = 4, W(`StructArrayLayout2ui4`, mc);
  var hc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.uint16 = new Uint16Array(this.arrayBuffer);
    }
    emplaceBack(e3) {
      let t3 = this.length;
      return this.resize(t3 + 1), this.emplace(t3, e3);
    }
    emplace(e3, t3) {
      let n3 = +e3;
      return this.uint16[n3 + 0] = t3, e3;
    }
  };
  hc.prototype.bytesPerElement = 2, W(`StructArrayLayout1ui2`, hc);
  var gc = class extends J {
    _refreshViews() {
      this.uint8 = new Uint8Array(this.arrayBuffer), this.float32 = new Float32Array(this.arrayBuffer);
    }
    emplaceBack(e3, t3, n3, r3) {
      let i3 = this.length;
      return this.resize(i3 + 1), this.emplace(i3, e3, t3, n3, r3);
    }
    emplace(e3, t3, n3, r3, i3) {
      let a3 = e3 * 4;
      return this.float32[a3 + 0] = t3, this.float32[a3 + 1] = n3, this.float32[a3 + 2] = r3, this.float32[a3 + 3] = i3, e3;
    }
  };
  gc.prototype.bytesPerElement = 16, W(`StructArrayLayout4f16`, gc);
  var _c = class extends Ws {
    get anchorPointX() {
      return this._structArray.int16[this._pos2 + 0];
    }
    get anchorPointY() {
      return this._structArray.int16[this._pos2 + 1];
    }
    get x1() {
      return this._structArray.int16[this._pos2 + 2];
    }
    get y1() {
      return this._structArray.int16[this._pos2 + 3];
    }
    get x2() {
      return this._structArray.int16[this._pos2 + 4];
    }
    get y2() {
      return this._structArray.int16[this._pos2 + 5];
    }
    get featureIndex() {
      return this._structArray.uint32[this._pos4 + 3];
    }
    get sourceLayerIndex() {
      return this._structArray.uint16[this._pos2 + 8];
    }
    get bucketIndex() {
      return this._structArray.uint16[this._pos2 + 9];
    }
    get anchorPoint() {
      return new l(this.anchorPointX, this.anchorPointY);
    }
  };
  _c.prototype.size = 20;
  var vc = class extends ac {
    get(e3) {
      return new _c(this, e3);
    }
  };
  W(`CollisionBoxArray`, vc);
  var yc = class extends Ws {
    get anchorX() {
      return this._structArray.int16[this._pos2 + 0];
    }
    get anchorY() {
      return this._structArray.int16[this._pos2 + 1];
    }
    get glyphStartIndex() {
      return this._structArray.uint32[this._pos4 + 1];
    }
    get numGlyphs() {
      return this._structArray.uint16[this._pos2 + 4];
    }
    get vertexStartIndex() {
      return this._structArray.uint32[this._pos4 + 3];
    }
    get lineStartIndex() {
      return this._structArray.uint32[this._pos4 + 4];
    }
    get lineLength() {
      return this._structArray.uint32[this._pos4 + 5];
    }
    get segment() {
      return this._structArray.uint16[this._pos2 + 12];
    }
    get lowerSize() {
      return this._structArray.uint16[this._pos2 + 13];
    }
    get upperSize() {
      return this._structArray.uint16[this._pos2 + 14];
    }
    get lineOffsetX() {
      return this._structArray.float32[this._pos4 + 8];
    }
    get lineOffsetY() {
      return this._structArray.float32[this._pos4 + 9];
    }
    get writingMode() {
      return this._structArray.uint8[this._pos1 + 40];
    }
    get placedOrientation() {
      return this._structArray.uint8[this._pos1 + 41];
    }
    set placedOrientation(e3) {
      this._structArray.uint8[this._pos1 + 41] = e3;
    }
    get hidden() {
      return this._structArray.uint8[this._pos1 + 42];
    }
    set hidden(e3) {
      this._structArray.uint8[this._pos1 + 42] = e3;
    }
    get crossTileID() {
      return this._structArray.uint32[this._pos4 + 11];
    }
    set crossTileID(e3) {
      this._structArray.uint32[this._pos4 + 11] = e3;
    }
    get associatedIconIndex() {
      return this._structArray.int16[this._pos2 + 24];
    }
    get heightOffset() {
      return this._structArray.float32[this._pos4 + 13];
    }
  };
  yc.prototype.size = 56;
  var bc = class extends uc {
    get(e3) {
      return new yc(this, e3);
    }
  };
  W(`PlacedSymbolArray`, bc);
  var xc = class extends Ws {
    get anchorX() {
      return this._structArray.int16[this._pos2 + 0];
    }
    get anchorY() {
      return this._structArray.int16[this._pos2 + 1];
    }
    get rightJustifiedTextSymbolIndex() {
      return this._structArray.int16[this._pos2 + 2];
    }
    get centerJustifiedTextSymbolIndex() {
      return this._structArray.int16[this._pos2 + 3];
    }
    get leftJustifiedTextSymbolIndex() {
      return this._structArray.int16[this._pos2 + 4];
    }
    get verticalPlacedTextSymbolIndex() {
      return this._structArray.int16[this._pos2 + 5];
    }
    get placedIconSymbolIndex() {
      return this._structArray.int16[this._pos2 + 6];
    }
    get verticalPlacedIconSymbolIndex() {
      return this._structArray.int16[this._pos2 + 7];
    }
    get key() {
      return this._structArray.uint16[this._pos2 + 8];
    }
    get textBoxStartIndex() {
      return this._structArray.uint16[this._pos2 + 9];
    }
    get textBoxEndIndex() {
      return this._structArray.uint16[this._pos2 + 10];
    }
    get verticalTextBoxStartIndex() {
      return this._structArray.uint16[this._pos2 + 11];
    }
    get verticalTextBoxEndIndex() {
      return this._structArray.uint16[this._pos2 + 12];
    }
    get iconBoxStartIndex() {
      return this._structArray.uint16[this._pos2 + 13];
    }
    get iconBoxEndIndex() {
      return this._structArray.uint16[this._pos2 + 14];
    }
    get verticalIconBoxStartIndex() {
      return this._structArray.uint16[this._pos2 + 15];
    }
    get verticalIconBoxEndIndex() {
      return this._structArray.uint16[this._pos2 + 16];
    }
    get featureIndex() {
      return this._structArray.uint16[this._pos2 + 17];
    }
    get numHorizontalGlyphVertices() {
      return this._structArray.uint16[this._pos2 + 18];
    }
    get numVerticalGlyphVertices() {
      return this._structArray.uint16[this._pos2 + 19];
    }
    get numIconVertices() {
      return this._structArray.uint16[this._pos2 + 20];
    }
    get numVerticalIconVertices() {
      return this._structArray.uint16[this._pos2 + 21];
    }
    get useRuntimeCollisionCircles() {
      return this._structArray.uint16[this._pos2 + 22];
    }
    get crossTileID() {
      return this._structArray.uint32[this._pos4 + 12];
    }
    set crossTileID(e3) {
      this._structArray.uint32[this._pos4 + 12] = e3;
    }
    get textBoxScale() {
      return this._structArray.float32[this._pos4 + 13];
    }
    get collisionCircleDiameter() {
      return this._structArray.float32[this._pos4 + 14];
    }
    get textAnchorOffsetStartIndex() {
      return this._structArray.uint16[this._pos2 + 30];
    }
    get textAnchorOffsetEndIndex() {
      return this._structArray.uint16[this._pos2 + 31];
    }
    get heightOffset() {
      return this._structArray.float32[this._pos4 + 16];
    }
  };
  xc.prototype.size = 68;
  var Sc = class extends dc {
    get(e3) {
      return new xc(this, e3);
    }
  };
  W(`SymbolInstanceArray`, Sc);
  var Cc = class extends $s {
    getoffsetX(e3) {
      return this.float32[+e3 + 0];
    }
  };
  W(`GlyphOffsetArray`, Cc);
  var wc = class extends Js {
    getx(e3) {
      return this.int16[e3 * 3 + 0];
    }
    gety(e3) {
      return this.int16[e3 * 3 + 1];
    }
    gettileUnitDistanceFromAnchor(e3) {
      return this.int16[e3 * 3 + 2];
    }
  };
  W(`SymbolLineVertexArray`, wc);
  var Tc = class extends Ws {
    get textAnchor() {
      return this._structArray.uint16[this._pos2 + 0];
    }
    get textOffset0() {
      return this._structArray.float32[this._pos4 + 1];
    }
    get textOffset1() {
      return this._structArray.float32[this._pos4 + 2];
    }
  };
  Tc.prototype.size = 12;
  var Ec = class extends fc {
    get(e3) {
      return new Tc(this, e3);
    }
  };
  W(`TextAnchorOffsetArray`, Ec);
  var Dc = class extends Ws {
    get featureIndex() {
      return this._structArray.uint32[this._pos4 + 0];
    }
    get sourceLayerIndex() {
      return this._structArray.uint16[this._pos2 + 2];
    }
    get bucketIndex() {
      return this._structArray.uint16[this._pos2 + 3];
    }
  };
  Dc.prototype.size = 8;
  var Oc = class extends pc {
    get(e3) {
      return new Dc(this, e3);
    }
  };
  W(`FeatureIndexArray`, Oc);
  var kc = class extends qs {
  }, Ac = class extends qs {
  }, jc = class extends qs {
  }, Mc = class extends Xs {
  }, Nc = class extends Zs {
  }, Pc = class extends Qs {
  }, Fc = class extends $s {
  }, Ic = class extends ec {
  }, Lc = class extends tc {
  }, Rc = class extends nc {
  }, zc = class extends rc {
  }, Bc = class extends ic {
  }, Vc = class extends oc {
  }, Hc = class extends cc {
  }, Uc = class extends lc {
  }, Wc = class extends mc {
  };
  const Gc = Y([{ name: `a_pos`, components: 2, type: `Int16` }, { name: `a_normal_ed`, components: 4, type: `Int16` }], 4), Kc = Y([{ name: `a_centroid`, components: 2, type: `Int16` }], 4), qc = Gc.members;
  var Jc = class e3 {
    constructor(e5 = []) {
      this._forceNewSegmentOnNextPrepare = false, this.segments = e5;
    }
    prepareSegment(t3, n3, r3, i3) {
      let a3 = this.segments[this.segments.length - 1];
      return t3 > e3.MAX_VERTEX_ARRAY_LENGTH && k(`Max vertices per segment is ${e3.MAX_VERTEX_ARRAY_LENGTH}: bucket requested ${t3}. Consider using the \`fillLargeMeshArrays\` function if you require meshes with more than ${e3.MAX_VERTEX_ARRAY_LENGTH} vertices.`), this._forceNewSegmentOnNextPrepare || !a3 || a3.vertexLength + t3 > e3.MAX_VERTEX_ARRAY_LENGTH || a3.sortKey !== i3 ? this.createNewSegment(n3, r3, i3) : a3;
    }
    createNewSegment(e5, t3, n3) {
      let r3 = { vertexOffset: e5.length, primitiveOffset: t3.length, vertexLength: 0, primitiveLength: 0, vaos: {} };
      return n3 !== void 0 && (r3.sortKey = n3), this._forceNewSegmentOnNextPrepare = false, this.segments.push(r3), r3;
    }
    getOrCreateLatestSegment(e5, t3, n3) {
      return this.prepareSegment(0, e5, t3, n3);
    }
    forceNewSegmentOnNextPrepare() {
      this._forceNewSegmentOnNextPrepare = true;
    }
    get() {
      return this.segments;
    }
    destroy() {
      for (let e5 of this.segments) for (let t3 in e5.vaos) e5.vaos[t3].destroy();
    }
    static simpleSegment(t3, n3, r3, i3) {
      return new e3([{ vertexOffset: t3, primitiveOffset: n3, vertexLength: r3, primitiveLength: i3, vaos: {}, sortKey: 0 }]);
    }
  };
  Jc.MAX_VERTEX_ARRAY_LENGTH = 2 ** 16 - 1, W(`SegmentVector`, Jc);
  function Yc(e3, t3) {
    return e3 = D(Math.floor(e3), 0, 255), t3 = D(Math.floor(t3), 0, 255), 256 * e3 + t3;
  }
  const Xc = Y([{ name: `a_pattern_from`, components: 4, type: `Uint16` }, { name: `a_pattern_to`, components: 4, type: `Uint16` }, { name: `a_pixel_ratio_from`, components: 1, type: `Uint16` }, { name: `a_pixel_ratio_to`, components: 1, type: `Uint16` }]), Zc = Y([{ name: `a_dasharray_from`, components: 4, type: `Uint16` }, { name: `a_dasharray_to`, components: 4, type: `Uint16` }]);
  var Qc = /* @__PURE__ */ o(((e3, t3) => {
    function n3(e5, t5) {
      for (var n4 = e5.length & 3, r3 = e5.length - n4, i3 = t5, a3, o3 = 3432918353, s3 = 461845907, c3, l3 = 0; l3 < r3; ) c3 = e5.charCodeAt(l3) & 255 | (e5.charCodeAt(++l3) & 255) << 8 | (e5.charCodeAt(++l3) & 255) << 16 | (e5.charCodeAt(++l3) & 255) << 24, ++l3, c3 = (c3 & 65535) * o3 + (((c3 >>> 16) * o3 & 65535) << 16) | 0, c3 = c3 << 15 | c3 >>> 17, c3 = (c3 & 65535) * s3 + (((c3 >>> 16) * s3 & 65535) << 16) | 0, i3 ^= c3, i3 = i3 << 13 | i3 >>> 19, a3 = (i3 & 65535) * 5 + (((i3 >>> 16) * 5 & 65535) << 16) | 0, i3 = (a3 & 65535) + 27492 + (((a3 >>> 16) + 58964 & 65535) << 16);
      switch (c3 = 0, n4) {
        case 3:
          c3 ^= (e5.charCodeAt(l3 + 2) & 255) << 16;
        case 2:
          c3 ^= (e5.charCodeAt(l3 + 1) & 255) << 8;
        case 1:
          c3 ^= e5.charCodeAt(l3) & 255, c3 = (c3 & 65535) * o3 + (((c3 >>> 16) * o3 & 65535) << 16) | 0, c3 = c3 << 15 | c3 >>> 17, c3 = (c3 & 65535) * s3 + (((c3 >>> 16) * s3 & 65535) << 16) | 0, i3 ^= c3;
      }
      return i3 ^= e5.length, i3 ^= i3 >>> 16, i3 = (i3 & 65535) * 2246822507 + (((i3 >>> 16) * 2246822507 & 65535) << 16) | 0, i3 ^= i3 >>> 13, i3 = (i3 & 65535) * 3266489909 + (((i3 >>> 16) * 3266489909 & 65535) << 16) | 0, i3 ^= i3 >>> 16, i3 >>> 0;
    }
    t3 !== void 0 && (t3.exports = n3);
  })), $c = /* @__PURE__ */ o(((e3, t3) => {
    t3.exports = function(e5, t5) {
      for (var n3 = e5.length, r3 = t5 ^ n3, i3 = 0, a3; n3 >= 4; ) a3 = e5.charCodeAt(i3) & 255 | (e5.charCodeAt(++i3) & 255) << 8 | (e5.charCodeAt(++i3) & 255) << 16 | (e5.charCodeAt(++i3) & 255) << 24, a3 = (a3 & 65535) * 1540483477 + (((a3 >>> 16) * 1540483477 & 65535) << 16), a3 ^= a3 >>> 24, a3 = (a3 & 65535) * 1540483477 + (((a3 >>> 16) * 1540483477 & 65535) << 16), r3 = (r3 & 65535) * 1540483477 + (((r3 >>> 16) * 1540483477 & 65535) << 16) ^ a3, n3 -= 4, ++i3;
      switch (n3) {
        case 3:
          r3 ^= (e5.charCodeAt(i3 + 2) & 255) << 16;
        case 2:
          r3 ^= (e5.charCodeAt(i3 + 1) & 255) << 8;
        case 1:
          r3 ^= e5.charCodeAt(i3) & 255, r3 = (r3 & 65535) * 1540483477 + (((r3 >>> 16) * 1540483477 & 65535) << 16);
      }
      return r3 ^= r3 >>> 13, r3 = (r3 & 65535) * 1540483477 + (((r3 >>> 16) * 1540483477 & 65535) << 16), r3 ^= r3 >>> 15, r3 >>> 0;
    };
  })), el = /* @__PURE__ */ c((/* @__PURE__ */ o(((e3, t3) => {
    var n3 = Qc(), r3 = $c();
    t3.exports = n3, t3.exports.murmur3 = n3, t3.exports.murmur2 = r3;
  })))()), tl = class e3 {
    constructor() {
      this.ids = [], this.positions = [], this.indexed = false;
    }
    add(e5, t3, n3, r3) {
      this.ids.push(nl(e5)), this.positions.push(t3, n3, r3);
    }
    getPositions(e5) {
      if (!this.indexed) throw Error(`Trying to get index, but feature positions are not indexed`);
      let t3 = nl(e5), n3 = 0, r3 = this.ids.length - 1;
      for (; n3 < r3; ) {
        let e6 = n3 + r3 >> 1;
        this.ids[e6] >= t3 ? r3 = e6 : n3 = e6 + 1;
      }
      let i3 = [];
      for (; this.ids[n3] === t3; ) {
        let e6 = this.positions[3 * n3], t5 = this.positions[3 * n3 + 1], r4 = this.positions[3 * n3 + 2];
        i3.push({ index: e6, start: t5, end: r4 }), n3++;
      }
      return i3;
    }
    static serialize(e5, t3) {
      let n3 = new Float64Array(e5.ids), r3 = new Uint32Array(e5.positions);
      return rl(n3, r3, 0, n3.length - 1), t3 && t3.push(n3.buffer, r3.buffer), { ids: n3, positions: r3 };
    }
    static deserialize(t3) {
      let n3 = new e3();
      return n3.ids = t3.ids, n3.positions = t3.positions, n3.indexed = true, n3;
    }
  };
  function nl(e3) {
    let t3 = +e3;
    return !isNaN(t3) && t3 <= 2 ** 53 - 1 ? t3 : (0, el.default)(String(e3));
  }
  function rl(e3, t3, n3, r3) {
    let i3 = false;
    for (; n3 < r3; ) {
      let a3 = e3[i3 ? n3 + Math.floor(Math.random() * (r3 - n3)) : n3 + r3 >> 1], o3 = n3 - 1, s3 = r3 + 1;
      for (; ; ) {
        do
          o3++;
        while (e3[o3] < a3);
        do
          s3--;
        while (e3[s3] > a3);
        if (o3 >= s3) break;
        il(e3, o3, s3), il(t3, 3 * o3, 3 * s3), il(t3, 3 * o3 + 1, 3 * s3 + 1), il(t3, 3 * o3 + 2, 3 * s3 + 2);
      }
      i3 = Math.min(s3 - n3, r3 - s3) < r3 - n3 >> 3, s3 - n3 < r3 - s3 ? (rl(e3, t3, n3, s3), n3 = s3 + 1) : (rl(e3, t3, s3 + 1, r3), r3 = s3);
    }
  }
  function il(e3, t3, n3) {
    let r3 = e3[t3];
    e3[t3] = e3[n3], e3[n3] = r3;
  }
  W(`FeaturePositionMap`, tl);
  var al = class {
    constructor(e3, t3) {
      this.gl = e3.gl, this.location = t3;
    }
  }, ol = class extends al {
    constructor(e3, t3) {
      super(e3, t3), this.current = 0;
    }
    set(e3) {
      this.current !== e3 && (this.current = e3, this.gl.uniform1f(this.location, e3));
    }
  }, sl = class extends al {
    constructor(e3, t3) {
      super(e3, t3), this.current = [0, 0, 0, 0];
    }
    set(e3) {
      (e3[0] !== this.current[0] || e3[1] !== this.current[1] || e3[2] !== this.current[2] || e3[3] !== this.current[3]) && (this.current = e3, this.gl.uniform4f(this.location, e3[0], e3[1], e3[2], e3[3]));
    }
  }, cl = class extends al {
    constructor(e3, t3) {
      super(e3, t3), this.current = V.transparent;
    }
    set(e3) {
      (e3.r !== this.current.r || e3.g !== this.current.g || e3.b !== this.current.b || e3.a !== this.current.a) && (this.current = e3, this.gl.uniform4f(this.location, e3.r, e3.g, e3.b, e3.a));
    }
  };
  function ll(e3) {
    return [Yc(255 * e3.r, 255 * e3.g), Yc(255 * e3.b, 255 * e3.a)];
  }
  var ul = class {
    constructor(e3, t3, n3) {
      this.value = e3, this.uniformNames = t3.map((e5) => `u_${e5}`), this.type = n3;
    }
    setUniform(e3, t3, n3) {
      e3.set(n3.constantOr(this.value));
    }
    getBinding(e3, t3, n3) {
      return this.type === `color` ? new cl(e3, t3) : new ol(e3, t3);
    }
  }, dl = class {
    constructor(e3, t3) {
      this.uniformNames = t3.map((e5) => `u_${e5}`), this.patternFrom = null, this.patternTo = null, this.dashFrom = null, this.dashTo = null, this.pixelRatioFrom = 1, this.pixelRatioTo = 1;
    }
    setConstantPatternPositions(e3, t3) {
      this.pixelRatioFrom = t3.pixelRatio, this.pixelRatioTo = e3.pixelRatio, this.patternFrom = t3.tlbr, this.patternTo = e3.tlbr;
    }
    setConstantDashPositions(e3, t3) {
      this.dashTo = [0, e3.y, e3.height, e3.width], this.dashFrom = [0, t3.y, t3.height, t3.width];
    }
    setUniform(e3, t3, n3, r3) {
      let i3 = null;
      r3 === `u_pattern_to` ? i3 = this.patternTo : r3 === `u_pattern_from` ? i3 = this.patternFrom : r3 === `u_dasharray_to` ? i3 = this.dashTo : r3 === `u_dasharray_from` ? i3 = this.dashFrom : r3 === `u_pixel_ratio_to` ? i3 = this.pixelRatioTo : r3 === `u_pixel_ratio_from` && (i3 = this.pixelRatioFrom), i3 !== null && e3.set(i3);
    }
    getBinding(e3, t3, n3) {
      return n3.startsWith(`u_pattern`) || n3.startsWith(`u_dasharray_`) ? new sl(e3, t3) : new ol(e3, t3);
    }
  }, fl = class {
    constructor(e3, t3, n3, r3) {
      this.expression = e3, this.type = n3, this.maxValue = 0, this.paintVertexAttributes = t3.map((e5) => ({ name: `a_${e5}`, type: `Float32`, components: n3 === `color` ? 2 : 1, offset: 0 })), this.paintVertexArray = new r3();
    }
    populatePaintArray(e3, t3, n3) {
      let r3 = this.paintVertexArray.length, i3 = this.expression.evaluate(new G(0, n3), t3, {}, n3.canonical, [], n3.formattedSection);
      this.paintVertexArray.resize(e3), this._setPaintValue(r3, e3, i3);
    }
    updatePaintArray(e3, t3, n3, r3, i3) {
      let a3 = this.expression.evaluate(new G(0, i3), n3, r3);
      this._setPaintValue(e3, t3, a3);
    }
    _setPaintValue(e3, t3, n3) {
      if (this.type === `color`) {
        let r3 = ll(n3);
        for (let n4 = e3; n4 < t3; n4++) this.paintVertexArray.emplace(n4, r3[0], r3[1]);
      } else {
        for (let r3 = e3; r3 < t3; r3++) this.paintVertexArray.emplace(r3, n3);
        this.maxValue = Math.max(this.maxValue, Math.abs(n3));
      }
    }
    upload(e3) {
      var _a3, _b2;
      ((_a3 = this.paintVertexArray) == null ? void 0 : _a3.arrayBuffer.byteLength) && (((_b2 = this.paintVertexBuffer) == null ? void 0 : _b2.buffer) ? this.paintVertexBuffer.updateData(this.paintVertexArray) : this.paintVertexBuffer = e3.createVertexBuffer(this.paintVertexArray, this.paintVertexAttributes, this.expression.isStateDependent));
    }
    destroy() {
      this.paintVertexBuffer && this.paintVertexBuffer.destroy();
    }
  }, pl = class {
    constructor(e3, t3, n3, r3, i3, a3) {
      this.expression = e3, this.uniformNames = t3.map((e5) => `u_${e5}_t`), this.type = n3, this.useIntegerZoom = r3, this.zoom = i3, this.maxValue = 0, this.paintVertexAttributes = t3.map((e5) => ({ name: `a_${e5}`, type: `Float32`, components: n3 === `color` ? 4 : 2, offset: 0 })), this.paintVertexArray = new a3();
    }
    populatePaintArray(e3, t3, n3) {
      let r3 = this.expression.evaluate(new G(this.zoom, n3), t3, {}, n3.canonical, [], n3.formattedSection), i3 = this.expression.evaluate(new G(this.zoom + 1, n3), t3, {}, n3.canonical, [], n3.formattedSection), a3 = this.paintVertexArray.length;
      this.paintVertexArray.resize(e3), this._setPaintValue(a3, e3, r3, i3);
    }
    updatePaintArray(e3, t3, n3, r3, i3) {
      let a3 = this.expression.evaluate(new G(this.zoom, i3), n3, r3), o3 = this.expression.evaluate(new G(this.zoom + 1, i3), n3, r3);
      this._setPaintValue(e3, t3, a3, o3);
    }
    _setPaintValue(e3, t3, n3, r3) {
      if (this.type === `color`) {
        let i3 = ll(n3), a3 = ll(r3);
        for (let n4 = e3; n4 < t3; n4++) this.paintVertexArray.emplace(n4, i3[0], i3[1], a3[0], a3[1]);
      } else {
        for (let i3 = e3; i3 < t3; i3++) this.paintVertexArray.emplace(i3, n3, r3);
        this.maxValue = Math.max(this.maxValue, Math.abs(n3), Math.abs(r3));
      }
    }
    upload(e3) {
      var _a3, _b2;
      ((_a3 = this.paintVertexArray) == null ? void 0 : _a3.arrayBuffer.byteLength) && (((_b2 = this.paintVertexBuffer) == null ? void 0 : _b2.buffer) ? this.paintVertexBuffer.updateData(this.paintVertexArray) : this.paintVertexBuffer = e3.createVertexBuffer(this.paintVertexArray, this.paintVertexAttributes, this.expression.isStateDependent));
    }
    destroy() {
      this.paintVertexBuffer && this.paintVertexBuffer.destroy();
    }
    setUniform(e3, t3) {
      let n3 = this.useIntegerZoom ? Math.floor(t3.zoom) : t3.zoom, r3 = D(this.expression.interpolationFactor(n3, this.zoom, this.zoom + 1), 0, 1);
      e3.set(r3);
    }
    getBinding(e3, t3, n3) {
      return new ol(e3, t3);
    }
  }, ml = class {
    constructor(e3, t3, n3, r3, i3, a3) {
      this.expression = e3, this.type = t3, this.useIntegerZoom = n3, this.zoom = r3, this.layerId = a3, this.zoomInPaintVertexArray = new i3(), this.zoomOutPaintVertexArray = new i3();
    }
    populatePaintArray(e3, t3, n3) {
      let r3 = this.zoomInPaintVertexArray.length;
      this.zoomInPaintVertexArray.resize(e3), this.zoomOutPaintVertexArray.resize(e3), this._setPaintValues(r3, e3, this.getPositionIds(t3), n3);
    }
    updatePaintArray(e3, t3, n3, r3, i3) {
      this._setPaintValues(e3, t3, this.getPositionIds(n3), i3);
    }
    _setPaintValues(e3, t3, n3, r3) {
      let i3 = this.getPositions(r3);
      if (!i3 || !n3) return;
      let a3 = i3[n3.min], o3 = i3[n3.mid], s3 = i3[n3.max];
      if (a3 && o3 && s3) for (let n4 = e3; n4 < t3; n4++) this.emplace(this.zoomInPaintVertexArray, n4, a3, o3), this.emplace(this.zoomOutPaintVertexArray, n4, s3, o3);
    }
    upload(e3) {
      var _a3, _b2;
      if (((_a3 = this.zoomInPaintVertexArray) == null ? void 0 : _a3.arrayBuffer.byteLength) && ((_b2 = this.zoomOutPaintVertexArray) == null ? void 0 : _b2.arrayBuffer.byteLength)) {
        let t3 = this.getVertexAttributes();
        this.zoomInPaintVertexBuffer = e3.createVertexBuffer(this.zoomInPaintVertexArray, t3, this.expression.isStateDependent), this.zoomOutPaintVertexBuffer = e3.createVertexBuffer(this.zoomOutPaintVertexArray, t3, this.expression.isStateDependent);
      }
    }
    destroy() {
      this.zoomOutPaintVertexBuffer && this.zoomOutPaintVertexBuffer.destroy(), this.zoomInPaintVertexBuffer && this.zoomInPaintVertexBuffer.destroy();
    }
  }, hl = class extends ml {
    getPositions(e3) {
      return e3.imagePositions;
    }
    getPositionIds(e3) {
      var _a3;
      return (_a3 = e3.patterns) == null ? void 0 : _a3[this.layerId];
    }
    getVertexAttributes() {
      return Xc.members;
    }
    emplace(e3, t3, n3, r3) {
      e3.emplace(t3, n3.tlbr[0], n3.tlbr[1], n3.tlbr[2], n3.tlbr[3], r3.tlbr[0], r3.tlbr[1], r3.tlbr[2], r3.tlbr[3], n3.pixelRatio, r3.pixelRatio);
    }
  }, gl = class extends ml {
    getPositions(e3) {
      return e3.dashPositions;
    }
    getPositionIds(e3) {
      var _a3;
      return (_a3 = e3.dashes) == null ? void 0 : _a3[this.layerId];
    }
    getVertexAttributes() {
      return Zc.members;
    }
    emplace(e3, t3, n3, r3) {
      e3.emplace(t3, 0, n3.y, n3.height, n3.width, 0, r3.y, r3.height, r3.width);
    }
  }, _l = class {
    constructor(e3, t3, n3) {
      this.binders = {}, this._buffers = [];
      let r3 = [];
      for (let i3 in e3.paint._values) {
        if (!n3(i3)) continue;
        let a3 = e3.paint.get(i3);
        if (!(a3 instanceof co) || !ki(a3.property.specification)) continue;
        let o3 = yl(i3, e3.type), s3 = a3.value, c3 = a3.property.specification.type, l3 = a3.property.useIntegerZoom, u = a3.property.specification[`property-type`], d3 = u === `cross-faded` || u === `cross-faded-data-driven`;
        if (s3.kind === `constant`) this.binders[i3] = d3 ? new dl(s3.value, o3) : new ul(s3.value, o3, c3), r3.push(`/u_${i3}`);
        else if (s3.kind === `source` || d3) {
          let n4 = xl(i3, c3, `source`);
          this.binders[i3] = d3 ? i3 === `line-dasharray` ? new gl(s3, c3, l3, t3, n4, e3.id) : new hl(s3, c3, l3, t3, n4, e3.id) : new fl(s3, o3, c3, n4), r3.push(`/a_${i3}`);
        } else {
          let e5 = xl(i3, c3, `composite`);
          this.binders[i3] = new pl(s3, o3, c3, l3, t3, e5), r3.push(`/z_${i3}`);
        }
      }
      this.cacheKey = r3.sort().join(``);
    }
    getMaxValue(e3) {
      let t3 = this.binders[e3];
      return t3 instanceof fl || t3 instanceof pl ? t3.maxValue : 0;
    }
    populatePaintArrays(e3, t3, n3) {
      for (let r3 in this.binders) {
        let i3 = this.binders[r3];
        (i3 instanceof fl || i3 instanceof pl || i3 instanceof ml) && i3.populatePaintArray(e3, t3, n3);
      }
    }
    setConstantPatternPositions(e3, t3) {
      for (let n3 in this.binders) {
        let r3 = this.binders[n3];
        r3 instanceof dl && r3.setConstantPatternPositions(e3, t3);
      }
    }
    setConstantDashPositions(e3, t3) {
      for (let n3 in this.binders) {
        let r3 = this.binders[n3];
        r3 instanceof dl && r3.setConstantDashPositions(e3, t3);
      }
    }
    updatePaintArrays(e3, t3, n3, r3, i3) {
      let a3 = false;
      for (let o3 of e3) {
        let e5 = t3.getPositions(o3.id);
        for (let t5 of e5) {
          let e6 = n3.feature(t5.index);
          for (let n4 in this.binders) {
            let s3 = this.binders[n4];
            (s3 instanceof fl || s3 instanceof pl || s3 instanceof ml) && s3.expression.isStateDependent === true && (s3.expression = r3.paint.get(n4).value, s3.updatePaintArray(t5.start, t5.end, e6, o3.state, i3), a3 = true);
          }
        }
      }
      return a3;
    }
    defines() {
      let e3 = [];
      for (let t3 in this.binders) {
        let n3 = this.binders[t3];
        (n3 instanceof ul || n3 instanceof dl) && e3.push(...n3.uniformNames.map((e5) => `#define HAS_UNIFORM_${e5}`));
      }
      return e3;
    }
    getBinderAttributes() {
      let e3 = [];
      for (let t3 in this.binders) {
        let n3 = this.binders[t3];
        if (n3 instanceof fl || n3 instanceof pl) for (let t5 of n3.paintVertexAttributes) e3.push(t5.name);
        else if (n3 instanceof ml) {
          let t5 = n3.getVertexAttributes();
          for (let n4 of t5) e3.push(n4.name);
        }
      }
      return e3;
    }
    getBinderUniforms() {
      let e3 = [];
      for (let t3 in this.binders) {
        let n3 = this.binders[t3];
        if (n3 instanceof ul || n3 instanceof dl || n3 instanceof pl) for (let t5 of n3.uniformNames) e3.push(t5);
      }
      return e3;
    }
    getPaintVertexBuffers() {
      return this._buffers;
    }
    getUniforms(e3) {
      let t3 = [];
      for (let n3 in this.binders) {
        let r3 = this.binders[n3];
        if (r3 instanceof ul || r3 instanceof dl || r3 instanceof pl) for (let i3 of r3.uniformNames) {
          let a3 = e3(r3, i3);
          a3 && t3.push({ name: i3, property: n3, binding: a3 });
        }
      }
      return t3;
    }
    setUniforms(e3, t3, n3) {
      for (let { name: r3, property: i3, binding: a3 } of e3) this.binders[i3].setUniform(a3, n3, t3.get(i3), r3);
    }
    updatePaintBuffers(e3) {
      this._buffers = [];
      for (let t3 in this.binders) {
        let n3 = this.binders[t3];
        if (e3 && n3 instanceof ml) {
          let t5 = e3.fromScale === 2 ? n3.zoomInPaintVertexBuffer : n3.zoomOutPaintVertexBuffer;
          t5 && this._buffers.push(t5);
        } else (n3 instanceof fl || n3 instanceof pl) && n3.paintVertexBuffer && this._buffers.push(n3.paintVertexBuffer);
      }
    }
    upload(e3) {
      for (let t3 in this.binders) {
        let n3 = this.binders[t3];
        (n3 instanceof fl || n3 instanceof pl || n3 instanceof ml) && n3.upload(e3);
      }
      this.updatePaintBuffers();
    }
    destroy() {
      for (let e3 in this.binders) {
        let t3 = this.binders[e3];
        (t3 instanceof fl || t3 instanceof pl || t3 instanceof ml) && t3.destroy();
      }
    }
  }, vl = class {
    constructor(e3, t3, n3 = () => true) {
      this.programConfigurations = {};
      for (let r3 of e3) this.programConfigurations[r3.id] = new _l(r3, t3, n3);
      this.needsUpload = false, this._featureMap = new tl(), this._bufferOffset = 0;
    }
    populatePaintArrays(e3, t3, n3, r3) {
      for (let n4 in this.programConfigurations) this.programConfigurations[n4].populatePaintArrays(e3, t3, r3);
      t3.id !== void 0 && this._featureMap.add(t3.id, n3, this._bufferOffset, e3), this._bufferOffset = e3, this.needsUpload = true;
    }
    updatePaintArrays(e3, t3, n3, r3) {
      for (let i3 of n3) this.needsUpload = this.programConfigurations[i3.id].updatePaintArrays(e3, this._featureMap, t3, i3, r3) || this.needsUpload;
    }
    get(e3) {
      return this.programConfigurations[e3];
    }
    upload(e3) {
      if (this.needsUpload) {
        for (let t3 in this.programConfigurations) this.programConfigurations[t3].upload(e3);
        this.needsUpload = false;
      }
    }
    destroy() {
      for (let e3 in this.programConfigurations) this.programConfigurations[e3].destroy();
    }
  };
  function yl(e3, t3) {
    return { "text-opacity": [`opacity`], "icon-opacity": [`opacity`], "text-color": [`fill_color`], "icon-color": [`fill_color`], "text-halo-color": [`halo_color`], "icon-halo-color": [`halo_color`], "text-halo-blur": [`halo_blur`], "icon-halo-blur": [`halo_blur`], "text-halo-width": [`halo_width`], "icon-halo-width": [`halo_width`], "line-gap-width": [`gapwidth`], "line-dasharray": [`dasharray_to`, `dasharray_from`], "line-pattern": [`pattern_to`, `pattern_from`, `pixel_ratio_to`, `pixel_ratio_from`], "fill-pattern": [`pattern_to`, `pattern_from`, `pixel_ratio_to`, `pixel_ratio_from`], "fill-extrusion-pattern": [`pattern_to`, `pattern_from`, `pixel_ratio_to`, `pixel_ratio_from`] }[e3] || [e3.replace(`${t3}-`, ``).replace(/-/g, `_`)];
  }
  function bl(e3) {
    return { "line-pattern": { source: Ic, composite: Ic }, "fill-pattern": { source: Ic, composite: Ic }, "fill-extrusion-pattern": { source: Ic, composite: Ic }, "line-dasharray": { source: Lc, composite: Lc } }[e3];
  }
  function xl(e3, t3, n3) {
    var _a3;
    let r3 = { color: { source: Qs, composite: gc }, number: { source: $s, composite: Qs } };
    return ((_a3 = bl(e3)) == null ? void 0 : _a3[n3]) || r3[t3][n3];
  }
  W(`ConstantBinder`, ul), W(`CrossFadedConstantBinder`, dl), W(`SourceExpressionBinder`, fl), W(`CrossFadedPatternBinder`, hl), W(`CrossFadedDasharrayBinder`, gl), W(`CompositeExpressionBinder`, pl), W(`ProgramConfiguration`, _l, { omit: [`_buffers`] }), W(`ProgramConfigurationSet`, vl);
  var Sl = class {
    constructor(e3) {
      this.zoom = e3.zoom, this.overscaling = e3.overscaling, this.layers = e3.layers, this.layerIds = this.layers.map((e5) => e5.id), this.index = e3.index, this.layoutVertexArray = new Mc(), this.centroidVertexArray = new kc(), this.indexArray = new Uc(), this.programConfigurations = new vl(e3.layers, e3.zoom), this.segments = new Jc(), this.stateDependentLayerIds = this.layers.filter((e5) => e5.isStateDependent()).map((e5) => e5.id);
    }
    update(e3, t3, n3) {
      this.stateDependentLayers.length && this.programConfigurations.updatePaintArrays(e3, t3, this.stateDependentLayers, { imagePositions: n3 });
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0 && this.centroidVertexArray.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.programConfigurations.needsUpload;
    }
    upload(e3) {
      this.uploaded || (this.layoutVertexBuffer = e3.createVertexBuffer(this.layoutVertexArray, qc), this.centroidVertexBuffer = e3.createVertexBuffer(this.centroidVertexArray, Kc.members, true), this.indexBuffer = e3.createIndexBuffer(this.indexArray)), this.programConfigurations.upload(e3), this.uploaded = true;
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.programConfigurations.destroy(), this.segments.destroy(), this.centroidVertexBuffer.destroy());
    }
  };
  function Cl(e3) {
    let t3 = { x: 0, y: 0, sampleCount: 0 };
    for (let n3 of e3) n3.length !== 0 && wl(t3, n3);
    return t3.sampleCount === 0 ? { x: 0, y: 0 } : { x: Math.floor(t3.x / t3.sampleCount), y: Math.floor(t3.y / t3.sampleCount) };
  }
  function wl(e3, t3) {
    for (let n3 = 0; n3 < t3.length; n3++) {
      let r3 = t3[n3];
      (n3 !== t3.length - 1 || t3[0].x !== r3.x || t3[0].y !== r3.y) && (e3.x += r3.x, e3.y += r3.y, e3.sampleCount++);
    }
  }
  let Tl;
  const El = () => Tl || (Tl = new go({ "fill-extrusion-rounded-corner-distance": new K(N[`layout_fill-extrusion`][`fill-extrusion-rounded-corner-distance`], `fill-extrusion-rounded-corner-distance`), "fill-extrusion-roof-shape": new q(N[`layout_fill-extrusion`][`fill-extrusion-roof-shape`], `fill-extrusion-roof-shape`), "fill-extrusion-roof-direction": new q(N[`layout_fill-extrusion`][`fill-extrusion-roof-direction`], `fill-extrusion-roof-direction`) }));
  let Dl;
  const Ol = () => Dl || (Dl = new go({ "fill-extrusion-opacity": new q(N[`paint_fill-extrusion`][`fill-extrusion-opacity`], `fill-extrusion-opacity`), "fill-extrusion-color": new q(N[`paint_fill-extrusion`][`fill-extrusion-color`], `fill-extrusion-color`), "fill-extrusion-roof-color": new q(N[`paint_fill-extrusion`][`fill-extrusion-roof-color`], `fill-extrusion-roof-color`), "fill-extrusion-roof-height": new q(N[`paint_fill-extrusion`][`fill-extrusion-roof-height`], `fill-extrusion-roof-height`), "fill-extrusion-translate": new K(N[`paint_fill-extrusion`][`fill-extrusion-translate`], `fill-extrusion-translate`), "fill-extrusion-translate-anchor": new K(N[`paint_fill-extrusion`][`fill-extrusion-translate-anchor`], `fill-extrusion-translate-anchor`), "fill-extrusion-pattern": new po(N[`paint_fill-extrusion`][`fill-extrusion-pattern`], `fill-extrusion-pattern`), "fill-extrusion-height": new q(N[`paint_fill-extrusion`][`fill-extrusion-height`], `fill-extrusion-height`), "fill-extrusion-base": new q(N[`paint_fill-extrusion`][`fill-extrusion-base`], `fill-extrusion-base`), "fill-extrusion-vertical-gradient": new K(N[`paint_fill-extrusion`][`fill-extrusion-vertical-gradient`], `fill-extrusion-vertical-gradient`), "fill-extrusion-ambient-occlusion-wall-intensity": new K(N[`paint_fill-extrusion`][`fill-extrusion-ambient-occlusion-wall-intensity`], `fill-extrusion-ambient-occlusion-wall-intensity`), "fill-extrusion-ambient-occlusion-wall-radius": new K(N[`paint_fill-extrusion`][`fill-extrusion-ambient-occlusion-wall-radius`], `fill-extrusion-ambient-occlusion-wall-radius`), "fill-extrusion-ambient-occlusion-ground-intensity": new K(N[`paint_fill-extrusion`][`fill-extrusion-ambient-occlusion-ground-intensity`], `fill-extrusion-ambient-occlusion-ground-intensity`), "fill-extrusion-ambient-occlusion-ground-radius": new K(N[`paint_fill-extrusion`][`fill-extrusion-ambient-occlusion-ground-radius`], `fill-extrusion-ambient-occlusion-ground-radius`) }));
  var kl = { get paint() {
    return Ol();
  }, get layout() {
    return El();
  } }, Al = class extends yo {
    constructor(e3, t3) {
      super(e3, kl, t3);
    }
    queryRadius() {
      return vs(this.paint.get(`fill-extrusion-translate`));
    }
    is3D() {
      return true;
    }
    queryIntersectsFeature({ queryGeometry: e3, feature: t3, featureState: n3, geometry: r3, projectedCamera: i3, pixelsToTileUnits: a3, unwrappedTileID: o3, getElevation: s3 }) {
      let c3 = ys(e3, this.paint.get(`fill-extrusion-translate`), this.paint.get(`fill-extrusion-translate-anchor`), -i3.bearingInRadians, a3), l3 = this.paint.get(`fill-extrusion-height`).evaluate(t3, n3), u = this.paint.get(`fill-extrusion-base`).evaluate(t3, n3), d3 = c3.map((e5) => Ml(e5, s3 ? s3(e5.x, e5.y) : 0, i3, o3)), f3 = s3 ? jl(r3, s3) : void 0, p3 = [], m3 = [];
      for (let e5 of r3) {
        let t5 = (f3 == null ? void 0 : f3.get(e5)) ?? 0, n4 = Math.max(0, u) + t5 - (s3 && !(u > 0) ? 10 : 0), r4 = Math.max(0, l3) + t5;
        p3.push(e5.map((e6) => Ml(e6, n4, i3, o3))), m3.push(e5.map((e6) => Ml(e6, r4, i3, o3)));
      }
      return Fl(p3, m3, d3);
    }
  };
  function jl(e3, t3) {
    let n3 = /* @__PURE__ */ new Map();
    for (let r3 of Ir(e3, 500)) {
      let e5 = Cl(r3), i3 = t3(e5.x, e5.y);
      for (let e6 of r3) n3.set(e6, i3);
    }
    return n3;
  }
  function Ml(e3, t3, n3, r3) {
    let { point: i3, signedDistanceFromCamera: a3 } = Ss(n3, e3.x, e3.y, r3, t3), o3 = i3;
    return o3.z = a3, o3;
  }
  function Nl(e3, t3) {
    return e3.x * t3.x + e3.y * t3.y;
  }
  function Pl(e3, t3) {
    if (e3.length === 1) {
      let n3 = 0, r3 = t3[n3++], i3;
      for (; !i3 || r3.equals(i3); ) if (i3 = t3[n3++], !i3) return 1 / 0;
      for (; n3 < t3.length; n3++) {
        let a3 = t3[n3], o3 = e3[0], s3 = i3.sub(r3), c3 = a3.sub(r3), l3 = o3.sub(r3), u = Nl(s3, s3), d3 = Nl(s3, c3), f3 = Nl(c3, c3), p3 = Nl(l3, s3), m3 = Nl(l3, c3), h3 = u * f3 - d3 * d3, g3 = (f3 * p3 - d3 * m3) / h3, _3 = (u * m3 - d3 * p3) / h3, v3 = 1 - g3 - _3, y3 = r3.z * v3 + i3.z * g3 + a3.z * _3;
        if (isFinite(y3)) return y3;
      }
      return 1 / 0;
    }
    {
      let e5 = 1 / 0;
      for (let n3 of t3) e5 = Math.min(e5, n3.z);
      return e5;
    }
  }
  function Fl(e3, t3, n3) {
    let r3 = 1 / 0;
    So(n3, t3) && (r3 = Pl(n3, t3[0]));
    for (let i3 = 0; i3 < t3.length; i3++) {
      let a3 = t3[i3], o3 = e3[i3];
      for (let e5 = 0; e5 < a3.length - 1; e5++) {
        let t5 = a3[e5], i4 = a3[e5 + 1], s3 = o3[e5], c3 = [t5, i4, o3[e5 + 1], s3, t5];
        bo(n3, c3) && (r3 = Math.min(r3, Pl(n3, c3)));
      }
    }
    return r3 !== 1 / 0 && r3;
  }
  let Il;
  const Ll = () => Il || (Il = new go({ "heatmap-geometry-mode": new K(N.layout_heatmap[`heatmap-geometry-mode`], `heatmap-geometry-mode`) }));
  let Rl;
  const zl = () => Rl || (Rl = new go({ "heatmap-radius": new q(N.paint_heatmap[`heatmap-radius`], `heatmap-radius`), "heatmap-weight": new q(N.paint_heatmap[`heatmap-weight`], `heatmap-weight`), "heatmap-intensity": new K(N.paint_heatmap[`heatmap-intensity`], `heatmap-intensity`), "heatmap-color": new ho(N.paint_heatmap[`heatmap-color`], `heatmap-color`), "heatmap-opacity": new K(N.paint_heatmap[`heatmap-opacity`], `heatmap-opacity`) }));
  var Bl = { get paint() {
    return zl();
  }, get layout() {
    return Ll();
  } };
  function Vl(e3, { width: t3, height: n3 }, r3, i3) {
    if (!i3) i3 = new Uint8Array(t3 * n3 * r3);
    else if (i3 instanceof Uint8ClampedArray) i3 = new Uint8Array(i3.buffer);
    else if (i3.length !== t3 * n3 * r3) throw RangeError(`mismatched image size. expected: ${i3.length} but got: ${t3 * n3 * r3}`);
    return e3.width = t3, e3.height = n3, e3.data = i3, e3;
  }
  function Hl(e3, { width: t3, height: n3 }, r3) {
    if (t3 === e3.width && n3 === e3.height) return;
    let i3 = Vl({}, { width: t3, height: n3 }, r3);
    Ul(e3, i3, { x: 0, y: 0 }, { x: 0, y: 0 }, { width: Math.min(e3.width, t3), height: Math.min(e3.height, n3) }, r3), e3.width = t3, e3.height = n3, e3.data = i3.data;
  }
  function Ul(e3, t3, n3, r3, i3, a3) {
    if (i3.width === 0 || i3.height === 0) return t3;
    if (i3.width > e3.width || i3.height > e3.height || n3.x > e3.width - i3.width || n3.y > e3.height - i3.height) throw RangeError(`out of range source coordinates for image copy`);
    if (i3.width > t3.width || i3.height > t3.height || r3.x > t3.width - i3.width || r3.y > t3.height - i3.height) throw RangeError(`out of range destination coordinates for image copy`);
    let o3 = e3.data, s3 = t3.data;
    if (o3 === s3) throw Error(`srcData equals dstData, so image is already copied`);
    for (let c3 = 0; c3 < i3.height; c3++) {
      let l3 = ((n3.y + c3) * e3.width + n3.x) * a3, u = ((r3.y + c3) * t3.width + r3.x) * a3;
      for (let e5 = 0; e5 < i3.width * a3; e5++) s3[u + e5] = o3[l3 + e5];
    }
    return t3;
  }
  var Wl = class e3 {
    constructor(e5, t3) {
      Vl(this, e5, 1, t3);
    }
    resize(e5) {
      Hl(this, e5, 1);
    }
    clone() {
      return new e3({ width: this.width, height: this.height }, new Uint8Array(this.data));
    }
    static copy(e5, t3, n3, r3, i3) {
      Ul(e5, t3, n3, r3, i3, 1);
    }
  }, Gl = class e3 {
    constructor(e5, t3) {
      Vl(this, e5, 4, t3);
    }
    resize(e5) {
      Hl(this, e5, 4);
    }
    replace(e5, t3) {
      t3 ? this.data.set(e5) : this.data = e5 instanceof Uint8ClampedArray ? new Uint8Array(e5.buffer) : e5;
    }
    clone() {
      return new e3({ width: this.width, height: this.height }, new Uint8Array(this.data));
    }
    static copy(e5, t3, n3, r3, i3) {
      Ul(e5, t3, n3, r3, i3, 4);
    }
    setPixel(e5, t3, n3) {
      let r3 = (e5 * this.width + t3) * 4;
      this.data[r3 + 0] = Math.round(n3.r * 255 / n3.a), this.data[r3 + 1] = Math.round(n3.g * 255 / n3.a), this.data[r3 + 2] = Math.round(n3.b * 255 / n3.a), this.data[r3 + 3] = Math.round(n3.a * 255);
    }
  };
  W(`AlphaImage`, Wl), W(`RGBAImage`, Gl);
  function Kl(e3) {
    let t3 = {}, n3 = e3.resolution || 256, r3 = e3.clips ? e3.clips.length : 1, i3 = e3.image || new Gl({ width: n3, height: r3 });
    if (!O(n3)) throw Error(`width is not a power of 2 - ${n3}`);
    let a3 = (r4, a4, o3) => {
      t3[e3.evaluationKey] = o3;
      let s3 = e3.expression.evaluate(t3);
      i3.setPixel(r4 / 4 / n3, a4 / 4, s3);
    };
    if (e3.clips) for (let t5 = 0, i4 = 0; t5 < r3; ++t5, i4 += n3 * 4) for (let r4 = 0, o3 = 0; r4 < n3; r4++, o3 += 4) {
      let s3 = r4 / (n3 - 1), { start: c3, end: l3 } = e3.clips[t5], u = c3 * (1 - s3) + l3 * s3;
      a3(i4, o3, u);
    }
    else for (let e5 = 0, t5 = 0; e5 < n3; e5++, t5 += 4) {
      let r4 = e5 / (n3 - 1);
      a3(0, t5, r4);
    }
    return i3;
  }
  const ql = `big-fb`;
  var Jl = class extends yo {
    constructor(e3, t3) {
      super(e3, Bl, t3), this.heatmapFbos = /* @__PURE__ */ new Map(), this._updateColorRamp();
    }
    _handleSpecialPaintPropertyUpdate(e3) {
      e3 === `heatmap-color` && this._updateColorRamp();
    }
    _updateColorRamp() {
      var _a3;
      let e3 = this._transitionablePaint._values[`heatmap-color`].value.expression;
      this.colorRamp = Kl({ expression: e3, evaluationKey: `heatmapDensity`, image: this.colorRamp }), (_a3 = this.colorRampTexture) == null ? void 0 : _a3.destroy(), this.colorRampTexture = null;
    }
    releaseGPUResources() {
      var _a3;
      for (let e3 of this.heatmapFbos.values()) e3.destroy();
      this.heatmapFbos.clear(), (_a3 = this.colorRampTexture) == null ? void 0 : _a3.destroy(), this.colorRampTexture = null;
    }
    resize() {
      var _a3;
      (_a3 = this.heatmapFbos.get(ql)) == null ? void 0 : _a3.destroy(), this.heatmapFbos.delete(ql);
    }
    queryRadius(e3) {
      return _s(`heatmap-radius`, this, e3);
    }
    queryIntersectsFeature({ queryGeometry: e3, feature: t3, featureState: n3, geometry: r3, projectedCamera: i3, pixelsToTileUnits: a3, unwrappedTileID: o3, getElevation: s3 }) {
      return Ds({ queryGeometry: e3, size: this.paint.get(`heatmap-radius`).evaluate(t3, n3) * a3, projectedCamera: i3, unwrappedTileID: o3, getElevation: s3 }, r3);
    }
    hasOffscreenPass() {
      return this.paint.get(`heatmap-opacity`) !== 0 && !this.isHidden();
    }
  };
  let Yl;
  const Xl = () => Yl || (Yl = new go({ "line-cap": new q(N.layout_line[`line-cap`], `line-cap`), "line-join": new q(N.layout_line[`line-join`], `line-join`), "line-miter-limit": new q(N.layout_line[`line-miter-limit`], `line-miter-limit`), "line-round-limit": new q(N.layout_line[`line-round-limit`], `line-round-limit`), "line-sort-key": new q(N.layout_line[`line-sort-key`], `line-sort-key`) }));
  let Zl;
  const Ql = () => Zl || (Zl = new go({ "line-opacity": new q(N.paint_line[`line-opacity`], `line-opacity`), "line-layer-opacity": new K(N.paint_line[`line-layer-opacity`], `line-layer-opacity`), "line-layer-blend": new K(N.paint_line[`line-layer-blend`], `line-layer-blend`), "line-color": new q(N.paint_line[`line-color`], `line-color`), "line-translate": new K(N.paint_line[`line-translate`], `line-translate`), "line-translate-anchor": new K(N.paint_line[`line-translate-anchor`], `line-translate-anchor`), "line-width": new q(N.paint_line[`line-width`], `line-width`), "line-gap-width": new q(N.paint_line[`line-gap-width`], `line-gap-width`), "line-offset": new q(N.paint_line[`line-offset`], `line-offset`), "line-blur": new q(N.paint_line[`line-blur`], `line-blur`), "line-dasharray": new po(N.paint_line[`line-dasharray`], `line-dasharray`), "line-pattern": new po(N.paint_line[`line-pattern`], `line-pattern`), "line-gradient": new ho(N.paint_line[`line-gradient`], `line-gradient`) }));
  var $l = { get paint() {
    return Ql();
  }, get layout() {
    return Xl();
  } }, eu = class extends q {
    possiblyEvaluate(e3, t3) {
      return t3 = new G(Math.floor(t3.zoom), { now: t3.now, fadeDuration: t3.fadeDuration, zoomHistory: t3.zoomHistory, transition: t3.transition }), super.possiblyEvaluate(e3, t3);
    }
    evaluate(e3, t3, n3, r3) {
      return t3 = new G(Math.floor(t3.zoom), t3), super.evaluate(e3, t3, n3, r3);
    }
  };
  let tu;
  var nu = class extends yo {
    constructor(e3, t3) {
      super(e3, $l, t3), this.gradientVersion = 0, tu || (tu = new eu($l.paint.properties[`line-width`].specification, `line-floorwidth`), tu.useIntegerZoom = true);
    }
    _handleSpecialPaintPropertyUpdate(e3) {
      if (e3 === `line-gradient`) {
        let e5 = this.gradientExpression();
        this.stepInterpolant = Zi(e5) ? e5._styleExpression.expression instanceof bn : false, this.gradientVersion = (this.gradientVersion + 1) % (2 ** 53 - 1);
      }
    }
    gradientExpression() {
      return this._transitionablePaint._values[`line-gradient`].value.expression;
    }
    recalculate(e3, t3) {
      super.recalculate(e3, t3), this.paint._values[`line-floorwidth`] = tu.possiblyEvaluate(this._transitioningPaint._values[`line-width`].value, e3);
    }
    queryRadius(e3) {
      let t3 = e3, n3 = ru(_s(`line-width`, this, t3), _s(`line-gap-width`, this, t3)), r3 = _s(`line-offset`, this, t3);
      return n3 / 2 + Math.abs(r3) + vs(this.paint.get(`line-translate`));
    }
    queryIntersectsFeature({ queryGeometry: e3, feature: t3, featureState: n3, geometry: r3, projectedCamera: i3, pixelsToTileUnits: a3 }) {
      let o3 = ys(e3, this.paint.get(`line-translate`), this.paint.get(`line-translate-anchor`), -i3.bearingInRadians, a3), s3 = a3 / 2 * ru(this.paint.get(`line-width`).evaluate(t3, n3), this.paint.get(`line-gap-width`).evaluate(t3, n3)), c3 = this.paint.get(`line-offset`).evaluate(t3, n3);
      return c3 && (r3 = xs(r3, c3 * a3)), Co(o3, r3, s3);
    }
    isTileClipped() {
      return true;
    }
  };
  function ru(e3, t3) {
    return t3 > 0 ? t3 + 2 * e3 : e3;
  }
  function iu(e3, t3) {
    return t3.replace(/{([^{}]+)}/g, (t5, n3) => e3 && n3 in e3 ? String(e3[n3]) : ``);
  }
  let au;
  const ou = () => au || (au = new go({ "symbol-placement": new K(N.layout_symbol[`symbol-placement`], `symbol-placement`), "symbol-spacing": new K(N.layout_symbol[`symbol-spacing`], `symbol-spacing`), "symbol-avoid-edges": new K(N.layout_symbol[`symbol-avoid-edges`], `symbol-avoid-edges`), "symbol-sort-key": new q(N.layout_symbol[`symbol-sort-key`], `symbol-sort-key`), "symbol-z-order": new K(N.layout_symbol[`symbol-z-order`], `symbol-z-order`), "icon-allow-overlap": new K(N.layout_symbol[`icon-allow-overlap`], `icon-allow-overlap`), "icon-overlap": new K(N.layout_symbol[`icon-overlap`], `icon-overlap`), "icon-ignore-placement": new K(N.layout_symbol[`icon-ignore-placement`], `icon-ignore-placement`), "icon-optional": new K(N.layout_symbol[`icon-optional`], `icon-optional`), "icon-rotation-alignment": new q(N.layout_symbol[`icon-rotation-alignment`], `icon-rotation-alignment`), "icon-size": new q(N.layout_symbol[`icon-size`], `icon-size`), "icon-text-fit": new K(N.layout_symbol[`icon-text-fit`], `icon-text-fit`), "icon-text-fit-padding": new K(N.layout_symbol[`icon-text-fit-padding`], `icon-text-fit-padding`), "icon-image": new q(N.layout_symbol[`icon-image`], `icon-image`), "icon-rotate": new q(N.layout_symbol[`icon-rotate`], `icon-rotate`), "icon-padding": new q(N.layout_symbol[`icon-padding`], `icon-padding`), "icon-keep-upright": new K(N.layout_symbol[`icon-keep-upright`], `icon-keep-upright`), "icon-offset": new q(N.layout_symbol[`icon-offset`], `icon-offset`), "icon-anchor": new q(N.layout_symbol[`icon-anchor`], `icon-anchor`), "icon-pitch-alignment": new K(N.layout_symbol[`icon-pitch-alignment`], `icon-pitch-alignment`), "text-pitch-alignment": new K(N.layout_symbol[`text-pitch-alignment`], `text-pitch-alignment`), "text-rotation-alignment": new K(N.layout_symbol[`text-rotation-alignment`], `text-rotation-alignment`), "text-field": new q(N.layout_symbol[`text-field`], `text-field`), "text-font": new q(N.layout_symbol[`text-font`], `text-font`), "text-size": new q(N.layout_symbol[`text-size`], `text-size`), "text-max-width": new q(N.layout_symbol[`text-max-width`], `text-max-width`), "text-line-height": new K(N.layout_symbol[`text-line-height`], `text-line-height`), "text-letter-spacing": new q(N.layout_symbol[`text-letter-spacing`], `text-letter-spacing`), "text-justify": new q(N.layout_symbol[`text-justify`], `text-justify`), "text-radial-offset": new q(N.layout_symbol[`text-radial-offset`], `text-radial-offset`), "text-variable-anchor": new K(N.layout_symbol[`text-variable-anchor`], `text-variable-anchor`), "text-variable-anchor-offset": new q(N.layout_symbol[`text-variable-anchor-offset`], `text-variable-anchor-offset`), "text-anchor": new q(N.layout_symbol[`text-anchor`], `text-anchor`), "text-max-angle": new K(N.layout_symbol[`text-max-angle`], `text-max-angle`), "text-writing-mode": new K(N.layout_symbol[`text-writing-mode`], `text-writing-mode`), "text-rotate": new q(N.layout_symbol[`text-rotate`], `text-rotate`), "text-padding": new K(N.layout_symbol[`text-padding`], `text-padding`), "text-keep-upright": new K(N.layout_symbol[`text-keep-upright`], `text-keep-upright`), "text-transform": new q(N.layout_symbol[`text-transform`], `text-transform`), "text-offset": new q(N.layout_symbol[`text-offset`], `text-offset`), "text-allow-overlap": new K(N.layout_symbol[`text-allow-overlap`], `text-allow-overlap`), "text-overlap": new K(N.layout_symbol[`text-overlap`], `text-overlap`), "text-ignore-placement": new K(N.layout_symbol[`text-ignore-placement`], `text-ignore-placement`), "text-optional": new K(N.layout_symbol[`text-optional`], `text-optional`), "symbol-height-offset": new q(N.layout_symbol[`symbol-height-offset`], `symbol-height-offset`), "symbol-height-anchor": new K(N.layout_symbol[`symbol-height-anchor`], `symbol-height-anchor`) }));
  let su;
  const cu = () => su || (su = new go({ "icon-opacity": new q(N.paint_symbol[`icon-opacity`], `icon-opacity`), "icon-color": new q(N.paint_symbol[`icon-color`], `icon-color`), "icon-halo-color": new q(N.paint_symbol[`icon-halo-color`], `icon-halo-color`), "icon-halo-width": new q(N.paint_symbol[`icon-halo-width`], `icon-halo-width`), "icon-halo-blur": new q(N.paint_symbol[`icon-halo-blur`], `icon-halo-blur`), "icon-translate": new K(N.paint_symbol[`icon-translate`], `icon-translate`), "icon-translate-anchor": new K(N.paint_symbol[`icon-translate-anchor`], `icon-translate-anchor`), "text-opacity": new q(N.paint_symbol[`text-opacity`], `text-opacity`), "text-color": new q(N.paint_symbol[`text-color`], `text-color`, { runtimeType: ke, getOverride: (e3) => e3.textColor, hasOverride: (e3) => !!e3.textColor }), "text-halo-color": new q(N.paint_symbol[`text-halo-color`], `text-halo-color`), "text-halo-width": new q(N.paint_symbol[`text-halo-width`], `text-halo-width`), "text-halo-blur": new q(N.paint_symbol[`text-halo-blur`], `text-halo-blur`), "text-translate": new K(N.paint_symbol[`text-translate`], `text-translate`), "text-translate-anchor": new K(N.paint_symbol[`text-translate-anchor`], `text-translate-anchor`) }));
  var lu = { get paint() {
    return cu();
  }, get layout() {
    return ou();
  } }, uu = class {
    constructor(e3) {
      if (e3.property.overrides === void 0) throw Error(`overrides must be provided to instantiate FormatSectionOverride class`);
      this.type = e3.property.overrides ? e3.property.overrides.runtimeType : Oe, this.defaultValue = e3;
    }
    evaluate(e3) {
      if (e3.formattedSection) {
        let t3 = this.defaultValue.property.overrides;
        if (t3 == null ? void 0 : t3.hasOverride(e3.formattedSection)) return t3.getOverride(e3.formattedSection);
      }
      return e3.feature && e3.featureState ? this.defaultValue.evaluate(e3.feature, e3.featureState) : this.defaultValue.property.specification.default;
    }
    eachChild(e3) {
      this.defaultValue.isConstant() || e3(this.defaultValue.value._styleExpression.expression);
    }
    outputDefined() {
      return false;
    }
    serialize() {
      return null;
    }
  };
  W(`FormatSectionOverride`, uu, { omit: [`defaultValue`] });
  var du = class e3 extends yo {
    constructor(e5, t3) {
      super(e5, lu, t3);
    }
    recalculate(e5, t3) {
      super.recalculate(e5, t3);
      let n3 = this.layout.get(`icon-rotation-alignment`);
      if ((n3.value.kind !== `constant` || n3.value.value === `auto`) && (this.layout._values[`icon-rotation-alignment`] = new co(n3.property, { kind: `constant`, value: this.layout.get(`symbol-placement`) === `point` ? `viewport` : `map` }, n3.parameters)), this.layout.get(`text-rotation-alignment`) === `auto` && (this.layout.get(`symbol-placement`) === `point` ? this.layout._values[`text-rotation-alignment`] = `viewport` : this.layout._values[`text-rotation-alignment`] = `map`), this.layout.get(`text-pitch-alignment`) === `auto` && (this.layout._values[`text-pitch-alignment`] = this.layout.get(`text-rotation-alignment`) === `map` ? `map` : `viewport`), this.layout.get(`icon-pitch-alignment`) === `auto` && (this.layout._values[`icon-pitch-alignment`] = this.layout.get(`icon-rotation-alignment`).constantOr(`viewport`)), this.layout.get(`symbol-placement`) === `point`) {
        let e6 = this.layout.get(`text-writing-mode`);
        if (e6) {
          let t5 = [];
          for (let n4 of e6) t5.includes(n4) || t5.push(n4);
          this.layout._values[`text-writing-mode`] = t5;
        } else this.layout._values[`text-writing-mode`] = [`horizontal`];
      }
      this._setPaintOverrides();
    }
    getValueAndResolveTokens(e5, t3, n3, r3) {
      let i3 = this.layout.get(e5).evaluate(t3, {}, n3, r3), a3 = this._unevaluatedLayout._values[e5];
      return !a3.isDataDriven() && !qi(a3.value) && i3 ? iu(t3.properties, i3) : i3;
    }
    queryRadius() {
      return 0;
    }
    queryIntersectsFeature() {
      throw Error(`Should take a different path in FeatureIndex`);
    }
    _setPaintOverrides() {
      for (let t3 of lu.paint.overridableProperties) {
        if (!e3.hasPaintOverride(this.layout, t3)) continue;
        let n3 = this.paint.get(t3), r3 = new Wi(new uu(n3), `layers[${this.id}].paint.${n3.property.name}`, n3.property.specification), i3 = null;
        i3 = n3.value.kind === `constant` || n3.value.kind === `source` ? new Yi(`source`, r3) : new Xi(`composite`, r3, n3.value.zoomStops), this.paint._values[t3] = new co(n3.property, i3, n3.parameters);
      }
    }
    _paintPropertyRequiresRelayout(t3, n3, r3) {
      return !this.layout || n3.isDataDriven() || r3.isDataDriven() ? false : e3.hasPaintOverride(this.layout, t3);
    }
    static hasPaintOverride(e5, t3) {
      let n3 = e5.get(`text-field`), r3 = lu.paint.properties[t3], i3 = false, a3 = (e6) => {
        var _a3;
        for (let t5 of e6) if ((_a3 = r3.overrides) == null ? void 0 : _a3.hasOverride(t5)) {
          i3 = true;
          return;
        }
      };
      if (n3.value.kind === `constant` && n3.value.value instanceof Gt) a3(n3.value.value.sections);
      else if (n3.value.kind === `source` || n3.value.kind === `composite`) {
        let e6 = (t6) => {
          if (!i3) {
            if (t6 instanceof nn && U(t6.value) === Pe) {
              let e7 = t6.value;
              a3(e7.sections);
            } else t6 instanceof Zn ? a3(t6.sections) : t6.eachChild(e6);
          }
        }, t5 = n3.value;
        t5._styleExpression && e6(t5._styleExpression.expression);
      }
      return i3;
    }
  };
  function fu(e3, t3, n3, r3 = 1) {
    var _a3;
    let i3 = (_a3 = e3.get(`icon-padding`).evaluate(t3, {}, n3)) == null ? void 0 : _a3.values;
    return [i3[0] * r3, i3[1] * r3, i3[2] * r3, i3[3] * r3];
  }
  function pu(e3, t3) {
    switch (e3.type) {
      case `circle`:
        return new Is(e3, t3);
      case `fill`:
        return new Hs(e3, t3);
      case `fill-extrusion`:
        return new Al(e3, t3);
      case `heatmap`:
        return new Jl(e3, t3);
      case `line`:
        return new nu(e3, t3);
      case `symbol`:
        return new du(e3, t3);
      default:
        return null;
    }
  }
  const mu = 4294967296, hu = 1 / mu, gu = new TextDecoder();
  var _u = class {
    constructor(e3) {
      this.buf = ArrayBuffer.isView(e3) ? e3 : new Uint8Array(e3), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.type = 0, this._valueStart = -1, this.length = this.buf.length;
    }
    readFields(e3, t3, n3 = this.length) {
      let r3;
      for (; r3 = this.nextField(n3); ) e3(r3, t3, this);
      return t3;
    }
    readMessage(e3, t3) {
      return this.readFields(e3, t3, this.readVarint() + this.pos);
    }
    readFixed32() {
      let e3 = this.dataView.getUint32(this.pos, true);
      return this.pos += 4, e3;
    }
    readSFixed32() {
      let e3 = this.dataView.getInt32(this.pos, true);
      return this.pos += 4, e3;
    }
    readFixed64() {
      let e3 = this.dataView.getUint32(this.pos, true) + this.dataView.getUint32(this.pos + 4, true) * mu;
      return this.pos += 8, e3;
    }
    readSFixed64() {
      let e3 = this.dataView.getUint32(this.pos, true) + this.dataView.getInt32(this.pos + 4, true) * mu;
      return this.pos += 8, e3;
    }
    readFloat() {
      let e3 = this.dataView.getFloat32(this.pos, true);
      return this.pos += 4, e3;
    }
    readDouble() {
      let e3 = this.dataView.getFloat64(this.pos, true);
      return this.pos += 8, e3;
    }
    readVarint(e3) {
      let t3 = this.buf, n3 = t3[this.pos++];
      if (n3 < 128) return n3;
      let r3 = n3 & 127, i3;
      return i3 = t3[this.pos++], r3 |= (i3 & 127) << 7, i3 < 128 || (i3 = t3[this.pos++], r3 |= (i3 & 127) << 14, i3 < 128) || (i3 = t3[this.pos++], r3 |= (i3 & 127) << 21, i3 < 128) ? r3 : (i3 = t3[this.pos], r3 |= (i3 & 15) << 28, yu(r3, e3, this));
    }
    readSVarint() {
      let e3 = this.readVarint();
      return e3 < 4294967296 ? e3 >>> 1 ^ -(e3 & 1) : e3 % 2 == 1 ? (e3 + 1) / -2 : e3 / 2;
    }
    readBoolean() {
      return !!this.readVarint();
    }
    readString() {
      let e3 = this.readVarint() + this.pos, t3 = this.pos;
      return this.pos = e3, e3 - t3 >= (this.buf[t3] < 128 ? 12 : 32) ? gu.decode(this.buf.subarray(t3, e3)) : Pu(this.buf, t3, e3);
    }
    readBytes() {
      let e3 = this.readVarint() + this.pos, t3 = this.buf.subarray(this.pos, e3);
      return this.pos = e3, t3;
    }
    readPackedVarint(e3 = [], t3) {
      let n3 = this.readPackedEnd(), r3 = this.buf, i3 = this.pos;
      for (; i3 < n3; ) {
        let n4 = r3[i3];
        if (n4 < 128) {
          e3.push(n4), i3++;
          continue;
        }
        let a3 = r3[i3 + 1];
        a3 < 128 ? (e3.push(n4 & 127 | a3 << 7), i3 += 2) : (this.pos = i3, e3.push(this.readVarint(t3)), i3 = this.pos);
      }
      return this.pos = i3, e3;
    }
    readPackedSVarint(e3 = []) {
      let t3 = this.readPackedEnd();
      for (; this.pos < t3; ) e3.push(this.readSVarint());
      return e3;
    }
    readPackedBoolean(e3 = []) {
      let t3 = this.readPackedEnd();
      for (; this.pos < t3; ) e3.push(this.readBoolean());
      return e3;
    }
    readPackedFloat(e3 = []) {
      let t3 = this.readPackedEnd();
      for (; this.pos < t3; ) e3.push(this.readFloat());
      return e3;
    }
    readPackedDouble(e3 = []) {
      let t3 = this.readPackedEnd();
      for (; this.pos < t3; ) e3.push(this.readDouble());
      return e3;
    }
    readPackedFixed32(e3 = []) {
      let t3 = this.readPackedEnd();
      for (; this.pos < t3; ) e3.push(this.readFixed32());
      return e3;
    }
    readPackedSFixed32(e3 = []) {
      let t3 = this.readPackedEnd();
      for (; this.pos < t3; ) e3.push(this.readSFixed32());
      return e3;
    }
    readPackedFixed64(e3 = []) {
      let t3 = this.readPackedEnd();
      for (; this.pos < t3; ) e3.push(this.readFixed64());
      return e3;
    }
    readPackedSFixed64(e3 = []) {
      let t3 = this.readPackedEnd();
      for (; this.pos < t3; ) e3.push(this.readSFixed64());
      return e3;
    }
    readPackedEnd() {
      return this.type === 2 ? this.readVarint() + this.pos : this.pos + 1;
    }
    nextField(e3 = this.length) {
      if (this.pos === this._valueStart && this.skip(this.type), this.pos >= e3) return 0;
      let t3 = this.readVarint();
      return this.type = t3 & 7, this._valueStart = this.pos, t3 >>> 3;
    }
    skip(e3) {
      let t3 = e3 & 7;
      if (t3 === 0) for (; this.buf[this.pos++] > 127; ) ;
      else if (t3 === 2) this.pos = this.readVarint() + this.pos;
      else if (t3 === 5) this.pos += 4;
      else if (t3 === 1) this.pos += 8;
      else throw Error(`Unimplemented type: ${t3}`);
    }
  }, vu = class {
    constructor(e3 = /* @__PURE__ */ new Uint8Array(16)) {
      this.buf = ArrayBuffer.isView(e3) ? e3 : new Uint8Array(e3), this.dataView = new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.pos = 0, this.length = this.buf.length;
    }
    writeTag(e3, t3) {
      this.writeVarint(e3 << 3 | t3);
    }
    realloc(e3) {
      let t3 = this.length || 16;
      for (; t3 < this.pos + e3; ) t3 *= 2;
      if (t3 !== this.length) {
        let e5 = new Uint8Array(t3);
        e5.set(this.buf), this.buf = e5, this.dataView = new DataView(e5.buffer), this.length = t3;
      }
    }
    finish() {
      return this.length = this.pos, this.pos = 0, this.buf.subarray(0, this.length);
    }
    writeFixed32(e3) {
      this.realloc(4), this.dataView.setInt32(this.pos, e3, true), this.pos += 4;
    }
    writeSFixed32(e3) {
      this.realloc(4), this.dataView.setInt32(this.pos, e3, true), this.pos += 4;
    }
    writeFixed64(e3) {
      this.realloc(8), this.dataView.setInt32(this.pos, e3 & -1, true), this.dataView.setInt32(this.pos + 4, Math.floor(e3 * hu), true), this.pos += 8;
    }
    writeSFixed64(e3) {
      this.realloc(8), this.dataView.setInt32(this.pos, e3 & -1, true), this.dataView.setInt32(this.pos + 4, Math.floor(e3 * hu), true), this.pos += 8;
    }
    writeVarint(e3) {
      if (e3 = +e3 || 0, e3 >= 0 && e3 < 128) this.pos >= this.length && this.realloc(1), this.buf[this.pos++] = e3;
      else if (e3 > 268435455 || e3 < 0) xu(e3, this);
      else {
        for (this.realloc(4); e3 > 127; ) this.buf[this.pos++] = e3 & 127 | 128, e3 >>>= 7;
        this.buf[this.pos++] = e3;
      }
    }
    writeSVarint(e3) {
      this.writeVarint(e3 < 0 ? -e3 * 2 - 1 : e3 * 2);
    }
    writeBoolean(e3) {
      this.writeVarint(+e3);
    }
    writeString(e3) {
      e3 = String(e3), this.realloc(e3.length * 4), this.pos++;
      let t3 = this.pos;
      this.pos = Fu(this.buf, e3, this.pos);
      let n3 = this.pos - t3;
      n3 >= 128 && wu(t3, n3, this), this.pos = t3 - 1, this.writeVarint(n3), this.pos += n3;
    }
    writeFloat(e3) {
      this.realloc(4), this.dataView.setFloat32(this.pos, e3, true), this.pos += 4;
    }
    writeDouble(e3) {
      this.realloc(8), this.dataView.setFloat64(this.pos, e3, true), this.pos += 8;
    }
    writeBytes(e3) {
      let t3 = e3.length;
      this.writeVarint(t3), this.realloc(t3), this.buf.set(e3, this.pos), this.pos += t3;
    }
    writeRawMessage(e3, t3) {
      this.pos++;
      let n3 = this.pos;
      e3(t3, this);
      let r3 = this.pos - n3;
      r3 >= 128 && wu(n3, r3, this), this.pos = n3 - 1, this.writeVarint(r3), this.pos += r3;
    }
    writeMessage(e3, t3, n3) {
      this.writeTag(e3, 2), this.writeRawMessage(t3, n3);
    }
    writePackedVarint(e3, t3) {
      t3.length && this.writeMessage(e3, Tu, t3);
    }
    writePackedSVarint(e3, t3) {
      t3.length && this.writeMessage(e3, Eu, t3);
    }
    writePackedBoolean(e3, t3) {
      t3.length && this.writeMessage(e3, ku, t3);
    }
    writePackedFloat(e3, t3) {
      t3.length && this.writeMessage(e3, Du, t3);
    }
    writePackedDouble(e3, t3) {
      t3.length && this.writeMessage(e3, Ou, t3);
    }
    writePackedFixed32(e3, t3) {
      t3.length && this.writeMessage(e3, Au, t3);
    }
    writePackedSFixed32(e3, t3) {
      t3.length && this.writeMessage(e3, ju, t3);
    }
    writePackedFixed64(e3, t3) {
      t3.length && this.writeMessage(e3, Mu, t3);
    }
    writePackedSFixed64(e3, t3) {
      t3.length && this.writeMessage(e3, Nu, t3);
    }
    writeBytesField(e3, t3) {
      this.writeTag(e3, 2), this.writeBytes(t3);
    }
    writeFixed32Field(e3, t3) {
      this.writeTag(e3, 5), this.writeFixed32(t3);
    }
    writeSFixed32Field(e3, t3) {
      this.writeTag(e3, 5), this.writeSFixed32(t3);
    }
    writeFixed64Field(e3, t3) {
      this.writeTag(e3, 1), this.writeFixed64(t3);
    }
    writeSFixed64Field(e3, t3) {
      this.writeTag(e3, 1), this.writeSFixed64(t3);
    }
    writeVarintField(e3, t3) {
      this.writeTag(e3, 0), this.writeVarint(t3);
    }
    writeSVarintField(e3, t3) {
      this.writeTag(e3, 0), this.writeSVarint(t3);
    }
    writeStringField(e3, t3) {
      this.writeTag(e3, 2), this.writeString(t3);
    }
    writeFloatField(e3, t3) {
      this.writeTag(e3, 5), this.writeFloat(t3);
    }
    writeDoubleField(e3, t3) {
      this.writeTag(e3, 1), this.writeDouble(t3);
    }
    writeBooleanField(e3, t3) {
      this.writeVarintField(e3, +t3);
    }
  };
  function yu(e3, t3, n3) {
    let r3 = n3.buf, i3, a3;
    if (a3 = r3[n3.pos++], i3 = (a3 & 112) >> 4, a3 < 128 || (a3 = r3[n3.pos++], i3 |= (a3 & 127) << 3, a3 < 128) || (a3 = r3[n3.pos++], i3 |= (a3 & 127) << 10, a3 < 128) || (a3 = r3[n3.pos++], i3 |= (a3 & 127) << 17, a3 < 128) || (a3 = r3[n3.pos++], i3 |= (a3 & 127) << 24, a3 < 128) || (a3 = r3[n3.pos++], i3 |= (a3 & 1) << 31, a3 < 128)) return bu(e3, i3, t3);
    throw Error(`Expected varint not more than 10 bytes`);
  }
  function bu(e3, t3, n3) {
    return n3 ? t3 * 4294967296 + (e3 >>> 0) : (t3 >>> 0) * 4294967296 + (e3 >>> 0);
  }
  function xu(e3, t3) {
    let n3, r3;
    if (e3 >= 0 ? (n3 = e3 % 4294967296 | 0, r3 = e3 / 4294967296 | 0) : (n3 = ~(-e3 % 4294967296), r3 = ~(-e3 / 4294967296), n3 ^ 4294967295 ? n3 = n3 + 1 | 0 : (n3 = 0, r3 = r3 + 1 | 0)), e3 >= 18446744073709552e3 || e3 < -18446744073709552e3) throw Error(`Given varint doesn't fit into 10 bytes`);
    t3.realloc(10), Su(n3, r3, t3), Cu(r3, t3);
  }
  function Su(e3, t3, n3) {
    n3.buf[n3.pos++] = e3 & 127 | 128, e3 >>>= 7, n3.buf[n3.pos++] = e3 & 127 | 128, e3 >>>= 7, n3.buf[n3.pos++] = e3 & 127 | 128, e3 >>>= 7, n3.buf[n3.pos++] = e3 & 127 | 128, e3 >>>= 7, n3.buf[n3.pos] = e3 & 127;
  }
  function Cu(e3, t3) {
    let n3 = (e3 & 7) << 4;
    t3.buf[t3.pos++] |= n3 | ((e3 >>>= 3) ? 128 : 0), e3 && (t3.buf[t3.pos++] = e3 & 127 | ((e3 >>>= 7) ? 128 : 0), e3 && (t3.buf[t3.pos++] = e3 & 127 | ((e3 >>>= 7) ? 128 : 0), e3 && (t3.buf[t3.pos++] = e3 & 127 | ((e3 >>>= 7) ? 128 : 0), e3 && (t3.buf[t3.pos++] = e3 & 127 | ((e3 >>>= 7) ? 128 : 0), e3 && (t3.buf[t3.pos++] = e3 & 127)))));
  }
  function wu(e3, t3, n3) {
    let r3 = t3 <= 16383 ? 1 : t3 <= 2097151 ? 2 : t3 <= 268435455 ? 3 : 4;
    n3.realloc(r3), n3.buf.copyWithin(e3 + r3, e3, n3.pos);
  }
  function Tu(e3, t3) {
    let n3 = e3.length, r3 = t3.buf, i3 = t3.pos, a3 = t3.length;
    for (let o3 = 0; o3 < n3; o3++) {
      let n4 = e3[o3];
      if (n4 < 0 || i3 + 10 > a3) t3.pos = i3, t3.writeVarint(n4), r3 = t3.buf, i3 = t3.pos, a3 = t3.length;
      else {
        for (; n4 > 127; ) r3[i3++] = n4 % 128 | 128, n4 = Math.floor(n4 / 128);
        r3[i3++] = n4;
      }
    }
    t3.pos = i3;
  }
  function Eu(e3, t3) {
    for (let n3 = 0; n3 < e3.length; n3++) t3.writeSVarint(e3[n3]);
  }
  function Du(e3, t3) {
    for (let n3 = 0; n3 < e3.length; n3++) t3.writeFloat(e3[n3]);
  }
  function Ou(e3, t3) {
    for (let n3 = 0; n3 < e3.length; n3++) t3.writeDouble(e3[n3]);
  }
  function ku(e3, t3) {
    for (let n3 = 0; n3 < e3.length; n3++) t3.writeBoolean(e3[n3]);
  }
  function Au(e3, t3) {
    for (let n3 = 0; n3 < e3.length; n3++) t3.writeFixed32(e3[n3]);
  }
  function ju(e3, t3) {
    for (let n3 = 0; n3 < e3.length; n3++) t3.writeSFixed32(e3[n3]);
  }
  function Mu(e3, t3) {
    for (let n3 = 0; n3 < e3.length; n3++) t3.writeFixed64(e3[n3]);
  }
  function Nu(e3, t3) {
    for (let n3 = 0; n3 < e3.length; n3++) t3.writeSFixed64(e3[n3]);
  }
  function Pu(e3, t3, n3) {
    let r3 = ``;
    for (let i3 = t3; i3 < n3; i3++) {
      let a3 = e3[i3];
      if (a3 > 127) {
        let r4 = e3[i3 + 1] ^ 128, o3 = e3[i3 + 2] ^ 128;
        if (a3 >= 194 && a3 < 224 && r4 < 64 && i3 + 1 < n3) a3 = (a3 & 31) << 6 | r4, i3++;
        else if ((a3 & 240) == 224 && r4 < 64 && o3 < 64 && i3 + 2 < n3 && (a3 = (a3 & 15) << 12 | r4 << 6 | o3) >= 2048 && (a3 < 55296 || a3 > 57343)) i3 += 2;
        else return gu.decode(e3.subarray(t3, n3));
      }
      r3 += String.fromCharCode(a3);
    }
    return r3;
  }
  function Fu(e3, t3, n3) {
    for (let r3 = 0; r3 < t3.length; r3++) {
      let i3 = t3.charCodeAt(r3);
      if (i3 >= 128) return Iu(e3, t3, n3, r3);
      e3[n3++] = i3;
    }
    return n3;
  }
  function Iu(e3, t3, n3, r3) {
    let i3;
    for (let a3; r3 < t3.length; r3++) {
      if (a3 = t3.charCodeAt(r3), a3 > 55295 && a3 < 57344) {
        if (i3) {
          if (a3 < 56320) {
            e3[n3++] = 239, e3[n3++] = 191, e3[n3++] = 189, i3 = a3;
            continue;
          }
          a3 = (i3 - 55296 << 10 | a3 - 56320) + 65536, i3 = null;
        } else {
          a3 > 56319 ? (e3[n3++] = 239, e3[n3++] = 191, e3[n3++] = 189) : i3 = a3;
          continue;
        }
      } else i3 && (i3 = (e3[n3++] = 239, e3[n3++] = 191, e3[n3++] = 189, null));
      a3 < 128 ? e3[n3++] = a3 : (a3 < 2048 ? e3[n3++] = a3 >> 6 | 192 : (a3 < 65536 ? e3[n3++] = a3 >> 12 | 224 : (e3[n3++] = a3 >> 18 | 240, e3[n3++] = a3 >> 12 & 63 | 128), e3[n3++] = a3 >> 6 & 63 | 128), e3[n3++] = a3 & 63 | 128);
    }
    return i3 && (e3[n3++] = 239, e3[n3++] = 191, e3[n3++] = 189), n3;
  }
  var Lu = class {
    constructor(e3, t3) {
      this.feature = e3, this.type = e3.type, this.properties = e3.tags ? e3.tags : {}, this.extent = t3, `id` in e3 && (typeof e3.id == `string` ? this.id = parseInt(e3.id, 10) : typeof e3.id == `number` && !isNaN(e3.id) && (this.id = e3.id));
    }
    loadGeometry() {
      let e3 = [], t3 = this.feature.type === 1 ? [this.feature.geometry] : this.feature.geometry;
      for (let n3 of t3) {
        let t5 = [];
        for (let e5 of n3) t5.push(new l(e5[0], e5[1]));
        e3.push(t5);
      }
      return e3;
    }
  };
  const Ru = `_geojsonTileLayer`;
  var zu = class {
    constructor(e3, t3) {
      this.layers = { [Ru]: this }, this.name = Ru, this.version = t3 ? t3.version : 1, this.extent = t3 ? t3.extent : 4096, this.length = e3.length, this.features = e3;
    }
    feature(e3) {
      return new Lu(this.features[e3], this.extent);
    }
  };
  function Bu(e3, t3 = ``) {
    let n3 = new vu();
    return Vu(e3, n3, t3), n3.finish();
  }
  function Vu(e3, t3, n3 = ``) {
    for (let r3 in e3.layers) t3.writeMessage(3, (e5, t5) => Hu(e5, t5, n3), e3.layers[r3]);
  }
  function Hu(e3, t3, n3 = ``) {
    t3.writeVarintField(15, e3.version || 1), t3.writeStringField(1, e3.name || ``), t3.writeVarintField(5, e3.extent || 4096);
    let r3 = { jsonPrefix: n3, keys: [], values: [], keycache: {}, valuecache: {} };
    for (let n4 = 0; n4 < e3.length; n4++) r3.feature = e3.feature(n4), t3.writeMessage(2, Uu, r3);
    let i3 = r3.keys;
    for (let e5 of i3) t3.writeStringField(3, e5);
    let a3 = r3.values;
    for (let e5 of a3) t3.writeMessage(4, Ju, e5);
  }
  function Uu(e3, t3) {
    if (!e3.feature) return;
    let n3 = e3.feature;
    n3.id !== void 0 && t3.writeVarintField(1, n3.id), t3.writeMessage(2, Wu, e3), t3.writeVarintField(3, n3.type), t3.writeMessage(4, qu, n3);
  }
  function Wu(e3, t3) {
    var _a3;
    for (let n3 in (_a3 = e3.feature) == null ? void 0 : _a3.properties) {
      let r3 = e3.feature.properties[n3], i3 = r3 instanceof Date ? r3.toJSON() : r3, a3 = e3.keycache[n3];
      if (i3 == null) continue;
      a3 === void 0 && (e3.keys.push(n3), a3 = e3.keys.length - 1, e3.keycache[n3] = a3), t3.writeVarint(a3), typeof i3 != `string` && typeof i3 != `boolean` && typeof i3 != `number` && (i3 = e3.jsonPrefix + JSON.stringify(i3));
      let o3 = typeof i3 + `:` + i3, s3 = e3.valuecache[o3];
      s3 === void 0 && (e3.values.push(i3), s3 = e3.values.length - 1, e3.valuecache[o3] = s3), t3.writeVarint(s3);
    }
  }
  function Gu(e3, t3) {
    return (t3 << 3) + (e3 & 7);
  }
  function Ku(e3) {
    return e3 << 1 ^ e3 >> 31;
  }
  function qu(e3, t3) {
    let n3 = e3.loadGeometry(), r3 = e3.type, i3 = 0, a3 = 0;
    for (let o3 of n3) {
      let n4 = 1;
      r3 === 1 && (n4 = o3.length), t3.writeVarint(Gu(1, n4));
      let s3 = o3[o3.length - 1], c3 = r3 === 3 && o3.length > 1 && s3.x === o3[0].x && s3.y === o3[0].y ? o3.length - 1 : o3.length;
      for (let e5 = 0; e5 < c3; e5++) {
        e5 === 1 && r3 !== 1 && t3.writeVarint(Gu(2, c3 - 1));
        let n5 = o3[e5].x - i3, s4 = o3[e5].y - a3;
        t3.writeVarint(Ku(n5)), t3.writeVarint(Ku(s4)), i3 += n5, a3 += s4;
      }
      e3.type === 3 && t3.writeVarint(Gu(7, 1));
    }
  }
  function Ju(e3, t3) {
    let n3 = typeof e3;
    n3 === `string` ? t3.writeStringField(1, e3) : n3 === `boolean` ? t3.writeBooleanField(7, e3) : n3 === `number` && (e3 % 1 == 0 ? e3 < 0 ? t3.writeSVarintField(6, e3) : t3.writeVarintField(5, e3) : t3.writeDoubleField(3, e3));
  }
  const Yu = 2 ** 14 - 1, Xu = -Yu - 1;
  function Zu(e3) {
    let t3 = S / e3.extent, n3 = e3.loadGeometry();
    for (let e5 of n3) for (let n4 of e5) {
      let e6 = Math.round(n4.x * t3), r3 = Math.round(n4.y * t3);
      n4.x = D(e6, Xu, Yu), n4.y = D(r3, Xu, Yu), (e6 < n4.x || e6 > n4.x + 1 || r3 < n4.y || r3 > n4.y + 1) && k(`Geometry exceeds allowed extent, reduce your vector tile buffer size`);
    }
    return n3;
  }
  function Qu(e3, t3) {
    return { type: e3.type, id: e3.id, properties: e3.properties, geometry: t3 ? Zu(e3) : [] };
  }
  var $u = class {
    constructor(e3) {
      this._stringToNumber = {}, this._numberToString = [];
      for (let t3 = 0; t3 < e3.length; t3++) {
        let n3 = e3[t3];
        this._stringToNumber[n3] = t3, this._numberToString[t3] = n3;
      }
    }
    encode(e3) {
      return this._stringToNumber[e3];
    }
    decode(e3) {
      if (e3 >= this._numberToString.length) throw Error(`Out of bounds. Index requested n=${e3} can't be >= this._numberToString.length ${this._numberToString.length}`);
      return this._numberToString[e3];
    }
  }, ed = class {
    constructor(e3, t3, n3, r3, i3) {
      for (this.properties = /* @__PURE__ */ Object.create(null), this.extent = n3, this.type = 0, this.id = void 0, this._pbf = e3, this._geometry = -1, this._keys = r3, this._values = i3; e3.pos < t3; ) {
        let t5 = e3.readVarint();
        if (t5 === 8) this.id = e3.readVarint();
        else if (t5 === 18) {
          let t6 = e3.readVarint() + e3.pos;
          for (; e3.pos < t6; ) {
            let t7 = r3[e3.readVarint()], n4 = i3[e3.readVarint()];
            this.properties[t7] = n4;
          }
        } else t5 === 24 ? this.type = e3.readVarint() : (t5 === 34 && (this._geometry = e3.pos), e3.skip(t5));
      }
    }
    loadGeometry() {
      if (this._geometry < 0) throw Error(`feature has no geometry`);
      let e3 = this._pbf;
      e3.pos = this._geometry;
      let t3 = e3.readVarint() + e3.pos, n3 = [], r3, i3 = 1, a3 = 0, o3 = 0, s3 = 0;
      for (; e3.pos < t3; ) {
        if (a3 <= 0) {
          let t5 = e3.readVarint();
          if (i3 = t5 & 7, a3 = t5 >> 3, a3 === 0) continue;
        }
        if (a3--, i3 === 1) o3 += e3.readSVarint(), s3 += e3.readSVarint(), r3 && n3.push(r3), r3 = [new l(o3, s3)];
        else if (i3 === 2) o3 += e3.readSVarint(), s3 += e3.readSVarint(), r3 && r3.push(new l(o3, s3));
        else if (i3 === 7) r3 && r3.push(r3[0].clone());
        else throw Error(`unknown command ${i3}`);
      }
      return r3 && n3.push(r3), n3;
    }
    bbox() {
      if (this._geometry < 0) throw Error(`feature has no geometry`);
      let e3 = this._pbf;
      e3.pos = this._geometry;
      let t3 = e3.readVarint() + e3.pos, n3 = 1, r3 = 0, i3 = 0, a3 = 0, o3 = 1 / 0, s3 = -1 / 0, c3 = 1 / 0, l3 = -1 / 0;
      for (; e3.pos < t3; ) {
        if (r3 <= 0) {
          let t5 = e3.readVarint();
          if (n3 = t5 & 7, r3 = t5 >> 3, r3 === 0) continue;
        }
        if (r3--, n3 === 1 || n3 === 2) i3 += e3.readSVarint(), a3 += e3.readSVarint(), i3 < o3 && (o3 = i3), i3 > s3 && (s3 = i3), a3 < c3 && (c3 = a3), a3 > l3 && (l3 = a3);
        else if (n3 !== 7) throw Error(`unknown command ${n3}`);
      }
      return [o3, c3, s3, l3];
    }
    toGeoJSON(e3, t3, n3) {
      let r3 = this.extent * 2 ** n3, i3 = this.extent * e3, a3 = this.extent * t3, o3 = this.loadGeometry();
      function s3(e5) {
        return [(e5.x + i3) * 360 / r3 - 180, 360 / Math.PI * Math.atan(Math.exp((1 - (e5.y + a3) * 2 / r3) * Math.PI)) - 90];
      }
      function c3(e5) {
        return e5.map(s3);
      }
      let l3;
      if (this.type === 1) {
        let e5 = [];
        for (let t6 of o3) e5.push(t6[0]);
        let t5 = c3(e5);
        l3 = e5.length === 1 ? { type: `Point`, coordinates: t5[0] } : { type: `MultiPoint`, coordinates: t5 };
      } else if (this.type === 2) {
        let e5 = o3.map(c3);
        l3 = e5.length === 1 ? { type: `LineString`, coordinates: e5[0] } : { type: `MultiLineString`, coordinates: e5 };
      } else if (this.type === 3) {
        let e5 = td(o3), t5 = [];
        for (let n4 of e5) t5.push(n4.map(c3));
        l3 = t5.length === 1 ? { type: `Polygon`, coordinates: t5[0] } : { type: `MultiPolygon`, coordinates: t5 };
      } else throw Error(`unknown feature type`);
      let u = { type: `Feature`, geometry: l3, properties: this.properties };
      return this.id != null && (u.id = this.id), u;
    }
  };
  ed.types = [`Unknown`, `Point`, `LineString`, `Polygon`];
  function td(e3) {
    let t3 = e3.length;
    if (t3 <= 1) return [e3];
    let n3 = [], r3, i3;
    for (let a3 = 0; a3 < t3; a3++) {
      let t5 = nd(e3[a3]);
      t5 !== 0 && (i3 === void 0 && (i3 = t5 < 0), i3 === t5 < 0 ? (r3 && n3.push(r3), r3 = [e3[a3]]) : r3 && r3.push(e3[a3]));
    }
    return r3 && n3.push(r3), n3;
  }
  function nd(e3) {
    let t3 = 0;
    for (let n3 = 0, r3 = e3.length, i3 = r3 - 1, a3, o3; n3 < r3; i3 = n3++) a3 = e3[n3], o3 = e3[i3], t3 += (o3.x - a3.x) * (a3.y + o3.y);
    return t3;
  }
  var rd = class {
    constructor(e3, t3) {
      for (this.version = 1, this.name = ``, this.extent = 4096, this.length = 0, this._pbf = e3, this._keys = [], this._values = [], this._features = [], t3 === void 0 && (t3 = e3.length); e3.pos < t3; ) {
        let t5 = e3.readVarint();
        t5 === 10 ? this.name = e3.readString() : t5 === 18 ? (this._features.push(e3.pos), e3.skip(t5)) : t5 === 26 ? this._keys.push(e3.readString()) : t5 === 34 ? this._values.push(id(e3)) : t5 === 40 ? this.extent = e3.readVarint() : t5 === 120 ? this.version = e3.readVarint() : e3.skip(t5);
      }
      this.length = this._features.length;
    }
    feature(e3) {
      if (e3 < 0 || e3 >= this._features.length) throw Error(`feature index out of bounds`);
      this._pbf.pos = this._features[e3];
      let t3 = this._pbf.readVarint() + this._pbf.pos;
      return new ed(this._pbf, t3, this.extent, this._keys, this._values);
    }
  };
  function id(e3) {
    let t3 = null, n3 = e3.readVarint() + e3.pos;
    for (; e3.pos < n3; ) {
      let n4 = e3.readVarint();
      t3 = n4 === 10 ? e3.readString() : n4 === 21 ? e3.readFloat() : n4 === 25 ? e3.readDouble() : n4 === 32 ? e3.readVarint(true) : n4 === 40 ? e3.readVarint() : n4 === 48 ? e3.readSVarint() : n4 === 56 ? e3.readBoolean() : (e3.skip(n4), null);
    }
    if (t3 == null) throw Error(`unknown feature value`);
    return t3;
  }
  var ad = class {
    constructor(e3, t3 = e3.length) {
      let n3 = /* @__PURE__ */ Object.create(null);
      for (; e3.pos < t3; ) {
        let t5 = e3.readVarint();
        if (t5 === 26) {
          let t6 = new rd(e3, e3.readVarint() + e3.pos);
          t6.length && (n3[t6.name] = t6);
        } else e3.skip(t5);
      }
      this.layers = n3;
    }
  }, od = (_b = class {
    constructor(t3, n3, r3, i3, a3, o3) {
      this.type = `Feature`, this._vectorTileFeature = t3, this._x = r3, this._y = i3, this._z = n3, o3 !== Yo && _b.worldCoordinateHelpers.set(this, o3);
      for (let e3 in t3.properties) typeof t3.properties[e3] == `string` && t3.properties[e3].startsWith(`__$json__:`) && (t3.properties[e3] = JSON.parse(t3.properties[e3].slice(10)));
      this.properties = t3.properties, this.id = a3;
    }
    projectPoint(e3, t3, n3, r3, i3) {
      if (i3) {
        let a3 = i3.lngLatFromWorld((e3.x + t3) / r3, (e3.y + n3) / r3);
        return [a3.lng, a3.lat];
      }
      return [(e3.x + t3) * 360 / r3 - 180, 360 / Math.PI * Math.atan(Math.exp((1 - (e3.y + n3) * 2 / r3) * Math.PI)) - 90];
    }
    projectLine(e3, t3, n3, r3, i3) {
      return e3.map((e5) => this.projectPoint(e5, t3, n3, r3, i3));
    }
    get geometry() {
      if (this._geometry) return this._geometry;
      let t3 = this._vectorTileFeature, n3 = _b.worldCoordinateHelpers.get(this), r3 = t3.extent * 2 ** this._z, i3 = t3.extent * this._x, a3 = t3.extent * this._y, o3 = t3.loadGeometry();
      switch (t3.type) {
        case 1: {
          let e3 = [];
          for (let t6 of o3) e3.push(t6[0]);
          let t5 = this.projectLine(e3, i3, a3, r3, n3);
          this._geometry = e3.length === 1 ? { type: `Point`, coordinates: t5[0] } : { type: `MultiPoint`, coordinates: t5 };
          break;
        }
        case 2: {
          let e3 = o3.map((e5) => this.projectLine(e5, i3, a3, r3, n3));
          this._geometry = e3.length === 1 ? { type: `LineString`, coordinates: e3[0] } : { type: `MultiLineString`, coordinates: e3 };
          break;
        }
        case 3: {
          let e3 = td(o3), t5 = [];
          for (let o4 of e3) t5.push(o4.map((e5) => this.projectLine(e5, i3, a3, r3, n3)));
          this._geometry = t5.length === 1 ? { type: `Polygon`, coordinates: t5[0] } : { type: `MultiPolygon`, coordinates: t5 };
          break;
        }
        default:
          throw Error(`unknown feature type: ${t3.type}`);
      }
      return this._geometry;
    }
    set geometry(e3) {
      this._geometry = e3;
    }
    toJSON() {
      let e3 = { geometry: this.geometry };
      for (let t3 in this) t3 !== `_geometry` && t3 !== `_vectorTileFeature` && t3 !== `_x` && t3 !== `_y` && t3 !== `_z` && (e3[t3] = this[t3]);
      return e3;
    }
  }, _b.worldCoordinateHelpers = /* @__PURE__ */ new WeakMap(), _b), sd = class {
    constructor(e3, t3, n3) {
      this._name = e3, this.dataBuffer = t3, typeof n3 == `number` ? this._size = n3 : (this.nullabilityBuffer = n3, this._size = n3.size());
    }
    getValue(e3) {
      return this.nullabilityBuffer && !this.nullabilityBuffer.get(e3) ? null : this.getValueFromBuffer(e3);
    }
    has(e3) {
      var _a3;
      return ((_a3 = this.nullabilityBuffer) == null ? void 0 : _a3.get(e3)) || !this.nullabilityBuffer;
    }
    get name() {
      return this._name;
    }
    get size() {
      return this._size;
    }
  }, cd = class extends sd {
  }, ld = class extends cd {
    getValueFromBuffer(e3) {
      return this.dataBuffer[e3];
    }
  }, ud = class extends cd {
    getValueFromBuffer(e3) {
      return this.dataBuffer[e3];
    }
  }, dd = class extends sd {
    constructor(e3, t3, n3, r3) {
      super(e3, t3, r3), this.delta = n3;
    }
  }, fd = class extends dd {
    constructor(e3, t3, n3, r3, i3) {
      super(e3, i3 ? Int32Array.of(t3) : Uint32Array.of(t3), n3, r3);
    }
    getValueFromBuffer(e3) {
      return this.dataBuffer[0] + e3 * this.delta;
    }
  }, pd = class extends sd {
    constructor(e3, t3, n3, r3) {
      super(e3, r3 ? Int32Array.of(t3) : Uint32Array.of(t3), n3);
    }
    getValueFromBuffer(e3) {
      return this.dataBuffer[0];
    }
  };
  function md(e3) {
    return typeof e3 == `bigint` ? Number(e3) : Array.isArray(e3) ? e3.map(md) : typeof e3 == `object` && e3 ? Object.fromEntries(Object.entries(e3).map(([e5, t3]) => [e5, md(t3)])) : e3;
  }
  var hd = class {
    constructor(e3, t3, n3, r3, i3 = 4096, a3 = false) {
      if (this._name = e3, this._geometryVector = t3, this._idVector = n3, this._propertyVectors = r3, this._extent = i3, this._integersAsNumbers = a3, e3.length === 0) throw Error(`Missing layer name`);
    }
    get name() {
      return this._name;
    }
    get idVector() {
      return this._idVector;
    }
    get geometryVector() {
      return this._geometryVector;
    }
    get propertyVectors() {
      return this._propertyVectors ?? [];
    }
    getPropertyVector(e3) {
      return this.propertyVectorsMap || (this.propertyVectorsMap = new Map(this.propertyVectors.map((e5) => [e5.name, e5]))), this.propertyVectorsMap.get(e3);
    }
    get numFeatures() {
      return this.geometryVector.numGeometries;
    }
    get extent() {
      return this._extent;
    }
    getFeatures() {
      return Array.from({ length: this.numFeatures }, (e3, t3) => this.getFeature(t3));
    }
    getFeature(e3) {
      if (!Number.isInteger(e3) || e3 < 0 || e3 >= this.numFeatures) throw RangeError(`Feature index ${e3} is out of range for ${this.numFeatures} features`);
      return this.geometries ?? (this.geometries = this.geometryVector.getGeometries()), { id: this.getId(e3), geometry: { coordinates: this.geometries[e3], type: this.geometryVector.geometryType(e3) }, properties: this.getProperties(e3) };
    }
    getId(e3) {
      var _a3;
      let t3 = (_a3 = this.idVector) == null ? void 0 : _a3.getValue(e3);
      if (t3 != null) return this.containsMaxSafeIntegerValues(this.idVector) ? Number(t3) : t3;
    }
    getProperties(e3) {
      let t3 = {};
      for (let n3 of this.propertyVectors) {
        if (!n3) continue;
        let r3 = n3.getValue(e3);
        r3 !== null && (t3[n3.name] = this._integersAsNumbers ? md(r3) : r3);
      }
      return t3;
    }
    containsMaxSafeIntegerValues(e3) {
      return e3 instanceof ld || e3 instanceof pd || e3 instanceof fd || e3 instanceof ud;
    }
  };
  const gd = { FEATURE: 0 }, X = { BOOLEAN: 0, INT_8: 1, UINT_8: 2, INT_32: 3, UINT_32: 4, INT_64: 5, UINT_64: 6, FLOAT: 7, DOUBLE: 8, STRING: 9 }, _d = { GEOMETRY: 0, STRUCT: 1, MAP: 2 }, vd = { ID: 0 };
  var yd = class {
    constructor(e3) {
      this.value = e3;
    }
    get() {
      return this.value;
    }
    set(e3) {
      this.value = e3;
    }
    increment() {
      return this.value++;
    }
    add(e3) {
      this.value += e3;
    }
  };
  function Z(e3) {
    return e3 >>> 1 ^ -(e3 & 1);
  }
  function bd(e3) {
    return e3 >> 1n ^ -(e3 & 1n);
  }
  function xd(e3) {
    return e3 % 2 == 1 ? (e3 + 1) / -2 : e3 / 2;
  }
  function Sd(e3) {
    let t3 = new Int32Array(e3.length);
    for (let n3 = 0; n3 < e3.length; n3++) t3[n3] = Z(e3[n3]);
    return t3;
  }
  function Cd(e3) {
    let t3 = new BigInt64Array(e3.length);
    for (let n3 = 0; n3 < e3.length; n3++) t3[n3] = bd(e3[n3]);
    return t3;
  }
  function Td(e3, t3, n3) {
    let r3 = new Uint32Array(n3), i3 = 0, a3 = t3.get();
    for (let t5 = 0; t5 < r3.length; t5++) {
      let t6 = e3[a3++], n4 = t6 & 127;
      t6 < 128 || (t6 = e3[a3++], n4 |= (t6 & 127) << 7, t6 < 128 || (t6 = e3[a3++], n4 |= (t6 & 127) << 14, t6 < 128 || (t6 = e3[a3++], n4 |= (t6 & 127) << 21, t6 < 128 || (t6 = e3[a3++], n4 |= (t6 & 15) << 28)))), r3[i3++] = n4;
    }
    return t3.set(a3), r3;
  }
  function Ed(e3, t3, n3) {
    let r3 = new BigUint64Array(n3);
    for (let n4 = 0; n4 < r3.length; n4++) r3[n4] = Dd(e3, t3);
    return r3;
  }
  function Dd(e3, t3) {
    let n3 = 0n, r3 = 0, i3 = t3.get();
    for (; i3 < e3.length; ) {
      let t5 = e3[i3++];
      if (n3 |= BigInt(t5 & 127) << BigInt(r3), !(t5 & 128)) break;
      if (r3 += 7, r3 >= 64) throw Error(`Varint too long`);
    }
    return t3.set(i3), n3;
  }
  function Od(e3, t3, n3) {
    let r3 = t3.get();
    if (n3 > e3.length - r3) throw kd(e3, n3);
    let i3 = new Float64Array(n3);
    for (let t5 = 0; t5 < n3; t5++) {
      let n4 = e3[r3++], a3 = n4 & 127;
      if (n4 < 128 || (n4 = e3[r3++], a3 |= (n4 & 127) << 7, n4 < 128) || (n4 = e3[r3++], a3 |= (n4 & 127) << 14, n4 < 128) || (n4 = e3[r3++], a3 |= (n4 & 127) << 21, n4 < 128)) {
        i3[t5] = a3;
        continue;
      }
      n4 = e3[r3++], a3 |= (n4 & 15) << 28;
      let o3 = (n4 & 112) >> 4;
      for (let t6 = 3; n4 >= 128; t6 += 7) {
        if (t6 > 31) throw Error(`Expected varint not more than 10 bytes`);
        n4 = e3[r3++], o3 |= (n4 & 127) << t6;
      }
      i3[t5] = (o3 >>> 0) * 4294967296 + (a3 >>> 0);
    }
    if (r3 > e3.length) throw kd(e3, n3);
    return t3.set(r3), i3;
  }
  function kd(e3, t3) {
    return /* @__PURE__ */ Error(`Unexpected end of buffer while decoding varints (expected ${t3} values, buffer length ${e3.length})`);
  }
  BigInt(2 ** 53 - 1);
  const Ad = [`PRESENT`, `DATA`, `OFFSET`, `LENGTH`], jd = [`NONE`, `DELTA`, `COMPONENTWISE_DELTA`, `RLE`, `MORTON`], Md = [`NONE`, `FAST_PFOR`, `VARINT`], Nd = [`NONE`, `SINGLE`, `SHARED`, `VERTEX`, `MORTON`, `FSST`], Pd = [`VERTEX`, `INDEX`, `STRING`, `KEY`], Fd = [`VAR_BINARY`, `GEOMETRIES`, `PARTS`, `RINGS`, `TRIANGLES`, `SYMBOL`, `DICTIONARY`];
  function Q(e3, t3) {
    let n3 = Rd(e3, t3);
    return n3.logicalLevelTechnique1 === `MORTON` ? Id(n3, e3, t3) : (n3.logicalLevelTechnique1 === `RLE` || n3.logicalLevelTechnique2 === `RLE`) && n3.physicalLevelTechnique !== `NONE` ? Ld(n3, e3, t3) : n3;
  }
  function Id(e3, t3, n3) {
    let r3 = Td(t3, n3, 2);
    return { physicalStreamType: e3.physicalStreamType, logicalStreamType: e3.logicalStreamType, logicalLevelTechnique1: e3.logicalLevelTechnique1, logicalLevelTechnique2: e3.logicalLevelTechnique2, physicalLevelTechnique: e3.physicalLevelTechnique, numValues: e3.numValues, byteLength: e3.byteLength, decompressedCount: e3.decompressedCount, numBits: r3[0], coordinateShift: r3[1] };
  }
  function Ld(e3, t3, n3) {
    let r3 = Td(t3, n3, 2);
    return { physicalStreamType: e3.physicalStreamType, logicalStreamType: e3.logicalStreamType, logicalLevelTechnique1: e3.logicalLevelTechnique1, logicalLevelTechnique2: e3.logicalLevelTechnique2, physicalLevelTechnique: e3.physicalLevelTechnique, numValues: e3.numValues, byteLength: e3.byteLength, decompressedCount: r3[1], runs: r3[0], numRleValues: r3[1] };
  }
  function Rd(e3, t3) {
    let n3 = e3[t3.get()], r3 = Ad[n3 >> 4], i3 = {};
    switch (r3) {
      case `DATA`:
        i3 = { dictionaryType: Nd[n3 & 15] };
        break;
      case `OFFSET`:
        i3 = { offsetType: Pd[n3 & 15] };
        break;
      case `LENGTH`:
        i3 = { lengthType: Fd[n3 & 15] };
    }
    t3.increment();
    let a3 = e3[t3.get()], o3 = jd[a3 >> 5], s3 = jd[a3 >> 2 & 7], c3 = Md[a3 & 3];
    t3.increment();
    let l3 = Td(e3, t3, 2), u = l3[0], d3 = l3[1];
    return { physicalStreamType: r3, logicalStreamType: i3, logicalLevelTechnique1: o3, logicalLevelTechnique2: s3, physicalLevelTechnique: c3, numValues: u, byteLength: d3, decompressedCount: u };
  }
  var zd = class {
    constructor(e3, t3) {
      this.values = e3, this._size = t3;
    }
    get(e3) {
      let t3 = Math.floor(e3 / 8), n3 = e3 % 8;
      return (this.values[t3] >> n3 & 1) == 1;
    }
    set(e3, t3) {
      let n3 = Math.floor(e3 / 8), r3 = e3 % 8;
      this.values[n3] = this.values[n3] | +!!t3 << r3;
    }
    getInt(e3) {
      let t3 = Math.floor(e3 / 8), n3 = e3 % 8;
      return this.values[t3] >> n3 & 1;
    }
    size() {
      return this._size;
    }
    getBuffer() {
      return this.values;
    }
  };
  function Bd(e3, t3, n3) {
    if (!t3) return e3;
    let r3 = t3.size(), i3 = new e3.constructor(r3);
    n3 !== 0 && n3 !== 0n && i3.fill(n3);
    let a3 = t3.getBuffer(), o3 = r3 + 7 >> 3, s3 = 255 >> (o3 << 3) - r3, c3 = 0;
    for (let t5 = 0; t5 < o3; t5++) {
      let n4 = t5 << 3, r4 = a3[t5] & (t5 === o3 - 1 ? s3 : 255);
      for (; r4 !== 0; ) {
        let t6 = 31 - Math.clz32(r4 & -r4);
        i3[n4 + t6] = e3[c3++], r4 &= r4 - 1;
      }
    }
    return i3;
  }
  function Vd(e3, t3, n3) {
    if (!n3) return e3;
    let r3 = n3.size(), i3 = new zd(e3, t3), a3 = new zd(new Uint8Array(Math.ceil(r3 / 8)), r3), o3 = 0;
    for (let e5 = 0; e5 < r3; e5++) {
      let t5 = n3.get(e5) ? i3.get(o3++) : false;
      a3.set(e5, t5);
    }
    return a3.getBuffer();
  }
  function Hd(e3, t3, n3, r3) {
    let i3 = new Uint8Array(t3), a3 = 0, o3 = r3.get() + n3;
    for (; a3 < t3 && !(r3.get() >= o3); ) {
      let n4 = e3[r3.increment()];
      if (n4 <= 127) {
        let o4 = n4 + 3, s3 = e3[r3.increment()], c3 = Math.min(a3 + o4, t3);
        i3.fill(s3, a3, c3), a3 = c3;
      } else {
        let o4 = 256 - n4;
        for (let n5 = 0; n5 < o4 && a3 < t3; n5++) i3[a3++] = e3[r3.increment()];
      }
    }
    return r3.set(o3), i3;
  }
  function Wd(e3, t3, n3, r3, i3) {
    let a3 = Hd(e3, Math.ceil(t3 / 8), n3, r3);
    return i3 ? Vd(a3, t3, i3) : a3;
  }
  function Gd(e3, t3, n3, r3) {
    let i3 = t3.get(), a3 = i3 + n3 * Float32Array.BYTES_PER_ELEMENT, o3 = new Uint8Array(e3.subarray(i3, a3)).buffer, s3 = new Float32Array(o3);
    return t3.set(a3), r3 ? Bd(s3, r3, 0) : s3;
  }
  function Kd(e3, t3, n3, r3) {
    let i3 = t3.get(), a3 = i3 + n3 * Float64Array.BYTES_PER_ELEMENT, o3 = new Uint8Array(e3.subarray(i3, a3)).buffer, s3 = new Float64Array(o3);
    return t3.set(a3), r3 ? Bd(s3, r3, 0) : s3;
  }
  function qd(e3, t3, n3) {
    let r3 = t3.get(), i3 = n3 * Uint32Array.BYTES_PER_ELEMENT, a3 = new DataView(e3.buffer, e3.byteOffset, e3.byteLength), o3 = new Uint32Array(n3);
    for (let e5 = 0; e5 < n3; e5++) o3[e5] = a3.getUint32(r3 + e5 * Uint32Array.BYTES_PER_ELEMENT, true);
    return t3.add(i3), o3;
  }
  function Jd(e3, t3, n3) {
    let r3 = t3.get(), i3 = n3 * BigUint64Array.BYTES_PER_ELEMENT, a3 = new DataView(e3.buffer, e3.byteOffset, e3.byteLength), o3 = new BigUint64Array(n3);
    for (let e5 = 0; e5 < n3; e5++) o3[e5] = a3.getBigUint64(r3 + e5 * BigUint64Array.BYTES_PER_ELEMENT, true);
    return t3.add(i3), o3;
  }
  const Yd = new TextDecoder(`utf-8`, { ignoreBOM: true });
  function Xd(e3, t3, n3) {
    return n3 - t3 >= 12 ? Yd.decode(e3.subarray(t3, n3)) : Zd(e3, t3, n3);
  }
  function Zd(e3, t3, n3) {
    let r3 = ``, i3 = t3;
    for (; i3 < n3; ) {
      let t5 = e3[i3], a3 = null, o3 = t5 > 239 ? 4 : t5 > 223 ? 3 : t5 > 191 ? 2 : 1;
      if (i3 + o3 > n3) break;
      let s3, c3, l3;
      o3 === 1 ? t5 < 128 && (a3 = t5) : o3 === 2 ? (s3 = e3[i3 + 1], (s3 & 192) == 128 && (a3 = (t5 & 31) << 6 | s3 & 63, a3 <= 127 && (a3 = null))) : o3 === 3 ? (s3 = e3[i3 + 1], c3 = e3[i3 + 2], (s3 & 192) == 128 && (c3 & 192) == 128 && (a3 = (t5 & 15) << 12 | (s3 & 63) << 6 | c3 & 63, (a3 <= 2047 || a3 >= 55296 && a3 <= 57343) && (a3 = null))) : o3 === 4 && (s3 = e3[i3 + 1], c3 = e3[i3 + 2], l3 = e3[i3 + 3], (s3 & 192) == 128 && (c3 & 192) == 128 && (l3 & 192) == 128 && (a3 = (t5 & 15) << 18 | (s3 & 63) << 12 | (c3 & 63) << 6 | l3 & 63, (a3 <= 65535 || a3 >= 1114112) && (a3 = null))), a3 === null ? (a3 = 65533, o3 = 1) : a3 > 65535 && (a3 -= 65536, r3 += String.fromCharCode(a3 >>> 10 & 1023 | 55296), a3 = 56320 | a3 & 1023), r3 += String.fromCharCode(a3), i3 += o3;
    }
    return r3;
  }
  function Qd(e3) {
    let t3 = new Int32Array(e3.length);
    t3[0] = Z(e3[0]);
    let n3 = e3.length / 4 * 4, r3 = 1;
    if (n3 >= 4) for (; r3 < n3 - 4; r3 += 4) {
      let n4 = e3[r3], i3 = e3[r3 + 1], a3 = e3[r3 + 2], o3 = e3[r3 + 3];
      t3[r3] = Z(n4) + t3[r3 - 1], t3[r3 + 1] = Z(i3) + t3[r3], t3[r3 + 2] = Z(a3) + t3[r3 + 1], t3[r3 + 3] = Z(o3) + t3[r3 + 2];
    }
    for (; r3 !== e3.length; ++r3) t3[r3] = Z(e3[r3]) + t3[r3 - 1];
    return t3;
  }
  function $d(e3) {
    let t3 = new BigInt64Array(e3.length);
    t3[0] = bd(e3[0]);
    let n3 = e3.length / 4 * 4, r3 = 1;
    if (n3 >= 4) for (; r3 < n3 - 4; r3 += 4) {
      let n4 = e3[r3], i3 = e3[r3 + 1], a3 = e3[r3 + 2], o3 = e3[r3 + 3];
      t3[r3] = bd(n4) + t3[r3 - 1], t3[r3 + 1] = bd(i3) + t3[r3], t3[r3 + 2] = bd(a3) + t3[r3 + 1], t3[r3 + 3] = bd(o3) + t3[r3 + 2];
    }
    for (; r3 !== t3.length; ++r3) t3[r3] = bd(e3[r3]) + t3[r3 - 1];
    return t3;
  }
  function ef(e3) {
    e3[0] = xd(e3[0]);
    let t3 = e3.length / 4 * 4, n3 = 1;
    if (t3 >= 4) for (; n3 < t3 - 4; n3 += 4) {
      let t5 = e3[n3], r3 = e3[n3 + 1], i3 = e3[n3 + 2], a3 = e3[n3 + 3];
      e3[n3] = xd(t5) + e3[n3 - 1], e3[n3 + 1] = xd(r3) + e3[n3], e3[n3 + 2] = xd(i3) + e3[n3 + 1], e3[n3 + 3] = xd(a3) + e3[n3 + 2];
    }
    for (; n3 !== e3.length; ++n3) e3[n3] = xd(e3[n3]) + e3[n3 - 1];
  }
  function tf(e3) {
    let t3 = e3.length / 4 * 4, n3 = 1;
    if (t3 >= 4) for (let r3 = e3[0]; n3 < t3 - 4; n3 += 4) r3 = e3[n3] += r3, r3 = e3[n3 + 1] += r3, r3 = e3[n3 + 2] += r3, r3 = e3[n3 + 3] += r3;
    for (; n3 !== e3.length; ) e3[n3] += e3[n3 - 1], ++n3;
  }
  function nf(e3) {
    let t3 = 0;
    for (let n3 = 0; n3 < e3.length; n3++) e3[n3] += t3, t3 = e3[n3];
  }
  function rf(e3) {
    let t3 = new Int32Array(e3.length + 1);
    t3[0] = 0, t3[1] = Z(e3[0]);
    let n3 = t3[1];
    for (let r3 = 2; r3 !== t3.length; ++r3) {
      let i3 = Z(e3[r3 - 1]);
      n3 += i3, t3[r3] = t3[r3 - 1] + n3;
    }
    return new Uint32Array(t3);
  }
  function af(e3, t3, n3) {
    let r3 = new Int32Array(n3 + 1);
    r3[0] = 0;
    let i3 = 1, a3 = r3[0];
    for (let n4 = 0; n4 < t3; n4++) {
      let o3 = e3[n4], s3 = e3[n4 + t3];
      s3 = Z(s3);
      for (let e5 = i3; e5 < i3 + o3; e5++) r3[e5] = s3 + a3, a3 = r3[e5];
      i3 += o3;
    }
    return r3;
  }
  function of(e3, t3, n3) {
    let r3 = new Uint32Array(n3 + 1);
    r3[0] = 0;
    let i3 = 1, a3 = r3[0];
    for (let n4 = 0; n4 < t3; n4++) {
      let o3 = e3[n4], s3 = e3[n4 + t3];
      for (let e5 = i3; e5 < i3 + o3; e5++) r3[e5] = s3 + a3, a3 = r3[e5];
      i3 += o3;
    }
    return r3;
  }
  function sf(e3, t3, n3) {
    let r3 = new Int32Array(n3), i3 = 0, a3 = 0;
    for (let n4 = 0; n4 < t3; n4++) {
      let o3 = e3[n4], s3 = Z(e3[n4 + t3]);
      for (let e5 = 0; e5 < o3; e5++) a3 += s3, r3[i3++] = a3;
    }
    return r3;
  }
  function cf(e3, t3, n3) {
    let r3 = new BigInt64Array(n3), i3 = 0, a3 = 0n;
    for (let n4 = 0; n4 < t3; n4++) {
      let o3 = Number(e3[n4]), s3 = bd(e3[n4 + t3]);
      for (let e5 = 0; e5 < o3; e5++) a3 += s3, r3[i3++] = a3;
    }
    return r3;
  }
  function lf(e3) {
    let t3 = new Uint32Array(e3.length);
    t3[0] = Z(e3[0]) >>> 0;
    for (let n3 = 1; n3 < e3.length; n3++) t3[n3] = t3[n3 - 1] + Z(e3[n3]) >>> 0;
    return t3;
  }
  function uf(e3) {
    let t3 = new BigUint64Array(e3.length);
    t3[0] = BigInt.asUintN(64, bd(e3[0]));
    for (let n3 = 1; n3 < e3.length; n3++) t3[n3] = BigInt.asUintN(64, t3[n3 - 1] + bd(e3[n3]));
    return t3;
  }
  function df(e3) {
    if (e3.length < 2) return new Int32Array(e3);
    let t3 = new Int32Array(e3.length);
    t3[0] = Z(e3[0]), t3[1] = Z(e3[1]);
    let n3 = e3.length / 4 * 4, r3 = 2;
    if (n3 >= 4) for (; r3 < n3 - 4; r3 += 4) {
      let n4 = e3[r3], i3 = e3[r3 + 1], a3 = e3[r3 + 2], o3 = e3[r3 + 3];
      t3[r3] = Z(n4) + t3[r3 - 2], t3[r3 + 1] = Z(i3) + t3[r3 - 1], t3[r3 + 2] = Z(a3) + t3[r3], t3[r3 + 3] = Z(o3) + t3[r3 + 1];
    }
    for (; r3 !== e3.length; r3 += 2) t3[r3] = Z(e3[r3]) + t3[r3 - 2], t3[r3 + 1] = Z(e3[r3 + 1]) + t3[r3 - 1];
    return t3;
  }
  function mf(e3) {
    if (e3.length < 2) return new Uint32Array(e3);
    let t3 = new Uint32Array(e3.length);
    t3[0] = Z(e3[0]) >>> 0, t3[1] = Z(e3[1]) >>> 0;
    for (let n3 = 2; n3 < e3.length; n3 += 2) t3[n3] = t3[n3 - 2] + Z(e3[n3]) >>> 0, t3[n3 + 1] = t3[n3 - 1] + Z(e3[n3 + 1]) >>> 0;
    return t3;
  }
  function gf(e3, t3, n3) {
    if (n3 === void 0) {
      n3 = 0;
      for (let r4 = 0; r4 < t3; r4++) n3 += e3[r4];
    }
    let r3 = new Uint32Array(n3), i3 = 0;
    for (let n4 = 0; n4 < t3; n4++) {
      let a3 = e3[n4], o3 = e3[n4 + t3];
      r3.fill(o3, i3, i3 + a3), i3 += a3;
    }
    return r3;
  }
  function _f(e3, t3, n3) {
    if (n3 === void 0) {
      n3 = 0;
      for (let r4 = 0; r4 < t3; r4++) n3 += Number(e3[r4]);
    }
    let r3 = new BigUint64Array(n3), i3 = 0;
    for (let n4 = 0; n4 < t3; n4++) {
      let a3 = Number(e3[n4]), o3 = e3[n4 + t3];
      r3.fill(o3, i3, i3 + a3), i3 += a3;
    }
    return r3;
  }
  function vf(e3, t3, n3) {
    let r3 = new Float64Array(n3), i3 = 0;
    for (let n4 = 0; n4 < t3; n4++) {
      let a3 = e3[n4], o3 = e3[n4 + t3];
      r3.fill(o3, i3, i3 + a3), i3 += a3;
    }
    return r3;
  }
  function yf(e3, t3, n3) {
    if (n3 === void 0) {
      n3 = 0;
      for (let r4 = 0; r4 < t3; r4++) n3 += e3[r4];
    }
    let r3 = new Int32Array(n3), i3 = 0;
    for (let n4 = 0; n4 < t3; n4++) {
      let a3 = e3[n4], o3 = e3[n4 + t3];
      o3 = Z(o3), r3.fill(o3, i3, i3 + a3), i3 += a3;
    }
    return r3;
  }
  function bf(e3, t3, n3) {
    if (n3 === void 0) {
      n3 = 0;
      for (let r4 = 0; r4 < t3; r4++) n3 += Number(e3[r4]);
    }
    let r3 = new BigInt64Array(n3), i3 = 0;
    for (let n4 = 0; n4 < t3; n4++) {
      let a3 = Number(e3[n4]), o3 = e3[n4 + t3];
      o3 = bd(o3), r3.fill(o3, i3, i3 + a3), i3 += a3;
    }
    return r3;
  }
  function xf(e3, t3, n3) {
    let r3 = new Float64Array(n3), i3 = 0;
    for (let n4 = 0; n4 < t3; n4++) {
      let a3 = e3[n4], o3 = e3[n4 + t3];
      o3 = xd(o3), r3.fill(o3, i3, i3 + a3), i3 += a3;
    }
    return r3;
  }
  function Sf(e3) {
    return e3[1];
  }
  function Cf(e3) {
    return Z(e3[1]);
  }
  function wf(e3) {
    if (e3.length === 2) {
      let t3 = Z(e3[1]);
      return [t3, t3];
    }
    return [Z(e3[2]), Z(e3[3])];
  }
  function Tf(e3) {
    return e3[1];
  }
  function Ef(e3) {
    return bd(e3[1]);
  }
  function Df(e3) {
    if (e3.length === 2) {
      let t3 = bd(e3[1]);
      return [t3, t3];
    }
    return [bd(e3[2]), bd(e3[3])];
  }
  const Of = /* @__PURE__ */ new Uint32Array(33);
  Of[0] = 0;
  for (let e3 = 1; e3 <= 32; e3++) Of[e3] = e3 === 32 ? 4294967295 : 4294967295 >>> 32 - e3;
  const kf = Of, Af = 65536;
  function jf(e3, t3) {
    return e3 - e3 % t3;
  }
  function Mf(e3) {
    return jf(e3 + 31, 32);
  }
  function Nf(e3) {
    if (!Number.isFinite(e3) || e3 <= 0) return Af;
    let t3 = jf(Math.floor(e3), 256);
    return t3 === 0 ? 256 : t3;
  }
  function Pf(e3) {
    let t3 = e3 >>> 0;
    return ((t3 & 255) << 24 | (t3 & 65280) << 8 | t3 >>> 8 & 65280 | t3 >>> 24 & 255) >>> 0;
  }
  function Ff(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0;
    n3[i3++] = a3 >>> 0 & 3, n3[i3++] = a3 >>> 2 & 3, n3[i3++] = a3 >>> 4 & 3, n3[i3++] = a3 >>> 6 & 3, n3[i3++] = a3 >>> 8 & 3, n3[i3++] = a3 >>> 10 & 3, n3[i3++] = a3 >>> 12 & 3, n3[i3++] = a3 >>> 14 & 3, n3[i3++] = a3 >>> 16 & 3, n3[i3++] = a3 >>> 18 & 3, n3[i3++] = a3 >>> 20 & 3, n3[i3++] = a3 >>> 22 & 3, n3[i3++] = a3 >>> 24 & 3, n3[i3++] = a3 >>> 26 & 3, n3[i3++] = a3 >>> 28 & 3, n3[i3++] = a3 >>> 30 & 3, n3[i3++] = o3 >>> 0 & 3, n3[i3++] = o3 >>> 2 & 3, n3[i3++] = o3 >>> 4 & 3, n3[i3++] = o3 >>> 6 & 3, n3[i3++] = o3 >>> 8 & 3, n3[i3++] = o3 >>> 10 & 3, n3[i3++] = o3 >>> 12 & 3, n3[i3++] = o3 >>> 14 & 3, n3[i3++] = o3 >>> 16 & 3, n3[i3++] = o3 >>> 18 & 3, n3[i3++] = o3 >>> 20 & 3, n3[i3++] = o3 >>> 22 & 3, n3[i3++] = o3 >>> 24 & 3, n3[i3++] = o3 >>> 26 & 3, n3[i3++] = o3 >>> 28 & 3, n3[i3] = o3 >>> 30 & 3;
  }
  function If(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0;
    n3[i3++] = a3 >>> 0 & 7, n3[i3++] = a3 >>> 3 & 7, n3[i3++] = a3 >>> 6 & 7, n3[i3++] = a3 >>> 9 & 7, n3[i3++] = a3 >>> 12 & 7, n3[i3++] = a3 >>> 15 & 7, n3[i3++] = a3 >>> 18 & 7, n3[i3++] = a3 >>> 21 & 7, n3[i3++] = a3 >>> 24 & 7, n3[i3++] = a3 >>> 27 & 7, n3[i3++] = (a3 >>> 30 | (o3 & 1) << 2) & 7, n3[i3++] = o3 >>> 1 & 7, n3[i3++] = o3 >>> 4 & 7, n3[i3++] = o3 >>> 7 & 7, n3[i3++] = o3 >>> 10 & 7, n3[i3++] = o3 >>> 13 & 7, n3[i3++] = o3 >>> 16 & 7, n3[i3++] = o3 >>> 19 & 7, n3[i3++] = o3 >>> 22 & 7, n3[i3++] = o3 >>> 25 & 7, n3[i3++] = o3 >>> 28 & 7, n3[i3++] = (o3 >>> 31 | (s3 & 3) << 1) & 7, n3[i3++] = s3 >>> 2 & 7, n3[i3++] = s3 >>> 5 & 7, n3[i3++] = s3 >>> 8 & 7, n3[i3++] = s3 >>> 11 & 7, n3[i3++] = s3 >>> 14 & 7, n3[i3++] = s3 >>> 17 & 7, n3[i3++] = s3 >>> 20 & 7, n3[i3++] = s3 >>> 23 & 7, n3[i3++] = s3 >>> 26 & 7, n3[i3] = s3 >>> 29 & 7;
  }
  function Lf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0;
    n3[i3++] = a3 >>> 0 & 15, n3[i3++] = a3 >>> 4 & 15, n3[i3++] = a3 >>> 8 & 15, n3[i3++] = a3 >>> 12 & 15, n3[i3++] = a3 >>> 16 & 15, n3[i3++] = a3 >>> 20 & 15, n3[i3++] = a3 >>> 24 & 15, n3[i3++] = a3 >>> 28 & 15, n3[i3++] = o3 >>> 0 & 15, n3[i3++] = o3 >>> 4 & 15, n3[i3++] = o3 >>> 8 & 15, n3[i3++] = o3 >>> 12 & 15, n3[i3++] = o3 >>> 16 & 15, n3[i3++] = o3 >>> 20 & 15, n3[i3++] = o3 >>> 24 & 15, n3[i3++] = o3 >>> 28 & 15, n3[i3++] = s3 >>> 0 & 15, n3[i3++] = s3 >>> 4 & 15, n3[i3++] = s3 >>> 8 & 15, n3[i3++] = s3 >>> 12 & 15, n3[i3++] = s3 >>> 16 & 15, n3[i3++] = s3 >>> 20 & 15, n3[i3++] = s3 >>> 24 & 15, n3[i3++] = s3 >>> 28 & 15, n3[i3++] = c3 >>> 0 & 15, n3[i3++] = c3 >>> 4 & 15, n3[i3++] = c3 >>> 8 & 15, n3[i3++] = c3 >>> 12 & 15, n3[i3++] = c3 >>> 16 & 15, n3[i3++] = c3 >>> 20 & 15, n3[i3++] = c3 >>> 24 & 15, n3[i3] = c3 >>> 28 & 15;
  }
  function Rf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0, l3 = e3[t3 + 4] >>> 0;
    n3[i3++] = a3 >>> 0 & 31, n3[i3++] = a3 >>> 5 & 31, n3[i3++] = a3 >>> 10 & 31, n3[i3++] = a3 >>> 15 & 31, n3[i3++] = a3 >>> 20 & 31, n3[i3++] = a3 >>> 25 & 31, n3[i3++] = (a3 >>> 30 | (o3 & 7) << 2) & 31, n3[i3++] = o3 >>> 3 & 31, n3[i3++] = o3 >>> 8 & 31, n3[i3++] = o3 >>> 13 & 31, n3[i3++] = o3 >>> 18 & 31, n3[i3++] = o3 >>> 23 & 31, n3[i3++] = (o3 >>> 28 | (s3 & 1) << 4) & 31, n3[i3++] = s3 >>> 1 & 31, n3[i3++] = s3 >>> 6 & 31, n3[i3++] = s3 >>> 11 & 31, n3[i3++] = s3 >>> 16 & 31, n3[i3++] = s3 >>> 21 & 31, n3[i3++] = s3 >>> 26 & 31, n3[i3++] = (s3 >>> 31 | (c3 & 15) << 1) & 31, n3[i3++] = c3 >>> 4 & 31, n3[i3++] = c3 >>> 9 & 31, n3[i3++] = c3 >>> 14 & 31, n3[i3++] = c3 >>> 19 & 31, n3[i3++] = c3 >>> 24 & 31, n3[i3++] = (c3 >>> 29 | (l3 & 3) << 3) & 31, n3[i3++] = l3 >>> 2 & 31, n3[i3++] = l3 >>> 7 & 31, n3[i3++] = l3 >>> 12 & 31, n3[i3++] = l3 >>> 17 & 31, n3[i3++] = l3 >>> 22 & 31, n3[i3] = l3 >>> 27 & 31;
  }
  function zf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0, l3 = e3[t3 + 4] >>> 0, u = e3[t3 + 5] >>> 0;
    n3[i3++] = a3 >>> 0 & 63, n3[i3++] = a3 >>> 6 & 63, n3[i3++] = a3 >>> 12 & 63, n3[i3++] = a3 >>> 18 & 63, n3[i3++] = a3 >>> 24 & 63, n3[i3++] = (a3 >>> 30 | (o3 & 15) << 2) & 63, n3[i3++] = o3 >>> 4 & 63, n3[i3++] = o3 >>> 10 & 63, n3[i3++] = o3 >>> 16 & 63, n3[i3++] = o3 >>> 22 & 63, n3[i3++] = (o3 >>> 28 | (s3 & 3) << 4) & 63, n3[i3++] = s3 >>> 2 & 63, n3[i3++] = s3 >>> 8 & 63, n3[i3++] = s3 >>> 14 & 63, n3[i3++] = s3 >>> 20 & 63, n3[i3++] = s3 >>> 26 & 63, n3[i3++] = c3 >>> 0 & 63, n3[i3++] = c3 >>> 6 & 63, n3[i3++] = c3 >>> 12 & 63, n3[i3++] = c3 >>> 18 & 63, n3[i3++] = c3 >>> 24 & 63, n3[i3++] = (c3 >>> 30 | (l3 & 15) << 2) & 63, n3[i3++] = l3 >>> 4 & 63, n3[i3++] = l3 >>> 10 & 63, n3[i3++] = l3 >>> 16 & 63, n3[i3++] = l3 >>> 22 & 63, n3[i3++] = (l3 >>> 28 | (u & 3) << 4) & 63, n3[i3++] = u >>> 2 & 63, n3[i3++] = u >>> 8 & 63, n3[i3++] = u >>> 14 & 63, n3[i3++] = u >>> 20 & 63, n3[i3] = u >>> 26 & 63;
  }
  function Bf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0, l3 = e3[t3 + 4] >>> 0, u = e3[t3 + 5] >>> 0, d3 = e3[t3 + 6] >>> 0;
    n3[i3++] = a3 >>> 0 & 127, n3[i3++] = a3 >>> 7 & 127, n3[i3++] = a3 >>> 14 & 127, n3[i3++] = a3 >>> 21 & 127, n3[i3++] = (a3 >>> 28 | (o3 & 7) << 4) & 127, n3[i3++] = o3 >>> 3 & 127, n3[i3++] = o3 >>> 10 & 127, n3[i3++] = o3 >>> 17 & 127, n3[i3++] = o3 >>> 24 & 127, n3[i3++] = (o3 >>> 31 | (s3 & 63) << 1) & 127, n3[i3++] = s3 >>> 6 & 127, n3[i3++] = s3 >>> 13 & 127, n3[i3++] = s3 >>> 20 & 127, n3[i3++] = (s3 >>> 27 | (c3 & 3) << 5) & 127, n3[i3++] = c3 >>> 2 & 127, n3[i3++] = c3 >>> 9 & 127, n3[i3++] = c3 >>> 16 & 127, n3[i3++] = c3 >>> 23 & 127, n3[i3++] = (c3 >>> 30 | (l3 & 31) << 2) & 127, n3[i3++] = l3 >>> 5 & 127, n3[i3++] = l3 >>> 12 & 127, n3[i3++] = l3 >>> 19 & 127, n3[i3++] = (l3 >>> 26 | (u & 1) << 6) & 127, n3[i3++] = u >>> 1 & 127, n3[i3++] = u >>> 8 & 127, n3[i3++] = u >>> 15 & 127, n3[i3++] = u >>> 22 & 127, n3[i3++] = (u >>> 29 | (d3 & 15) << 3) & 127, n3[i3++] = d3 >>> 4 & 127, n3[i3++] = d3 >>> 11 & 127, n3[i3++] = d3 >>> 18 & 127, n3[i3] = d3 >>> 25 & 127;
  }
  function Vf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0, l3 = e3[t3 + 4] >>> 0, u = e3[t3 + 5] >>> 0, d3 = e3[t3 + 6] >>> 0, f3 = e3[t3 + 7] >>> 0;
    n3[i3++] = a3 >>> 0 & 255, n3[i3++] = a3 >>> 8 & 255, n3[i3++] = a3 >>> 16 & 255, n3[i3++] = a3 >>> 24 & 255, n3[i3++] = o3 >>> 0 & 255, n3[i3++] = o3 >>> 8 & 255, n3[i3++] = o3 >>> 16 & 255, n3[i3++] = o3 >>> 24 & 255, n3[i3++] = s3 >>> 0 & 255, n3[i3++] = s3 >>> 8 & 255, n3[i3++] = s3 >>> 16 & 255, n3[i3++] = s3 >>> 24 & 255, n3[i3++] = c3 >>> 0 & 255, n3[i3++] = c3 >>> 8 & 255, n3[i3++] = c3 >>> 16 & 255, n3[i3++] = c3 >>> 24 & 255, n3[i3++] = l3 >>> 0 & 255, n3[i3++] = l3 >>> 8 & 255, n3[i3++] = l3 >>> 16 & 255, n3[i3++] = l3 >>> 24 & 255, n3[i3++] = u >>> 0 & 255, n3[i3++] = u >>> 8 & 255, n3[i3++] = u >>> 16 & 255, n3[i3++] = u >>> 24 & 255, n3[i3++] = d3 >>> 0 & 255, n3[i3++] = d3 >>> 8 & 255, n3[i3++] = d3 >>> 16 & 255, n3[i3++] = d3 >>> 24 & 255, n3[i3++] = f3 >>> 0 & 255, n3[i3++] = f3 >>> 8 & 255, n3[i3++] = f3 >>> 16 & 255, n3[i3] = f3 >>> 24 & 255;
  }
  function Hf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0, l3 = e3[t3 + 4] >>> 0, u = e3[t3 + 5] >>> 0, d3 = e3[t3 + 6] >>> 0, f3 = e3[t3 + 7] >>> 0, p3 = e3[t3 + 8] >>> 0;
    n3[i3++] = a3 >>> 0 & 511, n3[i3++] = a3 >>> 9 & 511, n3[i3++] = a3 >>> 18 & 511, n3[i3++] = (a3 >>> 27 | (o3 & 15) << 5) & 511, n3[i3++] = o3 >>> 4 & 511, n3[i3++] = o3 >>> 13 & 511, n3[i3++] = o3 >>> 22 & 511, n3[i3++] = (o3 >>> 31 | (s3 & 255) << 1) & 511, n3[i3++] = s3 >>> 8 & 511, n3[i3++] = s3 >>> 17 & 511, n3[i3++] = (s3 >>> 26 | (c3 & 7) << 6) & 511, n3[i3++] = c3 >>> 3 & 511, n3[i3++] = c3 >>> 12 & 511, n3[i3++] = c3 >>> 21 & 511, n3[i3++] = (c3 >>> 30 | (l3 & 127) << 2) & 511, n3[i3++] = l3 >>> 7 & 511, n3[i3++] = l3 >>> 16 & 511, n3[i3++] = (l3 >>> 25 | (u & 3) << 7) & 511, n3[i3++] = u >>> 2 & 511, n3[i3++] = u >>> 11 & 511, n3[i3++] = u >>> 20 & 511, n3[i3++] = (u >>> 29 | (d3 & 63) << 3) & 511, n3[i3++] = d3 >>> 6 & 511, n3[i3++] = d3 >>> 15 & 511, n3[i3++] = (d3 >>> 24 | (f3 & 1) << 8) & 511, n3[i3++] = f3 >>> 1 & 511, n3[i3++] = f3 >>> 10 & 511, n3[i3++] = f3 >>> 19 & 511, n3[i3++] = (f3 >>> 28 | (p3 & 31) << 4) & 511, n3[i3++] = p3 >>> 5 & 511, n3[i3++] = p3 >>> 14 & 511, n3[i3] = p3 >>> 23 & 511;
  }
  function Uf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0, l3 = e3[t3 + 4] >>> 0, u = e3[t3 + 5] >>> 0, d3 = e3[t3 + 6] >>> 0, f3 = e3[t3 + 7] >>> 0, p3 = e3[t3 + 8] >>> 0, m3 = e3[t3 + 9] >>> 0;
    n3[i3++] = a3 >>> 0 & 1023, n3[i3++] = a3 >>> 10 & 1023, n3[i3++] = a3 >>> 20 & 1023, n3[i3++] = (a3 >>> 30 | (o3 & 255) << 2) & 1023, n3[i3++] = o3 >>> 8 & 1023, n3[i3++] = o3 >>> 18 & 1023, n3[i3++] = (o3 >>> 28 | (s3 & 63) << 4) & 1023, n3[i3++] = s3 >>> 6 & 1023, n3[i3++] = s3 >>> 16 & 1023, n3[i3++] = (s3 >>> 26 | (c3 & 15) << 6) & 1023, n3[i3++] = c3 >>> 4 & 1023, n3[i3++] = c3 >>> 14 & 1023, n3[i3++] = (c3 >>> 24 | (l3 & 3) << 8) & 1023, n3[i3++] = l3 >>> 2 & 1023, n3[i3++] = l3 >>> 12 & 1023, n3[i3++] = l3 >>> 22 & 1023, n3[i3++] = u >>> 0 & 1023, n3[i3++] = u >>> 10 & 1023, n3[i3++] = u >>> 20 & 1023, n3[i3++] = (u >>> 30 | (d3 & 255) << 2) & 1023, n3[i3++] = d3 >>> 8 & 1023, n3[i3++] = d3 >>> 18 & 1023, n3[i3++] = (d3 >>> 28 | (f3 & 63) << 4) & 1023, n3[i3++] = f3 >>> 6 & 1023, n3[i3++] = f3 >>> 16 & 1023, n3[i3++] = (f3 >>> 26 | (p3 & 15) << 6) & 1023, n3[i3++] = p3 >>> 4 & 1023, n3[i3++] = p3 >>> 14 & 1023, n3[i3++] = (p3 >>> 24 | (m3 & 3) << 8) & 1023, n3[i3++] = m3 >>> 2 & 1023, n3[i3++] = m3 >>> 12 & 1023, n3[i3] = m3 >>> 22 & 1023;
  }
  function Wf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0, l3 = e3[t3 + 4] >>> 0, u = e3[t3 + 5] >>> 0, d3 = e3[t3 + 6] >>> 0, f3 = e3[t3 + 7] >>> 0, p3 = e3[t3 + 8] >>> 0, m3 = e3[t3 + 9] >>> 0, h3 = e3[t3 + 10] >>> 0;
    n3[i3++] = a3 >>> 0 & 2047, n3[i3++] = a3 >>> 11 & 2047, n3[i3++] = (a3 >>> 22 | (o3 & 1) << 10) & 2047, n3[i3++] = o3 >>> 1 & 2047, n3[i3++] = o3 >>> 12 & 2047, n3[i3++] = (o3 >>> 23 | (s3 & 3) << 9) & 2047, n3[i3++] = s3 >>> 2 & 2047, n3[i3++] = s3 >>> 13 & 2047, n3[i3++] = (s3 >>> 24 | (c3 & 7) << 8) & 2047, n3[i3++] = c3 >>> 3 & 2047, n3[i3++] = c3 >>> 14 & 2047, n3[i3++] = (c3 >>> 25 | (l3 & 15) << 7) & 2047, n3[i3++] = l3 >>> 4 & 2047, n3[i3++] = l3 >>> 15 & 2047, n3[i3++] = (l3 >>> 26 | (u & 31) << 6) & 2047, n3[i3++] = u >>> 5 & 2047, n3[i3++] = u >>> 16 & 2047, n3[i3++] = (u >>> 27 | (d3 & 63) << 5) & 2047, n3[i3++] = d3 >>> 6 & 2047, n3[i3++] = d3 >>> 17 & 2047, n3[i3++] = (d3 >>> 28 | (f3 & 127) << 4) & 2047, n3[i3++] = f3 >>> 7 & 2047, n3[i3++] = f3 >>> 18 & 2047, n3[i3++] = (f3 >>> 29 | (p3 & 255) << 3) & 2047, n3[i3++] = p3 >>> 8 & 2047, n3[i3++] = p3 >>> 19 & 2047, n3[i3++] = (p3 >>> 30 | (m3 & 511) << 2) & 2047, n3[i3++] = m3 >>> 9 & 2047, n3[i3++] = m3 >>> 20 & 2047, n3[i3++] = (m3 >>> 31 | (h3 & 1023) << 1) & 2047, n3[i3++] = h3 >>> 10 & 2047, n3[i3] = h3 >>> 21 & 2047;
  }
  function Gf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0, l3 = e3[t3 + 4] >>> 0, u = e3[t3 + 5] >>> 0, d3 = e3[t3 + 6] >>> 0, f3 = e3[t3 + 7] >>> 0, p3 = e3[t3 + 8] >>> 0, m3 = e3[t3 + 9] >>> 0, h3 = e3[t3 + 10] >>> 0, g3 = e3[t3 + 11] >>> 0;
    n3[i3++] = a3 >>> 0 & 4095, n3[i3++] = a3 >>> 12 & 4095, n3[i3++] = (a3 >>> 24 | (o3 & 15) << 8) & 4095, n3[i3++] = o3 >>> 4 & 4095, n3[i3++] = o3 >>> 16 & 4095, n3[i3++] = (o3 >>> 28 | (s3 & 255) << 4) & 4095, n3[i3++] = s3 >>> 8 & 4095, n3[i3++] = s3 >>> 20 & 4095, n3[i3++] = c3 >>> 0 & 4095, n3[i3++] = c3 >>> 12 & 4095, n3[i3++] = (c3 >>> 24 | (l3 & 15) << 8) & 4095, n3[i3++] = l3 >>> 4 & 4095, n3[i3++] = l3 >>> 16 & 4095, n3[i3++] = (l3 >>> 28 | (u & 255) << 4) & 4095, n3[i3++] = u >>> 8 & 4095, n3[i3++] = u >>> 20 & 4095, n3[i3++] = d3 >>> 0 & 4095, n3[i3++] = d3 >>> 12 & 4095, n3[i3++] = (d3 >>> 24 | (f3 & 15) << 8) & 4095, n3[i3++] = f3 >>> 4 & 4095, n3[i3++] = f3 >>> 16 & 4095, n3[i3++] = (f3 >>> 28 | (p3 & 255) << 4) & 4095, n3[i3++] = p3 >>> 8 & 4095, n3[i3++] = p3 >>> 20 & 4095, n3[i3++] = m3 >>> 0 & 4095, n3[i3++] = m3 >>> 12 & 4095, n3[i3++] = (m3 >>> 24 | (h3 & 15) << 8) & 4095, n3[i3++] = h3 >>> 4 & 4095, n3[i3++] = h3 >>> 16 & 4095, n3[i3++] = (h3 >>> 28 | (g3 & 255) << 4) & 4095, n3[i3++] = g3 >>> 8 & 4095, n3[i3] = g3 >>> 20 & 4095;
  }
  function Kf(e3, t3, n3, r3) {
    let i3 = r3, a3 = e3[t3] >>> 0, o3 = e3[t3 + 1] >>> 0, s3 = e3[t3 + 2] >>> 0, c3 = e3[t3 + 3] >>> 0, l3 = e3[t3 + 4] >>> 0, u = e3[t3 + 5] >>> 0, d3 = e3[t3 + 6] >>> 0, f3 = e3[t3 + 7] >>> 0, p3 = e3[t3 + 8] >>> 0, m3 = e3[t3 + 9] >>> 0, h3 = e3[t3 + 10] >>> 0, g3 = e3[t3 + 11] >>> 0, _3 = e3[t3 + 12] >>> 0, v3 = e3[t3 + 13] >>> 0, y3 = e3[t3 + 14] >>> 0, b3 = e3[t3 + 15] >>> 0;
    n3[i3++] = a3 >>> 0 & 65535, n3[i3++] = a3 >>> 16 & 65535, n3[i3++] = o3 >>> 0 & 65535, n3[i3++] = o3 >>> 16 & 65535, n3[i3++] = s3 >>> 0 & 65535, n3[i3++] = s3 >>> 16 & 65535, n3[i3++] = c3 >>> 0 & 65535, n3[i3++] = c3 >>> 16 & 65535, n3[i3++] = l3 >>> 0 & 65535, n3[i3++] = l3 >>> 16 & 65535, n3[i3++] = u >>> 0 & 65535, n3[i3++] = u >>> 16 & 65535, n3[i3++] = d3 >>> 0 & 65535, n3[i3++] = d3 >>> 16 & 65535, n3[i3++] = f3 >>> 0 & 65535, n3[i3++] = f3 >>> 16 & 65535, n3[i3++] = p3 >>> 0 & 65535, n3[i3++] = p3 >>> 16 & 65535, n3[i3++] = m3 >>> 0 & 65535, n3[i3++] = m3 >>> 16 & 65535, n3[i3++] = h3 >>> 0 & 65535, n3[i3++] = h3 >>> 16 & 65535, n3[i3++] = g3 >>> 0 & 65535, n3[i3++] = g3 >>> 16 & 65535, n3[i3++] = _3 >>> 0 & 65535, n3[i3++] = _3 >>> 16 & 65535, n3[i3++] = v3 >>> 0 & 65535, n3[i3++] = v3 >>> 16 & 65535, n3[i3++] = y3 >>> 0 & 65535, n3[i3++] = y3 >>> 16 & 65535, n3[i3++] = b3 >>> 0 & 65535, n3[i3] = b3 >>> 16 & 65535;
  }
  function qf(e3, t3, n3, r3) {
    let i3 = r3, a3 = t3;
    for (let t5 = 0; t5 < 8; t5++) {
      let t6 = e3[a3++] >>> 0;
      n3[i3++] = t6 >>> 0 & 1, n3[i3++] = t6 >>> 1 & 1, n3[i3++] = t6 >>> 2 & 1, n3[i3++] = t6 >>> 3 & 1, n3[i3++] = t6 >>> 4 & 1, n3[i3++] = t6 >>> 5 & 1, n3[i3++] = t6 >>> 6 & 1, n3[i3++] = t6 >>> 7 & 1, n3[i3++] = t6 >>> 8 & 1, n3[i3++] = t6 >>> 9 & 1, n3[i3++] = t6 >>> 10 & 1, n3[i3++] = t6 >>> 11 & 1, n3[i3++] = t6 >>> 12 & 1, n3[i3++] = t6 >>> 13 & 1, n3[i3++] = t6 >>> 14 & 1, n3[i3++] = t6 >>> 15 & 1, n3[i3++] = t6 >>> 16 & 1, n3[i3++] = t6 >>> 17 & 1, n3[i3++] = t6 >>> 18 & 1, n3[i3++] = t6 >>> 19 & 1, n3[i3++] = t6 >>> 20 & 1, n3[i3++] = t6 >>> 21 & 1, n3[i3++] = t6 >>> 22 & 1, n3[i3++] = t6 >>> 23 & 1, n3[i3++] = t6 >>> 24 & 1, n3[i3++] = t6 >>> 25 & 1, n3[i3++] = t6 >>> 26 & 1, n3[i3++] = t6 >>> 27 & 1, n3[i3++] = t6 >>> 28 & 1, n3[i3++] = t6 >>> 29 & 1, n3[i3++] = t6 >>> 30 & 1, n3[i3++] = t6 >>> 31 & 1;
    }
  }
  function Jf(e3, t3, n3, r3) {
    let i3 = r3, a3 = t3;
    for (let t5 = 0; t5 < 8; t5++) {
      let t6 = e3[a3++] >>> 0, r4 = e3[a3++] >>> 0;
      n3[i3++] = t6 >>> 0 & 3, n3[i3++] = t6 >>> 2 & 3, n3[i3++] = t6 >>> 4 & 3, n3[i3++] = t6 >>> 6 & 3, n3[i3++] = t6 >>> 8 & 3, n3[i3++] = t6 >>> 10 & 3, n3[i3++] = t6 >>> 12 & 3, n3[i3++] = t6 >>> 14 & 3, n3[i3++] = t6 >>> 16 & 3, n3[i3++] = t6 >>> 18 & 3, n3[i3++] = t6 >>> 20 & 3, n3[i3++] = t6 >>> 22 & 3, n3[i3++] = t6 >>> 24 & 3, n3[i3++] = t6 >>> 26 & 3, n3[i3++] = t6 >>> 28 & 3, n3[i3++] = t6 >>> 30 & 3, n3[i3++] = r4 >>> 0 & 3, n3[i3++] = r4 >>> 2 & 3, n3[i3++] = r4 >>> 4 & 3, n3[i3++] = r4 >>> 6 & 3, n3[i3++] = r4 >>> 8 & 3, n3[i3++] = r4 >>> 10 & 3, n3[i3++] = r4 >>> 12 & 3, n3[i3++] = r4 >>> 14 & 3, n3[i3++] = r4 >>> 16 & 3, n3[i3++] = r4 >>> 18 & 3, n3[i3++] = r4 >>> 20 & 3, n3[i3++] = r4 >>> 22 & 3, n3[i3++] = r4 >>> 24 & 3, n3[i3++] = r4 >>> 26 & 3, n3[i3++] = r4 >>> 28 & 3, n3[i3++] = r4 >>> 30 & 3;
    }
  }
  function Yf(e3, t3, n3, r3) {
    let i3 = r3, a3 = t3;
    for (let t5 = 0; t5 < 8; t5++) {
      let t6 = e3[a3++] >>> 0, r4 = e3[a3++] >>> 0, o3 = e3[a3++] >>> 0;
      n3[i3++] = t6 >>> 0 & 7, n3[i3++] = t6 >>> 3 & 7, n3[i3++] = t6 >>> 6 & 7, n3[i3++] = t6 >>> 9 & 7, n3[i3++] = t6 >>> 12 & 7, n3[i3++] = t6 >>> 15 & 7, n3[i3++] = t6 >>> 18 & 7, n3[i3++] = t6 >>> 21 & 7, n3[i3++] = t6 >>> 24 & 7, n3[i3++] = t6 >>> 27 & 7, n3[i3++] = (t6 >>> 30 | (r4 & 1) << 2) & 7, n3[i3++] = r4 >>> 1 & 7, n3[i3++] = r4 >>> 4 & 7, n3[i3++] = r4 >>> 7 & 7, n3[i3++] = r4 >>> 10 & 7, n3[i3++] = r4 >>> 13 & 7, n3[i3++] = r4 >>> 16 & 7, n3[i3++] = r4 >>> 19 & 7, n3[i3++] = r4 >>> 22 & 7, n3[i3++] = r4 >>> 25 & 7, n3[i3++] = r4 >>> 28 & 7, n3[i3++] = (r4 >>> 31 | (o3 & 3) << 1) & 7, n3[i3++] = o3 >>> 2 & 7, n3[i3++] = o3 >>> 5 & 7, n3[i3++] = o3 >>> 8 & 7, n3[i3++] = o3 >>> 11 & 7, n3[i3++] = o3 >>> 14 & 7, n3[i3++] = o3 >>> 17 & 7, n3[i3++] = o3 >>> 20 & 7, n3[i3++] = o3 >>> 23 & 7, n3[i3++] = o3 >>> 26 & 7, n3[i3++] = o3 >>> 29 & 7;
    }
  }
  function Xf(e3, t3, n3, r3) {
    let i3 = r3, a3 = t3;
    for (let t5 = 0; t5 < 8; t5++) {
      let t6 = e3[a3++] >>> 0, r4 = e3[a3++] >>> 0, o3 = e3[a3++] >>> 0, s3 = e3[a3++] >>> 0;
      n3[i3++] = t6 >>> 0 & 15, n3[i3++] = t6 >>> 4 & 15, n3[i3++] = t6 >>> 8 & 15, n3[i3++] = t6 >>> 12 & 15, n3[i3++] = t6 >>> 16 & 15, n3[i3++] = t6 >>> 20 & 15, n3[i3++] = t6 >>> 24 & 15, n3[i3++] = t6 >>> 28 & 15, n3[i3++] = r4 >>> 0 & 15, n3[i3++] = r4 >>> 4 & 15, n3[i3++] = r4 >>> 8 & 15, n3[i3++] = r4 >>> 12 & 15, n3[i3++] = r4 >>> 16 & 15, n3[i3++] = r4 >>> 20 & 15, n3[i3++] = r4 >>> 24 & 15, n3[i3++] = r4 >>> 28 & 15, n3[i3++] = o3 >>> 0 & 15, n3[i3++] = o3 >>> 4 & 15, n3[i3++] = o3 >>> 8 & 15, n3[i3++] = o3 >>> 12 & 15, n3[i3++] = o3 >>> 16 & 15, n3[i3++] = o3 >>> 20 & 15, n3[i3++] = o3 >>> 24 & 15, n3[i3++] = o3 >>> 28 & 15, n3[i3++] = s3 >>> 0 & 15, n3[i3++] = s3 >>> 4 & 15, n3[i3++] = s3 >>> 8 & 15, n3[i3++] = s3 >>> 12 & 15, n3[i3++] = s3 >>> 16 & 15, n3[i3++] = s3 >>> 20 & 15, n3[i3++] = s3 >>> 24 & 15, n3[i3++] = s3 >>> 28 & 15;
    }
  }
  function Zf(e3, t3, n3, r3) {
    let i3 = r3, a3 = t3;
    for (let t5 = 0; t5 < 8; t5++) {
      let t6 = e3[a3++] >>> 0, r4 = e3[a3++] >>> 0, o3 = e3[a3++] >>> 0, s3 = e3[a3++] >>> 0, c3 = e3[a3++] >>> 0;
      n3[i3++] = t6 >>> 0 & 31, n3[i3++] = t6 >>> 5 & 31, n3[i3++] = t6 >>> 10 & 31, n3[i3++] = t6 >>> 15 & 31, n3[i3++] = t6 >>> 20 & 31, n3[i3++] = t6 >>> 25 & 31, n3[i3++] = (t6 >>> 30 | (r4 & 7) << 2) & 31, n3[i3++] = r4 >>> 3 & 31, n3[i3++] = r4 >>> 8 & 31, n3[i3++] = r4 >>> 13 & 31, n3[i3++] = r4 >>> 18 & 31, n3[i3++] = r4 >>> 23 & 31, n3[i3++] = (r4 >>> 28 | (o3 & 1) << 4) & 31, n3[i3++] = o3 >>> 1 & 31, n3[i3++] = o3 >>> 6 & 31, n3[i3++] = o3 >>> 11 & 31, n3[i3++] = o3 >>> 16 & 31, n3[i3++] = o3 >>> 21 & 31, n3[i3++] = o3 >>> 26 & 31, n3[i3++] = (o3 >>> 31 | (s3 & 15) << 1) & 31, n3[i3++] = s3 >>> 4 & 31, n3[i3++] = s3 >>> 9 & 31, n3[i3++] = s3 >>> 14 & 31, n3[i3++] = s3 >>> 19 & 31, n3[i3++] = s3 >>> 24 & 31, n3[i3++] = (s3 >>> 29 | (c3 & 3) << 3) & 31, n3[i3++] = c3 >>> 2 & 31, n3[i3++] = c3 >>> 7 & 31, n3[i3++] = c3 >>> 12 & 31, n3[i3++] = c3 >>> 17 & 31, n3[i3++] = c3 >>> 22 & 31, n3[i3++] = c3 >>> 27 & 31;
    }
  }
  function Qf(e3, t3, n3, r3) {
    let i3 = r3, a3 = t3;
    for (let t5 = 0; t5 < 8; t5++) {
      let t6 = e3[a3++] >>> 0, r4 = e3[a3++] >>> 0, o3 = e3[a3++] >>> 0, s3 = e3[a3++] >>> 0, c3 = e3[a3++] >>> 0, l3 = e3[a3++] >>> 0;
      n3[i3++] = t6 >>> 0 & 63, n3[i3++] = t6 >>> 6 & 63, n3[i3++] = t6 >>> 12 & 63, n3[i3++] = t6 >>> 18 & 63, n3[i3++] = t6 >>> 24 & 63, n3[i3++] = (t6 >>> 30 | (r4 & 15) << 2) & 63, n3[i3++] = r4 >>> 4 & 63, n3[i3++] = r4 >>> 10 & 63, n3[i3++] = r4 >>> 16 & 63, n3[i3++] = r4 >>> 22 & 63, n3[i3++] = (r4 >>> 28 | (o3 & 3) << 4) & 63, n3[i3++] = o3 >>> 2 & 63, n3[i3++] = o3 >>> 8 & 63, n3[i3++] = o3 >>> 14 & 63, n3[i3++] = o3 >>> 20 & 63, n3[i3++] = o3 >>> 26 & 63, n3[i3++] = s3 >>> 0 & 63, n3[i3++] = s3 >>> 6 & 63, n3[i3++] = s3 >>> 12 & 63, n3[i3++] = s3 >>> 18 & 63, n3[i3++] = s3 >>> 24 & 63, n3[i3++] = (s3 >>> 30 | (c3 & 15) << 2) & 63, n3[i3++] = c3 >>> 4 & 63, n3[i3++] = c3 >>> 10 & 63, n3[i3++] = c3 >>> 16 & 63, n3[i3++] = c3 >>> 22 & 63, n3[i3++] = (c3 >>> 28 | (l3 & 3) << 4) & 63, n3[i3++] = l3 >>> 2 & 63, n3[i3++] = l3 >>> 8 & 63, n3[i3++] = l3 >>> 14 & 63, n3[i3++] = l3 >>> 20 & 63, n3[i3++] = l3 >>> 26 & 63;
    }
  }
  function $f(e3, t3, n3, r3) {
    let i3 = r3, a3 = t3;
    for (let t5 = 0; t5 < 8; t5++) {
      let t6 = e3[a3++] >>> 0, r4 = e3[a3++] >>> 0, o3 = e3[a3++] >>> 0, s3 = e3[a3++] >>> 0, c3 = e3[a3++] >>> 0, l3 = e3[a3++] >>> 0, u = e3[a3++] >>> 0;
      n3[i3++] = t6 >>> 0 & 127, n3[i3++] = t6 >>> 7 & 127, n3[i3++] = t6 >>> 14 & 127, n3[i3++] = t6 >>> 21 & 127, n3[i3++] = (t6 >>> 28 | (r4 & 7) << 4) & 127, n3[i3++] = r4 >>> 3 & 127, n3[i3++] = r4 >>> 10 & 127, n3[i3++] = r4 >>> 17 & 127, n3[i3++] = r4 >>> 24 & 127, n3[i3++] = (r4 >>> 31 | (o3 & 63) << 1) & 127, n3[i3++] = o3 >>> 6 & 127, n3[i3++] = o3 >>> 13 & 127, n3[i3++] = o3 >>> 20 & 127, n3[i3++] = (o3 >>> 27 | (s3 & 3) << 5) & 127, n3[i3++] = s3 >>> 2 & 127, n3[i3++] = s3 >>> 9 & 127, n3[i3++] = s3 >>> 16 & 127, n3[i3++] = s3 >>> 23 & 127, n3[i3++] = (s3 >>> 30 | (c3 & 31) << 2) & 127, n3[i3++] = c3 >>> 5 & 127, n3[i3++] = c3 >>> 12 & 127, n3[i3++] = c3 >>> 19 & 127, n3[i3++] = (c3 >>> 26 | (l3 & 1) << 6) & 127, n3[i3++] = l3 >>> 1 & 127, n3[i3++] = l3 >>> 8 & 127, n3[i3++] = l3 >>> 15 & 127, n3[i3++] = l3 >>> 22 & 127, n3[i3++] = (l3 >>> 29 | (u & 15) << 3) & 127, n3[i3++] = u >>> 4 & 127, n3[i3++] = u >>> 11 & 127, n3[i3++] = u >>> 18 & 127, n3[i3++] = u >>> 25 & 127;
    }
  }
  function ep(e3, t3, n3, r3) {
    let i3 = r3, a3 = t3;
    for (let t5 = 0; t5 < 8; t5++) {
      let t6 = e3[a3++] >>> 0, r4 = e3[a3++] >>> 0, o3 = e3[a3++] >>> 0, s3 = e3[a3++] >>> 0, c3 = e3[a3++] >>> 0, l3 = e3[a3++] >>> 0, u = e3[a3++] >>> 0, d3 = e3[a3++] >>> 0;
      n3[i3++] = t6 >>> 0 & 255, n3[i3++] = t6 >>> 8 & 255, n3[i3++] = t6 >>> 16 & 255, n3[i3++] = t6 >>> 24 & 255, n3[i3++] = r4 >>> 0 & 255, n3[i3++] = r4 >>> 8 & 255, n3[i3++] = r4 >>> 16 & 255, n3[i3++] = r4 >>> 24 & 255, n3[i3++] = o3 >>> 0 & 255, n3[i3++] = o3 >>> 8 & 255, n3[i3++] = o3 >>> 16 & 255, n3[i3++] = o3 >>> 24 & 255, n3[i3++] = s3 >>> 0 & 255, n3[i3++] = s3 >>> 8 & 255, n3[i3++] = s3 >>> 16 & 255, n3[i3++] = s3 >>> 24 & 255, n3[i3++] = c3 >>> 0 & 255, n3[i3++] = c3 >>> 8 & 255, n3[i3++] = c3 >>> 16 & 255, n3[i3++] = c3 >>> 24 & 255, n3[i3++] = l3 >>> 0 & 255, n3[i3++] = l3 >>> 8 & 255, n3[i3++] = l3 >>> 16 & 255, n3[i3++] = l3 >>> 24 & 255, n3[i3++] = u >>> 0 & 255, n3[i3++] = u >>> 8 & 255, n3[i3++] = u >>> 16 & 255, n3[i3++] = u >>> 24 & 255, n3[i3++] = d3 >>> 0 & 255, n3[i3++] = d3 >>> 8 & 255, n3[i3++] = d3 >>> 16 & 255, n3[i3++] = d3 >>> 24 & 255;
    }
  }
  function tp(e3, t3, n3, r3) {
    let i3 = r3, a3 = t3;
    for (let t5 = 0; t5 < 128; t5++) {
      let t6 = e3[a3++] >>> 0;
      n3[i3++] = t6 & 65535, n3[i3++] = t6 >>> 16 & 65535;
    }
  }
  function np(e3, t3, n3, r3, i3) {
    let a3 = kf[i3] >>> 0, o3 = t3, s3 = 0, c3 = e3[o3] >>> 0, l3 = r3;
    for (let t5 = 0; t5 < 8; t5++) {
      for (let t6 = 0; t6 < 32; t6++) if (s3 + i3 <= 32) {
        let r4 = c3 >>> s3 & a3;
        n3[l3 + t6] = r4 | 0, s3 += i3, s3 === 32 && (s3 = 0, o3++, t6 !== 31 && (c3 = e3[o3] >>> 0));
      } else {
        let r4 = 32 - s3, u = c3 >>> s3;
        o3++, c3 = e3[o3] >>> 0;
        let d3 = i3 - r4, f3 = -1 >>> 32 - d3 >>> 0, p3 = (u | (c3 & f3) << r4) & a3;
        n3[l3 + t6] = p3 | 0, s3 = d3;
      }
      l3 += 32, s3 = 0, t5 < 7 && (c3 = e3[o3] >>> 0);
    }
  }
  const rp = Nf(Af), ip = 3 * rp / 256 + rp | 0, ap = 1024;
  function op() {
    let e3 = new Uint8Array(ip);
    return { dataToBePacked: Array(33), dataPointers: /* @__PURE__ */ new Int32Array(33), byteContainer: e3, byteContainerI32: new Int32Array(e3.buffer, e3.byteOffset, e3.byteLength >>> 2), exceptionSizes: /* @__PURE__ */ new Int32Array(33) };
  }
  function sp(e3 = 16) {
    if (e3 < 0) throw RangeError(`initialEncodedWordCapacity must be >= 0, got ${e3}`);
    let t3 = Math.max(16, e3 | 0);
    return { encodedWords: new Uint32Array(t3), decoderWorkspace: op() };
  }
  function cp(e3, t3) {
    if (t3 <= e3.encodedWords.length) return e3.encodedWords;
    let n3 = new Uint32Array(Math.max(16, t3 * 2));
    return e3.encodedWords = n3, n3;
  }
  function lp(e3, t3, n3, r3) {
    r3.byteContainer.length < n3 && (r3.byteContainer = new Uint8Array(n3 * 2), r3.byteContainerI32 = void 0);
    let i3 = r3.byteContainer, a3 = n3 >>> 2;
    if (i3.byteOffset & 3) for (let n4 = 0; n4 < a3; n4 = n4 + 1 | 0) {
      let r4 = e3[t3 + n4 | 0] | 0, a4 = n4 << 2;
      i3[a4] = r4 & 255, i3[a4 + 1 | 0] = r4 >>> 8 & 255, i3[a4 + 2 | 0] = r4 >>> 16 & 255, i3[a4 + 3 | 0] = r4 >>> 24 & 255;
    }
    else {
      let n4 = r3.byteContainerI32;
      (!n4 || n4.buffer !== i3.buffer || n4.byteOffset !== i3.byteOffset || n4.length < a3) && (n4 = r3.byteContainerI32 = new Int32Array(i3.buffer, i3.byteOffset, i3.byteLength >>> 2)), n4.set(e3.subarray(t3, t3 + a3));
    }
    let o3 = n3 & 3;
    if (o3 > 0) {
      let n4 = e3[t3 + a3 | 0] | 0, r4 = a3 << 2;
      for (let e5 = 0; e5 < o3; e5 = e5 + 1 | 0) i3[r4 + e5 | 0] = n4 >>> (e5 << 3) & 255;
    }
    return i3;
  }
  function up(e3, t3, n3) {
    let r3 = e3[t3++] | 0, i3 = n3.dataToBePacked;
    n3.exceptionSizes.fill(0);
    for (let a3 = 2; a3 <= 32; a3 = a3 + 1 | 0) {
      if (!(r3 >>> a3 - 1 & 1)) continue;
      if (t3 >= e3.length) throw Error(`FastPFOR decode: truncated exception stream header (bitWidth=${a3}, streamWordIndex=${t3}, needWords=1, availableWords=${e3.length - t3}, encodedWords=${e3.length})`);
      let o3 = e3[t3++] >>> 0, s3 = Mf(o3), c3 = Math.ceil(o3 * a3 / 32);
      if (t3 + c3 > e3.length) throw Error(`FastPFOR decode: truncated exception stream (bitWidth=${a3}, size=${o3}, streamWordIndex=${t3}, needWords=${c3}, availableWords=${e3.length - t3}, encodedWords=${e3.length})`);
      if (o3 > rp) throw Error(`FastPFOR decode: exception stream of ${o3} values for bitWidth=${a3} exceeds the page size ${rp}`);
      let l3 = i3[a3];
      (!l3 || l3.length < s3) && (l3 = i3[a3] = new Uint32Array(s3));
      let u = 0;
      for (; u < o3; u = u + 32 | 0) bp(e3, t3, l3, u, a3), t3 = t3 + a3 | 0;
      let d3 = u - o3 | 0;
      t3 = t3 - (d3 * a3 >>> 5) | 0, n3.exceptionSizes[a3] = o3;
    }
    return t3;
  }
  function dp(e3, t3, n3, r3, i3) {
    switch (i3) {
      case 1:
        qf(e3, t3, n3, r3);
        break;
      case 2:
        Jf(e3, t3, n3, r3);
        break;
      case 3:
        Yf(e3, t3, n3, r3);
        break;
      case 4:
        Xf(e3, t3, n3, r3);
        break;
      case 5:
        Zf(e3, t3, n3, r3);
        break;
      case 6:
        Qf(e3, t3, n3, r3);
        break;
      case 7:
        $f(e3, t3, n3, r3);
        break;
      case 8:
        ep(e3, t3, n3, r3);
        break;
      case 16:
        tp(e3, t3, n3, r3);
        break;
      default:
        np(e3, t3, n3, r3, i3);
    }
    return t3 + (i3 << 3) | 0;
  }
  function fp(e3, t3, n3, r3) {
    if (n3 + 2 > t3) throw Error(`FastPFOR decode: byteContainer underflow at block=${r3} (need 2 bytes for [bitWidth, exceptionCount], bytePos=${n3}, byteSize=${t3})`);
    let i3 = e3[n3++], a3 = e3[n3++];
    if (i3 > 32) throw Error(`FastPFOR decode: invalid bitWidth=${i3} at block=${r3} (expected 0..32). This likely indicates corrupted or truncated input.`);
    return { bitWidth: i3, exceptionCount: a3, bytePosIn: n3 };
  }
  function pp(e3, t3, n3, r3, i3, a3) {
    if (n3 + 1 > t3) throw Error(`FastPFOR decode: exception header underflow at block=${a3} (need 1 byte for maxBits, bytePos=${n3}, byteSize=${t3})`);
    let o3 = e3[n3++];
    if (o3 < r3 || o3 > 32) throw Error(`FastPFOR decode: invalid maxBits=${o3} at block=${a3} (bitWidth=${r3}, expected ${r3}..32)`);
    let s3 = o3 - r3 | 0;
    if (s3 < 1 || s3 > 32) throw Error(`FastPFOR decode: invalid exceptionBitWidth=${s3} at block=${a3} (bitWidth=${r3}, maxBits=${o3})`);
    if (n3 + i3 > t3) throw Error(`FastPFOR decode: exception positions underflow at block=${a3} (need=${i3}, have=${t3 - n3})`);
    return { maxBits: o3, exceptionBitWidth: s3, bytePosIn: n3 };
  }
  function mp(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
    let { maxBits: l3, exceptionBitWidth: u, bytePosIn: d3 } = pp(i3, a3, o3, n3, r3, c3);
    if (o3 = d3, u === 1) {
      let a4 = 1 << n3;
      for (let n4 = 0; n4 < r3; n4 = n4 + 1 | 0) {
        let n5 = i3[o3++];
        e3[n5 + t3 | 0] |= a4;
      }
      return o3;
    }
    let f3 = s3.dataToBePacked[u];
    if (!f3) throw Error(`FastPFOR decode: missing exception stream for exceptionBitWidth=${u} (bitWidth=${n3}, maxBits=${l3}) at block ${c3}`);
    let p3 = s3.dataPointers, m3 = p3[u] | 0, h3 = s3.exceptionSizes[u] | 0;
    if (m3 + r3 > h3) throw Error(`FastPFOR decode: exception stream overflow for exceptionBitWidth=${u} (ptr=${m3}, need ${r3}, size=${h3}) at block ${c3}`);
    for (let a4 = 0; a4 < r3; a4 = a4 + 1 | 0) {
      let r4 = i3[o3++], a5 = f3[m3++] | 0;
      e3[r4 + t3 | 0] |= a5 << n3;
    }
    return p3[u] = m3, o3;
  }
  function hp(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3) {
    let u = n3 | 0, d3 = 0;
    for (let t5 = 0; t5 < o3; t5 = t5 + 1 | 0) {
      let n4 = fp(s3, c3, d3, t5);
      d3 = n4.bytePosIn;
      let r4 = n4.bitWidth, o4 = n4.exceptionCount, f3 = a3 + t5 * 256 | 0;
      switch (r4) {
        case 0:
          i3.fill(0, f3, f3 + 256);
          break;
        case 32:
          for (let t6 = 0; t6 < 256; t6 = t6 + 1 | 0) i3[f3 + t6 | 0] = e3[u + t6 | 0] | 0;
          u = u + 256 | 0;
          break;
        default:
          u = dp(e3, u, i3, f3, r4);
      }
      o4 > 0 && (d3 = mp(i3, f3, r4, o4, s3, c3, d3, l3, t5));
    }
    if (u !== r3) throw Error(`FastPFOR decode: packed region mismatch (pageStart=${t3}, packedStart=${n3}, consumedPackedEnd=${u}, expectedPackedEnd=${r3}, packedWords=${r3 - n3}, encoded.length=${e3.length})`);
  }
  function gp(e3, t3, n3, r3, i3, a3) {
    let o3 = n3 | 0, s3 = e3[o3] | 0;
    if (s3 <= 0 || o3 + s3 > e3.length - 1) throw Error(`FastPFOR decode: invalid whereMeta=${s3} at pageStart=${o3} (expected > 0 and pageStart+whereMeta < encoded.length=${e3.length})`);
    let c3 = o3 + 1 | 0, l3 = o3 + s3 | 0, u = e3[l3] >>> 0, d3 = Math.ceil(u / 4), f3 = l3 + 1, p3 = f3 + d3;
    if (p3 >= e3.length) throw Error(`FastPFOR decode: invalid byteSize=${u} (metaInts=${d3}, pageStart=${o3}, packedEnd=${l3}, byteContainerStart=${f3}) causes bitmapPos=${p3} out of bounds (encoded.length=${e3.length})`);
    let m3 = lp(e3, f3, u, a3), h3 = u, g3 = up(e3, p3, a3);
    return a3.dataPointers.fill(0), hp(e3, o3, c3, l3, t3, r3 | 0, i3 / 256 | 0, m3, h3, a3), g3;
  }
  function _p(e3, t3, n3, r3, i3, a3) {
    let o3 = r3 + jf(i3, 256), s3 = r3, c3 = n3;
    for (; s3 !== o3; ) {
      let n4 = Math.min(rp, o3 - s3);
      c3 = gp(e3, t3, c3, s3, n4, a3), s3 = s3 + n4 | 0;
    }
    return c3;
  }
  function vp(e3, t3, n3, r3, i3, a3) {
    let o3 = t3 + n3, s3 = 0, c3 = 0, l3 = 0;
    for (let n4 = t3; n4 < o3; n4++) {
      let t5 = e3[n4];
      for (let e5 = 0; e5 < 32; e5 += 8) {
        let u = t5 >>> e5 & 255;
        if (c3 |= (u & 127) << l3, u & 128) s3 < a3 && (r3[i3 + s3] = c3), s3++, c3 = 0, l3 = 0;
        else if (l3 += 7, l3 > 28) throw Error(`FastPFOR VByte: unterminated value (expected MSB=1 terminator within 5 bytes; shift=${l3}, partial=${c3}, decoded=${s3}/${a3}, inPos=${n4}, inEnd=${o3})`);
      }
    }
    if (s3 !== a3) throw Error(`FastPFOR VByte: the tail holds ${s3} values, expected ${a3} (vbyteStart=${t3}, vbyteEnd=${o3})`);
  }
  function yp(e3, t3, n3) {
    if (t3 > e3.length * ap) throw Error(`FastPFOR decode: ${e3.length} words cannot hold ${t3} values (at most ${ap} per word)`);
    let r3 = new Uint32Array(t3);
    if (e3.length === 0) return r3;
    let i3 = n3 ?? op(), a3 = e3[0] >>> 0, o3 = jf(t3, 256);
    if (a3 !== o3) throw Error(`FastPFOR decode: invalid alignedLength=${a3} (expected ${o3} for ${t3} values in blocks of 256)`);
    let s3 = 1;
    return a3 > 0 && (s3 = _p(e3, r3, s3, 0, a3, i3)), vp(e3, s3, e3.length - s3, r3, a3, t3 - a3), r3;
  }
  function bp(e3, t3, n3, r3, i3) {
    switch (i3) {
      case 2:
        Ff(e3, t3, n3, r3);
        return;
      case 3:
        If(e3, t3, n3, r3);
        return;
      case 4:
        Lf(e3, t3, n3, r3);
        return;
      case 5:
        Rf(e3, t3, n3, r3);
        return;
      case 6:
        zf(e3, t3, n3, r3);
        return;
      case 7:
        Bf(e3, t3, n3, r3);
        return;
      case 8:
        Vf(e3, t3, n3, r3);
        return;
      case 9:
        Hf(e3, t3, n3, r3);
        return;
      case 10:
        Uf(e3, t3, n3, r3);
        return;
      case 11:
        Wf(e3, t3, n3, r3);
        return;
      case 12:
        Gf(e3, t3, n3, r3);
        return;
      case 16:
        Kf(e3, t3, n3, r3);
        return;
      case 32:
        for (let i4 = 0; i4 < 32; i4 = i4 + 1 | 0) n3[r3 + i4 | 0] = e3[t3 + i4 | 0] | 0;
        return;
    }
    let a3 = kf[i3] >>> 0, o3 = t3, s3 = 0, c3 = e3[o3] >>> 0;
    for (let t5 = 0; t5 < 32; t5++) if (s3 + i3 <= 32) {
      let l3 = c3 >>> s3 & a3;
      n3[r3 + t5] = l3 | 0, s3 += i3, s3 === 32 && (s3 = 0, o3++, t5 !== 31 && (c3 = e3[o3] >>> 0));
    } else {
      let l3 = 32 - s3, u = c3 >>> s3;
      o3++, c3 = e3[o3] >>> 0;
      let d3 = kf[i3 - l3] >>> 0, f3 = (u | (c3 & d3) << l3) & a3;
      n3[r3 + t5] = f3 | 0, s3 = i3 - l3;
    }
  }
  function xp(e3, t3, n3, r3) {
    if (t3 < 0 || n3 < 0 || t3 + n3 > e3.length) throw RangeError(`decodeBigEndianInt32sInto: out of bounds (offset=${t3}, byteLength=${n3}, bytes.length=${e3.length})`);
    let i3 = Math.floor(n3 / 4), a3 = n3 % 4 != 0, o3 = a3 ? i3 + 1 : i3;
    if (r3.length < o3) throw RangeError(`decodeBigEndianInt32sInto: out.length=${r3.length} < ${o3}`);
    if (i3 > 0) {
      let n4 = e3.byteOffset + t3;
      if (n4 & 3) for (let n5 = 0; n5 < i3; n5++) {
        let i4 = t3 + n5 * 4;
        r3[n5] = e3[i4] << 24 | e3[i4 + 1] << 16 | e3[i4 + 2] << 8 | e3[i4 + 3];
      }
      else {
        let t5 = new Uint32Array(e3.buffer, n4, i3);
        for (let e5 = 0; e5 < i3; e5++) r3[e5] = Pf(t5[e5]) | 0;
      }
    }
    if (a3) {
      let a4 = t3 + i3 * 4, o4 = n3 - i3 * 4, s3 = 0;
      for (let t5 = 0; t5 < o4; t5++) s3 |= e3[a4 + t5] << 24 - t5 * 8;
      r3[i3] = s3 | 0;
    }
    return o3;
  }
  function Sp(e3, t3, n3, r3) {
    return wp(e3, n3, r3.get()), Cp(e3, t3, n3, r3, sp(n3 >>> 2));
  }
  function Cp(e3, t3, n3, r3, i3) {
    let a3 = r3.get();
    if (wp(e3, n3, a3), t3 === 0 && n3 !== 0) throw Error(`FastPFOR: expected no values, but encodedByteLength=${n3} at offset=${a3}`);
    let o3 = n3 >>> 2, s3 = cp(i3, o3);
    xp(e3, a3, n3, s3);
    let c3 = yp(s3.subarray(0, o3), t3, i3.decoderWorkspace);
    return r3.add(n3), c3;
  }
  function wp(e3, t3, n3) {
    if (t3 & 3) throw Error(`FastPFOR: invalid encodedByteLength=${t3} at offset=${n3} (encodedBytes.length=${e3.length}; expected a multiple of 4 bytes for an int32 big-endian word stream)`);
    if (t3 > e3.length - n3) throw Error(`FastPFOR: encodedByteLength=${t3} at offset=${n3} runs past the end of encodedBytes (length=${e3.length})`);
  }
  function Tp(e3, t3, n3, r3, i3) {
    return Bp(Op(e3, t3, n3), n3, r3, i3);
  }
  function Ep(e3, t3, n3, r3, i3) {
    return Vp(Op(e3, t3, n3), n3, r3, i3);
  }
  function Dp(e3, t3, n3) {
    return Gp(Op(e3, t3, n3), n3);
  }
  function Op(e3, t3, n3) {
    let r3 = n3.physicalLevelTechnique;
    switch (r3) {
      case `FAST_PFOR`:
        return Sp(e3, n3.numValues, n3.byteLength, t3);
      case `VARINT`:
        return Td(e3, t3, n3.numValues);
      case `NONE`:
        return qd(e3, t3, n3.numValues);
      default:
        throw Error(`Specified physicalLevelTechnique ${r3} is not supported (yet).`);
    }
  }
  function kp(e3, t3, n3) {
    let r3 = n3.physicalLevelTechnique;
    switch (r3) {
      case `VARINT`:
        return Ed(e3, t3, n3.numValues);
      case `NONE`:
        return Jd(e3, t3, n3.numValues);
      default:
        throw Error(`Specified physicalLevelTechnique ${r3} is not supported (yet).`);
    }
  }
  function Ap(e3, t3, n3) {
    let r3 = Op(e3, t3, n3);
    return r3.length === 1 ? Z(r3[0]) : Cf(r3);
  }
  function jp(e3, t3, n3) {
    let r3 = Op(e3, t3, n3);
    return r3.length === 1 ? n3.logicalLevelTechnique1 === `DELTA` ? Z(r3[0]) : r3[0] : Sf(r3);
  }
  function Mp(e3, t3, n3) {
    return wf(Op(e3, t3, n3));
  }
  function Np(e3, t3, n3) {
    return Df(Ed(e3, t3, n3.numValues));
  }
  function Pp(e3, t3, n3, r3) {
    return Hp(kp(e3, t3, n3), n3, r3);
  }
  function Fp(e3, t3, n3, r3) {
    return Up(kp(e3, t3, n3), n3, r3);
  }
  function Ip(e3, t3, n3, r3) {
    let i3 = Lp(e3, t3, n3, false);
    return r3 ? Bd(i3, r3, 0) : i3;
  }
  function Lp(e3, t3, n3, r3) {
    if (n3.physicalLevelTechnique === `VARINT`) return Wp(Od(e3, t3, n3.numValues), n3, r3);
    let i3 = kp(e3, t3, n3), a3 = Up(i3, n3);
    return Float64Array.from(a3, Number);
  }
  function Rp(e3, t3, n3) {
    let r3 = kp(e3, t3, n3);
    return r3.length === 1 ? bd(r3[0]) : Ef(r3);
  }
  function zp(e3, t3, n3) {
    let r3 = kp(e3, t3, n3);
    return r3.length === 1 ? n3.logicalLevelTechnique1 === `DELTA` ? bd(r3[0]) : r3[0] : Tf(r3);
  }
  function Bp(e3, t3, n3, r3) {
    let i3;
    switch (t3.logicalLevelTechnique1) {
      case `DELTA`:
        if (t3.logicalLevelTechnique2 === `RLE`) {
          let n4 = t3;
          if (!r3) return sf(e3, n4.runs, n4.numRleValues);
          e3 = gf(e3, n4.runs, n4.numRleValues), i3 = Qd(e3);
        } else i3 = Qd(e3);
        break;
      case `RLE`:
        i3 = yf(e3, t3.runs, t3.numRleValues);
        break;
      case `MORTON`:
        tf(e3), i3 = new Int32Array(e3);
        break;
      case `COMPONENTWISE_DELTA`:
        i3 = df(e3);
        break;
      case `NONE`:
        i3 = Sd(e3);
        break;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t3.logicalLevelTechnique1}`);
    }
    return r3 ? Bd(i3, r3, 0) : i3;
  }
  function Vp(e3, t3, n3, r3) {
    let i3;
    switch (t3.logicalLevelTechnique1) {
      case `DELTA`:
        if (t3.logicalLevelTechnique2 === `RLE`) {
          let n4 = t3;
          i3 = lf(gf(e3, n4.runs, n4.numRleValues));
        } else i3 = lf(e3);
        break;
      case `RLE`:
        i3 = gf(e3, t3.runs, t3.numRleValues);
        break;
      case `MORTON`:
        tf(e3), i3 = e3;
        break;
      case `COMPONENTWISE_DELTA`:
        i3 = mf(e3);
        break;
      case `NONE`:
        i3 = e3;
        break;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t3.logicalLevelTechnique1}`);
    }
    return r3 ? Bd(i3, r3, 0) : i3;
  }
  function Hp(e3, t3, n3) {
    let r3;
    switch (t3.logicalLevelTechnique1) {
      case `DELTA`:
        if (t3.logicalLevelTechnique2 === `RLE`) {
          let i3 = t3;
          if (!n3) return cf(e3, i3.runs, i3.numRleValues);
          e3 = _f(e3, i3.runs, i3.numRleValues), r3 = $d(e3);
        } else r3 = $d(e3);
        break;
      case `RLE`:
        r3 = bf(e3, t3.runs, t3.numRleValues);
        break;
      case `NONE`:
        r3 = Cd(e3);
        break;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t3.logicalLevelTechnique1}`);
    }
    return n3 ? Bd(r3, n3, 0n) : r3;
  }
  function Up(e3, t3, n3) {
    let r3;
    switch (t3.logicalLevelTechnique1) {
      case `DELTA`:
        if (t3.logicalLevelTechnique2 === `RLE`) {
          let n4 = t3;
          r3 = uf(_f(e3, n4.runs, n4.numRleValues));
        } else r3 = uf(e3);
        break;
      case `RLE`:
        r3 = _f(e3, t3.runs, t3.numRleValues);
        break;
      case `NONE`:
        r3 = e3;
        break;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t3.logicalLevelTechnique1}`);
    }
    return n3 ? Bd(r3, n3, 0n) : r3;
  }
  function Wp(e3, t3, n3) {
    switch (t3.logicalLevelTechnique1) {
      case `DELTA`:
        if (t3.logicalLevelTechnique2 === `RLE`) {
          let n4 = t3;
          e3 = vf(e3, n4.runs, n4.numRleValues);
        }
        return ef(e3), e3;
      case `RLE`:
        return Jp(e3, t3, n3);
      case `NONE`:
        return e3;
      default:
        throw Error(`The specified Logical level technique is not supported: ${t3.logicalLevelTechnique1}`);
    }
  }
  function Gp(e3, t3) {
    if (t3.logicalLevelTechnique1 === `DELTA` && t3.logicalLevelTechnique2 === `NONE`) return rf(e3);
    if (t3.logicalLevelTechnique1 === `RLE` && t3.logicalLevelTechnique2 === `NONE`) {
      let n3 = t3;
      return of(e3, n3.runs, n3.numRleValues);
    }
    if (t3.logicalLevelTechnique1 === `NONE` && t3.logicalLevelTechnique2 === `NONE`) {
      nf(e3);
      let n3 = new Uint32Array(t3.numValues + 1);
      return n3[0] = 0, n3.set(e3, 1), n3;
    }
    if (t3.logicalLevelTechnique1 === `DELTA` && t3.logicalLevelTechnique2 === `RLE`) {
      let n3 = t3, r3 = af(e3, n3.runs, n3.numRleValues);
      return tf(r3), new Uint32Array(r3);
    }
    throw Error(`Only delta encoding is supported for transforming length to offset streams yet.`);
  }
  function Kp(e3, t3, n3, r3, i3 = `int32`) {
    let a3 = e3.logicalLevelTechnique1;
    if (a3 === `RLE`) return +(e3.runs === 1);
    if (a3 !== `DELTA` || e3.logicalLevelTechnique2 !== `RLE`) return +(e3.numValues === 1);
    let o3 = t3 instanceof zd ? t3.size() : t3, s3 = e3;
    if (s3.numRleValues !== o3) return 0;
    if (s3.runs === 1) return 2;
    if (s3.runs !== 2) return +(e3.numValues === 1);
    let c3 = r3.get();
    if (e3.physicalLevelTechnique === `VARINT`) return qp(n3, r3, i3) ? 2 : +(e3.numValues === 1);
    let l3 = Op(n3, r3, e3);
    return r3.set(c3), l3[2] === 2 && l3[3] === 2 ? 2 : +(e3.numValues === 1);
  }
  function qp(e3, t3, n3) {
    let r3 = new yd(t3.get());
    if (n3 === `int64`) {
      let t5 = Ed(e3, r3, 4);
      return t5[2] === 2n && t5[3] === 2n;
    }
    let i3 = Td(e3, r3, 4);
    return i3[2] === 2 && i3[3] === 2;
  }
  function Jp(e3, t3, n3) {
    return n3 ? xf(e3, t3.runs, t3.numRleValues) : vf(e3, t3.runs, t3.numRleValues);
  }
  var Yp = class extends cd {
    getValueFromBuffer(e3) {
      return this.dataBuffer[e3];
    }
  }, Xp = class extends dd {
    constructor(e3, t3, n3, r3, i3) {
      super(e3, i3 ? BigInt64Array.of(t3) : BigUint64Array.of(t3), n3, r3);
    }
    getValueFromBuffer(e3) {
      return this.dataBuffer[0] + BigInt(e3) * this.delta;
    }
  };
  function Zp(e3, t3, n3) {
    return { x: Qp(e3, t3) - n3, y: Qp(e3 >> 1, t3) - n3 };
  }
  function Qp(e3, t3) {
    let n3 = 0;
    for (let r3 = 0; r3 < t3; r3++) n3 |= (e3 & 1 << 2 * r3) >> r3;
    return n3;
  }
  let $p = /* @__PURE__ */ (function(e3) {
    return e3[e3.POINT = 0] = `POINT`, e3[e3.LINESTRING = 1] = `LINESTRING`, e3[e3.POLYGON = 2] = `POLYGON`, e3[e3.MULTIPOINT = 3] = `MULTIPOINT`, e3[e3.MULTILINESTRING = 4] = `MULTILINESTRING`, e3[e3.MULTIPOLYGON = 5] = `MULTIPOLYGON`, e3;
  })({});
  const em = /* @__PURE__ */ new Int32Array();
  function tm(e3, t3, n3) {
    if (e3 === void 0 || t3 >= e3.length) throw Error(`Invalid geometry: the ${n3} offsets have no entry ${t3}`);
    let r3 = e3[t3] - e3[t3 - 1];
    if (r3 < 0) throw Error(`Invalid geometry: the ${n3} offsets decrease at entry ${t3}`);
    return r3;
  }
  function nm(e3, t3, n3, r3) {
    if (e3 + t3 > n3) throw Error(`Invalid geometry: ${t3} ${r3} needed from index ${e3}, but there are only ${n3}`);
  }
  function rm(e3) {
    let t3 = Array(e3.numGeometries), n3 = 1, r3 = 1, i3 = 1, a3 = 0, o3 = 0, s3 = 0, c3 = e3.mortonSettings, u = e3.topologyVector, d3 = u.geometryOffsets, f3 = u.partOffsets, p3 = u.ringOffsets, m3 = e3.vertexOffsets, h3 = !m3 || m3.length === 0, g3 = e3.containsPolygonGeometry(), _3 = e3.vertexBuffer ?? em;
    for (let u3 = 0; u3 < e3.numGeometries; u3++) {
      let v3 = e3.geometryType(u3);
      switch (v3) {
        case 0:
          {
            let u4, g4;
            if (h3) nm(o3, 2, _3.length, `vertex coordinates`), u4 = _3[o3++], g4 = _3[o3++];
            else if (e3.vertexBufferType === 0) {
              nm(s3, 1, m3.length, `vertex offsets`);
              let e5 = m3[s3++];
              nm(e5, 1, _3.length, `Morton vertices`);
              let t5 = Zp(_3[e5], c3.numBits, c3.coordinateShift);
              u4 = t5.x, g4 = t5.y;
            } else {
              nm(s3, 1, m3.length, `vertex offsets`);
              let e5 = m3[s3++] * 2;
              nm(e5, 2, _3.length, `vertex coordinates`), u4 = _3[e5], g4 = _3[e5 + 1];
            }
            t3[a3++] = [[new l(u4, g4)]], d3 && i3++, f3 && n3++, p3 && r3++;
          }
          break;
        case 3:
          {
            let u4 = tm(d3, i3, `geometry`);
            i3++;
            let f4;
            if (h3) {
              nm(o3, u4 * 2, _3.length, `vertex coordinates`), f4 = Array(u4);
              for (let e5 = 0; e5 < u4; e5++) {
                let t5 = _3[o3++], n4 = _3[o3++];
                f4[e5] = new l(t5, n4);
              }
            } else f4 = im(e3.vertexBufferType, _3, m3, s3, u4, false, c3), s3 += u4;
            t3[a3++] = f4.map((e5) => [e5]), n3 += u4, r3 += u4;
          }
          break;
        case 1:
          {
            let l3;
            g3 ? (l3 = tm(p3, r3, `ring`), r3++) : l3 = tm(f3, n3, `part`), n3++;
            let u4;
            h3 ? (u4 = am(_3, o3, l3, false), o3 += l3 * 2) : (u4 = im(e3.vertexBufferType, _3, m3, s3, l3, false, c3), s3 += l3), t3[a3++] = [u4], d3 && i3++;
          }
          break;
        case 2:
          {
            let l3 = tm(f3, n3, `part`);
            if (l3 === 0) throw Error(`Invalid geometry: a polygon has no rings`);
            n3++;
            let u4 = [], g4, v4 = tm(p3, r3, `ring`);
            if (r3++, h3) {
              g4 = am(_3, o3, v4, true), o3 += v4 * 2;
              for (let e5 = 0; e5 < l3 - 1; e5++) v4 = tm(p3, r3, `ring`), r3++, u4[e5] = am(_3, o3, v4, true), o3 += v4 * 2;
            } else {
              g4 = im(e3.vertexBufferType, _3, m3, s3, v4, true, c3), s3 += v4;
              for (let t5 = 0; t5 < l3 - 1; t5++) v4 = tm(p3, r3, `ring`), r3++, u4[t5] = im(e3.vertexBufferType, _3, m3, s3, v4, true, c3), s3 += v4;
            }
            t3[a3++] = [g4].concat(u4), d3 && i3++;
          }
          break;
        case 4:
          {
            let l3 = tm(d3, i3, `geometry`);
            i3++;
            let u4 = [];
            for (let t5 = 0; t5 < l3; t5++) {
              let i4;
              if (g3 ? (i4 = tm(p3, r3, `ring`), r3++) : i4 = tm(f3, n3, `part`), n3++, h3) u4[t5] = am(_3, o3, i4, false), o3 += i4 * 2;
              else {
                let n4 = im(e3.vertexBufferType, _3, m3, s3, i4, false, c3);
                u4[t5] = n4, s3 += i4;
              }
            }
            t3[a3++] = u4;
          }
          break;
        case 5:
          {
            let l3 = tm(d3, i3, `geometry`);
            i3++;
            let u4 = [];
            for (let t5 = 0; t5 < l3; t5++) {
              let i4 = tm(f3, n3, `part`);
              if (i4 === 0) throw Error(`Invalid geometry: a polygon has no rings`);
              n3++;
              let a4, l4 = [], d4 = tm(p3, r3, `ring`);
              r3++, h3 ? (a4 = am(_3, o3, d4, true), o3 += d4 * 2) : (a4 = im(e3.vertexBufferType, _3, m3, s3, d4, true, c3), s3 += d4);
              for (let t6 = 0; t6 < i4 - 1; t6++) {
                let n4 = tm(p3, r3, `ring`);
                r3++, h3 ? (l4[t6] = am(_3, o3, n4, true), o3 += n4 * 2) : (l4[t6] = im(e3.vertexBufferType, _3, m3, s3, n4, true, c3), s3 += n4);
              }
              u4[t5] = [a4].concat(l4);
            }
            t3[a3++] = u4.flat();
          }
          break;
        default:
          throw Error(`The specified geometry type (${v3}) is currently not supported.`);
      }
    }
    return t3;
  }
  function im(e3, t3, n3, r3, i3, a3, o3) {
    return nm(r3, i3, n3.length, `vertex offsets`), e3 === 0 ? sm(t3, n3, r3, i3, a3, o3) : om(t3, n3, r3, i3, a3);
  }
  function am(e3, t3, n3, r3) {
    nm(t3, n3 * 2, e3.length, `vertex coordinates`);
    let i3 = r3 && n3 > 0, a3 = Array(i3 ? n3 + 1 : n3);
    for (let r4 = 0; r4 < n3 * 2; r4 += 2) {
      let n4 = e3[t3 + r4], i4 = e3[t3 + r4 + 1];
      a3[r4 / 2] = new l(n4, i4);
    }
    return i3 && (a3[a3.length - 1] = a3[0]), a3;
  }
  function om(e3, t3, n3, r3, i3) {
    let a3 = i3 && r3 > 0, o3 = Array(a3 ? r3 + 1 : r3);
    for (let i4 = 0; i4 < r3 * 2; i4 += 2) {
      let r4 = t3[n3 + i4 / 2] * 2;
      nm(r4, 2, e3.length, `vertex coordinates`);
      let a4 = e3[r4], s3 = e3[r4 + 1];
      o3[i4 / 2] = new l(a4, s3);
    }
    return a3 && (o3[o3.length - 1] = o3[0]), o3;
  }
  function sm(e3, t3, n3, r3, i3, a3) {
    let o3 = i3 && r3 > 0, s3 = Array(o3 ? r3 + 1 : r3);
    for (let i4 = 0; i4 < r3; i4++) {
      let r4 = t3[n3 + i4];
      nm(r4, 1, e3.length, `Morton vertices`);
      let o4 = Zp(e3[r4], a3.numBits, a3.coordinateShift);
      s3[i4] = new l(o4.x, o4.y);
    }
    return o3 && (s3[s3.length - 1] = s3[0]), s3;
  }
  var cm = class {
    constructor(e3, t3, n3, r3, i3) {
      this._vertexBufferType = e3, this._topologyVector = t3, this._vertexOffsets = n3, this._vertexBuffer = r3, this._mortonSettings = i3;
    }
    get vertexBufferType() {
      return this._vertexBufferType;
    }
    get topologyVector() {
      return this._topologyVector;
    }
    get vertexOffsets() {
      return this._vertexOffsets;
    }
    get vertexBuffer() {
      return this._vertexBuffer;
    }
    getSimpleEncodedVertex(e3) {
      let t3 = this.vertexOffsets ? this.vertexOffsets[e3] * 2 : e3 * 2;
      return [this.vertexBuffer[t3], this.vertexBuffer[t3 + 1]];
    }
    getVertex(e3) {
      if (this.vertexOffsets && this.mortonSettings) {
        let t5 = this.vertexOffsets[e3], n3 = Zp(this.vertexBuffer[t5], this.mortonSettings.numBits, this.mortonSettings.coordinateShift);
        return [n3.x, n3.y];
      }
      let t3 = this.vertexOffsets ? this.vertexOffsets[e3] * 2 : e3 * 2;
      return [this.vertexBuffer[t3], this.vertexBuffer[t3 + 1]];
    }
    getGeometries() {
      return rm(this);
    }
    get mortonSettings() {
      return this._mortonSettings;
    }
  };
  function lm(e3, t3, n3, r3, i3) {
    return new dm(e3, t3, 1, n3, r3, i3);
  }
  function um(e3, t3, n3, r3, i3, a3) {
    return new dm(e3, t3, 0, n3, r3, i3, a3);
  }
  var dm = class extends cm {
    constructor(e3, t3, n3, r3, i3, a3, o3) {
      super(n3, r3, i3, a3, o3), this._numGeometries = e3, this._geometryType = t3;
    }
    geometryType(e3) {
      return this._geometryType;
    }
    get numGeometries() {
      return this._numGeometries;
    }
    containsPolygonGeometry() {
      return this._geometryType === 2 || this._geometryType === 5;
    }
    containsSingleGeometryType() {
      return true;
    }
  };
  function fm(e3, t3, n3, r3) {
    return new mm(1, e3, t3, n3, r3);
  }
  function pm(e3, t3, n3, r3, i3) {
    return new mm(0, e3, t3, n3, r3, i3);
  }
  var mm = class extends cm {
    constructor(e3, t3, n3, r3, i3, a3) {
      super(e3, n3, r3, i3, a3), this._geometryTypes = t3;
    }
    geometryType(e3) {
      return this._geometryTypes[e3];
    }
    get numGeometries() {
      return this._geometryTypes.length;
    }
    containsPolygonGeometry() {
      for (let e3 = 0; e3 < this.numGeometries; e3++) if (this.geometryType(e3) === 2 || this.geometryType(e3) === 5) return true;
      return false;
    }
    containsSingleGeometryType() {
      return false;
    }
  }, hm = class {
    constructor(e3, t3, n3, r3) {
      this._triangleOffsets = e3, this._indexBuffer = t3, this._vertexBuffer = n3, this._topologyVector = r3;
    }
    get triangleOffsets() {
      return this._triangleOffsets;
    }
    get indexBuffer() {
      return this._indexBuffer;
    }
    get vertexBuffer() {
      return this._vertexBuffer;
    }
    get topologyVector() {
      return this._topologyVector;
    }
    getGeometries() {
      if (!this._topologyVector) throw Error(`Cannot convert GpuVector to coordinates without topology information`);
      let e3 = new Uint32Array(this.numGeometries);
      for (let t3 = 0; t3 < this.numGeometries; t3++) e3[t3] = this.geometryType(t3);
      return fm(e3, this._topologyVector, void 0, this._vertexBuffer).getGeometries();
    }
    [Symbol.iterator]() {
      return null;
    }
  };
  function gm(e3, t3, n3, r3, i3, a3) {
    return new _m(e3, t3, n3, r3, i3, a3);
  }
  var _m = class extends hm {
    constructor(e3, t3, n3, r3, i3, a3) {
      super(n3, r3, i3, a3), this._numGeometries = e3, this._geometryType = t3;
    }
    geometryType(e3) {
      return this._geometryType;
    }
    get numGeometries() {
      return this._numGeometries;
    }
    containsSingleGeometryType() {
      return true;
    }
  };
  function vm(e3, t3, n3, r3, i3) {
    return new ym(e3, t3, n3, r3, i3);
  }
  var ym = class extends hm {
    constructor(e3, t3, n3, r3, i3) {
      super(t3, n3, r3, i3), this._geometryTypes = e3;
    }
    geometryType(e3) {
      return this._geometryTypes[e3];
    }
    get numGeometries() {
      return this._geometryTypes.length;
    }
    containsSingleGeometryType() {
      return false;
    }
  };
  function bm(e3, t3, n3, r3, i3) {
    let a3 = Q(e3, n3), o3 = Kp(a3, r3, e3, n3), s3, c3, l3, u;
    if (o3 === 1) {
      let o4 = jp(e3, n3, a3), d4, f4, p4, m4;
      for (let r4 = 0; r4 < t3 - 1; r4++) {
        let t5 = Q(e3, n3);
        switch (t5.physicalStreamType) {
          case `LENGTH`:
            switch (t5.logicalStreamType.lengthType) {
              case `GEOMETRIES`:
                d4 = Dp(e3, n3, t5);
                break;
              case `PARTS`:
                f4 = Dp(e3, n3, t5);
                break;
              case `RINGS`:
                p4 = Dp(e3, n3, t5);
                break;
              case `TRIANGLES`:
                m4 = Dp(e3, n3, t5);
            }
            break;
          case `OFFSET`:
            switch (t5.logicalStreamType.offsetType) {
              case `VERTEX`:
                s3 = Ep(e3, n3, t5);
                break;
              case `INDEX`:
                u = Ep(e3, n3, t5);
            }
            break;
          case `DATA`:
            if (t5.logicalStreamType.dictionaryType === `VERTEX`) c3 = Tp(e3, n3, t5, i3);
            else {
              let r5 = t5;
              l3 = { numBits: r5.numBits, coordinateShift: r5.coordinateShift }, c3 = Ep(e3, n3, t5, i3);
            }
        }
      }
      return u ? d4 !== void 0 || f4 !== void 0 ? gm(r3, o4, m4, u, c3, { geometryOffsets: d4, partOffsets: f4, ringOffsets: p4 }) : gm(r3, o4, m4, u, c3) : l3 === void 0 ? lm(r3, o4, { geometryOffsets: d4, partOffsets: f4, ringOffsets: p4 }, s3, c3) : um(r3, o4, { geometryOffsets: d4, partOffsets: f4, ringOffsets: p4 }, s3, c3, l3);
    }
    let d3 = Ep(e3, n3, a3), f3, p3, m3, h3;
    for (let r4 = 0; r4 < t3 - 1; r4++) {
      let t5 = Q(e3, n3);
      switch (t5.physicalStreamType) {
        case `LENGTH`:
          switch (t5.logicalStreamType.lengthType) {
            case `GEOMETRIES`:
              f3 = Ep(e3, n3, t5);
              break;
            case `PARTS`:
              p3 = Ep(e3, n3, t5);
              break;
            case `RINGS`:
              m3 = Ep(e3, n3, t5);
              break;
            case `TRIANGLES`:
              h3 = Dp(e3, n3, t5);
          }
          break;
        case `OFFSET`:
          switch (t5.logicalStreamType.offsetType) {
            case `VERTEX`:
              s3 = Ep(e3, n3, t5);
              break;
            case `INDEX`:
              u = Ep(e3, n3, t5);
          }
          break;
        case `DATA`:
          if (t5.logicalStreamType.dictionaryType === `VERTEX`) c3 = Tp(e3, n3, t5, i3);
          else {
            let r5 = t5;
            l3 = { numBits: r5.numBits, coordinateShift: r5.coordinateShift }, c3 = Ep(e3, n3, t5, i3);
          }
      }
    }
    let g3, _3, v3;
    return f3 ? (g3 = xm(d3, f3, 2), p3 && m3 ? (_3 = Sm(d3, g3, p3, false), v3 = wm(d3, g3, _3, m3)) : p3 && (_3 = Cm(d3, g3, p3))) : p3 && m3 ? (_3 = xm(d3, p3, 1), v3 = Sm(d3, _3, m3, true)) : p3 && (_3 = xm(d3, p3, 0)), u && !_3 ? vm(d3, h3, u, c3) : u ? vm(d3, h3, u, c3, { geometryOffsets: g3, partOffsets: _3, ringOffsets: v3 }) : l3 === void 0 ? fm(d3, { geometryOffsets: g3, partOffsets: _3, ringOffsets: v3 }, s3, c3) : pm(d3, { geometryOffsets: g3, partOffsets: _3, ringOffsets: v3 }, s3, c3, l3);
  }
  function xm(e3, t3, n3) {
    let r3 = new Uint32Array(e3.length + 1), i3 = 0;
    r3[0] = i3;
    let a3 = 0;
    for (let o3 = 0; o3 < e3.length; o3++) i3 = r3[o3 + 1] = i3 + (e3[o3] > n3 ? t3[a3++] : 1);
    return r3;
  }
  function Sm(e3, t3, n3, r3) {
    let i3 = new Uint32Array(t3[t3.length - 1] + 1), a3 = 0;
    i3[0] = a3;
    let o3 = 1, s3 = 0;
    for (let c3 = 0; c3 < e3.length; c3++) {
      let l3 = e3[c3], u = t3[c3 + 1] - t3[c3];
      if (l3 === 5 || l3 === 2 || r3 && (l3 === 4 || l3 === 1)) for (let e5 = 0; e5 < u; e5++) a3 = i3[o3++] = a3 + n3[s3++];
      else for (let e5 = 0; e5 < u; e5++) i3[o3++] = ++a3;
    }
    return i3;
  }
  function Cm(e3, t3, n3) {
    let r3 = new Uint32Array(t3[t3.length - 1] + 1), i3 = 0;
    r3[0] = i3;
    let a3 = 1, o3 = 0;
    for (let s3 = 0; s3 < e3.length; s3++) {
      let c3 = e3[s3], l3 = t3[s3 + 1] - t3[s3];
      if (c3 === 4 || c3 === 1) for (let e5 = 0; e5 < l3; e5++) i3 = r3[a3++] = i3 + n3[o3++];
      else for (let e5 = 0; e5 < l3; e5++) r3[a3++] = ++i3;
    }
    return r3;
  }
  function wm(e3, t3, n3, r3) {
    let i3 = new Uint32Array(n3[n3.length - 1] + 1), a3 = 0;
    i3[0] = a3;
    let o3 = 1, s3 = 1, c3 = 0;
    for (let l3 = 0; l3 < e3.length; l3++) {
      let u = e3[l3], d3 = t3[l3 + 1] - t3[l3];
      if (u !== 0 && u !== 3) for (let e5 = 0; e5 < d3; e5++) {
        let e6 = n3[o3] - n3[o3 - 1];
        o3++;
        for (let t5 = 0; t5 < e6; t5++) a3 = i3[s3++] = a3 + r3[c3++];
      }
      else for (let e5 = 0; e5 < d3; e5++) i3[s3++] = ++a3, o3++;
    }
    return i3;
  }
  var Tm = class extends sd {
    constructor(e3, t3, n3) {
      super(e3, t3.getBuffer(), n3), this.dataVector = t3;
    }
    getValueFromBuffer(e3) {
      return this.dataVector.get(e3);
    }
  }, Em = class extends cd {
    getValueFromBuffer(e3) {
      return this.dataBuffer[e3];
    }
  }, Dm = class extends sd {
    constructor(e3, t3, n3, r3) {
      super(e3, r3 ? BigInt64Array.of(t3) : BigUint64Array.of(t3), n3);
    }
    getValueFromBuffer(e3) {
      return this.dataBuffer[0];
    }
  }, Om = class extends sd {
    constructor(e3, t3, n3, r3) {
      super(e3, n3, r3), this.offsetBuffer = t3;
    }
  }, km = class extends Om {
    constructor(e3, t3, n3, r3) {
      super(e3, t3, n3, r3 ?? t3.length - 1);
    }
    getValueFromBuffer(e3) {
      let t3 = this.offsetBuffer[e3], n3 = this.offsetBuffer[e3 + 1];
      return Xd(this.dataBuffer, t3, n3);
    }
  }, Am = class extends Om {
    constructor(e3, t3, n3, r3, i3) {
      super(e3, n3, r3, i3 ?? t3.length), this.indexBuffer = t3, this.indexBuffer = t3;
    }
    getValueFromBuffer(e3) {
      let t3 = this.indexBuffer[e3], n3 = this.offsetBuffer[t3], r3 = this.offsetBuffer[t3 + 1];
      return Xd(this.dataBuffer, n3, r3);
    }
  };
  function jm(e3, t3) {
    let n3 = 0;
    for (let r3 = 0; r3 < t3.length; r3++) {
      let i3 = t3[r3];
      i3 === 255 ? (n3++, r3++) : n3 += e3[i3];
    }
    return n3;
  }
  function Mm(e3, t3, n3) {
    let r3 = new Uint32Array(t3.length);
    for (let e5 = 1; e5 < t3.length; e5++) r3[e5] = r3[e5 - 1] + t3[e5 - 1];
    let i3 = new Uint8Array(jm(t3, n3)), a3 = 0;
    for (let o3 = 0; o3 < n3.length; o3++) {
      let s3 = n3[o3];
      if (s3 === 255) o3++, i3[a3++] = n3[o3];
      else {
        let n4 = t3[s3], o4 = r3[s3];
        for (; n4-- > 0; ) i3[a3++] = e3[o4++];
      }
    }
    return i3;
  }
  var Nm = class extends Om {
    constructor(e3, t3, n3, r3, i3, a3, o3, s3) {
      super(e3, n3, r3, o3 ?? t3.length), this.indexBuffer = t3, this.symbolOffsetBuffer = i3, this.symbolTableBuffer = a3, this.sharedDictionaryCache = s3;
    }
    getValueFromBuffer(e3) {
      var _a3;
      this.decodedDictionary ?? (this.decodedDictionary = (_a3 = this.sharedDictionaryCache) == null ? void 0 : _a3.decodedDictionary, this.decodedDictionary ?? (this.decodedDictionary = this.decodeDictionary(), this.sharedDictionaryCache && (this.sharedDictionaryCache.decodedDictionary = this.decodedDictionary)));
      let t3 = this.indexBuffer[e3], n3 = this.offsetBuffer[t3], r3 = this.offsetBuffer[t3 + 1];
      return Xd(this.decodedDictionary, n3, r3);
    }
    decodeDictionary() {
      return this.symbolLengthBuffer ?? (this.symbolLengthBuffer = this.offsetToLengthBuffer(this.symbolOffsetBuffer)), Mm(this.symbolTableBuffer, this.symbolLengthBuffer, this.dataBuffer);
    }
    offsetToLengthBuffer(e3) {
      let t3 = new Uint32Array(e3.length - 1), n3 = e3[0];
      for (let r3 = 1; r3 < e3.length; r3++) {
        let i3 = e3[r3];
        t3[r3 - 1] = i3 - n3, n3 = i3;
      }
      return t3;
    }
  };
  function Pm(e3, t3, n3, r3, i3) {
    let a3, o3, s3, c3, l3, u = i3, d3, f3;
    for (let e5 = 0; e5 < r3; e5++) {
      let e6 = Q(t3, n3);
      switch (e6.physicalStreamType) {
        case `PRESENT`: {
          let r4 = new zd(Wd(t3, e6.numValues, e6.byteLength, n3), e6.numValues);
          u = i3 ?? r4;
          break;
        }
        case `OFFSET`:
          o3 = Ep(t3, n3, e6, void 0, u);
          break;
        case `LENGTH`: {
          let r4 = Dp(t3, n3, e6);
          e6.logicalStreamType.lengthType === `DICTIONARY` ? a3 = r4 : e6.logicalStreamType.lengthType === `SYMBOL` ? c3 = r4 : d3 = r4;
          break;
        }
        case `DATA`: {
          let r4 = t3.subarray(n3.get(), n3.get() + e6.byteLength);
          n3.add(e6.byteLength);
          let i4 = e6.logicalStreamType.dictionaryType;
          i4 === `FSST` ? l3 = r4 : i4 === `SINGLE` || i4 === `SHARED` ? s3 = r4 : i4 === `NONE` && (f3 = r4);
          break;
        }
      }
    }
    return Fm(e3, l3, o3, a3, s3, c3, u) ?? Im(e3, s3, o3, a3, u) ?? Lm(e3, d3, f3, o3, u);
  }
  function Fm(e3, t3, n3, r3, i3, a3, o3) {
    if (t3) {
      if (!n3 || !r3 || !i3 || !a3) throw Error(`Incomplete FSST dictionary string column "${e3}"`);
      return new Nm(e3, n3, r3, i3, a3, t3, o3);
    }
  }
  function Im(e3, t3, n3, r3, i3) {
    if (t3) {
      if (!n3 || !r3) throw Error(`Incomplete dictionary string column "${e3}"`);
      return i3 ? new Am(e3, n3, r3, t3, i3) : new Am(e3, n3, r3, t3);
    }
  }
  function Lm(e3, t3, n3, r3, i3) {
    if (t3 && n3) {
      if (r3) return i3 ? new Am(e3, r3, t3, n3, i3) : new Am(e3, r3, t3, n3);
      if (i3 && i3.size() !== t3.length - 1) {
        let r4 = new Uint32Array(i3.size()), a3 = 0;
        for (let e5 = 0; e5 < i3.size(); e5++) i3.get(e5) ? r4[e5] = a3++ : r4[e5] = 0;
        return new Am(e3, r4, t3, n3, i3);
      }
      return i3 ? new km(e3, t3, n3, i3) : new km(e3, t3, n3);
    }
  }
  function Rm(e3, t3, n3, r3) {
    let i3, a3, o3, s3, c3 = false;
    for (; !c3; ) {
      let n4 = Q(e3, t3);
      switch (n4.physicalStreamType) {
        case `LENGTH`:
          n4.logicalStreamType.lengthType === `DICTIONARY` ? i3 = Dp(e3, t3, n4) : o3 = Dp(e3, t3, n4);
          break;
        case `DATA`:
          n4.logicalStreamType.dictionaryType === `SINGLE` || n4.logicalStreamType.dictionaryType === `SHARED` ? (a3 = e3.subarray(t3.get(), t3.get() + n4.byteLength), c3 = true) : s3 = e3.subarray(t3.get(), t3.get() + n4.byteLength), t3.add(n4.byteLength);
      }
    }
    if (n3.type !== `complexType`) throw Error(`Shared dictionary column ${n3.name} must be a complex (struct) column.`);
    if (!i3 || !a3) throw Error(`Incomplete shared dictionary for column "${n3.name}"`);
    let l3 = n3.complexType.children, u = [], d3 = s3 ? {} : void 0, f3 = 0;
    for (let c4 of l3) {
      let l4 = Td(e3, t3, 1)[0];
      if (l4 === 0) continue;
      let p3 = c4.name ? `${n3.name}${c4.name}` : n3.name;
      if (c4.type !== `scalarField` || c4.scalarField.physicalType !== X.STRING) throw Error(`Currently only scalar string fields are implemented for a struct.`);
      if (l4 > 1 && !c4.nullable || l4 === 1 && c4.nullable) throw Error(`The number of streams for the child field ${c4.name} does not match its nullability. nullibilty: ${c4.nullable}, numStreams: ${l4}`);
      let m3;
      if (c4.nullable) {
        let n4 = Q(e3, t3);
        m3 = new zd(Wd(e3, n4.numValues, n4.byteLength, t3), n4.numValues);
      }
      let h3 = Ep(e3, t3, Q(e3, t3), void 0, m3);
      if (s3) {
        if (!o3) throw Error(`Incomplete shared FSST dictionary for column "${p3}"`);
        u[f3++] = new Nm(p3, h3, i3, a3, o3, s3, m3, d3);
      } else u[f3++] = new Am(p3, h3, i3, a3, m3);
    }
    return u;
  }
  var zm = class extends sd {
    constructor(e3, t3, n3) {
      super(e3, /* @__PURE__ */ new Uint8Array(), n3 ?? t3.length), this.values = t3;
    }
    getValueFromBuffer(e3) {
      return this.values[e3];
    }
  };
  function Bm(e3, t3, n3, r3) {
    let i3 = Vm(n3);
    if (r3 === 0) return i3.map((e5) => new zm(e5, []));
    let a3 = Hm(e3, t3, r3), o3 = (a3.presentStream ? a3.presentCount : a3.lengthStream.length) / i3.length, s3 = [], c3 = 0, l3 = 0;
    for (let e5 = 0; e5 < i3.length; e5++) {
      let t5 = qm(a3, e5, o3, c3, l3);
      s3.push(new zm(i3[e5], t5.value, t5.nullabilityBuffer)), c3 = t5.countsEnd, l3 = t5.valuesEnd;
    }
    return s3;
  }
  function Vm(e3) {
    let t3 = e3.type === `complexType` ? e3.complexType.children : void 0;
    return !t3 || t3.length === 0 ? [e3.name] : t3.map((t5) => e3.name + (t5.name ?? ``));
  }
  function Hm(e3, t3, n3) {
    let r3 = e3[t3.get()];
    t3.add(1);
    let i3 = Ep(e3, t3, Q(e3, t3)), a3 = n3 - 1, o3 = [];
    r3 & 1 && (a3 -= Um(e3, t3, o3)), a3 -= Wm(e3, t3, r3, o3), a3 -= Gm(e3, t3, r3, o3);
    let s3, c3 = 0;
    if (r3 & 128) {
      let n4 = Km(e3, t3);
      s3 = n4.value, c3 = n4.count, a3--;
    }
    let l3 = /* @__PURE__ */ new Uint32Array();
    if (a3 > 0 && (l3 = Ep(e3, t3, Q(e3, t3)), a3--), a3 !== 0) throw Error(`Unexpected number of remaining streams while decoding map column: ${a3}`);
    return { lengthStream: i3, dictionary: o3, presentStream: s3, presentCount: c3, flattenedValues: l3 };
  }
  function Um(e3, t3, n3) {
    let r3 = e3[t3.get()];
    t3.add(1);
    let i3 = Pm(``, e3, t3, r3);
    if (i3) for (let e5 = 0; e5 < i3.size; e5++) n3.push(i3.getValue(e5));
    return r3;
  }
  function Wm(e3, t3, n3, r3) {
    let i3 = 0;
    return n3 & 2 ? ($m(r3, Tp(e3, t3, Q(e3, t3))), i3++) : n3 & 8 && ($m(r3, Pp(e3, t3, Q(e3, t3))), i3++), n3 & 4 ? ($m(r3, Ep(e3, t3, Q(e3, t3))), i3++) : n3 & 16 && ($m(r3, Fp(e3, t3, Q(e3, t3))), i3++), i3;
  }
  function Gm(e3, t3, n3, r3) {
    let i3 = 0;
    return n3 & 32 && ($m(r3, Gd(e3, t3, Q(e3, t3).numValues)), i3++), n3 & 64 && ($m(r3, Kd(e3, t3, Q(e3, t3).numValues)), i3++), i3;
  }
  function Km(e3, t3) {
    let n3 = Q(e3, t3);
    if (n3.physicalStreamType !== `PRESENT`) throw Error(`Expected PRESENT stream for map column but found: ${n3.physicalStreamType}`);
    let r3 = n3.numValues, i3 = t3.get(), a3 = new zd(Wd(e3, r3, n3.byteLength, t3), r3);
    return t3.set(i3 + n3.byteLength), { value: a3, count: r3 };
  }
  function qm(e3, t3, n3, r3, i3) {
    let { lengthStream: a3, flattenedValues: o3, presentStream: s3, dictionary: c3 } = e3, l3 = t3 * n3, u = n3, d3;
    if (s3) {
      d3 = new zd(new Uint8Array(Math.ceil(n3 / 8)), n3), u = 0;
      for (let e5 = 0; e5 < n3; e5++) s3.get(l3 + e5) && (d3.set(e5, true), u++);
    }
    let f3 = r3 + u;
    if (f3 > a3.length) throw Error(`Merged map counts underflow while decoding child streams`);
    let p3 = Array(n3), m3 = r3, h3 = i3;
    for (let e5 = 0; e5 < n3; e5++) {
      if (s3 && !s3.get(l3 + e5)) {
        p3[e5] = null;
        continue;
      }
      let t5 = h3 + a3[m3++];
      if (t5 > o3.length) throw Error(`Map value stream underflow while decoding feature payload`);
      let n4 = Jm(o3, h3, t5, c3);
      p3[e5] = n4.value, h3 = n4.nextIndex;
    }
    let g3 = 0;
    for (let e5 = r3; e5 < f3; e5++) g3 += a3[e5];
    let _3 = i3 + g3;
    if (h3 !== _3) throw Error(`Unused flattened map values remain after decode`);
    return { value: p3, nullabilityBuffer: d3, countsEnd: f3, valuesEnd: _3 };
  }
  function Jm(e3, t3, n3, r3) {
    return n3 - t3 === 1 || e3[t3] === 3 ? Xm(e3, t3, n3, r3) : Ym(e3, t3, n3, r3);
  }
  function Ym(e3, t3, n3, r3) {
    let i3 = /* @__PURE__ */ Object.create(null), a3 = t3;
    for (; a3 < n3; ) {
      let t5 = Qm(e3[a3++], r3);
      if (typeof t5 != `string`) throw Error(`Map key dictionary index does not resolve to a string: ${t5}`);
      let o3 = Xm(e3, a3, n3, r3);
      i3[t5] = o3.value, a3 = o3.nextIndex;
    }
    return { value: i3, nextIndex: a3 };
  }
  function Xm(e3, t3, n3, r3) {
    if (t3 >= n3) throw Error(`Unexpected end of map value stream`);
    let i3 = e3[t3];
    if (i3 === 0) return { value: false, nextIndex: t3 + 1 };
    if (i3 === 1) return { value: true, nextIndex: t3 + 1 };
    if (i3 === 2) {
      let i4 = Zm(e3, t3, n3);
      return { value: Ym(e3, t3 + 2, i4, r3).value, nextIndex: i4 };
    }
    if (i3 === 3) {
      let i4 = Zm(e3, t3, n3), a3 = [], o3 = t3 + 2;
      for (; o3 < i4; ) {
        let t5 = Xm(e3, o3, i4, r3);
        a3.push(t5.value), o3 = t5.nextIndex;
      }
      return { value: a3, nextIndex: i4 };
    }
    return { value: Qm(i3, r3), nextIndex: t3 + 1 };
  }
  function Zm(e3, t3, n3) {
    if (t3 + 1 >= n3) throw Error(`Missing length for nested map/list payload`);
    let r3 = e3[t3 + 1];
    if (r3 < 2) throw Error(`Invalid nested payload length: ${r3}`);
    let i3 = t3 + r3;
    if (i3 > n3) throw Error(`Nested payload exceeds containing payload bounds`);
    return i3;
  }
  function Qm(e3, t3) {
    let n3 = e3 - 4;
    if (n3 < 0 || n3 >= t3.length) throw Error(`Scalar dictionary index out of range: ${e3}`);
    return t3[n3];
  }
  function $m(e3, t3) {
    for (let n3 of t3) e3.push(n3);
  }
  function eh(e3, t3, n3, r3, i3, a3) {
    var _a3;
    return n3.type === `scalarType` ? th(r3, e3, t3, i3, n3.scalarType, n3) : ((_a3 = n3.complexType) == null ? void 0 : _a3.physicalType) === _d.MAP ? Bm(e3, t3, n3, r3) : r3 === 0 ? null : Rm(e3, t3, n3);
  }
  function th(e3, t3, n3, r3, i3, a3) {
    let o3;
    if (e3 === 0) return null;
    if (a3.nullable) {
      let e5 = Q(t3, n3), r4 = e5.numValues, i4 = n3.get(), a4 = Wd(t3, r4, e5.byteLength, n3);
      n3.set(i4 + e5.byteLength), o3 = new zd(a4, e5.numValues);
    }
    let s3 = o3 ?? r3;
    switch (i3.physicalType) {
      case X.UINT_32:
      case X.INT_32:
        return oh(t3, n3, a3, i3, s3);
      case X.STRING: {
        let r4 = a3.nullable ? e3 - 1 : e3;
        return Pm(a3.name, t3, n3, r4, o3) ?? null;
      }
      case X.BOOLEAN:
        return nh(t3, n3, a3, r3, s3);
      case X.UINT_64:
      case X.INT_64:
        return ah(t3, n3, a3, s3, i3);
      case X.FLOAT:
        return rh(t3, n3, a3, s3);
      case X.DOUBLE:
        return ih(t3, n3, a3, s3);
      default:
        throw Error(`The specified data type for the field is currently not supported: ${i3}`);
    }
  }
  function nh(e3, t3, n3, r3, i3) {
    let a3 = Q(e3, t3), o3 = a3.numValues, s3 = t3.get(), c3 = sh(i3) ? i3 : void 0, l3 = Wd(e3, o3, a3.byteLength, t3, c3);
    t3.set(s3 + a3.byteLength);
    let u = new zd(l3, o3);
    return new Tm(n3.name, u, i3);
  }
  function rh(e3, t3, n3, r3) {
    let i3 = Q(e3, t3), a3 = sh(r3) ? r3 : void 0, o3 = Gd(e3, t3, i3.numValues, a3);
    return new Em(n3.name, o3, r3);
  }
  function ih(e3, t3, n3, r3) {
    let i3 = Q(e3, t3), a3 = sh(r3) ? r3 : void 0, o3 = Kd(e3, t3, i3.numValues, a3);
    return new ud(n3.name, o3, r3);
  }
  function ah(e3, t3, n3, r3, i3) {
    let a3 = Q(e3, t3), o3 = Kp(a3, r3, e3, t3, `int64`), s3 = i3.physicalType === X.INT_64;
    if (o3 === 0) {
      let i4 = sh(r3) ? r3 : void 0, o4 = s3 ? Pp(e3, t3, a3, i4) : Fp(e3, t3, a3, i4);
      return new Yp(n3.name, o4, r3);
    }
    if (o3 === 2) {
      let r4 = Np(e3, t3, a3);
      return new Xp(n3.name, r4[0], r4[1], a3.numRleValues, s3);
    }
    let c3 = s3 ? Rp(e3, t3, a3) : zp(e3, t3, a3);
    return new Dm(n3.name, c3, r3, s3);
  }
  function oh(e3, t3, n3, r3, i3) {
    let a3 = Q(e3, t3), o3 = Kp(a3, i3, e3, t3), s3 = r3.physicalType === X.INT_32;
    if (o3 === 0) {
      let r4 = sh(i3) ? i3 : void 0, o4 = s3 ? Tp(e3, t3, a3, void 0, r4) : Ep(e3, t3, a3, void 0, r4);
      return new ld(n3.name, o4, i3);
    }
    if (o3 === 2) {
      let r4 = Mp(e3, t3, a3);
      return new fd(n3.name, r4[0], r4[1], a3.numRleValues, s3);
    }
    let c3 = s3 ? Ap(e3, t3, a3) : jp(e3, t3, a3);
    return new pd(n3.name, c3, i3, s3);
  }
  function sh(e3) {
    return e3 instanceof zd;
  }
  const ch = { ID: 0, ID_NULLABLE: 1, ID_LONG: 2, GEOMETRY: 4, SCALAR_BASE: 10, STRUCT: 30, MAP: 31 };
  function lh(e3) {
    switch (e3) {
      case ch.ID:
      case ch.ID | ch.ID_NULLABLE:
      case ch.ID | ch.ID_LONG:
      case ch.ID | ch.ID_LONG | ch.ID_NULLABLE:
        return { nullable: (e3 & ch.ID_NULLABLE) !== 0, columnScope: gd.FEATURE, type: `scalarType`, scalarType: { longID: (e3 & ch.ID_LONG) !== 0, type: `logicalType`, logicalType: vd.ID } };
      case ch.GEOMETRY:
        return { nullable: false, columnScope: gd.FEATURE, type: `complexType`, complexType: { type: `physicalType`, physicalType: _d.GEOMETRY, children: [] } };
      case ch.STRUCT:
        return { nullable: false, columnScope: gd.FEATURE, type: `complexType`, complexType: { type: `physicalType`, physicalType: _d.STRUCT, children: [] } };
      case ch.MAP:
        return { nullable: true, columnScope: gd.FEATURE, type: `complexType`, complexType: { type: `physicalType`, physicalType: _d.MAP, children: [] } };
      default:
        return hh(e3);
    }
  }
  function uh(e3) {
    return e3 >= ch.SCALAR_BASE;
  }
  function dh(e3) {
    return e3 === ch.STRUCT || e3 === ch.MAP;
  }
  function fh(e3) {
    if (e3.type === `scalarType`) {
      let t3 = e3.scalarType;
      if (t3.type === `physicalType`) switch (t3.physicalType) {
        case X.BOOLEAN:
        case X.INT_8:
        case X.UINT_8:
        case X.INT_32:
        case X.UINT_32:
        case X.INT_64:
        case X.UINT_64:
        case X.FLOAT:
        case X.DOUBLE:
          return false;
        case X.STRING:
          return true;
        default:
          return false;
      }
      if (t3.type === `logicalType`) return false;
    } else if (e3.type === `complexType`) {
      let t3 = e3.complexType;
      if (t3.type === `physicalType`) switch (t3.physicalType) {
        case _d.GEOMETRY:
        case _d.STRUCT:
        case _d.MAP:
          return true;
        default:
          return false;
      }
    }
    return console.warn(`Unexpected column type in hasStreamCount`, e3), false;
  }
  function ph(e3) {
    var _a3;
    return e3.type === `scalarType` && ((_a3 = e3.scalarType) == null ? void 0 : _a3.type) === `logicalType` && e3.scalarType.logicalType === vd.ID;
  }
  function mh(e3) {
    var _a3;
    return e3.type === `complexType` && ((_a3 = e3.complexType) == null ? void 0 : _a3.type) === `physicalType` && e3.complexType.physicalType === _d.GEOMETRY;
  }
  function hh(e3) {
    let t3;
    switch (e3) {
      case 10:
      case 11:
        t3 = X.BOOLEAN;
        break;
      case 12:
      case 13:
        t3 = X.INT_8;
        break;
      case 14:
      case 15:
        t3 = X.UINT_8;
        break;
      case 16:
      case 17:
        t3 = X.INT_32;
        break;
      case 18:
      case 19:
        t3 = X.UINT_32;
        break;
      case 20:
      case 21:
        t3 = X.INT_64;
        break;
      case 22:
      case 23:
        t3 = X.UINT_64;
        break;
      case 24:
      case 25:
        t3 = X.FLOAT;
        break;
      case 26:
      case 27:
        t3 = X.DOUBLE;
        break;
      case 28:
      case 29:
        t3 = X.STRING;
        break;
      default:
        return null;
    }
    return { nullable: !!(e3 & 1), columnScope: gd.FEATURE, type: `scalarType`, scalarType: { longID: false, type: `physicalType`, physicalType: t3 } };
  }
  const gh = new TextDecoder(`utf-8`, { ignoreBOM: true }), _h = `0-3(ID), 4(GEOMETRY), 10-29(scalars), 30(STRUCT), 31(MAP)`;
  function vh(e3, t3) {
    let n3 = Td(e3, t3, 1)[0];
    if (n3 === 0) return ``;
    let r3 = t3.get(), i3 = r3 + n3, a3 = e3.subarray(r3, i3);
    return t3.add(n3), gh.decode(a3);
  }
  function yh(e3) {
    let t3 = e3.name, n3 = e3.nullable;
    return e3.type === `scalarType` ? { type: `scalarField`, scalarField: e3.scalarType, name: t3, nullable: n3 } : { type: `complexField`, complexField: e3.complexType, name: t3, nullable: n3 };
  }
  function bh(e3, t3) {
    let n3 = Td(e3, t3, 1)[0] >>> 0, r3 = n3 >= ch.SCALAR_BASE ? lh(n3) : null;
    if (!r3) throw Error(`Unsupported field type code ${n3}. Supported: 10-29(scalars), 30(STRUCT), 31(MAP)`);
    let i3 = { ...r3, name: vh(e3, t3) };
    if (i3.type === `complexType` && dh(n3)) {
      let n4 = i3.complexType, r4 = Td(e3, t3, 1)[0] >>> 0;
      n4.children = Array(r4);
      for (let i4 = 0; i4 < r4; i4++) n4.children[i4] = bh(e3, t3);
    }
    return yh(i3);
  }
  function xh(e3, t3) {
    let n3 = Td(e3, t3, 1)[0] >>> 0, r3 = lh(n3);
    if (!r3) throw Error(`Unsupported column type code ${n3}. Supported: ${_h}`);
    let i3;
    if (uh(n3)) i3 = vh(e3, t3);
    else if (n3 < ch.GEOMETRY) i3 = `id`;
    else if (n3 === ch.GEOMETRY) i3 = `geometry`;
    else throw Error(`Unsupported column type code ${n3}. Supported: ${_h}`);
    let a3 = { ...r3, name: i3 };
    if (a3.type === `complexType` && dh(n3)) {
      let n4 = Td(e3, t3, 1)[0] >>> 0, r4 = a3.complexType;
      r4.children = Array(n4);
      for (let i4 = 0; i4 < n4; i4++) r4.children[i4] = bh(e3, t3);
    }
    return a3;
  }
  function Sh(e3, t3) {
    let n3 = {};
    n3.featureTables = [];
    let r3 = {};
    if (r3.name = vh(e3, t3), r3.name.length === 0) throw Error(`Missing layer name`);
    let i3 = Td(e3, t3, 1)[0] >>> 0, a3 = Td(e3, t3, 1)[0] >>> 0;
    r3.columns = Array(a3);
    for (let n4 = 0; n4 < a3; n4++) r3.columns[n4] = xh(e3, t3);
    return n3.featureTables.push(r3), [n3, i3];
  }
  function Ch(e3, t3, n3 = true, r3 = false) {
    let i3 = new yd(0), a3 = [];
    for (; i3.get() < e3.length; ) {
      let o3 = Td(e3, i3, 1)[0] >>> 0, s3 = i3.get() + o3;
      if (s3 > e3.length) throw Error(`Block overruns tile: ${s3} > ${e3.length}`);
      if (Td(e3, i3, 1)[0] >>> 0 != 1) {
        i3.set(s3);
        continue;
      }
      let [c3, l3] = Sh(e3, i3), u = c3.featureTables[0], d3 = null, f3 = null, p3 = [], m3 = 0;
      for (let r4 of u.columns) {
        let a4 = r4.name;
        if (ph(r4)) {
          let t5 = null;
          if (r4.nullable) {
            let n4 = Q(e3, i3), r5 = i3.get(), a5 = Wd(e3, n4.numValues, n4.byteLength, i3);
            i3.set(r5 + n4.byteLength), t5 = new zd(a5, n4.numValues);
          }
          let o4 = Q(e3, i3);
          m3 = t5 ? t5.size() : o4.decompressedCount, d3 = wh(e3, r4, i3, a4, o4, t5 ?? m3, n3);
        } else if (mh(r4)) {
          let n4 = Td(e3, i3, 1)[0];
          if (m3 === 0) {
            let t5 = i3.get();
            m3 = Q(e3, i3).decompressedCount, i3.set(t5);
          }
          f3 = bm(e3, n4, i3, m3, t3);
        } else {
          let t5 = fh(r4) ? Td(e3, i3, 1)[0] : 1;
          if (t5 === 0) continue;
          let n4 = eh(e3, i3, r4, t5, m3);
          if (n4) {
            if (Array.isArray(n4)) for (let e5 of n4) p3.push(e5);
            else p3.push(n4);
          }
        }
      }
      let h3 = new hd(u.name, f3, d3, p3, l3, r3);
      a3.push(h3), i3.set(s3);
    }
    return a3;
  }
  function wh(e3, t3, n3, r3, i3, a3, o3 = false) {
    var _a3;
    let s3 = ((_a3 = t3.scalarType) == null ? void 0 : _a3.longID) ? X.UINT_64 : X.UINT_32, c3 = typeof a3 == `number` ? void 0 : a3, l3 = Kp(i3, a3, e3, n3, s3 === X.UINT_64 ? `int64` : `int32`);
    if (s3 === X.UINT_32) switch (l3) {
      case 0:
        return new ld(r3, Ep(e3, n3, i3, void 0, c3), a3);
      case 2: {
        let t5 = Mp(e3, n3, i3);
        return new fd(r3, t5[0], t5[1], i3.numRleValues, false);
      }
      case 1:
        return new pd(r3, jp(e3, n3, i3), a3, false);
    }
    switch (l3) {
      case 0:
        return o3 ? new ud(r3, Ip(e3, n3, i3, c3), a3) : new Yp(r3, Fp(e3, n3, i3, c3), a3);
      case 2: {
        let t5 = Np(e3, n3, i3);
        return new Xp(r3, t5[0], t5[1], i3.numRleValues, false);
      }
      case 1:
        return new Dm(r3, zp(e3, n3, i3), a3, false);
    }
    throw Error(`Vector type not supported for id column.`);
  }
  new TextEncoder();
  function Th(e3) {
    let t3 = {};
    for (let n3 in e3) {
      let r3 = e3[n3];
      t3[n3] = typeof r3 == `bigint` ? Number(r3) : r3;
    }
    return t3;
  }
  var Eh = class {
    constructor(e3, t3) {
      var _a3;
      switch (this._featureData = e3, this.properties = Th(this._featureData.properties), (_a3 = this._featureData.geometry) == null ? void 0 : _a3.type) {
        case $p.POINT:
        case $p.MULTIPOINT:
          this.type = 1;
          break;
        case $p.LINESTRING:
        case $p.MULTILINESTRING:
          this.type = 2;
          break;
        case $p.POLYGON:
        case $p.MULTIPOLYGON:
          this.type = 3;
          break;
        default:
          this.type = 0;
      }
      this.extent = t3, this.id = Number(this._featureData.id);
    }
    loadGeometry() {
      let e3 = [];
      for (let t3 of this._featureData.geometry.coordinates) {
        let n3 = [];
        for (let e5 of t3) n3.push(new l(e5.x, e5.y));
        e3.push(n3);
      }
      return e3;
    }
  }, Dh = class {
    constructor(e3) {
      this.features = [], this.featureTable = e3, this.name = e3.name, this.extent = e3.extent, this.version = 2, this.features = e3.getFeatures(), this.length = this.features.length;
    }
    feature(e3) {
      return new Eh(this.features[e3], this.extent);
    }
  }, Oh = class {
    constructor(e3) {
      this.layers = {};
      let t3 = Ch(new Uint8Array(e3));
      this.layers = t3.reduce((e5, t5) => ({ ...e5, [t5.name]: new Dh(t5) }), {});
    }
  }, kh = class {
    constructor(e3, t3) {
      this.tileID = e3, this.x = e3.canonical.x, this.y = e3.canonical.y, this.z = e3.canonical.z, this.grid = new we(S, 16, 0), this.grid3D = new we(S, 16, 0), this.featureIndexArray = new Oc(), this.promoteId = t3;
    }
    insert(e3, t3, n3, r3, i3, a3) {
      let o3 = this.featureIndexArray.length;
      this.featureIndexArray.emplaceBack(n3, r3, i3);
      let s3 = a3 ? this.grid3D : this.grid;
      for (let e5 of t3) {
        let t5 = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
        for (let n4 of e5) t5[0] = Math.min(t5[0], n4.x), t5[1] = Math.min(t5[1], n4.y), t5[2] = Math.max(t5[2], n4.x), t5[3] = Math.max(t5[3], n4.y);
        t5[0] < 8192 && t5[1] < 8192 && t5[2] >= 0 && t5[3] >= 0 && s3.insert(o3, t5[0], t5[1], t5[2], t5[3]);
      }
    }
    loadVTLayers() {
      return this.vtLayers || (this.vtLayers = this.encoding === `mlt` ? new Oh(this.rawTileData).layers : new ad(new _u(this.rawTileData)).layers, this.sourceLayerCoder = new $u(this.vtLayers ? Object.keys(this.vtLayers).sort() : [Ru])), this.vtLayers;
    }
    query(e3, t3, n3, r3) {
      this.loadVTLayers();
      let i3 = e3.params, a3 = S / e3.tileSize / e3.scale, o3 = ga(i3.filter, `queryRenderedFeatures filter`, i3.globalState), s3 = e3.queryGeometry, c3 = e3.queryPadding * a3, l3 = No.fromPoints(s3), u = this.grid.query(l3.minX - c3, l3.minY - c3, l3.maxX + c3, l3.maxY + c3), d3 = No.fromPoints(e3.cameraQueryGeometry).expandBy(c3), f3 = this.grid3D.query(d3.minX, d3.minY, d3.maxX, d3.maxY, (t5, n4, r4, i4) => jo(e3.cameraQueryGeometry, t5 - c3, n4 - c3, r4 + c3, i4 + c3));
      for (let e5 of f3) u.push(e5);
      if (!u.length) return {};
      u.sort(Nh);
      let p3 = {}, m3 = this.tileID.toUnwrapped(), h3;
      for (let c4 of u) {
        if (c4 === h3) continue;
        h3 = c4;
        let l4 = this.featureIndexArray.get(c4), u3 = null;
        this.loadMatchingFeature(p3, l4.bucketIndex, l4.sourceLayerIndex, l4.featureIndex, o3, i3.layers, i3.availableImages, t3, n3, e3.worldCoordinateHelper, r3, (t5, n4, r4) => (u3 || (u3 = Zu(t5)), n4.queryIntersectsFeature({ queryGeometry: s3, feature: t5, featureState: r4, geometry: u3, zoom: this.z, projectedCamera: e3.projectedCamera, pixelsToTileUnits: a3, unwrappedTileID: m3, getElevation: e3.getElevation })));
      }
      return p3;
    }
    loadMatchingFeature(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3) {
      let f3 = this.bucketLayerIDs[t3];
      if (a3 && !f3.some((e5) => a3.has(e5))) return;
      let p3 = this.sourceLayerCoder.decode(n3), m3 = this.vtLayers[p3].feature(r3), h3 = this.getId(m3, p3);
      this.setPromotedId(m3, p3, h3);
      let g3 = this.tileID.canonical, _3 = i3.needGeometry ? Ah(m3) : void 0;
      if (!i3.filter(new G(this.tileID.overscaledZ), _3 ?? m3, g3)) return;
      let v3 = _3 ?? Ah(m3);
      for (let t5 of f3) {
        if (a3 && !a3.has(t5)) continue;
        let n4 = s3[t5];
        if (!n4) continue;
        let i4 = {};
        h3 && u && (i4 = u.getState(n4.sourceLayer || `_geojsonTileLayer`, h3));
        let f4 = { ...c3[t5] };
        f4.paint = Mh(f4.paint, n4.paint, v3, i4, g3, o3), f4.layout = Mh(f4.layout, n4.layout, v3, i4, g3, o3);
        let p4 = !d3 || d3(m3, n4, i4);
        if (!p4) continue;
        let _4 = new od(m3, this.z, this.x, this.y, h3, l3);
        _4.layer = f4;
        let y3 = e3[t5];
        y3 === void 0 && (y3 = e3[t5] = []), y3.push({ featureIndex: r3, feature: _4, intersectionZ: p4 });
      }
    }
    lookupSymbolFeatures(e3, t3, n3, r3, i3, a3, o3, s3) {
      let c3 = {};
      this.loadVTLayers();
      let l3 = ga(i3.filterSpec, `queryRenderedFeatures symbol filter`, i3.globalState);
      for (let u of e3) this.loadMatchingFeature(c3, n3, r3, u, l3, a3, o3, s3, t3, i3.worldCoordinateHelper);
      return c3;
    }
    hasLayer(e3) {
      for (let t3 of this.bucketLayerIDs) for (let n3 of t3) if (e3 === n3) return true;
      return false;
    }
    getId(e3, t3) {
      var _a3;
      let n3 = e3.id;
      if (this.promoteId) {
        let r3 = typeof this.promoteId == `string` ? this.promoteId : this.promoteId[t3];
        n3 = e3.properties[r3], typeof n3 == `boolean` && (n3 = Number(n3)), n3 === void 0 && ((_a3 = e3.properties) == null ? void 0 : _a3.cluster) && this.promoteId && (n3 = Number(e3.properties.cluster_id));
      }
      return n3;
    }
    setPromotedId(e3, t3, n3) {
      this.promoteId && t3 === `_geojsonTileLayer` && n3 !== void 0 && (e3.id = n3);
    }
  };
  W(`FeatureIndex`, kh, { omit: [`rawTileData`, `sourceLayerCoder`] });
  function Ah(e3) {
    let t3 = Qu(e3, true);
    return t3.geometry.some((e5) => e5.length > 0) ? t3 : e3;
  }
  function jh(e3) {
    return typeof e3 == `object` && !!e3 && `evaluate` in e3;
  }
  function Mh(e3, t3, n3, r3, i3, a3) {
    return Object.fromEntries(Object.keys(e3 ?? {}).map((e5) => {
      let o3 = t3 instanceof lo ? t3.get(e5) : null;
      return [e5, jh(o3) ? o3.evaluate(n3, r3, i3, a3) : o3];
    }));
  }
  function Nh(e3, t3) {
    return t3 - e3;
  }
  var Ph = class {
    constructor(e3, t3) {
      this.keyCache = {}, e3 && this.replace(e3, t3);
    }
    replace(e3, t3) {
      this._layerConfigs = {}, this._layers = {}, this.update(e3, [], t3);
    }
    update(e3, t3, n3) {
      for (let t5 of e3) {
        let e5 = pu(t5, n3);
        e5 ? (this._layerConfigs[t5.id] = t5, this._layers[t5.id] = e5, e5._featureFilter = ga(e5.filter, `layers[${t5.id}].filter`, n3), this.keyCache[t5.id] && delete this.keyCache[t5.id]) : this._remove(t5.id);
      }
      for (let e5 of t3) this._remove(e5);
      this.familiesBySource = /* @__PURE__ */ Object.create(null);
      let r3 = Oa(Object.values(this._layerConfigs), this.keyCache);
      for (let e5 of r3) {
        let t5 = e5.map((e6) => this._layers[e6.id]), n4 = t5[0];
        if (n4.isHidden()) continue;
        let r4 = n4.source || ``, i3 = this.familiesBySource[r4];
        i3 || (i3 = this.familiesBySource[r4] = /* @__PURE__ */ Object.create(null));
        let a3 = n4.sourceLayer || `_geojsonTileLayer`, o3 = i3[a3];
        o3 || (o3 = i3[a3] = []), o3.push(t5);
      }
    }
    _remove(e3) {
      delete this.keyCache[e3], delete this._layerConfigs[e3], delete this._layers[e3];
    }
  };
  function Fh(e3) {
    return typeof (e3 == null ? void 0 : e3.renderWithWebGL) == `function`;
  }
  function Ih(e3) {
    let t3 = 0, n3 = 0;
    for (let r4 of e3) t3 += r4.w * r4.h, n3 = Math.max(n3, r4.w);
    e3.sort((e5, t5) => t5.h - e5.h);
    let r3 = [{ x: 0, y: 0, w: Math.max(Math.ceil(Math.sqrt(t3 / 0.95)), n3), h: 1 / 0 }], i3 = 0, a3 = 0;
    for (let t5 of e3) for (let e5 = r3.length - 1; e5 >= 0; e5--) {
      let n4 = r3[e5];
      if (!(t5.w > n4.w || t5.h > n4.h)) {
        if (t5.x = n4.x, t5.y = n4.y, a3 = Math.max(a3, t5.y + t5.h), i3 = Math.max(i3, t5.x + t5.w), t5.w === n4.w && t5.h === n4.h) {
          let t6 = r3.pop();
          t6 && e5 < r3.length && (r3[e5] = t6);
        } else t5.h === n4.h ? (n4.x += t5.w, n4.w -= t5.w) : t5.w === n4.w ? (n4.y += t5.h, n4.h -= t5.h) : (r3.push({ x: n4.x + t5.w, y: n4.y, w: n4.w - t5.w, h: t5.h }), n4.y += t5.h, n4.h -= t5.h);
        break;
      }
    }
    return { w: i3, h: a3, fill: t3 / (i3 * a3) || 0 };
  }
  var Lh = class {
    constructor(e3, { pixelRatio: t3, version: n3, isWebGLImage: r3 = false, stretchX: i3, stretchY: a3, content: o3, textFitWidth: s3, textFitHeight: c3 }) {
      this.paddedRect = e3, this.pixelRatio = t3, this.stretchX = i3, this.stretchY = a3, this.content = o3, this.version = n3, this.needsFirstWebGLRender = r3, this.textFitWidth = s3, this.textFitHeight = c3;
    }
    get tl() {
      return [this.paddedRect.x + 1, this.paddedRect.y + 1];
    }
    get br() {
      return [this.paddedRect.x + this.paddedRect.w - 1, this.paddedRect.y + this.paddedRect.h - 1];
    }
    get tlbr() {
      return this.tl.concat(this.br);
    }
    get displaySize() {
      return [(this.paddedRect.w - 2) / this.pixelRatio, (this.paddedRect.h - 2) / this.pixelRatio];
    }
  }, Rh = class {
    constructor(e3, t3) {
      let n3 = {}, r3 = {};
      this.haveRenderCallbacks = [], this.patchedUpdateVersion = -1;
      let i3 = [];
      this.addImages(e3, n3, i3), this.addImages(t3, r3, i3);
      let { w: a3, h: o3 } = Ih(i3), s3 = new Gl({ width: a3 || 1, height: o3 || 1 });
      for (let t5 in e3) {
        let r4 = e3[t5];
        if (r4.isWebGLImage) continue;
        let i4 = n3[t5].paddedRect;
        Gl.copy(r4.data, s3, { x: 0, y: 0 }, { x: i4.x + 1, y: i4.y + 1 }, r4.data);
      }
      for (let e5 in t3) {
        let n4 = t3[e5], i4 = r3[e5].paddedRect, a4 = i4.x + 1, o4 = i4.y + 1, c3 = n4.data.width, l3 = n4.data.height;
        Gl.copy(n4.data, s3, { x: 0, y: 0 }, { x: a4, y: o4 }, n4.data), Gl.copy(n4.data, s3, { x: 0, y: l3 - 1 }, { x: a4, y: o4 - 1 }, { width: c3, height: 1 }), Gl.copy(n4.data, s3, { x: 0, y: 0 }, { x: a4, y: o4 + l3 }, { width: c3, height: 1 }), Gl.copy(n4.data, s3, { x: c3 - 1, y: 0 }, { x: a4 - 1, y: o4 }, { width: 1, height: l3 }), Gl.copy(n4.data, s3, { x: 0, y: 0 }, { x: a4 + c3, y: o4 }, { width: 1, height: l3 });
      }
      this.image = s3, this.iconPositions = n3, this.patternPositions = r3;
    }
    addImages(e3, t3, n3) {
      for (let r3 in e3) {
        let i3 = e3[r3], a3 = { x: 0, y: 0, w: i3.data.width + 2, h: i3.data.height + 2 };
        n3.push(a3), t3[r3] = new Lh(a3, i3), i3.hasRenderCallback && this.haveRenderCallbacks.push(r3);
      }
    }
    patchUpdatedImages(e3, t3) {
      if (e3.dispatchRenderCallbacks(this.haveRenderCallbacks), this.patchedUpdateVersion !== e3.updateVersion) {
        this.patchedUpdateVersion = e3.updateVersion;
        for (let n3 in this.iconPositions) this.patchUpdatedImage(this.iconPositions[n3], e3.getImage(n3), t3);
        for (let n3 in this.patternPositions) this.patchUpdatedImage(this.patternPositions[n3], e3.getImage(n3), t3);
      }
    }
    patchUpdatedImage(e3, t3, n3) {
      var _a3;
      if (!e3 || !t3 || !e3.needsFirstWebGLRender && e3.version === t3.version) return;
      e3.needsFirstWebGLRender = false, e3.version = t3.version;
      let [r3, i3] = e3.tl, a3 = (_a3 = t3.userImage) == null ? void 0 : _a3.data;
      if (!Fh(a3)) {
        n3.update(t3.data, void 0, { x: r3, y: i3 });
        return;
      }
      let { width: o3, height: s3 } = t3.data;
      n3.context.setCustomLayerDefaults(), a3.renderWithWebGL({ gl: n3.context.gl, texture: n3.texture, x: r3, y: i3, width: o3, height: s3 }), n3.context.setDirty();
    }
  };
  W(`ImagePosition`, Lh), W(`ImageAtlas`, Rh);
  var zh = class {
    constructor(e3) {
      let t3 = {}, n3 = [];
      for (let r4 in e3) {
        let i4 = t3[r4] = {};
        for (let t5 in e3[r4]) {
          let a4 = e3[r4][t5];
          i4[t5] = {};
          for (let e5 in a4) {
            let r5 = a4[e5];
            if (!r5 || r5.bitmap.width === 0 || r5.bitmap.height === 0) continue;
            let o3 = { x: 0, y: 0, w: r5.bitmap.width + 2, h: r5.bitmap.height + 2 };
            n3.push(o3), i4[t5][e5] = { rect: o3, metrics: r5.metrics };
          }
        }
      }
      let { w: r3, h: i3 } = Ih(n3), a3 = new Wl({ width: r3 || 1, height: i3 || 1 });
      for (let n4 in e3) for (let r4 in e3[n4]) {
        let i4 = e3[n4][r4];
        for (let e5 in i4) {
          let o3 = i4[e5];
          if (!o3 || o3.bitmap.width === 0 || o3.bitmap.height === 0) continue;
          let s3 = t3[n4][r4][e5].rect;
          Wl.copy(o3.bitmap, a3, { x: 0, y: 0 }, { x: s3.x + 1, y: s3.y + 1 }, o3.bitmap);
        }
      }
      this.image = a3, this.positions = t3;
    }
  };
  W(`GlyphAtlas`, zh);
  const Bh = Y([{ name: `a_pos`, components: 2, type: `Int16` }], 4), Vh = Bh.members;
  var Hh = class {
    constructor(e3) {
      this.zoom = e3.zoom, this.overscaling = e3.overscaling, this.layers = e3.layers, this.layerIds = this.layers.map((e5) => e5.id), this.index = e3.index, this.layoutVertexArray = new Ac(), this.indexArray = new Uc(), this.segments = new Jc(), this.programConfigurations = new vl(e3.layers, e3.zoom), this.stateDependentLayerIds = this.layers.filter((e5) => e5.isStateDependent()).map((e5) => e5.id);
    }
    update(e3, t3, n3) {
      this.stateDependentLayers.length && this.programConfigurations.updatePaintArrays(e3, t3, this.stateDependentLayers, { imagePositions: n3 });
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.programConfigurations.needsUpload;
    }
    upload(e3) {
      this.uploaded || (this.layoutVertexBuffer = e3.createVertexBuffer(this.layoutVertexArray, Vh), this.indexBuffer = e3.createIndexBuffer(this.indexArray)), this.programConfigurations.upload(e3), this.uploaded = true;
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.programConfigurations.destroy(), this.segments.destroy());
    }
  };
  const Uh = Y([{ name: `a_pos`, components: 2, type: `Int16` }], 4), Wh = Uh.members;
  var Gh = class {
    constructor(e3) {
      this.zoom = e3.zoom, this.overscaling = e3.overscaling, this.layers = e3.layers, this.layerIds = this.layers.map((e5) => e5.id), this.index = e3.index, this.sdfPatterns = {}, this.layoutVertexArray = new jc(), this.indexArray = new Uc(), this.indexArray2 = new Wc(), this.programConfigurations = new vl(e3.layers, e3.zoom), this.segments = new Jc(), this.segments2 = new Jc(), this.stateDependentLayerIds = this.layers.filter((e5) => e5.isStateDependent()).map((e5) => e5.id);
    }
    update(e3, t3, n3) {
      this.stateDependentLayers.length && this.programConfigurations.updatePaintArrays(e3, t3, this.stateDependentLayers, { imagePositions: n3 });
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.programConfigurations.needsUpload;
    }
    upload(e3) {
      this.uploaded || (this.layoutVertexBuffer = e3.createVertexBuffer(this.layoutVertexArray, Wh), this.indexBuffer = e3.createIndexBuffer(this.indexArray), this.indexBuffer2 = e3.createIndexBuffer(this.indexArray2)), this.programConfigurations.upload(e3), this.uploaded = true;
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.indexBuffer2.destroy(), this.programConfigurations.destroy(), this.segments.destroy(), this.segments2.destroy());
    }
  }, Kh = class extends Hh {
  };
  const qh = Y([{ name: `a_pos_normal`, components: 2, type: `Int16` }, { name: `a_data`, components: 4, type: `Uint8` }, { name: `a_offset_normal`, components: 2, type: `Int8` }], 2), Jh = qh.members;
  const Yh = Y([{ name: `a_uv_x`, components: 1, type: `Float32` }, { name: `a_split_index`, components: 1, type: `Float32` }]), Xh = Yh.members;
  const Zh = Y([{ name: `a_offset_distance`, components: 1, type: `Float32` }]), Qh = Zh.members;
  function $h(e3) {
    return !!e3.paint.get(`line-dasharray`).constantOr(1) && e3.paint.get(`line-offset`).constantOr(1) !== 0;
  }
  var eg = class {
    constructor(e3) {
      this.zoom = e3.zoom, this.overscaling = e3.overscaling, this.layers = e3.layers, this.layerIds = this.layers.map((e5) => e5.id), this.index = e3.index, this.lineClipsArray = [], this.gradients = {};
      for (let e5 of this.layers) this.gradients[e5.id] = {};
      this.layoutVertexArray = new Nc(), this.layoutVertexArray2 = new Pc(), this.offsetDistanceArray = this.layers.some($h) ? new Fc() : void 0, this.offsetDistanceBuffer = void 0, this.indexArray = new Uc(), this.programConfigurations = new vl(e3.layers, e3.zoom), this.segments = new Jc(), this.maxLineLength = 0, this.stateDependentLayerIds = this.layers.filter((e5) => e5.isStateDependent()).map((e5) => e5.id);
    }
    update(e3, t3, n3, r3) {
      this.stateDependentLayers.length && this.programConfigurations.updatePaintArrays(e3, t3, this.stateDependentLayers, { imagePositions: n3, dashPositions: r3 });
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.programConfigurations.needsUpload;
    }
    upload(e3) {
      var _a3;
      this.uploaded || (this.layoutVertexArray2.length !== 0 && (this.layoutVertexBuffer2 = e3.createVertexBuffer(this.layoutVertexArray2, Xh)), ((_a3 = this.offsetDistanceArray) == null ? void 0 : _a3.length) && (this.offsetDistanceBuffer = e3.createVertexBuffer(this.offsetDistanceArray, Qh)), this.layoutVertexBuffer = e3.createVertexBuffer(this.layoutVertexArray, Jh), this.indexBuffer = e3.createIndexBuffer(this.indexArray)), this.programConfigurations.upload(e3), this.uploaded = true;
    }
    destroy() {
      var _a3;
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), (_a3 = this.offsetDistanceBuffer) == null ? void 0 : _a3.destroy(), this.indexBuffer.destroy(), this.programConfigurations.destroy(), this.segments.destroy());
    }
  };
  const tg = Y([{ name: `a_pos_offset`, components: 4, type: `Int16` }, { name: `a_data`, components: 4, type: `Uint16` }, { name: `a_pixeloffset`, components: 4, type: `Int16` }, { name: `a_height_offset`, components: 1, type: `Float32` }], 4), ng = Y([{ name: `a_projected_pos`, components: 3, type: `Float32` }], 4);
  Y([{ name: `a_fade_opacity`, components: 1, type: `Uint32` }], 4);
  const rg = Y([{ name: `a_placed`, components: 2, type: `Uint8` }, { name: `a_shift`, components: 2, type: `Float32` }, { name: `a_box_real`, components: 2, type: `Int16` }]);
  Y([{ type: `Int16`, name: `anchorPointX` }, { type: `Int16`, name: `anchorPointY` }, { type: `Int16`, name: `x1` }, { type: `Int16`, name: `y1` }, { type: `Int16`, name: `x2` }, { type: `Int16`, name: `y2` }, { type: `Uint32`, name: `featureIndex` }, { type: `Uint16`, name: `sourceLayerIndex` }, { type: `Uint16`, name: `bucketIndex` }]);
  const ig = Y([{ name: `a_pos`, components: 2, type: `Int16` }, { name: `a_anchor_pos`, components: 2, type: `Int16` }, { name: `a_extrude`, components: 2, type: `Int16` }], 4);
  Y([{ name: `a_pos`, components: 2, type: `Float32` }, { name: `a_radius`, components: 1, type: `Float32` }, { name: `a_flags`, components: 2, type: `Int16` }], 4), Y([{ name: `triangle`, components: 3, type: `Uint16` }]), Y([{ type: `Int16`, name: `anchorX` }, { type: `Int16`, name: `anchorY` }, { type: `Uint32`, name: `glyphStartIndex` }, { type: `Uint16`, name: `numGlyphs` }, { type: `Uint32`, name: `vertexStartIndex` }, { type: `Uint32`, name: `lineStartIndex` }, { type: `Uint32`, name: `lineLength` }, { type: `Uint16`, name: `segment` }, { type: `Uint16`, name: `lowerSize` }, { type: `Uint16`, name: `upperSize` }, { type: `Float32`, name: `lineOffsetX` }, { type: `Float32`, name: `lineOffsetY` }, { type: `Uint8`, name: `writingMode` }, { type: `Uint8`, name: `placedOrientation` }, { type: `Uint8`, name: `hidden` }, { type: `Uint32`, name: `crossTileID` }, { type: `Int16`, name: `associatedIconIndex` }, { type: `Float32`, name: `heightOffset` }]), Y([{ type: `Int16`, name: `anchorX` }, { type: `Int16`, name: `anchorY` }, { type: `Int16`, name: `rightJustifiedTextSymbolIndex` }, { type: `Int16`, name: `centerJustifiedTextSymbolIndex` }, { type: `Int16`, name: `leftJustifiedTextSymbolIndex` }, { type: `Int16`, name: `verticalPlacedTextSymbolIndex` }, { type: `Int16`, name: `placedIconSymbolIndex` }, { type: `Int16`, name: `verticalPlacedIconSymbolIndex` }, { type: `Uint16`, name: `key` }, { type: `Uint16`, name: `textBoxStartIndex` }, { type: `Uint16`, name: `textBoxEndIndex` }, { type: `Uint16`, name: `verticalTextBoxStartIndex` }, { type: `Uint16`, name: `verticalTextBoxEndIndex` }, { type: `Uint16`, name: `iconBoxStartIndex` }, { type: `Uint16`, name: `iconBoxEndIndex` }, { type: `Uint16`, name: `verticalIconBoxStartIndex` }, { type: `Uint16`, name: `verticalIconBoxEndIndex` }, { type: `Uint16`, name: `featureIndex` }, { type: `Uint16`, name: `numHorizontalGlyphVertices` }, { type: `Uint16`, name: `numVerticalGlyphVertices` }, { type: `Uint16`, name: `numIconVertices` }, { type: `Uint16`, name: `numVerticalIconVertices` }, { type: `Uint16`, name: `useRuntimeCollisionCircles` }, { type: `Uint32`, name: `crossTileID` }, { type: `Float32`, name: `textBoxScale` }, { type: `Float32`, name: `collisionCircleDiameter` }, { type: `Uint16`, name: `textAnchorOffsetStartIndex` }, { type: `Uint16`, name: `textAnchorOffsetEndIndex` }, { type: `Float32`, name: `heightOffset` }]), Y([{ type: `Float32`, name: `offsetX` }]), Y([{ type: `Int16`, name: `x` }, { type: `Int16`, name: `y` }, { type: `Int16`, name: `tileUnitDistanceFromAnchor` }]), Y([{ type: `Uint16`, name: `textAnchor` }, { type: `Float32`, components: 2, name: `textOffset` }]);
  let ag = /* @__PURE__ */ (function(e3) {
    return e3[e3.none = 0] = `none`, e3[e3.horizontal = 1] = `horizontal`, e3[e3.vertical = 2] = `vertical`, e3[e3.horizontalOnly = 3] = `horizontalOnly`, e3;
  })({});
  const og = 32640;
  function sg(e3, t3) {
    let { expression: n3 } = t3;
    if (n3.kind === `constant`) return { kind: `constant`, layoutSize: n3.evaluate(new G(e3 + 1)) };
    if (n3.kind === `source`) return { kind: `source` };
    if (n3.kind === `composite`) {
      let { minZoom: t5, maxZoom: r3 } = cg(n3.zoomStops, e3);
      return { kind: `composite`, minZoom: t5, maxZoom: r3, interpolationType: n3.interpolationType };
    }
    {
      let t5 = lg(n3), r3 = n3.evaluate(new G(e3 + 1));
      return { kind: `camera`, zoomStops: n3.zoomStops, sizes: t5, layoutSize: r3, interpolationType: n3.interpolationType };
    }
  }
  function cg(e3, t3) {
    let n3 = 0;
    for (; n3 < e3.length && e3[n3] <= t3; ) n3++;
    n3 = Math.max(0, n3 - 1);
    let r3 = n3;
    for (; r3 < e3.length && e3[r3] < t3 + 1; ) r3++;
    return r3 = Math.min(e3.length - 1, r3), { minZoom: e3[n3], maxZoom: e3[r3] };
  }
  function lg(e3) {
    return e3.zoomStops.map((t3) => e3.evaluate(new G(t3 === -1 / 0 ? e3.zoomStops[1] - 1 : t3)));
  }
  function ug(e3, t3, n3) {
    let r3 = `never`, i3 = e3.get(t3);
    return i3 ? r3 = i3 : e3.get(n3) && (r3 = `always`), r3;
  }
  const dg = [{ name: `a_fade_opacity`, components: 1, type: `Uint8`, offset: 0 }];
  function fg(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3) {
    let m3 = s3 ? Math.min(og, Math.round(s3[0])) : 0, h3 = s3 ? Math.min(og, Math.round(s3[1])) : 0;
    e3.emplaceBack(t3, n3, Math.round(r3 * 32), Math.round(i3 * 32), a3, o3, (m3 << 1) + +!!c3, h3, l3 * 16, u * 16, d3 * 256, f3 * 256, p3);
  }
  function pg(e3, t3, n3) {
    e3.emplaceBack(t3.x, t3.y, n3), e3.emplaceBack(t3.x, t3.y, n3), e3.emplaceBack(t3.x, t3.y, n3), e3.emplaceBack(t3.x, t3.y, n3);
  }
  var mg = class {
    constructor(e3) {
      this.layoutVertexArray = new Rc(), this.indexArray = new Uc(), this.programConfigurations = e3, this.segments = new Jc(), this.dynamicLayoutVertexArray = new zc(), this.opacityVertexArray = new Bc(), this.hasVisibleVertices = false, this.placedSymbolArray = new bc();
    }
    isEmpty() {
      return this.layoutVertexArray.length === 0 && this.indexArray.length === 0 && this.dynamicLayoutVertexArray.length === 0 && this.opacityVertexArray.length === 0;
    }
    upload(e3, t3, n3, r3) {
      this.isEmpty() || (n3 && (this.layoutVertexBuffer = e3.createVertexBuffer(this.layoutVertexArray, tg.members), this.indexBuffer = e3.createIndexBuffer(this.indexArray, t3), this.dynamicLayoutVertexBuffer = e3.createVertexBuffer(this.dynamicLayoutVertexArray, ng.members, true), this.opacityVertexBuffer = e3.createVertexBuffer(this.opacityVertexArray, dg, true), this.opacityVertexBuffer.itemSize = 1), (n3 || r3) && this.programConfigurations.upload(e3));
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.programConfigurations.destroy(), this.segments.destroy(), this.dynamicLayoutVertexBuffer.destroy(), this.opacityVertexBuffer.destroy());
    }
  };
  W(`SymbolBuffers`, mg);
  var hg = class {
    constructor(e3, t3, n3) {
      this.layoutVertexArray = new e3(), this.layoutAttributes = t3, this.indexArray = new n3(), this.segments = new Jc(), this.collisionVertexArray = new Hc();
    }
    upload(e3) {
      this.layoutVertexBuffer = e3.createVertexBuffer(this.layoutVertexArray, this.layoutAttributes), this.indexBuffer = e3.createIndexBuffer(this.indexArray), this.collisionVertexBuffer = e3.createVertexBuffer(this.collisionVertexArray, rg.members, true);
    }
    destroy() {
      this.layoutVertexBuffer && (this.layoutVertexBuffer.destroy(), this.indexBuffer.destroy(), this.segments.destroy(), this.collisionVertexBuffer.destroy());
    }
  };
  W(`CollisionBuffers`, hg);
  var gg = class {
    constructor(e3) {
      this.collisionBoxArray = e3.collisionBoxArray, this.zoom = e3.zoom, this.overscaling = e3.overscaling, this.layers = e3.layers, this.layerIds = this.layers.map((e5) => e5.id), this.index = e3.index, this.pixelRatio = e3.pixelRatio, this.sourceLayerIndex = e3.sourceLayerIndex, this.hasRTLText = false, this.hasCursiveText = false, this.maxHeightOffset = 0, this.sortKeyRanges = [], this.collisionCircleArray = [], this.maxGlyphs = 65535;
      let t3 = this.layers[0]._unevaluatedLayout._values;
      this.textSizeData = sg(this.zoom, t3[`text-size`]), this.iconSizeData = sg(this.zoom, t3[`icon-size`]);
      let n3 = this.layers[0].layout, r3 = n3.get(`symbol-sort-key`), i3 = n3.get(`symbol-z-order`);
      this.canOverlap = ug(n3, `text-overlap`, `text-allow-overlap`) !== `never` || ug(n3, `icon-overlap`, `icon-allow-overlap`) !== `never` || n3.get(`text-ignore-placement`) || n3.get(`icon-ignore-placement`), this.sortFeaturesByKey = i3 !== `viewport-y` && !r3.isConstant();
      let a3 = i3 === `viewport-y` || i3 === `auto` && !this.sortFeaturesByKey;
      this.sortFeaturesByY = a3 && this.canOverlap, n3.get(`symbol-placement`) === `point` && (this.writingModes = n3.get(`text-writing-mode`).map((e5) => ag[e5])), this.stateDependentLayerIds = this.layers.filter((e5) => e5.isStateDependent()).map((e5) => e5.id), this.sourceID = e3.sourceID;
    }
    createArrays() {
      this.text = new mg(new vl(this.layers, this.zoom, (e3) => e3.startsWith(`text`))), this.icon = new mg(new vl(this.layers, this.zoom, (e3) => e3.startsWith(`icon`))), this.glyphOffsetArray = new Cc(), this.lineVertexArray = new wc(), this.symbolInstances = new Sc(), this.textAnchorOffsets = new Ec();
    }
    update(e3, t3, n3) {
      this.stateDependentLayers.length && (this.text.programConfigurations.updatePaintArrays(e3, t3, this.layers, { imagePositions: n3 }), this.icon.programConfigurations.updatePaintArrays(e3, t3, this.layers, { imagePositions: n3 }));
    }
    isEmpty() {
      return this.symbolInstances.length === 0;
    }
    uploadPending() {
      return !this.uploaded || this.text.programConfigurations.needsUpload || this.icon.programConfigurations.needsUpload;
    }
    upload(e3) {
      !this.uploaded && this.hasDebugData() && (this.textCollisionBox.upload(e3), this.iconCollisionBox.upload(e3)), this.text.upload(e3, this.sortFeaturesByY, !this.uploaded, this.text.programConfigurations.needsUpload), this.icon.upload(e3, this.sortFeaturesByY, !this.uploaded, this.icon.programConfigurations.needsUpload), this.uploaded = true;
    }
    destroyDebugData() {
      this.textCollisionBox.destroy(), this.iconCollisionBox.destroy();
    }
    destroy() {
      this.text.destroy(), this.icon.destroy(), this.hasDebugData() && this.destroyDebugData();
    }
    addToLineVertexArray(e3, t3) {
      let n3 = this.lineVertexArray.length;
      if (e3.segment !== void 0) {
        let n4 = e3.dist(t3[e3.segment + 1]), r3 = e3.dist(t3[e3.segment]), i3 = {};
        for (let r4 = e3.segment + 1; r4 < t3.length; r4++) i3[r4] = { x: t3[r4].x, y: t3[r4].y, tileUnitDistanceFromAnchor: n4 }, r4 < t3.length - 1 && (n4 += t3[r4 + 1].dist(t3[r4]));
        for (let n5 = e3.segment || 0; n5 >= 0; n5--) i3[n5] = { x: t3[n5].x, y: t3[n5].y, tileUnitDistanceFromAnchor: r3 }, n5 > 0 && (r3 += t3[n5 - 1].dist(t3[n5]));
        for (let e5 = 0; e5 < t3.length; e5++) {
          let t5 = i3[e5];
          this.lineVertexArray.emplaceBack(t5.x, t5.y, t5.tileUnitDistanceFromAnchor);
        }
      }
      return { lineStartIndex: n3, lineLength: this.lineVertexArray.length - n3 };
    }
    addSymbols(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3) {
      let p3 = e3.indexArray, m3 = e3.layoutVertexArray, h3 = e3.segments.prepareSegment(4 * t3.length, m3, p3, this.canOverlap ? a3.sortKey : void 0), g3 = this.glyphOffsetArray.length, _3 = h3.vertexLength, v3 = this.allowVerticalPlacement && o3 === 2 ? Math.PI / 2 : 0, y3 = a3.text && a3.text.sections;
      for (let r4 = 0; r4 < t3.length; r4++) {
        let { tl: i4, tr: o4, bl: c4, br: l4, tex: u3, pixelOffsetTL: g4, pixelOffsetBR: _4, minFontScaleX: b3, minFontScaleY: x3, glyphOffset: S3, isSDF: C3, sectionIndex: w3 } = t3[r4], T3 = h3.vertexLength, E3 = S3[1];
        fg(m3, s3.x, s3.y, i4.x, E3 + i4.y, u3.x, u3.y, n3, C3, g4.x, g4.y, b3, x3, f3), fg(m3, s3.x, s3.y, o4.x, E3 + o4.y, u3.x + u3.w, u3.y, n3, C3, _4.x, g4.y, b3, x3, f3), fg(m3, s3.x, s3.y, c4.x, E3 + c4.y, u3.x, u3.y + u3.h, n3, C3, g4.x, _4.y, b3, x3, f3), fg(m3, s3.x, s3.y, l4.x, E3 + l4.y, u3.x + u3.w, u3.y + u3.h, n3, C3, _4.x, _4.y, b3, x3, f3), pg(e3.dynamicLayoutVertexArray, s3, v3), p3.emplaceBack(T3, T3 + 2, T3 + 1), p3.emplaceBack(T3 + 1, T3 + 2, T3 + 3), h3.vertexLength += 4, h3.primitiveLength += 2, this.glyphOffsetArray.emplaceBack(S3[0]), (r4 === t3.length - 1 || w3 !== t3[r4 + 1].sectionIndex) && e3.programConfigurations.populatePaintArrays(m3.length, a3, a3.index, { imagePositions: {}, canonical: d3, formattedSection: y3 == null ? void 0 : y3[w3] });
      }
      e3.placedSymbolArray.emplaceBack(s3.x, s3.y, g3, this.glyphOffsetArray.length - g3, _3, c3, l3, s3.segment, n3 ? n3[0] : 0, n3 ? n3[1] : 0, r3[0], r3[1], o3, 0, false, 0, u, f3);
    }
    _addCollisionDebugVertex(e3, t3, n3, r3, i3, a3) {
      return t3.emplaceBack(0, 0), e3.emplaceBack(n3.x, n3.y, r3, i3, Math.round(a3.x), Math.round(a3.y));
    }
    addCollisionDebugVertices(e3, t3, n3, r3, i3, a3, o3) {
      let s3 = i3.segments.prepareSegment(4, i3.layoutVertexArray, i3.indexArray), c3 = s3.vertexLength, u = i3.layoutVertexArray, d3 = i3.collisionVertexArray, f3 = o3.anchorX, p3 = o3.anchorY;
      this._addCollisionDebugVertex(u, d3, a3, f3, p3, new l(e3, t3)), this._addCollisionDebugVertex(u, d3, a3, f3, p3, new l(n3, t3)), this._addCollisionDebugVertex(u, d3, a3, f3, p3, new l(n3, r3)), this._addCollisionDebugVertex(u, d3, a3, f3, p3, new l(e3, r3)), s3.vertexLength += 4;
      let m3 = i3.indexArray;
      m3.emplaceBack(c3, c3 + 1), m3.emplaceBack(c3 + 1, c3 + 2), m3.emplaceBack(c3 + 2, c3 + 3), m3.emplaceBack(c3 + 3, c3), s3.primitiveLength += 4;
    }
    addDebugCollisionBoxes(e3, t3, n3, r3) {
      for (let i3 = e3; i3 < t3; i3++) {
        let e5 = this.collisionBoxArray.get(i3), t5 = e5.x1, a3 = e5.y1, o3 = e5.x2, s3 = e5.y2;
        this.addCollisionDebugVertices(t5, a3, o3, s3, r3 ? this.textCollisionBox : this.iconCollisionBox, e5.anchorPoint, n3);
      }
    }
    generateCollisionDebugBuffers() {
      this.hasDebugData() && this.destroyDebugData(), this.textCollisionBox = new hg(Vc, ig.members, Wc), this.iconCollisionBox = new hg(Vc, ig.members, Wc);
      for (let e3 = 0; e3 < this.symbolInstances.length; e3++) {
        let t3 = this.symbolInstances.get(e3);
        this.addDebugCollisionBoxes(t3.textBoxStartIndex, t3.textBoxEndIndex, t3, true), this.addDebugCollisionBoxes(t3.verticalTextBoxStartIndex, t3.verticalTextBoxEndIndex, t3, true), this.addDebugCollisionBoxes(t3.iconBoxStartIndex, t3.iconBoxEndIndex, t3, false), this.addDebugCollisionBoxes(t3.verticalIconBoxStartIndex, t3.verticalIconBoxEndIndex, t3, false);
      }
    }
    _deserializeCollisionBoxesForSymbol(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
      let l3 = {};
      for (let r4 = t3; r4 < n3; r4++) {
        let t5 = e3.get(r4);
        l3.textBox = { x1: t5.x1, y1: t5.y1, x2: t5.x2, y2: t5.y2, anchorPointX: t5.anchorPointX, anchorPointY: t5.anchorPointY }, l3.textFeatureIndex = t5.featureIndex;
        break;
      }
      for (let t5 = r3; t5 < i3; t5++) {
        let n4 = e3.get(t5);
        l3.verticalTextBox = { x1: n4.x1, y1: n4.y1, x2: n4.x2, y2: n4.y2, anchorPointX: n4.anchorPointX, anchorPointY: n4.anchorPointY }, l3.verticalTextFeatureIndex = n4.featureIndex;
        break;
      }
      for (let t5 = a3; t5 < o3; t5++) {
        let n4 = e3.get(t5);
        l3.iconBox = { x1: n4.x1, y1: n4.y1, x2: n4.x2, y2: n4.y2, anchorPointX: n4.anchorPointX, anchorPointY: n4.anchorPointY }, l3.iconFeatureIndex = n4.featureIndex;
        break;
      }
      for (let t5 = s3; t5 < c3; t5++) {
        let n4 = e3.get(t5);
        l3.verticalIconBox = { x1: n4.x1, y1: n4.y1, x2: n4.x2, y2: n4.y2, anchorPointX: n4.anchorPointX, anchorPointY: n4.anchorPointY }, l3.verticalIconFeatureIndex = n4.featureIndex;
        break;
      }
      return l3;
    }
    deserializeCollisionBoxes(e3) {
      this.collisionArrays = [];
      for (let t3 = 0; t3 < this.symbolInstances.length; t3++) {
        let n3 = this.symbolInstances.get(t3);
        this.collisionArrays.push(this._deserializeCollisionBoxesForSymbol(e3, n3.textBoxStartIndex, n3.textBoxEndIndex, n3.verticalTextBoxStartIndex, n3.verticalTextBoxEndIndex, n3.iconBoxStartIndex, n3.iconBoxEndIndex, n3.verticalIconBoxStartIndex, n3.verticalIconBoxEndIndex));
      }
    }
    hasTextData() {
      return this.text.segments.get().length > 0;
    }
    hasIconData() {
      return this.icon.segments.get().length > 0;
    }
    hasDebugData() {
      return this.textCollisionBox && this.iconCollisionBox;
    }
    hasTextCollisionBoxData() {
      return this.hasDebugData() && this.textCollisionBox.segments.get().length > 0;
    }
    hasIconCollisionBoxData() {
      return this.hasDebugData() && this.iconCollisionBox.segments.get().length > 0;
    }
    addIndicesForPlacedSymbol(e3, t3) {
      let n3 = e3.placedSymbolArray.get(t3), r3 = n3.vertexStartIndex + n3.numGlyphs * 4;
      for (let t5 = n3.vertexStartIndex; t5 < r3; t5 += 4) e3.indexArray.emplaceBack(t5, t5 + 2, t5 + 1), e3.indexArray.emplaceBack(t5 + 1, t5 + 2, t5 + 3);
    }
    getSortedSymbolIndexes(e3) {
      if (this.sortedAngle === e3 && this.symbolInstanceIndexes !== void 0) return this.symbolInstanceIndexes;
      let t3 = Math.sin(e3), n3 = Math.cos(e3), r3 = [], i3 = [], a3 = [];
      for (let e5 = 0; e5 < this.symbolInstances.length; ++e5) {
        a3.push(e5);
        let o3 = this.symbolInstances.get(e5);
        r3.push(Math.round(t3 * o3.anchorX + n3 * o3.anchorY) | 0), i3.push(o3.featureIndex);
      }
      return a3.sort((e5, t5) => r3[e5] - r3[t5] || i3[t5] - i3[e5]), a3;
    }
    addToSortKeyRanges(e3, t3) {
      let n3 = this.sortKeyRanges[this.sortKeyRanges.length - 1];
      (n3 == null ? void 0 : n3.sortKey) === t3 ? n3.symbolInstanceEnd = e3 + 1 : this.sortKeyRanges.push({ sortKey: t3, symbolInstanceStart: e3, symbolInstanceEnd: e3 + 1 });
    }
    sortFeatures(e3) {
      if (this.sortFeaturesByY && this.sortedAngle !== e3 && !(this.text.segments.get().length > 1 || this.icon.segments.get().length > 1)) {
        this.symbolInstanceIndexes = this.getSortedSymbolIndexes(e3), this.sortedAngle = e3, this.text.indexArray.clear(), this.icon.indexArray.clear(), this.featureSortOrder = [];
        for (let e5 of this.symbolInstanceIndexes) {
          let t3 = this.symbolInstances.get(e5);
          this.featureSortOrder.push(t3.featureIndex);
          let n3 = [t3.rightJustifiedTextSymbolIndex, t3.centerJustifiedTextSymbolIndex, t3.leftJustifiedTextSymbolIndex];
          for (let e6 = 0; e6 < n3.length; e6++) {
            let t5 = n3[e6];
            t5 >= 0 && n3.indexOf(t5) === e6 && this.addIndicesForPlacedSymbol(this.text, t5);
          }
          t3.verticalPlacedTextSymbolIndex >= 0 && this.addIndicesForPlacedSymbol(this.text, t3.verticalPlacedTextSymbolIndex), t3.placedIconSymbolIndex >= 0 && this.addIndicesForPlacedSymbol(this.icon, t3.placedIconSymbolIndex), t3.verticalPlacedIconSymbolIndex >= 0 && this.addIndicesForPlacedSymbol(this.icon, t3.verticalPlacedIconSymbolIndex);
        }
        this.text.indexBuffer && this.text.indexBuffer.updateData(this.text.indexArray), this.icon.indexBuffer && this.icon.indexBuffer.updateData(this.icon.indexArray);
      }
    }
  };
  W(`CircleBucket`, Hh, { omit: [`layers`] }), W(`FillBucket`, Gh, { omit: [`layers`] }), W(`FillExtrusionBucket`, Sl, { omit: [`layers`] }), W(`HeatmapBucket`, Kh, { omit: [`layers`] }), W(`LineBucket`, eg, { omit: [`layers`] }), W(`SymbolBucket`, gg, { omit: [`layers`, `collisionBoxArray`, `features`, `compareText`] }), No.fromPoints([new l(0, 0), new l(S, S)]);
  function _g(e3, t3) {
    return e3.x === t3.x && (e3.x < 0 || e3.x > 8192) || e3.y === t3.y && (e3.y < 0 || e3.y > 8192);
  }
  function vg(e3) {
    return e3.every((e5) => e5.x < 0) || e3.every((e5) => e5.x > 8192) || e3.every((e5) => e5.y < 0) || e3.every((e5) => e5.y > 8192);
  }
  function yg(e3) {
    return e3.x < 0 || e3.x >= 8192 || e3.y < 0 || e3.y >= 8192;
  }
  const bg = -32768, xg = { 1: [0, 7], 3: [0, 2, 5, 7], 5: [0, 1, 3, 4, 6, 7], 7: [0, 1, 2, 3, 4, 5, 6, 7] };
  function Sg(e3, t3, n3, r3, i3) {
    e3.emplaceBack(bg + t3 * 8 + r3, bg + n3 * 8 + i3);
  }
  var Cg = class {
    constructor(e3) {
      this.hasDependencies = false, this.bucket = e3;
    }
    populate(e3, t3, n3) {
      let r3 = this.bucket.layers[0], i3 = [], a3 = null, o3 = false, s3 = r3.type === `heatmap`;
      if (r3.type === `circle`) {
        let e5 = r3;
        a3 = e5.layout.get(`circle-sort-key`), o3 = !a3.isConstant(), s3 || (s3 = e5.paint.get(`circle-pitch-alignment`) === `map`);
      }
      let c3 = s3 ? t3.subdivisionGranularity.circle : 1, l3 = new G(this.bucket.zoom), u = this.bucket.layers[0]._featureFilter.needGeometry;
      for (let { feature: r4, id: s4, index: d3, sourceLayerIndex: f3 } of e3) {
        let e5 = Qu(r4, u);
        if (!this.bucket.layers[0]._featureFilter.filter(l3, e5, n3)) continue;
        let p3 = o3 ? a3.evaluate(e5, {}, n3) : void 0, m3 = { id: s4, properties: r4.properties, type: r4.type, sourceLayerIndex: f3, index: d3, geometry: u ? e5.geometry : Zu(r4), patterns: {}, sortKey: p3 };
        o3 ? i3.push(m3) : this.addBucketFeature(m3, r4, t3, n3, c3);
      }
      if (o3) {
        i3.sort((e5, t5) => e5.sortKey - t5.sortKey);
        for (let r4 of i3) this.addBucketFeature(r4, e3[r4.index].feature, t3, n3, c3);
      }
    }
    addBucketFeature(e3, t3, n3, r3, i3) {
      let { geometry: a3, index: o3, sourceLayerIndex: s3 } = e3;
      this.addFeature(e3, a3, o3, r3, i3), n3.featureIndex.insert(t3, a3, o3, s3, this.bucket.index);
    }
    build() {
      return this.bucket;
    }
    addFeature(e3, t3, n3, r3, i3 = 1) {
      let a3 = xg[i3];
      if (!a3) throw Error(`Invalid circle bucket granularity: ${i3}; valid values are 1, 3, 5, 7.`);
      let o3 = a3.length;
      for (let n4 of t3) for (let t5 of n4) {
        let n5 = t5.x, r4 = t5.y;
        if (yg(t5)) continue;
        let i4 = this.bucket.segments.prepareSegment(o3 * o3, this.bucket.layoutVertexArray, this.bucket.indexArray, e3.sortKey), s3 = i4.vertexLength;
        for (let e5 = 0; e5 < o3; e5++) for (let t6 = 0; t6 < o3; t6++) Sg(this.bucket.layoutVertexArray, n5, r4, a3[t6], a3[e5]);
        for (let e5 = 0; e5 < o3 - 1; e5++) for (let t6 = 0; t6 < o3 - 1; t6++) {
          let n6 = s3 + e5 * o3 + t6, r5 = s3 + (e5 + 1) * o3 + t6;
          this.bucket.indexArray.emplaceBack(n6, r5 + 1, n6 + 1), this.bucket.indexArray.emplaceBack(n6, r5, r5 + 1);
        }
        i4.vertexLength += o3 * o3, i4.primitiveLength += (o3 - 1) * (o3 - 1) * 2;
      }
      this.bucket.programConfigurations.populatePaintArrays(this.bucket.layoutVertexArray.length, e3, n3, { imagePositions: {}, canonical: r3 });
    }
  };
  function wg(e3, t3, n3) {
    let r3 = n3.patternDependencies, i3 = false;
    for (let n4 of t3) {
      let t5 = n4.paint.get(`${e3}-pattern`);
      t5.isConstant() || (i3 = true);
      let a3 = t5.constantOr(null);
      a3 && (i3 = true, r3[a3.to] = true, r3[a3.from] = true);
    }
    return i3;
  }
  function Tg(e3, t3, n3, r3, i3) {
    let { zoom: a3 } = r3, o3 = i3.patternDependencies;
    for (let r4 of t3) {
      let t5 = r4.paint.get(`${e3}-pattern`).value;
      if (t5.kind !== `constant`) {
        let e5 = t5.evaluate({ zoom: a3 - 1 }, n3, {}, i3.availableImages), s3 = t5.evaluate({ zoom: a3 }, n3, {}, i3.availableImages), c3 = t5.evaluate({ zoom: a3 + 1 }, n3, {}, i3.availableImages);
        e5 = (e5 == null ? void 0 : e5.name) ? e5.name : e5, s3 = (s3 == null ? void 0 : s3.name) ? s3.name : s3, c3 = (c3 == null ? void 0 : c3.name) ? c3.name : c3, o3[e5] = true, o3[s3] = true, o3[c3] = true, n3.patterns[r4.id] = { min: e5, mid: s3, max: c3 };
      }
    }
    return n3;
  }
  const Eg = /* @__PURE__ */ new Set(), Dg = [];
  let Og = false;
  function kg(e3, t3, n3 = 2) {
    let r3 = t3 && t3.length, i3 = r3 ? t3[0] * n3 : e3.length;
    Eg.size && Eg.clear();
    let a3 = Ag(e3, 0, i3, n3, true), o3 = [];
    if (!a3 || a3.next === a3.prev) return o3;
    let s3 = 0, c3 = 0, l3 = 0;
    if (r3 && (a3 = zg(e3, t3, a3, n3)), e3.length > 80 * n3) {
      s3 = e3[0], c3 = e3[1];
      let t5 = s3, r4 = c3;
      for (let a4 = n3; a4 < i3; a4 += n3) {
        let n4 = e3[a4], i4 = e3[a4 + 1];
        n4 < s3 && (s3 = n4), i4 < c3 && (c3 = i4), n4 > t5 && (t5 = n4), i4 > r4 && (r4 = i4);
      }
      l3 = Math.max(t5 - s3, r4 - c3), l3 = l3 === 0 ? 0 : 32767 / l3;
    }
    for (Mg(a3, o3, s3, c3, l3); Dg.length; ) Mg(Dg.pop(), o3, s3, c3, l3);
    return o3;
  }
  function Ag(e3, t3, n3, r3, i3) {
    let a3 = null;
    if (i3 === S_(e3, t3, n3, r3) > 0) for (let i4 = t3; i4 < n3; i4 += r3) a3 = y_(i4 / r3 | 0, e3[i4], e3[i4 + 1], a3);
    else for (let i4 = n3 - r3; i4 >= t3; i4 -= r3) a3 = y_(i4 / r3 | 0, e3[i4], e3[i4 + 1], a3);
    return a3 && f_(a3, a3.next) && (b_(a3), a3 = a3.next), a3;
  }
  function jg(e3, t3 = e3) {
    let n3 = t3 === e3, r3 = e3, i3;
    do
      i3 = false, r3 !== r3.next && (Eg.size === 0 || !Eg.has(r3)) && (f_(r3, r3.next) || d_(r3.prev, r3, r3.next) === 0) ? ((n3 || r3 === t3) && (t3 = r3.prev), Og = true, b_(r3), r3 = r3.prev, i3 = true) : (n3 || r3 !== t3) && (r3 = r3.next, i3 = !n3);
    while (i3 || r3 !== t3);
    return t3;
  }
  function Mg(e3, t3, n3, r3, i3) {
    i3 && i_(e3, n3, r3, i3);
    let a3 = e3, o3 = false, s3 = i3 ? Ng(e3) : false;
    for (; e3.prev !== e3.next; ) {
      let c3 = e3.prev, l3 = e3.next;
      if (d_(c3, e3, l3) < 0 && (s3 || (i3 ? Fg(e3, n3, r3, i3) : Pg(e3)))) t3.push(c3.i, e3.i, l3.i), b_(e3), e3 = l3, a3 = l3;
      else if (s3 = false, e3 = l3, e3 === a3) {
        if (Og = false, e3 = jg(e3), Og) {
          a3 = e3;
          continue;
        }
        if (!o3) {
          e3 = Ig(e3, t3), a3 = e3, o3 = true;
          continue;
        }
        Lg(e3);
        break;
      }
    }
  }
  function Ng(e3) {
    let t3 = e3;
    do {
      if (d_(t3.prev, t3, t3.next) >= 0) return false;
      t3 = t3.next;
    } while (t3 !== e3);
    return true;
  }
  function Pg(e3) {
    let t3 = e3.prev, n3 = e3, r3 = e3.next, i3 = t3.x, a3 = n3.x, o3 = r3.x, s3 = t3.y, c3 = n3.y, l3 = r3.y, u = Math.min(i3, a3, o3), d3 = Math.min(s3, c3, l3), f3 = Math.max(i3, a3, o3), p3 = Math.max(s3, c3, l3), m3 = r3.next;
    for (; m3 !== t3; ) {
      if (m3.x >= u && m3.x <= f3 && m3.y >= d3 && m3.y <= p3 && (i3 !== m3.x || s3 !== m3.y) && l_(i3, s3, a3, c3, o3, l3, m3.x, m3.y) && d_(m3.prev, m3, m3.next) >= 0) return false;
      m3 = m3.next;
    }
    return true;
  }
  function Fg(e3, t3, n3, r3) {
    let i3 = e3.prev, a3 = e3, o3 = e3.next, s3 = i3.x, c3 = a3.x, l3 = o3.x, u = i3.y, d3 = a3.y, f3 = o3.y, p3 = Math.min(s3, c3, l3), m3 = Math.min(u, d3, f3), h3 = Math.max(s3, c3, l3), g3 = Math.max(u, d3, f3), _3 = s_(p3, m3, t3, n3, r3), v3 = s_(h3, g3, t3, n3, r3), y3 = e3.prevZ;
    for (; y3 && y3.z >= _3; ) {
      if (y3.x >= p3 && y3.x <= h3 && y3.y >= m3 && y3.y <= g3 && y3 !== o3 && (s3 !== y3.x || u !== y3.y) && l_(s3, u, c3, d3, l3, f3, y3.x, y3.y) && d_(y3.prev, y3, y3.next) >= 0) return false;
      y3 = y3.prevZ;
    }
    let b3 = e3.nextZ;
    for (; b3 && b3.z <= v3; ) {
      if (b3.x >= p3 && b3.x <= h3 && b3.y >= m3 && b3.y <= g3 && b3 !== o3 && (s3 !== b3.x || u !== b3.y) && l_(s3, u, c3, d3, l3, f3, b3.x, b3.y) && d_(b3.prev, b3, b3.next) >= 0) return false;
      b3 = b3.nextZ;
    }
    return true;
  }
  function Ig(e3, t3) {
    let n3 = e3, r3 = false;
    do {
      let i3 = n3.prev, a3 = n3.next.next;
      p_(i3, n3, n3.next, a3, false) && g_(i3, a3) && g_(a3, i3) && (t3.push(i3.i, n3.i, a3.i), b_(n3), b_(n3.next), n3 = e3 = a3, r3 = true), n3 = n3.next;
    } while (n3 !== e3);
    return r3 ? jg(n3) : n3;
  }
  function Lg(e3) {
    let t3 = e3;
    do {
      let e5 = t3.next.next;
      for (; e5 !== t3.prev; ) {
        if (t3.i !== e5.i && u_(t3, e5)) {
          let n3 = v_(t3, e5);
          t3 = jg(t3, t3.next), n3 = jg(n3, n3.next), Dg.push(n3, t3);
          return;
        }
        e5 = e5.next;
      }
      t3 = t3.next;
    } while (t3 !== e3);
  }
  let Rg = false;
  function zg(e3, t3, n3, r3) {
    let i3 = [];
    for (let n4 = 0, a3 = t3.length; n4 < a3; n4++) {
      let o3 = Ag(e3, t3[n4] * r3, n4 < a3 - 1 ? t3[n4 + 1] * r3 : e3.length, r3, false);
      o3 === o3.next && Eg.add(o3), i3.push(c_(o3));
    }
    i3.sort(Bg), Kg(e3.length / r3, t3.length), qg(n3, n3), Rg = true;
    for (let e5 = 0; e5 < i3.length; e5++) n3 = Vg(i3[e5], n3);
    return Rg = false, jg(n3);
  }
  function Bg(e3, t3) {
    return e3.x - t3.x || e3.y - t3.y || (e3.next.y - e3.y) / (e3.next.x - e3.x) - (t3.next.y - t3.y) / (t3.next.x - t3.x);
  }
  function Vg(e3, t3) {
    let n3 = Zg(e3, t3);
    if (!n3) return t3;
    let r3 = v_(n3, e3);
    qg(n3, r3.next.next), jg(r3.prev, r3);
    let i3 = n3.prev;
    return d_(i3, n3, e3) === 0 && (i3.x - n3.x) * (e3.x - n3.x) + (i3.y - n3.y) * (e3.y - n3.y) < 0 ? n3 : jg(n3, n3.next);
  }
  let Hg = /* @__PURE__ */ new Float64Array(), Ug = 0;
  const Wg = [], Gg = [];
  function Kg(e3, t3) {
    let n3 = Math.ceil((e3 + 2 * t3) / 16) + t3 + 2;
    Hg.length < n3 * 4 && (Hg = new Float64Array(n3 * 4)), Ug = 0;
  }
  function qg(e3, t3) {
    let n3 = e3;
    do {
      let e5 = Ug++;
      Wg[e5] = n3;
      let r3 = n3.x, i3 = n3.y, a3 = n3.x, o3 = n3.y, s3 = 0;
      do {
        let t5 = n3.next;
        n3.z = e5, t5.x < r3 && (r3 = t5.x), t5.x > a3 && (a3 = t5.x), t5.y < i3 && (i3 = t5.y), t5.y > o3 && (o3 = t5.y), n3 = t5;
      } while (++s3 < 16 && n3 !== t3);
      Gg[e5] = n3;
      let c3 = e5 * 4;
      Hg[c3] = r3, Hg[c3 + 1] = i3, Hg[c3 + 2] = a3, Hg[c3 + 3] = o3;
    } while (n3 !== t3);
  }
  function Jg(e3, t3) {
    let n3 = e3.z * 4;
    t3.x < Hg[n3] && (Hg[n3] = t3.x), t3.y < Hg[n3 + 1] && (Hg[n3 + 1] = t3.y), t3.x > Hg[n3 + 2] && (Hg[n3 + 2] = t3.x), t3.y > Hg[n3 + 3] && (Hg[n3 + 3] = t3.y);
  }
  function Yg(e3) {
    let t3 = Gg[e3];
    for (; t3.prev.next !== t3; ) t3 = t3.next;
    return Gg[e3] = t3, t3;
  }
  function Xg(e3) {
    let t3 = Wg[e3];
    for (; t3.prev.next !== t3; ) t3 = t3.next;
    return Wg[e3] = t3, t3;
  }
  function Zg(e3, t3) {
    let n3 = t3, r3 = e3.x, i3 = e3.y, a3 = -1 / 0, o3;
    if (f_(e3, n3)) return n3;
    for (let t5 = 0, s4 = 0; t5 < Ug; t5++, s4 += 4) {
      if (i3 < Hg[s4 + 1] || i3 > Hg[s4 + 3] || Hg[s4] > r3 || Hg[s4 + 2] <= a3) continue;
      let c4 = Yg(t5);
      n3 = Xg(t5);
      do {
        if (f_(e3, n3.next)) return n3.next;
        if (i3 <= n3.y && i3 >= n3.next.y && n3.next.y !== n3.y) {
          let e5 = n3.x + (i3 - n3.y) * (n3.next.x - n3.x) / (n3.next.y - n3.y);
          if (e5 <= r3 && e5 > a3 && (a3 = e5, o3 = n3.x < n3.next.x ? n3 : n3.next, e5 === r3)) return o3;
        }
        n3 = n3.next;
      } while (n3 !== c4);
    }
    if (!o3) return null;
    let s3 = o3.x, c3 = o3.y, l3 = Math.min(i3, c3), u = Math.max(i3, c3), d3 = 1 / 0;
    for (let t5 = 0, f3 = 0; t5 < Ug; t5++, f3 += 4) {
      if (Hg[f3 + 2] < s3 || Hg[f3] > r3 || Hg[f3 + 3] < l3 || Hg[f3 + 1] > u) continue;
      let p3 = Yg(t5);
      n3 = Xg(t5);
      do {
        if (r3 >= n3.x && n3.x >= s3 && r3 !== n3.x && l_(i3 < c3 ? r3 : a3, i3, s3, c3, i3 < c3 ? a3 : r3, i3, n3.x, n3.y)) {
          let t6 = Math.abs(i3 - n3.y) / (r3 - n3.x);
          (g_(n3, e3) || n3.y === i3 && n3.next.y === i3 && n3.next.x > r3) && (t6 < d3 || t6 === d3 && (n3.x > o3.x || n3.x === o3.x && Qg(o3, n3))) && (o3 = n3, d3 = t6);
        }
        n3 = n3.next;
      } while (n3 !== p3);
    }
    return o3;
  }
  function Qg(e3, t3) {
    return d_(e3.prev, e3, t3.prev) < 0 && d_(t3.next, e3, e3.next) < 0;
  }
  const $g = [];
  let e_ = [], t_ = /* @__PURE__ */ new Uint32Array(), n_ = /* @__PURE__ */ new Uint32Array();
  const r_ = /* @__PURE__ */ new Uint32Array(256);
  function i_(e3, t3, n3, r3) {
    let i3 = e3, a3 = 0;
    do
      i3.z = s_(i3.x, i3.y, t3, n3, r3), $g[a3++] = i3, i3 = i3.next;
    while (i3 !== e3);
    a_(a3);
    let o3 = null;
    for (let e5 = 0; e5 < a3; e5++) {
      let t5 = $g[e5];
      t5.prevZ = o3, o3 && (o3.nextZ = t5), o3 = t5;
    }
    o3.nextZ = null, $g.fill(null, 0, a3), e_.fill(null, 0, a3);
  }
  function a_(e3) {
    if (e3 <= 32) for (let t3 = 1; t3 < e3; t3++) {
      let e5 = $g[t3], n3 = e5.z, r3 = t3 - 1;
      for (; r3 >= 0 && $g[r3].z > n3; ) $g[r3 + 1] = $g[r3], r3--;
      $g[r3 + 1] = e5;
    }
    else {
      t_.length < e3 && (t_ = new Uint32Array(e3), n_ = new Uint32Array(e3), e_ = Array(e3));
      for (let t3 = 0; t3 < e3; t3++) t_[t3] = $g[t3].z;
      o_(e3, $g, t_, e_, n_, 0), o_(e3, e_, n_, $g, t_, 8), o_(e3, $g, t_, e_, n_, 16), o_(e3, e_, n_, $g, t_, 24);
    }
  }
  function o_(e3, t3, n3, r3, i3, a3) {
    r_.fill(0);
    for (let t5 = 0; t5 < e3; t5++) r_[n3[t5] >>> a3 & 255]++;
    let o3 = 0;
    for (let e5 = 0; e5 < 256; e5++) {
      let t5 = r_[e5];
      r_[e5] = o3, o3 += t5;
    }
    for (let o4 = 0; o4 < e3; o4++) {
      let e5 = n3[o4], s3 = r_[e5 >>> a3 & 255]++;
      r3[s3] = t3[o4], i3[s3] = e5;
    }
  }
  function s_(e3, t3, n3, r3, i3) {
    return e3 = (e3 - n3) * i3 | 0, t3 = (t3 - r3) * i3 | 0, e3 = (e3 | e3 << 8) & 16711935, e3 = (e3 | e3 << 4) & 252645135, e3 = (e3 | e3 << 2) & 858993459, e3 = (e3 | e3 << 1) & 1431655765, t3 = (t3 | t3 << 8) & 16711935, t3 = (t3 | t3 << 4) & 252645135, t3 = (t3 | t3 << 2) & 858993459, t3 = (t3 | t3 << 1) & 1431655765, e3 | t3 << 1;
  }
  function c_(e3) {
    let t3 = e3, n3 = e3;
    do
      (t3.x < n3.x || t3.x === n3.x && t3.y < n3.y) && (n3 = t3), t3 = t3.next;
    while (t3 !== e3);
    return n3;
  }
  function l_(e3, t3, n3, r3, i3, a3, o3, s3) {
    return (i3 - o3) * (t3 - s3) >= (e3 - o3) * (a3 - s3) && (e3 - o3) * (r3 - s3) >= (n3 - o3) * (t3 - s3) && (n3 - o3) * (a3 - s3) >= (i3 - o3) * (r3 - s3);
  }
  function u_(e3, t3) {
    let n3 = f_(e3, t3) && d_(e3.prev, e3, e3.next) > 0 && d_(t3.prev, t3, t3.next) > 0;
    return e3.next.i !== t3.i && (n3 || g_(e3, t3) && g_(t3, e3) && (d_(e3.prev, e3, t3.prev) !== 0 || d_(e3, t3.prev, t3) !== 0)) && !h_(e3, t3) && (n3 || __(e3, t3));
  }
  function d_(e3, t3, n3) {
    return (t3.y - e3.y) * (n3.x - t3.x) - (t3.x - e3.x) * (n3.y - t3.y);
  }
  function f_(e3, t3) {
    return e3.x === t3.x && e3.y === t3.y;
  }
  function p_(e3, t3, n3, r3, i3 = true) {
    let a3 = d_(e3, t3, n3), o3 = d_(e3, t3, r3), s3 = d_(n3, r3, e3), c3 = d_(n3, r3, t3);
    return (a3 > 0 && o3 < 0 || a3 < 0 && o3 > 0) && (s3 > 0 && c3 < 0 || s3 < 0 && c3 > 0) ? true : i3 ? !!(a3 === 0 && m_(e3, n3, t3) || o3 === 0 && m_(e3, r3, t3) || s3 === 0 && m_(n3, e3, r3) || c3 === 0 && m_(n3, t3, r3)) : false;
  }
  function m_(e3, t3, n3) {
    return t3.x <= Math.max(e3.x, n3.x) && t3.x >= Math.min(e3.x, n3.x) && t3.y <= Math.max(e3.y, n3.y) && t3.y >= Math.min(e3.y, n3.y);
  }
  function h_(e3, t3) {
    let n3 = Math.min(e3.x, t3.x), r3 = Math.max(e3.x, t3.x), i3 = Math.min(e3.y, t3.y), a3 = Math.max(e3.y, t3.y), o3 = e3;
    do {
      let s3 = o3.next;
      if (o3.x > r3 && s3.x > r3 || o3.x < n3 && s3.x < n3 || o3.y > a3 && s3.y > a3 || o3.y < i3 && s3.y < i3) o3 = s3;
      else {
        if (o3.i !== e3.i && s3.i !== e3.i && o3.i !== t3.i && s3.i !== t3.i && p_(o3, s3, e3, t3)) return true;
        o3 = s3;
      }
    } while (o3 !== e3);
    return false;
  }
  function g_(e3, t3) {
    return d_(e3.prev, e3, e3.next) < 0 ? d_(e3, t3, e3.next) >= 0 && d_(e3, e3.prev, t3) >= 0 : d_(e3, t3, e3.prev) < 0 || d_(e3, e3.next, t3) < 0;
  }
  function __(e3, t3) {
    let n3 = e3, r3 = false, i3 = (e3.x + t3.x) / 2, a3 = (e3.y + t3.y) / 2;
    do {
      let e5 = n3.next;
      n3.y > a3 != e5.y > a3 && i3 < (e5.x - n3.x) * (a3 - n3.y) / (e5.y - n3.y) + n3.x && (r3 = !r3), n3 = e5;
    } while (n3 !== e3);
    return r3;
  }
  function v_(e3, t3) {
    let n3 = x_(e3.i, e3.x, e3.y), r3 = x_(t3.i, t3.x, t3.y), i3 = e3.next, a3 = t3.prev;
    return e3.next = t3, t3.prev = e3, n3.next = i3, i3.prev = n3, r3.next = n3, n3.prev = r3, a3.next = r3, r3.prev = a3, r3;
  }
  function y_(e3, t3, n3, r3) {
    let i3 = x_(e3, t3, n3);
    return r3 ? (i3.next = r3.next, i3.prev = r3, r3.next.prev = i3, r3.next = i3) : (i3.prev = i3, i3.next = i3), i3;
  }
  function b_(e3) {
    e3.next.prev = e3.prev, e3.prev.next = e3.next, e3.prevZ && (e3.prevZ.nextZ = e3.nextZ), e3.nextZ && (e3.nextZ.prevZ = e3.prevZ), Rg && Jg(e3.prev, e3.next);
  }
  function x_(e3, t3, n3) {
    return { i: e3, x: t3, y: n3, prev: null, next: null, z: 0, prevZ: null, nextZ: null };
  }
  function S_(e3, t3, n3, r3) {
    let i3 = 0;
    for (let a3 = t3, o3 = n3 - r3; a3 < n3; a3 += r3) i3 += (e3[o3] - e3[a3]) * (e3[a3 + 1] + e3[o3 + 1]), o3 = a3;
    return i3;
  }
  var C_ = class {
    constructor(e3, t3) {
      if (t3 > e3) throw Error(`Min granularity must not be greater than base granularity.`);
      this._baseZoomGranularity = e3, this._minGranularity = t3;
    }
    getGranularityForZoomLevel(e3) {
      let t3 = 1 << e3;
      return Math.max(Math.floor(this._baseZoomGranularity / t3), this._minGranularity, 1);
    }
  }, w_ = (_c2 = class {
    constructor(e3) {
      this.fill = e3.fill, this.line = e3.line, this.tile = e3.tile, this.stencil = e3.stencil, this.circle = e3.circle;
    }
  }, _c2.noSubdivision = new _c2({ fill: new C_(0, 0), line: new C_(0, 0), tile: new C_(0, 0), stencil: new C_(0, 0), circle: 1 }), _c2);
  W(`SubdivisionGranularityExpression`, C_), W(`SubdivisionGranularitySetting`, w_);
  const T_ = -32768, E_ = 32767;
  var D_ = class {
    constructor(e3, t3) {
      this._vertexBuffer = [], this._vertexDictionary = /* @__PURE__ */ new Map(), this._used = false, this._granularity = e3, this._granularityCellSize = S / e3, this._canonical = t3;
    }
    _getKey(e3, t3) {
      return e3 += 32768, t3 += 32768, e3 << 16 | t3;
    }
    _vertexToIndex(e3, t3) {
      if (e3 < -32768 || t3 < -32768 || e3 > 32767 || t3 > 32767) throw Error(`Vertex coordinates are out of signed 16 bit integer range.`);
      let n3 = Math.round(e3) | 0, r3 = Math.round(t3) | 0, i3 = this._getKey(n3, r3), a3 = this._vertexDictionary.get(i3);
      if (a3 !== void 0) return a3;
      let o3 = this._vertexBuffer.length / 2;
      return this._vertexDictionary.set(i3, o3), this._vertexBuffer.push(n3, r3), o3;
    }
    _subdivideTrianglesScanline(e3, t3) {
      if (this._granularity < 2) return N_(this._vertexBuffer, M_(e3, t3));
      let n3 = [], r3 = e3.length;
      for (let i3 = 0; i3 < r3; i3 += 3) {
        let r4 = [t3[e3[i3 + 0]], t3[e3[i3 + 1]], t3[e3[i3 + 2]]], a3 = [this._vertexBuffer[r4[0] * 2 + 0], this._vertexBuffer[r4[0] * 2 + 1], this._vertexBuffer[r4[1] * 2 + 0], this._vertexBuffer[r4[1] * 2 + 1], this._vertexBuffer[r4[2] * 2 + 0], this._vertexBuffer[r4[2] * 2 + 1]], o3 = 1 / 0, s3 = 1 / 0, c3 = -1 / 0, l3 = -1 / 0;
        for (let e5 = 0; e5 < 3; e5++) {
          let t5 = a3[e5 * 2], n4 = a3[e5 * 2 + 1];
          o3 = Math.min(o3, t5), c3 = Math.max(c3, t5), s3 = Math.min(s3, n4), l3 = Math.max(l3, n4);
        }
        if (o3 === c3 || s3 === l3) continue;
        let u = Math.floor(o3 / this._granularityCellSize), d3 = Math.ceil(c3 / this._granularityCellSize), f3 = Math.floor(s3 / this._granularityCellSize), p3 = Math.ceil(l3 / this._granularityCellSize);
        if (u === d3 && f3 === p3) n3.push(...r4);
        else for (let e5 = f3; e5 < p3; e5++) {
          let t5 = this._scanlineGenerateVertexRingForCellRow(e5, a3, r4);
          P_(this._vertexBuffer, t5, n3);
        }
      }
      return n3;
    }
    _scanlineGenerateVertexRingForCellRow(e3, t3, n3) {
      let r3 = e3 * this._granularityCellSize, i3 = r3 + this._granularityCellSize, a3 = [];
      for (let e5 = 0; e5 < 3; e5++) {
        let o3 = t3[e5 * 2], s3 = t3[e5 * 2 + 1], c3 = t3[(e5 + 1) * 2 % 6], l3 = t3[((e5 + 1) * 2 + 1) % 6], u = t3[(e5 + 2) * 2 % 6], d3 = t3[((e5 + 2) * 2 + 1) % 6], f3 = c3 - o3, p3 = l3 - s3, m3 = f3 === 0, h3 = p3 === 0, g3 = (r3 - s3) / p3, _3 = (i3 - s3) / p3, v3 = Math.min(g3, _3), y3 = Math.max(g3, _3);
        if (!h3 && (v3 >= 1 || y3 <= 0) || h3 && (s3 < r3 || s3 > i3)) {
          l3 >= r3 && l3 <= i3 && a3.push(n3[(e5 + 1) % 3]);
          continue;
        }
        if (!h3 && v3 > 0) {
          let e6 = o3 + f3 * v3, t5 = s3 + p3 * v3;
          a3.push(this._vertexToIndex(e6, t5));
        }
        let b3 = o3 + f3 * Math.max(v3, 0), x3 = o3 + f3 * Math.min(y3, 1);
        if (m3 || this._generateIntraEdgeVertices(a3, o3, s3, c3, l3, b3, x3), !h3 && y3 < 1) {
          let e6 = o3 + f3 * y3, t5 = s3 + p3 * y3;
          a3.push(this._vertexToIndex(e6, t5));
        }
        (h3 || l3 >= r3 && l3 <= i3) && a3.push(n3[(e5 + 1) % 3]), !h3 && (l3 <= r3 || l3 >= i3) && this._generateInterEdgeVertices(a3, o3, s3, c3, l3, u, d3, x3, r3, i3);
      }
      return a3;
    }
    _generateIntraEdgeVertices(e3, t3, n3, r3, i3, a3, o3) {
      let s3 = r3 - t3, c3 = i3 - n3, l3 = c3 === 0, u = l3 ? Math.min(t3, r3) : Math.min(a3, o3), d3 = l3 ? Math.max(t3, r3) : Math.max(a3, o3), f3 = Math.floor(u / this._granularityCellSize) + 1, p3 = Math.ceil(d3 / this._granularityCellSize) - 1;
      if (l3 ? t3 < r3 : a3 < o3) for (let r4 = f3; r4 <= p3; r4++) {
        let i4 = r4 * this._granularityCellSize, a4 = n3 + c3 * (i4 - t3) / s3;
        e3.push(this._vertexToIndex(i4, a4));
      }
      else for (let r4 = p3; r4 >= f3; r4--) {
        let i4 = r4 * this._granularityCellSize, a4 = n3 + c3 * (i4 - t3) / s3;
        e3.push(this._vertexToIndex(i4, a4));
      }
    }
    _generateInterEdgeVertices(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3) {
      let u = i3 - n3, d3 = a3 - r3, f3 = o3 - i3, p3 = (c3 - i3) / f3, m3 = (l3 - i3) / f3, h3 = Math.min(p3, m3), g3 = Math.max(p3, m3), _3 = r3 + d3 * h3, v3 = Math.floor(Math.min(_3, s3) / this._granularityCellSize) + 1, y3 = Math.ceil(Math.max(_3, s3) / this._granularityCellSize) - 1, b3 = s3 < _3, x3 = f3 === 0;
      if (x3 && (o3 === c3 || o3 === l3)) return;
      if (x3 || h3 >= 1 || g3 <= 0) {
        let e5 = t3 - a3, r4 = n3 - o3, i4 = (c3 - o3) / r4, u3 = (l3 - o3) / r4, d4 = a3 + e5 * Math.min(i4, u3);
        v3 = Math.floor(Math.min(d4, s3) / this._granularityCellSize) + 1, y3 = Math.ceil(Math.max(d4, s3) / this._granularityCellSize) - 1, b3 = s3 < d4;
      }
      let S3 = u > 0 ? l3 : c3;
      if (b3) for (let t5 = v3; t5 <= y3; t5++) {
        let n4 = t5 * this._granularityCellSize;
        e3.push(this._vertexToIndex(n4, S3));
      }
      else for (let t5 = y3; t5 >= v3; t5--) {
        let n4 = t5 * this._granularityCellSize;
        e3.push(this._vertexToIndex(n4, S3));
      }
    }
    _generateOutline(e3, t3) {
      let n3 = [], r3 = 0;
      for (let i3 of e3) {
        let e5 = this._granularity < 2 ? this._ringPathIndices(i3, r3, t3) : this._pointArrayToIndices(k_(i3, this._granularity, true));
        r3 += i3.length;
        let a3 = [];
        for (let t5 = 1; t5 < e5.length; t5++) a3.push(e5[t5 - 1]), a3.push(e5[t5]);
        n3.push(a3);
      }
      return n3;
    }
    _ringPathIndices(e3, t3, n3) {
      let r3 = n3.slice(t3, t3 + e3.length);
      return r3.length >= 2 && A_(e3) && r3.push(r3[0]), r3;
    }
    _handlePoles(e3) {
      let t3 = false, n3 = false;
      this._canonical && (this._canonical.y === 0 && (t3 = true), this._canonical.y === (1 << this._canonical.z) - 1 && (n3 = true)), (t3 || n3) && this._fillPoles(e3, t3, n3);
    }
    _ensureNoPoleVertices() {
      let e3 = this._vertexBuffer;
      for (let t3 = 0; t3 < e3.length; t3 += 2) {
        let n3 = e3[t3 + 1];
        n3 === -32768 && (e3[t3 + 1] = -32767), n3 === 32767 && (e3[t3 + 1] = 32766);
      }
    }
    _generatePoleQuad(e3, t3, n3, r3, i3, a3) {
      r3 > i3 == (a3 === -32768) ? (e3.push(n3), e3.push(t3), e3.push(this._vertexToIndex(r3, a3)), e3.push(this._vertexToIndex(i3, a3)), e3.push(n3), e3.push(this._vertexToIndex(r3, a3))) : (e3.push(t3), e3.push(n3), e3.push(this._vertexToIndex(r3, a3)), e3.push(n3), e3.push(this._vertexToIndex(i3, a3)), e3.push(this._vertexToIndex(r3, a3)));
    }
    _fillPoles(e3, t3, n3) {
      let r3 = this._vertexBuffer, i3 = S, a3 = e3.length;
      for (let o3 = 2; o3 < a3; o3 += 3) {
        let a4 = e3[o3 - 2], s3 = e3[o3 - 1], c3 = e3[o3], l3 = r3[a4 * 2], u = r3[a4 * 2 + 1], d3 = r3[s3 * 2], f3 = r3[s3 * 2 + 1], p3 = r3[c3 * 2], m3 = r3[c3 * 2 + 1];
        t3 && (u === 0 && f3 === 0 && this._generatePoleQuad(e3, a4, s3, l3, d3, T_), f3 === 0 && m3 === 0 && this._generatePoleQuad(e3, s3, c3, d3, p3, T_), m3 === 0 && u === 0 && this._generatePoleQuad(e3, c3, a4, p3, l3, T_)), n3 && (u === i3 && f3 === i3 && this._generatePoleQuad(e3, a4, s3, l3, d3, E_), f3 === i3 && m3 === i3 && this._generatePoleQuad(e3, s3, c3, d3, p3, E_), m3 === i3 && u === i3 && this._generatePoleQuad(e3, c3, a4, p3, l3, E_));
      }
    }
    _initializeVertices(e3) {
      let t3 = [];
      for (let n3 = 0; n3 < e3.length; n3 += 2) t3.push(this._vertexToIndex(e3[n3], e3[n3 + 1]));
      return t3;
    }
    subdividePolygonInternal(e3, t3) {
      var _a3;
      if (this._used) throw Error(`Subdivision: multiple use not allowed.`);
      this._used = true;
      let { flattened: n3, holeIndices: r3 } = j_(e3), i3 = this._initializeVertices(n3), a3;
      try {
        let e5 = kg(n3, r3);
        a3 = this._subdivideTrianglesScanline(e5, i3);
      } catch (e5) {
        console.error(e5);
      }
      let o3 = [];
      return t3 && (o3 = this._generateOutline(e3, i3)), this._ensureNoPoleVertices(), this._handlePoles(a3), this._granularity >= 2 && ((_a3 = this._canonical) == null ? void 0 : _a3.z) === 0 && (a3 = this._removeTrianglesOutsideTileX(a3), o3 = o3.map((e5) => this._removeLinesOutsideTileX(e5))), { verticesFlattened: this._vertexBuffer, indicesTriangles: a3, indicesLineList: o3 };
    }
    _vertexOutsideTileX(e3) {
      let t3 = this._vertexBuffer[e3 * 2];
      return t3 < 0 || t3 > 8192;
    }
    _removeTrianglesOutsideTileX(e3) {
      let t3 = [];
      for (let n3 = 0; n3 < e3.length; n3 += 3) this._vertexOutsideTileX(e3[n3]) || this._vertexOutsideTileX(e3[n3 + 1]) || this._vertexOutsideTileX(e3[n3 + 2]) || t3.push(e3[n3], e3[n3 + 1], e3[n3 + 2]);
      return t3;
    }
    _removeLinesOutsideTileX(e3) {
      let t3 = [];
      for (let n3 = 0; n3 < e3.length; n3 += 2) this._vertexOutsideTileX(e3[n3]) || this._vertexOutsideTileX(e3[n3 + 1]) || t3.push(e3[n3], e3[n3 + 1]);
      return t3;
    }
    _pointArrayToIndices(e3) {
      let t3 = [];
      for (let n3 of e3) t3.push(this._vertexToIndex(n3.x, n3.y));
      return t3;
    }
  };
  function O_(e3, t3, n3, r3 = true) {
    return new D_(n3, t3).subdividePolygonInternal(e3, r3);
  }
  function k_(e3, t3, n3 = false) {
    if (!e3 || e3.length < 1 || e3.length < 2) return [];
    let r3 = n3 && A_(e3);
    if (t3 < 2) return r3 ? [...e3, e3[0]] : [...e3];
    let i3 = Math.floor(S / t3), a3 = [];
    a3.push(new l(e3[0].x, e3[0].y));
    let o3 = e3.length, s3 = r3 ? o3 : o3 - 1;
    for (let t5 = 0; t5 < s3; t5++) {
      let n4 = e3[t5], r4 = t5 < o3 - 1 ? e3[t5 + 1] : e3[0], s4 = n4.x, c3 = n4.y, u = r4.x, d3 = r4.y, f3 = s4 !== u, p3 = c3 !== d3;
      if (!f3 && !p3) continue;
      let m3 = u - s4, h3 = d3 - c3, g3 = Math.abs(m3), _3 = Math.abs(h3), v3 = s4, y3 = c3;
      for (; ; ) {
        let e5 = m3 > 0 ? (Math.floor(v3 / i3) + 1) * i3 : (Math.ceil(v3 / i3) - 1) * i3, t6 = h3 > 0 ? (Math.floor(y3 / i3) + 1) * i3 : (Math.ceil(y3 / i3) - 1) * i3, n5 = Math.abs(v3 - e5), r5 = Math.abs(y3 - t6), o4 = Math.abs(v3 - u), s5 = Math.abs(y3 - d3), c4 = f3 ? n5 / g3 : 1 / 0, b4 = p3 ? r5 / _3 : 1 / 0;
        if ((o4 <= n5 || !f3) && (s5 <= r5 || !p3)) break;
        if (c4 < b4 && f3 || !p3) {
          v3 = e5, y3 += h3 * c4;
          let t7 = new l(v3, Math.round(y3));
          (a3[a3.length - 1].x !== t7.x || a3[a3.length - 1].y !== t7.y) && a3.push(t7);
        } else {
          v3 += m3 * b4, y3 = t6;
          let e6 = new l(Math.round(v3), y3);
          (a3[a3.length - 1].x !== e6.x || a3[a3.length - 1].y !== e6.y) && a3.push(e6);
        }
      }
      let b3 = new l(u, d3);
      (a3[a3.length - 1].x !== b3.x || a3[a3.length - 1].y !== b3.y) && a3.push(b3);
    }
    return a3;
  }
  function A_(e3) {
    return !e3[0].equals(e3[e3.length - 1]);
  }
  function j_(e3) {
    let t3 = [], n3 = [];
    for (let r3 of e3) if (r3.length !== 0) {
      r3 !== e3[0] && t3.push(n3.length / 2);
      for (let e5 of r3) n3.push(e5.x), n3.push(e5.y);
    }
    return { flattened: n3, holeIndices: t3 };
  }
  function M_(e3, t3) {
    let n3 = Array(e3.length);
    for (let r3 = 0; r3 < e3.length; r3++) n3[r3] = t3[e3[r3]];
    return n3;
  }
  function N_(e3, t3) {
    let n3 = [];
    for (let r3 = 0; r3 < t3.length; r3 += 3) {
      let i3 = t3[r3], a3 = t3[r3 + 1], o3 = t3[r3 + 2], s3 = e3[i3 * 2], c3 = e3[i3 * 2 + 1], l3 = e3[a3 * 2], u = e3[a3 * 2 + 1], d3 = e3[o3 * 2], f3 = e3[o3 * 2 + 1], p3 = l3 - s3, m3 = u - c3, h3 = d3 - s3;
      p3 * (f3 - c3) - m3 * h3 > 0 ? (n3.push(i3), n3.push(o3), n3.push(a3)) : (n3.push(i3), n3.push(a3), n3.push(o3));
    }
    return n3;
  }
  function P_(e3, t3, n3) {
    if (t3.length === 0) throw Error(`Subdivision vertex ring is empty.`);
    let r3 = 0, i3 = e3[t3[0] * 2];
    for (let n4 = 1; n4 < t3.length; n4++) {
      let a4 = e3[t3[n4] * 2];
      a4 < i3 && (i3 = a4, r3 = n4);
    }
    let a3 = t3.length, o3 = r3, s3 = (o3 + 1) % a3;
    for (; ; ) {
      let r4 = o3 - 1 >= 0 ? o3 - 1 : a3 - 1, i4 = (s3 + 1) % a3, c3 = e3[t3[r4] * 2], l3 = e3[t3[r4] * 2 + 1], u = e3[t3[i4] * 2], d3 = e3[t3[i4] * 2 + 1], f3 = e3[t3[o3] * 2], p3 = e3[t3[o3] * 2 + 1], m3 = e3[t3[s3] * 2], h3 = e3[t3[s3] * 2 + 1], g3 = false;
      if (c3 < u) g3 = true;
      else if (c3 > u) g3 = false;
      else {
        let e5 = h3 - p3, t5 = -(m3 - f3), n4 = p3 < h3 ? 1 : -1;
        ((c3 - f3) * e5 + (l3 - p3) * t5) * n4 > ((u - f3) * e5 + (d3 - p3) * t5) * n4 && (g3 = true);
      }
      if (g3) {
        let e5 = t3[r4], i5 = t3[o3], c4 = t3[s3];
        e5 !== i5 && e5 !== c4 && i5 !== c4 && n3.push(c4, i5, e5), o3--, o3 < 0 && (o3 = a3 - 1);
      } else {
        let e5 = t3[i4], r5 = t3[o3], c4 = t3[s3];
        e5 !== r5 && e5 !== c4 && r5 !== c4 && n3.push(c4, r5, e5), s3++, s3 >= a3 && (s3 = 0);
      }
      if (r4 === i4) break;
    }
  }
  function F_(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
    let l3 = i3.length / 2, u = o3 && s3 && c3;
    if (l3 < Jc.MAX_VERTEX_ARRAY_LENGTH) {
      let d3 = t3.prepareSegment(l3, n3, r3), f3 = d3.vertexLength;
      for (let e5 = 0; e5 < a3.length; e5 += 3) r3.emplaceBack(f3 + a3[e5], f3 + a3[e5 + 1], f3 + a3[e5 + 2]);
      d3.vertexLength += l3, d3.primitiveLength += a3.length / 3;
      let p3, m3;
      u && (m3 = o3.prepareSegment(l3, n3, s3), p3 = m3.vertexLength, m3.vertexLength += l3);
      for (let t5 = 0; t5 < i3.length; t5 += 2) e3(i3[t5], i3[t5 + 1]);
      if (u) for (let e5 of c3) {
        for (let t5 = 1; t5 < e5.length; t5 += 2) s3.emplaceBack(p3 + e5[t5 - 1], p3 + e5[t5]);
        m3.primitiveLength += e5.length / 2;
      }
    } else L_(t3, n3, r3, i3, a3, e3), u && R_(o3, n3, s3, i3, c3, e3), t3.forceNewSegmentOnNextPrepare(), o3 == null ? void 0 : o3.forceNewSegmentOnNextPrepare();
  }
  function I_(e3, t3, n3, r3, i3, a3, o3) {
    if (a3) {
      let a4 = r3.count;
      return n3(t3[i3 * 2], t3[i3 * 2 + 1]), e3[i3] = r3.count, r3.count++, o3.vertexLength++, a4;
    }
    return e3[i3];
  }
  function L_(e3, t3, n3, r3, i3, a3) {
    let o3 = [];
    for (let e5 = 0; e5 < r3.length / 2; e5++) o3.push(-1);
    let s3 = { count: 0 }, c3 = 0, l3 = e3.getOrCreateLatestSegment(t3, n3), u = l3.vertexLength;
    for (let d3 = 2; d3 < i3.length; d3 += 3) {
      let f3 = i3[d3 - 2], p3 = i3[d3 - 1], m3 = i3[d3], h3 = o3[f3] < c3, g3 = o3[p3] < c3, _3 = o3[m3] < c3, v3 = +!!h3 + +!!g3 + +!!_3;
      l3.vertexLength + v3 > Jc.MAX_VERTEX_ARRAY_LENGTH && (l3 = e3.createNewSegment(t3, n3), c3 = s3.count, h3 = true, g3 = true, _3 = true, u = 0);
      let y3 = I_(o3, r3, a3, s3, f3, h3, l3), b3 = I_(o3, r3, a3, s3, p3, g3, l3), x3 = I_(o3, r3, a3, s3, m3, _3, l3);
      n3.emplaceBack(u + y3 - c3, u + b3 - c3, u + x3 - c3), l3.primitiveLength++;
    }
  }
  function R_(e3, t3, n3, r3, i3, a3) {
    let o3 = [];
    for (let e5 = 0; e5 < r3.length / 2; e5++) o3.push(-1);
    let s3 = { count: 0 }, c3 = 0, l3 = e3.getOrCreateLatestSegment(t3, n3), u = l3.vertexLength;
    for (let d3 of i3) for (let i4 = 1; i4 < d3.length; i4 += 2) {
      let f3 = d3[i4 - 1], p3 = d3[i4], m3 = o3[f3] < c3, h3 = o3[p3] < c3, g3 = +!!m3 + +!!h3;
      l3.vertexLength + g3 > Jc.MAX_VERTEX_ARRAY_LENGTH && (l3 = e3.createNewSegment(t3, n3), c3 = s3.count, m3 = true, h3 = true, u = 0);
      let _3 = I_(o3, r3, a3, s3, f3, m3, l3), v3 = I_(o3, r3, a3, s3, p3, h3, l3);
      n3.emplaceBack(u + _3 - c3, u + v3 - c3), l3.primitiveLength++;
    }
  }
  function z_(e3, t3) {
    return t3 <= 0 || !e3 || e3.length === 0 ? e3 : e3.map((e5) => W_(e5, t3));
  }
  function B_(e3, t3) {
    let n3 = is(S / 2, S / 2, t3), r3 = Jo.fromLngLat(n3).meterInMercatorCoordinateUnits(), i3 = (1 << t3.z) * S;
    return e3 * r3 * i3;
  }
  const V_ = Math.cos(35 * Math.PI / 180);
  function H_(e3) {
    let t3 = [null];
    for (let n4 = 1; n4 < e3.length; n4++) {
      let r4 = e3[n4].sub(e3[n4 - 1]), i4 = !_g(e3[n4], e3[n4 - 1]) && r4.mag() > 0;
      t3.push(i4 ? r4._perp() : null);
    }
    let n3 = e3.length - 1, r3 = n3 > 1 && e3[0].equals(e3[n3]), i3 = [null];
    for (let e5 = 1; e5 <= n3; e5++) {
      let a3 = t3[e5];
      if (!a3) {
        i3.push(null);
        continue;
      }
      let o3 = r3 && e5 === 1 ? t3[n3] : t3[e5 - 1], s3 = r3 && e5 === n3 ? t3[1] : t3[e5 + 1];
      i3.push({ start: U_(a3, o3), end: U_(a3, s3) });
    }
    return i3;
  }
  function U_(e3, t3) {
    if (!t3) return e3.unit();
    let n3 = e3.mag(), r3 = t3.mag();
    return e3.x * t3.x + e3.y * t3.y < V_ * n3 * r3 || n3 >= 2 * r3 ? e3.unit() : r3 >= 2 * n3 ? t3.unit() : e3.add(t3)._unit();
  }
  function W_(e3, t3) {
    if (!e3 || e3.length < 3) return e3;
    let n3 = e3[0].x === e3[e3.length - 1].x && e3[0].y === e3[e3.length - 1].y, r3 = n3 ? e3.length - 1 : e3.length;
    if (r3 < 3) return e3;
    let i3 = [], a3 = _g(e3[r3 - 1], e3[0]);
    for (let n4 = 0; n4 < r3; n4++) {
      let o4 = e3[(n4 - 1 + r3) % r3], s3 = e3[n4], c3 = e3[(n4 + 1) % r3], l3 = _g(s3, c3);
      a3 || l3 ? i3.push(s3.clone()) : K_(i3, o4, s3, c3, t3), a3 = l3;
    }
    let o3 = G_(i3);
    return o3.length < 3 ? e3 : (n3 && o3.push(o3[0].clone()), o3);
  }
  function G_(e3) {
    let t3 = [];
    for (let n3 of e3) {
      let e5 = n3.round(), r3 = t3[t3.length - 1];
      ((r3 == null ? void 0 : r3.x) !== e5.x || (r3 == null ? void 0 : r3.y) !== e5.y) && t3.push(e5);
    }
    for (; t3.length > 1 && t3[0].x === t3[t3.length - 1].x && t3[0].y === t3[t3.length - 1].y; ) t3.pop();
    return t3;
  }
  function K_(e3, t3, n3, r3, i3) {
    let a3 = t3.sub(n3), o3 = r3.sub(n3), s3 = a3.mag(), c3 = o3.mag();
    if (s3 < 1e-6 || c3 < 1e-6) {
      e3.push(n3.clone());
      return;
    }
    a3._div(s3), o3._div(c3);
    let l3 = a3.x * o3.x + a3.y * o3.y;
    if (Math.abs(l3) > Math.cos(5 * Math.PI / 180)) {
      e3.push(n3.clone());
      return;
    }
    let u = 0.2, d3 = Math.min(i3, s3 * u, c3 * u), f3 = n3.add(a3.mult(d3)), p3 = n3.add(o3.mult(d3)), m3 = Math.sqrt((1 + l3) / 2), h3 = n3.add(a3.add(o3)._unit()._mult(d3 / m3)), g3 = f3.sub(h3).angleWith(p3.sub(h3)), _3 = Math.max(2, Math.ceil(Math.abs(g3) / (Math.PI / 6) - 1e-6));
    for (let t5 = 0; t5 <= _3; t5++) e3.push(f3.rotateAround(t5 / _3 * g3, h3));
  }
  var q_ = class {
    constructor(e3) {
      this.bucket = e3, this.hasDependencies = false, this.patternFeatures = [];
    }
    populate(e3, t3, n3) {
      this.hasDependencies = wg(`fill`, this.bucket.layers, t3);
      let r3 = this.bucket.layers[0].layout.get(`fill-sort-key`), i3 = !r3.isConstant(), a3 = [], o3 = new G(this.bucket.zoom), s3 = this.bucket.layers[0]._featureFilter.needGeometry, c3 = this.bucket.layers[0].paint.get(`fill-rounded-corner-distance`), l3 = c3 > 0 ? B_(c3, n3) : 0;
      for (let { feature: c4, id: u, index: d3, sourceLayerIndex: f3 } of e3) {
        let e5 = Qu(c4, s3);
        if (!this.bucket.layers[0]._featureFilter.filter(o3, e5, n3)) continue;
        let p3 = i3 ? r3.evaluate(e5, {}, n3, t3.availableImages) : void 0, m3 = { id: u, properties: c4.properties, type: c4.type, sourceLayerIndex: f3, index: d3, geometry: z_(s3 ? e5.geometry : Zu(c4), l3), patterns: {}, sortKey: p3 };
        i3 ? a3.push(m3) : this.addBucketFeature(m3, c4, t3, n3);
      }
      if (i3) {
        a3.sort((e5, t5) => e5.sortKey - t5.sortKey);
        for (let r4 of a3) this.addBucketFeature(r4, e3[r4.index].feature, t3, n3);
      }
    }
    addBucketFeature(e3, t3, n3, r3) {
      let { geometry: i3, index: a3, sourceLayerIndex: o3 } = e3;
      if (this.hasDependencies) {
        let t5 = Tg(`fill`, this.bucket.layers, e3, { zoom: this.bucket.zoom }, n3);
        this.patternFeatures.push(t5);
      } else this.addFeature(e3, i3, a3, r3, {}, n3.subdivisionGranularity);
      n3.featureIndex.insert(t3, i3, a3, o3, this.bucket.index);
    }
    build(e3) {
      if (!this.hasDependencies) return this.bucket;
      let { options: t3, canonical: n3, patternPositions: r3, patternMap: i3 } = e3;
      this.detectSdfPatterns(i3);
      for (let e5 of this.patternFeatures) this.addFeature(e5, e5.geometry, e5.index, n3, r3, t3.subdivisionGranularity);
      return this.bucket;
    }
    detectSdfPatterns(e3) {
      for (let t3 of this.patternFeatures) for (let n3 in t3.patterns) {
        let r3 = t3.patterns[n3];
        this.recordSdfPattern(n3, e3[r3.min]), this.recordSdfPattern(n3, e3[r3.mid]), this.recordSdfPattern(n3, e3[r3.max]);
      }
      for (let t3 of this.bucket.layers) {
        let n3 = t3.paint.get(`fill-pattern`).constantOr(null);
        n3 && (this.recordSdfPattern(t3.id, e3[n3.from.toString()]), this.recordSdfPattern(t3.id, e3[n3.to.toString()]));
      }
    }
    recordSdfPattern(e3, t3) {
      if (!t3) return;
      let n3 = t3.sdf === true, r3 = this.bucket.sdfPatterns[e3];
      r3 === void 0 ? this.bucket.sdfPatterns[e3] = n3 : r3 !== n3 && k(`Style sheet warning: Cannot mix SDF and non-SDF fill patterns in layer "${e3}"`);
    }
    addFeature(e3, t3, n3, r3, i3, a3) {
      for (let e5 of Ir(t3, 500)) {
        let t5 = O_(e5, r3, a3.fill.getGranularityForZoomLevel(r3.z)), n4 = this.bucket.layoutVertexArray;
        F_((e6, t6) => {
          n4.emplaceBack(e6, t6);
        }, this.bucket.segments, this.bucket.layoutVertexArray, this.bucket.indexArray, t5.verticesFlattened, t5.indicesTriangles, this.bucket.segments2, this.bucket.indexArray2, t5.indicesLineList);
      }
      this.bucket.programConfigurations.populatePaintArrays(this.bucket.layoutVertexArray.length, e3, n3, { imagePositions: i3, canonical: r3 });
    }
  };
  const J_ = 8192;
  function Y_(e3, t3, n3, r3, i3, a3, o3, s3) {
    e3.emplaceBack(t3, n3, Math.floor(r3 * J_) * 2 + o3, i3 * J_ * 2, a3 * J_ * 2, Math.round(s3));
  }
  var X_ = class {
    constructor(e3) {
      this.bucket = e3, this.hasDependencies = false;
    }
    populate(e3, t3, n3) {
      this.features = [], this.hasDependencies = wg(`fill-extrusion`, this.bucket.layers, t3);
      let r3 = new G(this.bucket.zoom), i3 = this.bucket.layers[0], a3 = i3.layout.get(`fill-extrusion-rounded-corner-distance`), o3 = a3 > 0 ? B_(a3, n3) : 0, s3 = i3._featureFilter.needGeometry;
      for (let { feature: a4, id: c3, index: l3, sourceLayerIndex: u } of e3) {
        let e5 = Qu(a4, s3);
        if (!i3._featureFilter.filter(r3, e5, n3)) continue;
        let d3 = { id: c3, sourceLayerIndex: u, index: l3, geometry: z_(s3 ? e5.geometry : Zu(a4), o3), properties: a4.properties, type: a4.type, patterns: {} };
        this.hasDependencies ? this.features.push(Tg(`fill-extrusion`, this.bucket.layers, d3, { zoom: this.bucket.zoom }, t3)) : this.addFeature(d3, d3.geometry, l3, n3, {}, t3.subdivisionGranularity), t3.featureIndex.insert(a4, d3.geometry, l3, u, this.bucket.index, true);
      }
    }
    build(e3) {
      if (!this.hasDependencies) return this.bucket;
      let { options: t3, canonical: n3, patternPositions: r3 } = e3;
      for (let e5 of this.features) {
        let { geometry: i3 } = e5;
        this.addFeature(e5, i3, e5.index, n3, r3, t3.subdivisionGranularity);
      }
      return this.bucket;
    }
    addFeature(e3, t3, n3, r3, i3, a3) {
      for (let n4 of Ir(t3, 500)) {
        let t5 = this.bucket.layoutVertexArray.length;
        this.processPolygon(r3, e3, n4, a3);
        let i4 = this.bucket.layoutVertexArray.length - t5;
        if (i4 === 0) continue;
        let o3 = Cl(n4);
        for (let e5 = 0; e5 < i4; e5++) this.bucket.centroidVertexArray.emplaceBack(o3.x, o3.y);
      }
      this.bucket.programConfigurations.populatePaintArrays(this.bucket.layoutVertexArray.length, e3, n3, { imagePositions: i3, canonical: r3 });
    }
    processPolygon(e3, t3, n3, r3) {
      if (n3.length < 1 || vg(n3[0])) return;
      let i3 = { segment: this.bucket.segments.prepareSegment(4, this.bucket.layoutVertexArray, this.bucket.indexArray) }, a3 = r3.fill.getGranularityForZoomLevel(e3.z), o3 = ed.types[t3.type] === `Polygon`;
      for (let e5 of n3) {
        if (vg(e5)) continue;
        let t5 = k_(e5, a3, o3);
        this._generateSideFaces(t5, i3);
      }
      if (!o3) return;
      let s3 = O_(n3, e3, a3, false), c3 = this.bucket.layoutVertexArray;
      F_((e5, t5) => {
        Y_(c3, e5, t5, 0, 0, 1, 1, 0);
      }, this.bucket.segments, this.bucket.layoutVertexArray, this.bucket.indexArray, s3.verticesFlattened, s3.indicesTriangles);
    }
    _generateSideFaces(e3, t3) {
      let n3 = 0, r3 = this.bucket.layers[0].layout.get(`fill-extrusion-rounded-corner-distance`) > 0 ? H_(e3) : null;
      for (let i3 = 1; i3 < e3.length; i3++) {
        let a3 = e3[i3], o3 = e3[i3 - 1];
        if (_g(a3, o3) || r3 && !r3[i3]) continue;
        t3.segment.vertexLength + 4 > Jc.MAX_VERTEX_ARRAY_LENGTH && (t3.segment = this.bucket.segments.prepareSegment(4, this.bucket.layoutVertexArray, this.bucket.indexArray));
        let s3 = a3.sub(o3)._perp()._unit(), { start: c3, end: l3 } = r3 ? r3[i3] : { start: s3, end: s3 }, u = o3.dist(a3);
        n3 + u > 32768 && (n3 = 0), Y_(this.bucket.layoutVertexArray, a3.x, a3.y, l3.x, l3.y, 0, 0, n3), Y_(this.bucket.layoutVertexArray, a3.x, a3.y, l3.x, l3.y, 0, 1, n3), n3 += u, Y_(this.bucket.layoutVertexArray, o3.x, o3.y, c3.x, c3.y, 0, 0, n3), Y_(this.bucket.layoutVertexArray, o3.x, o3.y, c3.x, c3.y, 0, 1, n3);
        let d3 = t3.segment.vertexLength;
        this.bucket.indexArray.emplaceBack(d3, d3 + 2, d3 + 1), this.bucket.indexArray.emplaceBack(d3 + 1, d3 + 2, d3 + 3), t3.segment.vertexLength += 4, t3.segment.primitiveLength += 2;
      }
    }
  };
  function Z_(e3, t3, n3, r3) {
    let i3 = [t3, n3];
    for (; i3.length; ) n3 = i3.pop(), t3 = i3.pop(), Q_(e3, t3, n3, r3, i3);
  }
  function Q_(e3, t3, n3, r3, i3) {
    let a3 = r3, o3 = t3 + (n3 - t3 >> 1), s3 = n3 - t3, c3, l3 = e3[t3], u = e3[t3 + 1], d3 = e3[n3], f3 = e3[n3 + 1];
    for (let r4 = t3 + 3; r4 < n3; r4 += 3) {
      let t5 = $_(e3[r4], e3[r4 + 1], l3, u, d3, f3);
      if (t5 > a3) c3 = r4, a3 = t5;
      else if (t5 === a3) {
        let e5 = Math.abs(r4 - o3);
        e5 < s3 && (c3 = r4, s3 = e5);
      }
    }
    a3 > r3 && (e3[c3 + 2] = a3, c3 - t3 > 3 && i3.push(t3, c3), n3 - c3 > 3 && i3.push(c3, n3));
  }
  function $_(e3, t3, n3, r3, i3, a3) {
    let o3 = i3 - n3, s3 = a3 - r3;
    if (o3 !== 0 || s3 !== 0) {
      let c3 = ((e3 - n3) * o3 + (t3 - r3) * s3) / (o3 * o3 + s3 * s3);
      c3 > 1 ? (n3 = i3, r3 = a3) : c3 > 0 && (n3 += o3 * c3, r3 += s3 * c3);
    }
    return o3 = e3 - n3, s3 = t3 - r3, o3 * o3 + s3 * s3;
  }
  function e1(e3, t3, n3, r3) {
    let i3 = { id: e3 ?? null, type: t3, geometry: n3, tags: r3, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0, worldOffset: 0 };
    if (t3 === `MultiPoint`) return s1(i3, n3, 0, n3.length), i3;
    let a3 = t3 === `Polygon` || t3 === `MultiPolygon`;
    for (let e5 = 0; e5 < n3.length; ) {
      let t5 = e5 + 2 + n3[e5] * 3;
      a3 && t1(n3[e5 + 1]) || s1(i3, n3, e5 + 2, t5), e5 = t5;
    }
    return i3;
  }
  function t1(e3) {
    return e3 < 0 || Object.is(e3, -0);
  }
  function n1(e3, t3, n3, r3) {
    return { id: e3 ?? null, type: `Point`, x: t3, y: n3, tags: r3 };
  }
  function r1(e3) {
    return e3.type === `Point` ? e3.x : e3.minX;
  }
  function i1(e3) {
    return e3.type === `Point` ? e3.y : e3.minY;
  }
  function a1(e3) {
    return e3.type === `Point` ? e3.x : e3.maxX;
  }
  function o1(e3) {
    return e3.type === `Point` ? e3.y : e3.maxY;
  }
  function s1(e3, t3, n3, r3) {
    for (let i3 = n3; i3 < r3; i3 += 3) e3.minX = Math.min(e3.minX, t3[i3]), e3.minY = Math.min(e3.minY, t3[i3 + 1]), e3.maxX = Math.max(e3.maxX, t3[i3]), e3.maxY = Math.max(e3.maxY, t3[i3 + 1]);
  }
  var c1 = class {
    projectX(e3) {
      return e3 / 360 + 0.5;
    }
    projectY(e3) {
      let t3 = Math.sin(e3 * Math.PI / 180), n3 = 0.5 - 0.25 * Math.log((1 + t3) / (1 - t3)) / Math.PI;
      return n3 < 0 ? 0 : n3 > 1 ? 1 : n3;
    }
    unprojectX(e3) {
      return (e3 - 0.5) * 360;
    }
    unprojectY(e3) {
      let t3 = (180 - e3 * 360) * Math.PI / 180;
      return 360 * Math.atan(Math.exp(t3)) / Math.PI - 90;
    }
  }, l1 = class {
    projectX(e3) {
      return e3;
    }
    projectY(e3) {
      return e3;
    }
    unprojectX(e3) {
      return e3;
    }
    unprojectY(e3) {
      return e3;
    }
  };
  const u1 = new c1(), d1 = new l1();
  function f1(e3) {
    return e3 === `unitSquare` ? d1 : u1;
  }
  function p1(e3, t3, n3) {
    let r3 = [];
    switch (e3.type) {
      case `FeatureCollection`:
        for (let i3 = 0; i3 < e3.features.length; i3++) m1(r3, e3.features[i3], t3, n3, i3);
        break;
      case `Feature`:
        m1(r3, e3, t3, n3);
        break;
      default:
        m1(r3, { type: `Feature`, geometry: e3, properties: void 0 }, t3, n3);
    }
    return r3;
  }
  function m1(e3, t3, n3, r3, i3) {
    let a3 = e3.length;
    if (h1(e3, t3, n3, i3), !r3) return;
    let o3 = g1(t3, n3, i3);
    o3 != null && (e3.length > a3 ? r3.delete(o3) : r3.set(o3, { ...t3, id: o3 }));
  }
  function h1(e3, t3, n3, r3, i3 = 0) {
    var _a3;
    if (!t3.geometry) return;
    if (i3 > 1024) throw Error(`GeometryCollection nesting exceeds supported depth: 1024`);
    if (t3.geometry.type === `GeometryCollection`) {
      _1(e3, t3, t3.geometry, n3, r3, i3 + 1);
      return;
    }
    if (!((_a3 = t3.geometry.coordinates) == null ? void 0 : _a3.length)) return;
    let a3 = g1(t3, n3, r3), o3 = (n3.tolerance / ((1 << n3.maxZoom) * n3.extent)) ** 2, s3 = f1(n3.coordinates);
    switch (t3.geometry.type) {
      case `Point`:
        e3.push(n1(a3, s3.projectX(t3.geometry.coordinates[0]), s3.projectY(t3.geometry.coordinates[1]), t3.properties));
        return;
      case `MultiPoint`:
        v1(e3, a3, t3.geometry, s3, t3.properties);
        return;
      case `LineString`:
        y1(e3, a3, t3.geometry.coordinates, o3, s3, n3, t3.properties);
        return;
      case `MultiLineString`:
        if (n3.lineMetrics) {
          for (let r4 of t3.geometry.coordinates) y1(e3, a3, r4, o3, s3, n3, t3.properties);
          return;
        }
        b1(e3, a3, `MultiLineString`, [t3.geometry.coordinates], o3, s3, t3.properties);
        return;
      case `Polygon`:
        b1(e3, a3, `Polygon`, [t3.geometry.coordinates], o3, s3, t3.properties);
        return;
      case `MultiPolygon`:
        b1(e3, a3, `MultiPolygon`, t3.geometry.coordinates, o3, s3, t3.properties);
        return;
      default:
        throw Error(`Input data is not a valid GeoJSON object.`);
    }
  }
  function g1(e3, t3, n3) {
    var _a3;
    return t3.promoteId ? (_a3 = e3.properties) == null ? void 0 : _a3[t3.promoteId] : t3.generateId ? n3 || 0 : e3.id;
  }
  function _1(e3, t3, n3, r3, i3, a3 = 0) {
    for (let o3 of n3.geometries) h1(e3, { id: t3.id, geometry: o3, properties: t3.properties }, r3, i3, a3);
  }
  function v1(e3, t3, n3, r3, i3) {
    let a3 = new Float64Array(n3.coordinates.length * 3);
    for (let e5 = 0; e5 < n3.coordinates.length; e5++) a3[e5 * 3] = r3.projectX(n3.coordinates[e5][0]), a3[e5 * 3 + 1] = r3.projectY(n3.coordinates[e5][1]);
    e3.push(e1(t3, `MultiPoint`, a3, i3));
  }
  function y1(e3, t3, n3, r3, i3, a3, o3) {
    if (!n3.length) return;
    let s3 = new Float64Array(2 + n3.length * 3);
    S1(n3, s3, 0, r3, false, false, i3);
    let c3 = e1(t3, `LineString`, s3, o3);
    a3.lineMetrics && (c3.start = 0, c3.end = c3.size = s3[1]), e3.push(c3);
  }
  function b1(e3, t3, n3, r3, i3, a3, o3) {
    let s3 = 0;
    for (let e5 of r3) for (let t5 of e5) t5.length && (s3 += 2 + t5.length * 3);
    if (!s3) return;
    let c3 = n3 !== `MultiLineString`, l3 = new Float64Array(s3), u = 0;
    for (let e5 of r3) {
      let t5 = true;
      for (let n4 of e5) n4.length && (u = S1(n4, l3, u, i3, c3, t5, a3), t5 = false);
    }
    e3.push(e1(t3, n3, l3, o3));
  }
  function x1(e3) {
    let t3 = Math.abs(e3);
    return Number.isNaN(t3) ? -1 / 0 : -t3;
  }
  function S1(e3, t3, n3, r3, i3, a3, o3) {
    let s3 = n3 + 2, c3, l3, u = 0, d3 = s3;
    for (let n4 = 0; n4 < e3.length; n4++) {
      let r4 = o3.projectX(e3[n4][0]), a4 = o3.projectY(e3[n4][1]);
      t3[d3] = r4, t3[d3 + 1] = a4, d3 += 3, n4 > 0 && (u += i3 ? (c3 * a4 - r4 * l3) / 2 : Math.sqrt((r4 - c3) ** 2 + (a4 - l3) ** 2)), c3 = r4, l3 = a4;
    }
    let f3 = d3 - 3;
    return t3[s3 + 2] = 1, r3 > 0 && Z_(t3, s3, f3, r3), t3[f3 + 2] = 1, t3[n3] = e3.length, t3[n3 + 1] = i3 && !a3 ? x1(u) : Math.abs(u), d3;
  }
  function C1(e3, t3 = u1) {
    return { type: `FeatureCollection`, features: e3.map((e5) => w1(e5, t3)) };
  }
  function w1(e3, t3 = u1) {
    let n3 = { type: `Feature`, geometry: T1(e3, t3), properties: e3.tags };
    return e3.id != null && (n3.id = e3.id), n3;
  }
  function T1(e3, t3) {
    switch (e3.type) {
      case `Point`:
        return { type: e3.type, coordinates: [t3.unprojectX(e3.x), t3.unprojectY(e3.y)] };
      case `MultiPoint`:
        return { type: e3.type, coordinates: O1(e3.geometry, e3.worldOffset, 0, e3.geometry.length, t3) };
      case `LineString`:
        return { type: e3.type, coordinates: E1(e3.geometry, e3.worldOffset, t3)[0] };
      case `MultiLineString`:
      case `Polygon`:
        return { type: e3.type, coordinates: E1(e3.geometry, e3.worldOffset, t3) };
      case `MultiPolygon`:
        return { type: e3.type, coordinates: D1(e3.geometry, e3.worldOffset, t3) };
    }
  }
  function E1(e3, t3, n3) {
    let r3 = [];
    for (let i3 = 0; i3 < e3.length; ) {
      let a3 = i3 + 2 + e3[i3] * 3;
      r3.push(O1(e3, t3, i3 + 2, a3, n3)), i3 = a3;
    }
    return r3;
  }
  function D1(e3, t3, n3) {
    let r3 = [];
    for (let i3 = 0; i3 < e3.length; ) {
      let a3 = i3 + 2 + e3[i3] * 3, o3 = O1(e3, t3, i3 + 2, a3, n3);
      !t1(e3[i3 + 1]) || !r3.length ? r3.push([o3]) : r3[r3.length - 1].push(o3), i3 = a3;
    }
    return r3;
  }
  function O1(e3, t3, n3, r3, i3) {
    let a3 = [];
    for (let o3 = n3; o3 < r3; o3 += 3) a3.push([i3.unprojectX(e3[o3] + t3), i3.unprojectY(e3[o3 + 1])]);
    return a3;
  }
  function k1(e3, t3, n3, r3, i3, a3, o3, s3) {
    if (n3 /= t3, r3 /= t3, a3 >= n3 && o3 < r3) return e3;
    if (o3 < n3 || a3 >= r3) return null;
    let c3 = [];
    for (let t5 of e3) {
      if (t5.type === `Point`) {
        let e6 = i3 === 0 ? t5.x : t5.y;
        e6 >= n3 && e6 < r3 && c3.push(t5);
        continue;
      }
      let e5 = i3 === 0 ? t5.minX : t5.minY, a4 = i3 === 0 ? t5.maxX : t5.maxY;
      e5 >= n3 && a4 < r3 ? c3.push(t5) : a4 < n3 || e5 >= r3 || (t5.type === `MultiPoint` ? A1(t5, c3, n3, r3, i3) : j1(t5, c3, n3, r3, i3, s3));
    }
    return c3.length ? c3 : null;
  }
  function A1(e3, t3, n3, r3, i3) {
    let a3 = e3.geometry, o3 = e3.worldOffset, s3 = i3 === 0 ? o3 : 0, c3 = 0, l3 = 0;
    for (let e5 = 0; e5 < a3.length; e5 += 3) {
      let t5 = a3[e5 + i3] + s3;
      t5 >= n3 && t5 <= r3 && (c3++, l3 = e5);
    }
    if (!c3) return;
    if (c3 === 1) {
      t3.push(n1(e3.id, a3[l3] + o3, a3[l3 + 1], e3.tags));
      return;
    }
    let u = new Float64Array(c3 * 3), d3 = 0;
    for (let e5 = 0; e5 < a3.length; e5 += 3) {
      let t5 = a3[e5 + i3] + s3;
      t5 >= n3 && t5 <= r3 && (u[d3] = a3[e5] + o3, u[d3 + 1] = a3[e5 + 1], u[d3 + 2] = a3[e5 + 2], d3 += 3);
    }
    t3.push(e1(e3.id, `MultiPoint`, u, e3.tags));
  }
  function j1(e3, t3, n3, r3, i3, a3) {
    let o3 = e3.geometry, s3 = e3.worldOffset, c3 = e3.type === `Polygon` || e3.type === `MultiPolygon`, l3 = 0;
    for (let e5 = 0; e5 < o3.length; ) {
      let t5 = e5 + 2 + o3[e5] * 3;
      l3 += M1(o3, s3, e5 + 2, t5, n3, r3, i3, c3), e5 = t5;
    }
    if (!l3) return;
    let u = a3.lineMetrics && e3.type === `LineString` ? e3 : null, d3 = [], f3 = new Float64Array(l3), p3 = 0, m3 = false;
    for (let e5 = 0; e5 < o3.length; ) {
      let t5 = e5 + 2 + o3[e5] * 3, a4 = o3[e5 + 1];
      c3 && (t1(a4) || (m3 = false), m3 || (a4 = Math.abs(a4)));
      let l4 = p3;
      p3 = N1(o3, s3, e5 + 2, t5, a4, f3, p3, n3, r3, i3, c3, u, d3), p3 > l4 && (m3 = true), e5 = t5;
    }
    if (p3 < l3 && (f3 = f3.subarray(0, p3)), u) {
      for (let n4 = 0, r4 = 0; n4 < f3.length; r4 += 2) {
        let i4 = n4 + 2 + f3[n4] * 3, a4 = e1(e3.id, `LineString`, n4 === 0 && i4 === f3.length ? f3 : f3.slice(n4, i4), e3.tags);
        a4.start = d3[r4], a4.end = d3[r4 + 1], a4.size = u.size, t3.push(a4), n4 = i4;
      }
      return;
    }
    if (c3) {
      t3.push(e1(e3.id, e3.type, f3, e3.tags));
      return;
    }
    let h3 = 2 + f3[0] * 3 === f3.length;
    t3.push(e1(e3.id, h3 ? `LineString` : `MultiLineString`, f3, e3.tags));
  }
  function M1(e3, t3, n3, r3, i3, a3, o3, s3) {
    let c3 = o3 === 0 ? t3 : 0, l3 = 0, u = 0, d3 = 0;
    for (let t5 = n3; t5 < r3 - 3; t5 += 3) {
      let n4 = e3[t5 + o3] + c3, r4 = e3[t5 + 3 + o3] + c3, f4 = false;
      n4 < i3 ? r4 >= i3 && d3++ : n4 > a3 ? r4 <= a3 && d3++ : d3++, r4 < i3 && n4 >= i3 && (d3++, f4 = true), r4 > a3 && n4 <= a3 && (d3++, f4 = true), !s3 && f4 && (u += d3, l3++, d3 = 0);
    }
    let f3 = e3[r3 - 3 + o3] + c3;
    return f3 >= i3 && f3 <= a3 && d3++, s3 && d3 >= 2 && d3++, d3 > 0 && (u += d3, l3++), u * 3 + l3 * 2;
  }
  function N1(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3) {
    let p3 = o3;
    a3[o3 + 1] = i3, o3 += 2;
    let m3 = o3, h3 = d3 ? d3.start : 0, g3 = h3, _3, v3;
    for (let y4 = n3; y4 < r3 - 3; y4 += 3) {
      let n4 = e3[y4] + t3, r4 = e3[y4 + 1], b4 = e3[y4 + 2], x4 = e3[y4 + 3] + t3, S4 = e3[y4 + 4], C3 = l3 === 0 ? n4 : r4, w3 = l3 === 0 ? x4 : S4, T3 = false;
      d3 && (_3 = Math.sqrt((n4 - x4) ** 2 + (r4 - S4) ** 2)), C3 < s3 ? w3 >= s3 && (v3 = P1(a3, o3, n4, r4, x4, S4, s3, l3), o3 += 3, d3 && (g3 = h3 + _3 * v3)) : C3 > c3 ? w3 <= c3 && (v3 = P1(a3, o3, n4, r4, x4, S4, c3, l3), o3 += 3, d3 && (g3 = h3 + _3 * v3)) : (a3[o3] = n4, a3[o3 + 1] = r4, a3[o3 + 2] = b4, o3 += 3), w3 < s3 && C3 >= s3 && (v3 = P1(a3, o3, n4, r4, x4, S4, s3, l3), o3 += 3, T3 = true), w3 > c3 && C3 <= c3 && (v3 = P1(a3, o3, n4, r4, x4, S4, c3, l3), o3 += 3, T3 = true), !u && T3 && (a3[p3] = (o3 - m3) / 3, d3 && (f3.push(g3, h3 + _3 * v3), g3 = d3.start), p3 = o3, a3[o3 + 1] = i3, o3 += 2, m3 = o3), d3 && (h3 += _3);
    }
    let y3 = r3 - 3, b3 = e3[y3] + t3, x3 = e3[y3 + 1], S3 = l3 === 0 ? b3 : x3;
    return S3 >= s3 && S3 <= c3 && (a3[o3] = b3, a3[o3 + 1] = x3, a3[o3 + 2] = e3[y3 + 2], o3 += 3), u && o3 - m3 >= 6 && (a3[o3 - 3] !== a3[m3] || a3[o3 - 2] !== a3[m3 + 1]) && (a3[o3] = a3[m3], a3[o3 + 1] = a3[m3 + 1], a3[o3 + 2] = a3[m3 + 2], o3 += 3), o3 === m3 ? p3 : (a3[p3] = (o3 - m3) / 3, d3 && f3.push(g3, d3.end), o3);
  }
  function P1(e3, t3, n3, r3, i3, a3, o3, s3) {
    let c3;
    return s3 === 0 ? (c3 = (o3 - n3) / (i3 - n3), e3[t3] = o3, e3[t3 + 1] = r3 + (a3 - r3) * c3) : (c3 = (o3 - r3) / (a3 - r3), e3[t3] = n3 + (i3 - n3) * c3, e3[t3 + 1] = o3), e3[t3 + 2] = 1, c3;
  }
  function F1(e3, t3) {
    if (!t3.wrap) return e3;
    let n3 = t3.buffer / t3.extent, r3 = e3, i3 = k1(e3, 1, -1 - n3, n3, 0, -1, 2, t3), a3 = k1(e3, 1, 1 - n3, 2 + n3, 0, -1, 2, t3);
    return !i3 && !a3 || (r3 = k1(e3, 1, -n3, 1 + n3, 0, -1, 2, t3) || [], i3 && (r3 = I1(i3, 1).concat(r3)), a3 && (r3 = r3.concat(I1(a3, -1)))), r3;
  }
  function I1(e3, t3) {
    let n3 = [];
    for (let r3 of e3) r3.type === `Point` ? n3.push(n1(r3.id, r3.x + t3, r3.y, r3.tags)) : n3.push({ ...r3, minX: r3.minX + t3, maxX: r3.maxX + t3, worldOffset: r3.worldOffset + t3 });
    return n3;
  }
  function L1(e3, t3, n3, r3) {
    let i3 = U1(t3, n3), a3 = [];
    if (i3.removeAll && (a3 = e3, e3 = [], r3 == null ? void 0 : r3.clear()), i3.remove.size || i3.add.size) {
      for (let e5 of i3.remove) r3 == null ? void 0 : r3.delete(e5);
      let t5 = [];
      for (let n4 of e3) (i3.remove.has(n4.id) || i3.add.has(n4.id)) && t5.push(n4);
      if (t5.length) {
        a3 = a3.concat(t5);
        let n4 = new Set(t5.map((e5) => e5.id));
        e3 = e3.filter((e5) => !n4.has(e5.id));
      }
      if (i3.add.size) {
        let t6 = p1({ type: `FeatureCollection`, features: Array.from(i3.add.values()) }, { ...n3, generateId: false }, r3);
        t6 = F1(t6, n3), a3 = a3.concat(t6), e3 = e3.concat(t6);
      }
    }
    if (i3.update.size) {
      let t5 = /* @__PURE__ */ new Map(), o3 = [];
      for (let n4 of e3) i3.update.has(n4.id) ? t5.set(n4.id, [...t5.get(n4.id) || [], n4]) : o3.push(n4);
      for (let [e5, s3] of i3.update) {
        let i4 = t5.get(e5);
        if (!i4 || i4.length === 0) {
          if (!(r3 == null ? void 0 : r3.has(e5))) continue;
          let t6 = z1(e5, s3, n3, r3);
          a3 = a3.concat(t6), o3 = o3.concat(t6);
          continue;
        }
        let c3 = R1(i4, s3, n3, r3);
        a3 = a3.concat(i4, c3), o3 = o3.concat(c3);
      }
      e3 = o3;
    }
    return { affected: a3, source: e3 };
  }
  function R1(e3, t3, n3, r3) {
    let i3 = !!t3.newGeometry, a3 = V1(t3);
    if (i3) {
      let i4 = e3[0], o3 = a3 ? H1(i4.tags, t3) : i4.tags;
      return B1(i4.id, t3.newGeometry, o3, n3, r3);
    }
    if (a3) {
      let n4 = [];
      for (let r4 of e3) {
        let e5 = { ...r4 };
        e5.tags = H1(e5.tags, t3), n4.push(e5);
      }
      return n4;
    }
    return e3;
  }
  function z1(e3, t3, n3, r3) {
    let i3 = r3.get(e3), a3 = V1(t3) ? H1(i3.properties, t3) : i3.properties;
    return t3.newGeometry ? B1(e3, t3.newGeometry, a3, n3, r3) : (r3.set(e3, { ...i3, properties: a3 }), []);
  }
  function B1(e3, t3, n3, r3, i3) {
    return F1(p1({ type: `FeatureCollection`, features: [{ type: `Feature`, id: e3, geometry: t3, properties: n3 }] }, { ...r3, promoteId: void 0, generateId: false }, i3), r3);
  }
  function V1(e3) {
    var _a3, _b2;
    return e3.removeAllProperties || ((_a3 = e3.removeProperties) == null ? void 0 : _a3.length) > 0 || ((_b2 = e3.addOrUpdateProperties) == null ? void 0 : _b2.length) > 0;
  }
  function H1(e3, t3) {
    if (t3.removeAllProperties) return {};
    let n3 = { ...e3 || {} };
    if (t3.removeProperties) for (let e5 of t3.removeProperties) delete n3[e5];
    if (t3.addOrUpdateProperties) for (let { key: e5, value: r3 } of t3.addOrUpdateProperties) n3[e5] = r3;
    return n3;
  }
  function U1(e3, t3) {
    var _a3, _b2;
    return e3 ? { removeAll: e3.removeAll, remove: new Set(e3.remove || []), add: new Map((_a3 = e3.add) == null ? void 0 : _a3.map((e5) => {
      var _a4;
      return [t3.promoteId ? (_a4 = e5.properties) == null ? void 0 : _a4[t3.promoteId] : e5.id, e5];
    })), update: new Map((_b2 = e3.update) == null ? void 0 : _b2.map((e5) => [e5.id, e5])) } : { remove: /* @__PURE__ */ new Set(), add: /* @__PURE__ */ new Map(), update: /* @__PURE__ */ new Map() };
  }
  const W1 = [Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array], $ = /* @__PURE__ */ new Uint32Array(96);
  var G1 = class e3 {
    static from(t3) {
      if (!t3 || t3.byteLength === void 0 || t3.buffer) throw Error(`Data must be an instance of ArrayBuffer or SharedArrayBuffer.`);
      let [n3, r3] = new Uint8Array(t3, 0, 2);
      if (n3 !== 219) throw Error(`Data does not appear to be in a KDBush format.`);
      let i3 = r3 >> 4;
      if (i3 !== 1) throw Error(`Got v${i3} data when expected v1.`);
      let a3 = W1[r3 & 15];
      if (!a3) throw Error(`Unrecognized array type.`);
      let [o3] = new Uint16Array(t3, 2, 1), [s3] = new Uint32Array(t3, 4, 1);
      return new e3(s3, o3, a3, void 0, t3);
    }
    constructor(e5, t3 = 64, n3 = Float64Array, r3 = ArrayBuffer, i3) {
      if (isNaN(e5) || e5 < 0) throw Error(`Unexpected numItems value: ${e5}.`);
      this.numItems = +e5, this.nodeSize = Math.min(Math.max(+t3, 2), 65535), this.ArrayType = n3, this.IndexArrayType = e5 < 65536 ? Uint16Array : Uint32Array;
      let a3 = W1.indexOf(this.ArrayType), o3 = e5 * 2 * this.ArrayType.BYTES_PER_ELEMENT, s3 = e5 * this.IndexArrayType.BYTES_PER_ELEMENT, c3 = (8 - s3 % 8) % 8;
      if (a3 < 0) throw Error(`Unexpected typed array class: ${n3}.`);
      if (i3) this.data = i3, this.ids = new this.IndexArrayType(i3, 8, e5), this.coords = new n3(i3, 8 + s3 + c3, e5 * 2), this._pos = e5 * 2, this._finished = true;
      else {
        let i4 = this.data = new r3(8 + o3 + s3 + c3);
        this.ids = new this.IndexArrayType(i4, 8, e5), this.coords = new n3(i4, 8 + s3 + c3, e5 * 2), this._pos = 0, this._finished = false, new Uint8Array(i4, 0, 2).set([219, 16 + a3]), new Uint16Array(i4, 2, 1)[0] = t3, new Uint32Array(i4, 4, 1)[0] = e5;
      }
    }
    add(e5, t3) {
      let n3 = this._pos >> 1;
      return this.ids[n3] = n3, this.coords[this._pos++] = e5, this.coords[this._pos++] = t3, n3;
    }
    finish() {
      let e5 = this._pos >> 1;
      if (e5 !== this.numItems) throw Error(`Added ${e5} items when expected ${this.numItems}.`);
      return K1(this.ids, this.coords, this.nodeSize, 0, this.numItems - 1, 0), this._finished = true, this;
    }
    range(e5, t3, n3, r3) {
      if (!this._finished) throw Error(`Data not yet indexed - call index.finish().`);
      let { ids: i3, coords: a3, nodeSize: o3 } = this;
      $[0] = 0, $[1] = i3.length - 1, $[2] = 0;
      let s3 = 3, c3 = [];
      for (; s3 > 0; ) {
        let l3 = $[--s3], u = $[--s3], d3 = $[--s3];
        if (u - d3 <= o3) {
          for (let o4 = d3; o4 <= u; o4++) {
            let s4 = a3[2 * o4], l4 = a3[2 * o4 + 1];
            s4 >= e5 && s4 <= n3 && l4 >= t3 && l4 <= r3 && c3.push(i3[o4]);
          }
          continue;
        }
        let f3 = d3 + u >> 1, p3 = a3[2 * f3], m3 = a3[2 * f3 + 1];
        p3 >= e5 && p3 <= n3 && m3 >= t3 && m3 <= r3 && c3.push(i3[f3]), (l3 === 0 ? e5 <= p3 : t3 <= m3) && ($[s3++] = d3, $[s3++] = f3 - 1, $[s3++] = 1 - l3), (l3 === 0 ? n3 >= p3 : r3 >= m3) && ($[s3++] = f3 + 1, $[s3++] = u, $[s3++] = 1 - l3);
      }
      return c3;
    }
    within(e5, t3, n3) {
      let r3 = [];
      return this.withinInto(e5, t3, n3, r3), r3;
    }
    withinInto(e5, t3, n3, r3) {
      if (!this._finished) throw Error(`Data not yet indexed - call index.finish().`);
      let { ids: i3, coords: a3, nodeSize: o3 } = this;
      $[0] = 0, $[1] = i3.length - 1, $[2] = 0;
      let s3 = 3, c3 = 0, l3 = n3 * n3;
      for (; s3 > 0; ) {
        let u = $[--s3], d3 = $[--s3], f3 = $[--s3];
        if (d3 - f3 <= o3) {
          for (let n4 = f3; n4 <= d3; n4++) X1(a3[2 * n4], a3[2 * n4 + 1], e5, t3) <= l3 && (r3[c3++] = i3[n4]);
          continue;
        }
        let p3 = f3 + d3 >> 1, m3 = a3[2 * p3], h3 = a3[2 * p3 + 1];
        X1(m3, h3, e5, t3) <= l3 && (r3[c3++] = i3[p3]), (u === 0 ? e5 - n3 <= m3 : t3 - n3 <= h3) && ($[s3++] = f3, $[s3++] = p3 - 1, $[s3++] = 1 - u), (u === 0 ? e5 + n3 >= m3 : t3 + n3 >= h3) && ($[s3++] = p3 + 1, $[s3++] = d3, $[s3++] = 1 - u);
      }
      return c3;
    }
  };
  function K1(e3, t3, n3, r3, i3, a3) {
    if (i3 - r3 <= n3) return;
    let o3 = r3 + i3 >> 1;
    q1(e3, t3, o3, r3, i3, a3), K1(e3, t3, n3, r3, o3 - 1, 1 - a3), K1(e3, t3, n3, o3 + 1, i3, 1 - a3);
  }
  function q1(e3, t3, n3, r3, i3, a3) {
    for (; i3 > r3; ) {
      if (i3 - r3 > 600) {
        let o4 = i3 - r3 + 1, s4 = n3 - r3 + 1, c4 = Math.log(o4), l3 = 0.5 * Math.exp(2 * c4 / 3), u = 0.5 * Math.sqrt(c4 * l3 * (o4 - l3) / o4) * (s4 - o4 / 2 < 0 ? -1 : 1);
        q1(e3, t3, n3, Math.max(r3, Math.floor(n3 - s4 * l3 / o4 + u)), Math.min(i3, Math.floor(n3 + (o4 - s4) * l3 / o4 + u)), a3);
      }
      let o3 = t3[2 * n3 + a3], s3 = r3, c3 = i3;
      for (J1(e3, t3, r3, n3), t3[2 * i3 + a3] > o3 && J1(e3, t3, r3, i3); s3 < c3; ) {
        for (J1(e3, t3, s3, c3), s3++, c3--; t3[2 * s3 + a3] < o3; ) s3++;
        for (; t3[2 * c3 + a3] > o3; ) c3--;
      }
      t3[2 * r3 + a3] === o3 ? J1(e3, t3, r3, c3) : (c3++, J1(e3, t3, c3, i3)), c3 <= n3 && (r3 = c3 + 1), n3 <= c3 && (i3 = c3 - 1);
    }
  }
  function J1(e3, t3, n3, r3) {
    Y1(e3, n3, r3), Y1(t3, 2 * n3, 2 * r3), Y1(t3, 2 * n3 + 1, 2 * r3 + 1);
  }
  function Y1(e3, t3, n3) {
    let r3 = e3[t3];
    e3[t3] = e3[n3], e3[n3] = r3;
  }
  function X1(e3, t3, n3, r3) {
    let i3 = e3 - n3, a3 = t3 - r3;
    return i3 * i3 + a3 * a3;
  }
  const Z1 = { minZoom: 0, maxZoom: 16, minPoints: 2, radius: 40, extent: 512, nodeSize: 64, log: false, generateId: false, reduce: null, map: (e3) => e3, coordinates: `lngLat`, wrap: true }, Q1 = 1073741824;
  function $1(e3) {
    return (e3 - 0.5) * Q1;
  }
  function e0(e3) {
    return e3 / Q1 + 0.5;
  }
  function t0(e3) {
    return Math.abs($1(e3)) < 2147483647;
  }
  var n0 = class {
    constructor(e3) {
      this.options = r0(e3), this.worldCoordinateHelper = f1(this.options.coordinates), this.trees = Array(this.options.maxZoom + 1), this.stride = this.options.reduce ? 5 : 4, this.clusterProps = [], this.points = [];
    }
    load(e3) {
      let t3 = [];
      for (let n3 of e3) {
        if (!n3.geometry) continue;
        let e5 = n3.geometry.type === `MultiPoint` ? n3.geometry.coordinates : [n3.geometry.coordinates];
        for (let [r3, i3] of e5) {
          let [e6, a3] = [this.worldCoordinateHelper.projectX(r3), this.worldCoordinateHelper.projectY(i3)];
          if (!this.options.wrap && !s0(e6, a3)) continue;
          let o3 = { id: n3.id, type: `Point`, x: e6, y: a3, tags: n3.properties };
          t3.push(o3);
        }
      }
      this.createIndex(t3);
    }
    initialize(e3) {
      let t3 = [];
      for (let n3 of e3) if (n3.type === `Point`) {
        if (!this.isClustered(n3.x, n3.y)) continue;
        t3.push(n3);
      } else if (n3.type === `MultiPoint`) for (let e5 = 0; e5 < n3.geometry.length; e5 += 3) {
        let r3 = n3.geometry[e5] + n3.worldOffset, i3 = n3.geometry[e5 + 1];
        this.isClustered(r3, i3) && t3.push({ id: n3.id, type: `Point`, x: r3, y: i3, tags: n3.tags });
      }
      this.createIndex(t3);
    }
    isClustered(e3, t3) {
      return this.options.wrap ? e3 >= 0 && e3 < 1 : s0(e3, t3);
    }
    updateIndex(e3, t3, n3) {
      this.options = r0({ ...n3.clusterOptions, coordinates: this.options.coordinates, wrap: this.options.wrap }), this.initialize(e3);
    }
    createIndex(e3) {
      let { log: t3, minZoom: n3, maxZoom: r3 } = this.options;
      this.trees = Array(r3 + 1), this.stride = this.options.reduce ? 5 : 4, this.clusterProps = [], t3 && console.time(`total time`);
      let i3 = `prepare ${e3.length} points`;
      t3 && console.time(i3), this.points = e3;
      let a3 = this.stride, o3 = r3 + 1, s3 = new Int32Array(e3.length * 2), c3 = new Int32Array(e3.length * a3), l3 = 0;
      for (let t5 = 0; t5 < e3.length; t5++) {
        let n4 = e3[t5];
        if (!t0(n4.x) || !t0(n4.y)) continue;
        s3[l3 * 2] = Math.round($1(n4.x)), s3[l3 * 2 + 1] = Math.round($1(n4.y));
        let r4 = l3 * a3;
        c3[r4 + 0] = o3, c3[r4 + 1] = t5, c3[r4 + 2] = -1, c3[r4 + 3] = 1, l3++;
      }
      let u = this.trees[r3 + 1] = this.createTree(s3, c3, l3);
      t3 && console.timeEnd(i3);
      let d3 = new Int32Array(l3 * 2), f3 = new Int32Array(l3 * a3);
      for (let e5 = r3; e5 >= n3; e5--) {
        let n4 = Date.now(), r4 = this.cluster(u, e5, d3, f3);
        this.isSameAsTree(u, f3, r4) || (u = this.createTree(d3.slice(0, r4 * 2), f3.slice(0, r4 * a3), r4)), this.trees[e5] = u, t3 && console.log(`z%d: %d clusters in %dms`, e5, u.numItems, Date.now() - n4);
      }
      t3 && console.timeEnd(`total time`);
    }
    getClusters(e3, t3) {
      return (this.options.wrap ? this.options.coordinates === `unitSquare` ? this.getClustersAcrossEdge(e3, t3) : this.getClustersInternal(e3, t3) : this.getClustersInWorld(e3, t3)).map((e5) => w1(e5, this.worldCoordinateHelper));
    }
    getClustersInWorld(e3, t3) {
      let n3 = this.options.coordinates !== `unitSquare`, r3 = this.worldCoordinateHelper.projectY(n3 ? Math.max(-90, Math.min(90, e3[1])) : e3[1]), i3 = this.worldCoordinateHelper.projectY(n3 ? Math.max(-90, Math.min(90, e3[3])) : e3[3]), a3 = Math.max(0, this.worldCoordinateHelper.projectX(e3[0])), o3 = Math.min(1, this.worldCoordinateHelper.projectX(e3[2]));
      return a3 > o3 ? [] : this.getClustersInRange([a3, Math.min(r3, i3), o3, Math.max(r3, i3)], t3);
    }
    getClustersAcrossEdge([e3, t3, n3, r3], i3) {
      if (n3 < e3 && (n3 += 1), n3 - e3 >= 1) return this.getClustersInRange([0, t3, 1, r3], i3);
      let a3 = Math.floor(e3), o3 = e3 - a3, s3 = n3 - a3;
      return s3 <= 1 ? this.getClustersInRange([o3, t3, s3, r3], i3) : this.getClustersInRange([o3, t3, 1, r3], i3).concat(this.getClustersInRange([0, t3, s3 - 1, r3], i3));
    }
    getClustersInternal(e3, t3) {
      let n3 = ((e3[0] + 180) % 360 + 360) % 360 - 180, r3 = Math.max(-90, Math.min(90, e3[1])), i3 = e3[2] === 180 ? 180 : ((e3[2] + 180) % 360 + 360) % 360 - 180, a3 = Math.max(-90, Math.min(90, e3[3]));
      if (e3[2] - e3[0] >= 360) n3 = -180, i3 = 180;
      else if (n3 > i3) {
        let e5 = this.getClustersInternal([n3, r3, 180, a3], t3), o3 = this.getClustersInternal([-180, r3, i3, a3], t3);
        return e5.concat(o3);
      }
      return this.getClustersInRange([this.worldCoordinateHelper.projectX(n3), this.worldCoordinateHelper.projectY(a3), this.worldCoordinateHelper.projectX(i3), this.worldCoordinateHelper.projectY(r3)], t3);
    }
    getClustersInRange([e3, t3, n3, r3], i3) {
      let a3 = this.trees[this.limitZoom(i3)], o3 = a3.range($1(e3), $1(t3), $1(n3), $1(r3)), s3 = a3.flatCoords, c3 = a3.flatData, l3 = [];
      for (let e5 of o3) {
        let t5 = this.stride * e5;
        l3.push(c3[t5 + 3] > 1 ? i0(s3, e5, c3, t5, this.clusterProps) : this.points[c3[t5 + 1]]);
      }
      return l3;
    }
    getChildren(e3) {
      let t3 = this.getOriginId(e3), n3 = this.getOriginZoom(e3), r3 = /* @__PURE__ */ Error(`No cluster with the specified id: ` + e3), i3 = this.trees[n3];
      if (!i3) throw r3;
      let a3 = i3.flatCoords, o3 = i3.flatData;
      if (t3 >= i3.numItems) throw r3;
      let s3 = this.options.radius / (this.options.extent * 2 ** (n3 - 1)) * Q1, c3 = a3[t3 * 2], l3 = a3[t3 * 2 + 1], u = i3.within(c3, l3, s3), d3 = [];
      for (let t5 of u) {
        let n4 = t5 * this.stride;
        o3[n4 + 2] === e3 && d3.push(o3[n4 + 3] > 1 ? a0(a3, t5, o3, n4, this.clusterProps, this.worldCoordinateHelper) : w1(this.points[o3[n4 + 1]], this.worldCoordinateHelper));
      }
      if (d3.length === 0) throw r3;
      return d3;
    }
    getLeaves(e3, t3, n3) {
      t3 || (t3 = 10), n3 || (n3 = 0);
      let r3 = [];
      return this.appendLeaves(r3, e3, t3, n3, 0), r3;
    }
    getTile(e3, t3, n3) {
      let r3 = this.trees[this.limitZoom(e3)];
      if (!r3) return null;
      let i3 = 2 ** e3;
      if (!this.options.wrap && (t3 < 0 || t3 >= i3 || n3 < 0 || n3 >= i3)) return null;
      let { extent: a3, radius: o3 } = this.options, s3 = o3 / a3, c3 = $1((n3 - s3) / i3), l3 = $1((n3 + 1 + s3) / i3), u = { features: [] };
      return this.addTileFeatures(r3.range($1((t3 - s3) / i3), c3, $1((t3 + 1 + s3) / i3), l3), r3, t3, n3, i3, u), this.options.wrap && t3 === 0 && this.addTileFeatures(r3.range($1(1 - s3 / i3), c3, $1(1), l3), r3, i3, n3, i3, u), this.options.wrap && t3 === i3 - 1 && this.addTileFeatures(r3.range($1(0), c3, $1(s3 / i3), l3), r3, -1, n3, i3, u), u;
    }
    getClusterExpansionZoom(e3) {
      return this.getOriginZoom(e3);
    }
    appendLeaves(e3, t3, n3, r3, i3) {
      let a3 = this.getChildren(t3);
      for (let t5 of a3) {
        let a4 = t5.properties;
        if ((a4 == null ? void 0 : a4.cluster) ? i3 + a4.point_count <= r3 ? i3 += a4.point_count : i3 = this.appendLeaves(e3, a4.cluster_id, n3, r3, i3) : i3 < r3 ? i3++ : e3.push(t5), e3.length === n3) break;
      }
      return i3;
    }
    createTree(e3, t3, n3) {
      let r3 = new G1(n3, this.options.nodeSize, Int32Array);
      for (let t5 = 0; t5 < n3; t5++) r3.add(e3[t5 * 2], e3[t5 * 2 + 1]);
      return r3.finish(), r3.flatCoords = e3, r3.flatData = t3, r3.data = null, r3;
    }
    isSameAsTree(e3, t3, n3) {
      if (n3 !== e3.numItems) return false;
      let r3 = e3.flatData;
      for (let e5 = 1; e5 < n3 * this.stride; e5 += this.stride) if (t3[e5] !== r3[e5]) return false;
      return true;
    }
    addTileFeatures(e3, t3, n3, r3, i3, a3) {
      let o3 = t3.flatCoords, s3 = t3.flatData;
      for (let t5 of e3) {
        let e5 = t5 * this.stride, c3 = s3[e5 + 3] > 1, l3, u, d3;
        if (c3) l3 = o0(s3, e5, this.clusterProps), u = e0(o3[t5 * 2]), d3 = e0(o3[t5 * 2 + 1]);
        else {
          let t6 = this.points[s3[e5 + 1]];
          l3 = t6.tags, u = t6.x, d3 = t6.y;
        }
        let f3 = { type: 1, geometry: [[Math.round(this.options.extent * (u * i3 - n3)), Math.round(this.options.extent * (d3 * i3 - r3))]], tags: l3 }, p3;
        p3 = c3 || this.options.generateId ? s3[e5 + 1] : this.points[s3[e5 + 1]].id, p3 !== void 0 && (f3.id = p3), a3.features.push(f3);
      }
    }
    limitZoom(e3) {
      return Math.max(this.options.minZoom, Math.min(Math.floor(+e3), this.options.maxZoom + 1));
    }
    cluster(e3, t3, n3, r3) {
      let { radius: i3, extent: a3, reduce: o3, minPoints: s3, maxZoom: c3 } = this.options, l3 = i3 / (a3 * 2 ** t3) * Q1, u = c3 + 1, d3 = e3.flatCoords, f3 = e3.flatData, p3 = this.stride, m3 = new Uint32Array(e3.numItems), h3 = 0;
      for (let i4 = 0; i4 < e3.numItems; i4++) {
        let a4 = i4 * p3;
        if (f3[a4 + 0] <= t3) continue;
        f3[a4 + 0] = t3;
        let c4 = d3[i4 * 2], g3 = d3[i4 * 2 + 1], _3 = e3.withinInto(c4, g3, l3, m3), v3 = f3[a4 + 3], y3 = v3;
        for (let e5 = 0; e5 < _3; e5++) {
          let n4 = m3[e5] * p3;
          f3[n4 + 0] > t3 && (y3 += f3[n4 + 3]);
        }
        if (y3 > v3 && y3 >= s3) {
          let e5 = c4 * v3, s4 = g3 * v3, l4, b3 = -1, x3 = (i4 << 5) + (t3 + 1) + this.points.length;
          for (let n4 = 0; n4 < _3; n4++) {
            let r4 = m3[n4], i5 = r4 * p3;
            if (f3[i5 + 0] <= t3) continue;
            f3[i5 + 0] = t3;
            let c5 = f3[i5 + 3];
            e5 += d3[r4 * 2] * c5, s4 += d3[r4 * 2 + 1] * c5, f3[i5 + 2] = x3, o3 && (l4 || (l4 = this.map(f3, a4, true), b3 = this.clusterProps.length, this.clusterProps.push(l4)), o3(l4, this.map(f3, i5)));
          }
          f3[a4 + 2] = x3, n3[h3 * 2] = Math.round(e5 / y3), n3[h3 * 2 + 1] = Math.round(s4 / y3);
          let S3 = h3 * p3;
          r3[S3 + 0] = u, r3[S3 + 1] = x3, r3[S3 + 2] = -1, r3[S3 + 3] = y3, o3 && (r3[S3 + 4] = b3), h3++;
        } else {
          n3[h3 * 2] = c4, n3[h3 * 2 + 1] = g3;
          for (let e5 = 0; e5 < p3; e5++) r3[h3 * p3 + e5] = f3[a4 + e5];
          if (h3++, y3 > 1) for (let e5 = 0; e5 < _3; e5++) {
            let i5 = m3[e5], a5 = i5 * p3;
            if (!(f3[a5 + 0] <= t3)) {
              f3[a5 + 0] = t3, n3[h3 * 2] = d3[i5 * 2], n3[h3 * 2 + 1] = d3[i5 * 2 + 1];
              for (let e6 = 0; e6 < p3; e6++) r3[h3 * p3 + e6] = f3[a5 + e6];
              h3++;
            }
          }
        }
      }
      return h3;
    }
    getOriginId(e3) {
      return e3 - this.points.length >> 5;
    }
    getOriginZoom(e3) {
      return (e3 - this.points.length) % 32;
    }
    map(e3, t3, n3) {
      if (e3[t3 + 3] > 1) {
        let r4 = this.clusterProps[e3[t3 + 4]];
        return n3 ? Object.assign({}, r4) : r4;
      }
      let r3 = this.points[e3[t3 + 1]].tags, i3 = this.options.map(r3);
      return n3 && i3 === r3 ? Object.assign({}, i3) : i3;
    }
  };
  function r0(e3) {
    let t3 = Object.assign(Object.create(Z1), e3);
    return t3.minZoom = Math.min(t3.minZoom, 30), t3.maxZoom = Math.min(t3.maxZoom, 30), t3;
  }
  function i0(e3, t3, n3, r3, i3) {
    return { id: n3[r3 + 1], type: `Point`, tags: o0(n3, r3, i3), x: e0(e3[t3 * 2]), y: e0(e3[t3 * 2 + 1]) };
  }
  function a0(e3, t3, n3, r3, i3, a3) {
    return { type: `Feature`, id: n3[r3 + 1], properties: o0(n3, r3, i3), geometry: { type: `Point`, coordinates: [a3.unprojectX(e0(e3[t3 * 2])), a3.unprojectY(e0(e3[t3 * 2 + 1]))] } };
  }
  function o0(e3, t3, n3) {
    let r3 = e3[t3 + 3], i3 = r3 >= 1e4 ? `${Math.round(r3 / 1e3)}k` : r3 >= 1e3 ? `${Math.round(r3 / 100) / 10}k` : r3, a3 = e3[t3 + 4], o3 = a3 === -1 ? {} : Object.assign({}, n3[a3]);
    return Object.assign(o3, { cluster: true, cluster_id: e3[t3 + 1], point_count: r3, point_count_abbreviated: i3 });
  }
  function s0(e3, t3) {
    return e3 >= 0 && e3 <= 1 && t3 >= 0 && t3 <= 1;
  }
  const c0 = `geojsonvt_clip_start`, l0 = `geojsonvt_clip_end`;
  function u0(e3) {
    return e3.extent + e3.buffer <= 32767 ? Int16Array : Int32Array;
  }
  function d0(e3, t3, n3, r3, i3, a3 = u0(i3)) {
    let o3 = t3 === i3.maxZoom ? 0 : i3.tolerance / ((1 << t3) * i3.extent), s3 = { features: [], source: null, x: n3, y: r3, z: t3, minX: 2, minY: 1, maxX: -1, maxY: 0, numPoints: 0, numSimplified: 0, numFeatures: e3.length }, c3 = { z2: 1 << t3, tx: n3, ty: r3, extent: i3.extent, CoordArray: a3 };
    for (let t5 of e3) f0(s3, t5, o3, i3, c3);
    return s3;
  }
  function f0(e3, t3, n3, r3, i3) {
    t3.type === `Point` ? p0(e3, t3, i3) : (e3.minX = Math.min(e3.minX, t3.minX), e3.minY = Math.min(e3.minY, t3.minY), e3.maxX = Math.max(e3.maxX, t3.maxX), e3.maxY = Math.max(e3.maxY, t3.maxY), t3.type === `MultiPoint` ? m0(e3, t3, i3) : h0(e3, t3, n3, r3, i3));
  }
  function p0(e3, t3, n3) {
    e3.minX = Math.min(e3.minX, t3.x), e3.minY = Math.min(e3.minY, t3.y), e3.maxX = Math.max(e3.maxX, t3.x), e3.maxY = Math.max(e3.maxY, t3.y), e3.numPoints++, e3.numSimplified++;
    let r3 = { type: 4, tags: t3.tags || null, x: b0(t3.x, n3.tx, n3), y: b0(t3.y, n3.ty, n3) };
    t3.id !== null && (r3.id = t3.id), e3.features.push(r3);
  }
  function m0(e3, t3, n3) {
    let r3 = t3.geometry.length / 3;
    if (!r3) return;
    let i3 = x0(t3.geometry, t3.worldOffset, n3);
    e3.numPoints += r3, e3.numSimplified += r3;
    let a3 = { type: 1, tags: t3.tags || null, geometry: i3 };
    t3.id !== null && (a3.id = t3.id), e3.features.push(a3);
  }
  function h0(e3, t3, n3, r3, i3) {
    let a3 = t3.type === `Polygon` || t3.type === `MultiPolygon`, o3 = t3.geometry, s3 = [];
    for (let r4 = 0; r4 < o3.length; ) {
      let c4 = r4 + 2 + o3[r4] * 3;
      g0(s3, o3, t3.worldOffset, r4 + 2, c4, o3[r4 + 1], e3, n3, a3, i3), r4 = c4;
    }
    if (!s3.length) return;
    let c3 = t3.tags || null;
    if (t3.type === `LineString` && r3.lineMetrics) {
      c3 = {};
      for (let e5 in t3.tags) c3[e5] = t3.tags[e5];
      c3[c0] = t3.start / t3.size, c3[l0] = t3.end / t3.size;
    }
    let l3 = { type: a3 ? 3 : 2, tags: c3, geometry: s3 };
    t3.id !== null && (l3.id = t3.id), e3.features.push(l3);
  }
  function g0(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3) {
    let u = s3 * s3, d3 = (i3 - r3) / 3;
    if (o3.numPoints += d3, s3 > 0 && Math.abs(a3) < (c3 ? u : s3)) return;
    let f3 = i3 - 3;
    for (; f3 > r3 && s3 > 0 && t3[f3 + 2] <= u; ) f3 -= 3;
    let p3 = t3[f3] + n3, m3 = t3[f3 + 1], h3 = 0, g3 = 0;
    for (let e5 = r3; e5 < i3; e5 += 3) (s3 === 0 || t3[e5 + 2] > u) && (h3 += (t3[e5] + n3 - p3) * (t3[e5 + 1] + m3), p3 = t3[e5] + n3, m3 = t3[e5 + 1], g3++);
    o3.numSimplified += g3;
    let _3 = c3 && h3 > 0 == !t1(a3), v3 = _0(t3, n3, r3, i3, s3, g3, _3, l3);
    c3 && v0(t3, n3, r3, i3, s3, _3, v3) && y0(v3), e3.push(v3);
  }
  function _0(e3, t3, n3, r3, i3, a3, o3, s3, c3 = s3.CoordArray) {
    let l3 = i3 * i3, u = c3 === Int16Array ? 32767 : 2147483647, d3 = new c3(a3 * 2), f3 = o3 ? d3.length - 2 : 0;
    for (let p3 = n3; p3 < r3; p3 += 3) if (i3 === 0 || e3[p3 + 2] > l3) {
      let l4 = b0(e3[p3] + t3, s3.tx, s3), m3 = b0(e3[p3 + 1], s3.ty, s3);
      if (c3 !== Float64Array && !(Math.abs(l4) <= u && Math.abs(m3) <= u)) return _0(e3, t3, n3, r3, i3, a3, o3, s3, Float64Array);
      d3[f3] = l4, d3[f3 + 1] = m3, f3 += o3 ? -2 : 2;
    }
    return d3;
  }
  function v0(e3, t3, n3, r3, i3, a3, o3) {
    let s3 = i3 * i3, c3 = a3 ? -3 : 3, l3 = 0, u = 0, d3 = 0, f3 = 0, p3 = 0, m3 = 0, h3 = 0, g3 = 0, _3 = 0;
    for (let v3 = a3 ? r3 - 3 : n3; v3 >= n3 && v3 < r3; v3 += c3) if (!(i3 > 0 && !(e3[v3 + 2] > s3))) {
      if (_3 === 0) l3 = e3[v3] + t3, u = e3[v3 + 1];
      else {
        let n4 = e3[v3] + t3 - l3, r4 = e3[v3 + 1] - u, i4 = o3[_3] - o3[0], a4 = o3[_3 + 1] - o3[1];
        h3 += d3 * r4 - n4 * f3, g3 += p3 * a4 - i4 * m3, d3 = n4, f3 = r4, p3 = i4, m3 = a4;
      }
      _3 += 2;
    }
    return h3 * g3 < 0;
  }
  function y0(e3) {
    for (let t3 = 0, n3 = e3.length - 2; t3 < n3; t3 += 2, n3 -= 2) {
      let r3 = e3[t3], i3 = e3[t3 + 1];
      e3[t3] = e3[n3], e3[t3 + 1] = e3[n3 + 1], e3[n3] = r3, e3[n3 + 1] = i3;
    }
  }
  function b0(e3, t3, n3) {
    return Math.round(n3.extent * (e3 * n3.z2 - t3));
  }
  function x0(e3, t3, n3, r3 = n3.CoordArray) {
    let i3 = r3 === Int16Array ? 32767 : 2147483647, a3 = new r3(e3.length / 3 * 2);
    for (let o3 = 0, s3 = 0; o3 < e3.length; o3 += 3, s3 += 2) {
      let c3 = b0(e3[o3] + t3, n3.tx, n3), l3 = b0(e3[o3 + 1], n3.ty, n3);
      if (r3 !== Float64Array && !(Math.abs(c3) <= i3 && Math.abs(l3) <= i3)) return x0(e3, t3, n3, Float64Array);
      a3[s3] = c3, a3[s3 + 1] = l3;
    }
    return a3;
  }
  function S0(e3) {
    let t3 = [];
    for (let n3 of e3.features) t3.push(C0(n3));
    return { features: t3 };
  }
  function C0(e3) {
    let t3;
    return t3 = e3.type === 4 ? { type: 1, tags: e3.tags, geometry: [[e3.x, e3.y]] } : e3.type === 1 ? { type: 1, tags: e3.tags, geometry: w0(e3.geometry) } : { type: e3.type, tags: e3.tags, geometry: e3.geometry.map(w0) }, e3.id !== void 0 && (t3.id = e3.id), t3;
  }
  function w0(e3) {
    let t3 = [];
    for (let n3 = 0; n3 < e3.length; n3 += 2) t3.push([e3[n3], e3[n3 + 1]]);
    return t3;
  }
  var T0 = class {
    constructor(e3) {
      this.options = e3, this.total = 0, this.stats = {}, this.tiles = {}, this.tileCoords = [], this.stats = {}, this.total = 0;
    }
    initialize(e3) {
      this.splitTile(this.clipToWorld(e3), 0, 0, 0), this.options.debug && (e3.length && console.log(`features: %d, points: %d`, this.tiles[0].numFeatures, this.tiles[0].numPoints), console.timeEnd(`generate tiles`), console.log(`tiles generated:`, this.total, JSON.stringify(this.stats)));
    }
    updateIndex(e3, t3, n3) {
      n3.debug > 1 && (console.log(`invalidating tiles`), console.time(`invalidating`)), this.invalidateTiles(t3), n3.debug > 1 && console.timeEnd(`invalidating`);
      let [r3, i3, a3] = [0, 0, 0], o3 = this.clipToWorld(e3), s3 = d0(o3, r3, i3, a3, n3);
      s3.source = o3;
      let c3 = E0(r3, i3, a3);
      if (this.tiles[c3] = s3, this.tileCoords.push({ z: r3, x: i3, y: a3, id: c3 }), n3.debug) {
        let e5 = `z${r3}`;
        this.stats[e5] = (this.stats[e5] || 0) + 1, this.total++;
      }
    }
    getClusterExpansionZoom(e3) {
      return null;
    }
    getChildren(e3) {
      return null;
    }
    getLeaves(e3, t3, n3) {
      return null;
    }
    getTile(e3, t3, n3) {
      let { debug: r3 } = this.options, i3 = 1 << e3;
      if (!this.options.wrap && (t3 < 0 || t3 >= i3)) return null;
      t3 = t3 + i3 & i3 - 1;
      let a3 = E0(e3, t3, n3);
      if (this.tiles[a3]) return S0(this.tiles[a3]);
      r3 > 1 && console.log(`drilling down to z%d-%d-%d`, e3, t3, n3);
      let o3 = e3, s3 = t3, c3 = n3, l3;
      for (; !l3 && o3 > 0; ) o3--, s3 >>= 1, c3 >>= 1, l3 = this.tiles[E0(o3, s3, c3)];
      return !(l3 == null ? void 0 : l3.source) || (r3 > 1 && (console.log(`found parent tile z%d-%d-%d`, o3, s3, c3), console.time(`drilling down`)), this.splitTile(l3.source, o3, s3, c3, e3, t3, n3), r3 > 1 && console.timeEnd(`drilling down`), !this.tiles[a3]) ? null : S0(this.tiles[a3]);
    }
    clipToWorld(e3) {
      let { wrap: t3, coordinates: n3 } = this.options;
      if (t3 && n3 !== `unitSquare`) return e3;
      let r3 = this.options.buffer / this.options.extent;
      return k1(t3 ? e3 : k1(e3, 1, -r3, 1 + r3, 0, -1 / 0, 1 / 0, this.options) || [], 1, -r3, 1 + r3, 1, -1 / 0, 1 / 0, this.options) || [];
    }
    splitTile(e3, t3, n3, r3, i3, a3, o3) {
      let s3 = [e3, t3, n3, r3], c3 = this.options, l3 = c3.debug;
      for (; s3.length; ) {
        r3 = s3.pop(), n3 = s3.pop(), t3 = s3.pop(), e3 = s3.pop();
        let u = 1 << t3, d3 = E0(t3, n3, r3), f3 = this.tiles[d3];
        if (!f3 && (l3 > 1 && console.time(`creation`), f3 = this.tiles[d3] = d0(e3, t3, n3, r3, c3), this.tileCoords.push({ z: t3, x: n3, y: r3, id: d3 }), l3)) {
          l3 > 1 && (console.log(`tile z%d-%d-%d (features: %d, points: %d, simplified: %d)`, t3, n3, r3, f3.numFeatures, f3.numPoints, f3.numSimplified), console.timeEnd(`creation`));
          let e5 = `z${t3}`;
          this.stats[e5] = (this.stats[e5] || 0) + 1, this.total++;
        }
        if (f3.source = e3, i3 == null) {
          if (t3 === c3.indexMaxZoom || f3.numPoints <= c3.indexMaxPoints) continue;
        } else if (t3 === c3.maxZoom || t3 === i3) continue;
        else if (i3 != null) {
          let e5 = i3 - t3;
          if (n3 !== a3 >> e5 || r3 !== o3 >> e5) continue;
        }
        if (f3.source = null, !e3.length) continue;
        l3 > 1 && console.time(`clipping`);
        let p3 = 0.5 * c3.buffer / c3.extent, m3 = 0.5 - p3, h3 = 0.5 + p3, g3 = 1 + p3, _3 = null, v3 = null, y3 = null, b3 = null, x3 = k1(e3, u, n3 - p3, n3 + h3, 0, f3.minX, f3.maxX, c3), S3 = k1(e3, u, n3 + m3, n3 + g3, 0, f3.minX, f3.maxX, c3);
        x3 && (_3 = k1(x3, u, r3 - p3, r3 + h3, 1, f3.minY, f3.maxY, c3), v3 = k1(x3, u, r3 + m3, r3 + g3, 1, f3.minY, f3.maxY, c3)), S3 && (y3 = k1(S3, u, r3 - p3, r3 + h3, 1, f3.minY, f3.maxY, c3), b3 = k1(S3, u, r3 + m3, r3 + g3, 1, f3.minY, f3.maxY, c3)), l3 > 1 && console.timeEnd(`clipping`), s3.push(_3 || [], t3 + 1, n3 * 2, r3 * 2), s3.push(v3 || [], t3 + 1, n3 * 2, r3 * 2 + 1), s3.push(y3 || [], t3 + 1, n3 * 2 + 1, r3 * 2), s3.push(b3 || [], t3 + 1, n3 * 2 + 1, r3 * 2 + 1);
      }
    }
    invalidateTiles(e3) {
      if (!e3.length) return;
      let t3 = this.options, { debug: n3 } = t3, r3 = 1 / 0, i3 = -1 / 0, a3 = 1 / 0, o3 = -1 / 0;
      for (let t5 of e3) r3 = Math.min(r3, r1(t5)), i3 = Math.max(i3, a1(t5)), a3 = Math.min(a3, i1(t5)), o3 = Math.max(o3, o1(t5));
      let s3 = t3.buffer / t3.extent, c3 = /* @__PURE__ */ new Set();
      for (let t5 in this.tiles) {
        let l3 = this.tiles[t5], u = 1 << l3.z, d3 = (l3.x - s3) / u, f3 = (l3.x + 1 + s3) / u, p3 = (l3.y - s3) / u, m3 = (l3.y + 1 + s3) / u;
        if (i3 < d3 || r3 >= f3 || o3 < p3 || a3 >= m3) continue;
        let h3 = false;
        for (let t6 of e3) if (a1(t6) >= d3 && r1(t6) < f3 && o1(t6) >= p3 && i1(t6) < m3) {
          h3 = true;
          break;
        }
        if (h3) {
          if (n3) {
            n3 > 1 && console.log(`invalidate tile z%d-%d-%d (features: %d, points: %d, simplified: %d)`, l3.z, l3.x, l3.y, l3.numFeatures, l3.numPoints, l3.numSimplified);
            let e5 = `z${l3.z}`;
            this.stats[e5] = (this.stats[e5] || 0) - 1, this.total--;
          }
          delete this.tiles[t5], c3.add(t5);
        }
      }
      c3.size && (this.tileCoords = this.tileCoords.filter((e5) => !c3.has(e5.id)));
    }
  };
  function E0(e3, t3, n3) {
    return ((1 << e3) * n3 + t3) * 32 + e3;
  }
  const D0 = { maxZoom: 14, indexMaxZoom: 5, indexMaxPoints: 1e5, tolerance: 3, extent: 4096, buffer: 64, lineMetrics: false, promoteId: null, generateId: false, updateable: false, cluster: false, clusterOptions: Z1, debug: 0, coordinates: `lngLat`, wrap: true };
  var O0 = class {
    constructor(e3, t3) {
      t3 = this.options = Object.assign({}, D0, t3), this.worldCoordinateHelper = f1(t3.coordinates);
      let n3 = t3.debug;
      if (n3 && console.time(`preprocess data`), t3.maxZoom < 0 || t3.maxZoom > 24) throw Error(`maxZoom should be in the 0-24 range`);
      if (t3.promoteId && t3.generateId) throw Error(`promoteId and generateId cannot be used together.`);
      t3.updateable && (this.unlocated = /* @__PURE__ */ new Map()), this.nextId = e3.type === `FeatureCollection` ? e3.features.length : 1;
      let r3 = p1(e3, t3, this.unlocated);
      n3 && (console.timeEnd(`preprocess data`), console.log(`index: maxZoom: %d, maxPoints: %d`, t3.indexMaxZoom, t3.indexMaxPoints), console.time(`generate tiles`)), r3 = F1(r3, t3), t3.updateable && (this.source = r3), this.initializeIndex(r3, t3);
    }
    initializeIndex(e3, t3) {
      this.tileIndex = t3.cluster ? new n0({ ...t3.clusterOptions, coordinates: t3.coordinates, wrap: t3.wrap }) : new T0(t3), e3.length && this.tileIndex.initialize(e3);
    }
    getTile(e3, t3, n3) {
      return e3 = +e3, t3 = +t3, n3 = +n3, e3 < 0 || e3 > 24 ? null : this.tileIndex.getTile(e3, t3, n3);
    }
    updateData(e3, t3) {
      let n3 = this.options;
      if (!n3.updateable) throw Error("to update tile geojson `updateable` option must be set to true");
      n3.generateId && e3.add && (e3 = { ...e3, add: e3.add.map((e5) => ({ ...e5, id: this.nextId++ })) });
      let { affected: r3, source: i3 } = L1(this.source, e3, n3, this.unlocated);
      t3 && ({ affected: r3, source: i3 } = this.filterUpdate(i3, r3, t3)), r3.length && (this.source = i3, this.tileIndex.updateIndex(i3, r3, n3));
    }
    filterUpdate(e3, t3, n3) {
      let r3 = /* @__PURE__ */ new Set();
      for (let i3 of e3) i3.id != null && (n3(w1(i3, this.worldCoordinateHelper)) || (t3.push(i3), r3.add(i3.id)));
      e3 = e3.filter((e5) => !r3.has(e5.id));
      for (let [e5, t5] of this.unlocated ?? []) t5.geometry && !n3(t5) && this.unlocated.delete(e5);
      return { affected: t3, source: e3 };
    }
    getData() {
      if (!this.options.updateable) throw Error("to retrieve data the `updateable` option must be set to true");
      return C1(this.source, this.worldCoordinateHelper);
    }
    updateClusterOptions(e3, t3) {
      if (!this.options.updateable) throw Error("to update cluster options the `updateable` option must be set to true");
      let n3 = this.options.cluster;
      this.options.cluster = e3, this.options.clusterOptions = t3, n3 == e3 ? this.tileIndex.updateIndex(this.source, [], this.options) : this.initializeIndex(this.source, this.options);
    }
    getClusterExpansionZoom(e3) {
      return this.tileIndex.getClusterExpansionZoom(e3);
    }
    getClusterChildren(e3) {
      return this.tileIndex.getChildren(e3);
    }
    getClusterLeaves(e3, t3, n3) {
      return this.tileIndex.getLeaves(e3, t3, n3);
    }
  };
  const k0 = Math.cos(Math.PI / 180 * 37.5), A0 = [1];
  function j0(e3, t3) {
    let n3 = t3.x * e3.x + t3.y * e3.y, r3 = t3.sub(e3.mult(n3)), i3 = Math.sqrt(3), a3 = r3.mag();
    return a3 > i3 && r3._mult(i3 / a3), r3._add(e3);
  }
  const M0 = 0.5, N0 = 2 ** 14 / M0;
  var P0 = class {
    constructor(e3) {
      this.bucket = e3, this.hasDependencies = false, this.patternFeatures = [];
    }
    populate(e3, t3, n3) {
      this.hasDependencies = wg(`line`, this.bucket.layers, t3) || this.hasLineDasharray(this.bucket.layers);
      let r3 = this.bucket.layers[0].layout.get(`line-sort-key`), i3 = !r3.isConstant(), a3 = [], o3 = new G(this.bucket.zoom), s3 = this.bucket.layers[0]._featureFilter.needGeometry;
      for (let { feature: c3, id: l3, index: u, sourceLayerIndex: d3 } of e3) {
        let e5 = Qu(c3, s3);
        if (!this.bucket.layers[0]._featureFilter.filter(o3, e5, n3)) continue;
        let f3 = i3 ? r3.evaluate(e5, {}, n3) : void 0, p3 = { id: l3, properties: c3.properties, type: c3.type, sourceLayerIndex: d3, index: u, geometry: s3 ? e5.geometry : Zu(c3), patterns: {}, dashes: {}, sortKey: f3 };
        i3 ? a3.push(p3) : this.addBucketFeature(p3, c3, t3, n3);
      }
      if (i3) {
        a3.sort((e5, t5) => e5.sortKey - t5.sortKey);
        for (let r4 of a3) this.addBucketFeature(r4, e3[r4.index].feature, t3, n3);
      }
    }
    addBucketFeature(e3, t3, n3, r3) {
      let { geometry: i3, index: a3, sourceLayerIndex: o3 } = e3;
      this.hasDependencies ? (wg(`line`, this.bucket.layers, n3) ? Tg(`line`, this.bucket.layers, e3, { zoom: this.bucket.zoom }, n3) : this.hasLineDasharray(this.bucket.layers) && this.addLineDashDependencies(this.bucket.layers, e3, this.bucket.zoom, n3), this.patternFeatures.push(e3)) : this.addFeature(e3, i3, a3, r3, {}, {}, n3.subdivisionGranularity), n3.featureIndex.insert(t3, i3, a3, o3, this.bucket.index);
    }
    build(e3) {
      if (!this.hasDependencies) return this.bucket;
      let { options: t3, canonical: n3, patternPositions: r3, dashPositions: i3 } = e3;
      for (let e5 of this.patternFeatures) this.addFeature(e5, e5.geometry, e5.index, n3, r3, i3, t3.subdivisionGranularity);
      return this.bucket;
    }
    lineFeatureClips(e3) {
      if (e3.properties && Object.hasOwn(e3.properties, `geojsonvt_clip_start`) && Object.hasOwn(e3.properties, `geojsonvt_clip_end`)) return { start: +e3.properties[c0], end: +e3.properties[l0] };
    }
    addFeature(e3, t3, n3, r3, i3, a3, o3) {
      let s3 = this.bucket.layers[0].layout, c3 = s3.get(`line-join`).evaluate(e3, {}), l3 = s3.get(`line-cap`).evaluate(e3, {}), u = s3.get(`line-miter-limit`).evaluate(e3, {}), d3 = s3.get(`line-round-limit`).evaluate(e3, {});
      this.lineClips = this.lineFeatureClips(e3);
      for (let n4 of t3) {
        let t5 = this.bucket.layoutVertexArray.length;
        this.addLine(n4, e3, c3, l3, u, d3, r3, o3), this.bucket.offsetDistanceArray && this.addOffsetDistances(t5);
      }
      this.bucket.programConfigurations.populatePaintArrays(this.bucket.layoutVertexArray.length, e3, n3, { imagePositions: i3, dashPositions: a3, canonical: r3 });
    }
    addLine(e3, t3, n3, r3, i3, a3, o3, s3) {
      this.distance = 0, this.scaledDistance = 0, this.totalDistance = 0;
      let c3 = o3 ? s3.line.getGranularityForZoomLevel(o3.z) : 1;
      if (e3 = k_(e3, c3), this.lineClips) {
        this.bucket.lineClipsArray.push(this.lineClips);
        for (let t5 = 0; t5 < e3.length - 1; t5++) this.totalDistance += e3[t5].dist(e3[t5 + 1]);
        this.updateScaledDistance(), this.bucket.maxLineLength = Math.max(this.bucket.maxLineLength, this.totalDistance);
      }
      let l3 = ed.types[t3.type] === `Polygon`, u = e3.length;
      for (; u >= 2 && e3[u - 1].equals(e3[u - 2]); ) u--;
      let d3 = 0;
      for (; d3 < u - 1 && e3[d3].equals(e3[d3 + 1]); ) d3++;
      if (u - d3 < (l3 ? 3 : 2)) return;
      n3 === `bevel` && (i3 = 1.05);
      let f3 = this.bucket.overscaling <= 16 ? 15 * S / (512 * this.bucket.overscaling) : 0, p3 = this.bucket.segments.prepareSegment(u * 10, this.bucket.layoutVertexArray, this.bucket.indexArray), m3, h3, g3, _3, v3;
      this.e1 = this.e2 = -1, l3 && (m3 = e3[u - 2], v3 = e3[d3].sub(m3)._unit()._perp());
      for (let t5 = d3; t5 < u; t5++) {
        if (g3 = t5 === u - 1 ? l3 ? e3[d3 + 1] : void 0 : e3[t5 + 1], g3 && e3[t5].equals(g3)) continue;
        v3 && (_3 = v3), m3 && (h3 = m3), m3 = e3[t5], v3 = g3 ? g3.sub(m3)._unit()._perp() : _3, _3 || (_3 = v3);
        let o4 = _3.add(v3);
        (o4.x !== 0 || o4.y !== 0) && o4._unit();
        let s4 = _3.x * v3.x + _3.y * v3.y, c4 = o4.x * v3.x + o4.y * v3.y, y3 = c4 === 0 ? 1 / 0 : 1 / c4, b3 = 2 * Math.sqrt(2 - 2 * c4), x3 = c4 < k0 && h3 && g3, S3 = _3.x * v3.y - _3.y * v3.x > 0, C3 = o4.mult(Math.min(y3, 2)), w3 = D((y3 - 3) / 5, 0, 1);
        if (x3 && t5 > d3) {
          let e5 = m3.dist(h3);
          if (e5 > 2 * f3) {
            let t6 = m3.sub(m3.sub(h3)._mult(f3 / e5)._round());
            this.updateDistance(h3, t6), this.addCurrentVertex(t6, _3, 0, 0, p3, false, j0(_3, C3), w3), h3 = t6;
          }
        }
        let T3 = h3 && g3, E3 = T3 ? n3 : l3 ? `butt` : r3;
        if (T3 && E3 === `round` && (y3 < a3 ? E3 = `miter` : y3 <= 2 && (E3 = `fakeround`)), E3 === `miter` && y3 > i3 && (E3 = `bevel`), E3 === `bevel` && (y3 > 2 && (E3 = `flipbevel`), y3 < i3 && (E3 = `miter`)), h3 && this.updateDistance(h3, m3), E3 === `miter`) o4._mult(y3), this.addCurrentVertex(m3, o4, 0, 0, p3, false, C3);
        else if (E3 === `flipbevel`) {
          if (y3 > 100) o4 = v3.mult(-1);
          else {
            let e5 = y3 * _3.add(v3).mag() / _3.sub(v3).mag();
            o4._perp()._mult(e5 * (S3 ? -1 : 1));
          }
          this.addCurrentVertex(m3, o4, 0, 0, p3, false, C3, w3), this.addCurrentVertex(m3, o4.mult(-1), 0, 0, p3, false, C3, w3);
        } else if (E3 === `bevel` || E3 === `fakeround`) {
          let e5 = -Math.sqrt(y3 * y3 - 1), t6 = S3 ? e5 : 0, n4 = S3 ? 0 : e5;
          if (h3 && this.addCurrentVertex(m3, _3, t6, n4, p3, false, C3), E3 === `fakeround`) {
            let e6 = Math.round(b3 * 180 / Math.PI / 20);
            for (let t7 = 1; t7 < e6; t7++) {
              let n5 = t7 / e6;
              if (n5 !== 0.5) {
                let e7 = n5 - 0.5, t8 = 1.0904 + s4 * (-3.2452 + s4 * (3.55645 - s4 * 1.43519)), r5 = 0.848013 + s4 * (-1.06021 + s4 * 0.215638);
                n5 += n5 * e7 * (n5 - 1) * (t8 * e7 * e7 + r5);
              }
              let r4 = v3.sub(_3)._mult(n5)._add(_3)._unit()._mult(S3 ? -1 : 1);
              this.addHalfVertex(m3, r4.x, r4.y, S3 ? -C3.x : C3.x, S3 ? -C3.y : C3.y, false, S3, p3);
            }
          }
          g3 && this.addCurrentVertex(m3, v3, -t6, -n4, p3, false, C3);
        } else if (E3 === `butt`) this.addCurrentVertex(m3, o4, 0, 0, p3, false, C3);
        else if (E3 === `square`) {
          let e5 = h3 ? 1 : -1;
          this.addCurrentVertex(m3, o4, e5, e5, p3, false, C3);
        } else E3 === `round` && (h3 && (this.addCurrentVertex(m3, _3, 0, 0, p3, false, C3, w3), this.addCurrentVertex(m3, _3, 1, 1, p3, true, C3, w3)), g3 && (this.addCurrentVertex(m3, v3, -1, -1, p3, true, C3, w3), this.addCurrentVertex(m3, v3, 0, 0, p3, false, C3, w3)));
        if (x3 && t5 < u - 1) {
          let e5 = m3.dist(g3);
          if (e5 > 2 * f3) {
            let t6 = m3.add(g3.sub(m3)._mult(f3 / e5)._round());
            this.updateDistance(m3, t6), this.addCurrentVertex(t6, v3, 0, 0, p3, false, j0(v3, C3), w3), m3 = t6;
          }
        }
      }
    }
    addCurrentVertex(e3, t3, n3, r3, i3, a3 = false, o3 = t3, s3 = 0) {
      let c3 = t3.x + t3.y * n3, l3 = t3.y - t3.x * n3, u = -t3.x + t3.y * r3, d3 = -t3.y - t3.x * r3, f3 = o3.x + (t3.x - o3.x) * s3, p3 = o3.y + (t3.y - o3.y) * s3;
      this.addHalfVertex(e3, c3, l3, f3, p3, a3, false, i3), this.addHalfVertex(e3, u, d3, -f3, -p3, a3, true, i3), this.distance > N0 / 2 && this.totalDistance === 0 && (this.distance = 0, this.updateScaledDistance(), this.addCurrentVertex(e3, t3, n3, r3, i3, a3, o3, s3));
    }
    addHalfVertex({ x: e3, y: t3 }, n3, r3, i3, a3, o3, s3, c3) {
      let l3 = (this.lineClips ? this.scaledDistance * (N0 - 1) : this.scaledDistance) * M0;
      if (this.bucket.layoutVertexArray.emplaceBack((e3 << 1) + +!!o3, (t3 << 1) + +!!s3, Math.round(63 * n3) + 128, Math.round(63 * r3) + 128, (l3 & 63) << 2, l3 >> 6, Math.round(63 * i3), Math.round(63 * a3)), this.lineClips) {
        let e5 = (this.scaledDistance - this.lineClips.start) / (this.lineClips.end - this.lineClips.start);
        this.bucket.layoutVertexArray2.emplaceBack(e5, this.bucket.lineClipsArray.length);
      }
      let u = c3.vertexLength++;
      this.e1 >= 0 && this.e2 >= 0 && (this.bucket.indexArray.emplaceBack(this.e1, u, this.e2), c3.primitiveLength++), s3 ? this.e2 = u : this.e1 = u;
    }
    updateScaledDistance() {
      this.scaledDistance = this.lineClips ? this.lineClips.start + (this.lineClips.end - this.lineClips.start) * this.distance / this.totalDistance : this.distance;
    }
    updateDistance(e3, t3) {
      this.distance += e3.dist(t3), this.updateScaledDistance();
    }
    addOffsetDistances(e3) {
      let { int16: t3, int8: n3 } = this.bucket.layoutVertexArray, r3 = this.lineClips ? (this.lineClips.end - this.lineClips.start) * (N0 - 1) / this.totalDistance : 1, i3 = 0, a3 = 0, o3 = 0, s3 = 0, c3 = 0;
      for (let l3 = e3; l3 < this.bucket.layoutVertexArray.length; l3++) {
        let u = t3[l3 * 5] >> 1, d3 = t3[l3 * 5 + 1] >> 1, f3 = t3[l3 * 5 + 1] & 1 ? -1 : 1, p3 = f3 * n3[l3 * 10 + 8] / 63, m3 = f3 * n3[l3 * 10 + 9] / 63, h3 = u - a3, g3 = d3 - o3;
        l3 > e3 && (h3 !== 0 || g3 !== 0) && (i3 += ((p3 - s3) * h3 + (m3 - c3) * g3) / Math.hypot(h3, g3)), this.bucket.offsetDistanceArray.emplaceBack(i3 * r3), a3 = u, o3 = d3, s3 = p3, c3 = m3;
      }
    }
    hasLineDasharray(e3) {
      for (let t3 of e3) {
        let e5 = t3.paint.get(`line-dasharray`);
        if (e5 && !e5.isConstant()) return true;
      }
      return false;
    }
    addLineDashDependencies(e3, t3, n3, r3) {
      for (let i3 of e3) {
        let e5 = i3.paint.get(`line-dasharray`);
        if (!e5 || e5.value.kind === `constant`) continue;
        let a3 = i3.layout.get(`line-cap`).evaluate(t3, {}) === `round`, o3 = { dasharray: e5.value.evaluate({ zoom: n3 - 1 }, t3, {}) ?? A0, round: a3 }, s3 = { dasharray: e5.value.evaluate({ zoom: n3 }, t3, {}) ?? A0, round: a3 }, c3 = { dasharray: e5.value.evaluate({ zoom: n3 + 1 }, t3, {}) ?? A0, round: a3 }, l3 = `${o3.dasharray.join(`,`)},${o3.round}`, u = `${s3.dasharray.join(`,`)},${s3.round}`, d3 = `${c3.dasharray.join(`,`)},${c3.round}`;
        r3.dashDependencies[l3] = o3, r3.dashDependencies[u] = s3, r3.dashDependencies[d3] = c3, t3.dashes[i3.id] = { min: l3, mid: u, max: d3 };
      }
    }
  };
  const F0 = new class {
    constructor() {
      this.TIMEOUT = 5e3, this.applyArabicShaping = null, this.processBidirectionalText = null, this.processStyledBidirectionalText = null, this.pluginStatus = `unavailable`, this.pluginURL = null, this.loadScriptResolve = () => {
      };
    }
    setState(e3) {
      this.pluginStatus = e3.pluginStatus, this.pluginURL = e3.pluginURL;
    }
    getState() {
      return { pluginStatus: this.pluginStatus, pluginURL: this.pluginURL };
    }
    setMethods(e3) {
      if (F0.isParsed()) throw Error(`RTL text plugin already registered.`);
      this.applyArabicShaping = e3.applyArabicShaping, this.processBidirectionalText = e3.processBidirectionalText, this.processStyledBidirectionalText = e3.processStyledBidirectionalText, this.loadScriptResolve();
    }
    isParsed() {
      return this.applyArabicShaping != null && this.processBidirectionalText != null && this.processStyledBidirectionalText != null;
    }
    getRTLTextPluginStatus() {
      return this.pluginStatus;
    }
    async syncState(e3, t3) {
      if (this.isParsed()) return this.getState();
      if (e3.pluginStatus !== `loading`) return this.setState(e3), e3;
      let n3 = e3.pluginURL, r3 = new Promise((e5) => {
        this.loadScriptResolve = e5;
      }), i3 = new Promise((e5) => setTimeout(() => e5(), this.TIMEOUT));
      if (await t3(n3), await Promise.race([r3, i3]), this.isParsed()) {
        let e5 = { pluginStatus: `loaded`, pluginURL: n3 };
        return this.setState(e5), e5;
      }
      throw this.setState({ pluginStatus: `error`, pluginURL: `` }), Error(`RTL Text Plugin failed to import scripts from ${n3}`);
    }
  }();
  function I0(e3) {
    return /[\u0600-\u0604\u0606-\u060B\u060D-\u061A\u061C-\u061E\u0620-\u063F\u0641-\u064A\u0656-\u066F\u0671-\u06DC\u06DE-\u070D\u070F-\u074A\u074D-\u077F\u07C0-\u07FA\u07FD-\u07FF\u0840-\u085B\u085E\u0860-\u086A\u0870-\u0891\u0897-\u08E1\u08E3-\u08FF\u1800\u1801\u1804\u1806-\u1819\u1820-\u1878\u1880-\u18AA\uA840-\uA877\uFB50-\uFD3D\uFD40-\uFDCF\uFDF0-\uFDFF\uFE70-\uFE74\uFE76-\uFEFC]|\uD802[\uDEC0-\uDEE6\uDEEB-\uDEF6\uDF80-\uDF91\uDF99-\uDF9C\uDFA9-\uDFAF]|\uD803[\uDD00-\uDD27\uDD30-\uDD39\uDE60-\uDE7E\uDEC2-\uDEC7\uDED0-\uDED8\uDEFA-\uDEFF\uDF30-\uDF59\uDF70-\uDF89\uDFB0-\uDFCB]|\uD805[\uDE60-\uDE6C]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9C-\uDC9F]|\uD83A[\uDD00-\uDD4B\uDD50-\uDD59\uDD5E\uDD5F]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB\uDEF0\uDEF1]/gim.test(String.fromCodePoint(e3));
  }
  function L0(e3) {
    return /[\u0591-\u05C7\u05D0-\u05EA\u05EF-\u05F4\u0600-\u0604\u0606-\u060B\u060D-\u061A\u061C-\u061E\u0620-\u063F\u0641-\u064A\u0656-\u066F\u0671-\u06DC\u06DE-\u070D\u070F-\u074A\u074D-\u07B1\u07C0-\u07FA\u07FD-\u082D\u0830-\u083E\u0840-\u085B\u085E\u0860-\u086A\u0870-\u0891\u0897-\u08E1\u08E3-\u08FF\uFB1D-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFD3D\uFD40-\uFDCF\uFDF0-\uFDFF\uFE70-\uFE74\uFE76-\uFEFC]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC57-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD1F-\uDD39\uDD3F-\uDD59\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F-\uDE48\uDE50-\uDE58\uDE60-\uDE9F\uDEC0-\uDEE6\uDEEB-\uDEF6\uDF00-\uDF35\uDF39-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDF99-\uDF9C\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD85\uDD8E\uDD8F\uDE60-\uDE7E\uDE80-\uDEA9\uDEAB-\uDEAD\uDEB0\uDEB1\uDEC2-\uDEC7\uDED0-\uDED8\uDEFA-\uDF27\uDF30-\uDF59\uDF70-\uDF89\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59\uDD5E\uDD5F]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB\uDEF0\uDEF1]/gim.test(String.fromCodePoint(e3));
  }
  function R0(e3) {
    return /[\u02EA\u02EB\u2E80-\u2FDF\u2FF0-\u303F\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FD-\u30FF\u3105-\u312F\u31A0-\u4DBF\u4E00-\uA48C\uA490-\uA4C6\uF900-\uFA6D\uFA70-\uFAD9\uFE10-\uFE1F\uFE30-\uFE4F\uFF00-\uFFEF]|\uD81B[\uDFE0-\uDFFF]|[\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFFF]|\uD82C[\uDC00-\uDEFB]|\uD83C[\uDE00-\uDEFF]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]/gim.test(String.fromCodePoint(e3));
  }
  function z0(e3) {
    return /[\u02EA\u02EB\u1100-\u11FF\u1401-\u167F\u18B0-\u18FF\u2065\u20DD-\u20E0\u20E2-\u20E4\u2B97\u2BF0-\u2BFF\u2E50\u2E51\u2E80-\u3007\u3012\u3013\u3020-\u302F\u3031-\u30FB\u30FD-\uA4CF\uA960-\uA97F\uAC00-\uD7FF\uF900-\uFAFF\uFE10-\uFE1F\uFE30-\uFE48\uFE50-\uFE57\uFE5F-\uFE62\uFE67-\uFE6F\uFF00-\uFF07\uFF0A-\uFF0C\uFF0E-\uFF19\uFF1F-\uFF3A\uFF3C\uFF3E\uFF40-\uFF5A\uFFE0-\uFFE2\uFFE4-\uFFE7\uFFF0-\uFFF8]|\uD802[\uDD80-\uDD9F]|\uD805[\uDD80-\uDDFF]|\uD806[\uDE00-\uDEBF]|[\uD80C-\uD810\uD81C-\uD822\uD83C\uD83D\uD840-\uD87E\uD880-\uD8BE][\uDC00-\uDFFF]|\uD811[\uDC00-\uDE7F]|\uD81B[\uDFE0-\uDFFF]|\uD823[\uDC00-\uDDFF]|\uD82B[\uDFF0-\uDFFF]|\uD82C[\uDC00-\uDEFF]|\uD833[\uDEC0-\uDFCF]|\uD834[\uDC00-\uDDFF\uDEE0-\uDF7F]|\uD836[\uDC00-\uDEAF]|\uD83E[\uDD00-\uDEFF]|[\uD87F\uD8BF][\uDC00-\uDFFD]/gim.test(String.fromCodePoint(e3));
  }
  function B0(e3) {
    return /[\xA7\xA9\xAE\xB1\xBC-\xBE\xD7\xF7\u2016\u2020\u2021\u2030\u2031\u203B\u203C\u2042\u2047-\u2049\u2051\u2100-\u218F\u221E\u2234\u2235\u2300-\u2307\u230C-\u231F\u2324-\u2328\u232B\u237D-\u239A\u23BE-\u23CD\u23CF\u23D1-\u23DB\u23E2-\u2422\u2424-\u24FF\u25A0-\u2619\u2620-\u2767\u2776-\u2793\u2B12-\u2B2F\u2B50-\u2B59\u2BB8-\u2BEB\u3000-\u303F\u30A0-\u30FF\uE000-\uF8FF\uFE30-\uFE6F\uFF00-\uFFEF\uFFFC\uFFFD]|[\uDB80-\uDBFF][\uDC00-\uDFFF]/gim.test(String.fromCodePoint(e3));
  }
  function V0(e3) {
    return /[\r\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0600-\u0605\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DD\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u070F\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u0890\u0891\u0897-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3C\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0CF3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D57\u0D62\u0D63\u0D81-\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E33-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB3-\u0EBC\u0EC8-\u0ECE\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102D-\u1037\u1039-\u103E\u1056-\u1059\u105E-\u1060\u1071-\u1074\u1082\u1084-\u1086\u108D\u109D\u1100-\u11FF\u135D-\u135F\u1712-\u1715\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u180F\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60\u1A62\u1A65-\u1A7C\u1A7F\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DFF\u200C\u200D\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA82C\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA960-\uA97C\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7C\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F\uFF9E\uFF9F]|\uD800[\uDDFD\uDEE0\uDF76-\uDF7A]|\uD802[\uDE01-\uDE03\uDE05\uDE06\uDE0C-\uDE0F\uDE38-\uDE3A\uDE3F\uDEE5\uDEE6]|\uD803[\uDD24-\uDD27\uDD69-\uDD6D\uDEAB\uDEAC\uDEFA-\uDEFF\uDF46-\uDF50\uDF82-\uDF85]|\uD804[\uDC00-\uDC02\uDC38-\uDC46\uDC70\uDC73\uDC74\uDC7F-\uDC82\uDCB0-\uDCBA\uDCBD\uDCC2\uDCCD\uDD00-\uDD02\uDD27-\uDD34\uDD45\uDD46\uDD73\uDD80-\uDD82\uDDB3-\uDDC0\uDDC2\uDDC3\uDDC9-\uDDCC\uDDCE\uDDCF\uDE2C-\uDE37\uDE3E\uDE41\uDEDF-\uDEEA\uDF00-\uDF03\uDF3B\uDF3C\uDF3E-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF57\uDF62\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDFB8-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD2\uDFE1\uDFE2]|\uD805[\uDC35-\uDC46\uDC5E\uDCB0-\uDCC3\uDDAF-\uDDB5\uDDB8-\uDDC0\uDDDC\uDDDD\uDE30-\uDE40\uDEAB-\uDEB7\uDF1D-\uDF1F\uDF22-\uDF2B]|\uD806[\uDC2C-\uDC3A\uDD30-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDDD1-\uDDD7\uDDDA-\uDDE0\uDDE4\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE3E\uDE47\uDE51-\uDE5B\uDE84-\uDE99\uDF60-\uDF67]|\uD807[\uDC2F-\uDC36\uDC38-\uDC3F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD31-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD8A-\uDD8E\uDD90\uDD91\uDD93-\uDD97\uDEF3-\uDEF6\uDF00-\uDF03\uDF34-\uDF3A\uDF3E-\uDF42\uDF5A]|\uD80D[\uDC40\uDC47-\uDC55]|\uD818[\uDD1E-\uDD2F]|\uD81A[\uDEF0-\uDEF4\uDF30-\uDF36]|\uD81B[\uDD63\uDD67-\uDD6A\uDF4F\uDF51-\uDF87\uDF8F-\uDF92\uDFE4\uDFF0\uDFF1]|\uD82F[\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC8F\uDD30-\uDD36\uDEAE\uDEEC-\uDEEF]|\uD839[\uDCEC-\uDCEF\uDDEE\uDDEF\uDEE3\uDEE6\uDEEE\uDEEF\uDEF5]|\uD83A[\uDCD0-\uDCD6\uDD44-\uDD4A]|\uD83C[\uDDE6-\uDDFF\uDFFB-\uDFFF]|\uDB40[\uDC20-\uDC7F\uDD00-\uDDEF]/.test(e3);
  }
  function H0(e3) {
    return /[\u0E01-\u0E3A\u0E40-\u0E4E\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0EDC-\u0EDF\u0F00-\u0F47\u0F49-\u0F6C\u0F71-\u0F97\u0F99-\u0FBC\u0FBE-\u0FCC\u0FCE-\u0FD4\u0FD9\u0FDA\u1000-\u103F\u1050-\u108F\u109A-\u109F\u1780-\u17D3\u17D7\u17DC\u17DD\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19DE\u19DF\u1A20-\u1A5E\u1A60-\u1A7C\u1AA0-\u1AAD\u1B00-\u1B4C\u1B4E-\u1B7F\uA980-\uA9CD\uA9D0-\uA9D9\uA9DE-\uA9EF\uA9FA-\uA9FE\uAA60-\uAAC2\uAADB-\uAADF]|\uD805[\uDF00-\uDF1A\uDF1D-\uDF2B\uDF3A\uDF3B\uDF3F-\uDF46]/gim.test(String.fromCodePoint(e3));
  }
  function U0(e3, t3) {
    return /(?:[\u1039\u17D2\u1A60\u1BAB\u200D\uAAF6]|\uD802\uDE3F|\uD804[\uDD33\uDFD0]|\uD806[\uDD3E\uDE47\uDE99]|\uD807[\uDD45\uDD97\uDF42])$/.test(e3) || new RegExp("^\\p{gc=Mc}", "u").test(t3);
  }
  const W0 = { C: `18g,1;g2,3;4nb,1`, D: `17k,1;5,1;1,1;1,5;4,d;1,7;1,2;z,2;8,g;i,12;1,2;9,1;1,1;1,2;14,3;2,1;28,9;3,f;2,4;1,1;2,3;2,6;7a,1;2,5;1,1;g,a;5,2;2,6;1,f`, R: `17m,4;1,1;1,1;5,4;l,1;14,3;1,3;g,i;12,1;2,9;1,1;1,1;2,2;1,1;o,2;2x,3;f,2;4,1;1,2;3,2;6u,j;b,1;r,3;1,1;2,2;6,1`, T: `174,b;1,1;1a,l;g,1;2t,7;2,6;2,2;1,4;bt,9;16,o;1,t;1clb,1` }, G0 = { 1569: [65152, 0, 0, 0], 1570: [65153, 65154, 0, 0], 1571: [65155, 65156, 0, 0], 1572: [65157, 65158, 0, 0], 1573: [65159, 65160, 0, 0], 1574: [65161, 65162, 65163, 65164], 1575: [65165, 65166, 0, 0], 1576: [65167, 65168, 65169, 65170], 1577: [65171, 65172, 0, 0], 1578: [65173, 65174, 65175, 65176], 1579: [65177, 65178, 65179, 65180], 1580: [65181, 65182, 65183, 65184], 1581: [65185, 65186, 65187, 65188], 1582: [65189, 65190, 65191, 65192], 1583: [65193, 65194, 0, 0], 1584: [65195, 65196, 0, 0], 1585: [65197, 65198, 0, 0], 1586: [65199, 65200, 0, 0], 1587: [65201, 65202, 65203, 65204], 1588: [65205, 65206, 65207, 65208], 1589: [65209, 65210, 65211, 65212], 1590: [65213, 65214, 65215, 65216], 1591: [65217, 65218, 65219, 65220], 1592: [65221, 65222, 65223, 65224], 1593: [65225, 65226, 65227, 65228], 1594: [65229, 65230, 65231, 65232], 1601: [65233, 65234, 65235, 65236], 1602: [65237, 65238, 65239, 65240], 1603: [65241, 65242, 65243, 65244], 1604: [65245, 65246, 65247, 65248], 1605: [65249, 65250, 65251, 65252], 1606: [65253, 65254, 65255, 65256], 1607: [65257, 65258, 65259, 65260], 1608: [65261, 65262, 0, 0], 1609: [65263, 65264, 64488, 64489], 1610: [65265, 65266, 65267, 65268], 1611: [65136, 0, 0, 65137], 1612: [65138, 0, 0, 0], 1613: [65140, 0, 0, 0], 1614: [65142, 0, 0, 65143], 1615: [65144, 0, 0, 65145], 1616: [65146, 0, 0, 65147], 1617: [65148, 0, 0, 65149], 1618: [65150, 0, 0, 65151], 1649: [64336, 64337, 0, 0], 1655: [64477, 0, 0, 0], 1657: [64358, 64359, 64360, 64361], 1658: [64350, 64351, 64352, 64353], 1659: [64338, 64339, 64340, 64341], 1662: [64342, 64343, 64344, 64345], 1663: [64354, 64355, 64356, 64357], 1664: [64346, 64347, 64348, 64349], 1667: [64374, 64375, 64376, 64377], 1668: [64370, 64371, 64372, 64373], 1670: [64378, 64379, 64380, 64381], 1671: [64382, 64383, 64384, 64385], 1672: [64392, 64393, 0, 0], 1676: [64388, 64389, 0, 0], 1677: [64386, 64387, 0, 0], 1678: [64390, 64391, 0, 0], 1681: [64396, 64397, 0, 0], 1688: [64394, 64395, 0, 0], 1700: [64362, 64363, 64364, 64365], 1702: [64366, 64367, 64368, 64369], 1705: [64398, 64399, 64400, 64401], 1709: [64467, 64468, 64469, 64470], 1711: [64402, 64403, 64404, 64405], 1713: [64410, 64411, 64412, 64413], 1715: [64406, 64407, 64408, 64409], 1722: [64414, 64415, 0, 0], 1723: [64416, 64417, 64418, 64419], 1726: [64426, 64427, 64428, 64429], 1728: [64420, 64421, 0, 0], 1729: [64422, 64423, 64424, 64425], 1733: [64480, 64481, 0, 0], 1734: [64473, 64474, 0, 0], 1735: [64471, 64472, 0, 0], 1736: [64475, 64476, 0, 0], 1737: [64482, 64483, 0, 0], 1739: [64478, 64479, 0, 0], 1740: [64508, 64509, 64510, 64511], 1744: [64484, 64485, 64486, 64487], 1746: [64430, 64431, 0, 0], 1747: [64432, 64433, 0, 0] }, K0 = { لآ: [65269, 65270], لأ: [65271, 65272], لإ: [65273, 65274], لا: [65275, 65276] }, q0 = 1604, J0 = /[\u0600-\u06ff\u0750-\u077f\u0870-\u089f\u08a0-\u08ff\ufb50-\ufdff\ufe70-\ufeff]/;
  function Y0(e3, t3, n3) {
    let r3 = 0;
    for (let i3 of e3.split(`;`)) {
      let [e5, a3] = i3.split(`,`).map((e6) => parseInt(e6, 36)), o3 = r3 + e5;
      for (let e6 = o3; e6 < o3 + a3; e6++) n3.set(e6, t3);
      r3 = o3 + a3;
    }
  }
  const X0 = /* @__PURE__ */ new Map();
  for (let [e3, t3] of Object.entries(W0)) Y0(t3, e3, X0);
  function Z0(e3) {
    return X0.get(e3) ?? `U`;
  }
  function Q0(e3) {
    return e3 === `D` || e3 === `L` || e3 === `C`;
  }
  function $0(e3) {
    return e3 === `D` || e3 === `R` || e3 === `C`;
  }
  function ev(e3, t3, n3) {
    return e3 === `D` ? t3 && n3 ? 3 : t3 ? 1 : n3 ? 2 : 0 : e3 === `R` ? +!!t3 : e3 === `L` ? n3 ? 2 : 0 : null;
  }
  function tv(e3) {
    return [...e3].map((e5) => {
      let t3 = e5.codePointAt(0);
      return { codePoint: t3, type: Z0(t3), form: null };
    });
  }
  function nv(e3) {
    let t3 = e3.filter((e5) => e5.type !== `T`);
    for (let e5 = 0; e5 < t3.length; e5++) {
      let n3 = t3[e5], r3 = e5 > 0 && Q0(t3[e5 - 1].type), i3 = e5 + 1 < t3.length && $0(t3[e5 + 1].type);
      n3.form = ev(n3.type, r3, i3);
    }
  }
  function rv(e3) {
    let t3 = false;
    for (let n3 of e3) n3.type === `T` ? n3.form = t3 ? 3 : 0 : t3 = n3.form === 2 || n3.form === 3;
  }
  function iv(e3) {
    let t3 = [];
    for (let n3 = 0; n3 < e3.length; n3++) {
      let r3 = e3[n3];
      if (r3.codePoint !== q0) {
        t3.push(r3);
        continue;
      }
      let i3 = n3 + 1;
      for (; i3 < e3.length && e3[i3].type === `T`; ) i3++;
      let a3 = e3[i3], o3 = a3 && K0[String.fromCodePoint(q0, a3.codePoint)];
      if (!o3) {
        t3.push(r3);
        continue;
      }
      let s3 = r3.form === 3 || r3.form === 1;
      t3.push({ codePoint: o3[+!!s3], type: `R`, form: 0 }), t3.push(...e3.slice(n3 + 1, i3)), n3 = i3;
    }
    return t3;
  }
  function av(e3) {
    if (e3.form === null) return e3.codePoint;
    let t3 = G0[e3.codePoint];
    return t3 && (t3[e3.form] || t3[0]) || e3.codePoint;
  }
  function ov(e3) {
    if (!J0.test(e3)) return e3;
    let t3 = tv(e3);
    return nv(t3), rv(t3), iv(t3).map((e5) => String.fromCodePoint(av(e5))).join(``);
  }
  function sv(e3, t3, n3) {
    let r3 = t3.layout.get(`text-transform`).evaluate(n3, {});
    return r3 === `uppercase` ? e3 = e3.toLocaleUpperCase() : r3 === `lowercase` && (e3 = e3.toLocaleLowerCase()), (F0.applyArabicShaping ?? ov)(e3);
  }
  function cv(e3, t3, n3) {
    for (let r3 of e3.sections) r3.text = sv(r3.text, t3, n3);
    return e3;
  }
  function lv(e3, t3, n3) {
    let r3 = n3 ? t3.last.points : t3.first.points, i3 = n3 ? r3[r3.length - 1] : r3[0];
    return `${e3}:${i3.x}:${i3.y}`;
  }
  function uv(e3) {
    let t3 = e3.first.points, n3 = t3.length;
    for (let t5 = e3.first.next; t5; t5 = t5.next) n3 += t5.points.length - 1;
    let r3 = Array(n3);
    for (let e5 = 0; e5 < t3.length; e5++) r3[e5] = t3[e5];
    let i3 = t3.length;
    for (let t5 = e3.first.next; t5; t5 = t5.next) {
      let e5 = t5.points;
      for (let t6 = 1; t6 < e5.length; t6++) r3[i3++] = e5[t6];
    }
    return r3;
  }
  function dv(e3, t3) {
    let n3 = e3.get(t3.feature);
    n3.delete(t3), n3.size || e3.delete(t3.feature);
  }
  function fv(e3, t3, n3, r3, i3) {
    let a3 = t3[n3];
    return delete t3[n3], t3[r3] = a3, a3.last.next = i3.first, a3.last = i3.last, dv(e3, i3), a3;
  }
  function pv(e3, t3, n3, r3, i3) {
    let a3 = t3[r3];
    return delete t3[r3], t3[n3] = a3, i3.last.next = a3.first, a3.first = i3.first, dv(e3, i3), a3;
  }
  function mv(e3) {
    let t3 = {}, n3 = {}, r3 = /* @__PURE__ */ new Map();
    for (let i4 of e3) {
      let e5 = i4.text ? i4.text.toString() : null, a3 = /* @__PURE__ */ new Set();
      for (let e6 of i4.geometry) {
        let t5 = { points: e6, next: null };
        a3.add({ feature: i4, first: t5, last: t5 });
      }
      if (r3.set(i4, a3), e5) for (let i5 of a3) {
        let a4 = lv(e5, i5), o3 = lv(e5, i5, true);
        if (a4 in n3 && o3 in t3 && n3[a4] !== t3[o3]) {
          let s3 = fv(r3, n3, a4, o3, pv(r3, t3, a4, o3, i5));
          delete t3[a4], delete n3[o3], n3[lv(e5, s3, true)] = s3;
        } else a4 in n3 ? fv(r3, n3, a4, o3, i5) : o3 in t3 ? pv(r3, t3, a4, o3, i5) : (t3[a4] = i5, n3[o3] = i5);
      }
    }
    let i3 = [];
    for (let [e5, t5] of r3) {
      let n4 = [];
      for (let e6 of t5) n4.push(e6.first.next ? uv(e6) : e6.first.points);
      e5.geometry = n4, i3.push(e5);
    }
    return i3;
  }
  const hv = typeof Intl < `u` && `Segmenter` in Intl;
  let gv, _v;
  function vv(e3) {
    if (!hv || !V0(e3)) return [...e3];
    gv ?? (gv = new Intl.Segmenter(void 0, { granularity: `grapheme` }));
    let t3 = [];
    for (let { segment: n3 } of gv.segment(e3)) {
      let e5 = t3.length - 1;
      e5 >= 0 && U0(t3[e5], n3) ? t3[e5] += n3 : t3.push(n3);
    }
    return t3;
  }
  function yv(e3) {
    let t3 = /* @__PURE__ */ new Set();
    if (hv) {
      _v ?? (_v = new Intl.Segmenter(void 0, { granularity: `word` }));
      for (let { index: n4 } of _v.segment(e3)) t3.add(n4);
      return t3;
    }
    let n3 = 0;
    for (let r3 of e3.split(new RegExp("\\b|(?=\\p{Ideo})", "u"))) t3.add(n3), n3 += r3.length;
    return t3;
  }
  function bv(e3) {
    let t3 = e3.codePointAt(0);
    return e3.length > (t3 > 65535 ? 2 : 1);
  }
  function xv(e3) {
    return /\s/u.test(String.fromCodePoint(e3));
  }
  function Sv(e3) {
    return /[\p{P}\p{S}]/u.test(String.fromCodePoint(e3));
  }
  function Cv(e3) {
    for (let t3 of e3) if (z0(t3.codePointAt(0))) return true;
    return false;
  }
  function wv(e3) {
    for (let t3 of e3) if (!Tv(t3.codePointAt(0))) return false;
    return true;
  }
  function Tv(e3) {
    return !I0(e3);
  }
  function Ev(e3) {
    return !(z0(e3) || B0(e3));
  }
  function Dv(e3) {
    return new RegExp("\\p{sc=Arab}", "u").test(String.fromCodePoint(e3));
  }
  function Ov(e3) {
    return L0(e3);
  }
  function kv(e3) {
    for (let t3 of e3) if (Ov(t3.codePointAt(0))) return true;
    return false;
  }
  const Av = { "!": `︕`, "#": `＃`, $: `＄`, "%": `％`, "&": `＆`, "(": `︵`, ")": `︶`, "*": `＊`, "+": `＋`, ",": `︐`, "-": `︲`, ".": `・`, "/": `／`, ":": `︓`, ";": `︔`, "<": `︿`, "=": `＝`, ">": `﹀`, "?": `︖`, "@": `＠`, "[": `﹇`, "\\": `＼`, "]": `﹈`, "^": `＾`, _: `︳`, "`": `｀`, "{": `︷`, "|": `―`, "}": `︸`, "~": `～`, "¢": `￠`, "£": `￡`, "¥": `￥`, "¦": `￤`, "¬": `￢`, "¯": `￣`, "–": `︲`, "—": `︱`, "‘": `﹃`, "’": `﹄`, "“": `﹁`, "”": `﹂`, "…": `︙`, "⋯": `︙`, "‧": `・`, "₩": `￦`, "、": `︑`, "。": `︒`, "〈": `︿`, "〉": `﹀`, "《": `︽`, "》": `︾`, "「": `﹁`, "」": `﹂`, "『": `﹃`, "』": `﹄`, "【": `︻`, "】": `︼`, "〔": `︹`, "〕": `︺`, "〖": `︗`, "〗": `︘`, "！": `︕`, "（": `︵`, "）": `︶`, "，": `︐`, "－": `︲`, "．": `・`, "：": `︓`, "；": `︔`, "＜": `︿`, "＞": `﹀`, "？": `︖`, "［": `﹇`, "］": `﹈`, "＿": `︳`, "｛": `︷`, "｜": `―`, "｝": `︸`, "｟": `︵`, "｠": `︶`, "｡": `︒`, "｢": `﹁`, "｣": `﹂` };
  function jv(e3) {
    let t3 = ``, n3 = { premature: true, value: void 0 }, r3 = e3[Symbol.iterator](), i3 = r3.next(), a3 = e3[Symbol.iterator]();
    a3.next();
    let o3 = a3.next();
    for (; !i3.done; ) (o3.done || !Ev(o3.value.codePointAt(0)) || Av[o3.value]) && (n3.premature || !Ev(n3.value.codePointAt(0)) || Av[n3.value]) && Av[i3.value] ? t3 += Av[i3.value] : t3 += i3.value, n3 = { value: i3.value, premature: false }, i3 = r3.next(), o3 = a3.next();
    return t3;
  }
  const Mv = { 10: true, 13: true, 32: true, 38: true, 41: true, 43: true, 45: true, 47: true, 173: true, 183: true, 8203: true, 8208: true, 8211: true, 8231: true }, Nv = { 40: true };
  function Pv(e3, t3, n3, r3, i3, a3) {
    var _a3;
    if (`fontStack` in t3) {
      let r4 = (_a3 = n3[t3.fontStack]) == null ? void 0 : _a3.default, a4 = r4 == null ? void 0 : r4[e3];
      if (a4) return a4.metrics.advance * t3.scale + i3;
      let o3 = 0;
      for (let n4 of e3) {
        let e5 = r4 == null ? void 0 : r4[n4];
        e5 && (o3 += e5.metrics.advance * t3.scale + i3);
      }
      return o3;
    }
    {
      let e5 = r3[t3.imageName];
      return e5 ? e5.displaySize[0] * t3.scale * 24 / a3 + i3 : 0;
    }
  }
  function Fv(e3, t3, n3, r3) {
    let i3 = (e3 - t3) ** 2;
    return r3 ? e3 < t3 ? i3 / 2 : i3 * 2 : i3 + Math.abs(n3) * n3;
  }
  function Iv(e3) {
    return /^\s+$/u.test(e3);
  }
  function Lv(e3, t3, n3) {
    let r3 = 0;
    return (e3 === 10 || e3 === 13) && (r3 -= 1e4), n3 && (r3 += 150), (e3 === 40 || e3 === 65288) && (r3 += 50), (t3 === 41 || t3 === 65289) && (r3 += 50), r3;
  }
  function Rv(e3, t3, n3, r3, i3, a3) {
    let o3 = null, s3 = Fv(t3, n3, i3, a3);
    for (let e5 of r3) {
      let r4 = Fv(t3 - e5.x, n3, i3, a3) + e5.badness;
      r4 <= s3 && (o3 = e5, s3 = r4);
    }
    return { index: e3, x: t3, priorBreak: o3, badness: s3 };
  }
  function zv(e3) {
    return e3 ? zv(e3.priorBreak).concat(e3.index) : [];
  }
  var Bv = class e3 {
    constructor(e5 = ``, t3 = [], n3 = []) {
      this.text = e5, this.sections = t3, this.sectionIndex = n3, this.imageSectionID = null, this.cachedGraphemes = null;
    }
    graphemes() {
      return this.cachedGraphemes ?? (this.cachedGraphemes = vv(this.text)), this.cachedGraphemes;
    }
    static fromFeature(t3, n3, r3, i3) {
      let a3 = new e3();
      for (let e5 of t3.sections) e5.image ? a3.addImageSection(e5) : a3.addTextSection(e5, n3);
      return r3 && a3.verticalizePunctuation(i3), a3;
    }
    length() {
      return this.graphemes().length;
    }
    getSection(e5) {
      return this.sections[this.sectionIndex[e5]];
    }
    getSectionIndex(e5) {
      return this.sectionIndex[e5];
    }
    verticalizePunctuation(e5 = {}, t3) {
      let n3 = jv(this.text), r3 = 0;
      this.cachedGraphemes = this.graphemes().map((i3, a3) => {
        var _a3, _b2;
        let o3 = n3.slice(r3, r3 + i3.length);
        r3 += i3.length;
        let s3 = this.getSection(a3);
        return (t3 == null ? void 0 : t3[a3]) !== false && `fontStack` in s3 && ((_b2 = (_a3 = e5[s3.fontStack]) == null ? void 0 : _a3.vertical) == null ? void 0 : _b2[i3]) ? i3 : o3;
      }), this.text = this.cachedGraphemes.join(``);
    }
    hasZeroWidthSpaces() {
      return this.text.includes(`​`);
    }
    trim() {
      let e5 = this.graphemes(), t3 = 0;
      for (; t3 < e5.length && Iv(e5[t3]); ) t3++;
      let n3 = e5.length;
      for (; n3 > t3 && Iv(e5[n3 - 1]); ) n3--;
      this.text = e5.slice(t3, n3).join(``), this.sectionIndex = this.sectionIndex.slice(t3, n3), this.cachedGraphemes = null;
    }
    substring(t3, n3) {
      let r3 = this.graphemes().slice(t3, n3).join(``), i3 = this.sectionIndex.slice(t3, n3);
      return new e3(r3, this.sections, i3);
    }
    toCodeUnitIndex(e5) {
      return this.graphemes().slice(0, e5).join(``).length;
    }
    toString() {
      return this.text;
    }
    getMaxScale() {
      return this.sectionIndex.reduce((e5, t3) => Math.max(e5, this.sections[t3].scale), 0);
    }
    getMaxImageSize(e5) {
      let t3 = 0, n3 = 0;
      for (let r3 = 0; r3 < this.length(); r3++) {
        let i3 = this.getSection(r3);
        if (`imageName` in i3) {
          let r4 = e5[i3.imageName];
          if (!r4) continue;
          let a3 = r4.displaySize;
          t3 = Math.max(t3, a3[0]), n3 = Math.max(n3, a3[1]);
        }
      }
      return { maxImageWidth: t3, maxImageHeight: n3 };
    }
    _appendSection(e5, t3) {
      let n3 = this.graphemes(), r3 = n3.length > 0 ? n3[n3.length - 1] : ``, i3 = vv(r3 + e5);
      this.text += e5, this.cachedGraphemes = n3.slice(0, r3 ? -1 : void 0).concat(i3);
      let a3 = i3.length - +!!r3;
      for (let e6 = 0; e6 < a3; e6++) this.sectionIndex.push(t3);
    }
    addTextSection(e5, t3) {
      this.sections.push({ scale: e5.scale || 1, verticalAlign: e5.verticalAlign || `bottom`, fontStack: e5.fontStack || t3 }), this._appendSection(e5.text, this.sections.length - 1);
    }
    addImageSection(e5) {
      let t3 = e5.image ? e5.image.name : ``;
      if (t3.length === 0) {
        k(`Can't add FormattedSection with an empty image.`);
        return;
      }
      let n3 = this.getNextImageSectionCharCode();
      n3 ? (this.sections.push({ scale: 1, verticalAlign: e5.verticalAlign || `bottom`, imageName: t3 }), this._appendSection(String.fromCharCode(n3), this.sections.length - 1)) : k(`Reached maximum number of images 6401`);
    }
    getNextImageSectionCharCode() {
      return this.imageSectionID ? this.imageSectionID >= 63743 ? null : ++this.imageSectionID : (this.imageSectionID = 57344, this.imageSectionID);
    }
    determineLineBreaks(e5, t3, n3, r3, i3) {
      let a3 = this.determineTotalWidth(e5, n3, r3, i3);
      if (e5 >= 0 && a3 > 0 && a3 <= t3 && !/[\n\r]/.test(this.text)) return [this.length()];
      let o3 = [], s3 = a3 / Math.max(1, Math.ceil(a3 / t3)), c3 = this.hasZeroWidthSpaces(), l3 = this.graphemes(), u = null, d3 = 0, f3 = 0;
      for (let t5 = 0; t5 < l3.length; t5++) {
        let a4 = l3[t5];
        if (t5 > 0) {
          let e6 = l3[t5 - 1].codePointAt(0), n4 = a4.codePointAt(0), r4 = R0(e6), i4 = H0(e6) && H0(n4);
          (Mv[e6] || r4 || `imageName` in this.getSection(t5 - 1) || l3[t5 + 1] !== void 0 && Nv[n4] || i4 && (u ?? (u = yv(this.text))).has(f3)) && o3.push(Rv(t5, d3, s3, o3, Lv(e6, n4, r4 && c3), false));
        }
        xv(a4.codePointAt(0)) || (d3 += Pv(a4, this.getSection(t5), n3, r3, e5, i3)), f3 += a4.length;
      }
      return zv(Rv(this.length(), d3, s3, o3, 0, true));
    }
    determineTotalWidth(e5, t3, n3, r3) {
      let i3 = 0, a3 = 0;
      for (let o3 of this.graphemes()) {
        let s3 = this.getSection(a3);
        i3 += Pv(o3, s3, t3, n3, e5, r3), a3++;
      }
      return i3;
    }
  };
  function Vv() {
    return (function(e3) {
      var t3 = { R: `13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73`, EN: `1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9`, ES: `17,2,6dp+1,f+1,av,16vr,mx+1,4o,2`, ET: `z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj`, AN: `16o+5,2j+9,2+1,35,ed,1ff2+9,87+u`, CS: `18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b`, B: `a,3,f+2,2v,690`, S: `9,2,k`, WS: `c,k,4f4,1vk+a,u,1j,335`, ON: `x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i`, BN: `0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1`, NSM: `lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n`, AL: `16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d`, LRO: `6ct`, RLO: `6cu`, LRE: `6cq`, RLE: `6cr`, PDF: `6cs`, LRI: `6ee`, RLI: `6ef`, FSI: `6eg`, PDI: `6eh` }, n3 = {}, r3 = {};
      n3.L = 1, r3[1] = `L`, Object.keys(t3).forEach(function(e5, t5) {
        n3[e5] = 1 << t5 + 1, r3[n3[e5]] = e5;
      }), Object.freeze(n3);
      var i3 = n3.LRI | n3.RLI | n3.FSI, a3 = n3.L | n3.R | n3.AL, o3 = n3.B | n3.S | n3.WS | n3.ON | n3.FSI | n3.LRI | n3.RLI | n3.PDI, s3 = n3.BN | n3.RLE | n3.LRE | n3.RLO | n3.LRO | n3.PDF, c3 = n3.S | n3.WS | n3.B | i3 | n3.PDI | s3, l3 = null;
      function u() {
        if (!l3) {
          l3 = /* @__PURE__ */ new Map();
          var e5 = 0;
          for (var r4 in t3) if (t3.hasOwnProperty(r4)) for (var i4 = t3[r4], a4 = ``, o4 = void 0, s4 = false, c4 = 0, u3 = 0; u3 <= i4.length + 1; u3 += 1) {
            var d4 = i4[u3];
            if (d4 !== `,` && u3 !== i4.length) d4 === `+` ? (s4 = true, c4 = e5 = c4 + parseInt(a4, 36), a4 = ``) : a4 += d4;
            else {
              s4 ? o4 = e5 + parseInt(a4, 36) : (c4 = e5 = c4 + parseInt(a4, 36), o4 = e5), s4 = false, a4 = ``, c4 = o4;
              for (var f4 = e5; f4 < o4 + 1; f4 += 1) l3.set(f4, n3[r4]);
            }
          }
        }
      }
      function d3(e5) {
        return u(), l3.get(e5.codePointAt(0)) || n3.L;
      }
      var f3 = { pairs: `14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1`, canonical: `6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye` };
      function p3(e5, t5) {
        var n4 = 0, r4 = /* @__PURE__ */ new Map(), i4 = t5 && /* @__PURE__ */ new Map(), a4;
        return e5.split(`,`).forEach(function e6(o4) {
          if (o4.indexOf(`+`) !== -1) for (var s4 = +o4; s4--; ) e6(a4);
          else {
            a4 = o4;
            var c4 = o4.split(`>`), l4 = c4[0], u3 = c4[1];
            l4 = String.fromCodePoint(n4 += parseInt(l4, 36)), u3 = String.fromCodePoint(n4 += parseInt(u3, 36)), r4.set(l4, u3), t5 && i4.set(u3, l4);
          }
        }), { map: r4, reverseMap: i4 };
      }
      var m3, h3, g3;
      function _3() {
        if (!m3) {
          var e5 = p3(f3.pairs, true), t5 = e5.map, n4 = e5.reverseMap;
          m3 = t5, h3 = n4, g3 = p3(f3.canonical, false).map;
        }
      }
      function v3(e5) {
        return _3(), m3.get(e5) || null;
      }
      function y3(e5) {
        return _3(), h3.get(e5) || null;
      }
      function b3(e5) {
        return _3(), g3.get(e5) || null;
      }
      var x3 = n3.L, S3 = n3.R, C3 = n3.EN, w3 = n3.ES, T3 = n3.ET, E3 = n3.AN, ee = n3.CS, D3 = n3.B, te2 = n3.S, O3 = n3.ON, ne2 = n3.BN, re2 = n3.NSM, ie2 = n3.AL, ae2 = n3.LRO, oe2 = n3.RLO, k3 = n3.LRE, se2 = n3.RLE, ce2 = n3.PDF, le2 = n3.LRI, ue2 = n3.RLI, de2 = n3.FSI, fe2 = n3.PDI, pe2 = `14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1`, me2;
      function he2() {
        if (!me2) {
          var e5 = p3(pe2, true), t5 = e5.map;
          e5.reverseMap.forEach(function(e6, n4) {
            t5.set(n4, e6);
          }), me2 = t5;
        }
      }
      function ge2(e5) {
        return he2(), me2.get(e5) || null;
      }
      function A3(e5, t5, n4, r4) {
        var i4 = e5.length;
        n4 = Math.max(0, n4 == null ? 0 : +n4), r4 = Math.min(i4 - 1, r4 == null ? i4 - 1 : +r4);
        var a4 = [];
        return t5.paragraphs.forEach(function(i5) {
          var o4 = Math.max(n4, i5.start), s4 = Math.min(r4, i5.end);
          if (o4 < s4) {
            for (var l4 = t5.levels.slice(o4, s4 + 1), u3 = s4; u3 >= o4 && d3(e5[u3]) & c3; u3--) l4[u3] = i5.level;
            for (var f4 = i5.level, p4 = 1 / 0, m4 = 0; m4 < l4.length; m4++) {
              var h4 = l4[m4];
              h4 > f4 && (f4 = h4), h4 < p4 && (p4 = h4 | 1);
            }
            for (var g4 = f4; g4 >= p4; g4--) for (var _4 = 0; _4 < l4.length; _4++) if (l4[_4] >= g4) {
              for (var v4 = _4; _4 + 1 < l4.length && l4[_4 + 1] >= g4; ) _4++;
              _4 > v4 && a4.push([v4 + o4, _4 + o4]);
            }
          }
        }), a4;
      }
      function j3(e5, t5, n4, r4) {
        for (var i4 = A3(e5, t5, n4, r4), a4 = [], o4 = 0; o4 < e5.length; o4++) a4[o4] = o4;
        return i4.forEach(function(e6) {
          for (var t6 = e6[0], n5 = e6[1], r5 = a4.slice(t6, n5 + 1), i5 = r5.length; i5--; ) a4[n5 - i5] = r5[i5];
        }), a4;
      }
      return e3.closingToOpeningBracket = y3, e3.getBidiCharType = d3, e3.getBidiCharTypeName = function(e5) {
        return r3[d3(e5)];
      }, e3.getCanonicalBracket = b3, e3.getEmbeddingLevels = function(e5, t5) {
        for (var n4 = 125, r4 = new Uint32Array(e5.length), l4 = 0; l4 < e5.length; l4++) r4[l4] = d3(e5[l4]);
        var u3 = /* @__PURE__ */ new Map();
        function f4(e6, t6) {
          var n5 = r4[e6];
          r4[e6] = t6, u3.set(n5, u3.get(n5) - 1), n5 & o3 && u3.set(o3, u3.get(o3) - 1), u3.set(t6, (u3.get(t6) || 0) + 1), t6 & o3 && u3.set(o3, (u3.get(o3) || 0) + 1);
        }
        for (var p4 = new Uint8Array(e5.length), m4 = /* @__PURE__ */ new Map(), h4 = [], g4 = null, _4 = 0; _4 < e5.length; _4++) g4 || h4.push(g4 = { start: _4, end: e5.length - 1, level: t5 === `rtl` ? 1 : t5 === `ltr` ? 0 : Qt2(_4, false) }), r4[_4] & D3 && (g4.end = _4, g4 = null);
        for (var pe3 = se2 | k3 | oe2 | ae2 | i3 | fe2 | ce2 | D3, me3 = function(e6) {
          return e6 + (e6 & 1 ? 1 : 2);
        }, he3 = function(e6) {
          return e6 + (e6 & 1 ? 2 : 1);
        }, ge3 = 0; ge3 < h4.length; ge3++) {
          g4 = h4[ge3];
          var A4 = [{ _level: g4.level, _override: 0, _isolate: 0 }], j4 = void 0, _e2 = 0, ve2 = 0, ye2 = 0;
          u3.clear();
          for (var M3 = g4.start; M3 <= g4.end; M3++) {
            var be2 = r4[M3];
            if (j4 = A4[A4.length - 1], u3.set(be2, (u3.get(be2) || 0) + 1), be2 & o3 && u3.set(o3, (u3.get(o3) || 0) + 1), be2 & pe3) {
              if (be2 & (se2 | k3)) {
                p4[M3] = j4._level;
                var xe2 = (be2 === se2 ? he3 : me3)(j4._level);
                xe2 <= n4 && !_e2 && !ve2 ? A4.push({ _level: xe2, _override: 0, _isolate: 0 }) : _e2 || ve2++;
              } else if (be2 & (oe2 | ae2)) {
                p4[M3] = j4._level;
                var Se2 = (be2 === oe2 ? he3 : me3)(j4._level);
                Se2 <= n4 && !_e2 && !ve2 ? A4.push({ _level: Se2, _override: be2 & oe2 ? S3 : x3, _isolate: 0 }) : _e2 || ve2++;
              } else if (be2 & i3) {
                be2 & de2 && (be2 = Qt2(M3 + 1, true) === 1 ? ue2 : le2), p4[M3] = j4._level, j4._override && f4(M3, j4._override);
                var Ce2 = (be2 === ue2 ? he3 : me3)(j4._level);
                Ce2 <= n4 && _e2 === 0 && ve2 === 0 ? (ye2++, A4.push({ _level: Ce2, _override: 0, _isolate: 1, _isolInitIndex: M3 })) : _e2++;
              } else if (be2 & fe2) {
                if (_e2 > 0) _e2--;
                else if (ye2 > 0) {
                  for (ve2 = 0; !A4[A4.length - 1]._isolate; ) A4.pop();
                  var we2 = A4[A4.length - 1]._isolInitIndex;
                  we2 != null && (m4.set(we2, M3), m4.set(M3, we2)), A4.pop(), ye2--;
                }
                j4 = A4[A4.length - 1], p4[M3] = j4._level, j4._override && f4(M3, j4._override);
              } else be2 & ce2 ? (_e2 === 0 && (ve2 > 0 ? ve2-- : !j4._isolate && A4.length > 1 && (A4.pop(), j4 = A4[A4.length - 1])), p4[M3] = j4._level) : be2 & D3 && (p4[M3] = g4.level);
            } else p4[M3] = j4._level, j4._override && be2 !== ne2 && f4(M3, j4._override);
          }
          for (var N3 = [], Te2 = null, Ee2 = g4.start; Ee2 <= g4.end; Ee2++) {
            var De2 = r4[Ee2];
            if (!(De2 & s3)) {
              var Oe2 = p4[Ee2], P3 = De2 & i3, F3 = De2 === fe2;
              Te2 && Oe2 === Te2._level ? (Te2._end = Ee2, Te2._endsWithIsolInit = P3) : N3.push(Te2 = { _start: Ee2, _end: Ee2, _level: Oe2, _startsWithPDI: F3, _endsWithIsolInit: P3 });
            }
          }
          for (var I3 = [], ke2 = 0; ke2 < N3.length; ke2++) {
            var Ae2 = N3[ke2];
            if (!Ae2._startsWithPDI || Ae2._startsWithPDI && !m4.has(Ae2._start)) {
              for (var je2 = [Te2 = Ae2], L3 = void 0; Te2 && Te2._endsWithIsolInit && (L3 = m4.get(Te2._end)) != null; ) for (var Me2 = ke2 + 1; Me2 < N3.length; Me2++) if (N3[Me2]._start === L3) {
                je2.push(Te2 = N3[Me2]);
                break;
              }
              for (var Ne2 = [], Pe2 = 0; Pe2 < je2.length; Pe2++) for (var Fe2 = je2[Pe2], Ie2 = Fe2._start; Ie2 <= Fe2._end; Ie2++) Ne2.push(Ie2);
              for (var Le2 = p4[Ne2[0]], Re2 = g4.level, ze2 = Ne2[0] - 1; ze2 >= 0; ze2--) if (!(r4[ze2] & s3)) {
                Re2 = p4[ze2];
                break;
              }
              var Be2 = Ne2[Ne2.length - 1], R3 = p4[Be2], Ve2 = g4.level;
              if (!(r4[Be2] & i3)) {
                for (var He2 = Be2 + 1; He2 <= g4.end; He2++) if (!(r4[He2] & s3)) {
                  Ve2 = p4[He2];
                  break;
                }
              }
              I3.push({ _seqIndices: Ne2, _sosType: Math.max(Re2, Le2) % 2 ? S3 : x3, _eosType: Math.max(Ve2, R3) % 2 ? S3 : x3 });
            }
          }
          for (var Ue2 = 0; Ue2 < I3.length; Ue2++) {
            var We2 = I3[Ue2], z3 = We2._seqIndices, Ge2 = We2._sosType, Ke2 = We2._eosType, qe2 = p4[z3[0]] & 1 ? S3 : x3;
            if (u3.get(re2)) for (var Je2 = 0; Je2 < z3.length; Je2++) {
              var Ye2 = z3[Je2];
              if (r4[Ye2] & re2) {
                for (var Xe2 = Ge2, Ze2 = Je2 - 1; Ze2 >= 0; Ze2--) if (!(r4[z3[Ze2]] & s3)) {
                  Xe2 = r4[z3[Ze2]];
                  break;
                }
                f4(Ye2, Xe2 & (i3 | fe2) ? O3 : Xe2);
              }
            }
            if (u3.get(C3)) for (var Qe2 = 0; Qe2 < z3.length; Qe2++) {
              var $e2 = z3[Qe2];
              if (r4[$e2] & C3) for (var et2 = Qe2 - 1; et2 >= -1; et2--) {
                var tt2 = et2 === -1 ? Ge2 : r4[z3[et2]];
                if (tt2 & a3) {
                  tt2 === ie2 && f4($e2, E3);
                  break;
                }
              }
            }
            if (u3.get(ie2)) for (var nt2 = 0; nt2 < z3.length; nt2++) {
              var rt2 = z3[nt2];
              r4[rt2] & ie2 && f4(rt2, S3);
            }
            if (u3.get(w3) || u3.get(ee)) for (var it2 = 1; it2 < z3.length - 1; it2++) {
              var at2 = z3[it2];
              if (r4[at2] & (w3 | ee)) {
                for (var ot2 = 0, st2 = 0, ct2 = it2 - 1; ct2 >= 0 && (ot2 = r4[z3[ct2]], ot2 & s3); ct2--) ;
                for (var lt2 = it2 + 1; lt2 < z3.length && (st2 = r4[z3[lt2]], st2 & s3); lt2++) ;
                ot2 === st2 && (r4[at2] === w3 ? ot2 === C3 : ot2 & (C3 | E3)) && f4(at2, ot2);
              }
            }
            if (u3.get(C3)) {
              for (var ut2 = 0; ut2 < z3.length; ut2++) if (r4[z3[ut2]] & C3) {
                for (var dt2 = ut2 - 1; dt2 >= 0 && r4[z3[dt2]] & (T3 | s3); dt2--) f4(z3[dt2], C3);
                for (ut2++; ut2 < z3.length && r4[z3[ut2]] & (T3 | s3 | C3); ut2++) r4[z3[ut2]] !== C3 && f4(z3[ut2], C3);
              }
            }
            if (u3.get(T3) || u3.get(w3) || u3.get(ee)) for (var ft2 = 0; ft2 < z3.length; ft2++) {
              var pt2 = z3[ft2];
              if (r4[pt2] & (T3 | w3 | ee)) {
                f4(pt2, O3);
                for (var mt2 = ft2 - 1; mt2 >= 0 && r4[z3[mt2]] & s3; mt2--) f4(z3[mt2], O3);
                for (var ht2 = ft2 + 1; ht2 < z3.length && r4[z3[ht2]] & s3; ht2++) f4(z3[ht2], O3);
              }
            }
            if (u3.get(C3)) for (var gt2 = 0, _t2 = Ge2; gt2 < z3.length; gt2++) {
              var vt2 = z3[gt2], yt2 = r4[vt2];
              yt2 & C3 ? _t2 === x3 && f4(vt2, x3) : yt2 & a3 && (_t2 = yt2);
            }
            if (u3.get(o3)) {
              for (var bt2 = S3 | C3 | E3, xt2 = bt2 | x3, St2 = [], Ct2 = [], wt2 = 0; wt2 < z3.length; wt2++) if (r4[z3[wt2]] & o3) {
                var Tt2 = e5[z3[wt2]], Et2 = void 0;
                if (v3(Tt2) !== null) {
                  if (Ct2.length < 63) Ct2.push({ char: Tt2, seqIndex: wt2 });
                  else break;
                } else if ((Et2 = y3(Tt2)) !== null) for (var Dt2 = Ct2.length - 1; Dt2 >= 0; Dt2--) {
                  var Ot2 = Ct2[Dt2].char;
                  if (Ot2 === Et2 || Ot2 === y3(b3(Tt2)) || v3(b3(Ot2)) === Tt2) {
                    St2.push([Ct2[Dt2].seqIndex, wt2]), Ct2.length = Dt2;
                    break;
                  }
                }
              }
              St2.sort(function(e6, t6) {
                return e6[0] - t6[0];
              });
              for (var kt2 = 0; kt2 < St2.length; kt2++) {
                for (var At2 = St2[kt2], jt2 = At2[0], Mt2 = At2[1], Nt2 = false, B3 = 0, Pt2 = jt2 + 1; Pt2 < Mt2; Pt2++) {
                  var Ft2 = z3[Pt2];
                  if (r4[Ft2] & xt2) {
                    Nt2 = true;
                    var It2 = r4[Ft2] & bt2 ? S3 : x3;
                    if (It2 === qe2) {
                      B3 = It2;
                      break;
                    }
                  }
                }
                if (Nt2 && !B3) {
                  B3 = Ge2;
                  for (var Lt2 = jt2 - 1; Lt2 >= 0; Lt2--) {
                    var Rt2 = z3[Lt2];
                    if (r4[Rt2] & xt2) {
                      var zt2 = r4[Rt2] & bt2 ? S3 : x3;
                      B3 = zt2 === qe2 ? qe2 : zt2;
                      break;
                    }
                  }
                }
                if (B3) {
                  if (r4[z3[jt2]] = r4[z3[Mt2]] = B3, B3 !== qe2) {
                    for (var Bt2 = jt2 + 1; Bt2 < z3.length; Bt2++) if (!(r4[z3[Bt2]] & s3)) {
                      d3(e5[z3[Bt2]]) & re2 && (r4[z3[Bt2]] = B3);
                      break;
                    }
                  }
                  if (B3 !== qe2) {
                    for (var Vt2 = Mt2 + 1; Vt2 < z3.length; Vt2++) if (!(r4[z3[Vt2]] & s3)) {
                      d3(e5[z3[Vt2]]) & re2 && (r4[z3[Vt2]] = B3);
                      break;
                    }
                  }
                }
              }
              for (var V3 = 0; V3 < z3.length; V3++) if (r4[z3[V3]] & o3) {
                for (var Ht2 = V3, Ut2 = V3, Wt2 = Ge2, Gt2 = V3 - 1; Gt2 >= 0; Gt2--) if (r4[z3[Gt2]] & s3) Ht2 = Gt2;
                else {
                  Wt2 = r4[z3[Gt2]] & bt2 ? S3 : x3;
                  break;
                }
                for (var Kt2 = Ke2, qt2 = V3 + 1; qt2 < z3.length; qt2++) if (r4[z3[qt2]] & (o3 | s3)) Ut2 = qt2;
                else {
                  Kt2 = r4[z3[qt2]] & bt2 ? S3 : x3;
                  break;
                }
                for (var Jt2 = Ht2; Jt2 <= Ut2; Jt2++) r4[z3[Jt2]] = Wt2 === Kt2 ? Wt2 : qe2;
                V3 = Ut2;
              }
            }
          }
          for (var H3 = g4.start; H3 <= g4.end; H3++) {
            var Yt2 = p4[H3], Xt2 = r4[H3];
            if (Yt2 & 1 ? Xt2 & (x3 | C3 | E3) && p4[H3]++ : Xt2 & S3 ? p4[H3]++ : Xt2 & (E3 | C3) && (p4[H3] += 2), Xt2 & s3 && (p4[H3] = H3 === 0 ? g4.level : p4[H3 - 1]), H3 === g4.end || d3(e5[H3]) & (te2 | D3)) for (var Zt2 = H3; Zt2 >= 0 && d3(e5[Zt2]) & c3; Zt2--) p4[Zt2] = g4.level;
          }
        }
        return { levels: p4, paragraphs: h4 };
        function Qt2(t6, n5) {
          for (var a4 = t6; a4 < e5.length; a4++) {
            var o4 = r4[a4];
            if (o4 & (S3 | ie2)) return 1;
            if (o4 & (D3 | x3) || n5 && o4 === fe2) return 0;
            if (o4 & i3) {
              var s4 = $t2(a4);
              a4 = s4 === -1 ? e5.length : s4;
            }
          }
          return 0;
        }
        function $t2(t6) {
          for (var n5 = 1, a4 = t6 + 1; a4 < e5.length; a4++) {
            var o4 = r4[a4];
            if (o4 & D3) break;
            if (o4 & fe2) {
              if (--n5 === 0) return a4;
            } else o4 & i3 && n5++;
          }
          return -1;
        }
      }, e3.getMirroredCharacter = ge2, e3.getMirroredCharactersMap = function(e5, t5, n4, r4) {
        var i4 = e5.length;
        n4 = Math.max(0, n4 == null ? 0 : +n4), r4 = Math.min(i4 - 1, r4 == null ? i4 - 1 : +r4);
        for (var a4 = /* @__PURE__ */ new Map(), o4 = n4; o4 <= r4; o4++) if (t5[o4] & 1) {
          var s4 = ge2(e5[o4]);
          s4 !== null && a4.set(o4, s4);
        }
        return a4;
      }, e3.getReorderSegments = A3, e3.getReorderedIndices = j3, e3.getReorderedString = function(e5, t5, n4, r4) {
        var i4 = j3(e5, t5, n4, r4), a4 = [].concat(e5);
        return i4.forEach(function(n5, r5) {
          a4[r5] = (t5.levels[n5] & 1 ? ge2(e5[n5]) : null) || e5[n5];
        }), a4.join(``);
      }, e3.openingToClosingBracket = v3, Object.defineProperty(e3, "__esModule", { value: true }), e3;
    })({});
  }
  const Hv = Vv(), Uv = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/, Wv = /* @__PURE__ */ new Set([`WS`, `FSI`, `LRI`, `RLI`, `PDI`]), Gv = /* @__PURE__ */ new Set([`S`, `B`]);
  function Kv(e3, t3, n3, r3) {
    let i3 = [], a3 = n3;
    for (let o3 of vv(e3.slice(n3, r3))) i3.push({ index: a3, text: o3, level: t3[a3] }), a3 += o3.length;
    return i3;
  }
  function qv(e3, t3) {
    let n3 = true;
    for (let r3 = e3.length - 1; r3 >= 0; r3--) {
      let i3 = Hv.getBidiCharTypeName(e3[r3].text[0]);
      Gv.has(i3) ? (e3[r3].level = t3, n3 = true) : n3 && Wv.has(i3) ? e3[r3].level = t3 : n3 = false;
    }
  }
  function Jv(e3, t3) {
    let n3 = t3, r3 = 1 / 0;
    for (let { level: t5 } of e3) t5 > n3 && (n3 = t5), (t5 | 1) < r3 && (r3 = t5 | 1);
    let i3 = e3.slice();
    for (let e5 = n3; e5 >= r3; e5--) for (let t5 = 0; t5 < i3.length; t5++) {
      if (i3[t5].level < e5) continue;
      let n4 = t5;
      for (; n4 + 1 < i3.length && i3[n4 + 1].level >= e5; ) n4++;
      for (let e6 = t5, r4 = n4; e6 < r4; e6++, r4--) [i3[e6], i3[r4]] = [i3[r4], i3[e6]];
      t5 = n4;
    }
    return i3;
  }
  function Yv(e3) {
    return e3.level % 2 == 0 ? e3.text : Hv.getMirroredCharacter(e3.text) ?? e3.text;
  }
  function Xv(e3, t3) {
    var _a3;
    return ((_a3 = e3.find((e5) => t3 >= e5.start && t3 <= e5.end)) == null ? void 0 : _a3.level) ?? 0;
  }
  function Zv(e3, t3, n3, r3, i3) {
    let a3 = Kv(e3, t3, r3, i3);
    qv(a3, n3);
    let o3 = ``, s3 = [];
    for (let e5 of Jv(a3, n3)) {
      if (Uv.test(e5.text)) continue;
      let t5 = Yv(e5);
      o3 += t5, s3.push(...Array(t5.length).fill(e5.index));
    }
    return { text: o3, sourceIndices: s3 };
  }
  function Qv(e3, t3) {
    let n3 = t3.filter((t5) => t5 > 0 && t5 < e3.length), r3 = [.../* @__PURE__ */ new Set([0, ...n3, e3.length])].sort((e5, t5) => e5 - t5), i3 = [];
    for (let e5 = 0; e5 + 1 < r3.length; e5++) i3.push([r3[e5], r3[e5 + 1]]);
    return i3;
  }
  function $v(e3, t3) {
    let { levels: n3, paragraphs: r3 } = Hv.getEmbeddingLevels(e3);
    return Qv(e3, t3.concat(r3.map((e5) => e5.start))).map(([t5, i3]) => Zv(e3, n3, Xv(r3, t5), t5, i3));
  }
  function ey(e3, t3) {
    return $v(e3, t3).map((e5) => e5.text);
  }
  function ty(e3, t3, n3) {
    return $v(e3, n3).map((e5) => [e5.text, e5.sourceIndices.map((e6) => t3[e6] ?? 0)]);
  }
  function ny(e3) {
    let t3 = 0.5, n3 = 0.5;
    switch (e3) {
      case `right`:
      case `top-right`:
      case `bottom-right`:
        t3 = 1;
        break;
      case `left`:
      case `top-left`:
      case `bottom-left`:
        t3 = 0;
    }
    switch (e3) {
      case `bottom`:
      case `bottom-right`:
      case `bottom-left`:
        n3 = 1;
        break;
      case `top`:
      case `top-right`:
      case `top-left`:
        n3 = 0;
    }
    return { horizontalAlign: t3, verticalAlign: n3 };
  }
  function ry(e3) {
    switch (e3) {
      case `right`:
      case `top-right`:
      case `bottom-right`:
        return `right`;
      case `left`:
      case `top-left`:
      case `bottom-left`:
        return `left`;
    }
    return `center`;
  }
  function iy(e3) {
    for (let t3 of e3) if (t3.positionedGlyphs.length !== 0) return false;
    return true;
  }
  function ay(e3, t3) {
    let n3 = [], r3 = 0;
    for (let i3 of t3) n3.push(e3.substring(r3, i3)), r3 = i3;
    return r3 < e3.length() && n3.push(e3.substring(r3, e3.length())), n3;
  }
  const oy = new RegExp("^\\p{gc=M}$", "u");
  function sy(e3) {
    let t3 = [], n3 = 0;
    for (; n3 < e3.length; ) {
      if (!oy.test(e3[n3])) {
        t3.push(n3), n3++;
        continue;
      }
      let r3 = n3;
      for (; r3 < e3.length && oy.test(e3[r3]); ) r3++;
      let i3 = e3[r3];
      if (i3 !== void 0 && Ov(i3.codePointAt(0))) {
        t3.push(r3);
        for (let e5 = r3 - 1; e5 >= n3; e5--) t3.push(e5);
        n3 = r3 + 1;
      } else {
        for (let e5 = n3; e5 < r3; e5++) t3.push(e5);
        n3 = r3;
      }
    }
    return t3;
  }
  function cy(e3) {
    let t3 = [], n3 = 0;
    for (let r3 of e3.graphemes()) t3.push(...Array(r3.length).fill(e3.sectionIndex[n3])), n3++;
    return t3;
  }
  function ly(e3, t3) {
    let n3 = t3.map((t5) => e3.toCodeUnitIndex(t5)), r3 = F0.isParsed() ? F0 : null;
    if (e3.sections.length === 1) return r3 ? r3.processBidirectionalText(e3.toString(), n3).map((t5) => fy(t5, e3.sections, [...t5].map(() => 0))) : ey(e3.toString(), n3).map((t5) => uy([...t5], e3.sections, [...t5].map(() => 0)));
    let i3 = cy(e3);
    return r3 ? r3.processStyledBidirectionalText(e3.text, i3, n3).map(([t5, n4]) => fy(t5, e3.sections, n4)) : ty(e3.text, i3, n3).map(([t5, n4]) => {
      let r4 = [...t5];
      return uy(r4, e3.sections, dy(r4).map((e5) => n4[e5] ?? 0));
    });
  }
  function uy(e3, t3, n3) {
    let r3 = new Bv(e3.join(``), t3, []), i3 = 0;
    for (let e5 of r3.graphemes()) r3.sectionIndex.push(n3[i3] ?? 0), i3 += [...e5].length;
    return r3;
  }
  function dy(e3) {
    let t3 = [], n3 = 0;
    for (let r3 of e3) t3.push(n3), n3 += r3.length;
    return t3;
  }
  function fy(e3, t3, n3) {
    let r3 = [...e3], i3 = dy(r3), a3 = sy(r3);
    return uy(a3.map((e5) => r3[e5]), t3, a3.map((e5) => n3[i3[e5]] ?? 0));
  }
  function py(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3, m3) {
    let h3 = Bv.fromFeature(e3, i3, d3 === 2, t3), g3 = h3.determineLineBreaks(l3, a3, t3, r3, p3), _3 = kv(h3.text) ? ly(h3, g3) : ay(h3, g3), v3 = [], y3 = { positionedLines: v3, text: h3.toString(), top: u[1], bottom: u[1], left: u[0], right: u[0], writingMode: d3, iconsInText: false, verticalizable: false };
    return Ey(y3, t3, n3, r3, _3, o3, s3, c3, d3, l3, f3, m3), !iy(v3) && y3;
  }
  function my(e3, t3, n3) {
    let r3 = t3.getMaxScale() * 24, { maxImageWidth: i3, maxImageHeight: a3 } = t3.getMaxImageSize(e3), o3 = Math.max(r3, a3 * n3);
    return { verticalLineContentWidth: Math.max(r3, i3 * n3), horizontalLineContentHeight: o3 };
  }
  function hy(e3) {
    switch (e3) {
      case `top`:
        return 0;
      case `center`:
        return 0.5;
      default:
        return 1;
    }
  }
  function gy(e3, t3) {
    return (e3 == null ? void 0 : e3.rect) ? e3 : t3 ? { rect: null, metrics: t3.metrics } : null;
  }
  function _y(e3, t3, n3) {
    return !(e3 === 1 || !t3 && !z0(n3) || t3 && (xv(n3) || Dv(n3)));
  }
  function vy(e3) {
    return new RegExp("\\p{Nd}", "u").test(String.fromCodePoint(e3));
  }
  function yy(e3) {
    return new RegExp("\\p{Lu}", "u").test(String.fromCodePoint(e3));
  }
  function by(e3) {
    let t3 = e3.some(vy) && e3.every((e5) => vy(e5) || Sv(e5)), n3 = e3.length <= 3 && e3.every((e5) => yy(e5) || vy(e5));
    return t3 || n3;
  }
  function xy(e3) {
    return (vy(e3) || yy(e3)) && !Dv(e3);
  }
  function Sy(e3, t3) {
    return t3 ? _y(2, true, e3) : !Ev(e3) || xy(e3) || Sv(e3);
  }
  function Cy(e3, t3, n3) {
    let r3 = false;
    for (let i3 = 0; i3 < e3.length; i3++) {
      if (t3[i3]) continue;
      let a3 = Av[e3[i3]];
      if (a3 && (i3 === 0 || t3[i3 - 1]) && (i3 === e3.length - 1 || t3[i3 + 1])) {
        if (t3[i3] = true, n3[i3]) continue;
        e3[i3] = a3, r3 = true;
      }
    }
    return r3;
  }
  function wy(e3, t3, n3) {
    for (; t3 >= 0 && t3 < e3.length && xv(e3[t3]); ) t3 += n3;
    let r3 = [];
    for (; t3 >= 0 && t3 < e3.length && !z0(e3[t3]) && !xv(e3[t3]); ) r3.push(e3[t3]), t3 += n3;
    return !by(r3) && !r3.every(Sv) && r3.some(Ev);
  }
  function Ty(e3, t3) {
    let n3 = e3.graphemes().slice(), r3 = n3.map((e5) => e5.codePointAt(0)), i3 = n3.map((n4, r4) => {
      var _a3, _b2;
      let i4 = e3.getSection(r4);
      return `fontStack` in i4 && !!((_b2 = (_a3 = t3[i4.fontStack]) == null ? void 0 : _a3.vertical) == null ? void 0 : _b2[n4]);
    }), a3 = r3.map(z0), o3 = (t5) => !a3[t5] && !xv(r3[t5]) && !(`imageName` in e3.getSection(t5));
    for (let e5 = 0; e5 < r3.length; e5++) {
      if (!o3(e5)) continue;
      let t5 = e5;
      for (; t5 + 1 < r3.length && o3(t5 + 1); ) t5++;
      let n4 = r3.slice(e5, t5 + 1), s3 = by(n4), c3 = n4.every(Sv), l3 = c3 && (wy(r3, e5 - 1, -1) || wy(r3, t5 + 1, 1)), u = !s3 && n4.some(Ev);
      for (let n5 = e5; n5 <= t5; n5++) a3[n5] = s3 && xy(r3[n5]) || i3[n5] && !l3 && (c3 || !u && !Ev(r3[n5]));
      e5 = t5;
    }
    if (i3.some((e5, t5) => e5 && !a3[t5])) {
      let n4 = e3.text;
      if (e3.verticalizePunctuation(t3, a3), e3.text !== n4) return Ty(e3, t3);
    }
    return Cy(n3, a3, i3) && (e3.text = n3.join(``), e3.cachedGraphemes = n3), a3;
  }
  function Ey(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3) {
    var _a3, _b2;
    let f3 = 0, p3 = 0, m3 = 0, h3 = 0, g3 = s3 === `right` ? 1 : s3 === `left` ? 0 : 0.5, _3 = 24 / d3, v3 = 0;
    for (let o4 of i3) {
      o4.trim();
      let i4 = o4.getMaxScale(), s4 = { positionedGlyphs: [], lineOffset: 0 };
      e3.positionedLines[v3] = s4;
      let d4 = s4.positionedGlyphs, y4 = 0;
      if (!o4.length()) {
        p3 += a3, ++v3;
        continue;
      }
      let b4 = my(r3, o4, _3), x3 = c3 === 2 && !u ? Ty(o4, t3) : null, S3 = o4.graphemes();
      for (let a4 = 0; a4 < S3.length; a4++) {
        let s5 = o4.getSection(a4), m4 = S3[a4], h4 = m4.codePointAt(0), g4 = x3 ? x3[a4] : _y(c3, u, h4), v4 = `fontStack` in s5 && bv(m4) && !((_b2 = (_a3 = t3[s5.fontStack]) == null ? void 0 : _a3.default) == null ? void 0 : _b2[m4]) ? [...m4] : [m4];
        for (let c4 of v4) {
          let u3 = { glyph: c4.codePointAt(0), grapheme: c4, imageName: null, x: f3, y: p3 + -17, vertical: g4, scale: 1, fontStack: ``, sectionIndex: o4.getSectionIndex(a4), metrics: null, rect: null }, m5;
          if (`fontStack` in s5) {
            if (m5 = Dy(s5, c4, g4, b4, t3, n3), !m5) continue;
            u3.fontStack = s5.fontStack;
          } else {
            if (e3.iconsInText = true, s5.scale *= _3, m5 = Oy(s5, g4, i4, b4, r3), !m5) continue;
            y4 = Math.max(y4, m5.imageOffset), u3.imageName = s5.imageName;
          }
          let { rect: h5, metrics: v5, baselineOffset: x4 } = m5;
          if (u3.y += x4, u3.scale = s5.scale, u3.metrics = v5, u3.rect = h5, d4.push(u3), !g4) f3 += v5.advance * s5.scale + l3;
          else {
            e3.verticalizable = true;
            let t5 = `imageName` in s5 ? v5.advance : 24;
            f3 += t5 * s5.scale + l3;
          }
        }
      }
      if (d4.length !== 0) {
        let e5 = f3 - l3;
        m3 = Math.max(e5, m3), ky(d4, 0, d4.length - 1, g3);
      }
      f3 = 0;
      let C3 = (i4 - 1) * 24;
      s4.lineOffset = Math.max(y4, C3);
      let w3 = a3 * i4 + y4;
      p3 += w3, h3 = Math.max(w3, h3), ++v3;
    }
    let { horizontalAlign: y3, verticalAlign: b3 } = ny(o3);
    Ay(e3.positionedLines, g3, y3, b3, m3, h3, a3, p3, i3.length), e3.top += -b3 * p3, e3.bottom = e3.top + p3, e3.left += -y3 * m3, e3.right = e3.left + m3;
  }
  function Dy(e3, t3, n3, r3, i3, a3) {
    var _a3, _b2, _c3, _d3, _e2, _f2;
    let o3 = n3 && ((_b2 = (_a3 = i3[e3.fontStack]) == null ? void 0 : _a3.vertical) == null ? void 0 : _b2[t3]) ? `vertical` : `default`, s3 = gy((_d3 = (_c3 = a3[e3.fontStack]) == null ? void 0 : _c3[o3]) == null ? void 0 : _d3[t3], (_f2 = (_e2 = i3[e3.fontStack]) == null ? void 0 : _e2[o3]) == null ? void 0 : _f2[t3]);
    if (s3 === null) return null;
    let c3;
    if (n3) c3 = r3.verticalLineContentWidth - e3.scale * 24;
    else {
      let t5 = hy(e3.verticalAlign);
      c3 = (r3.horizontalLineContentHeight - e3.scale * 24) * t5;
    }
    return { rect: s3.rect, metrics: s3.metrics, baselineOffset: c3 };
  }
  function Oy(e3, t3, n3, r3, i3) {
    let a3 = i3[e3.imageName];
    if (!a3) return null;
    let o3 = a3.paddedRect, s3 = a3.displaySize, c3 = { width: s3[0], height: s3[1], left: 1, top: -3, advance: t3 ? s3[1] : s3[0] }, l3;
    if (t3) l3 = r3.verticalLineContentWidth - s3[1] * e3.scale;
    else {
      let t5 = hy(e3.verticalAlign);
      l3 = (r3.horizontalLineContentHeight - s3[1] * e3.scale) * t5;
    }
    let u = (t3 ? s3[0] : s3[1]) * e3.scale - 24 * n3;
    return { rect: o3, metrics: c3, baselineOffset: l3, imageOffset: u };
  }
  function ky(e3, t3, n3, r3) {
    if (r3 === 0) return;
    let i3 = e3[n3], a3 = i3.metrics.advance * i3.scale, o3 = (e3[n3].x + a3) * r3;
    for (let r4 = t3; r4 <= n3; r4++) e3[r4].x -= o3;
  }
  function Ay(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
    let l3 = (t3 - n3) * i3, u = 0;
    u = a3 === o3 ? -r3 * c3 * o3 + 0.5 * o3 : -s3 * r3 - -17;
    for (let t5 of e3) for (let e5 of t5.positionedGlyphs) e5.x += l3, e5.y += u;
  }
  function jy(e3, t3, n3) {
    let { horizontalAlign: r3, verticalAlign: i3 } = ny(n3), a3 = t3[0], o3 = t3[1], s3 = a3 - e3.displaySize[0] * r3, c3 = s3 + e3.displaySize[0], l3 = o3 - e3.displaySize[1] * i3;
    return { image: e3, top: l3, bottom: l3 + e3.displaySize[1], left: s3, right: c3 };
  }
  function My(e3) {
    let t3 = e3.left, n3 = e3.top, r3 = e3.right - t3, i3 = e3.bottom - n3, a3 = e3.image.content[2] - e3.image.content[0], o3 = e3.image.content[3] - e3.image.content[1], s3 = e3.image.textFitWidth ?? `stretchOrShrink`, c3 = e3.image.textFitHeight ?? `stretchOrShrink`, l3 = a3 / o3;
    if (c3 === `proportional`) {
      if (s3 === `stretchOnly` && r3 / i3 < l3 || s3 === `proportional`) {
        let e5 = Math.ceil(i3 * l3);
        t3 *= e5 / r3, r3 = e5;
      }
    } else if (s3 === `proportional` && c3 === `stretchOnly` && l3 !== 0 && r3 / i3 > l3) {
      let e5 = Math.ceil(r3 / l3);
      n3 *= e5 / i3, i3 = e5;
    }
    return { x1: t3, y1: n3, x2: t3 + r3, y2: n3 + i3 };
  }
  function Ny(e3, t3, n3, r3, i3, a3, o3 = 1) {
    let s3 = e3.image, c3;
    if (s3.content) {
      let e5 = s3.content, t5 = s3.pixelRatio || 1;
      c3 = [e5[0] / t5, e5[1] / t5, s3.displaySize[0] - e5[2] / t5, s3.displaySize[1] - e5[3] / t5];
    }
    let l3 = o3 > 0 ? a3 / o3 : a3, u = o3 > 0 ? 1 / o3 : 1, d3 = t3.left * l3, f3 = t3.right * l3, p3, m3, h3, g3;
    n3 === `width` || n3 === `both` ? (g3 = i3[0] + d3 - r3[3] * u, m3 = i3[0] + f3 + r3[1] * u) : (g3 = i3[0] + (d3 + f3 - s3.displaySize[0]) / 2, m3 = g3 + s3.displaySize[0]);
    let _3 = t3.top * l3, v3 = t3.bottom * l3;
    return n3 === `height` || n3 === `both` ? (p3 = i3[1] + _3 - r3[0] * u, h3 = i3[1] + v3 + r3[2] * u) : (p3 = i3[1] + (_3 + v3 - s3.displaySize[1]) / 2, h3 = p3 + s3.displaySize[1]), { image: s3, top: p3, right: m3, bottom: h3, left: g3, collisionPadding: c3 };
  }
  var Py = class e3 extends l {
    constructor(e5, t3, n3, r3) {
      super(e5, t3), this.angle = n3, r3 !== void 0 && (this.segment = r3);
    }
    clone() {
      return new e3(this.x, this.y, this.angle, this.segment);
    }
  };
  W(`Anchor`, Py);
  function Fy(e3, t3, n3, r3, i3) {
    if (t3.segment === void 0 || n3 === 0) return true;
    let a3 = t3, o3 = t3.segment + 1, s3 = 0;
    for (; s3 > -n3 / 2; ) {
      if (o3--, o3 < 0) return false;
      s3 -= e3[o3].dist(a3), a3 = e3[o3];
    }
    s3 += e3[o3].dist(e3[o3 + 1]), o3++;
    let c3 = [], l3 = 0;
    for (; s3 < n3 / 2; ) {
      let t5 = e3[o3 - 1], n4 = e3[o3], a4 = e3[o3 + 1];
      if (!a4) return false;
      let u = t5.angleTo(n4) - n4.angleTo(a4);
      for (u = Math.abs((u + 3 * Math.PI) % (Math.PI * 2) - Math.PI), c3.push({ distance: s3, angleDelta: u }), l3 += u; s3 - c3[0].distance > r3; ) l3 -= c3.shift().angleDelta;
      if (l3 > i3) return false;
      o3++, s3 += n4.dist(a4);
    }
    return true;
  }
  function Iy(e3) {
    let t3 = 0;
    for (let n3 = 0; n3 < e3.length - 1; n3++) t3 += e3[n3].dist(e3[n3 + 1]);
    return t3;
  }
  function Ly(e3, t3, n3) {
    return e3 ? 0.6 * t3 * n3 : 0;
  }
  function Ry(e3, t3) {
    return Math.max(e3 ? e3.right - e3.left : 0, t3 ? t3.right - t3.left : 0);
  }
  function zy(e3, t3, n3, r3, i3, a3) {
    let o3 = Ly(n3, i3, a3), s3 = Ry(n3, r3) * a3, c3 = 0, l3 = Iy(e3) / 2;
    for (let n4 = 0; n4 < e3.length - 1; n4++) {
      let r4 = e3[n4], i4 = e3[n4 + 1], a4 = r4.dist(i4);
      if (c3 + a4 > l3) {
        let u = (l3 - c3) / a4, d3 = new Py(Dn.number(r4.x, i4.x, u), Dn.number(r4.y, i4.y, u), i4.angleTo(r4), n4);
        return d3._round(), !o3 || Fy(e3, d3, s3, o3, t3) ? d3 : void 0;
      }
      c3 += a4;
    }
  }
  function By(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
    let l3 = Ly(r3, a3, o3), u = Ry(r3, i3), d3 = u * o3, f3 = e3[0].x === 0 || e3[0].x === c3 || e3[0].y === 0 || e3[0].y === c3;
    t3 - d3 < t3 / 4 && (t3 = d3 + t3 / 4);
    let p3 = a3 * 2;
    return Vy(e3, f3 ? t3 / 2 * s3 % t3 : (u / 2 + p3) * o3 * s3 % t3, t3, l3, n3, d3, f3, false, c3);
  }
  function Vy(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
    let l3 = a3 / 2, u = Iy(e3), d3 = 0, f3 = t3 - n3, p3 = [];
    for (let t5 = 0; t5 < e3.length - 1; t5++) {
      let o4 = e3[t5], s4 = e3[t5 + 1], m3 = o4.dist(s4), h3 = s4.angleTo(o4);
      for (; f3 + n3 < d3 + m3; ) {
        f3 += n3;
        let g3 = (f3 - d3) / m3, _3 = Dn.number(o4.x, s4.x, g3), v3 = Dn.number(o4.y, s4.y, g3);
        if (_3 >= 0 && _3 < c3 && v3 >= 0 && v3 < c3 && f3 - l3 >= 0 && f3 + l3 <= u) {
          let n4 = new Py(_3, v3, h3, t5);
          n4._round(), (!r3 || Fy(e3, n4, a3, r3, i3)) && p3.push(n4);
        }
      }
      d3 += m3;
    }
    return s3 || p3.length || o3 || (p3 = Vy(e3, d3 / 2, n3, r3, i3, a3, o3, true, c3)), p3;
  }
  function Hy(e3, t3, n3, r3, i3) {
    let a3 = [];
    for (let o3 of e3) {
      let e5;
      for (let s3 = 0; s3 < o3.length - 1; s3++) {
        let c3 = o3[s3], u = o3[s3 + 1];
        c3.x < t3 && u.x < t3 || (c3.x < t3 ? c3 = new l(t3, c3.y + (u.y - c3.y) * ((t3 - c3.x) / (u.x - c3.x)))._round() : u.x < t3 && (u = new l(t3, c3.y + (u.y - c3.y) * ((t3 - c3.x) / (u.x - c3.x)))._round()), c3.y < n3 && u.y < n3 || (c3.y < n3 ? c3 = new l(c3.x + (u.x - c3.x) * ((n3 - c3.y) / (u.y - c3.y)), n3)._round() : u.y < n3 && (u = new l(c3.x + (u.x - c3.x) * ((n3 - c3.y) / (u.y - c3.y)), n3)._round()), c3.x >= r3 && u.x >= r3 || (c3.x >= r3 ? c3 = new l(r3, c3.y + (u.y - c3.y) * ((r3 - c3.x) / (u.x - c3.x)))._round() : u.x >= r3 && (u = new l(r3, c3.y + (u.y - c3.y) * ((r3 - c3.x) / (u.x - c3.x)))._round()), c3.y >= i3 && u.y >= i3 || (c3.y >= i3 ? c3 = new l(c3.x + (u.x - c3.x) * ((i3 - c3.y) / (u.y - c3.y)), i3)._round() : u.y >= i3 && (u = new l(c3.x + (u.x - c3.x) * ((i3 - c3.y) / (u.y - c3.y)), i3)._round()), e5 && c3.equals(e5[e5.length - 1]) || (e5 = [c3], a3.push(e5)), e5.push(u)))));
      }
    }
    return a3;
  }
  function Uy(e3, t3, n3, r3, i3, a3) {
    let o3 = Wy(e3, t3, n3, i3, 0);
    return o3 = Wy(o3, t3, r3, a3, 1);
  }
  function Wy(e3, t3, n3, r3, i3) {
    switch (t3) {
      case 1:
        return Gy(e3, n3, r3, i3);
      case 2:
        return qy(e3, n3, r3, i3, false);
      case 3:
        return qy(e3, n3, r3, i3, true);
    }
    return [];
  }
  function Gy(e3, t3, n3, r3) {
    let i3 = [];
    for (let a3 of e3) for (let e5 of a3) {
      let a4 = r3 === 0 ? e5.x : e5.y;
      a4 >= t3 && a4 <= n3 && i3.push([e5]);
    }
    return i3;
  }
  function Ky(e3, t3, n3, r3, i3) {
    let a3 = r3 === 0 ? Jy : Yy, o3 = [], s3 = [];
    for (let c4 = 0; c4 < e3.length - 1; c4++) {
      let l3 = e3[c4], u3 = e3[c4 + 1], d3 = r3 === 0 ? l3.x : l3.y, f3 = r3 === 0 ? u3.x : u3.y, p3 = false;
      d3 < t3 ? f3 >= t3 && o3.push(a3(l3, u3, t3)) : d3 > n3 ? f3 <= n3 && o3.push(a3(l3, u3, n3)) : o3.push(l3), f3 < t3 && d3 >= t3 && (o3.push(a3(l3, u3, t3)), p3 = true), f3 > n3 && d3 <= n3 && (o3.push(a3(l3, u3, n3)), p3 = true), !i3 && p3 && (s3.push(o3), o3 = []);
    }
    let c3 = e3.length - 1, u = r3 === 0 ? e3[c3].x : e3[c3].y;
    return u >= t3 && u <= n3 && o3.push(e3[c3]), i3 && o3.length > 0 && !o3[0].equals(o3[o3.length - 1]) && o3.push(new l(o3[0].x, o3[0].y)), o3.length > 0 && s3.push(o3), s3;
  }
  function qy(e3, t3, n3, r3, i3) {
    let a3 = [];
    for (let o3 of e3) {
      let e5 = Ky(o3, t3, n3, r3, i3);
      e5.length > 0 && a3.push(...e5);
    }
    return a3;
  }
  function Jy(e3, t3, n3) {
    let r3 = (n3 - e3.x) / (t3.x - e3.x);
    return new l(n3, e3.y + (t3.y - e3.y) * r3);
  }
  function Yy(e3, t3, n3) {
    let r3 = (n3 - e3.y) / (t3.y - e3.y);
    return new l(e3.x + (t3.x - e3.x) * r3, n3);
  }
  function Xy(e3, t3, n3, r3, i3 = 1) {
    let a3 = [], o3 = e3.image, s3 = o3.pixelRatio, c3 = o3.paddedRect.w - 2, u = o3.paddedRect.h - 2, d3 = { x1: e3.left, y1: e3.top, x2: e3.right, y2: e3.bottom }, f3 = o3.stretchX || [[0, c3]], p3 = o3.stretchY || [[0, u]], m3 = (e5, t5) => e5 + t5[1] - t5[0], h3 = f3.reduce(m3, 0), g3 = p3.reduce(m3, 0), _3 = c3 - h3, v3 = u - g3, y3 = 0, b3 = h3, x3 = 0, S3 = g3, C3 = 0, w3 = _3, T3 = 0, E3 = v3;
    if (o3.content && r3) {
      let t5 = o3.content, n4 = t5[2] - t5[0], r4 = t5[3] - t5[1];
      (o3.textFitWidth || o3.textFitHeight) && (d3 = My(e3)), y3 = Zy(f3, 0, t5[0]), x3 = Zy(p3, 0, t5[1]), b3 = Zy(f3, t5[0], t5[2]), S3 = Zy(p3, t5[1], t5[3]), C3 = t5[0] - y3, T3 = t5[1] - x3, w3 = n4 - b3, E3 = r4 - S3;
    }
    let ee = d3.x1, D3 = d3.y1, te2 = d3.x2 - ee, O3 = d3.y2 - D3, ne2 = (e5, r4, a4, c4) => {
      let u3 = $y(e5.stretch - y3, b3, te2, ee), d4 = e2(e5.fixed - C3, w3, e5.stretch, h3), f4 = $y(r4.stretch - x3, S3, O3, D3), p4 = e2(r4.fixed - T3, E3, r4.stretch, g3), m4 = $y(a4.stretch - y3, b3, te2, ee), _4 = e2(a4.fixed - C3, w3, a4.stretch, h3), v4 = $y(c4.stretch - x3, S3, O3, D3), ne3 = e2(c4.fixed - T3, E3, c4.stretch, g3), re2 = new l(u3, f4), ie2 = new l(m4, f4), ae2 = new l(m4, v4), oe2 = new l(u3, v4), k3 = i3 / s3, se2 = new l(d4 * k3, p4 * k3), ce2 = new l(_4 * k3, ne3 * k3), le2 = t3 * Math.PI / 180;
      if (le2) {
        let e6 = Math.sin(le2), t5 = Math.cos(le2), n4 = [t5, -e6, e6, t5];
        re2._matMult(n4), ie2._matMult(n4), oe2._matMult(n4), ae2._matMult(n4);
      }
      let ue2 = e5.stretch + e5.fixed, de2 = a4.stretch + a4.fixed, fe2 = r4.stretch + r4.fixed, pe2 = c4.stretch + c4.fixed;
      return { tl: re2, tr: ie2, bl: oe2, br: ae2, tex: { x: o3.paddedRect.x + 1 + ue2, y: o3.paddedRect.y + 1 + fe2, w: de2 - ue2, h: pe2 - fe2 }, writingMode: void 0, glyphOffset: [0, 0], sectionIndex: 0, pixelOffsetTL: se2, pixelOffsetBR: ce2, minFontScaleX: w3 * k3 / te2, minFontScaleY: E3 * k3 / O3, isSDF: n3 };
    };
    if (!r3 || !o3.stretchX && !o3.stretchY) a3.push(ne2({ fixed: 0, stretch: -1 }, { fixed: 0, stretch: -1 }, { fixed: 0, stretch: c3 + 1 }, { fixed: 0, stretch: u + 1 }));
    else {
      let e5 = Qy(f3, _3, h3), t5 = Qy(p3, v3, g3);
      for (let n4 = 0; n4 < e5.length - 1; n4++) {
        let r4 = e5[n4], i4 = e5[n4 + 1];
        for (let e6 = 0; e6 < t5.length - 1; e6++) {
          let n5 = t5[e6], o4 = t5[e6 + 1];
          a3.push(ne2(r4, n5, i4, o4));
        }
      }
    }
    return a3;
  }
  function Zy(e3, t3, n3) {
    let r3 = 0;
    for (let i3 of e3) r3 += Math.max(t3, Math.min(n3, i3[1])) - Math.max(t3, Math.min(n3, i3[0]));
    return r3;
  }
  function Qy(e3, t3, n3) {
    let r3 = [{ fixed: -1, stretch: 0 }];
    for (let [t5, n4] of e3) {
      let e5 = r3[r3.length - 1];
      r3.push({ fixed: t5 - e5.stretch, stretch: e5.stretch }), r3.push({ fixed: t5 - e5.stretch, stretch: e5.stretch + (n4 - t5) });
    }
    return r3.push({ fixed: t3 + 1, stretch: n3 }), r3;
  }
  function $y(e3, t3, n3, r3) {
    return e3 / t3 * n3 + r3;
  }
  function e2(e3, t3, n3, r3) {
    return e3 - t3 * n3 / r3;
  }
  function t2(e3, t3, n3, r3, i3, a3, o3, s3) {
    let c3 = r3.layout.get(`text-rotate`).evaluate(a3, {}) * Math.PI / 180, u = [];
    for (let e5 of t3.positionedLines) for (let r4 of e5.positionedGlyphs) {
      if (!r4.rect) continue;
      let a4 = r4.rect || {}, d3 = 4, f3 = true, p3 = 1, m3 = 0, h3 = (i3 || s3) && r4.vertical, g3 = r4.metrics.advance * r4.scale / 2;
      if (s3 && t3.verticalizable) {
        let t5 = (r4.scale - 1) * 24, n4 = (24 - r4.metrics.width * r4.scale) / 2;
        m3 = e5.lineOffset / 2 - (r4.imageName ? -n4 : t5);
      }
      if (r4.imageName) {
        let e6 = o3[r4.imageName];
        f3 = e6.sdf, p3 = e6.pixelRatio, d3 = 1 / p3;
      }
      let _3 = i3 ? [r4.x + g3, r4.y] : [0, 0], v3 = i3 ? [0, 0] : [r4.x + g3 + n3[0], r4.y + n3[1] - m3], y3 = [0, 0];
      h3 && (y3 = v3, v3 = [0, 0]);
      let b3 = r4.metrics.isDoubleResolution ? 2 : 1, x3 = (r4.metrics.left - d3) * r4.scale - g3 + v3[0], S3 = (-r4.metrics.top - d3) * r4.scale + v3[1], C3 = x3 + a4.w / b3 * r4.scale / p3, w3 = S3 + a4.h / b3 * r4.scale / p3, T3 = new l(x3, S3), E3 = new l(C3, S3), ee = new l(x3, w3), D3 = new l(C3, w3);
      if (h3) {
        let e6 = new l(-g3, g3 - -17), t5 = -Math.PI / 2, n4 = 12 - g3, i4 = r4.imageName ? n4 : 0, a5 = new l(22 - n4, -i4), o4 = new l(...y3);
        T3._rotateAround(t5, e6)._add(a5)._add(o4), E3._rotateAround(t5, e6)._add(a5)._add(o4), ee._rotateAround(t5, e6)._add(a5)._add(o4), D3._rotateAround(t5, e6)._add(a5)._add(o4);
      }
      if (c3) {
        let e6 = Math.sin(c3), t5 = Math.cos(c3), n4 = [t5, -e6, e6, t5];
        T3._matMult(n4), E3._matMult(n4), ee._matMult(n4), D3._matMult(n4);
      }
      let te2 = new l(0, 0), O3 = new l(0, 0);
      u.push({ tl: T3, tr: E3, bl: ee, br: D3, tex: a4, writingMode: t3.writingMode, glyphOffset: _3, sectionIndex: r4.sectionIndex, isSDF: f3, pixelOffsetTL: te2, pixelOffsetBR: O3, minFontScaleX: 0, minFontScaleY: 0 });
    }
    return u;
  }
  var n2 = class {
    constructor(e3, t3, n3, r3, i3, a3, o3, s3, c3, u) {
      var _a3;
      if (this.boxStartIndex = e3.length, c3) {
        let e5 = a3.top, t5 = a3.bottom, n4 = a3.collisionPadding;
        n4 && (e5 -= n4[1], t5 += n4[3]);
        let r4 = t5 - e5;
        r4 > 0 && (r4 = Math.max(10, r4), this.circleDiameter = r4);
      } else {
        let c4 = ((_a3 = a3.image) == null ? void 0 : _a3.content) && (a3.image.textFitWidth || a3.image.textFitHeight) ? My(a3) : { x1: a3.left, y1: a3.top, x2: a3.right, y2: a3.bottom };
        c4.y1 = c4.y1 * o3 - s3[0], c4.y2 = c4.y2 * o3 + s3[2], c4.x1 = c4.x1 * o3 - s3[3], c4.x2 = c4.x2 * o3 + s3[1];
        let d3 = a3.collisionPadding;
        if (d3 && (c4.x1 -= d3[0] * o3, c4.y1 -= d3[1] * o3, c4.x2 += d3[2] * o3, c4.y2 += d3[3] * o3), u) {
          let e5 = new l(c4.x1, c4.y1), t5 = new l(c4.x2, c4.y1), n4 = new l(c4.x1, c4.y2), r4 = new l(c4.x2, c4.y2), i4 = u * Math.PI / 180;
          e5._rotate(i4), t5._rotate(i4), n4._rotate(i4), r4._rotate(i4), c4.x1 = Math.min(e5.x, t5.x, n4.x, r4.x), c4.x2 = Math.max(e5.x, t5.x, n4.x, r4.x), c4.y1 = Math.min(e5.y, t5.y, n4.y, r4.y), c4.y2 = Math.max(e5.y, t5.y, n4.y, r4.y);
        }
        e3.emplaceBack(t3.x, t3.y, c4.x1, c4.y1, c4.x2, c4.y2, n3, r3, i3);
      }
      this.boxEndIndex = e3.length;
    }
  }, r2 = class {
    constructor(e3 = [], t3 = (e5, t5) => e5 < t5 ? -1 : +(e5 > t5)) {
      if (this.data = e3, this.length = this.data.length, this.compare = t3, this.length > 0) for (let e5 = (this.length >> 1) - 1; e5 >= 0; e5--) this._down(e5);
    }
    push(e3) {
      this.data.push(e3), this._up(this.length++);
    }
    pop() {
      if (this.length === 0) return;
      let e3 = this.data[0], t3 = this.data.pop();
      return --this.length > 0 && (this.data[0] = t3, this._down(0)), e3;
    }
    peek() {
      return this.data[0];
    }
    _up(e3) {
      let { data: t3, compare: n3 } = this, r3 = t3[e3];
      for (; e3 > 0; ) {
        let i3 = e3 - 1 >> 1, a3 = t3[i3];
        if (n3(r3, a3) >= 0) break;
        t3[e3] = a3, e3 = i3;
      }
      t3[e3] = r3;
    }
    _down(e3) {
      let { data: t3, compare: n3 } = this, r3 = this.length >> 1, i3 = t3[e3];
      for (; e3 < r3; ) {
        let r4 = (e3 << 1) + 1, a3 = r4 + 1;
        if (a3 < this.length && n3(t3[a3], t3[r4]) < 0 && (r4 = a3), n3(t3[r4], i3) >= 0) break;
        t3[e3] = t3[r4], e3 = r4;
      }
      t3[e3] = i3;
    }
  };
  function i2(e3, t3 = 1) {
    let n3 = No.fromPoints(e3[0]), r3 = Math.min(n3.width(), n3.height()), i3 = r3 / 2, a3 = new r2([], a2), { minX: o3, minY: s3, maxX: c3, maxY: u } = n3;
    if (r3 === 0) return new l(o3, s3);
    for (let t5 = o3; t5 < c3; t5 += r3) for (let n4 = s3; n4 < u; n4 += r3) a3.push(new o2(t5 + i3, n4 + i3, i3, e3));
    let d3 = c2(e3), f3 = d3;
    for (; a3.length; ) {
      let n4 = a3.pop();
      (n4.d > f3.d || !f3.d) && (f3 = n4), n4.max - f3.d <= t3 || (i3 = n4.h / 2, a3.push(new o2(n4.p.x - i3, n4.p.y - i3, i3, e3)), a3.push(new o2(n4.p.x + i3, n4.p.y - i3, i3, e3)), a3.push(new o2(n4.p.x - i3, n4.p.y + i3, i3, e3)), a3.push(new o2(n4.p.x + i3, n4.p.y + i3, i3, e3)));
    }
    return d3.d > 0 && f3.d - d3.d <= t3 ? d3.p : f3.p;
  }
  function a2(e3, t3) {
    return t3.max - e3.max;
  }
  var o2 = class {
    constructor(e3, t3, n3, r3) {
      this.p = new l(e3, t3), this.h = n3, this.d = s2(this.p, r3), this.max = this.d + this.h * Math.SQRT2;
    }
  };
  function s2(e3, t3) {
    let n3 = false, r3 = 1 / 0;
    for (let i3 of t3) for (let t5 = 0, a3 = i3.length, o3 = a3 - 1; t5 < a3; o3 = t5++) {
      let a4 = i3[t5], s3 = i3[o3];
      a4.y > e3.y != s3.y > e3.y && e3.x < (s3.x - a4.x) * (e3.y - a4.y) / (s3.y - a4.y) + a4.x && (n3 = !n3), r3 = Math.min(r3, Oo(e3, a4, s3));
    }
    return (n3 ? 1 : -1) * Math.sqrt(r3);
  }
  function c2(e3) {
    let t3 = 0, n3 = 0, r3 = 0, i3 = e3[0];
    for (let e5 = 0, a3 = i3.length, o3 = a3 - 1; e5 < a3; o3 = e5++) {
      let a4 = i3[e5], s3 = i3[o3], c3 = a4.x * s3.y - s3.x * a4.y;
      n3 += (a4.x + s3.x) * c3, r3 += (a4.y + s3.y) * c3, t3 += c3 * 3;
    }
    return new o2(n3 / t3, r3 / t3, 0, e3);
  }
  let l2 = /* @__PURE__ */ (function(e3) {
    return e3[e3.center = 1] = `center`, e3[e3.left = 2] = `left`, e3[e3.right = 3] = `right`, e3[e3.top = 4] = `top`, e3[e3.bottom = 5] = `bottom`, e3[e3[`top-left`] = 6] = `top-left`, e3[e3[`top-right`] = 7] = `top-right`, e3[e3[`bottom-left`] = 8] = `bottom-left`, e3[e3[`bottom-right`] = 9] = `bottom-right`, e3;
  })({});
  const u2 = 1 / 0;
  function d2(e3, t3) {
    function n3(e5, t5) {
      let n4 = 0, r4 = 0;
      t5 < 0 && (t5 = 0);
      let i3 = t5 / Math.SQRT2;
      switch (e5) {
        case `top-right`:
        case `top-left`:
          r4 = i3 - 7;
          break;
        case `bottom-right`:
        case `bottom-left`:
          r4 = -i3 + 7;
          break;
        case `bottom`:
          r4 = -t5 + 7;
          break;
        case `top`:
          r4 = t5 - 7;
      }
      switch (e5) {
        case `top-right`:
        case `bottom-right`:
          n4 = -i3;
          break;
        case `top-left`:
        case `bottom-left`:
          n4 = i3;
          break;
        case `left`:
          n4 = t5;
          break;
        case `right`:
          n4 = -t5;
      }
      return [n4, r4];
    }
    function r3(e5, t5, n4) {
      let r4 = 0, i3 = 0;
      switch (t5 = Math.abs(t5), n4 = Math.abs(n4), e5) {
        case `top-right`:
        case `top-left`:
        case `top`:
          i3 = n4 - 7;
          break;
        case `bottom-right`:
        case `bottom-left`:
        case `bottom`:
          i3 = -n4 + 7;
      }
      switch (e5) {
        case `top-right`:
        case `bottom-right`:
        case `right`:
          r4 = -t5;
          break;
        case `top-left`:
        case `bottom-left`:
        case `left`:
          r4 = t5;
      }
      return [r4, i3];
    }
    return t3[1] === u2 ? n3(e3, t3[0]) : r3(e3, t3[0], t3[1]);
  }
  function f2(e3, t3, n3) {
    var _a3;
    let r3 = e3.layout, i3 = (_a3 = r3.get(`text-variable-anchor-offset`)) == null ? void 0 : _a3.evaluate(t3, {}, n3);
    if (i3) {
      let e5 = i3.values, t5 = [];
      for (let n4 = 0; n4 < e5.length; n4 += 2) {
        let r4 = t5[n4] = e5[n4], i4 = e5[n4 + 1].map((e6) => e6 * 24);
        r4.startsWith(`top`) ? i4[1] -= 7 : r4.startsWith(`bottom`) && (i4[1] += 7), t5[n4 + 1] = i4;
      }
      return new Xt(t5);
    }
    let a3 = r3.get(`text-variable-anchor`);
    if (a3) {
      let i4;
      i4 = e3._unevaluatedLayout.getValue(`text-radial-offset`) === void 0 ? r3.get(`text-offset`).evaluate(t3, {}, n3).map((e5) => e5 * 24) : [r3.get(`text-radial-offset`).evaluate(t3, {}, n3) * 24, u2];
      let o3 = [];
      for (let e5 of a3) o3.push(e5, d2(e5, i4));
      return new Xt(o3);
    }
    return null;
  }
  function p2(e3) {
    var _a3, _b2;
    e3.bucket.createArrays();
    let t3 = 512 * e3.bucket.overscaling;
    e3.bucket.tilePixelRatio = S / t3, e3.bucket.compareText = {}, e3.bucket.iconsNeedLinear = false;
    let n3 = e3.bucket.layers[0], r3 = n3.layout, i3 = n3._unevaluatedLayout._values, a3 = { layoutIconSize: i3[`icon-size`].possiblyEvaluate(new G(e3.bucket.zoom + 1), e3.canonical), layoutTextSize: i3[`text-size`].possiblyEvaluate(new G(e3.bucket.zoom + 1), e3.canonical), textMaxSize: i3[`text-size`].possiblyEvaluate(new G(18)) };
    if (e3.bucket.textSizeData.kind === `composite`) {
      let { minZoom: t5, maxZoom: n4 } = e3.bucket.textSizeData;
      a3.compositeTextSizes = [i3[`text-size`].possiblyEvaluate(new G(t5), e3.canonical), i3[`text-size`].possiblyEvaluate(new G(n4), e3.canonical)];
    }
    if (e3.bucket.iconSizeData.kind === `composite`) {
      let { minZoom: t5, maxZoom: n4 } = e3.bucket.iconSizeData;
      a3.compositeIconSizes = [i3[`icon-size`].possiblyEvaluate(new G(t5), e3.canonical), i3[`icon-size`].possiblyEvaluate(new G(n4), e3.canonical)];
    }
    let o3 = r3.get(`text-line-height`) * 24, s3 = r3.get(`text-rotation-alignment`) !== `viewport` && r3.get(`symbol-placement`) !== `point`, c3 = r3.get(`text-keep-upright`), l3 = r3.get(`text-size`);
    for (let t5 of e3.bucket.features) {
      let i4 = r3.get(`text-font`).evaluate(t5, {}, e3.canonical).join(`,`), u = l3.evaluate(t5, {}, e3.canonical), d3 = a3.layoutTextSize.evaluate(t5, {}, e3.canonical), f3 = a3.layoutIconSize.evaluate(t5, {}, e3.canonical), p3 = { horizontal: {}, vertical: void 0 }, m3 = t5.text, h3 = [0, 0];
      if (m3) {
        let a4 = m3.toString(), l4 = r3.get(`text-letter-spacing`).evaluate(t5, {}, e3.canonical) * 24, f4 = wv(a4) ? l4 : 0, g4 = r3.get(`text-anchor`).evaluate(t5, {}, e3.canonical), _4 = f2(n3, t5, e3.canonical);
        if (!_4) {
          let n4 = r3.get(`text-radial-offset`).evaluate(t5, {}, e3.canonical);
          h3 = n4 ? d2(g4, [n4 * 24, u2]) : r3.get(`text-offset`).evaluate(t5, {}, e3.canonical).map((e5) => e5 * 24);
        }
        let v4 = s3 ? `center` : r3.get(`text-justify`).evaluate(t5, {}, e3.canonical), y3 = r3.get(`symbol-placement`) === `point` ? r3.get(`text-max-width`).evaluate(t5, {}, e3.canonical) * 24 : 1 / 0, b3 = () => {
          e3.bucket.allowVerticalPlacement && Cv(a4) && (p3.vertical = py(m3, e3.glyphMap, e3.glyphPositions, e3.imagePositions, i4, y3, o3, g4, `left`, f4, h3, 2, true, d3, u));
        };
        if (!s3 && _4) {
          let t6 = /* @__PURE__ */ new Set();
          if (v4 === `auto`) for (let e5 = 0; e5 < _4.values.length; e5 += 2) t6.add(ry(_4.values[e5]));
          else t6.add(v4);
          let n4 = false;
          for (let r4 of t6) if (!p3.horizontal[r4]) {
            if (n4) p3.horizontal[r4] = p3.horizontal[0];
            else {
              let t7 = py(m3, e3.glyphMap, e3.glyphPositions, e3.imagePositions, i4, y3, o3, `center`, r4, f4, h3, 1, false, d3, u);
              t7 && (p3.horizontal[r4] = t7, n4 = t7.positionedLines.length === 1);
            }
          }
          b3();
        } else {
          v4 === `auto` && (v4 = ry(g4));
          let t6 = py(m3, e3.glyphMap, e3.glyphPositions, e3.imagePositions, i4, y3, o3, g4, v4, f4, h3, 1, false, d3, u);
          t6 && (p3.horizontal[v4] = t6), b3(), Cv(a4) && s3 && c3 && (p3.vertical = py(m3, e3.glyphMap, e3.glyphPositions, e3.imagePositions, i4, y3, o3, g4, v4, f4, h3, 2, false, d3, u));
        }
      }
      let g3, _3 = false;
      if ((_a3 = t5.icon) == null ? void 0 : _a3.name) {
        let n4 = e3.imageMap[t5.icon.name];
        n4 && (g3 = jy(e3.imagePositions[t5.icon.name], r3.get(`icon-offset`).evaluate(t5, {}, e3.canonical), r3.get(`icon-anchor`).evaluate(t5, {}, e3.canonical)), _3 = !!n4.sdf, e3.bucket.sdfIcons === void 0 ? e3.bucket.sdfIcons = _3 : e3.bucket.sdfIcons !== _3 && k(`Style sheet warning: Cannot mix SDF and non-SDF icons in one buffer`), n4.pixelRatio === e3.bucket.pixelRatio ? r3.get(`icon-rotate`).constantOr(1) !== 0 && (e3.bucket.iconsNeedLinear = true) : e3.bucket.iconsNeedLinear = true);
      }
      let v3 = _2(p3.horizontal) || p3.vertical;
      (_b2 = e3.bucket).iconsInText || (_b2.iconsInText = v3 ? v3.iconsInText : false), (v3 || g3) && m2(e3.bucket, t5, p3, g3, e3.imageMap, a3, d3, f3, h3, _3, e3.canonical, e3.subdivisionGranularity, e3.hasPromoteId);
    }
    e3.showCollisionBoxes && e3.bucket.generateCollisionDebugBuffers();
  }
  function m2(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3) {
    let p3 = a3.textMaxSize.evaluate(t3, {});
    p3 === void 0 && (p3 = o3);
    let m3 = e3.layers[0].layout, h3 = m3.get(`icon-offset`).evaluate(t3, {}, u), g3 = _2(n3.horizontal), _3 = o3 / 24, v3 = e3.tilePixelRatio * _3, y3 = e3.tilePixelRatio * p3 / 24, b3 = e3.tilePixelRatio * s3, x3 = e3.tilePixelRatio * m3.get(`symbol-spacing`), C3 = m3.get(`text-padding`) * e3.tilePixelRatio, w3 = fu(m3, t3, u, e3.tilePixelRatio), T3 = m3.get(`text-max-angle`) / 180 * Math.PI, E3 = m3.get(`text-rotation-alignment`) !== `viewport` && m3.get(`symbol-placement`) !== `point`, ee = m3.get(`icon-rotation-alignment`).constantOr(`viewport`) === `map` && m3.get(`symbol-placement`) !== `point`, D3 = m3.get(`symbol-placement`), te2 = x3 / 2, O3 = m3.get(`icon-text-fit`), ne2;
    r3 && O3 !== `none` && (e3.allowVerticalPlacement && n3.vertical && (ne2 = Ny(r3, n3.vertical, O3, m3.get(`icon-text-fit-padding`), h3, _3, s3)), g3 && (r3 = Ny(r3, g3, O3, m3.get(`icon-text-fit-padding`), h3, _3, s3)));
    let re2 = u ? d3.line.getGranularityForZoomLevel(u.z) : 1, ie2 = (d4, p4) => {
      yg(p4) || v2(e3, p4, d4, n3, r3, i3, ne2, e3.layers[0], e3.collisionBoxArray, t3.index, t3.sourceLayerIndex, e3.index, v3, [C3, C3, C3, C3], E3, c3, b3, w3, ee, h3, t3, a3, l3, u, o3, s3, f3);
    };
    if (D3 === `line`) for (let i4 of Hy(t3.geometry, 0, 0, S, S)) {
      let t5 = k_(i4, re2), a4 = By(t5, x3, T3, n3.vertical || g3, r3, 24, y3, e3.overscaling, S);
      for (let n4 of a4) {
        let r4 = g3;
        r4 && y2(e3, r4.text, te2, n4) || ie2(t5, n4);
      }
    }
    else if (D3 === `line-center`) {
      for (let e5 of t3.geometry) if (e5.length > 1) {
        let t5 = k_(e5, re2), i4 = zy(t5, T3, n3.vertical || g3, r3, 24, y3);
        i4 && ie2(t5, i4);
      }
    } else if (t3.type === `Polygon`) for (let e5 of Ir(t3.geometry, 0)) {
      let t5 = i2(e5, 16);
      ie2(k_(e5[0], re2, true), new Py(t5.x, t5.y, 0));
    }
    else if (t3.type === `LineString`) for (let e5 of t3.geometry) {
      let t5 = k_(e5, re2);
      ie2(t5, new Py(t5[0].x, t5[0].y, 0));
    }
    else if (t3.type === `Point`) for (let e5 of t3.geometry) for (let t5 of e5) ie2([t5], new Py(t5.x, t5.y, 0));
  }
  function h2(e3, t3) {
    let n3 = e3.length, r3 = t3 == null ? void 0 : t3.values;
    if ((r3 == null ? void 0 : r3.length) > 0) for (let t5 = 0; t5 < r3.length; t5 += 2) {
      let n4 = l2[r3[t5]], i3 = r3[t5 + 1];
      e3.emplaceBack(n4, i3[0], i3[1]);
    }
    return [n3, e3.length];
  }
  function g2(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3, m3, h3) {
    let g3 = t2(t3, n3, s3, i3, a3, o3, r3, e3.allowVerticalPlacement), _3 = e3.textSizeData, v3 = null;
    _3.kind === `source` ? (v3 = [128 * i3.layout.get(`text-size`).evaluate(o3, {})], v3[0] > 32640 && k(`${e3.layerIds[0]}: Value for "text-size" is >= 255. Reduce your "text-size".`)) : _3.kind === `composite` && (v3 = [128 * m3.compositeTextSizes[0].evaluate(o3, {}, h3), 128 * m3.compositeTextSizes[1].evaluate(o3, {}, h3)], (v3[0] > 32640 || v3[1] > 32640) && k(`${e3.layerIds[0]}: Value for "text-size" is >= 255. Reduce your "text-size".`)), e3.addSymbols(e3.text, g3, v3, s3, a3, o3, u, t3, l3.lineStartIndex, l3.lineLength, p3, h3, c3);
    for (let t5 of d3) f3[t5] = e3.text.placedSymbolArray.length - 1;
    return g3.length * 4;
  }
  function _2(e3) {
    for (let t3 in e3) return e3[t3];
    return null;
  }
  function v2(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u, d3, f3, p3, m3, h3, g3, _3, v3, y3, b3, x3, S3, C3, w3, T3, E3) {
    let ee = e3.addToLineVertexArray(t3, n3), D3 = s3.layout.get(`symbol-height-offset`).evaluate(b3, {}, C3);
    D3 > e3.maxHeightOffset && (e3.maxHeightOffset = D3);
    let te2, O3, ne2, re2, ie2 = 0, ae2 = 0, oe2 = 0, se2 = 0, ce2 = -1, le2 = -1, ue2 = {}, de2 = (0, el.default)(``);
    if (e3.allowVerticalPlacement && r3.vertical) {
      let e5 = s3.layout.get(`text-rotate`).evaluate(b3, {}, C3) + 90;
      ne2 = new n2(c3, t3, l3, u, d3, r3.vertical, f3, p3, m3, e5), o3 && (re2 = new n2(c3, t3, l3, u, d3, o3, g3, _3, m3, e5));
    }
    if (i3) {
      let n4 = s3.layout.get(`icon-rotate`).evaluate(b3, {}), r4 = s3.layout.get(`icon-text-fit`) !== `none`, a4 = Xy(i3, n4, S3, r4, T3), f4 = o3 ? Xy(o3, n4, S3, r4, T3) : void 0;
      O3 = new n2(c3, t3, l3, u, d3, i3, g3, _3, false, n4), ie2 = a4.length * 4;
      let p4 = e3.iconSizeData, m4 = null;
      p4.kind === `source` ? (m4 = [128 * s3.layout.get(`icon-size`).evaluate(b3, {})], m4[0] > 32640 && k(`${e3.layerIds[0]}: Value for "icon-size" is >= 255. Reduce your "icon-size".`)) : p4.kind === `composite` && (m4 = [128 * x3.compositeIconSizes[0].evaluate(b3, {}, C3), 128 * x3.compositeIconSizes[1].evaluate(b3, {}, C3)], (m4[0] > 32640 || m4[1] > 32640) && k(`${e3.layerIds[0]}: Value for "icon-size" is >= 255. Reduce your "icon-size".`)), e3.addSymbols(e3.icon, a4, m4, y3, v3, b3, 0, t3, ee.lineStartIndex, ee.lineLength, -1, C3, D3), ce2 = e3.icon.placedSymbolArray.length - 1, f4 && (ae2 = f4.length * 4, e3.addSymbols(e3.icon, f4, m4, y3, v3, b3, 2, t3, ee.lineStartIndex, ee.lineLength, -1, C3, D3), le2 = e3.icon.placedSymbolArray.length - 1);
    }
    let fe2 = Object.keys(r3.horizontal);
    for (let n4 of fe2) {
      let i4 = r3.horizontal[n4];
      te2 || (te2 = (de2 = (0, el.default)(i4.text), new n2(c3, t3, l3, u, d3, i4, f3, p3, m3, s3.layout.get(`text-rotate`).evaluate(b3, {}, C3))));
      let o4 = i4.positionedLines.length === 1;
      if (oe2 += g2(e3, t3, i4, a3, s3, m3, b3, h3, D3, ee, r3.vertical ? 1 : 3, o4 ? fe2 : [n4], ue2, ce2, x3, C3), o4) break;
    }
    r3.vertical && (se2 += g2(e3, t3, r3.vertical, a3, s3, m3, b3, h3, D3, ee, 2, [`vertical`], ue2, le2, x3, C3));
    let pe2 = te2 ? te2.boxStartIndex : e3.collisionBoxArray.length, me2 = te2 ? te2.boxEndIndex : e3.collisionBoxArray.length, he2 = ne2 ? ne2.boxStartIndex : e3.collisionBoxArray.length, ge2 = ne2 ? ne2.boxEndIndex : e3.collisionBoxArray.length, A3 = O3 ? O3.boxStartIndex : e3.collisionBoxArray.length, j3 = O3 ? O3.boxEndIndex : e3.collisionBoxArray.length, _e2 = re2 ? re2.boxStartIndex : e3.collisionBoxArray.length, ve2 = re2 ? re2.boxEndIndex : e3.collisionBoxArray.length, ye2 = -1, M3 = (e5, t5) => (e5 == null ? void 0 : e5.circleDiameter) ? Math.max(e5.circleDiameter, t5) : t5;
    ye2 = M3(te2, ye2), ye2 = M3(ne2, ye2), ye2 = M3(O3, ye2), ye2 = M3(re2, ye2);
    let be2 = +(ye2 > -1);
    be2 && (ye2 *= w3 / 24), e3.glyphOffsetArray.length >= e3.maxGlyphs && k(`Too many glyphs being rendered in a tile. See https://github.com/mapbox/mapbox-gl-js/issues/2907`), b3.sortKey !== void 0 && e3.addToSortKeyRanges(e3.symbolInstances.length, b3.sortKey);
    let xe2 = f2(s3, b3, C3), [Se2, Ce2] = h2(e3.textAnchorOffsets, xe2);
    E3 && (de2 = b2(de2, b3)), e3.symbolInstances.emplaceBack(t3.x, t3.y, ue2.right >= 0 ? ue2.right : -1, ue2.center >= 0 ? ue2.center : -1, ue2.left >= 0 ? ue2.left : -1, ue2.vertical || -1, ce2, le2, de2, pe2, me2, he2, ge2, A3, j3, _e2, ve2, l3, oe2, se2, ie2, ae2, be2, 0, f3, ye2, Se2, Ce2, D3);
  }
  function y2(e3, t3, n3, r3) {
    let i3 = e3.compareText;
    if (!(t3 in i3)) i3[t3] = [];
    else {
      let e5 = i3[t3];
      for (let t5 = e5.length - 1; t5 >= 0; t5--) if (r3.dist(e5[t5]) < n3) return true;
    }
    return i3[t3].push(r3), false;
  }
  function b2(e3, t3) {
    var _a3;
    return t3.id == null || ((_a3 = t3.properties) == null ? void 0 : _a3.cluster) ? e3 : (0, el.default)(String(t3.id), e3);
  }
  function x2(e3) {
    for (let t3 of e3.sections) if (kv(t3.text)) return true;
    return false;
  }
  function S2(e3) {
    return e3.sections.some((e5) => !wv(e5.text));
  }
  var C2 = class {
    constructor(e3) {
      this.hasDependencies = true, this.bucket = e3;
    }
    calculateGlyphDependencies(e3, t3, n3, r3) {
      var _a3;
      let i3 = Bv.fromFeature(e3, n3, false), a3 = i3.graphemes();
      for (let e5 = 0; e5 < a3.length; e5++) {
        let n4 = i3.getSection(e5);
        if (`imageName` in n4) continue;
        t3[_a3 = n4.fontStack] || (t3[_a3] = { default: {}, vertical: {} });
        let o3 = t3[n4.fontStack], s3 = a3[e5], c3 = r3 && Sy(s3.codePointAt(0), this.bucket.allowVerticalPlacement);
        bv(s3) && (o3.default[s3] = true), c3 && (o3.vertical[s3] = true);
        for (let e6 of s3) {
          if (o3.default[e6] = true, !r3) continue;
          c3 && bv(s3) && (o3.vertical[e6] = true);
          let t5 = Av[e6];
          t5 && (o3.default[t5] = true);
        }
      }
    }
    populate(e3, t3, n3) {
      var _a3, _b2, _c3;
      let r3 = this.bucket.layers[0], i3 = r3.layout, a3 = i3.get(`text-font`), o3 = i3.get(`text-field`), s3 = i3.get(`icon-image`), c3 = (o3.value.kind !== `constant` || o3.value.value instanceof Gt && !o3.value.value.isEmpty() || o3.value.value.toString().length > 0) && (a3.value.kind !== `constant` || a3.value.value.length > 0), l3 = s3.value.kind !== `constant` || !!s3.value.value || Object.keys(s3.parameters).length > 0, u = i3.get(`symbol-sort-key`), d3 = i3.get(`symbol-placement`) === `point`;
      if (this.bucket.features = [], !c3 && !l3) return;
      let f3 = t3.iconDependencies, p3 = t3.glyphDependencies, m3 = t3.availableImages, h3 = new G(this.bucket.zoom), g3 = i3.get(`text-keep-upright`), _3 = r3.getTileFilter(), { needGeometry: v3 } = _3;
      for (let { feature: t5, id: o4, index: s4, sourceLayerIndex: y3 } of e3) {
        let e5 = Qu(t5, v3);
        if (!_3.filter(h3, e5, n3) || (v3 || (e5.geometry = Zu(t5)), d3 && t5.type === 1 && w2(e5.geometry))) continue;
        let b3;
        if (c3) {
          let t6 = r3.getValueAndResolveTokens(`text-field`, e5, n3, m3), i4 = Gt.factory(t6);
          (_a3 = this.bucket).hasRTLText || (_a3.hasRTLText = x2(i4)), (_b2 = this.bucket).hasCursiveText || (_b2.hasCursiveText = S2(i4)), b3 = cv(i4, r3, e5);
        }
        let x3;
        if (l3) {
          let t6 = r3.getValueAndResolveTokens(`icon-image`, e5, n3, m3);
          x3 = t6 instanceof Zt ? t6 : Zt.fromString(t6);
        }
        if (!b3 && !x3) continue;
        let S3 = this.bucket.sortFeaturesByKey ? u.evaluate(e5, {}, n3) : void 0, C3 = { id: o4, text: b3, icon: x3, index: s4, sourceLayerIndex: y3, geometry: e5.geometry, properties: t5.properties, type: ed.types[t5.type], sortKey: S3 };
        if (this.bucket.features.push(C3), x3 && (f3[x3.name] = true), b3) {
          let t6 = a3.evaluate(e5, {}, n3).join(`,`), r4 = i3.get(`text-rotation-alignment`) !== `viewport` && i3.get(`symbol-placement`) !== `point`;
          this.bucket.allowVerticalPlacement = (_c3 = this.bucket.writingModes) == null ? void 0 : _c3.includes(2);
          let o5 = (r4 && g3 || this.bucket.allowVerticalPlacement) && Cv(b3.toString());
          this.calculateGlyphDependencies(b3, p3, t6, o5);
          for (let e6 of b3.sections) e6.image && (f3[e6.image.name] = true);
        }
      }
      i3.get(`symbol-placement`) === `line` && (this.bucket.features = mv(this.bucket.features)), this.bucket.sortFeaturesByKey && this.bucket.features.sort((e5, t5) => e5.sortKey - t5.sortKey);
    }
    build({ options: e3, canonical: t3, glyphMap: n3, glyphPositions: r3, iconMap: i3, iconPositions: a3, showCollisionBoxes: o3 }) {
      return p2({ bucket: this.bucket, glyphMap: n3, glyphPositions: r3, imageMap: i3, imagePositions: a3, showCollisionBoxes: o3, canonical: t3, subdivisionGranularity: e3.subdivisionGranularity, hasPromoteId: e3.featureIndex.promoteId != null }), this.bucket;
    }
  };
  function w2(e3) {
    return e3.every((e5) => e5.every(yg));
  }
  function T2(e3, t3) {
    return e3.layers[0].type === t3;
  }
  function E2(e3) {
    if (T2(e3, `circle`)) return new Cg(new Hh(e3));
    if (T2(e3, `fill`)) return new q_(new Gh(e3));
    if (T2(e3, `fill-extrusion`)) return new X_(new Sl(e3));
    if (T2(e3, `heatmap`)) return new Cg(new Kh(e3));
    if (T2(e3, `line`)) return new P0(new eg(e3));
    if (T2(e3, `symbol`)) return new C2(new gg(e3));
    throw Error(`No bucket builder for layer type "${e3.layers[0].type}"`);
  }
  var D2 = class {
    constructor(e3) {
      this.tileID = new $o(e3.tileID.overscaledZ, e3.tileID.wrap, e3.tileID.canonical.z, e3.tileID.canonical.x, e3.tileID.canonical.y), this.uid = e3.uid, this.zoom = e3.zoom, this.pixelRatio = e3.pixelRatio, this.tileSize = e3.tileSize, this.source = e3.source, this.overscaling = this.tileID.overscaleFactor(), this.showCollisionBoxes = e3.showCollisionBoxes, this.collectResourceTiming = !!e3.collectResourceTiming, this.returnDependencies = !!e3.returnDependencies, this.promoteId = e3.promoteId, this.inFlightDependencies = [];
    }
    async parse(e3, t3, n3, r3, i3) {
      this.data = e3, this.collisionBoxArray = new vc();
      let a3 = new $u(Object.keys(e3.layers).sort()), o3 = new kh(this.tileID, this.promoteId), s3 = [], c3 = [], l3 = 0, u = { featureIndex: o3, iconDependencies: {}, patternDependencies: {}, glyphDependencies: {}, dashDependencies: {}, availableImages: n3, subdivisionGranularity: i3 }, d3 = t3.familiesBySource[this.source];
      for (let t5 in d3) {
        let r4 = e3.layers[t5];
        if (!r4) continue;
        r4.version === 1 && k(`Vector tile source "${this.source}" layer "${t5}" does not use vector tile spec v2 and therefore may have some rendering errors.`);
        let i4 = a3.encode(t5), f4 = [];
        for (let e5 = 0; e5 < r4.length; e5++) {
          let n4 = r4.feature(e5), a4 = o3.getId(n4, t5);
          o3.setPromotedId(n4, t5, a4), f4.push({ feature: n4, id: a4, index: e5, sourceLayerIndex: i4 });
        }
        for (let e5 of d3[t5]) {
          let t6 = e5[0];
          if (t6.source !== this.source && k(`layer.source = ${t6.source} does not equal this.source = ${this.source}`), t6.isHidden(this.zoom, true)) continue;
          O2(e5, this.zoom, n3);
          let r5 = l3++, a4 = E2({ index: r5, layers: e5, zoom: this.zoom, pixelRatio: this.pixelRatio, overscaling: this.overscaling, collisionBoxArray: this.collisionBoxArray, sourceLayerIndex: i4, sourceID: this.source });
          a4.populate(f4, u, this.tileID.canonical), a4.hasDependencies ? c3.push({ builder: a4, family: e5, index: r5 }) : s3[r5] = a4.build();
        }
      }
      let f3 = Object.fromEntries(Object.entries(u.glyphDependencies).map(([e5, t5]) => [e5, Object.fromEntries(Object.entries(t5).map(([e6, t6]) => [e6, Object.keys(t6)]))]));
      for (let e5 of this.inFlightDependencies) e5 == null ? void 0 : e5.abort();
      this.inFlightDependencies = [];
      let p3 = Promise.resolve({});
      if (Object.keys(f3).length) {
        let e5 = new AbortController();
        this.inFlightDependencies.push(e5), p3 = r3.sendAsync({ type: `GG`, data: { stacks: f3, source: this.source, tileID: this.tileID, type: `glyphs` } }, e5);
      }
      let m3 = Object.keys(u.iconDependencies), h3 = Promise.resolve({});
      if (m3.length) {
        let e5 = new AbortController();
        this.inFlightDependencies.push(e5), h3 = r3.sendAsync({ type: `GI`, data: { icons: m3, source: this.source, tileID: this.tileID, type: `icons` } }, e5);
      }
      let g3 = Object.keys(u.patternDependencies), _3 = Promise.resolve({});
      if (g3.length) {
        let e5 = new AbortController();
        this.inFlightDependencies.push(e5), _3 = r3.sendAsync({ type: `GI`, data: { icons: g3, source: this.source, tileID: this.tileID, type: `patterns` } }, e5);
      }
      let v3 = u.dashDependencies, y3 = Promise.resolve({});
      if (Object.keys(v3).length) {
        let e5 = new AbortController();
        this.inFlightDependencies.push(e5), y3 = r3.sendAsync({ type: `GDA`, data: { dashes: v3 } }, e5);
      }
      let [b3, x3, S3, C3] = await Promise.all([p3, h3, _3, y3]), w3 = new zh(b3), T3 = new Rh(x3, S3), E3 = { options: u, canonical: this.tileID.canonical, glyphMap: b3, glyphPositions: w3.positions, iconMap: x3, iconPositions: T3.iconPositions, patternMap: S3, patternPositions: T3.patternPositions, dashPositions: C3, showCollisionBoxes: this.showCollisionBoxes };
      for (let { builder: e5, family: t5, index: r4 } of c3) O2(t5, this.zoom, n3), s3[r4] = e5.build(E3);
      return o3.bucketLayerIDs = s3.map((e5) => e5.layerIds), { buckets: s3.filter((e5) => !e5.isEmpty()), featureIndex: o3, collisionBoxArray: this.collisionBoxArray, glyphAtlasImage: w3.image, imageAtlas: T3, dashPositions: C3, glyphMap: this.returnDependencies ? b3 : null, iconMap: this.returnDependencies ? x3 : null, glyphPositions: this.returnDependencies ? w3.positions : null };
    }
  };
  function O2(e3, t3, n3) {
    let r3 = new G(t3);
    for (let t5 of e3) t5.recalculate(r3, n3);
  }
  var k2 = class {
    constructor() {
      this.loading = {}, this.loaded = {}, this.parsing = {};
    }
    startLoading(e3, t3) {
      this.loading[e3] = t3;
    }
    finishLoading(e3) {
      delete this.loading[e3];
    }
    abort(e3) {
      let t3 = this.loading[e3];
      (t3 == null ? void 0 : t3.abort) && (t3.abort.abort(), delete this.loading[e3]);
    }
    getParsing(e3) {
      return this.parsing[e3];
    }
    setParsing(e3, t3) {
      this.parsing[e3] = t3;
    }
    removeParsing(e3) {
      delete this.parsing[e3];
    }
    markLoaded(e3, t3) {
      this.loaded[e3] = t3;
    }
    getLoaded(e3) {
      let t3 = this.loaded[e3];
      if (t3) return t3;
    }
    removeLoaded(e3) {
      delete this.loaded[e3];
    }
    clearLoaded() {
      this.loaded = {};
    }
  }, A2 = class {
    constructor(e3) {
      this.maxEntries = e3, this.map = /* @__PURE__ */ new Map();
    }
    get(e3) {
      let t3 = this.map.get(e3);
      return t3 !== void 0 && (this.map.delete(e3), this.map.set(e3, t3)), t3;
    }
    set(e3, t3) {
      if (this.map.has(e3)) this.map.delete(e3);
      else if (this.map.size >= this.maxEntries) {
        let e5 = this.map.keys().next().value;
        this.map.delete(e5);
      }
      this.map.set(e3, t3);
    }
    clear() {
      this.map.clear();
    }
  }, j2 = class {
    constructor(e3) {
      this.start = `${e3}#start`, this.end = `${e3}#end`, this.measure = e3, performance.mark(this.start);
    }
    finish() {
      performance.mark(this.end);
      let e3 = performance.getEntriesByName(this.measure);
      return e3.length === 0 && (performance.measure(this.measure, this.start, this.end), e3 = performance.getEntriesByName(this.measure), performance.clearMarks(this.start), performance.clearMarks(this.end), performance.clearMeasures(this.measure)), e3;
    }
  }, M2 = class {
    constructor(e3, t3, n3, r3, i3) {
      this.type = e3, this.properties = n3 || {}, this.extent = i3, this.pointsArray = t3, this.id = r3;
    }
    loadGeometry() {
      return this.pointsArray.map((e3) => e3.map((e5) => new l(e5.x, e5.y)));
    }
  }, N2 = class {
    constructor(e3, t3, n3) {
      this.version = 2, this._myFeatures = e3, this.name = t3, this.length = e3.length, this.extent = n3;
    }
    feature(e3) {
      return this._myFeatures[e3];
    }
  }, P2 = class {
    constructor() {
      this.layers = {};
    }
    addLayer(e3) {
      this.layers[e3.name] = e3;
    }
  };
  function F2(e3, t3, n3) {
    let { extent: r3 } = e3, i3 = 2 ** (n3.z - t3.z), a3 = (n3.x - t3.x * i3) * r3, o3 = (n3.y - t3.y * i3) * r3, s3 = [];
    for (let t5 = 0; t5 < e3.length; t5++) {
      let n4 = e3.feature(t5), c3 = n4.loadGeometry();
      for (let e5 of c3) for (let t6 of e5) t6.x = t6.x * i3 - a3, t6.y = t6.y * i3 - o3;
      let l3 = Math.max(128, Math.round(128 * r3 / 4096));
      c3 = Uy(c3, n4.type, -l3, -l3, r3 + l3, r3 + l3), c3.length !== 0 && s3.push(new M2(n4.type, c3, n4.properties, n4.id, r3));
    }
    return new N2(s3, e3.name, r3);
  }
  var I2 = class {
    constructor(e3, t3, n3) {
      this.actor = e3, this.layerIndex = t3, this.availableImages = n3, this.tileState = new k2(), this.overzoomedTileResultCache = new A2(1e3);
    }
    loadVectorTile(e3, t3) {
      try {
        return { vectorTile: e3.encoding === `mlt` ? new Oh(t3) : new ad(new _u(t3)), rawData: t3 };
      } catch (n3) {
        let r3 = new Uint8Array(t3), i3 = r3[0] === 31 && r3[1] === 139, a3 = `Unable to parse the tile at ${e3.request.url}, `;
        throw a3 += i3 ? `please make sure the data is not gzipped and that you have configured the relevant header in the server` : `got error: ${C(n3).message}`, Error(a3);
      }
    }
    async loadTile(e3) {
      let { uid: t3, overzoomParameters: n3 } = e3;
      n3 && (e3.request = n3.overzoomRequest);
      let r3 = this._startRequestTiming(e3), i3 = new D2(e3);
      this.tileState.startLoading(t3, i3);
      let a3 = new AbortController();
      i3.abort = a3;
      try {
        let o3 = await Wa(e3.request, a3), s3 = this.tileState.getLoaded(t3);
        if (e3.etag && e3.etag === o3.etag && (s3 == null ? void 0 : s3.etag) === o3.etag) return this.tileState.finishLoading(t3), this._getEtagUnmodifiedResult(o3, r3);
        let c3 = this.loadVectorTile(e3, o3.data);
        if (this.tileState.finishLoading(t3), !c3) return null;
        let { vectorTile: l3, rawData: u } = c3;
        n3 && ({ vectorTile: l3, rawData: u } = this._getOverzoomTile(e3, l3));
        let d3 = this._getExpiryData(o3), f3 = this._finishRequestTiming(r3);
        i3.vectorTile = l3, i3.etag = o3.etag, this.tileState.markLoaded(t3, i3);
        let p3 = { rawData: u, cacheControl: d3, resourceTiming: f3 };
        return this.tileState.setParsing(t3, p3), await this._parseWorkerTile(i3, e3);
      } catch (e5) {
        throw this.tileState.finishLoading(t3), this.tileState.markLoaded(t3, i3), e5;
      }
    }
    _getEtagUnmodifiedResult(e3, t3) {
      let n3 = this._getExpiryData(e3), r3 = this._finishRequestTiming(t3);
      return { etagUnmodified: true, ...n3, ...r3 };
    }
    async _parseWorkerTile(e3, t3) {
      let n3 = this.tileState.getParsing(e3.uid), r3 = await e3.parse(e3.vectorTile, this.layerIndex, this.availableImages, this.actor, t3.subdivisionGranularity);
      if (n3) {
        let { rawData: i3, cacheControl: a3, resourceTiming: o3 } = n3, s3 = t3.overzoomParameters ? `mvt` : t3.encoding;
        r3 = { rawTileData: i3.slice(0), encoding: s3, ...r3, ...a3, ...o3 }, this.tileState.removeParsing(e3.uid);
      } else e3.etag && (r3 = { ...r3, etag: e3.etag });
      return r3;
    }
    _getExpiryData({ expires: e3, cacheControl: t3, etag: n3 }) {
      let r3 = {};
      return e3 && (r3.expires = e3), t3 && (r3.cacheControl = t3), n3 && (r3.etag = n3), r3;
    }
    _startRequestTiming(e3) {
      var _a3;
      if ((_a3 = e3.request) == null ? void 0 : _a3.collectResourceTiming) return new j2(e3.request.url);
    }
    _finishRequestTiming(e3) {
      let t3 = e3 == null ? void 0 : e3.finish();
      return t3 ? { resourceTiming: JSON.parse(JSON.stringify(t3)) } : {};
    }
    _getOverzoomTile(e3, t3) {
      var _a3;
      let { tileID: n3, overzoomParameters: r3 } = e3, { maxZoomTileID: i3 } = r3, a3 = `${i3.key}_${n3.key}_${(_a3 = e3.request) == null ? void 0 : _a3.url}`, o3 = this.overzoomedTileResultCache.get(a3);
      if (o3) return o3;
      let s3 = new P2();
      for (let e5 of Object.values(t3.layers)) {
        let t5 = F2(e5, i3, n3.canonical);
        t5.length > 0 && s3.addLayer(t5);
      }
      let c3 = { vectorTile: s3, rawData: Bu(s3).buffer };
      return this.overzoomedTileResultCache.set(a3, c3), c3;
    }
    async reloadTile(e3) {
      let t3 = e3.uid, n3 = this.tileState.getLoaded(t3);
      if (!n3) throw Error(`Should not be trying to reload a tile that was never loaded or has been removed`);
      if (n3.vectorTile) return n3.showCollisionBoxes = e3.showCollisionBoxes, n3.tileID = n3.tileID.unwrapTo(e3.tileID.wrap), await this._parseWorkerTile(n3, e3);
    }
    async abortTile(e3) {
      this.tileState.abort(e3.uid);
    }
    async removeTile(e3) {
      this.tileState.removeLoaded(e3.uid);
    }
  }, L2 = (_d2 = class {
    constructor(t3, n3, r3, i3 = 1, a3 = 1, o3 = 1, s3 = 0) {
      if (this.uid = t3, n3.height !== n3.width) throw RangeError(`DEM tiles must be square`);
      if (r3 && ![`mapbox`, `terrarium`, `custom`].includes(r3)) {
        k(`"${r3}" is not a valid encoding type. Valid types include "mapbox", "terrarium" and "custom".`);
        return;
      }
      this.stride = n3.height;
      let c3 = this.dim = n3.height - 4;
      switch (this.data = new Uint32Array(n3.data.buffer), _d2.byteViewCache.set(this, new Uint8Array(this.data.buffer)), r3) {
        case `terrarium`:
          this.redFactor = 256, this.greenFactor = 1, this.blueFactor = 1 / 256, this.baseShift = 32768;
          break;
        case `custom`:
          this.redFactor = i3, this.greenFactor = a3, this.blueFactor = o3, this.baseShift = s3;
          break;
        default:
          this.redFactor = 6553.6, this.greenFactor = 25.6, this.blueFactor = 0.1, this.baseShift = 1e4;
      }
      for (let e3 = -2; e3 < c3 + 2; e3++) {
        let t5 = this._idx(0, Math.max(0, Math.min(c3 - 1, e3)));
        (e3 < 0 || e3 >= c3) && this.data.copyWithin(this._idx(0, e3), t5, t5 + c3), this.data.fill(this.data[t5], this._idx(-2, e3), this._idx(0, e3)), this.data.fill(this.data[t5 + c3 - 1], this._idx(c3, e3), this._idx(c3 + 1, e3) + 1);
      }
      let l3 = this._getByteView(), u = this.stride, d3 = 2 ** 53 - 1, f3 = -9007199254740991;
      for (let e3 = 0; e3 < c3; e3++) {
        let t5 = ((e3 + 2) * u + 2) * 4;
        for (let e5 = 0; e5 < c3; e5++, t5 += 4) {
          let e6 = this._unpackAtIndex(l3, t5);
          e6 > f3 && (f3 = e6), e6 < d3 && (d3 = e6);
        }
      }
      this.min = d3, this.max = f3;
    }
    get(e3, t3) {
      let n3 = this._getByteView(), r3 = this._idx(e3, t3) * 4;
      return this._unpackAtIndex(n3, r3);
    }
    sampleBilinear(e3, t3) {
      let n3 = Math.floor(e3), r3 = Math.floor(t3);
      if (n3 < -1 || n3 >= this.dim || r3 < -1 || r3 >= this.dim) throw RangeError(`Out of range source coordinates for DEM data. x: ${e3}, y: ${t3}, dim: ${this.dim}`);
      let i3 = this._getByteView(), a3 = ((r3 + 2) * this.stride + n3 + 2) * 4, o3 = this.stride * 4, s3 = e3 - n3, c3 = t3 - r3, l3 = this._unpackAtIndex(i3, a3), u = this._unpackAtIndex(i3, a3 + 4), d3 = this._unpackAtIndex(i3, a3 + o3), f3 = this._unpackAtIndex(i3, a3 + o3 + 4);
      return l3 * (1 - s3) * (1 - c3) + u * s3 * (1 - c3) + d3 * (1 - s3) * c3 + f3 * s3 * c3;
    }
    getUnpackVector() {
      return [this.redFactor, this.greenFactor, this.blueFactor, this.baseShift];
    }
    _idx(e3, t3) {
      if (e3 < -2 || e3 >= this.dim + 2 || t3 < -2 || t3 >= this.dim + 2) throw RangeError(`Out of range source coordinates for DEM data. x: ${e3}, y: ${t3}, dim: ${this.dim}`);
      return (t3 + 2) * this.stride + (e3 + 2);
    }
    unpack(e3, t3, n3) {
      return e3 * this.redFactor + t3 * this.greenFactor + n3 * this.blueFactor - this.baseShift;
    }
    pack(e3) {
      return R2(e3, this.getUnpackVector());
    }
    getPixels() {
      return new Gl({ width: this.stride, height: this.stride }, this._getByteView());
    }
    backfillBorder(e3, t3, n3) {
      if (this.dim !== e3.dim) throw Error(`dem dimension mismatch`);
      let r3 = t3 * this.dim, i3 = t3 * this.dim + this.dim, a3 = n3 * this.dim, o3 = n3 * this.dim + this.dim;
      switch (t3) {
        case -1:
          r3 = i3 - 2;
          break;
        case 1:
          i3 = r3 + 2;
      }
      switch (n3) {
        case -1:
          a3 = o3 - 2;
          break;
        case 1:
          o3 = a3 + 2;
      }
      let s3 = -t3 * this.dim, c3 = -n3 * this.dim;
      for (let t5 = a3; t5 < o3; t5++) for (let n4 = r3; n4 < i3; n4++) this.data[this._idx(n4, t5)] = e3.data[this._idx(n4 + s3, t5 + c3)];
    }
    _getByteView() {
      let t3 = _d2.byteViewCache.get(this);
      return (t3 == null ? void 0 : t3.buffer) !== this.data.buffer && (t3 = new Uint8Array(this.data.buffer), _d2.byteViewCache.set(this, t3)), t3;
    }
    _unpackAtIndex(e3, t3) {
      return this.unpack(e3[t3], e3[t3 + 1], e3[t3 + 2]);
    }
  }, _d2.byteViewCache = /* @__PURE__ */ new WeakMap(), _d2);
  function R2(e3, t3) {
    let n3 = t3[0], r3 = t3[1], i3 = t3[2], a3 = t3[3], o3 = [n3, r3, i3].filter((e5) => e5 !== 0);
    if (o3.length === 0) return { r: 0, g: 0, b: 0 };
    let s3 = Math.min(...o3), c3 = Math.round((e3 + a3) / s3), l3 = (e5) => e5 === 0 ? 0 : Math.floor(c3 * s3 / e5) % 256;
    return { r: l3(n3), g: l3(r3), b: l3(i3) };
  }
  W(`DEMData`, L2);
  var z2 = class {
    constructor() {
      this.loaded = {};
    }
    async loadTile(e3) {
      let { uid: t3, encoding: n3, rawImageData: r3, redFactor: i3, greenFactor: a3, blueFactor: o3, baseShift: s3 } = e3, c3 = r3.width + 4, l3 = r3.height + 4, u = new L2(t3, le(r3) ? new Gl({ width: c3, height: l3 }, await he(r3, -2, -2, c3, l3)) : r3, n3, i3, a3, o3, s3);
      return this.loaded || (this.loaded = {}), this.loaded[t3] = u, u;
    }
    removeTile(e3) {
      let t3 = this.loaded, n3 = e3.uid;
      (t3 == null ? void 0 : t3[n3]) && delete t3[n3];
    }
  }, B2 = class {
    constructor(e3) {
      this.wraps = false, this._crs = e3, this._originX = e3.tileMatrixSet.origin[0], this._originY = e3.tileMatrixSet.origin[1], this._extent = e3.tileMatrixSet.extentAtZoom0;
    }
    get name() {
      return this._crs.name;
    }
    get tileMatrixSet() {
      return this._crs.tileMatrixSet;
    }
    worldFromLngLat(e3, t3, n3) {
      let [r3, i3] = this._crs.projection.forward([e3, t3]);
      return new Jo((r3 - this._originX) / this._extent, (this._originY - i3) / this._extent, n3 === void 0 ? 0 : n3 / this._extent);
    }
    lngLatFromWorld(e3, t3) {
      let n3 = D(e3, 0, 1), r3 = D(t3, 0, 1), i3 = this._inverse(e3, t3) ?? this._inverse(n3, r3) ?? this._inverseTowardCenter(n3, r3) ?? this._finiteInverse(n3, r3);
      if (!i3) throw Error(`The inverse of the projection "${this._crs.name}" has no answer inside its tile matrix set.`);
      return new Fo(i3[0], D(i3[1], -90, 90));
    }
    hasLngLat(e3, t3) {
      let n3 = this._inverse(e3, t3);
      return n3 !== null && Math.abs(n3[1]) <= 90;
    }
    _inverse(e3, t3) {
      let n3 = this._finiteInverse(e3, t3);
      if (!n3) return null;
      let r3 = this._originX + e3 * this._extent, i3 = this._originY - t3 * this._extent, [a3, o3] = this._crs.projection.forward(n3);
      return Math.hypot(a3 - r3, o3 - i3) <= 1e-3 * this._extent ? n3 : null;
    }
    _finiteInverse(e3, t3) {
      let n3;
      try {
        n3 = this._crs.projection.inverse([this._originX + e3 * this._extent, this._originY - t3 * this._extent]);
      } catch {
        return null;
      }
      return n3 && Number.isFinite(n3[0]) && Number.isFinite(n3[1]) ? n3 : null;
    }
    _inverseTowardCenter(e3, t3) {
      let n3 = 0, r3 = 1;
      for (let i3 = 0; i3 < 30; i3++) {
        let i4 = (n3 + r3) / 2;
        this._inverse(0.5 + (e3 - 0.5) * i4, 0.5 + (t3 - 0.5) * i4) ? n3 = i4 : r3 = i4;
      }
      return this._inverse(0.5 + (e3 - 0.5) * n3, 0.5 + (t3 - 0.5) * n3);
    }
    metersPerWorldUnit(e3, t3) {
      return this._extent;
    }
    worldZFromAltitude(e3, t3) {
      return e3 / this._extent;
    }
    get latitudeRange() {
      return this._latitudeRange ?? (this._latitudeRange = [this._findLatitudeLimit(-90), this._findLatitudeLimit(90)]), this._latitudeRange;
    }
    _findLatitudeLimit(e3) {
      let t3 = this.lngLatFromWorld(0.5, 0.5), n3 = 10 * this._meridianStretch(t3.lng, t3.lat);
      if (!(n3 > 0)) return e3;
      let r3 = Math.sign(e3 - t3.lat);
      for (let i3 = t3.lat; Math.abs(e3 - i3) > 1; i3 += r3) if (!(this._meridianStretch(t3.lng, i3 + r3) <= n3)) return i3;
      return e3;
    }
    _meridianStretch(e3, t3) {
      let [n3, r3] = this._crs.projection.forward([e3, t3]), [i3, a3] = this._crs.projection.forward([e3, t3 >= 0 ? t3 - 0.01 : t3 + 0.01]);
      return Math.hypot(i3 - n3, a3 - r3);
    }
  }, V2 = class {
    forward(e3) {
      return [e3[0], e3[1]];
    }
    inverse(e3) {
      return [e3[0], e3[1]];
    }
  };
  const H2 = new class {
    constructor() {
      this.name = `identity`, this.projection = new V2(), this.tileMatrixSet = { origin: [-90, 90], extentAtZoom0: 180 };
    }
  }();
  let U2 = null;
  const W2 = /* @__PURE__ */ new Map();
  function G2(e3) {
    U2 = e3, W2.clear();
  }
  function K2(e3) {
    if (!e3.definition) return new B2(H2);
    if (!U2) k("GeoJSON sources are drawn in the wrong place: no projection handler is set in the workers, see `setProjectionHandler` in the custom CRS guide.");
    else return W2.has(e3.definition) || W2.set(e3.definition, U2(e3.definition)), new B2({ name: e3.name, definition: e3.definition, projection: W2.get(e3.definition), tileMatrixSet: e3.tileMatrixSet });
  }
  function q2(e3, t3) {
    let n3 = ([e5, n4, ...r4]) => {
      let { x: i4, y: a4 } = t3.worldFromLngLat(e5, n4);
      return [i4, a4, ...r4];
    }, [r3, i3] = t3.latitudeRange;
    if (r3 === -90 && i3 === 90) return X2(e3, n3);
    let a3 = (e5) => e5 === r3 && r3 > -90 || e5 === i3 && i3 < 90;
    return X2(e3, n3, (e5) => {
      let t5 = false, o3 = e5.map((e6) => e6[1] >= r3 && e6[1] <= i3 ? n3(e6) : (t5 = true, e6));
      if (!t5) return o3;
      let s3 = [], c3 = 0, l3 = NaN;
      for (let t6 = 0; t6 < e5.length; t6++) {
        let [u, d3, ...f3] = e5[t6], p3 = D(d3, r3, i3);
        if (p3 === l3 && a3(p3)) {
          let e6 = Math.ceil(Math.abs(u - c3) / 10);
          for (let t7 = 1; t7 < e6; t7++) s3.push(n3([c3 + (u - c3) * t7 / e6, p3]));
        }
        s3.push(p3 === d3 ? o3[t6] : n3([u, p3, ...f3])), c3 = u, l3 = p3;
      }
      return s3;
    });
  }
  function J2(e3, t3) {
    return X2(e3, ([e5, n3, ...r3]) => {
      let i3 = t3.lngLatFromWorld(e5, n3);
      return [i3.lng, i3.lat, ...r3];
    });
  }
  function Y2(e3, t3) {
    let n3 = { ...e3 };
    return e3.add && (n3.add = e3.add.map((e5) => q2(e5, t3))), e3.update && (n3.update = e3.update.map((e5) => e5.newGeometry ? { ...e5, newGeometry: q2(e5.newGeometry, t3) } : e5)), n3;
  }
  function X2(e3, t3, n3 = (e5) => e5.map(t3)) {
    if (!e3 || typeof e3 != `object`) return e3;
    switch (e3.type) {
      case `FeatureCollection`:
        return { ...e3, features: e3.features.map((e5) => X2(e5, t3, n3)) };
      case `Feature`:
        return { ...e3, geometry: e3.geometry ? X2(e3.geometry, t3, n3) : e3.geometry };
      case `GeometryCollection`:
        return { ...e3, geometries: e3.geometries.map((e5) => X2(e5, t3, n3)) };
      case `Point`:
        return { ...e3, coordinates: t3(e3.coordinates) };
      case `MultiPoint`:
        return { ...e3, coordinates: e3.coordinates.map(t3) };
      case `LineString`:
        return { ...e3, coordinates: n3(e3.coordinates) };
      case `MultiLineString`:
      case `Polygon`:
        return { ...e3, coordinates: e3.coordinates.map((e5) => n3(e5)) };
      case `MultiPolygon`:
        return { ...e3, coordinates: e3.coordinates.map((e5) => e5.map((e6) => n3(e6))) };
      default:
        return e3;
    }
  }
  var Z2 = class {
    constructor(e3, t3, n3, r3 = Q2) {
      this.actor = e3, this.layerIndex = t3, this.availableImages = n3, this.tileState = new k2(), this._createGeoJSONIndex = r3;
    }
    loadVectorTile(e3) {
      if (!this._geoJSONIndex) throw Error(`Unable to parse the data into a cluster or geojson`);
      let { z: t3, x: n3, y: r3 } = e3.tileID.canonical, i3 = this._geoJSONIndex.getTile(t3, n3, r3);
      if (!i3) return null;
      let a3 = new zu(i3.features, { version: 2, extent: S });
      return { vectorTile: a3, rawData: Bu(a3, `__$json__:`).buffer };
    }
    async loadTile(e3) {
      let { uid: t3 } = e3, n3 = new D2(e3);
      n3.abort = new AbortController();
      try {
        let r3 = this.loadVectorTile(e3);
        if (!r3) return null;
        let { vectorTile: i3, rawData: a3 } = r3;
        n3.vectorTile = i3, this.tileState.markLoaded(t3, n3);
        let o3 = { rawData: a3 };
        return this.tileState.setParsing(t3, o3), await this._parseWorkerTile(n3, e3);
      } catch (e5) {
        throw this.tileState.markLoaded(t3, n3), e5;
      }
    }
    async _parseWorkerTile(e3, t3) {
      let n3 = this.tileState.getParsing(e3.uid), r3 = await e3.parse(e3.vectorTile, this.layerIndex, this.availableImages, this.actor, t3.subdivisionGranularity);
      if (n3) {
        let { rawData: t5 } = n3;
        r3 = { rawTileData: t5.slice(0), encoding: `mvt`, ...r3 }, this.tileState.removeParsing(e3.uid);
      }
      return r3;
    }
    async abortTile(e3) {
      this.tileState.abort(e3.uid);
    }
    async removeTile(e3) {
      this.tileState.removeLoaded(e3.uid);
    }
    async loadData(e3) {
      var _a3;
      (_a3 = this._pendingRequest) == null ? void 0 : _a3.abort();
      let t3 = this._startRequestTiming(e3);
      this._pendingRequest = new AbortController();
      try {
        await this.loadAndProcessGeoJSON(e3, this._pendingRequest), delete this._pendingRequest, this.tileState.clearLoaded();
        let n3 = {};
        return e3.request && (n3.data = e3.data), this._finishRequestTiming(t3, e3, n3), n3;
      } catch (e5) {
        if (delete this._pendingRequest, !Se(e5)) throw e5;
        return { abandoned: true };
      }
    }
    _startRequestTiming(e3) {
      var _a3;
      if ((_a3 = e3.request) == null ? void 0 : _a3.collectResourceTiming) return new j2(e3.request.url);
    }
    _finishRequestTiming(e3, t3, n3) {
      let r3 = e3 == null ? void 0 : e3.finish();
      r3 && (n3.resourceTiming = { [t3.source]: JSON.parse(JSON.stringify(r3)) });
    }
    async reloadTile(e3) {
      let t3 = e3.uid, n3 = this.tileState.getLoaded(t3);
      if (!n3) return await this.loadTile(e3);
      if (n3.vectorTile) return n3.showCollisionBoxes = e3.showCollisionBoxes, n3.tileID = n3.tileID.unwrapTo(e3.tileID.wrap), await this._parseWorkerTile(n3, e3);
    }
    async loadAndProcessGeoJSON(e3, t3) {
      if (e3.request && (e3.data = (await Ua(e3.request, t3)).data), this._crsHelper = e3.crs ? K2(e3.crs) : void 0, e3.data) {
        e3.data = this._filterGeoJSON(e3.data, e3.filter, e3.source);
        let t5 = this._crsHelper ? q2(e3.data, this._crsHelper) : e3.data;
        this._geoJSONIndex = this._createGeoJSONIndex(t5, e3, this._crsHelper !== void 0);
      } else {
        if (e3.dataDiff) {
          this._geoJSONIndex ?? (this._geoJSONIndex = this._createGeoJSONIndex({ type: `FeatureCollection`, features: [] }, e3, this._crsHelper !== void 0));
          let t5 = this._crsHelper ? Y2(e3.dataDiff, this._crsHelper) : e3.dataDiff;
          this._geoJSONIndex.updateData(t5, this._getFilterPredicate(e3.filter, e3.source));
        }
        if (e3.updateCluster && this._geoJSONIndex.updateClusterOptions(e3.geojsonVtOptions.cluster, $2(e3)), this._geoJSONIndex == null) throw Error(`Input data given to '${e3.source}' is not a valid GeoJSON object.`);
      }
    }
    _filterGeoJSON(e3, t3, n3) {
      if (e3.type !== `FeatureCollection`) return e3;
      let r3 = this._getFilterPredicate(t3, n3);
      return r3 ? { type: `FeatureCollection`, features: e3.features.filter((e5) => r3(e5)) } : e3;
    }
    _getFilterPredicate(e3, t3) {
      if (typeof e3 != `boolean` && !(e3 == null ? void 0 : e3.length)) return;
      let n3 = Ji(e3, `sources.${t3}.filter`, { type: `boolean`, "property-type": `data-driven`, overridable: false, transition: false });
      if (n3.result === `error`) throw Error(n3.value.map((e5) => `${e5.key}: ${e5.message}`).join(`, `));
      return (e5) => n3.value.evaluate({ zoom: 0 }, e5);
    }
    async removeSource(e3) {
      var _a3;
      (_a3 = this._pendingRequest) == null ? void 0 : _a3.abort();
    }
    getClusterExpansionZoom(e3) {
      return this._geoJSONIndex.getClusterExpansionZoom(e3.clusterId);
    }
    getClusterChildren(e3) {
      return this._toLngLat(this._geoJSONIndex.getClusterChildren(e3.clusterId));
    }
    getClusterLeaves(e3) {
      return this._toLngLat(this._geoJSONIndex.getClusterLeaves(e3.clusterId, e3.limit, e3.offset));
    }
    _toLngLat(e3) {
      return this._crsHelper ? e3.map((e5) => J2(e5, this._crsHelper)) : e3;
    }
  };
  function Q2(e3, t3, n3) {
    return new O0(e3, { ...t3.geojsonVtOptions, updateable: true, clusterOptions: $2(t3), coordinates: n3 ? `unitSquare` : `lngLat`, wrap: !n3 });
  }
  function $2({ geojsonVtOptions: e3, clusterProperties: t3, source: n3 }) {
    if (!t3 || !e3.clusterOptions) return e3.clusterOptions;
    let r3 = {}, i3 = {}, a3 = { accumulated: null, zoom: 0 }, o3 = { properties: null }, s3 = Object.keys(t3);
    for (let e5 of s3) {
      let [a4, o4] = t3[e5], s4 = Ji(o4, `sources.${n3}.clusterProperties.${e5}[1]`), c3 = Ji(typeof a4 == `string` ? [a4, [`accumulated`], [`get`, e5]] : a4, `sources.${n3}.clusterProperties.${e5}[0]`);
      r3[e5] = s4.value, i3[e5] = c3.value;
    }
    return e3.clusterOptions.map = (e5) => {
      o3.properties = e5;
      let t5 = {};
      for (let e6 of s3) t5[e6] = r3[e6].evaluate(a3, o3);
      return t5;
    }, e3.clusterOptions.reduce = (e5, t5) => {
      o3.properties = t5;
      for (let t6 of s3) a3.accumulated = e5[t6], e5[t6] = i3[t6].evaluate(a3, o3);
    }, e3.clusterOptions;
  }
  async function e4(e3) {
    if (e3.endsWith(`.mjs`)) {
      await import(
        /* @vite-ignore */
        e3
      );
      return;
    }
    let t3 = await fetch(e3, { credentials: `same-origin` });
    if (!t3.ok) throw Error(`Failed to load ${e3}: ${t3.status}`);
    let n3 = await t3.text();
    if (/^[ \t]*(import|export)\s/m.test(n3)) {
      let e5 = URL.createObjectURL(new Blob([n3], { type: `text/javascript` }));
      try {
        await import(
          /* @vite-ignore */
          e5
        );
      } finally {
        URL.revokeObjectURL(e5);
      }
    } else globalThis.eval(n3);
  }
  var t4 = class {
    constructor(e3) {
      this.self = e3, this.actor = new eo(e3), this.layerIndexes = {}, this.availableImages = {}, this.workerSources = {}, this.demWorkerSources = {}, this.externalWorkerSourceTypes = {}, this.globalStates = /* @__PURE__ */ new Map(), this.importedScripts = /* @__PURE__ */ new Map(), this.self.registerWorkerSource = (e5, t3) => {
        if (this.externalWorkerSourceTypes[e5]) throw Error(`Worker source with name "${e5}" already registered.`);
        this.externalWorkerSourceTypes[e5] = t3;
      }, this.self.addProtocol = Pa, this.self.removeProtocol = Fa, this.self.registerRTLTextPlugin = (e5) => {
        F0.setMethods(e5);
      }, this.self.makeRequest = Ha, this.self.setProjectionHandler = G2, this.actor.registerMessageHandler(`LDT`, (e5, t3) => this._getDEMWorkerSource(e5, t3.source).loadTile(t3)), this.actor.registerMessageHandler(`RDT`, async (e5, t3) => {
        this._getDEMWorkerSource(e5, t3.source).removeTile(t3);
      }), this.actor.registerMessageHandler(`GCEZ`, async (e5, t3) => this._getWorkerSource(e5, t3.type, t3.source).getClusterExpansionZoom(t3)), this.actor.registerMessageHandler(`GCC`, async (e5, t3) => this._getWorkerSource(e5, t3.type, t3.source).getClusterChildren(t3)), this.actor.registerMessageHandler(`GCL`, async (e5, t3) => this._getWorkerSource(e5, t3.type, t3.source).getClusterLeaves(t3)), this.actor.registerMessageHandler(`LD`, (e5, t3) => this._getWorkerSource(e5, t3.type, t3.source).loadData(t3)), this.actor.registerMessageHandler(`LT`, (e5, t3) => this._getWorkerSource(e5, t3.type, t3.source).loadTile(t3)), this.actor.registerMessageHandler(`RT`, (e5, t3) => this._getWorkerSource(e5, t3.type, t3.source).reloadTile(t3)), this.actor.registerMessageHandler(`AT`, (e5, t3) => this._getWorkerSource(e5, t3.type, t3.source).abortTile(t3)), this.actor.registerMessageHandler(`RMT`, (e5, t3) => this._getWorkerSource(e5, t3.type, t3.source).removeTile(t3)), this.actor.registerMessageHandler(`RS`, async (e5, t3) => {
        var _a3, _b2;
        if (!((_b2 = (_a3 = this.workerSources[e5]) == null ? void 0 : _a3[t3.type]) == null ? void 0 : _b2[t3.source])) return;
        let n3 = this.workerSources[e5][t3.type][t3.source];
        delete this.workerSources[e5][t3.type][t3.source], n3.removeSource !== void 0 && n3.removeSource(t3);
      }), this.actor.registerMessageHandler(`RM`, async (e5) => {
        delete this.layerIndexes[e5], delete this.availableImages[e5], delete this.workerSources[e5], delete this.demWorkerSources[e5], this.globalStates.delete(e5);
      }), this.actor.registerMessageHandler(`SR`, async (e5, t3) => {
        this.referrer = t3;
      }), this.actor.registerMessageHandler(`PI`, async () => {
      }), this.actor.registerMessageHandler(`SRPS`, (e5, t3) => this._syncRTLPluginState(e5, t3)), this.actor.registerMessageHandler(`IS`, (e5, t3) => this._importScript(t3)), this.actor.registerMessageHandler(`SI`, (e5, t3) => this._setImages(e5, t3)), this.actor.registerMessageHandler(`UL`, async (e5, t3) => {
        this._getLayerIndex(e5).update(t3.layers, t3.removedIds, this._getGlobalState(e5));
      }), this.actor.registerMessageHandler(`UGS`, async (e5, t3) => {
        let n3 = this._getGlobalState(e5);
        for (let e6 in t3) n3[e6] = t3[e6];
      }), this.actor.registerMessageHandler(`SL`, async (e5, t3) => {
        this._getLayerIndex(e5).replace(t3, this._getGlobalState(e5));
      });
    }
    async _importScript(e3) {
      let t3 = this.importedScripts.get(e3);
      if (t3) return t3;
      let n3 = e4(e3);
      this.importedScripts.set(e3, n3);
      try {
        await n3;
      } catch (t5) {
        throw this.importedScripts.delete(e3), t5;
      }
    }
    _getGlobalState(e3) {
      let t3 = this.globalStates.get(e3);
      return t3 || (t3 = {}, this.globalStates.set(e3, t3)), t3;
    }
    async _setImages(e3, t3) {
      this.availableImages[e3] = t3;
      for (let n3 in this.workerSources[e3]) {
        let r3 = this.workerSources[e3][n3];
        for (let e5 in r3) r3[e5].availableImages = t3;
      }
    }
    async _syncRTLPluginState(e3, t3) {
      return await F0.syncState(t3, (e5) => this._importScript(e5));
    }
    _getAvailableImages(e3) {
      let t3 = this.availableImages[e3];
      return t3 || (t3 = []);
    }
    _getLayerIndex(e3) {
      let t3 = this.layerIndexes[e3];
      return t3 || (t3 = this.layerIndexes[e3] = new Ph());
    }
    _getWorkerSource(e3, t3, n3) {
      var _a3, _b2;
      if ((_a3 = this.workerSources)[e3] || (_a3[e3] = {}), (_b2 = this.workerSources[e3])[t3] || (_b2[t3] = {}), !this.workerSources[e3][t3][n3]) {
        let r3 = { sendAsync: (t5, n4) => (t5.targetMapId = e3, this.actor.sendAsync(t5, n4)) };
        switch (t3) {
          case `vector`:
            this.workerSources[e3][t3][n3] = new I2(r3, this._getLayerIndex(e3), this._getAvailableImages(e3));
            break;
          case `geojson`:
            this.workerSources[e3][t3][n3] = new Z2(r3, this._getLayerIndex(e3), this._getAvailableImages(e3));
            break;
          default:
            this.workerSources[e3][t3][n3] = new this.externalWorkerSourceTypes[t3](r3, this._getLayerIndex(e3), this._getAvailableImages(e3));
        }
      }
      return this.workerSources[e3][t3][n3];
    }
    _getDEMWorkerSource(e3, t3) {
      var _a3, _b2;
      return (_a3 = this.demWorkerSources)[e3] || (_a3[e3] = {}), (_b2 = this.demWorkerSources[e3])[t3] || (_b2[t3] = new z2()), this.demWorkerSources[e3][t3];
    }
  };
  ce(self) && (self.worker = new t4(self));
})();
//# sourceMappingURL=maplibre-gl-worker-mn79Bh7a.js.map
