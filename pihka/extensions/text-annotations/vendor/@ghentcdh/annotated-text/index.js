// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e, t) => {
	t.exports = function() {};
})), u = /* @__PURE__ */ o(((e, t) => {
	var n = l()();
	t.exports = function(e) {
		return e !== n && e !== null;
	};
})), d = /* @__PURE__ */ o(((e, t) => {
	var n = u(), r = Array.prototype.forEach, i = Object.create, a = function(e, t) {
		for (var n in e) t[n] = e[n];
	};
	t.exports = function(e) {
		var t = i(null);
		return r.call(arguments, function(e) {
			n(e) && a(Object(e), t);
		}), t;
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = function() {
		var e = Math.sign;
		return typeof e == "function" && e(10) === 1 && e(-20) === -1;
	};
})), p = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e) {
		return e = Number(e), isNaN(e) || e === 0 ? e : e > 0 ? 1 : -1;
	};
})), m = /* @__PURE__ */ o(((e, t) => {
	t.exports = f()() ? Math.sign : p();
})), h = /* @__PURE__ */ o(((e, t) => {
	var n = m(), r = Math.abs, i = Math.floor;
	t.exports = function(e) {
		return isNaN(e) ? 0 : (e = Number(e), e === 0 || !isFinite(e) ? e : n(e) * i(r(e)));
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	var n = h(), r = Math.max;
	t.exports = function(e) {
		return r(0, n(e));
	};
})), _ = /* @__PURE__ */ o(((e, t) => {
	var n = g();
	t.exports = function(e, t, r) {
		var i;
		return isNaN(e) ? (i = t, i >= 0 ? r && i ? i - 1 : i : 1) : e !== !1 && n(e);
	};
})), v = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e) {
		if (typeof e != "function") throw TypeError(e + " is not a function");
		return e;
	};
})), y = /* @__PURE__ */ o(((e, t) => {
	var n = u();
	t.exports = function(e) {
		if (!n(e)) throw TypeError("Cannot use null or undefined");
		return e;
	};
})), b = /* @__PURE__ */ o(((e, t) => {
	var n = v(), r = y(), i = Function.prototype.bind, a = Function.prototype.call, o = Object.keys, s = Object.prototype.propertyIsEnumerable;
	t.exports = function(e, t) {
		return function(c, l) {
			var u, d = arguments[2], f = arguments[3];
			return c = Object(r(c)), n(l), u = o(c), f && u.sort(typeof f == "function" ? i.call(f, c) : void 0), typeof e != "function" && (e = u[e]), a.call(e, u, function(e, n) {
				return s.call(c, e) ? a.call(l, d, c[e], e, c, n) : t;
			});
		};
	};
})), ee = /* @__PURE__ */ o(((e, t) => {
	t.exports = b()("forEach");
})), x = /* @__PURE__ */ o((() => {})), te = /* @__PURE__ */ o(((e, t) => {
	t.exports = function() {
		var e = Object.assign, t;
		return typeof e == "function" && (t = { foo: "raz" }, e(t, { bar: "dwa" }, { trzy: "trzy" }), t.foo + t.bar + t.trzy === "razdwatrzy");
	};
})), S = /* @__PURE__ */ o(((e, t) => {
	t.exports = function() {
		try {
			return !0;
		} catch {
			return !1;
		}
	};
})), ne = /* @__PURE__ */ o(((e, t) => {
	var n = u(), r = Object.keys;
	t.exports = function(e) {
		return r(n(e) ? Object(e) : e);
	};
})), re = /* @__PURE__ */ o(((e, t) => {
	t.exports = S()() ? Object.keys : ne();
})), ie = /* @__PURE__ */ o(((e, t) => {
	var n = re(), r = y(), i = Math.max;
	t.exports = function(e, t) {
		var a, o, s = i(arguments.length, 2), c;
		for (e = Object(r(e)), c = function(n) {
			try {
				e[n] = t[n];
			} catch (e) {
				a ||= e;
			}
		}, o = 1; o < s; ++o) t = arguments[o], n(t).forEach(c);
		if (a !== void 0) throw a;
		return e;
	};
})), ae = /* @__PURE__ */ o(((e, t) => {
	t.exports = te()() ? Object.assign : ie();
})), C = /* @__PURE__ */ o(((e, t) => {
	var n = u(), r = {
		function: !0,
		object: !0
	};
	t.exports = function(e) {
		return n(e) && r[typeof e] || !1;
	};
})), oe = /* @__PURE__ */ o(((e, t) => {
	var n = ae(), r = C(), i = u(), a = Error.captureStackTrace;
	t.exports = function(e) {
		var o = Error(e), s = arguments[1], c = arguments[2];
		return i(c) || r(s) && (c = s, s = null), i(c) && n(o, c), i(s) && (o.code = s), a && a(o, t.exports), o;
	};
})), se = /* @__PURE__ */ o(((e, t) => {
	var n = y(), r = Object.defineProperty, i = Object.getOwnPropertyDescriptor, a = Object.getOwnPropertyNames, o = Object.getOwnPropertySymbols;
	t.exports = function(e, t) {
		var s, c = Object(n(t));
		if (e = Object(n(e)), a(c).forEach(function(n) {
			try {
				r(e, n, i(t, n));
			} catch (e) {
				s = e;
			}
		}), typeof o == "function" && o(c).forEach(function(n) {
			try {
				r(e, n, i(t, n));
			} catch (e) {
				s = e;
			}
		}), s !== void 0) throw s;
		return e;
	};
})), ce = /* @__PURE__ */ o(((e, t) => {
	var n = g(), r = function(e, t) {
		return t;
	}, i, a, o, s;
	try {
		Object.defineProperty(r, "length", {
			configurable: !0,
			writable: !1,
			enumerable: !1,
			value: 1
		});
	} catch {}
	r.length === 1 ? (i = {
		configurable: !0,
		writable: !1,
		enumerable: !1
	}, a = Object.defineProperty, t.exports = function(e, t) {
		return t = n(t), e.length === t ? e : (i.value = t, a(e, "length", i));
	}) : (s = se(), o = (function() {
		var e = [];
		return function(t) {
			var n, r = 0;
			if (e[t]) return e[t];
			for (n = []; t--;) n.push("a" + (++r).toString(36));
			return Function("fn", "return function (" + n.join(", ") + ") { return fn.apply(this, arguments); };");
		};
	})(), t.exports = function(e, t) {
		var r;
		if (t = n(t), e.length === t) return e;
		r = o(t)(e);
		try {
			s(r, e);
		} catch {}
		return r;
	});
})), le = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e) {
		return e != null;
	};
})), ue = /* @__PURE__ */ o(((e, t) => {
	var n = le(), r = {
		object: !0,
		function: !0,
		undefined: !0
	};
	t.exports = function(e) {
		return n(e) ? hasOwnProperty.call(r, typeof e) : !1;
	};
})), de = /* @__PURE__ */ o(((e, t) => {
	var n = ue();
	t.exports = function(e) {
		if (!n(e)) return !1;
		try {
			return e.constructor ? e.constructor.prototype === e : !1;
		} catch {
			return !1;
		}
	};
})), fe = /* @__PURE__ */ o(((e, t) => {
	var n = de();
	t.exports = function(e) {
		if (typeof e != "function" || !hasOwnProperty.call(e, "length")) return !1;
		try {
			if (typeof e.length != "number" || typeof e.call != "function" || typeof e.apply != "function") return !1;
		} catch {
			return !1;
		}
		return !n(e);
	};
})), pe = /* @__PURE__ */ o(((e, t) => {
	var n = fe(), r = /^\s*class[\s{/}]/, i = Function.prototype.toString;
	t.exports = function(e) {
		return !(!n(e) || r.test(i.call(e)));
	};
})), me = /* @__PURE__ */ o(((e, t) => {
	var n = "razdwatrzy";
	t.exports = function() {
		return typeof n.contains == "function" && n.contains("dwa") === !0 && n.contains("foo") === !1;
	};
})), he = /* @__PURE__ */ o(((e, t) => {
	var n = String.prototype.indexOf;
	t.exports = function(e) {
		return n.call(this, e, arguments[1]) > -1;
	};
})), ge = /* @__PURE__ */ o(((e, t) => {
	t.exports = me()() ? String.prototype.contains : he();
})), _e = /* @__PURE__ */ o(((e, t) => {
	var n = le(), r = pe(), i = ae(), a = d(), o = ge(), s = t.exports = function(e, t) {
		var r, s, c, l, u;
		return arguments.length < 2 || typeof e != "string" ? (l = t, t = e, e = null) : l = arguments[2], n(e) ? (r = o.call(e, "c"), s = o.call(e, "e"), c = o.call(e, "w")) : (r = c = !0, s = !1), u = {
			value: t,
			configurable: r,
			enumerable: s,
			writable: c
		}, l ? i(a(l), u) : u;
	};
	s.gs = function(e, t, s) {
		var c, l, u, d;
		return typeof e == "string" ? u = arguments[3] : (u = s, s = t, t = e, e = null), n(t) ? r(t) ? n(s) ? r(s) || (u = s, s = void 0) : s = void 0 : (u = t, t = s = void 0) : t = void 0, n(e) ? (c = o.call(e, "c"), l = o.call(e, "e")) : (c = !0, l = !1), d = {
			get: t,
			set: s,
			configurable: c,
			enumerable: l
		}, u ? i(a(u), d) : d;
	};
})), ve = /* @__PURE__ */ o(((e, t) => {
	var n = _e(), r = v(), i = Function.prototype.apply, a = Function.prototype.call, o = Object.create, s = Object.defineProperty, c = Object.defineProperties, l = Object.prototype.hasOwnProperty, u = {
		configurable: !0,
		enumerable: !1,
		writable: !0
	}, d = function(e, t) {
		var n;
		return r(t), l.call(this, "__ee__") ? n = this.__ee__ : (n = u.value = o(null), s(this, "__ee__", u), u.value = null), n[e] ? typeof n[e] == "object" ? n[e].push(t) : n[e] = [n[e], t] : n[e] = t, this;
	}, f = function(e, t) {
		var n, a;
		return r(t), a = this, d.call(this, e, n = function() {
			p.call(a, e, n), i.call(t, this, arguments);
		}), n.__eeOnceListener__ = t, this;
	}, p = function(e, t) {
		var n, i, a, o;
		if (r(t), !l.call(this, "__ee__") || (n = this.__ee__, !n[e])) return this;
		if (i = n[e], typeof i == "object") for (o = 0; a = i[o]; ++o) (a === t || a.__eeOnceListener__ === t) && (i.length === 2 ? n[e] = i[+!o] : i.splice(o, 1));
		else (i === t || i.__eeOnceListener__ === t) && delete n[e];
		return this;
	}, m = function(e) {
		var t, n, r, o, s;
		if (l.call(this, "__ee__") && (o = this.__ee__[e], o)) {
			if (typeof o == "object") {
				for (n = arguments.length, s = Array(n - 1), t = 1; t < n; ++t) s[t - 1] = arguments[t];
				for (o = o.slice(), t = 0; r = o[t]; ++t) i.call(r, this, s);
			} else switch (arguments.length) {
				case 1:
					a.call(o, this);
					break;
				case 2:
					a.call(o, this, arguments[1]);
					break;
				case 3:
					a.call(o, this, arguments[1], arguments[2]);
					break;
				default:
					for (n = arguments.length, s = Array(n - 1), t = 1; t < n; ++t) s[t - 1] = arguments[t];
					i.call(o, this, s);
			}
		}
	}, h = {
		on: d,
		once: f,
		off: p,
		emit: m
	}, g = {
		on: n(d),
		once: n(f),
		off: n(p),
		emit: n(m)
	}, _ = c({}, g);
	t.exports = e = function(e) {
		return e == null ? o(_) : c(Object(e), g);
	}, e.methods = h;
})), ye = /* @__PURE__ */ o(((e, t) => {
	t.exports = function() {
		var e = Array.from, t, n;
		return typeof e == "function" && (t = ["raz", "dwa"], n = e(t), !!(n && n !== t && n[1] === "dwa"));
	};
})), be = /* @__PURE__ */ o(((e, t) => {
	t.exports = function() {
		return typeof globalThis != "object" || !globalThis ? !1 : globalThis.Array === Array;
	};
})), xe = /* @__PURE__ */ o(((e, t) => {
	var n = function() {
		if (typeof self == "object" && self) return self;
		if (typeof window == "object" && window) return window;
		throw Error("Unable to resolve global `this`");
	};
	t.exports = (function() {
		if (this) return this;
		try {
			Object.defineProperty(Object.prototype, "__global__", {
				get: function() {
					return this;
				},
				configurable: !0
			});
		} catch {
			return n();
		}
		try {
			return __global__ || n();
		} finally {
			delete Object.prototype.__global__;
		}
	})();
})), Se = /* @__PURE__ */ o(((e, t) => {
	t.exports = be()() ? globalThis : xe();
})), Ce = /* @__PURE__ */ o(((e, t) => {
	var n = Se(), r = {
		object: !0,
		symbol: !0
	};
	t.exports = function() {
		var e = n.Symbol;
		return !(typeof e != "function" || (e("test symbol"), !r[typeof e.iterator]) || !r[typeof e.toPrimitive] || !r[typeof e.toStringTag]);
	};
})), we = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e) {
		return e ? typeof e == "symbol" ? !0 : !e.constructor || e.constructor.name !== "Symbol" ? !1 : e[e.constructor.toStringTag] === "Symbol" : !1;
	};
})), Te = /* @__PURE__ */ o(((e, t) => {
	var n = we();
	t.exports = function(e) {
		if (!n(e)) throw TypeError(e + " is not a symbol");
		return e;
	};
})), Ee = /* @__PURE__ */ o(((e, t) => {
	var n = _e(), r = Object.create, i = Object.defineProperty, a = Object.prototype, o = r(null);
	t.exports = function(e) {
		for (var t = 0, r, s; o[e + (t || "")];) ++t;
		return e += t || "", o[e] = !0, r = "@@" + e, i(a, r, n.gs(null, function(e) {
			s ||= (s = !0, i(this, r, n(e)), !1);
		})), r;
	};
})), De = /* @__PURE__ */ o(((e, t) => {
	var n = _e(), r = Se().Symbol;
	t.exports = function(e) {
		return Object.defineProperties(e, {
			hasInstance: n("", r && r.hasInstance || e("hasInstance")),
			isConcatSpreadable: n("", r && r.isConcatSpreadable || e("isConcatSpreadable")),
			iterator: n("", r && r.iterator || e("iterator")),
			match: n("", r && r.match || e("match")),
			replace: n("", r && r.replace || e("replace")),
			search: n("", r && r.search || e("search")),
			species: n("", r && r.species || e("species")),
			split: n("", r && r.split || e("split")),
			toPrimitive: n("", r && r.toPrimitive || e("toPrimitive")),
			toStringTag: n("", r && r.toStringTag || e("toStringTag")),
			unscopables: n("", r && r.unscopables || e("unscopables"))
		});
	};
})), Oe = /* @__PURE__ */ o(((e, t) => {
	var n = _e(), r = Te(), i = Object.create(null);
	t.exports = function(e) {
		return Object.defineProperties(e, {
			for: n(function(t) {
				return i[t] ? i[t] : i[t] = e(String(t));
			}),
			keyFor: n(function(e) {
				for (var t in r(e), i) if (i[t] === e) return t;
			})
		});
	};
})), ke = /* @__PURE__ */ o(((e, t) => {
	var n = _e(), r = Te(), i = Se().Symbol, a = Ee(), o = De(), s = Oe(), c = Object.create, l = Object.defineProperties, u = Object.defineProperty, d, f, p;
	if (typeof i == "function") try {
		String(i()), p = !0;
	} catch {}
	else i = null;
	f = function(e) {
		if (this instanceof f) throw TypeError("Symbol is not a constructor");
		return d(e);
	}, t.exports = d = function e(t) {
		var r;
		if (this instanceof e) throw TypeError("Symbol is not a constructor");
		return p ? i(t) : (r = c(f.prototype), t = t === void 0 ? "" : String(t), l(r, {
			__description__: n("", t),
			__name__: n("", a(t))
		}));
	}, o(d), s(d), l(f.prototype, {
		constructor: n(d),
		toString: n("", function() {
			return this.__name__;
		})
	}), l(d.prototype, {
		toString: n(function() {
			return "Symbol (" + r(this).__description__ + ")";
		}),
		valueOf: n(function() {
			return r(this);
		})
	}), u(d.prototype, d.toPrimitive, n("", function() {
		var e = r(this);
		return typeof e == "symbol" ? e : e.toString();
	})), u(d.prototype, d.toStringTag, n("c", "Symbol")), u(f.prototype, d.toStringTag, n("c", d.prototype[d.toStringTag])), u(f.prototype, d.toPrimitive, n("c", d.prototype[d.toPrimitive]));
})), Ae = /* @__PURE__ */ o(((e, t) => {
	t.exports = Ce()() ? Se().Symbol : ke();
})), je = /* @__PURE__ */ o(((e, t) => {
	var n = Object.prototype.toString, r = n.call((function() {
		return arguments;
	})());
	t.exports = function(e) {
		return n.call(e) === r;
	};
})), Me = /* @__PURE__ */ o(((e, t) => {
	var n = Object.prototype.toString, r = RegExp.prototype.test.bind(/^[object [A-Za-z0-9]*Function]$/);
	t.exports = function(e) {
		return typeof e == "function" && r(n.call(e));
	};
})), Ne = /* @__PURE__ */ o(((e, t) => {
	var n = Object.prototype.toString, r = n.call("");
	t.exports = function(e) {
		return typeof e == "string" || e && typeof e == "object" && (e instanceof String || n.call(e) === r) || !1;
	};
})), Pe = /* @__PURE__ */ o(((e, t) => {
	var n = Ae().iterator, r = je(), i = Me(), a = g(), o = v(), s = y(), c = u(), l = Ne(), d = Array.isArray, f = Function.prototype.call, p = {
		configurable: !0,
		enumerable: !0,
		writable: !0,
		value: null
	}, m = Object.defineProperty;
	t.exports = function(e) {
		var t = arguments[1], u = arguments[2], h, g, _, v, y, b, ee, x, te, S;
		if (e = Object(s(e)), c(t) && o(t), !this || this === Array || !i(this)) {
			if (!t) {
				if (r(e)) return y = e.length, y === 1 ? (v = [,], v[0] = e[0], v) : Array.apply(null, e);
				if (d(e)) {
					for (v = Array(y = e.length), g = 0; g < y; ++g) v[g] = e[g];
					return v;
				}
			}
			v = [];
		} else h = this;
		if (!d(e)) {
			if ((te = e[n]) !== void 0) {
				for (ee = o(te).call(e), h && (v = new h()), x = ee.next(), g = 0; !x.done;) S = t ? f.call(t, u, x.value, g) : x.value, h ? (p.value = S, m(v, g, p)) : v[g] = S, x = ee.next(), ++g;
				y = g;
			} else if (l(e)) {
				for (y = e.length, h && (v = new h()), g = 0, _ = 0; g < y; ++g) S = e[g], g + 1 < y && (b = S.charCodeAt(0), b >= 55296 && b <= 56319 && (S += e[++g])), S = t ? f.call(t, u, S, _) : S, h ? (p.value = S, m(v, _, p)) : v[_] = S, ++_;
				y = _;
			}
		}
		if (y === void 0) for (y = a(e.length), h && (v = new h(y)), g = 0; g < y; ++g) S = t ? f.call(t, u, e[g], g) : e[g], h ? (p.value = S, m(v, g, p)) : v[g] = S;
		return h && (p.value = null, v.length = y), v;
	};
})), Fe = /* @__PURE__ */ o(((e, t) => {
	t.exports = ye()() ? Array.from : Pe();
})), Ie = /* @__PURE__ */ o(((e, t) => {
	var n = Fe(), r = Array.isArray;
	t.exports = function(e) {
		return r(e) ? e : n(e);
	};
})), Le = /* @__PURE__ */ o(((e, t) => {
	var n = Ie(), r = u(), i = v(), a = Array.prototype.slice, o = function(e) {
		return this.map(function(t, n) {
			return t ? t(e[n]) : e[n];
		}).concat(a.call(e, this.length));
	};
	t.exports = function(e) {
		return e = n(e), e.forEach(function(e) {
			r(e) && i(e);
		}), o.bind(e);
	};
})), Re = /* @__PURE__ */ o(((e, t) => {
	var n = v();
	t.exports = function(e) {
		var t;
		return typeof e == "function" ? {
			set: e,
			get: e
		} : (t = { get: n(e.get) }, e.set === void 0 ? (t.set = t.get, t) : (t.set = n(e.set), e.delete && (t.delete = n(e.delete)), e.clear && (t.clear = n(e.clear)), t));
	};
})), ze = /* @__PURE__ */ o(((e, t) => {
	var n = oe(), r = ce(), i = _e(), a = ve().methods, o = Le(), s = Re(), c = Function.prototype.apply, l = Function.prototype.call, u = Object.create, d = Object.defineProperties, f = a.on, p = a.emit;
	t.exports = function(e, t, a) {
		var m = u(null), h, g = t === !1 ? isNaN(e.length) ? 1 : e.length : t, _, v, y, b, ee, x, te, S, ne, re, ie, ae, C;
		return a.normalizer && (S = s(a.normalizer), _ = S.get, v = S.set, y = S.delete, b = S.clear), a.resolvers != null && (C = o(a.resolvers)), ae = _ ? r(function(t) {
			var r, i, a = arguments;
			if (C && (a = C(a)), r = _(a), r !== null && hasOwnProperty.call(m, r)) return ne && h.emit("get", r, a, this), m[r];
			if (i = a.length === 1 ? l.call(e, this, a[0]) : c.call(e, this, a), r === null) {
				if (r = _(a), r !== null) throw n("Circular invocation", "CIRCULAR_INVOCATION");
				r = v(a);
			} else if (hasOwnProperty.call(m, r)) throw n("Circular invocation", "CIRCULAR_INVOCATION");
			return m[r] = i, re && h.emit("set", r, null, i), i;
		}, g) : t === 0 ? function() {
			var t;
			if (hasOwnProperty.call(m, "data")) return ne && h.emit("get", "data", arguments, this), m.data;
			if (t = arguments.length ? c.call(e, this, arguments) : l.call(e, this), hasOwnProperty.call(m, "data")) throw n("Circular invocation", "CIRCULAR_INVOCATION");
			return m.data = t, re && h.emit("set", "data", null, t), t;
		} : function(t) {
			var r, i = arguments, a;
			if (C && (i = C(arguments)), a = String(i[0]), hasOwnProperty.call(m, a)) return ne && h.emit("get", a, i, this), m[a];
			if (r = i.length === 1 ? l.call(e, this, i[0]) : c.call(e, this, i), hasOwnProperty.call(m, a)) throw n("Circular invocation", "CIRCULAR_INVOCATION");
			return m[a] = r, re && h.emit("set", a, null, r), r;
		}, h = {
			original: e,
			memoized: ae,
			profileName: a.profileName,
			get: function(e) {
				return C && (e = C(e)), _ ? _(e) : String(e[0]);
			},
			has: function(e) {
				return hasOwnProperty.call(m, e);
			},
			delete: function(e) {
				var t;
				hasOwnProperty.call(m, e) && (y && y(e), t = m[e], delete m[e], ie && h.emit("delete", e, t));
			},
			clear: function() {
				var e = m;
				b && b(), m = u(null), h.emit("clear", e);
			},
			on: function(e, t) {
				return e === "get" ? ne = !0 : e === "set" ? re = !0 : e === "delete" && (ie = !0), f.call(this, e, t);
			},
			emit: p,
			updateEnv: function() {
				e = h.original;
			}
		}, ee = _ ? r(function(e) {
			var t, n = arguments;
			C && (n = C(n)), t = _(n), t !== null && h.delete(t);
		}, g) : t === 0 ? function() {
			return h.delete("data");
		} : function(e) {
			return C && (e = C(arguments)[0]), h.delete(e);
		}, x = r(function() {
			var e, n = arguments;
			return t === 0 ? m.data : (C && (n = C(n)), e = _ ? _(n) : String(n[0]), m[e]);
		}), te = r(function() {
			var e, n = arguments;
			return t === 0 ? h.has("data") : (C && (n = C(n)), e = _ ? _(n) : String(n[0]), e !== null && h.has(e));
		}), d(ae, {
			__memoized__: i(!0),
			delete: i(ee),
			clear: i(h.clear),
			_get: i(x),
			_has: i(te)
		}), h;
	};
})), Be = /* @__PURE__ */ o(((e, t) => {
	var n = v(), r = ee(), i = x(), a = ze(), o = _();
	t.exports = function e(t) {
		var s, c, l;
		if (n(t), s = Object(arguments[1]), s.async && s.promise) throw Error("Options 'async' and 'promise' cannot be used together");
		return hasOwnProperty.call(t, "__memoized__") && !s.force ? t : (c = o(s.length, t.length, s.async && i.async), l = a(t, c, s), r(i, function(e, t) {
			s[t] && e(s[t], l, s);
		}), e.__profiler__ && e.__profiler__(l), l.updateEnv(), l.memoized);
	};
})), Ve = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e) {
		var t, n, r = e.length;
		if (!r) return "";
		for (t = String(e[n = 0]); --r;) t += "" + e[++n];
		return t;
	};
})), He = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e) {
		return e ? function(t) {
			for (var n = String(t[0]), r = 0, i = e; --i;) n += "" + t[++r];
			return n;
		} : function() {
			return "";
		};
	};
})), Ue = /* @__PURE__ */ o(((e, t) => {
	t.exports = function() {
		var e = Number.isNaN;
		return typeof e == "function" && !e({}) && e(NaN) && !e(34);
	};
})), We = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e) {
		return e !== e;
	};
})), Ge = /* @__PURE__ */ o(((e, t) => {
	t.exports = Ue()() ? Number.isNaN : We();
})), Ke = /* @__PURE__ */ o(((e, t) => {
	var n = Ge(), r = g(), i = y(), a = Array.prototype.indexOf, o = Object.prototype.hasOwnProperty, s = Math.abs, c = Math.floor;
	t.exports = function(e) {
		var t, l, u, d;
		if (!n(e)) return a.apply(this, arguments);
		for (l = r(i(this).length), u = arguments[1], u = isNaN(u) ? 0 : u >= 0 ? c(u) : r(this.length) - c(s(u)), t = u; t < l; ++t) if (o.call(this, t) && (d = this[t], n(d))) return t;
		return -1;
	};
})), qe = /* @__PURE__ */ o(((e, t) => {
	var n = Ke(), r = Object.create;
	t.exports = function() {
		var e = 0, t = [], i = r(null);
		return {
			get: function(e) {
				var r = 0, i = t, a, o = e.length;
				if (o === 0) return i[o] || null;
				if (i = i[o]) {
					for (; r < o - 1;) {
						if (a = n.call(i[0], e[r]), a === -1) return null;
						i = i[1][a], ++r;
					}
					return a = n.call(i[0], e[r]), a === -1 ? null : i[1][a] || null;
				}
				return null;
			},
			set: function(r) {
				var a = 0, o = t, s, c = r.length;
				if (c === 0) o[c] = ++e;
				else {
					for (o[c] || (o[c] = [[], []]), o = o[c]; a < c - 1;) s = n.call(o[0], r[a]), s === -1 && (s = o[0].push(r[a]) - 1, o[1].push([[], []])), o = o[1][s], ++a;
					s = n.call(o[0], r[a]), s === -1 && (s = o[0].push(r[a]) - 1), o[1][s] = ++e;
				}
				return i[e] = r, e;
			},
			delete: function(e) {
				var r = 0, a = t, o, s = i[e], c = s.length, l = [];
				if (c === 0) delete a[c];
				else if (a = a[c]) {
					for (; r < c - 1;) {
						if (o = n.call(a[0], s[r]), o === -1) return;
						l.push(a, o), a = a[1][o], ++r;
					}
					if (o = n.call(a[0], s[r]), o === -1) return;
					for (e = a[1][o], a[0].splice(o, 1), a[1].splice(o, 1); !a[0].length && l.length;) o = l.pop(), a = l.pop(), a[0].splice(o, 1), a[1].splice(o, 1);
				}
				delete i[e];
			},
			clear: function() {
				t = [], i = r(null);
			}
		};
	};
})), Je = /* @__PURE__ */ o(((e, t) => {
	var n = Ke();
	t.exports = function() {
		var e = 0, t = [], r = [];
		return {
			get: function(e) {
				var i = n.call(t, e[0]);
				return i === -1 ? null : r[i];
			},
			set: function(n) {
				return t.push(n[0]), r.push(++e), e;
			},
			delete: function(e) {
				var i = n.call(r, e);
				i !== -1 && (t.splice(i, 1), r.splice(i, 1));
			},
			clear: function() {
				t = [], r = [];
			}
		};
	};
})), Ye = /* @__PURE__ */ o(((e, t) => {
	var n = Ke(), r = Object.create;
	t.exports = function(e) {
		var t = 0, i = [[], []], a = r(null);
		return {
			get: function(t) {
				for (var r = 0, a = i, o; r < e - 1;) {
					if (o = n.call(a[0], t[r]), o === -1) return null;
					a = a[1][o], ++r;
				}
				return o = n.call(a[0], t[r]), o === -1 ? null : a[1][o] || null;
			},
			set: function(r) {
				for (var o = 0, s = i, c; o < e - 1;) c = n.call(s[0], r[o]), c === -1 && (c = s[0].push(r[o]) - 1, s[1].push([[], []])), s = s[1][c], ++o;
				return c = n.call(s[0], r[o]), c === -1 && (c = s[0].push(r[o]) - 1), s[1][c] = ++t, a[t] = r, t;
			},
			delete: function(t) {
				for (var r = 0, o = i, s, c = [], l = a[t]; r < e - 1;) {
					if (s = n.call(o[0], l[r]), s === -1) return;
					c.push(o, s), o = o[1][s], ++r;
				}
				if (s = n.call(o[0], l[r]), s !== -1) {
					for (t = o[1][s], o[0].splice(s, 1), o[1].splice(s, 1); !o[0].length && c.length;) s = c.pop(), o = c.pop(), o[0].splice(s, 1), o[1].splice(s, 1);
					delete a[t];
				}
			},
			clear: function() {
				i = [[], []], a = r(null);
			}
		};
	};
})), Xe = /* @__PURE__ */ o(((e, t) => {
	var n = v(), r = ee(), i = Function.prototype.call;
	t.exports = function(e, t) {
		var a = {}, o = arguments[2];
		return n(t), r(e, function(e, n, r, s) {
			a[n] = i.call(t, o, e, n, r, s);
		}), a;
	};
})), Ze = /* @__PURE__ */ o(((e, t) => {
	var n = function(e) {
		if (typeof e != "function") throw TypeError(e + " is not a function");
		return e;
	}, r = function(e) {
		var t = document.createTextNode(""), r, i, a = 0;
		return new e(function() {
			var e;
			if (r) i && (r = i.concat(r));
			else {
				if (!i) return;
				r = i;
			}
			if (i = r, r = null, typeof i == "function") e = i, i = null, e();
			else for (t.data = a = ++a % 2; i;) e = i.shift(), i.length || (i = null), e();
		}).observe(t, { characterData: !0 }), function(e) {
			n(e), r ? typeof r == "function" ? r = [r, e] : r.push(e) : (r = e, t.data = a = ++a % 2);
		};
	};
	t.exports = function() {
		if (typeof process == "object" && process && typeof process.nextTick == "function") return process.nextTick;
		if (typeof queueMicrotask == "function") return function(e) {
			queueMicrotask(n(e));
		};
		if (typeof document == "object" && document) {
			if (typeof MutationObserver == "function") return r(MutationObserver);
			if (typeof WebKitMutationObserver == "function") return r(WebKitMutationObserver);
		}
		return typeof setImmediate == "function" ? function(e) {
			setImmediate(n(e));
		} : typeof setTimeout == "function" || typeof setTimeout == "object" ? function(e) {
			setTimeout(n(e), 0);
		} : null;
	}();
})), Qe = /* @__PURE__ */ o((() => {
	var e = Fe(), t = Xe(), n = se(), r = ce(), i = Ze(), a = Array.prototype.slice, o = Function.prototype.apply, s = Object.create;
	x().async = function(c, l) {
		var u = s(null), d = s(null), f = l.memoized, p = l.original, m, h, g;
		l.memoized = r(function(e) {
			var t = arguments, n = t[t.length - 1];
			return typeof n == "function" && (m = n, t = a.call(t, 0, -1)), f.apply(h = this, g = t);
		}, f);
		try {
			n(l.memoized, f);
		} catch {}
		l.on("get", function(e) {
			var t, n, r;
			m && (u[e] ? (typeof u[e] == "function" ? u[e] = [u[e], m] : u[e].push(m), m = null) : (t = m, n = h, r = g, m = h = g = null, i(function() {
				var i;
				hasOwnProperty.call(d, e) ? (i = d[e], l.emit("getasync", e, r, n), o.call(t, i.context, i.args)) : (m = t, h = n, g = r, f.apply(n, r));
			})));
		}), l.original = function() {
			var t, n, r, a;
			return m ? (t = e(arguments), n = function t(n) {
				var r, s, c = t.id;
				if (c == null) i(o.bind(t, this, arguments));
				else if (delete t.id, r = u[c], delete u[c], r) return s = e(arguments), l.has(c) && (n ? l.delete(c) : (d[c] = {
					context: this,
					args: s
				}, l.emit("setasync", c, typeof r == "function" ? 1 : r.length))), typeof r == "function" ? a = o.call(r, this, s) : r.forEach(function(e) {
					a = o.call(e, this, s);
				}, this), a;
			}, r = m, m = h = g = null, t.push(n), a = o.call(p, this, t), n.cb = r, m = n, a) : o.call(p, this, arguments);
		}, l.on("set", function(e) {
			m ? (u[e] ? typeof u[e] == "function" ? u[e] = [u[e], m.cb] : u[e].push(m.cb) : u[e] = m.cb, delete m.cb, m.id = e, m = null) : l.delete(e);
		}), l.on("delete", function(e) {
			var t;
			hasOwnProperty.call(u, e) || d[e] && (t = d[e], delete d[e], l.emit("deleteasync", e, a.call(t.args, 1)));
		}), l.on("clear", function() {
			var e = d;
			d = s(null), l.emit("clearasync", t(e, function(e) {
				return a.call(e.args, 1);
			}));
		});
	};
})), $e = /* @__PURE__ */ o(((e, t) => {
	var n = Array.prototype.forEach, r = Object.create;
	t.exports = function(e) {
		var t = r(null);
		return n.call(arguments, function(e) {
			t[e] = !0;
		}), t;
	};
})), et = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e) {
		return typeof e == "function";
	};
})), tt = /* @__PURE__ */ o(((e, t) => {
	var n = et();
	t.exports = function(e) {
		try {
			return e && n(e.toString) ? e.toString() : String(e);
		} catch {
			throw TypeError("Passed argument cannot be stringifed");
		}
	};
})), nt = /* @__PURE__ */ o(((e, t) => {
	var n = y(), r = tt();
	t.exports = function(e) {
		return r(n(e));
	};
})), rt = /* @__PURE__ */ o(((e, t) => {
	var n = et();
	t.exports = function(e) {
		try {
			return e && n(e.toString) ? e.toString() : String(e);
		} catch {
			return "<Non-coercible to string value>";
		}
	};
})), it = /* @__PURE__ */ o(((e, t) => {
	var n = rt(), r = /[\n\r\u2028\u2029]/g;
	t.exports = function(e) {
		var t = n(e);
		return t.length > 100 && (t = t.slice(0, 99) + "…"), t = t.replace(r, function(e) {
			return JSON.stringify(e).slice(1, -1);
		}), t;
	};
})), at = /* @__PURE__ */ o(((e, t) => {
	t.exports = n, t.exports.default = n;
	function n(e) {
		return !!e && (typeof e == "object" || typeof e == "function") && typeof e.then == "function";
	}
})), ot = /* @__PURE__ */ o((() => {
	var e = Xe(), t = $e(), n = nt(), r = it(), i = at(), a = Ze(), o = Object.create, s = t("then", "then:finally", "done", "done:finally");
	x().promise = function(t, c) {
		var l = o(null), u = o(null), d = o(null);
		if (t === !0) t = null;
		else if (t = n(t), !s[t]) throw TypeError("'" + r(t) + "' is not valid promise mode");
		c.on("set", function(e, n, r) {
			var o = !1;
			if (!i(r)) u[e] = r, c.emit("setasync", e, 1);
			else {
				l[e] = 1, d[e] = r;
				var s = function(t) {
					var n = l[e];
					if (o) throw Error("Memoizee error: Detected unordered then|done & finally resolution, which in turn makes proper detection of success/failure impossible (when in 'done:finally' mode)\nConsider to rely on 'then' or 'done' mode instead.");
					n && (delete l[e], u[e] = t, c.emit("setasync", e, n));
				}, f = function() {
					o = !0, l[e] && (delete l[e], delete d[e], c.delete(e));
				}, p = t;
				if (p ||= "then", p === "then") {
					var m = function() {
						a(f);
					};
					r = r.then(function(e) {
						a(s.bind(this, e));
					}, m), typeof r.finally == "function" && r.finally(m);
				} else if (p === "done") {
					if (typeof r.done != "function") throw Error("Memoizee error: Retrieved promise does not implement 'done' in 'done' mode");
					r.done(s, f);
				} else if (p === "done:finally") {
					if (typeof r.done != "function") throw Error("Memoizee error: Retrieved promise does not implement 'done' in 'done:finally' mode");
					if (typeof r.finally != "function") throw Error("Memoizee error: Retrieved promise does not implement 'finally' in 'done:finally' mode");
					r.done(s), r.finally(f);
				}
			}
		}), c.on("get", function(e, t, n) {
			var r;
			if (l[e]) ++l[e];
			else {
				r = d[e];
				var o = function() {
					c.emit("getasync", e, t, n);
				};
				i(r) ? typeof r.done == "function" ? r.done(o) : r.then(function() {
					a(o);
				}) : o();
			}
		}), c.on("delete", function(e) {
			if (delete d[e], l[e]) delete l[e];
			else if (hasOwnProperty.call(u, e)) {
				var t = u[e];
				delete u[e], c.emit("deleteasync", e, [t]);
			}
		}), c.on("clear", function() {
			var t = u;
			u = o(null), l = o(null), d = o(null), c.emit("clearasync", e(t, function(e) {
				return [e];
			}));
		});
	};
})), st = /* @__PURE__ */ o((() => {
	var e = v(), t = ee(), n = x(), r = Function.prototype.apply;
	n.dispose = function(i, a, o) {
		var s;
		e(i), o.async && n.async || o.promise && n.promise ? (a.on("deleteasync", s = function(e, t) {
			r.call(i, null, t);
		}), a.on("clearasync", function(e) {
			t(e, function(e, t) {
				s(t, e);
			});
		})) : (a.on("delete", s = function(e, t) {
			i(t);
		}), a.on("clear", function(e) {
			t(e, function(e, t) {
				s(t, e);
			});
		}));
	};
})), ct = /* @__PURE__ */ o(((e, t) => {
	t.exports = 2147483647;
})), lt = /* @__PURE__ */ o(((e, t) => {
	var n = g(), r = ct();
	t.exports = function(e) {
		if (e = n(e), e > r) throw TypeError(e + " exceeds maximum possible timeout");
		return e;
	};
})), ut = /* @__PURE__ */ o((() => {
	var e = Fe(), t = ee(), n = Ze(), r = at(), i = lt(), a = x(), o = Function.prototype, s = Math.max, c = Math.min, l = Object.create;
	a.maxAge = function(u, d, f) {
		var p, m, h, g;
		u = i(u), u && (p = l(null), m = f.async && a.async || f.promise && a.promise ? "async" : "", d.on("set" + m, function(e) {
			p[e] = setTimeout(function() {
				d.delete(e);
			}, u), typeof p[e].unref == "function" && p[e].unref(), g && (g[e] && g[e] !== "nextTick" && clearTimeout(g[e]), g[e] = setTimeout(function() {
				delete g[e];
			}, h), typeof g[e].unref == "function" && g[e].unref());
		}), d.on("delete" + m, function(e) {
			clearTimeout(p[e]), delete p[e], g && (g[e] !== "nextTick" && clearTimeout(g[e]), delete g[e]);
		}), f.preFetch && (h = f.preFetch === !0 || isNaN(f.preFetch) ? .333 : s(c(Number(f.preFetch), 1), 0), h && (g = {}, h = (1 - h) * u, d.on("get" + m, function(t, i, a) {
			g[t] || (g[t] = "nextTick", n(function() {
				var n;
				g[t] === "nextTick" && (delete g[t], d.delete(t), f.async && (i = e(i), i.push(o)), n = d.memoized.apply(a, i), f.promise && r(n) && (typeof n.done == "function" ? n.done(o, o) : n.then(o, o)));
			}));
		}))), d.on("clear" + m, function() {
			t(p, function(e) {
				clearTimeout(e);
			}), p = {}, g &&= (t(g, function(e) {
				e !== "nextTick" && clearTimeout(e);
			}), {});
		}));
	};
})), dt = /* @__PURE__ */ o(((e, t) => {
	var n = g(), r = Object.create, i = Object.prototype.hasOwnProperty;
	t.exports = function(e) {
		var t = 0, a = 1, o = r(null), s = r(null), c = 0, l;
		return e = n(e), {
			hit: function(n) {
				var r = s[n], u = ++c;
				if (o[u] = n, s[n] = u, !r) return ++t, t <= e ? void 0 : (n = o[a], l(n), n);
				if (delete o[r], a === r) for (; !i.call(o, ++a);) continue;
			},
			delete: l = function(e) {
				var n = s[e];
				if (n && (delete o[n], delete s[e], --t, a === n)) {
					if (!t) c = 0, a = 1;
					else for (; !i.call(o, ++a);) continue;
				}
			},
			clear: function() {
				t = 0, a = 1, o = r(null), s = r(null), c = 0;
			}
		};
	};
})), ft = /* @__PURE__ */ o((() => {
	var e = g(), t = dt(), n = x();
	n.max = function(r, i, a) {
		var o, s, c;
		r = e(r), r && (s = t(r), o = a.async && n.async || a.promise && n.promise ? "async" : "", i.on("set" + o, c = function(e) {
			e = s.hit(e), e !== void 0 && i.delete(e);
		}), i.on("get" + o, c), i.on("delete" + o, s.delete), i.on("clear" + o, s.clear));
	};
})), pt = /* @__PURE__ */ o((() => {
	var e = _e(), t = x(), n = Object.create, r = Object.defineProperties;
	t.refCounter = function(i, a, o) {
		var s = n(null), c = o.async && t.async || o.promise && t.promise ? "async" : "";
		a.on("set" + c, function(e, t) {
			s[e] = t || 1;
		}), a.on("get" + c, function(e) {
			++s[e];
		}), a.on("delete" + c, function(e) {
			delete s[e];
		}), a.on("clear" + c, function() {
			s = {};
		}), r(a.memoized, {
			deleteRef: e(function() {
				var e = a.get(arguments);
				return e === null || !s[e] ? null : !--s[e] && (a.delete(e), !0);
			}),
			getRefCount: e(function() {
				var e = a.get(arguments);
				return e === null || !s[e] ? 0 : s[e];
			})
		});
	};
})), w = /* @__PURE__ */ c((/* @__PURE__ */ o(((e, t) => {
	var n = d(), r = _(), i = Be();
	t.exports = function(e) {
		var t = n(arguments[1]), a;
		return t.normalizer || (a = t.length = r(t.length, e.length, t.async), a !== 0 && (t.primitive ? a === !1 ? t.normalizer = Ve() : a > 1 && (t.normalizer = He()(a)) : t.normalizer = a === !1 ? qe()() : a === 1 ? Je()() : Ye()(a))), t.async && Qe(), t.promise && ot(), t.dispose && st(), t.maxAge && ut(), t.max && ft(), t.refCounter && pt(), i(e, t);
	};
})))(), 1), mt = (0, w.default)((e, t, n, r) => Math.max(e, n) < Math.min(t, r)), ht = (e, t) => mt(e.start, e.end, t.start, t.end), gt = typeof global == "object" && global && global.Object === Object && global, _t = typeof self == "object" && self && self.Object === Object && self, vt = gt || _t || Function("return this")(), yt = vt.Symbol, bt = Object.prototype, xt = bt.hasOwnProperty, St = bt.toString, Ct = yt ? yt.toStringTag : void 0;
function wt(e) {
	var t = xt.call(e, Ct), n = e[Ct];
	try {
		e[Ct] = void 0;
		var r = !0;
	} catch {}
	var i = St.call(e);
	return r && (t ? e[Ct] = n : delete e[Ct]), i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_objectToString.js
var Tt = Object.prototype.toString;
function Et(e) {
	return Tt.call(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetTag.js
var Dt = "[object Null]", Ot = "[object Undefined]", kt = yt ? yt.toStringTag : void 0;
function At(e) {
	return e == null ? e === void 0 ? Ot : Dt : kt && kt in Object(e) ? wt(e) : Et(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObjectLike.js
function jt(e) {
	return typeof e == "object" && !!e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSymbol.js
var Mt = "[object Symbol]";
function Nt(e) {
	return typeof e == "symbol" || jt(e) && At(e) == Mt;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayMap.js
function Pt(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) i[n] = t(e[n], n, e);
	return i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArray.js
var T = Array.isArray, Ft = 1 / 0, It = yt ? yt.prototype : void 0, Lt = It ? It.toString : void 0;
function Rt(e) {
	if (typeof e == "string") return e;
	if (T(e)) return Pt(e, Rt) + "";
	if (Nt(e)) return Lt ? Lt.call(e) : "";
	var t = e + "";
	return t == "0" && 1 / e == -Ft ? "-0" : t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isObject.js
function zt(e) {
	var t = typeof e;
	return e != null && (t == "object" || t == "function");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/identity.js
function Bt(e) {
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isFunction.js
var Vt = "[object AsyncFunction]", Ht = "[object Function]", Ut = "[object GeneratorFunction]", Wt = "[object Proxy]";
function Gt(e) {
	if (!zt(e)) return !1;
	var t = At(e);
	return t == Ht || t == Ut || t == Vt || t == Wt;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_coreJsData.js
var Kt = vt["__core-js_shared__"], qt = function() {
	var e = /[^.]+$/.exec(Kt && Kt.keys && Kt.keys.IE_PROTO || "");
	return e ? "Symbol(src)_1." + e : "";
}();
function Jt(e) {
	return !!qt && qt in e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toSource.js
var Yt = Function.prototype.toString;
function Xt(e) {
	if (e != null) {
		try {
			return Yt.call(e);
		} catch {}
		try {
			return e + "";
		} catch {}
	}
	return "";
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsNative.js
var Zt = /[\\^$.*+?()[\]{}|]/g, Qt = /^\[object .+?Constructor\]$/, $t = Function.prototype, en = Object.prototype, tn = $t.toString, nn = en.hasOwnProperty, rn = RegExp("^" + tn.call(nn).replace(Zt, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function an(e) {
	return !zt(e) || Jt(e) ? !1 : (Gt(e) ? rn : Qt).test(Xt(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getValue.js
function on(e, t) {
	return e?.[t];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getNative.js
function sn(e, t) {
	var n = on(e, t);
	return an(n) ? n : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_WeakMap.js
var cn = sn(vt, "WeakMap"), ln = Object.create, un = function() {
	function e() {}
	return function(t) {
		if (!zt(t)) return {};
		if (ln) return ln(t);
		e.prototype = t;
		var n = new e();
		return e.prototype = void 0, n;
	};
}();
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_apply.js
function dn(e, t, n) {
	switch (n.length) {
		case 0: return e.call(t);
		case 1: return e.call(t, n[0]);
		case 2: return e.call(t, n[0], n[1]);
		case 3: return e.call(t, n[0], n[1], n[2]);
	}
	return e.apply(t, n);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyArray.js
function fn(e, t) {
	var n = -1, r = e.length;
	for (t ||= Array(r); ++n < r;) t[n] = e[n];
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_shortOut.js
var pn = 800, mn = 16, hn = Date.now;
function gn(e) {
	var t = 0, n = 0;
	return function() {
		var r = hn(), i = mn - (r - n);
		if (n = r, i > 0) {
			if (++t >= pn) return arguments[0];
		} else t = 0;
		return e.apply(void 0, arguments);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/constant.js
function _n(e) {
	return function() {
		return e;
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_defineProperty.js
var vn = function() {
	try {
		var e = sn(Object, "defineProperty");
		return e({}, "", {}), e;
	} catch {}
}(), yn = gn(vn ? function(e, t) {
	return vn(e, "toString", {
		configurable: !0,
		enumerable: !1,
		value: _n(t),
		writable: !0
	});
} : Bt);
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayEach.js
function bn(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r && t(e[n], n, e) !== !1;);
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isIndex.js
var xn = 9007199254740991, Sn = /^(?:0|[1-9]\d*)$/;
function Cn(e, t) {
	var n = typeof e;
	return t ??= xn, !!t && (n == "number" || n != "symbol" && Sn.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignValue.js
function wn(e, t, n) {
	t == "__proto__" && vn ? vn(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	}) : e[t] = n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/eq.js
function Tn(e, t) {
	return e === t || e !== e && t !== t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignValue.js
var En = Object.prototype.hasOwnProperty;
function Dn(e, t, n) {
	var r = e[t];
	(!(En.call(e, t) && Tn(r, n)) || n === void 0 && !(t in e)) && wn(e, t, n);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copyObject.js
function On(e, t, n, r) {
	var i = !n;
	n ||= {};
	for (var a = -1, o = t.length; ++a < o;) {
		var s = t[a], c = r ? r(n[s], e[s], s, n, e) : void 0;
		c === void 0 && (c = e[s]), i ? wn(n, s, c) : Dn(n, s, c);
	}
	return n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overRest.js
var kn = Math.max;
function An(e, t, n) {
	return t = kn(t === void 0 ? e.length - 1 : t, 0), function() {
		for (var r = arguments, i = -1, a = kn(r.length - t, 0), o = Array(a); ++i < a;) o[i] = r[t + i];
		i = -1;
		for (var s = Array(t + 1); ++i < t;) s[i] = r[i];
		return s[t] = n(o), dn(e, this, s);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseRest.js
function jn(e, t) {
	return yn(An(e, t, Bt), e + "");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isLength.js
var Mn = 9007199254740991;
function Nn(e) {
	return typeof e == "number" && e > -1 && e % 1 == 0 && e <= Mn;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLike.js
function Pn(e) {
	return e != null && Nn(e.length) && !Gt(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isIterateeCall.js
function Fn(e, t, n) {
	if (!zt(n)) return !1;
	var r = typeof t;
	return (r == "number" ? Pn(n) && Cn(t, n.length) : r == "string" && t in n) ? Tn(n[t], e) : !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_createAssigner.js
function In(e) {
	return jn(function(t, n) {
		var r = -1, i = n.length, a = i > 1 ? n[i - 1] : void 0, o = i > 2 ? n[2] : void 0;
		for (a = e.length > 3 && typeof a == "function" ? (i--, a) : void 0, o && Fn(n[0], n[1], o) && (a = i < 3 ? void 0 : a, i = 1), t = Object(t); ++r < i;) {
			var s = n[r];
			s && e(t, s, r, a);
		}
		return t;
	});
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isPrototype.js
var Ln = Object.prototype;
function Rn(e) {
	var t = e && e.constructor;
	return e === (typeof t == "function" && t.prototype || Ln);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseTimes.js
function zn(e, t) {
	for (var n = -1, r = Array(e); ++n < e;) r[n] = t(n);
	return r;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsArguments.js
var Bn = "[object Arguments]";
function Vn(e) {
	return jt(e) && At(e) == Bn;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArguments.js
var Hn = Object.prototype, Un = Hn.hasOwnProperty, Wn = Hn.propertyIsEnumerable, Gn = Vn(function() {
	return arguments;
}()) ? Vn : function(e) {
	return jt(e) && Un.call(e, "callee") && !Wn.call(e, "callee");
};
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubFalse.js
function Kn() {
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isBuffer.js
var qn = typeof exports == "object" && exports && !exports.nodeType && exports, Jn = qn && typeof module == "object" && module && !module.nodeType && module, Yn = Jn && Jn.exports === qn ? vt.Buffer : void 0, Xn = (Yn ? Yn.isBuffer : void 0) || Kn, Zn = "[object Arguments]", Qn = "[object Array]", $n = "[object Boolean]", er = "[object Date]", tr = "[object Error]", nr = "[object Function]", rr = "[object Map]", ir = "[object Number]", ar = "[object Object]", or = "[object RegExp]", sr = "[object Set]", cr = "[object String]", lr = "[object WeakMap]", ur = "[object ArrayBuffer]", dr = "[object DataView]", fr = "[object Float32Array]", pr = "[object Float64Array]", mr = "[object Int8Array]", hr = "[object Int16Array]", gr = "[object Int32Array]", _r = "[object Uint8Array]", vr = "[object Uint8ClampedArray]", yr = "[object Uint16Array]", br = "[object Uint32Array]", E = {};
E[fr] = E[pr] = E[mr] = E[hr] = E[gr] = E[_r] = E[vr] = E[yr] = E[br] = !0, E[Zn] = E[Qn] = E[ur] = E[$n] = E[dr] = E[er] = E[tr] = E[nr] = E[rr] = E[ir] = E[ar] = E[or] = E[sr] = E[cr] = E[lr] = !1;
function xr(e) {
	return jt(e) && Nn(e.length) && !!E[At(e)];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseUnary.js
function Sr(e) {
	return function(t) {
		return e(t);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nodeUtil.js
var Cr = typeof exports == "object" && exports && !exports.nodeType && exports, wr = Cr && typeof module == "object" && module && !module.nodeType && module, Tr = wr && wr.exports === Cr && gt.process, Er = function() {
	try {
		return wr && wr.require && wr.require("util").types || Tr && Tr.binding && Tr.binding("util");
	} catch {}
}(), Dr = Er && Er.isTypedArray, Or = Dr ? Sr(Dr) : xr, kr = Object.prototype.hasOwnProperty;
function Ar(e, t) {
	var n = T(e), r = !n && Gn(e), i = !n && !r && Xn(e), a = !n && !r && !i && Or(e), o = n || r || i || a, s = o ? zn(e.length, String) : [], c = s.length;
	for (var l in e) (t || kr.call(e, l)) && !(o && (l == "length" || i && (l == "offset" || l == "parent") || a && (l == "buffer" || l == "byteLength" || l == "byteOffset") || Cn(l, c))) && s.push(l);
	return s;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_overArg.js
function jr(e, t) {
	return function(n) {
		return e(t(n));
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeys.js
var Mr = jr(Object.keys, Object), Nr = Object.prototype.hasOwnProperty;
function Pr(e) {
	if (!Rn(e)) return Mr(e);
	var t = [];
	for (var n in Object(e)) Nr.call(e, n) && n != "constructor" && t.push(n);
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keys.js
function Fr(e) {
	return Pn(e) ? Ar(e) : Pr(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeKeysIn.js
function Ir(e) {
	var t = [];
	if (e != null) for (var n in Object(e)) t.push(n);
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseKeysIn.js
var Lr = Object.prototype.hasOwnProperty;
function Rr(e) {
	if (!zt(e)) return Ir(e);
	var t = Rn(e), n = [];
	for (var r in e) (r != "constructor" || !t && Lr.call(e, r)) && n.push(r);
	return n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/keysIn.js
function zr(e) {
	return Pn(e) ? Ar(e, !0) : Rr(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKey.js
var Br = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Vr = /^\w*$/;
function Hr(e, t) {
	if (T(e)) return !1;
	var n = typeof e;
	return n == "number" || n == "symbol" || n == "boolean" || e == null || Nt(e) ? !0 : Vr.test(e) || !Br.test(e) || t != null && e in Object(t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_nativeCreate.js
var Ur = sn(Object, "create");
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashClear.js
function Wr() {
	this.__data__ = Ur ? Ur(null) : {}, this.size = 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashDelete.js
function Gr(e) {
	var t = this.has(e) && delete this.__data__[e];
	return this.size -= +!!t, t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashGet.js
var Kr = "__lodash_hash_undefined__", qr = Object.prototype.hasOwnProperty;
function Jr(e) {
	var t = this.__data__;
	if (Ur) {
		var n = t[e];
		return n === Kr ? void 0 : n;
	}
	return qr.call(t, e) ? t[e] : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashHas.js
var Yr = Object.prototype.hasOwnProperty;
function Xr(e) {
	var t = this.__data__;
	return Ur ? t[e] !== void 0 : Yr.call(t, e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hashSet.js
var Zr = "__lodash_hash_undefined__";
function Qr(e, t) {
	var n = this.__data__;
	return this.size += +!this.has(e), n[e] = Ur && t === void 0 ? Zr : t, this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Hash.js
function $r(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
$r.prototype.clear = Wr, $r.prototype.delete = Gr, $r.prototype.get = Jr, $r.prototype.has = Xr, $r.prototype.set = Qr;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheClear.js
function ei() {
	this.__data__ = [], this.size = 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assocIndexOf.js
function ti(e, t) {
	for (var n = e.length; n--;) if (Tn(e[n][0], t)) return n;
	return -1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheDelete.js
var ni = Array.prototype.splice;
function ri(e) {
	var t = this.__data__, n = ti(t, e);
	return n < 0 ? !1 : (n == t.length - 1 ? t.pop() : ni.call(t, n, 1), --this.size, !0);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheGet.js
function ii(e) {
	var t = this.__data__, n = ti(t, e);
	return n < 0 ? void 0 : t[n][1];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheHas.js
function ai(e) {
	return ti(this.__data__, e) > -1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_listCacheSet.js
function oi(e, t) {
	var n = this.__data__, r = ti(n, e);
	return r < 0 ? (++this.size, n.push([e, t])) : n[r][1] = t, this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_ListCache.js
function si(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
si.prototype.clear = ei, si.prototype.delete = ri, si.prototype.get = ii, si.prototype.has = ai, si.prototype.set = oi;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Map.js
var ci = sn(vt, "Map");
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheClear.js
function li() {
	this.size = 0, this.__data__ = {
		hash: new $r(),
		map: new (ci || si)(),
		string: new $r()
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isKeyable.js
function ui(e) {
	var t = typeof e;
	return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMapData.js
function di(e, t) {
	var n = e.__data__;
	return ui(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheDelete.js
function fi(e) {
	var t = di(this, e).delete(e);
	return this.size -= +!!t, t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheGet.js
function pi(e) {
	return di(this, e).get(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheHas.js
function mi(e) {
	return di(this, e).has(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapCacheSet.js
function hi(e, t) {
	var n = di(this, e), r = n.size;
	return n.set(e, t), this.size += n.size == r ? 0 : 1, this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_MapCache.js
function gi(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.clear(); ++t < n;) {
		var r = e[t];
		this.set(r[0], r[1]);
	}
}
gi.prototype.clear = li, gi.prototype.delete = fi, gi.prototype.get = pi, gi.prototype.has = mi, gi.prototype.set = hi;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/memoize.js
var _i = "Expected a function";
function vi(e, t) {
	if (typeof e != "function" || t != null && typeof t != "function") throw TypeError(_i);
	var n = function() {
		var r = arguments, i = t ? t.apply(this, r) : r[0], a = n.cache;
		if (a.has(i)) return a.get(i);
		var o = e.apply(this, r);
		return n.cache = a.set(i, o) || a, o;
	};
	return n.cache = new (vi.Cache || gi)(), n;
}
vi.Cache = gi;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_memoizeCapped.js
var yi = 500;
function bi(e) {
	var t = vi(e, function(e) {
		return n.size === yi && n.clear(), e;
	}), n = t.cache;
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stringToPath.js
var xi = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Si = /\\(\\)?/g, Ci = bi(function(e) {
	var t = [];
	return e.charCodeAt(0) === 46 && t.push(""), e.replace(xi, function(e, n, r, i) {
		t.push(r ? i.replace(Si, "$1") : n || e);
	}), t;
});
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toString.js
function wi(e) {
	return e == null ? "" : Rt(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_castPath.js
function Ti(e, t) {
	return T(e) ? e : Hr(e, t) ? [e] : Ci(wi(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_toKey.js
var Ei = 1 / 0;
function Di(e) {
	if (typeof e == "string" || Nt(e)) return e;
	var t = e + "";
	return t == "0" && 1 / e == -Ei ? "-0" : t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGet.js
function Oi(e, t) {
	t = Ti(t, e);
	for (var n = 0, r = t.length; e != null && n < r;) e = e[Di(t[n++])];
	return n && n == r ? e : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/get.js
function ki(e, t, n) {
	var r = e == null ? void 0 : Oi(e, t);
	return r === void 0 ? n : r;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayPush.js
function Ai(e, t) {
	for (var n = -1, r = t.length, i = e.length; ++n < r;) e[i + n] = t[n];
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isFlattenable.js
var ji = yt ? yt.isConcatSpreadable : void 0;
function Mi(e) {
	return T(e) || Gn(e) || !!(ji && e && e[ji]);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseFlatten.js
function Ni(e, t, n, r, i) {
	var a = -1, o = e.length;
	for (n ||= Mi, i ||= []; ++a < o;) {
		var s = e[a];
		t > 0 && n(s) ? t > 1 ? Ni(s, t - 1, n, r, i) : Ai(i, s) : r || (i[i.length] = s);
	}
	return i;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/flatten.js
function Pi(e) {
	return e != null && e.length ? Ni(e, 1) : [];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_flatRest.js
function Fi(e) {
	return yn(An(e, void 0, Pi), e + "");
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getPrototype.js
var Ii = jr(Object.getPrototypeOf, Object), Li = "[object Object]", Ri = Function.prototype, zi = Object.prototype, Bi = Ri.toString, Vi = zi.hasOwnProperty, Hi = Bi.call(Object);
function Ui(e) {
	if (!jt(e) || At(e) != Li) return !1;
	var t = Ii(e);
	if (t === null) return !0;
	var n = Vi.call(t, "constructor") && t.constructor;
	return typeof n == "function" && n instanceof n && Bi.call(n) == Hi;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackClear.js
function Wi() {
	this.__data__ = new si(), this.size = 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackDelete.js
function Gi(e) {
	var t = this.__data__, n = t.delete(e);
	return this.size = t.size, n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackGet.js
function Ki(e) {
	return this.__data__.get(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackHas.js
function qi(e) {
	return this.__data__.has(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_stackSet.js
var Ji = 200;
function Yi(e, t) {
	var n = this.__data__;
	if (n instanceof si) {
		var r = n.__data__;
		if (!ci || r.length < Ji - 1) return r.push([e, t]), this.size = ++n.size, this;
		n = this.__data__ = new gi(r);
	}
	return n.set(e, t), this.size = n.size, this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Stack.js
function Xi(e) {
	var t = this.__data__ = new si(e);
	this.size = t.size;
}
Xi.prototype.clear = Wi, Xi.prototype.delete = Gi, Xi.prototype.get = Ki, Xi.prototype.has = qi, Xi.prototype.set = Yi;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssign.js
function Zi(e, t) {
	return e && On(t, Fr(t), e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseAssignIn.js
function Qi(e, t) {
	return e && On(t, zr(t), e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneBuffer.js
var $i = typeof exports == "object" && exports && !exports.nodeType && exports, ea = $i && typeof module == "object" && module && !module.nodeType && module, ta = ea && ea.exports === $i ? vt.Buffer : void 0, na = ta ? ta.allocUnsafe : void 0;
function ra(e, t) {
	if (t) return e.slice();
	var n = e.length, r = na ? na(n) : new e.constructor(n);
	return e.copy(r), r;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arrayFilter.js
function ia(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
		var o = e[n];
		t(o, n, e) && (a[i++] = o);
	}
	return a;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/stubArray.js
function aa() {
	return [];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbols.js
var oa = Object.prototype.propertyIsEnumerable, sa = Object.getOwnPropertySymbols, ca = sa ? function(e) {
	return e == null ? [] : (e = Object(e), ia(sa(e), function(t) {
		return oa.call(e, t);
	}));
} : aa;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbols.js
function la(e, t) {
	return On(e, ca(e), t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getSymbolsIn.js
var ua = Object.getOwnPropertySymbols ? function(e) {
	for (var t = []; e;) Ai(t, ca(e)), e = Ii(e);
	return t;
} : aa;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_copySymbolsIn.js
function da(e, t) {
	return On(e, ua(e), t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGetAllKeys.js
function fa(e, t, n) {
	var r = t(e);
	return T(e) ? r : Ai(r, n(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeys.js
function pa(e) {
	return fa(e, Fr, ca);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getAllKeysIn.js
function ma(e) {
	return fa(e, zr, ua);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_DataView.js
var ha = sn(vt, "DataView"), ga = sn(vt, "Promise"), _a = sn(vt, "Set"), va = "[object Map]", ya = "[object Object]", ba = "[object Promise]", xa = "[object Set]", Sa = "[object WeakMap]", Ca = "[object DataView]", wa = Xt(ha), Ta = Xt(ci), Ea = Xt(ga), Da = Xt(_a), Oa = Xt(cn), ka = At;
(ha && ka(new ha(/* @__PURE__ */ new ArrayBuffer(1))) != Ca || ci && ka(new ci()) != va || ga && ka(ga.resolve()) != ba || _a && ka(new _a()) != xa || cn && ka(new cn()) != Sa) && (ka = function(e) {
	var t = At(e), n = t == ya ? e.constructor : void 0, r = n ? Xt(n) : "";
	if (r) switch (r) {
		case wa: return Ca;
		case Ta: return va;
		case Ea: return ba;
		case Da: return xa;
		case Oa: return Sa;
	}
	return t;
});
var Aa = ka, ja = Object.prototype.hasOwnProperty;
function Ma(e) {
	var t = e.length, n = new e.constructor(t);
	return t && typeof e[0] == "string" && ja.call(e, "index") && (n.index = e.index, n.input = e.input), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_Uint8Array.js
var Na = vt.Uint8Array;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneArrayBuffer.js
function Pa(e) {
	var t = new e.constructor(e.byteLength);
	return new Na(t).set(new Na(e)), t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneDataView.js
function Fa(e, t) {
	var n = t ? Pa(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.byteLength);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneRegExp.js
var Ia = /\w*$/;
function La(e) {
	var t = new e.constructor(e.source, Ia.exec(e));
	return t.lastIndex = e.lastIndex, t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneSymbol.js
var Ra = yt ? yt.prototype : void 0, za = Ra ? Ra.valueOf : void 0;
function Ba(e) {
	return za ? Object(za.call(e)) : {};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cloneTypedArray.js
function Va(e, t) {
	var n = t ? Pa(e.buffer) : e.buffer;
	return new e.constructor(n, e.byteOffset, e.length);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneByTag.js
var Ha = "[object Boolean]", Ua = "[object Date]", Wa = "[object Map]", Ga = "[object Number]", Ka = "[object RegExp]", qa = "[object Set]", Ja = "[object String]", Ya = "[object Symbol]", Xa = "[object ArrayBuffer]", Za = "[object DataView]", Qa = "[object Float32Array]", $a = "[object Float64Array]", eo = "[object Int8Array]", to = "[object Int16Array]", no = "[object Int32Array]", ro = "[object Uint8Array]", io = "[object Uint8ClampedArray]", ao = "[object Uint16Array]", oo = "[object Uint32Array]";
function so(e, t, n) {
	var r = e.constructor;
	switch (t) {
		case Xa: return Pa(e);
		case Ha:
		case Ua: return new r(+e);
		case Za: return Fa(e, n);
		case Qa:
		case $a:
		case eo:
		case to:
		case no:
		case ro:
		case io:
		case ao:
		case oo: return Va(e, n);
		case Wa: return new r();
		case Ga:
		case Ja: return new r(e);
		case Ka: return La(e);
		case qa: return new r();
		case Ya: return Ba(e);
	}
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_initCloneObject.js
function co(e) {
	return typeof e.constructor == "function" && !Rn(e) ? un(Ii(e)) : {};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMap.js
var lo = "[object Map]";
function uo(e) {
	return jt(e) && Aa(e) == lo;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isMap.js
var fo = Er && Er.isMap, po = fo ? Sr(fo) : uo, mo = "[object Set]";
function ho(e) {
	return jt(e) && Aa(e) == mo;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isSet.js
var go = Er && Er.isSet, _o = go ? Sr(go) : ho, vo = 1, yo = 2, bo = 4, xo = "[object Arguments]", So = "[object Array]", Co = "[object Boolean]", wo = "[object Date]", To = "[object Error]", Eo = "[object Function]", Do = "[object GeneratorFunction]", Oo = "[object Map]", ko = "[object Number]", Ao = "[object Object]", jo = "[object RegExp]", Mo = "[object Set]", No = "[object String]", Po = "[object Symbol]", Fo = "[object WeakMap]", Io = "[object ArrayBuffer]", Lo = "[object DataView]", Ro = "[object Float32Array]", zo = "[object Float64Array]", Bo = "[object Int8Array]", Vo = "[object Int16Array]", Ho = "[object Int32Array]", Uo = "[object Uint8Array]", Wo = "[object Uint8ClampedArray]", Go = "[object Uint16Array]", Ko = "[object Uint32Array]", D = {};
D[xo] = D[So] = D[Io] = D[Lo] = D[Co] = D[wo] = D[Ro] = D[zo] = D[Bo] = D[Vo] = D[Ho] = D[Oo] = D[ko] = D[Ao] = D[jo] = D[Mo] = D[No] = D[Po] = D[Uo] = D[Wo] = D[Go] = D[Ko] = !0, D[To] = D[Eo] = D[Fo] = !1;
function qo(e, t, n, r, i, a) {
	var o, s = t & vo, c = t & yo, l = t & bo;
	if (n && (o = i ? n(e, r, i, a) : n(e)), o !== void 0) return o;
	if (!zt(e)) return e;
	var u = T(e);
	if (u) {
		if (o = Ma(e), !s) return fn(e, o);
	} else {
		var d = Aa(e), f = d == Eo || d == Do;
		if (Xn(e)) return ra(e, s);
		if (d == Ao || d == xo || f && !i) {
			if (o = c || f ? {} : co(e), !s) return c ? da(e, Qi(o, e)) : la(e, Zi(o, e));
		} else {
			if (!D[d]) return i ? e : {};
			o = so(e, d, s);
		}
	}
	a ||= new Xi();
	var p = a.get(e);
	if (p) return p;
	a.set(e, o), _o(e) ? e.forEach(function(r) {
		o.add(qo(r, t, n, r, e, a));
	}) : po(e) && e.forEach(function(r, i) {
		o.set(i, qo(r, t, n, i, e, a));
	});
	var m = u ? void 0 : (l ? c ? ma : pa : c ? zr : Fr)(e);
	return bn(m || e, function(r, i) {
		m && (i = r, r = e[i]), Dn(o, i, qo(r, t, n, i, e, a));
	}), o;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/cloneDeep.js
var Jo = 1, Yo = 4;
function Xo(e) {
	return qo(e, Jo | Yo);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setCacheAdd.js
var Zo = "__lodash_hash_undefined__";
function Qo(e) {
	return this.__data__.set(e, Zo), this;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setCacheHas.js
function $o(e) {
	return this.__data__.has(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_SetCache.js
function es(e) {
	var t = -1, n = e == null ? 0 : e.length;
	for (this.__data__ = new gi(); ++t < n;) this.add(e[t]);
}
es.prototype.add = es.prototype.push = Qo, es.prototype.has = $o;
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_arraySome.js
function ts(e, t) {
	for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) if (t(e[n], n, e)) return !0;
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_cacheHas.js
function ns(e, t) {
	return e.has(t);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalArrays.js
var rs = 1, is = 2;
function as(e, t, n, r, i, a) {
	var o = n & rs, s = e.length, c = t.length;
	if (s != c && !(o && c > s)) return !1;
	var l = a.get(e), u = a.get(t);
	if (l && u) return l == t && u == e;
	var d = -1, f = !0, p = n & is ? new es() : void 0;
	for (a.set(e, t), a.set(t, e); ++d < s;) {
		var m = e[d], h = t[d];
		if (r) var g = o ? r(h, m, d, t, e, a) : r(m, h, d, e, t, a);
		if (g !== void 0) {
			if (g) continue;
			f = !1;
			break;
		}
		if (p) {
			if (!ts(t, function(e, t) {
				if (!ns(p, t) && (m === e || i(m, e, n, r, a))) return p.push(t);
			})) {
				f = !1;
				break;
			}
		} else if (!(m === h || i(m, h, n, r, a))) {
			f = !1;
			break;
		}
	}
	return a.delete(e), a.delete(t), f;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_mapToArray.js
function os(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e, r) {
		n[++t] = [r, e];
	}), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_setToArray.js
function ss(e) {
	var t = -1, n = Array(e.size);
	return e.forEach(function(e) {
		n[++t] = e;
	}), n;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalByTag.js
var cs = 1, ls = 2, us = "[object Boolean]", ds = "[object Date]", fs = "[object Error]", ps = "[object Map]", ms = "[object Number]", hs = "[object RegExp]", gs = "[object Set]", _s = "[object String]", vs = "[object Symbol]", ys = "[object ArrayBuffer]", bs = "[object DataView]", xs = yt ? yt.prototype : void 0, Ss = xs ? xs.valueOf : void 0;
function Cs(e, t, n, r, i, a, o) {
	switch (n) {
		case bs:
			if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
			e = e.buffer, t = t.buffer;
		case ys: return !(e.byteLength != t.byteLength || !a(new Na(e), new Na(t)));
		case us:
		case ds:
		case ms: return Tn(+e, +t);
		case fs: return e.name == t.name && e.message == t.message;
		case hs:
		case _s: return e == t + "";
		case ps: var s = os;
		case gs:
			var c = r & cs;
			if (s ||= ss, e.size != t.size && !c) return !1;
			var l = o.get(e);
			if (l) return l == t;
			r |= ls, o.set(e, t);
			var u = as(s(e), s(t), r, i, a, o);
			return o.delete(e), u;
		case vs: if (Ss) return Ss.call(e) == Ss.call(t);
	}
	return !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_equalObjects.js
var ws = 1, Ts = Object.prototype.hasOwnProperty;
function Es(e, t, n, r, i, a) {
	var o = n & ws, s = pa(e), c = s.length;
	if (c != pa(t).length && !o) return !1;
	for (var l = c; l--;) {
		var u = s[l];
		if (!(o ? u in t : Ts.call(t, u))) return !1;
	}
	var d = a.get(e), f = a.get(t);
	if (d && f) return d == t && f == e;
	var p = !0;
	a.set(e, t), a.set(t, e);
	for (var m = o; ++l < c;) {
		u = s[l];
		var h = e[u], g = t[u];
		if (r) var _ = o ? r(g, h, u, t, e, a) : r(h, g, u, e, t, a);
		if (!(_ === void 0 ? h === g || i(h, g, n, r, a) : _)) {
			p = !1;
			break;
		}
		m ||= u == "constructor";
	}
	if (p && !m) {
		var v = e.constructor, y = t.constructor;
		v != y && "constructor" in e && "constructor" in t && !(typeof v == "function" && v instanceof v && typeof y == "function" && y instanceof y) && (p = !1);
	}
	return a.delete(e), a.delete(t), p;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsEqualDeep.js
var Ds = 1, Os = "[object Arguments]", ks = "[object Array]", As = "[object Object]", js = Object.prototype.hasOwnProperty;
function Ms(e, t, n, r, i, a) {
	var o = T(e), s = T(t), c = o ? ks : Aa(e), l = s ? ks : Aa(t);
	c = c == Os ? As : c, l = l == Os ? As : l;
	var u = c == As, d = l == As, f = c == l;
	if (f && Xn(e)) {
		if (!Xn(t)) return !1;
		o = !0, u = !1;
	}
	if (f && !u) return a ||= new Xi(), o || Or(e) ? as(e, t, n, r, i, a) : Cs(e, t, c, n, r, i, a);
	if (!(n & Ds)) {
		var p = u && js.call(e, "__wrapped__"), m = d && js.call(t, "__wrapped__");
		if (p || m) {
			var h = p ? e.value() : e, g = m ? t.value() : t;
			return a ||= new Xi(), i(h, g, n, r, a);
		}
	}
	return f ? (a ||= new Xi(), Es(e, t, n, r, i, a)) : !1;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsEqual.js
function Ns(e, t, n, r, i) {
	return e === t ? !0 : e == null || t == null || !jt(e) && !jt(t) ? e !== e && t !== t : Ms(e, t, n, r, Ns, i);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIsMatch.js
var Ps = 1, Fs = 2;
function Is(e, t, n, r) {
	var i = n.length, a = i, o = !r;
	if (e == null) return !a;
	for (e = Object(e); i--;) {
		var s = n[i];
		if (o && s[2] ? s[1] !== e[s[0]] : !(s[0] in e)) return !1;
	}
	for (; ++i < a;) {
		s = n[i];
		var c = s[0], l = e[c], u = s[1];
		if (o && s[2]) {
			if (l === void 0 && !(c in e)) return !1;
		} else {
			var d = new Xi();
			if (r) var f = r(l, u, c, e, t, d);
			if (!(f === void 0 ? Ns(u, l, Ps | Fs, r, d) : f)) return !1;
		}
	}
	return !0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_isStrictComparable.js
function Ls(e) {
	return e === e && !zt(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_getMatchData.js
function Rs(e) {
	for (var t = Fr(e), n = t.length; n--;) {
		var r = t[n], i = e[r];
		t[n] = [
			r,
			i,
			Ls(i)
		];
	}
	return t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_matchesStrictComparable.js
function zs(e, t) {
	return function(n) {
		return n != null && n[e] === t && (t !== void 0 || e in Object(n));
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMatches.js
function Bs(e) {
	var t = Rs(e);
	return t.length == 1 && t[0][2] ? zs(t[0][0], t[0][1]) : function(n) {
		return n === e || Is(n, e, t);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseHasIn.js
function Vs(e, t) {
	return e != null && t in Object(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_hasPath.js
function Hs(e, t, n) {
	t = Ti(t, e);
	for (var r = -1, i = t.length, a = !1; ++r < i;) {
		var o = Di(t[r]);
		if (!(a = e != null && n(e, o))) break;
		e = e[o];
	}
	return a || ++r != i ? a : (i = e == null ? 0 : e.length, !!i && Nn(i) && Cn(o, i) && (T(e) || Gn(e)));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/hasIn.js
function Us(e, t) {
	return e != null && Hs(e, t, Vs);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMatchesProperty.js
var Ws = 1, Gs = 2;
function Ks(e, t) {
	return Hr(e) && Ls(t) ? zs(Di(e), t) : function(n) {
		var r = ki(n, e);
		return r === void 0 && r === t ? Us(n, e) : Ns(t, r, Ws | Gs);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseProperty.js
function qs(e) {
	return function(t) {
		return t?.[e];
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_basePropertyDeep.js
function Js(e) {
	return function(t) {
		return Oi(t, e);
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/property.js
function Ys(e) {
	return Hr(e) ? qs(Di(e)) : Js(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseIteratee.js
function Xs(e) {
	return typeof e == "function" ? e : e == null ? Bt : typeof e == "object" ? T(e) ? Ks(e[0], e[1]) : Bs(e) : Ys(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_createBaseFor.js
function Zs(e) {
	return function(t, n, r) {
		for (var i = -1, a = Object(t), o = r(t), s = o.length; s--;) {
			var c = o[e ? s : ++i];
			if (n(a[c], c, a) === !1) break;
		}
		return t;
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseFor.js
var Qs = Zs();
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseForOwn.js
function $s(e, t) {
	return e && Qs(e, t, Fr);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_createBaseEach.js
function ec(e, t) {
	return function(n, r) {
		if (n == null) return n;
		if (!Pn(n)) return e(n, r);
		for (var i = n.length, a = t ? i : -1, o = Object(n); (t ? a-- : ++a < i) && r(o[a], a, o) !== !1;);
		return n;
	};
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseEach.js
var tc = ec($s);
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_assignMergeValue.js
function nc(e, t, n) {
	(n !== void 0 && !Tn(e[t], n) || n === void 0 && !(t in e)) && wn(e, t, n);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/isArrayLikeObject.js
function rc(e) {
	return jt(e) && Pn(e);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_safeGet.js
function ic(e, t) {
	if ((t !== "constructor" || typeof e[t] != "function") && t != "__proto__") return e[t];
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/toPlainObject.js
function ac(e) {
	return On(e, zr(e));
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMergeDeep.js
function oc(e, t, n, r, i, a, o) {
	var s = ic(e, n), c = ic(t, n), l = o.get(c);
	if (l) nc(e, n, l);
	else {
		var u = a ? a(s, c, n + "", e, t, o) : void 0, d = u === void 0;
		if (d) {
			var f = T(c), p = !f && Xn(c), m = !f && !p && Or(c);
			u = c, f || p || m ? T(s) ? u = s : rc(s) ? u = fn(s) : p ? (d = !1, u = ra(c, !0)) : m ? (d = !1, u = Va(c, !0)) : u = [] : Ui(c) || Gn(c) ? (u = s, Gn(s) ? u = ac(s) : (!zt(s) || Gt(s)) && (u = co(c))) : d = !1;
		}
		d && (o.set(c, u), i(u, c, r, a, o), o.delete(c)), nc(e, n, u);
	}
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMerge.js
function sc(e, t, n, r, i) {
	e !== t && Qs(t, function(a, o) {
		if (i ||= new Xi(), zt(a)) oc(e, t, o, n, sc, r, i);
		else {
			var s = r ? r(ic(e, o), a, o + "", e, t, i) : void 0;
			s === void 0 && (s = a), nc(e, o, s);
		}
	}, zr);
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseMap.js
function cc(e, t) {
	var n = -1, r = Pn(e) ? Array(e.length) : [];
	return tc(e, function(e, i, a) {
		r[++n] = t(e, i, a);
	}), r;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseGt.js
function lc(e, t) {
	return e > t;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseExtremum.js
function uc(e, t, n) {
	for (var r = -1, i = e.length; ++r < i;) {
		var a = e[r], o = t(a);
		if (o != null && (s === void 0 ? o === o && !Nt(o) : n(o, s))) var s = o, c = a;
	}
	return c;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/maxBy.js
function dc(e, t) {
	return e && e.length ? uc(e, Xs(t, 2), lc) : void 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/merge.js
var fc = In(function(e, t, n) {
	sc(e, t, n);
});
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseSet.js
function pc(e, t, n, r) {
	if (!zt(e)) return e;
	t = Ti(t, e);
	for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a;) {
		var c = Di(t[i]), l = n;
		if (c === "__proto__" || c === "constructor" || c === "prototype") return e;
		if (i != o) {
			var u = s[c];
			l = r ? r(u, c, s) : void 0, l === void 0 && (l = zt(u) ? u : Cn(t[i + 1]) ? [] : {});
		}
		Dn(s, c, l), s = s[c];
	}
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_basePickBy.js
function mc(e, t, n) {
	for (var r = -1, i = t.length, a = {}; ++r < i;) {
		var o = t[r], s = Oi(e, o);
		n(s, o) && pc(a, Ti(o, e), s);
	}
	return a;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseSortBy.js
function hc(e, t) {
	var n = e.length;
	for (e.sort(t); n--;) e[n] = e[n].value;
	return e;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_compareAscending.js
function gc(e, t) {
	if (e !== t) {
		var n = e !== void 0, r = e === null, i = e === e, a = Nt(e), o = t !== void 0, s = t === null, c = t === t, l = Nt(t);
		if (!s && !l && !a && e > t || a && o && c && !s && !l || r && o && c || !n && c || !i) return 1;
		if (!r && !a && !l && e < t || l && n && i && !r && !a || s && n && i || !o && i || !c) return -1;
	}
	return 0;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_compareMultiple.js
function _c(e, t, n) {
	for (var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length; ++r < o;) {
		var c = gc(i[r], a[r]);
		if (c) return r >= s ? c : c * (n[r] == "desc" ? -1 : 1);
	}
	return e.index - t.index;
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_baseOrderBy.js
function vc(e, t, n) {
	t = t.length ? Pt(t, function(e) {
		return T(e) ? function(t) {
			return Oi(t, e.length === 1 ? e[0] : e);
		} : e;
	}) : [Bt];
	var r = -1;
	return t = Pt(t, Sr(Xs)), hc(cc(e, function(e, n, i) {
		return {
			criteria: Pt(t, function(t) {
				return t(e);
			}),
			index: ++r,
			value: e
		};
	}), function(e, t) {
		return _c(e, t, n);
	});
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/_basePick.js
function yc(e, t) {
	return mc(e, t, function(t, n) {
		return Us(e, n);
	});
}
// ../../node_modules/.pnpm/lodash-es@4.18.1/node_modules/lodash-es/pick.js
var bc = Fi(function(e, t) {
	return e == null ? {} : yc(e, t);
}), xc = jn(function(e, t) {
	if (e == null) return [];
	var n = t.length;
	return n > 1 && Fn(e, t[0], t[1]) ? t = [] : n > 2 && Fn(t[0], t[1], t[2]) && (t = [t[0]]), vc(e, Ni(t, 1), []);
}), Sc = { value: () => {} };
function Cc() {
	for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
		if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r)) throw Error("illegal type: " + r);
		n[r] = [];
	}
	return new wc(n);
}
function wc(e) {
	this._ = e;
}
function Tc(e, t) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var n = "", r = e.indexOf(".");
		if (r >= 0 && (n = e.slice(r + 1), e = e.slice(0, r)), e && !t.hasOwnProperty(e)) throw Error("unknown type: " + e);
		return {
			type: e,
			name: n
		};
	});
}
wc.prototype = Cc.prototype = {
	constructor: wc,
	on: function(e, t) {
		var n = this._, r = Tc(e + "", n), i, a = -1, o = r.length;
		if (arguments.length < 2) {
			for (; ++a < o;) if ((i = (e = r[a]).type) && (i = Ec(n[i], e.name))) return i;
		} else {
			if (t != null && typeof t != "function") throw Error("invalid callback: " + t);
			for (; ++a < o;) if (i = (e = r[a]).type) n[i] = Dc(n[i], e.name, t);
			else if (t == null) for (i in n) n[i] = Dc(n[i], e.name, null);
			return this;
		}
	},
	copy: function() {
		var e = {}, t = this._;
		for (var n in t) e[n] = t[n].slice();
		return new wc(e);
	},
	call: function(e, t) {
		if ((i = arguments.length - 2) > 0) for (var n = Array(i), r = 0, i, a; r < i; ++r) n[r] = arguments[r + 2];
		if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
		for (a = this._[e], r = 0, i = a.length; r < i; ++r) a[r].value.apply(t, n);
	},
	apply: function(e, t, n) {
		if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
		for (var r = this._[e], i = 0, a = r.length; i < a; ++i) r[i].value.apply(t, n);
	}
};
function Ec(e, t) {
	for (var n = 0, r = e.length, i; n < r; ++n) if ((i = e[n]).name === t) return i.value;
}
function Dc(e, t, n) {
	for (var r = 0, i = e.length; r < i; ++r) if (e[r].name === t) {
		e[r] = Sc, e = e.slice(0, r).concat(e.slice(r + 1));
		break;
	}
	return n != null && e.push({
		name: t,
		value: n
	}), e;
}
var Oc = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: "http://www.w3.org/1999/xhtml",
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/namespace.js
function kc(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Oc.hasOwnProperty(t) ? {
		space: Oc[t],
		local: e
	} : e;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/creator.js
function Ac(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === "http://www.w3.org/1999/xhtml" && t.documentElement.namespaceURI === "http://www.w3.org/1999/xhtml" ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function jc(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function Mc(e) {
	var t = kc(e);
	return (t.local ? jc : Ac)(t);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selector.js
function Nc() {}
function Pc(e) {
	return e == null ? Nc : function() {
		return this.querySelector(e);
	};
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/select.js
function Fc(e) {
	typeof e != "function" && (e = Pc(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
	return new O(r, this._parents);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/array.js
function Ic(e) {
	return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selectorAll.js
function Lc() {
	return [];
}
function Rc(e) {
	return e == null ? Lc : function() {
		return this.querySelectorAll(e);
	};
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectAll.js
function zc(e) {
	return function() {
		return Ic(e.apply(this, arguments));
	};
}
function Bc(e) {
	e = typeof e == "function" ? zc(e) : Rc(e);
	for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
	return new O(r, i);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/matcher.js
function Vc(e) {
	return function() {
		return this.matches(e);
	};
}
function Hc(e) {
	return function(t) {
		return t.matches(e);
	};
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectChild.js
var Uc = Array.prototype.find;
function Wc(e) {
	return function() {
		return Uc.call(this.children, e);
	};
}
function Gc() {
	return this.firstElementChild;
}
function Kc(e) {
	return this.select(e == null ? Gc : Wc(typeof e == "function" ? e : Hc(e)));
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/selectChildren.js
var qc = Array.prototype.filter;
function Jc() {
	return Array.from(this.children);
}
function Yc(e) {
	return function() {
		return qc.call(this.children, e);
	};
}
function Xc(e) {
	return this.selectAll(e == null ? Jc : Yc(typeof e == "function" ? e : Hc(e)));
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/filter.js
function Zc(e) {
	typeof e != "function" && (e = Vc(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new O(r, this._parents);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/sparse.js
function Qc(e) {
	return Array(e.length);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/enter.js
function $c() {
	return new O(this._enter || this._groups.map(Qc), this._parents);
}
function el(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
el.prototype = {
	constructor: el,
	appendChild: function(e) {
		return this._parent.insertBefore(e, this._next);
	},
	insertBefore: function(e, t) {
		return this._parent.insertBefore(e, t);
	},
	querySelector: function(e) {
		return this._parent.querySelector(e);
	},
	querySelectorAll: function(e) {
		return this._parent.querySelectorAll(e);
	}
};
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/constant.js
function tl(e) {
	return function() {
		return e;
	};
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/data.js
function nl(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new el(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function rl(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new el(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function il(e) {
	return e.__data__;
}
function al(e, t) {
	if (!arguments.length) return Array.from(this, il);
	var n = t ? rl : nl, r = this._parents, i = this._groups;
	typeof e != "function" && (e = tl(e));
	for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
		var u = r[l], d = i[l], f = d.length, p = ol(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
		n(u, d, h, g, c[l] = Array(f), p, t);
		for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
			for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
			y._next = b || null;
		}
	}
	return o = new O(o, r), o._enter = s, o._exit = c, o;
}
function ol(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/exit.js
function sl() {
	return new O(this._exit || this._groups.map(Qc), this._parents);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/join.js
function cl(e, t, n) {
	var r = this.enter(), i = this, a = this.exit();
	return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/merge.js
function ll(e) {
	for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new O(s, this._parents);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/order.js
function ul() {
	for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
	return this;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/sort.js
function dl(e) {
	e ||= fl;
	function t(t, n) {
		return t && n ? e(t.__data__, n.__data__) : !t - !n;
	}
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
		for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
		c.sort(t);
	}
	return new O(i, this._parents).order();
}
function fl(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/call.js
function pl() {
	var e = arguments[0];
	return arguments[0] = this, e.apply(null, arguments), this;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/nodes.js
function ml() {
	return Array.from(this);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/node.js
function hl() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
		var o = r[i];
		if (o) return o;
	}
	return null;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/size.js
function gl() {
	let e = 0;
	for (let t of this) ++e;
	return e;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/empty.js
function _l() {
	return !this.node();
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/each.js
function vl(e) {
	for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
	return this;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/attr.js
function yl(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function bl(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function xl(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function Sl(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function Cl(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function wl(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
function Tl(e, t) {
	var n = kc(e);
	if (arguments.length < 2) {
		var r = this.node();
		return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
	}
	return this.each((t == null ? n.local ? bl : yl : typeof t == "function" ? n.local ? wl : Cl : n.local ? Sl : xl)(n, t));
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/window.js
function El(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/style.js
function Dl(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function Ol(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function kl(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function Al(e, t, n) {
	return arguments.length > 1 ? this.each((t == null ? Dl : typeof t == "function" ? kl : Ol)(e, t, n ?? "")) : jl(this.node(), e);
}
function jl(e, t) {
	return e.style.getPropertyValue(t) || El(e).getComputedStyle(e, null).getPropertyValue(t);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/property.js
function Ml(e) {
	return function() {
		delete this[e];
	};
}
function Nl(e, t) {
	return function() {
		this[e] = t;
	};
}
function Pl(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
function Fl(e, t) {
	return arguments.length > 1 ? this.each((t == null ? Ml : typeof t == "function" ? Pl : Nl)(e, t)) : this.node()[e];
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/classed.js
function Il(e) {
	return e.trim().split(/^|\s+/);
}
function Ll(e) {
	return e.classList || new Rl(e);
}
function Rl(e) {
	this._node = e, this._names = Il(e.getAttribute("class") || "");
}
Rl.prototype = {
	add: function(e) {
		this._names.indexOf(e) < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
	},
	remove: function(e) {
		var t = this._names.indexOf(e);
		t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
	},
	contains: function(e) {
		return this._names.indexOf(e) >= 0;
	}
};
function zl(e, t) {
	for (var n = Ll(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function Bl(e, t) {
	for (var n = Ll(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function Vl(e) {
	return function() {
		zl(this, e);
	};
}
function Hl(e) {
	return function() {
		Bl(this, e);
	};
}
function Ul(e, t) {
	return function() {
		(t.apply(this, arguments) ? zl : Bl)(this, e);
	};
}
function Wl(e, t) {
	var n = Il(e + "");
	if (arguments.length < 2) {
		for (var r = Ll(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
		return !0;
	}
	return this.each((typeof t == "function" ? Ul : t ? Vl : Hl)(n, t));
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/text.js
function Gl() {
	this.textContent = "";
}
function Kl(e) {
	return function() {
		this.textContent = e;
	};
}
function ql(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
function Jl(e) {
	return arguments.length ? this.each(e == null ? Gl : (typeof e == "function" ? ql : Kl)(e)) : this.node().textContent;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/html.js
function Yl() {
	this.innerHTML = "";
}
function Xl(e) {
	return function() {
		this.innerHTML = e;
	};
}
function Zl(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
function Ql(e) {
	return arguments.length ? this.each(e == null ? Yl : (typeof e == "function" ? Zl : Xl)(e)) : this.node().innerHTML;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/raise.js
function $l() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function eu() {
	return this.each($l);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/lower.js
function tu() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function nu() {
	return this.each(tu);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/append.js
function ru(e) {
	var t = typeof e == "function" ? e : Mc(e);
	return this.select(function() {
		return this.appendChild(t.apply(this, arguments));
	});
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/insert.js
function iu() {
	return null;
}
function au(e, t) {
	var n = typeof e == "function" ? e : Mc(e), r = t == null ? iu : typeof t == "function" ? t : Pc(t);
	return this.select(function() {
		return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
	});
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/remove.js
function ou() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function su() {
	return this.each(ou);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/clone.js
function cu() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function lu() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function uu(e) {
	return this.select(e ? lu : cu);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/datum.js
function du(e) {
	return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/on.js
function fu(e) {
	return function(t) {
		e.call(this, t, this.__data__);
	};
}
function pu(e) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var t = "", n = e.indexOf(".");
		return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
			type: e,
			name: t
		};
	});
}
function mu(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function hu(e, t, n) {
	return function() {
		var r = this.__on, i, a = fu(t);
		if (r) {
			for (var o = 0, s = r.length; o < s; ++o) if ((i = r[o]).type === e.type && i.name === e.name) {
				this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = a, i.options = n), i.value = t;
				return;
			}
		}
		this.addEventListener(e.type, a, n), i = {
			type: e.type,
			name: e.name,
			value: t,
			listener: a,
			options: n
		}, r ? r.push(i) : this.__on = [i];
	};
}
function gu(e, t, n) {
	var r = pu(e + ""), i, a = r.length, o;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
		}
	} else {
		for (s = t ? hu : mu, i = 0; i < a; ++i) this.each(s(r[i], t, n));
		return this;
	}
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/dispatch.js
function _u(e, t, n) {
	var r = El(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function vu(e, t) {
	return function() {
		return _u(this, e, t);
	};
}
function yu(e, t) {
	return function() {
		return _u(this, e, t.apply(this, arguments));
	};
}
function bu(e, t) {
	return this.each((typeof t == "function" ? yu : vu)(e, t));
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/iterator.js
function* xu() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/selection/index.js
var Su = [null];
function O(e, t) {
	this._groups = e, this._parents = t;
}
function Cu() {
	return new O([[document.documentElement]], Su);
}
function wu() {
	return this;
}
O.prototype = Cu.prototype = {
	constructor: O,
	select: Fc,
	selectAll: Bc,
	selectChild: Kc,
	selectChildren: Xc,
	filter: Zc,
	data: al,
	enter: $c,
	exit: sl,
	join: cl,
	merge: ll,
	selection: wu,
	order: ul,
	sort: dl,
	call: pl,
	nodes: ml,
	node: hl,
	size: gl,
	empty: _l,
	each: vl,
	attr: Tl,
	style: Al,
	property: Fl,
	classed: Wl,
	text: Jl,
	html: Ql,
	raise: eu,
	lower: nu,
	append: ru,
	insert: au,
	remove: su,
	clone: uu,
	datum: du,
	on: gu,
	dispatch: bu,
	[Symbol.iterator]: xu
};
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/select.js
function Tu(e) {
	return typeof e == "string" ? new O([[document.querySelector(e)]], [document.documentElement]) : new O([[e]], Su);
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/sourceEvent.js
function Eu(e) {
	let t;
	for (; t = e.sourceEvent;) e = t;
	return e;
}
// ../../node_modules/.pnpm/d3-selection@3.0.0/node_modules/d3-selection/src/pointer.js
function Du(e, t) {
	if (e = Eu(e), t === void 0 && (t = e.currentTarget), t) {
		var n = t.ownerSVGElement || t;
		if (n.createSVGPoint) {
			var r = n.createSVGPoint();
			return r.x = e.clientX, r.y = e.clientY, r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
		}
		if (t.getBoundingClientRect) {
			var i = t.getBoundingClientRect();
			return [e.clientX - i.left - t.clientLeft, e.clientY - i.top - t.clientTop];
		}
	}
	return [e.pageX, e.pageY];
}
// ../../node_modules/.pnpm/d3-drag@3.0.1/node_modules/d3-drag/dist/d3-drag.mjs
var Ou = { passive: !1 }, ku = {
	capture: !0,
	passive: !1
};
function Au(e) {
	e.stopImmediatePropagation();
}
function ju(e) {
	e.preventDefault(), e.stopImmediatePropagation();
}
function Mu(e) {
	var t = e.document.documentElement, n = Tu(e).on("dragstart.drag", ju, ku);
	"onselectstart" in t ? n.on("selectstart.drag", ju, ku) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Nu(e, t) {
	var n = e.document.documentElement, r = Tu(e).on("dragstart.drag", null);
	t && (r.on("click.drag", ju, ku), setTimeout(function() {
		r.on("click.drag", null);
	}, 0)), "onselectstart" in n ? r.on("selectstart.drag", null) : (n.style.MozUserSelect = n.__noselect, delete n.__noselect);
}
var Pu = (e) => () => e;
function Fu(e, { sourceEvent: t, subject: n, target: r, identifier: i, active: a, x: o, y: s, dx: c, dy: l, dispatch: u }) {
	Object.defineProperties(this, {
		type: {
			value: e,
			enumerable: !0,
			configurable: !0
		},
		sourceEvent: {
			value: t,
			enumerable: !0,
			configurable: !0
		},
		subject: {
			value: n,
			enumerable: !0,
			configurable: !0
		},
		target: {
			value: r,
			enumerable: !0,
			configurable: !0
		},
		identifier: {
			value: i,
			enumerable: !0,
			configurable: !0
		},
		active: {
			value: a,
			enumerable: !0,
			configurable: !0
		},
		x: {
			value: o,
			enumerable: !0,
			configurable: !0
		},
		y: {
			value: s,
			enumerable: !0,
			configurable: !0
		},
		dx: {
			value: c,
			enumerable: !0,
			configurable: !0
		},
		dy: {
			value: l,
			enumerable: !0,
			configurable: !0
		},
		_: { value: u }
	});
}
Fu.prototype.on = function() {
	var e = this._.on.apply(this._, arguments);
	return e === this._ ? this : e;
};
function Iu(e) {
	return !e.ctrlKey && !e.button;
}
function Lu() {
	return this.parentNode;
}
function Ru(e, t) {
	return t ?? {
		x: e.x,
		y: e.y
	};
}
function zu() {
	return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Bu() {
	var e = Iu, t = Lu, n = Ru, r = zu, i = {}, a = Cc("start", "drag", "end"), o = 0, s, c, l, u, d = 0;
	function f(e) {
		e.on("mousedown.drag", p).filter(r).on("touchstart.drag", g).on("touchmove.drag", _, Ou).on("touchend.drag touchcancel.drag", v).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
	}
	function p(n, r) {
		if (!u && e.call(this, n, r)) {
			var i = y(this, t.call(this, n, r), n, r, "mouse");
			i && (Tu(n.view).on("mousemove.drag", m, ku).on("mouseup.drag", h, ku), Mu(n.view), Au(n), l = !1, s = n.clientX, c = n.clientY, i("start", n));
		}
	}
	function m(e) {
		if (ju(e), !l) {
			var t = e.clientX - s, n = e.clientY - c;
			l = t * t + n * n > d;
		}
		i.mouse("drag", e);
	}
	function h(e) {
		Tu(e.view).on("mousemove.drag mouseup.drag", null), Nu(e.view, l), ju(e), i.mouse("end", e);
	}
	function g(n, r) {
		if (e.call(this, n, r)) for (var i = n.changedTouches, a = t.call(this, n, r), o = i.length, s = 0, c; s < o; ++s) (c = y(this, a, n, r, i[s].identifier, i[s])) && (Au(n), c("start", n, i[s]));
	}
	function _(e) {
		for (var t = e.changedTouches, n = t.length, r = 0, a; r < n; ++r) (a = i[t[r].identifier]) && (ju(e), a("drag", e, t[r]));
	}
	function v(e) {
		var t = e.changedTouches, n = t.length, r, a;
		for (u && clearTimeout(u), u = setTimeout(function() {
			u = null;
		}, 500), r = 0; r < n; ++r) (a = i[t[r].identifier]) && (Au(e), a("end", e, t[r]));
	}
	function y(e, t, r, s, c, l) {
		var u = a.copy(), d = Du(l || r, t), p, m, h;
		if ((h = n.call(e, new Fu("beforestart", {
			sourceEvent: r,
			target: f,
			identifier: c,
			active: o,
			x: d[0],
			y: d[1],
			dx: 0,
			dy: 0,
			dispatch: u
		}), s)) != null) return p = h.x - d[0] || 0, m = h.y - d[1] || 0, function n(r, a, l) {
			var g = d, _;
			switch (r) {
				case "start":
					i[c] = n, _ = o++;
					break;
				case "end": delete i[c], --o;
				case "drag": d = Du(l || a, t), _ = o;
			}
			u.call(r, e, new Fu(r, {
				sourceEvent: a,
				subject: h,
				target: f,
				identifier: c,
				active: _,
				x: d[0] + p,
				y: d[1] + m,
				dx: d[0] - g[0],
				dy: d[1] - g[1],
				dispatch: u
			}), s);
		};
	}
	return f.filter = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : Pu(!!t), f) : e;
	}, f.container = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : Pu(e), f) : t;
	}, f.subject = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : Pu(e), f) : n;
	}, f.touchable = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : Pu(!!e), f) : r;
	}, f.on = function() {
		var e = a.on.apply(a, arguments);
		return e === a ? f : e;
	}, f.clickDistance = function(e) {
		return arguments.length ? (d = (e = +e) * e, f) : Math.sqrt(d);
	}, f;
}
// ../../node_modules/.pnpm/d3-selection@3.0.1/node_modules/d3-selection/dist/d3-selection.mjs
var Vu = "http://www.w3.org/1999/xhtml", Hu = {
	svg: "http://www.w3.org/2000/svg",
	xhtml: Vu,
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
};
function Uu(e) {
	var t = e += "", n = t.indexOf(":");
	return n >= 0 && (t = e.slice(0, n)) !== "xmlns" && (e = e.slice(n + 1)), Hu.hasOwnProperty(t) ? {
		space: Hu[t],
		local: e
	} : e;
}
function Wu(e) {
	return function() {
		var t = this.ownerDocument, n = this.namespaceURI;
		return n === Vu && t.documentElement.namespaceURI === Vu ? t.createElement(e) : t.createElementNS(n, e);
	};
}
function Gu(e) {
	return function() {
		return this.ownerDocument.createElementNS(e.space, e.local);
	};
}
function Ku(e) {
	var t = Uu(e);
	return (t.local ? Gu : Wu)(t);
}
function qu() {}
function Ju(e) {
	return e == null ? qu : function() {
		return this.querySelector(e);
	};
}
function Yu(e) {
	typeof e != "function" && (e = Ju(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = Array(o), c, l, u = 0; u < o; ++u) (c = a[u]) && (l = e.call(c, c.__data__, u, a)) && ("__data__" in c && (l.__data__ = c.__data__), s[u] = l);
	return new k(r, this._parents);
}
function Xu(e) {
	return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function Zu() {
	return [];
}
function Qu(e) {
	return e == null ? Zu : function() {
		return this.querySelectorAll(e);
	};
}
function $u(e) {
	return function() {
		return Xu(e.apply(this, arguments));
	};
}
function ed(e) {
	e = typeof e == "function" ? $u(e) : Qu(e);
	for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a) for (var o = t[a], s = o.length, c, l = 0; l < s; ++l) (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
	return new k(r, i);
}
function td(e) {
	return function() {
		return this.matches(e);
	};
}
function nd(e) {
	return function(t) {
		return t.matches(e);
	};
}
var rd = Array.prototype.find;
function id(e) {
	return function() {
		return rd.call(this.children, e);
	};
}
function ad() {
	return this.firstElementChild;
}
function od(e) {
	return this.select(e == null ? ad : id(typeof e == "function" ? e : nd(e)));
}
var sd = Array.prototype.filter;
function cd() {
	return Array.from(this.children);
}
function ld(e) {
	return function() {
		return sd.call(this.children, e);
	};
}
function ud(e) {
	return this.selectAll(e == null ? cd : ld(typeof e == "function" ? e : nd(e)));
}
function dd(e) {
	typeof e != "function" && (e = td(e));
	for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i) for (var a = t[i], o = a.length, s = r[i] = [], c, l = 0; l < o; ++l) (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
	return new k(r, this._parents);
}
function fd(e) {
	return Array(e.length);
}
function pd() {
	return new k(this._enter || this._groups.map(fd), this._parents);
}
function md(e, t) {
	this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
md.prototype = {
	constructor: md,
	appendChild: function(e) {
		return this._parent.insertBefore(e, this._next);
	},
	insertBefore: function(e, t) {
		return this._parent.insertBefore(e, t);
	},
	querySelector: function(e) {
		return this._parent.querySelector(e);
	},
	querySelectorAll: function(e) {
		return this._parent.querySelectorAll(e);
	}
};
function hd(e) {
	return function() {
		return e;
	};
}
function gd(e, t, n, r, i, a) {
	for (var o = 0, s, c = t.length, l = a.length; o < l; ++o) (s = t[o]) ? (s.__data__ = a[o], r[o] = s) : n[o] = new md(e, a[o]);
	for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function _d(e, t, n, r, i, a, o) {
	var s, c, l = /* @__PURE__ */ new Map(), u = t.length, d = a.length, f = Array(u), p;
	for (s = 0; s < u; ++s) (c = t[s]) && (f[s] = p = o.call(c, c.__data__, s, t) + "", l.has(p) ? i[s] = c : l.set(p, c));
	for (s = 0; s < d; ++s) p = o.call(e, a[s], s, a) + "", (c = l.get(p)) ? (r[s] = c, c.__data__ = a[s], l.delete(p)) : n[s] = new md(e, a[s]);
	for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function vd(e) {
	return e.__data__;
}
function yd(e, t) {
	if (!arguments.length) return Array.from(this, vd);
	var n = t ? _d : gd, r = this._parents, i = this._groups;
	typeof e != "function" && (e = hd(e));
	for (var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0; l < a; ++l) {
		var u = r[l], d = i[l], f = d.length, p = bd(e.call(u, u && u.__data__, l, r)), m = p.length, h = s[l] = Array(m), g = o[l] = Array(m);
		n(u, d, h, g, c[l] = Array(f), p, t);
		for (var _ = 0, v = 0, y, b; _ < m; ++_) if (y = h[_]) {
			for (_ >= v && (v = _ + 1); !(b = g[v]) && ++v < m;);
			y._next = b || null;
		}
	}
	return o = new k(o, r), o._enter = s, o._exit = c, o;
}
function bd(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function xd() {
	return new k(this._exit || this._groups.map(fd), this._parents);
}
function Sd(e, t, n) {
	var r = this.enter(), i = this, a = this.exit();
	return typeof e == "function" ? (r = e(r), r &&= r.selection()) : r = r.append(e + ""), t != null && (i = t(i), i &&= i.selection()), n == null ? a.remove() : n(a), r && i ? r.merge(i).order() : i;
}
function Cd(e) {
	for (var t = e.selection ? e.selection() : e, n = this._groups, r = t._groups, i = n.length, a = r.length, o = Math.min(i, a), s = Array(i), c = 0; c < o; ++c) for (var l = n[c], u = r[c], d = l.length, f = s[c] = Array(d), p, m = 0; m < d; ++m) (p = l[m] || u[m]) && (f[m] = p);
	for (; c < i; ++c) s[c] = n[c];
	return new k(s, this._parents);
}
function wd() {
	for (var e = this._groups, t = -1, n = e.length; ++t < n;) for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0;) (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
	return this;
}
function Td(e) {
	e ||= Ed;
	function t(t, n) {
		return t && n ? e(t.__data__, n.__data__) : !t - !n;
	}
	for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
		for (var o = n[a], s = o.length, c = i[a] = Array(s), l, u = 0; u < s; ++u) (l = o[u]) && (c[u] = l);
		c.sort(t);
	}
	return new k(i, this._parents).order();
}
function Ed(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Dd() {
	var e = arguments[0];
	return arguments[0] = this, e.apply(null, arguments), this;
}
function Od() {
	return Array.from(this);
}
function kd() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
		var o = r[i];
		if (o) return o;
	}
	return null;
}
function Ad() {
	let e = 0;
	for (let t of this) ++e;
	return e;
}
function jd() {
	return !this.node();
}
function Md(e) {
	for (var t = this._groups, n = 0, r = t.length; n < r; ++n) for (var i = t[n], a = 0, o = i.length, s; a < o; ++a) (s = i[a]) && e.call(s, s.__data__, a, i);
	return this;
}
function Nd(e) {
	return function() {
		this.removeAttribute(e);
	};
}
function Pd(e) {
	return function() {
		this.removeAttributeNS(e.space, e.local);
	};
}
function Fd(e, t) {
	return function() {
		this.setAttribute(e, t);
	};
}
function Id(e, t) {
	return function() {
		this.setAttributeNS(e.space, e.local, t);
	};
}
function Ld(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
	};
}
function Rd(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, n);
	};
}
function zd(e, t) {
	var n = Uu(e);
	if (arguments.length < 2) {
		var r = this.node();
		return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
	}
	return this.each((t == null ? n.local ? Pd : Nd : typeof t == "function" ? n.local ? Rd : Ld : n.local ? Id : Fd)(n, t));
}
function Bd(e) {
	return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function Vd(e) {
	return function() {
		this.style.removeProperty(e);
	};
}
function Hd(e, t, n) {
	return function() {
		this.style.setProperty(e, t, n);
	};
}
function Ud(e, t, n) {
	return function() {
		var r = t.apply(this, arguments);
		r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
	};
}
function Wd(e, t, n) {
	return arguments.length > 1 ? this.each((t == null ? Vd : typeof t == "function" ? Ud : Hd)(e, t, n ?? "")) : Gd(this.node(), e);
}
function Gd(e, t) {
	return e.style.getPropertyValue(t) || Bd(e).getComputedStyle(e, null).getPropertyValue(t);
}
function Kd(e) {
	return function() {
		delete this[e];
	};
}
function qd(e, t) {
	return function() {
		this[e] = t;
	};
}
function Jd(e, t) {
	return function() {
		var n = t.apply(this, arguments);
		n == null ? delete this[e] : this[e] = n;
	};
}
function Yd(e, t) {
	return arguments.length > 1 ? this.each((t == null ? Kd : typeof t == "function" ? Jd : qd)(e, t)) : this.node()[e];
}
function Xd(e) {
	return e.trim().split(/^|\s+/);
}
function Zd(e) {
	return e.classList || new Qd(e);
}
function Qd(e) {
	this._node = e, this._names = Xd(e.getAttribute("class") || "");
}
Qd.prototype = {
	add: function(e) {
		this._names.indexOf(e) < 0 && (this._names.push(e), this._node.setAttribute("class", this._names.join(" ")));
	},
	remove: function(e) {
		var t = this._names.indexOf(e);
		t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
	},
	contains: function(e) {
		return this._names.indexOf(e) >= 0;
	}
};
function $d(e, t) {
	for (var n = Zd(e), r = -1, i = t.length; ++r < i;) n.add(t[r]);
}
function ef(e, t) {
	for (var n = Zd(e), r = -1, i = t.length; ++r < i;) n.remove(t[r]);
}
function tf(e) {
	return function() {
		$d(this, e);
	};
}
function nf(e) {
	return function() {
		ef(this, e);
	};
}
function rf(e, t) {
	return function() {
		(t.apply(this, arguments) ? $d : ef)(this, e);
	};
}
function af(e, t) {
	var n = Xd(e + "");
	if (arguments.length < 2) {
		for (var r = Zd(this.node()), i = -1, a = n.length; ++i < a;) if (!r.contains(n[i])) return !1;
		return !0;
	}
	return this.each((typeof t == "function" ? rf : t ? tf : nf)(n, t));
}
function of() {
	this.textContent = "";
}
function sf(e) {
	return function() {
		this.textContent = e;
	};
}
function cf(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.textContent = t ?? "";
	};
}
function lf(e) {
	return arguments.length ? this.each(e == null ? of : (typeof e == "function" ? cf : sf)(e)) : this.node().textContent;
}
function uf() {
	this.innerHTML = "";
}
function df(e) {
	return function() {
		this.innerHTML = e;
	};
}
function ff(e) {
	return function() {
		var t = e.apply(this, arguments);
		this.innerHTML = t ?? "";
	};
}
function pf(e) {
	return arguments.length ? this.each(e == null ? uf : (typeof e == "function" ? ff : df)(e)) : this.node().innerHTML;
}
function mf() {
	this.nextSibling && this.parentNode.appendChild(this);
}
function hf() {
	return this.each(mf);
}
function gf() {
	this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function _f() {
	return this.each(gf);
}
function vf(e) {
	var t = typeof e == "function" ? e : Ku(e);
	return this.select(function() {
		return this.appendChild(t.apply(this, arguments));
	});
}
function yf() {
	return null;
}
function bf(e, t) {
	var n = typeof e == "function" ? e : Ku(e), r = t == null ? yf : typeof t == "function" ? t : Ju(t);
	return this.select(function() {
		return this.insertBefore(n.apply(this, arguments), r.apply(this, arguments) || null);
	});
}
function xf() {
	var e = this.parentNode;
	e && e.removeChild(this);
}
function Sf() {
	return this.each(xf);
}
function Cf() {
	var e = this.cloneNode(!1), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function wf() {
	var e = this.cloneNode(!0), t = this.parentNode;
	return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Tf(e) {
	return this.select(e ? wf : Cf);
}
function Ef(e) {
	return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function Df(e) {
	return function(t) {
		e.call(this, t, this.__data__);
	};
}
function Of(e) {
	return e.trim().split(/^|\s+/).map(function(e) {
		var t = "", n = e.indexOf(".");
		return n >= 0 && (t = e.slice(n + 1), e = e.slice(0, n)), {
			type: e,
			name: t
		};
	});
}
function kf(e) {
	return function() {
		var t = this.__on;
		if (t) {
			for (var n = 0, r = -1, i = t.length, a; n < i; ++n) a = t[n], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
			++r ? t.length = r : delete this.__on;
		}
	};
}
function Af(e, t, n) {
	return function() {
		var r = this.__on, i, a = Df(t);
		if (r) {
			for (var o = 0, s = r.length; o < s; ++o) if ((i = r[o]).type === e.type && i.name === e.name) {
				this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = a, i.options = n), i.value = t;
				return;
			}
		}
		this.addEventListener(e.type, a, n), i = {
			type: e.type,
			name: e.name,
			value: t,
			listener: a,
			options: n
		}, r ? r.push(i) : this.__on = [i];
	};
}
function jf(e, t, n) {
	var r = Of(e + ""), i, a = r.length, o;
	if (arguments.length < 2) {
		var s = this.node().__on;
		if (s) {
			for (var c = 0, l = s.length, u; c < l; ++c) for (i = 0, u = s[c]; i < a; ++i) if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
		}
	} else {
		for (s = t ? Af : kf, i = 0; i < a; ++i) this.each(s(r[i], t, n));
		return this;
	}
}
function Mf(e, t, n) {
	var r = Bd(e), i = r.CustomEvent;
	typeof i == "function" ? i = new i(t, n) : (i = r.document.createEvent("Event"), n ? (i.initEvent(t, n.bubbles, n.cancelable), i.detail = n.detail) : i.initEvent(t, !1, !1)), e.dispatchEvent(i);
}
function Nf(e, t) {
	return function() {
		return Mf(this, e, t);
	};
}
function Pf(e, t) {
	return function() {
		return Mf(this, e, t.apply(this, arguments));
	};
}
function Ff(e, t) {
	return this.each((typeof t == "function" ? Pf : Nf)(e, t));
}
function* If() {
	for (var e = this._groups, t = 0, n = e.length; t < n; ++t) for (var r = e[t], i = 0, a = r.length, o; i < a; ++i) (o = r[i]) && (yield o);
}
var Lf = [null];
function k(e, t) {
	this._groups = e, this._parents = t;
}
function Rf() {
	return new k([[document.documentElement]], Lf);
}
function zf() {
	return this;
}
k.prototype = Rf.prototype = {
	constructor: k,
	select: Yu,
	selectAll: ed,
	selectChild: od,
	selectChildren: ud,
	filter: dd,
	data: yd,
	enter: pd,
	exit: xd,
	join: Sd,
	merge: Cd,
	selection: zf,
	order: wd,
	sort: Td,
	call: Dd,
	nodes: Od,
	node: kd,
	size: Ad,
	empty: jd,
	each: Md,
	attr: zd,
	style: Wd,
	property: Yd,
	classed: af,
	text: lf,
	html: pf,
	raise: hf,
	lower: _f,
	append: vf,
	insert: bf,
	remove: Sf,
	clone: Tf,
	datum: Ef,
	on: jf,
	dispatch: Ff,
	[Symbol.iterator]: If
};
function Bf(e) {
	return typeof e == "string" ? new k([[document.querySelector(e)]], [document.documentElement]) : new k([[e]], Lf);
}
var Vf = 0;
function Hf() {
	return new Uf();
}
function Uf() {
	this._ = "@" + (++Vf).toString(36);
}
Uf.prototype = Hf.prototype = {
	constructor: Uf,
	get: function(e) {
		for (var t = this._; !(t in e);) if (!(e = e.parentNode)) return;
		return e[t];
	},
	set: function(e, t) {
		return e[this._] = t;
	},
	remove: function(e) {
		return this._ in e && delete e[this._];
	},
	toString: function() {
		return this._;
	}
};
// src/lib/utils/debugger.ts
var A = class e {
	constructor() {
		this._verboseEnabled = !1, this._debugEnabled = !1;
	}
	static get instance() {
		return e._instance ||= new e(), e._instance;
	}
	static setDebug(e) {
		this.instance._debugEnabled = e;
	}
	static setVerbose(e) {
		this.instance._verboseEnabled = e;
	}
	static get verboseEnabled() {
		return this.instance._verboseEnabled;
	}
	static get debugEnabled() {
		return this.instance._debugEnabled;
	}
	static time(t, n) {
		let r = Date.now() - t, i = `${n} took ${r} ms , ${r / 1e3} s`;
		r > 1e3 ? console.warn("TIMER", i) : e.debug("TIMER", i);
	}
	static warn(...e) {
		this.verboseEnabled && console.warn(...e);
	}
	static error(...e) {
		console.error(...e);
	}
	static debug(t, n, ...r) {
		this.debugEnabled && console.log(e.formatMessage(t, n), r);
	}
	static verbose(t, n, ...r) {
		this.verboseEnabled && console.debug(e.formatMessage(t, n), r);
	}
	static formatMessage(e, t) {
		return `${e}: ${t}`;
	}
}, Wf = (0, w.default)((e, t) => e / t || 1), Gf = (0, w.default)((e, t, n, r, i) => ({
	width: qf(e, i),
	height: qf(t, i),
	x: qf(n, i),
	y: qf(r, i)
})), Kf = (e) => {
	let t = Yf(e), n = Wf(t.width, e.offsetWidth), r = {
		width: e.offsetWidth,
		height: e.offsetHeight,
		x: t.x,
		y: t.y
	};
	return {
		original: r,
		scaled: Gf(r.width, r.height, r.x, r.y, n),
		scale: n
	};
}, qf = (0, w.default)((e, t) => e / t), Jf = (0, w.default)((e, t, n) => (t - e) / n), Yf = (e) => {
	let t = e.getBoundingClientRect(), n = getComputedStyle(e), r = parseFloat(n.lineHeight), i = isNaN(r) ? t.height : r;
	return {
		x: t.x,
		y: t.y,
		width: t.width,
		height: i
	};
}, Xf = (e, t) => {
	let n = e.original;
	return {
		x: Jf(n.x, t.x, e.scale),
		y: Jf(n.y, t.y, e.scale),
		height: qf(t.height, e.scale),
		width: qf(t.width, e.scale)
	};
}, Zf = "ghent-cdh-annotation", Qf = {
	text: `annotated-text ${Zf}-text`,
	svg: `${Zf}-svg`,
	wrapper: `${Zf}-wrapper`,
	zoom: `${Zf}-zoom`,
	line: {
		wrapper: "",
		text: { wrapper: "content" },
		gutter: { wrapper: "gutter text" }
	}
}, $f = "dummy-uid", j = {
	ANNOTATION_UID: "data-annotation-uid",
	ANNOTATION_ROLE: "data-annotation-role",
	LINE_UID: "data-line-uid"
}, ep = {
	BORDER: "border",
	FILL: "fill",
	HANDLE: "handle",
	ANNOTATIONS: "annotations",
	TAG: "tag"
}, tp = class {
	createTextElement() {
		return document ? (this.textElement = document?.createElement("div"), this) : (A.debug("drawText", "no document available, cannot draw text"), this);
	}
	createModel() {
		let e = this.getTextElementDimensions(), t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
		return this.svg = Bf(t).attr("class", Qf.svg).attr("width", e.original.width).attr("height", e.original.height), this.annotations = this.svg.append("g").attr(j.ANNOTATION_ROLE, ep.ANNOTATIONS), this.tagSvg = this.svg.append("g").attr(j.ANNOTATION_ROLE, ep.TAG), this.handles = this.svg.append("g").attr(j.ANNOTATION_ROLE, ep.HANDLE), this;
	}
	getTextElementDimensions() {
		return Kf(this.textElement);
	}
	findTags(e) {
		return this.findRelatedAnnotations(e, `[${j.ANNOTATION_ROLE}="${ep.TAG}"]`);
	}
	findRelatedAnnotations(e, t = "") {
		let n = this.svg.selectAll(`[data-annotation-uid="${e}"]${t}`);
		return n.empty() ? null : n;
	}
	findFills(e) {
		return this.findRelatedAnnotations(e, `[${j.ANNOTATION_ROLE}="${ep.FILL}"]`);
	}
	findBorders(e) {
		return this.findRelatedAnnotations(e, `[${j.ANNOTATION_ROLE}="${ep.BORDER}"]`);
	}
	setClass(e, t) {
		this.findFills(e)?.attr("class", t), this.findBorders(e)?.attr("class", t);
	}
	node() {
		return this.svg.node();
	}
}, np = class {
	setModule(e) {
		this.annotationModule = e, this.svgModel = e.inject(tp);
	}
	inject(e) {
		return this.annotationModule.inject(e);
	}
	get textAdapter() {
		return this.annotationModule.getTextAdapter();
	}
	get annotationAdapter() {
		return this.annotationModule.getAnnotationAdapter();
	}
}, rp = class extends np {
	constructor(e) {
		super(), this.setParams(e);
	}
}, ip = {
	padding: 6,
	lineOffset: 2,
	lineHeight: 22
}, ap = class extends rp {
	constructor(...e) {
		super(...e), this.TYPE = "TextAdapter", this.lines = [];
	}
	parse(e, t) {
		let n = this._parse(e, t);
		return this.lines = n.lines, this.fullFlatText = n.flatText, this.lines;
	}
	getLimit(e) {
		return this.limit ? (e ??= this.lines, this.limit.ignoreLines || e.length === 0 ? bc(this.limit, ["start", "end"]) : {
			start: Math.min(this.limit.start, e[0].start),
			end: Math.max(this.limit.end, e[e.length - 1].end)
		}) : null;
	}
	setLines(e) {
		this.lines = e, this.clear();
	}
	setLineHeight(e) {
		this.style = {
			...this.style,
			lineHeight: e
		};
	}
	setParams(e) {
		this.textDirection = e.textDirection ?? this.textDirection ?? "ltr", this.flatText = e.flatText ?? this.flatText ?? !1, this.style = Object.assign(this.style ?? { ...ip }, e.style ?? {}), this.limit = e.limit === null ? null : e.limit ?? this.limit;
	}
	getLine(e) {
		return this.lines.find((t) => t.uuid === e);
	}
	clear() {
		this.textLength = 0, this.lines.forEach((e) => {
			this.textLength < e.end && (this.textLength = e.end);
		});
	}
}, M = [];
for (let e = 0; e < 256; ++e) M.push((e + 256).toString(16).slice(1));
function op(e, t = 0) {
	return (M[e[t + 0]] + M[e[t + 1]] + M[e[t + 2]] + M[e[t + 3]] + "-" + M[e[t + 4]] + M[e[t + 5]] + "-" + M[e[t + 6]] + M[e[t + 7]] + "-" + M[e[t + 8]] + M[e[t + 9]] + "-" + M[e[t + 10]] + M[e[t + 11]] + M[e[t + 12]] + M[e[t + 13]] + M[e[t + 14]] + M[e[t + 15]]).toLowerCase();
}
// ../../node_modules/.pnpm/uuid@14.0.3/node_modules/uuid/dist/rng.js
var sp = /* @__PURE__ */ new Uint8Array(16);
function cp() {
	return crypto.getRandomValues(sp);
}
// ../../node_modules/.pnpm/uuid@14.0.3/node_modules/uuid/dist/v4.js
function lp(e, t, n) {
	return !t && !e && crypto.randomUUID ? crypto.randomUUID() : up(e, t, n);
}
function up(e, t, n) {
	e ||= {};
	let r = e.random ?? e.rng?.() ?? cp();
	if (r.length < 16) throw Error("Random bytes length must be >= 16");
	if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
		if (n ||= 0, n < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
		for (let e = 0; e < 16; ++e) t[n + e] = r[e];
		return t;
	}
	return op(r);
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/util.js
function dp(e) {
	let t = Object.values(e).filter((e) => typeof e == "number");
	return Object.entries(e).filter(([e, n]) => t.indexOf(+e) === -1).map(([e, t]) => t);
}
function fp(e, t = "|") {
	return e.map((e) => Rp(e)).join(t);
}
function pp(e, t) {
	return typeof t == "bigint" ? t.toString() : t;
}
var mp = class {
	constructor(e) {
		this._getter = e, this._value = void 0;
	}
	get value() {
		let e = this._getter;
		return e !== void 0 && (this._value = e(), this._getter = void 0), this._value;
	}
};
function hp(e) {
	return new mp(e);
}
function gp(e) {
	return e == null;
}
function _p(e) {
	let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
	return e.slice(t, n);
}
function vp(e, t) {
	let n = e / t, r = Math.round(n), i = 4 * 2 ** -52 * Math.max(Math.abs(n), 1);
	return Math.abs(n - r) < i ? 0 : n - r;
}
var yp = /* @__PURE__*/ Symbol("evaluating");
function bp(e, t, n) {
	let r;
	Object.defineProperty(e, t, {
		get() {
			if (r !== yp) return r === void 0 && (r = yp, r = n()), r;
		},
		set(n) {
			Object.defineProperty(e, t, { value: n });
		},
		configurable: !0
	});
}
function xp(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}
function Sp(e) {
	let t = Object.getOwnPropertyDescriptor(e, "shape");
	return t?.get ? t.get.raw : t?.value;
}
function Cp(e) {
	return Sp(e._zod.def) ?? e._zod.def.shape;
}
function wp(e, t, n) {
	Object.defineProperty(e, t, {
		get() {
			let e = n();
			return xp(this, t, e), e;
		},
		enumerable: !0,
		configurable: !0
	});
}
function Tp(e, t, n) {
	t in e ? xp(e, t, n) : e[t] = n;
}
function Ep(e, t, n, r) {
	let i = Cp(t);
	for (let a of n) {
		let n = Object.getOwnPropertyDescriptor(i, a);
		n.enumerable && (n.get ? wp(e, a, () => {
			let e = t._zod.def.shape[a];
			return r ? r(e, a) : e;
		}) : Tp(e, a, r ? r(n.value, a) : n.value));
	}
}
function Dp(e, t) {
	for (let n of Reflect.ownKeys(t)) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.enumerable && (r.get ? wp(e, n, () => t[n]) : Tp(e, n, r.value));
	}
}
function N(...e) {
	let t = {};
	for (let n of e) {
		let e = Object.getOwnPropertyDescriptors(n);
		Object.assign(t, e);
	}
	return Object.defineProperties({}, t);
}
function Op(e) {
	return JSON.stringify(e);
}
function kp(e) {
	return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var Ap = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function jp(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
var Mp = /* @__PURE__*/ hp(() => {
	if (Dm.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
	try {
		return Function(""), !0;
	} catch {
		return !1;
	}
});
function Np(e) {
	if (jp(e) === !1) return !1;
	let t = e.constructor;
	if (t === void 0 || typeof t != "function") return !0;
	let n = t.prototype;
	return jp(n) !== !1 && Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") !== !1;
}
function Pp(e) {
	return Np(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
var Fp = /* @__PURE__*/ new Set([
	"string",
	"number",
	"symbol"
]);
function Ip(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Lp(e, t, n) {
	let r = new e._zod.constr(t ?? e._zod.def);
	return (!t || n?.parent) && (r._zod.parent = e), r;
}
function P(e) {
	let t = e;
	if (!t) return {};
	if (typeof t == "string") return { error: () => t };
	if (t?.message !== void 0) {
		if (t?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
		t.error = t.message;
	}
	return delete t.message, typeof t.error == "string" ? {
		...t,
		error: () => t.error
	} : t;
}
function Rp(e) {
	return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function zp(e) {
	return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var Bp = {
	safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
	int32: [-2147483648, 2147483647],
	uint32: [0, 4294967295],
	float32: [-34028234663852886e22, 34028234663852886e22],
	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, Vp = {
	int64: [/* @__PURE__*/ BigInt("-9223372036854775808"), /* @__PURE__*/ BigInt("9223372036854775807")],
	uint64: [/* @__PURE__*/ BigInt(0), /* @__PURE__*/ BigInt("18446744073709551615")]
};
function Hp(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
	let i = {};
	return Ep(i, e, Up(e, t)), Lp(e, N(n, {
		shape: i,
		checks: []
	}));
}
function Up(e, t) {
	let n = Cp(e), r = [];
	for (let e of Reflect.ownKeys(t)) {
		if (!Object.getOwnPropertyDescriptor(n, e)?.enumerable) throw Error(`Unrecognized key: "${String(e)}"`);
		t[e] && r.push(e);
	}
	return r;
}
function Wp(e, t) {
	let n = e._zod.def, r = n.checks;
	if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
	let i = new Set(Up(e, t)), a = {};
	return Ep(a, e, Reflect.ownKeys(Cp(e)).filter((e) => !i.has(e))), Lp(e, N(n, {
		shape: a,
		checks: []
	}));
}
function Gp(e, t) {
	if (!Np(t)) throw Error("Invalid input to extend: expected a plain object");
	let n = e._zod.def.checks;
	if (n && n.length > 0) {
		let n = Cp(e);
		for (let e of Reflect.ownKeys(t)) if (Object.getOwnPropertyDescriptor(n, e) !== void 0) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
	}
	return Lp(e, N(e._zod.def, { shape: Kp(e, t) }));
}
function Kp(e, t) {
	let n = {};
	return Ep(n, e, Reflect.ownKeys(Cp(e))), Dp(n, t), n;
}
function qp(e, t) {
	if (!Np(t)) throw Error("Invalid input to safeExtend: expected a plain object");
	return Lp(e, N(e._zod.def, { shape: Kp(e, t) }));
}
function Jp(e, t) {
	if (!t?._zod?.def) throw Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
	if (e._zod.def.checks?.length) throw Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
	let n = {};
	return Ep(n, e, Reflect.ownKeys(Cp(e))), Ep(n, t, Reflect.ownKeys(Cp(t))), Lp(e, N(e._zod.def, {
		shape: n,
		get catchall() {
			return t._zod.def.catchall;
		},
		checks: t._zod.def.checks ?? []
	}));
}
function Yp(e, t, n, r = "partial") {
	let i = t._zod.def.checks;
	if (i && i.length > 0) throw Error(`.${r}() cannot be used on object schemas containing refinements`);
	let a = n ? new Set(Up(t, n)) : void 0, o = {};
	return Ep(o, t, Reflect.ownKeys(Cp(t)), e && ((t, n) => a && !a.has(n) ? t : new e({
		type: "optional",
		innerType: t
	}))), Lp(t, N(t._zod.def, {
		shape: o,
		checks: []
	}));
}
function Xp(e, t, n) {
	let r = n ? new Set(Up(t, n)) : void 0, i = {};
	return Ep(i, t, Reflect.ownKeys(Cp(t)), (t, n) => r && !r.has(n) ? t : new e({
		type: "nonoptional",
		innerType: t
	})), Lp(t, N(t._zod.def, { shape: i }));
}
function Zp(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
	return !1;
}
function Qp(e, t = 0) {
	if (e.aborted === !0) return !0;
	for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue === !1) return !0;
	return !1;
}
function $p(e, t) {
	return t.map((t) => {
		var n;
		return (n = t).path ?? (n.path = []), t.path.unshift(e), t;
	});
}
function em(e) {
	return typeof e == "string" ? e : e?.message;
}
function tm(e) {
	let t = [];
	for (let n of e ?? []) {
		let e = n._zod.def;
		if (!/_(length|size)$|_equals$/.test(e.check)) break;
		let r = e.maximum ?? e.length ?? e.size;
		r >= 0 && t.push([r, n]);
	}
	return t;
}
function nm(e, t, n) {
	var r;
	for (let i = t; i < e.length; i++) (r = e[i]).schema ?? (r.schema = n);
}
function rm(e, t, n) {
	var r;
	let i = e.inst?._zod?.traits;
	i?.has("$ZodType") && (i.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
	let a = e.schema === e.inst ? void 0 : e.schema?._zod.def?.error, o = e.message ? e.message : em(e.inst?._zod.def?.error?.(e)) ?? em(a?.(e)) ?? em(t?.error?.(e)) ?? em(n.customError?.(e)) ?? em(n.localeError?.(e)) ?? "Invalid input", s = {};
	for (let t of Object.keys(e)) t !== "inst" && t !== "schema" && t !== "continue" && t !== "input" && t !== "__proto__" && (s[t] = e[t]);
	return s.path ??= [], s.message = o, t?.reportInput && (s.input = e.input), s;
}
var im = /[\uD800-\uDBFF]/;
function am(e) {
	let t = e.length;
	if (!im.test(e)) return t;
	let n = t;
	for (let r = 0; r < t - 1; r++) (e.charCodeAt(r) & 64512) == 55296 && (e.charCodeAt(r + 1) & 64512) == 56320 && (n--, r++);
	return n;
}
function om(e) {
	return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function sm(e) {
	let t = typeof e;
	switch (t) {
		case "number": return Number.isNaN(e) ? "nan" : "number";
		case "object": {
			if (e === null) return "null";
			if (Array.isArray(e)) return "array";
			let t = e;
			if (t && Object.getPrototypeOf(t) !== Object.prototype && "constructor" in t && t.constructor) return t.constructor.name;
		}
	}
	return t;
}
function cm(...e) {
	let [t, n, r] = e;
	return typeof t == "string" ? {
		message: t,
		code: "custom",
		input: n,
		inst: r
	} : { ...t };
}
function lm(e, t) {
	for (let n in t) {
		let r = Object.getOwnPropertyDescriptor(t, n);
		r.get ? Object.defineProperty(e, n, {
			...r,
			enumerable: !1
		}) : pm(e, n, r.value);
	}
}
function um(e, t, n, r = !0) {
	return Object.defineProperty(e, t, {
		configurable: !0,
		writable: !0,
		enumerable: r,
		value: n
	}), n;
}
function dm(e, t, n) {
	return um(e, t, n, !1);
}
/* @__NO_SIDE_EFFECTS__ */
function fm(e, t) {
	for (let n in e) {
		let r = e[n];
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !0,
			get() {
				return um(this, n, r(this));
			},
			set(e) {
				um(this, n, e);
			}
		});
	}
	return t;
}
function pm(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		get() {
			return this == null ? n : um(this, t, n.bind(this));
		},
		set(e) {
			um(this, t, e);
		}
	});
}
function mm(e, t) {
	let n = Object.getPrototypeOf(e);
	return t in n ? void 0 : n;
}
var hm, gm = !1, _m = {
	configurable: !0,
	get() {
		gm = !0;
	}
};
function F(e, t, n) {
	let r = Object.getPrototypeOf(e._zod);
	t in r && hm !== e._zod ? hm = void 0 : (hm = e._zod, Object.defineProperty(r, t, {
		configurable: !0,
		get() {
			Object.defineProperty(this, t, _m);
			let e = gm;
			gm = !1;
			try {
				let r = n(this);
				return gm ? delete this[t] : Object.defineProperty(this, t, {
					configurable: !0,
					writable: !0,
					value: r
				}), gm ||= e, r;
			} catch (n) {
				throw delete this[t], gm ||= e, n;
			}
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				value: e
			});
		}
	}));
}
function vm(e, t, n, r) {
	let i = mm(e, t);
	i && Object.defineProperty(i, t, {
		configurable: !0,
		get() {
			let e = {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: void 0
			};
			return Object.defineProperty(this, t, e), e.value = n(this), Object.defineProperty(this, t, e), e.value;
		},
		set(e) {
			Object.defineProperty(this, t, {
				configurable: !0,
				writable: !0,
				enumerable: r,
				value: e
			});
		}
	});
}
var ym = "~constantCatch";
function bm(e) {
	let t = () => e;
	return t[ym] = !0, t;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/core.js
var xm, Sm = {
	value: void 0,
	enumerable: !1
}, Cm = "captureStackTrace" in Error ? Error : null;
function wm(e) {
	let t = Cm;
	if (t) {
		let n = t.stackTraceLimit;
		if (typeof n == "number") {
			try {
				t.stackTraceLimit = 0;
			} catch {
				return Cm = null, new e();
			}
			try {
				return new e();
			} finally {
				t.stackTraceLimit = n;
			}
		}
	}
	return new e();
}
/* @__NO_SIDE_EFFECTS__ */
function I(e, t, n, r) {
	let i = {};
	function a(e) {
		this.def = e, this.constr = d, this.traits = /* @__PURE__ */ new Set();
	}
	a.prototype = i;
	let o = n, s = o && /* @__PURE__ */ new WeakSet();
	function c(n, r) {
		if (!n._zod) {
			Sm.value = new a(r);
			try {
				Object.defineProperty(n, "_zod", Sm);
			} finally {
				Sm.value = void 0;
			}
		} else if (n._zod.traits.has(e)) return;
		if (n._zod.traits.add(e), t(n, r), s) {
			let e = Object.getPrototypeOf(n), t = n._zod.constr.prototype, r = e;
			for (; r && r !== t;) r = Object.getPrototypeOf(r);
			let i = r ?? e;
			s.has(i) || (s.add(i), lm(i, o));
		}
		let i = d.prototype;
		for (let e in i) Object.prototype.hasOwnProperty.call(i, e) && (e in n || (n[e] = i[e].bind(n)));
	}
	let l = r?.Parent ?? Object;
	class u extends l {}
	Object.defineProperty(u, "name", { value: e });
	function d(e) {
		let t = r?.Parent ? wm(u) : this;
		c(t, e);
		let n = t._zod.deferred;
		if (n) {
			for (let e of n) e();
			t._zod.deferred = void 0;
		}
		let i = globalThis.__zod_globalConfig?.postProcessor;
		return i && i(t), t;
	}
	return Object.defineProperty(d, "init", { value: c }), Object.defineProperty(d, Symbol.hasInstance, { value: (t) => r?.Parent && t instanceof r.Parent ? !0 : t?._zod?.traits?.has(e) }), Object.defineProperty(d, "name", { value: e }), d;
}
var Tm = class extends Error {
	constructor() {
		super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
	}
}, Em = class extends Error {
	constructor(e) {
		super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
	}
};
(xm = globalThis).__zod_globalConfig ?? (xm.__zod_globalConfig = {});
var Dm = globalThis.__zod_globalConfig;
function Om(e) {
	return e && Object.assign(Dm, e), Dm;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/errors.js
function km() {
	let e = this._zod;
	return e.message ??= JSON.stringify(e.def, pp, 2), e.message;
}
function Am(e) {
	this._zod.message = e;
}
var jm = {
	get: km,
	set: Am,
	enumerable: !0,
	configurable: !0
}, Mm = {
	value: void 0,
	enumerable: !1
}, Nm = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Pm = /* @__PURE__ */ I("$ZodError", (e, t) => {
	e.name = "$ZodError", Mm.value = t, Object.defineProperty(e, "issues", Mm), Mm.value = void 0, Object.defineProperty(e, "message", jm);
	let n = Object.getPrototypeOf(e);
	Nm.has(n) || (Nm.add(n), Object.defineProperty(n, "toString", {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = () => this.message;
			return Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, "toString", {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	}));
});
function Fm(e, t, n) {
	return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, {
		value: n(),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : e[t] = n()), e[t];
}
function Im(e, t = (e) => e.message) {
	let n = {}, r = [];
	for (let i of e.issues) i.path.length > 0 ? Fm(n, i.path[0], () => []).push(t(i)) : r.push(t(i));
	return {
		formErrors: r,
		fieldErrors: n
	};
}
function Lm(e, t = (e) => e.message) {
	let n = { _errors: [] }, r = (e, i = []) => {
		for (let a of e.issues) if (a.code === "invalid_union" && a.errors.length) a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
		else if (a.code === "invalid_key") r({ issues: a.issues }, [...i, ...a.path]);
		else if (a.code === "invalid_element") r({ issues: a.issues }, [...i, ...a.path]);
		else {
			let e = [...i, ...a.path];
			if (e.length === 0) n._errors.push(t(a));
			else {
				let r = n, i = 0;
				for (; i < e.length;) {
					let n = e[i], o = i === e.length - 1;
					if (n === "_errors") {
						o && r._errors.push(t(a)), i++;
						continue;
					}
					Object.prototype.hasOwnProperty.call(r, n) || Object.defineProperty(r, n, {
						value: { _errors: [] },
						enumerable: !0,
						writable: !0,
						configurable: !0
					});
					let s = r[n];
					o && s._errors.push(t(a)), r = s, i++;
				}
			}
		}
	};
	return r(e), n;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/parse.js
function Rm(e, t) {
	return {
		callee: t?.callee ?? e,
		Err: t?.Err
	};
}
var zm = (e) => {
	let t = (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !1
		} : { async: !1 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise) throw new Tm();
		if (s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => rm(e, o, Om())));
			throw Ap(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, Bm = (e) => {
	let t = async (n, r, i, a) => {
		let o = i ? {
			...i,
			async: !0
		} : { async: !0 }, s = n._zod.run({
			value: r,
			issues: []
		}, o);
		if (s instanceof Promise && (s = await s), s.issues.length) {
			let n = new ((a?.Err) ?? e)(s.issues.map((e) => rm(e, o, Om())));
			throw Ap(n, a?.callee ?? t), n;
		}
		return s.value;
	};
	return t;
}, Vm = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		async: !1
	} : { async: !1 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	if (a instanceof Promise) throw new Tm();
	return a.issues.length ? Hm(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
};
function Hm(e, t, n) {
	let r;
	return {
		success: !1,
		get error() {
			return r || (r = new e(t.map((e) => rm(e, n, Om()))), t = void 0, n = void 0), r;
		},
		set error(e) {
			r = e, t = void 0, n = void 0;
		}
	};
}
var Um = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		async: !0
	} : { async: !0 }, a = t._zod.run({
		value: n,
		issues: []
	}, i);
	return a instanceof Promise && (a = await a), a.issues.length ? Hm(e, a.issues, i) : {
		success: !0,
		data: a.value
	};
}, Wm = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), Gm = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), Km = ((e, t, n) => {
	let r = e._zod.bag.validator;
	if (r !== void 0) {
		if (r(t) !== Wm) return !0;
		if (r.definite === !0 && n === void 0) return !1;
	}
	return qm(e, t, n);
});
function qm(e, t, n) {
	let r = n ? {
		...n,
		async: !1,
		abortEarly: !0
	} : {
		async: !1,
		abortEarly: !0
	}, i = e._zod.bag.fallbackRun, a;
	if (i ? (r[Gm] = !0, a = i({
		value: t,
		issues: []
	}, r)) : a = e._zod.run({
		value: t,
		issues: []
	}, r), a instanceof Promise) throw new Tm();
	return a.issues.length === 0;
}
var Jm = async (e, t, n) => {
	let r = n ? {
		...n,
		async: !0,
		abortEarly: !0
	} : {
		async: !0,
		abortEarly: !0
	}, i = e._zod.run({
		value: t,
		issues: []
	}, r);
	return i instanceof Promise && (i = await i), i.issues.length === 0;
}, Ym = (e) => {
	let t = zm(e), n = (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return t(e, r, o, Rm(n, a));
	};
	return n;
}, Xm = (e) => {
	let t = zm(e), n = (e, r, i, a) => t(e, r, i, Rm(n, a));
	return n;
}, Zm = (e) => {
	let t = Bm(e), n = async (e, r, i, a) => {
		let o = i ? {
			...i,
			direction: "backward"
		} : { direction: "backward" };
		return await t(e, r, o, Rm(n, a));
	};
	return n;
}, Qm = (e) => {
	let t = Bm(e), n = async (e, r, i, a) => await t(e, r, i, Rm(n, a));
	return n;
}, $m = (e) => (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return Vm(e)(t, n, i);
}, eh = (e) => (t, n, r) => Vm(e)(t, n, r), th = (e) => async (t, n, r) => {
	let i = r ? {
		...r,
		direction: "backward"
	} : { direction: "backward" };
	return Um(e)(t, n, i);
}, nh = (e) => async (t, n, r) => Um(e)(t, n, r), rh = /^[cC][0-9a-z]{6,}$/, ih = /^[0-9a-z]+$/, ah = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, oh = /^[0-9a-vA-V]{20}$/, sh = /^[A-Za-z0-9]{27}$/, ch = /^[a-zA-Z0-9_-]{21}$/;
function lh(e) {
	return RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var uh = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, dh = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, fh = (e) => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, ph = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, mh = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function hh() {
	return new RegExp(mh, "u");
}
var gh = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, _h = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, vh = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, yh = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, bh = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, xh = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/, Sh = /^https?$/, Ch = /^\+[1-9]\d{6,14}$/, wh = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Th(e) {
	return RegExp(`^${e}$`);
}
var Eh = /*@__PURE__*/ Th(wh);
function Dh(e) {
	let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
	return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function Oh(e) {
	return RegExp(`^${Dh(e)}$`);
}
function kh(e) {
	let t = ["Z"];
	e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
	let n = `${Dh({
		precision: e.precision,
		seconds: !0
	})}(?:${t.join("|")})`, r = e.local ? `${n}|${Dh({ precision: e.precision })}` : n;
	return RegExp(`^${wh}T(?:${r})$`);
}
var Ah = /^[\s\S]{0,}$/, jh = /^-?\d+$/, Mh = /^-?\d+(?:\.\d+)?$/, Nh = /^(?:true|false)$/i, Ph = /^null$/i, Fh = /^[^A-Z]*$/, Ih = /^[^a-z]*$/, L = /*@__PURE__*/ I("$ZodCheck", (e, t) => {
	var n;
	e._zod ??= {}, e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
}), Lh = (e) => {
	let t = e.value;
	return !gp(t) && t.length !== void 0;
}, Rh = {
	number: "number",
	bigint: "bigint",
	object: "date"
}, zh = /*@__PURE__*/ I("$ZodCheckLessThan", (e, t) => {
	L.init(e, t);
	let n = Rh[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
			origin: Rh[typeof r.value] ?? n,
			code: "too_big",
			maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), Bh = /*@__PURE__*/ I("$ZodCheckGreaterThan", (e, t) => {
	L.init(e, t);
	let n = Rh[typeof t.value];
	e._zod.check = (r) => {
		(t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
			origin: Rh[typeof r.value] ?? n,
			code: "too_small",
			minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
			input: r.value,
			inclusive: t.inclusive,
			inst: e,
			continue: !t.abort
		});
	};
}), Vh = /*@__PURE__*/ I("$ZodCheckMultipleOf", (e, t) => {
	L.init(e, t), e._zod.check = (n) => {
		if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
		(typeof n.value == "bigint" ? t.value !== BigInt(0) && n.value % t.value === BigInt(0) : vp(n.value, t.value) === 0) || n.issues.push({
			origin: typeof n.value,
			code: "not_multiple_of",
			divisor: t.value,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Hh = /*@__PURE__*/ I("$ZodCheckNumberFormat", (e, t) => {
	L.init(e, t), t.format = t.format || "float64";
	let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = Bp[t.format];
	e._zod.check = (o) => {
		let s = o.value;
		if (n) {
			if (!Number.isInteger(s)) {
				o.issues.push({
					expected: r,
					format: t.format,
					code: "invalid_type",
					continue: !1,
					input: s,
					inst: e
				});
				return;
			}
			if (!Number.isSafeInteger(s)) {
				s > 0 ? o.issues.push({
					input: s,
					code: "too_big",
					maximum: 2 ** 53 - 1,
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				}) : o.issues.push({
					input: s,
					code: "too_small",
					minimum: -(2 ** 53 - 1),
					note: "Integers must be within the safe integer range.",
					inst: e,
					origin: r,
					inclusive: !0,
					continue: !t.abort
				});
				return;
			}
		}
		s < i && o.issues.push({
			origin: "number",
			input: s,
			code: "too_small",
			minimum: i,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		}), s > a && o.issues.push({
			origin: "number",
			input: s,
			code: "too_big",
			maximum: a,
			inclusive: !0,
			inst: e,
			continue: !t.abort
		});
	};
}), Uh = /*@__PURE__*/ I("$ZodCheckMaxLength", (e, t) => {
	var n;
	L.init(e, t), (n = e._zod.def).when ?? (n.when = Lh), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i > t.maximum ? am(r) : i) <= t.maximum) return;
		let a = om(r);
		n.issues.push({
			origin: a,
			code: "too_big",
			maximum: t.maximum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), Wh = /*@__PURE__*/ I("$ZodCheckMinLength", (e, t) => {
	var n;
	L.init(e, t), (n = e._zod.def).when ?? (n.when = Lh), e._zod.check = (n) => {
		let r = n.value, i = r.length;
		if ((typeof r == "string" && i >= t.minimum && i < t.minimum * 2 ? am(r) : i) >= t.minimum) return;
		let a = om(r);
		n.issues.push({
			origin: a,
			code: "too_small",
			minimum: t.minimum,
			inclusive: !0,
			input: r,
			inst: e,
			continue: !t.abort
		});
	};
}), Gh = /*@__PURE__*/ I("$ZodCheckLengthEquals", (e, t) => {
	var n;
	L.init(e, t), (n = e._zod.def).when ?? (n.when = Lh), e._zod.check = (n) => {
		let r = n.value, i = r.length, a = typeof r == "string" && i >= t.length && i <= t.length * 2 ? am(r) : i;
		if (a === t.length) return;
		let o = om(r), s = a > t.length;
		n.issues.push({
			origin: o,
			...s ? {
				code: "too_big",
				maximum: t.length
			} : {
				code: "too_small",
				minimum: t.length
			},
			inclusive: !0,
			exact: !0,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Kh = /*@__PURE__*/ I("$ZodCheckStringFormat", (e, t) => {
	var n, r;
	L.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: t.format,
			input: n.value,
			...t.pattern ? { pattern: t.pattern.toString() } : {},
			inst: e,
			continue: !t.abort
		});
	}) : (r = e._zod).check ?? (r.check = () => {});
}), qh = /*@__PURE__*/ I("$ZodCheckRegex", (e, t) => {
	Kh.init(e, t), e._zod.check = (n) => {
		t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "regex",
			input: n.value,
			pattern: t.pattern.toString(),
			inst: e,
			continue: !t.abort
		});
	};
}), Jh = /*@__PURE__*/ I("$ZodCheckLowerCase", (e, t) => {
	t.pattern ??= Fh, Kh.init(e, t);
}), Yh = /*@__PURE__*/ I("$ZodCheckUpperCase", (e, t) => {
	t.pattern ??= Ih, Kh.init(e, t);
}), Xh = /*@__PURE__*/ I("$ZodCheckIncludes", (e, t) => {
	L.init(e, t);
	let n = Ip(t.includes);
	t.pattern = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n), e._zod.check = (n) => {
		n.value.includes(t.includes, t.position) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "includes",
			includes: t.includes,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Zh = /*@__PURE__*/ I("$ZodCheckStartsWith", (e, t) => {
	L.init(e, t);
	let n = RegExp(`^${Ip(t.prefix)}.*`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.startsWith(t.prefix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "starts_with",
			prefix: t.prefix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Qh = /*@__PURE__*/ I("$ZodCheckEndsWith", (e, t) => {
	L.init(e, t);
	let n = RegExp(`.*${Ip(t.suffix)}$`);
	t.pattern ??= n, e._zod.check = (n) => {
		n.value.endsWith(t.suffix) || n.issues.push({
			origin: "string",
			code: "invalid_format",
			format: "ends_with",
			suffix: t.suffix,
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), $h = /*@__PURE__*/ I("$ZodCheckOverwrite", (e, t) => {
	L.init(e, t), e._zod.check = (e) => {
		e.value = t.tx(e.value);
	};
}), eg = class {
	constructor(e = [], t = {}) {
		this.content = [], this.indent = 0, this.args = e, this.closed = t;
	}
	indented(e) {
		this.indent += 1;
		try {
			e(this);
		} finally {
			--this.indent;
		}
	}
	write(e) {
		if (typeof e == "function") {
			e(this, { execution: "sync" }), e(this, { execution: "async" });
			return;
		}
		let t = e.split("\n").filter((e) => e), n = Math.min(...t.map((e) => e.length - e.trimStart().length)), r = t.map((e) => e.slice(n)).map((e) => " ".repeat(this.indent * 2) + e);
		for (let e of r) this.content.push(e);
	}
	compile() {
		let e = Function, t = this?.content ?? [""];
		return new e(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {\n${t.join("\n")}\n};`)(...Object.values(this.closed));
	}
}, tg = {
	major: 4,
	minor: 6,
	patch: 7
}, R = /*@__PURE__*/ I("$ZodType", (e, t) => {
	var n;
	e ??= {}, e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = tg;
	let r = e._zod.def.checks, i = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
	for (let t of i) for (let n of t._zod.onattach) n(e);
	if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
		e._zod.run = e._zod.parse;
	});
	else {
		let t = (t, n, r) => {
			if (t.memo) return t;
			let i = Zp(t), a;
			for (let o of n) {
				if (o._zod.def.when) {
					if (Qp(t) || !o._zod.def.when(t)) continue;
				} else if (i) continue;
				let n = t.issues.length, s = o._zod.check(t);
				if (s instanceof Promise && r?.async === !1) throw new Tm();
				if (a || s instanceof Promise) a = (a ?? Promise.resolve()).then(async () => {
					await s, t.issues.length !== n && (nm(t.issues, n, e), i ||= Zp(t, n));
				});
				else {
					if (t.issues.length === n) continue;
					nm(t.issues, n, e), i ||= Zp(t, n);
				}
			}
			return a ? a.then(() => t) : t;
		}, n = (n, r, a) => {
			if (Zp(n)) return n.aborted = !0, n;
			let o = t(r, i, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Tm();
				return o.then((t) => e._zod.parse(t, a));
			}
			return e._zod.parse(o, a);
		};
		e._zod.run = (r, a) => {
			if (a.skipChecks) return e._zod.parse(r, a);
			if (a.direction === "backward") {
				let t = e._zod.parse({
					value: r.value,
					issues: []
				}, {
					...a,
					skipChecks: !0
				});
				return t instanceof Promise ? t.then((e) => n(e, r, a)) : n(t, r, a);
			}
			let o = e._zod.parse(r, a);
			if (o instanceof Promise) {
				if (a.async === !1) throw new Tm();
				return o.then((e) => t(e, i, a));
			}
			return t(o, i, a);
		};
	}
}, {
	get "~standard"() {
		return dm(this, "~standard", ig(this));
	},
	set "~standard"(e) {
		um(this, "~standard", e);
	}
}), ng = (e, t) => e.issues.length ? { issues: e.issues.map((e) => rm(e, t, Om())) } : { value: e.value };
async function rg(e, t) {
	let n = { async: !0 };
	return ng(await e._zod.run({
		value: t,
		issues: []
	}, n), n);
}
function ig(e) {
	return {
		validate: (t) => {
			let n = { async: !1 };
			try {
				let r = e._zod.run({
					value: t,
					issues: []
				}, n);
				if (!(r instanceof Promise)) return ng(r, n);
			} catch {}
			return rg(e, t);
		},
		vendor: "zod",
		version: 1
	};
}
var ag = /*@__PURE__*/ I("$ZodString", (e, t) => {
	R.init(e, t), e._zod.pattern = t.pattern ?? Ah, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = String(n.value);
		} catch {}
		return typeof n.value == "string" || n.issues.push({
			expected: "string",
			code: "invalid_type",
			input: n.value,
			inst: e
		}), n;
	};
}), z = /*@__PURE__*/ I("$ZodStringFormat", (e, t) => {
	Kh.init(e, t), ag.init(e, t);
}), og = /*@__PURE__*/ I("$ZodGUID", (e, t) => {
	t.pattern ??= dh, z.init(e, t);
}), sg = /*@__PURE__*/ I("$ZodUUID", (e, t) => {
	if (t.version) {
		let e = {
			v1: 1,
			v2: 2,
			v3: 3,
			v4: 4,
			v5: 5,
			v6: 6,
			v7: 7,
			v8: 8
		}[t.version];
		if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
		t.pattern ??= fh(e);
	} else t.pattern ??= fh();
	z.init(e, t);
}), cg = /*@__PURE__*/ I("$ZodEmail", (e, t) => {
	t.pattern ??= ph, z.init(e, t);
});
function lg(e) {
	try {
		return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
	} catch {
		return !1;
	}
}
function ug(e, t) {
	return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? lg(e) || 2 : dg(e, t);
}
function dg(e, t) {
	if (!t.normalize && t.protocol?.source === Sh.source && !/^https?:\/\//i.test(e)) return 1;
	try {
		if (typeof URL < "u") {
			let t = URL;
			if (typeof t.parse == "function") return t.parse(e) ?? 2;
		}
		return new URL(e);
	} catch {
		return 2;
	}
}
var fg = /[\t\n\r]/g;
function pg(e) {
	return e.replace(fg, "");
}
function mg(e, t) {
	return t.lastIndex = 0, t.test(e.hostname);
}
function hg(e, t) {
	return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var gg = /*@__PURE__*/ I("$ZodURL", (e, t) => {
	z.init(e, t), e._zod.check = (n) => {
		try {
			let r = n.value.trim(), i = ug(r, t);
			if (i === 1) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					note: "Invalid URL format",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === 2) {
				n.issues.push({
					code: "invalid_format",
					format: "url",
					input: n.value,
					inst: e,
					continue: !t.abort
				});
				return;
			}
			if (i === !0) {
				n.value = pg(r);
				return;
			}
			t.hostname && !mg(i, t.hostname) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid hostname",
				pattern: t.hostname.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), t.protocol && !hg(i, t.protocol) && n.issues.push({
				code: "invalid_format",
				format: "url",
				note: "Invalid protocol",
				pattern: t.protocol.source,
				input: n.value,
				inst: e,
				continue: !t.abort
			}), n.value = t.normalize ? i.href : pg(r);
			return;
		} catch {
			n.issues.push({
				code: "invalid_format",
				format: "url",
				input: n.value,
				inst: e,
				continue: !t.abort
			});
		}
	};
}), _g = /*@__PURE__*/ I("$ZodEmoji", (e, t) => {
	t.pattern ??= hh(), z.init(e, t);
}), vg = /*@__PURE__*/ I("$ZodNanoID", (e, t) => {
	if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1)) throw Error(`Invalid nanoid length: ${t.length}`);
	t.pattern ??= t.length === void 0 ? ch : lh(t.length), z.init(e, t);
}), yg = /*@__PURE__*/ I("$ZodCUID", (e, t) => {
	t.pattern ??= rh, z.init(e, t);
}), bg = /*@__PURE__*/ I("$ZodCUID2", (e, t) => {
	t.pattern ??= ih, z.init(e, t);
}), xg = /*@__PURE__*/ I("$ZodULID", (e, t) => {
	t.pattern ??= ah, z.init(e, t);
}), Sg = /*@__PURE__*/ I("$ZodXID", (e, t) => {
	t.pattern ??= oh, z.init(e, t);
}), Cg = /*@__PURE__*/ I("$ZodKSUID", (e, t) => {
	t.pattern ??= sh, z.init(e, t);
}), wg = /*@__PURE__*/ I("$ZodISODateTime", (e, t) => {
	t.pattern ??= kh(t), z.init(e, t);
}), Tg = /*@__PURE__*/ I("$ZodISODate", (e, t) => {
	t.pattern ??= Eh, z.init(e, t);
}), Eg = /*@__PURE__*/ I("$ZodISOTime", (e, t) => {
	t.pattern ??= Oh(t), z.init(e, t);
}), Dg = /*@__PURE__*/ I("$ZodISODuration", (e, t) => {
	t.pattern ??= uh, z.init(e, t);
}), Og = /*@__PURE__*/ I("$ZodIPv4", (e, t) => {
	t.pattern ??= gh, z.init(e, t);
}), kg = /^[0-9a-fA-F:.]+$/;
function Ag(e) {
	return kg.test(e) ? lg(`http://[${e}]`) : !1;
}
var jg = /*@__PURE__*/ I("$ZodIPv6", (e, t) => {
	t.pattern ??= _h, z.init(e, t), e._zod.check = (n) => {
		Ag(n.value) || n.issues.push({
			code: "invalid_format",
			format: "ipv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Mg = /*@__PURE__*/ I("$ZodCIDRv4", (e, t) => {
	t.pattern ??= vh, z.init(e, t);
});
function Ng(e) {
	let t = e.split("/");
	if (t.length !== 2) return !1;
	let [n, r] = t;
	if (!r) return !1;
	let i = Number(r);
	return `${i}` !== r || i < 0 || i > 128 ? !1 : Ag(n);
}
var Pg = /*@__PURE__*/ I("$ZodCIDRv6", (e, t) => {
	t.pattern ??= yh, z.init(e, t), e._zod.check = (n) => {
		Ng(n.value) || n.issues.push({
			code: "invalid_format",
			format: "cidrv6",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
});
function Fg(e) {
	if (e === "") return !0;
	if (/\s/.test(e) || e.length % 4 != 0) return !1;
	try {
		return atob(e), !0;
	} catch {
		return !1;
	}
}
var Ig = /^[0-9a-zA-Z+/]*={0,2}$/, Lg = /*@__PURE__*/ I("$ZodBase64", (e, t) => {
	t.pattern ??= Ig, z.init(e, t), e._zod.check = (n) => {
		Fg(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Rg = /^[A-Za-z0-9_-]*$/;
function zg(e) {
	if (!Rg.test(e)) return !1;
	let t = e.replace(/[-_]/g, (e) => e === "-" ? "+" : "/");
	return Fg(t.padEnd(Math.ceil(t.length / 4) * 4, "="));
}
var Bg = /*@__PURE__*/ I("$ZodBase64URL", (e, t) => {
	t.pattern ??= Rg, z.init(e, t), e._zod.check = (n) => {
		zg(n.value) || n.issues.push({
			code: "invalid_format",
			format: "base64url",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Vg = /*@__PURE__*/ I("$ZodE164", (e, t) => {
	t.pattern ??= Ch, z.init(e, t);
});
function Hg(e, t = null) {
	try {
		let n = e.split(".");
		if (n.length !== 3) return !1;
		let [r] = n;
		if (!r) return !1;
		let i = JSON.parse(atob(r));
		return !("typ" in i && i?.typ !== "JWT" || !i.alg || t && (!("alg" in i) || i.alg !== t));
	} catch {
		return !1;
	}
}
var Ug = /*@__PURE__*/ I("$ZodJWT", (e, t) => {
	z.init(e, t), e._zod.check = (n) => {
		Hg(n.value, t.alg) || n.issues.push({
			code: "invalid_format",
			format: "jwt",
			input: n.value,
			inst: e,
			continue: !t.abort
		});
	};
}), Wg = /*@__PURE__*/ I("$ZodNumber", (e, t) => {
	R.init(e, t), e._zod.pattern = Mh, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = Number(n.value);
		} catch {}
		let i = n.value;
		if (typeof i == "number" && !Number.isNaN(i) && Number.isFinite(i)) return n;
		let a = typeof i == "number" ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : String(i) : void 0;
		return n.issues.push({
			expected: "number",
			code: "invalid_type",
			input: i,
			inst: e,
			...a ? { received: a } : {}
		}), n;
	};
}), Gg = /*@__PURE__*/ I("$ZodNumberFormat", (e, t) => {
	Hh.init(e, t), Wg.init(e, t);
}), Kg = /*@__PURE__*/ I("$ZodBoolean", (e, t) => {
	R.init(e, t), e._zod.pattern = Nh, e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = !!n.value;
		} catch {}
		let i = n.value;
		return typeof i == "boolean" || n.issues.push({
			expected: "boolean",
			code: "invalid_type",
			input: i,
			inst: e
		}), n;
	};
}), qg = /*@__PURE__*/ I("$ZodNull", (e, t) => {
	R.init(e, t), e._zod.pattern = Ph, e._zod.values = /* @__PURE__ */ new Set([null]), e._zod.parse = (t, n) => {
		let r = t.value;
		return r === null || t.issues.push({
			expected: "null",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
	};
}), Jg = /*@__PURE__*/ I("$ZodAny", (e, t) => {
	R.init(e, t), e._zod.parse = (e) => e;
}), Yg = /*@__PURE__*/ I("$ZodUnknown", (e, t) => {
	R.init(e, t), e._zod.parse = (e) => e;
}), Xg = /*@__PURE__*/ I("$ZodNever", (e, t) => {
	R.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
		expected: "never",
		code: "invalid_type",
		input: t.value,
		inst: e
	}), t);
}), Zg = /*@__PURE__*/ I("$ZodDate", (e, t) => {
	R.init(e, t), e._zod.parse = (n, r) => {
		if (t.coerce) try {
			n.value = new Date(n.value);
		} catch {}
		let i = n.value, a = i instanceof Date;
		return a && !Number.isNaN(i.getTime()) || n.issues.push({
			expected: "date",
			code: "invalid_type",
			input: i,
			...a ? { received: "Invalid Date" } : {},
			inst: e
		}), n;
	};
});
function Qg(e, t) {
	let n = tm(e._zod.def.checks);
	if (!n.length) return;
	let r = Math.min(...n.map((e) => e[0])), i = e._zod.parse;
	e._zod.parse = (n, a) => {
		let o = t(n.value);
		if (o > r && !a?.skipChecks && a?.direction !== "backward") {
			for (let [t, r] of tm(e._zod.def.checks)) if (o > t && r._zod.def.when(n)) {
				let t = n.issues.length;
				return r._zod.check(n), n.issues[t].continue = !1, nm(n.issues, t, e), n;
			}
		}
		return i(n, a);
	};
}
var $g = (e) => Array.isArray(e) ? e.length : -1;
function e_(e, t, n) {
	e.issues.length && t.issues.push(...$p(n, e.issues)), t.value[n] = e.value;
}
var t_ = /*@__PURE__*/ I("$ZodArray", (e, t) => {
	R.init(e, t);
	let n = Dm.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Array.isArray(a)) return r.issues.push({
			expected: "array",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		r.value = n ? n.alloc(e, r, Array(a.length), i) : Array(a.length);
		let o = [], s = i?.abortEarly;
		for (let e = 0; e < a.length; e++) {
			let n = a[e], c = t.element._zod.run({
				value: n,
				issues: []
			}, i);
			if (c instanceof Promise) o.push(c.then((t) => e_(t, r, e)));
			else if (e_(c, r, e), s && c.issues.length !== 0 && Zp(c)) break;
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	}, Qg(e, $g);
});
function n_(e, t, n, r, i, a) {
	let o = n in r, s = a === "optional";
	if (o || !s || i !== "optional") {
		if (e.issues.length) {
			if (i !== void 0 && s && !o) return;
			t.issues.push(...$p(n, e.issues));
		}
		!o && i === void 0 ? e.issues.length || t.issues.push({
			code: "invalid_type",
			expected: "nonoptional",
			input: void 0,
			path: [n]
		}) : e.value === void 0 ? (o || i === "defaulted" && !s) && (t.value[n] = void 0) : t.value[n] = e.value;
	}
}
var r_ = [];
function i_(e) {
	let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : r_, i = r.length ? [...t, ...r] : t;
	for (let t of i) if (!e.shape?.[t]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${String(t)}": expected a Zod schema`);
	let a = zp(e.shape);
	return {
		...e,
		allKeys: i,
		symbolKeys: r,
		keySet: new Set(t),
		numKeys: t.length,
		optionalKeys: new Set(a)
	};
}
function a_(e, t, n, r, i, a, o) {
	let s = [], c = i.keySet, l = i.catchall._zod, u = l.def.type, d = l.optin, f = l.optout, p = 0;
	for (let i in t) {
		if (o && n.issues.length !== p) {
			if (Zp(n, p)) break;
			p = n.issues.length;
		}
		if (c.has(i)) continue;
		if (i === "__proto__") {
			u === "never" && s.push(i);
			continue;
		}
		if (u === "never") {
			s.push(i);
			continue;
		}
		let a = l.run({
			value: t[i],
			issues: []
		}, r);
		a instanceof Promise ? e.push(a.then((e) => n_(e, n, i, t, d, f))) : n_(a, n, i, t, d, f);
	}
	return s.length && n.issues.push({
		code: "unrecognized_keys",
		keys: s,
		input: t,
		inst: a,
		continue: !0
	}), e.length ? Promise.all(e).then(() => n) : n;
}
var o_ = /*@__PURE__*/ I("$ZodObject", (e, t) => {
	R.init(e, t);
	let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
	if (r) {
		let e = () => {
			let n = { ...r };
			return Object.defineProperty(t, "shape", { value: n }), e.raw = n, n;
		};
		e.raw = r, Object.defineProperty(t, "shape", { get: e });
	}
	let i = hp(() => i_(t));
	F(e, "propValues", (e) => {
		let t = e.def.shape, n = {};
		for (let e in t) {
			let r = t[e]._zod;
			if (r.values) {
				Object.prototype.hasOwnProperty.call(n, e) || xp(n, e, /* @__PURE__ */ new Set());
				for (let t of r.values) n[e].add(t);
				r.optin !== void 0 && n[e].add(void 0);
			}
		}
		return n;
	});
	let a = jp, o = t.catchall, s, c = Dm.memoizer;
	c?.attach(e), e._zod.parse = (t, n) => {
		s ??= i.value;
		let r = t.value;
		if (!a(r)) return t.issues.push({
			expected: "object",
			code: "invalid_type",
			input: r,
			inst: e
		}), t;
		t.value = c ? c.alloc(e, t, {}, n) : {};
		let l = [], u = s.shape, d = n?.abortEarly, f = t.issues.length;
		for (let e of s.allKeys) {
			if (d && t.issues.length !== f) {
				if (Zp(t, f)) break;
				f = t.issues.length;
			}
			if (e === "__proto__") continue;
			let i = u[e], a = i._zod.optin, o = i._zod.optout, s = i._zod.run({
				value: r[e],
				issues: []
			}, n);
			s instanceof Promise ? l.push(s.then((n) => n_(n, t, e, r, a, o))) : n_(s, t, e, r, a, o);
		}
		return o ? a_(l, r, t, n, i.value, e, d === !0) : l.length ? Promise.all(l).then(() => t) : t;
	};
}), s_ = /*@__PURE__*/ I("$ZodObjectJIT", (e, t) => {
	o_.init(e, t);
	let n = e._zod.parse, r = hp(() => i_(t)), i = Dm.memoizer, a = (t) => {
		let n = r.value, a = n.symbolKeys, o = new eg(["payload", "ctx"], {
			shape: t,
			inst: e,
			memo: i,
			syms: a
		}), s = (e) => `shape[${e}]._zod.run({ value: input[${e}], issues: [] }, ctx)`, c = (e, t) => `
          let ${e}_ab = false;
          for (let i = 0; i < ${e}.issues.length; i++) {
            const iss = ${e}.issues[i];
            iss.path = iss.path ? [${t}, ...iss.path] : [${t}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${e}_ab = true;
          }
          if (${e}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
		o.write("const input = payload.value;");
		let l = Object.create(null), u = 0;
		for (let e of n.allKeys) l[e] = `key_${u++}`;
		o.write(i ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
		for (let e of n.allKeys) {
			if (e === "__proto__") continue;
			let n = l[e], r = typeof e == "symbol" ? `syms[${a.indexOf(e)}]` : Op(e), i = `${r} in input`, u = t[e], d = u?._zod?.optin, f = d !== void 0, p = u?._zod?.optout === "optional";
			if (o.write(`const ${n} = ${s(r)};`), f && p) {
				let e = d === "optional" ? `${n}_present` : `${n}.value !== undefined || ${n}_present`;
				o.write(`
        const ${n}_present = ${i};
        if (!${n}.issues.length || ${n}_present) {
          if (${n}.issues.length) {${c(n, r)}
          }

          if (${e}) {
            newResult[${r}] = ${n}.value;
          }
        }

      `);
			} else f ? (o.write(`
        if (${n}.issues.length) {${c(n, r)}
        }
      `), d === "defaulted" ? o.write(`newResult[${r}] = ${n}.value;`) : o.write(`
        if (${n}.value !== undefined || ${i}) {
          newResult[${r}] = ${n}.value;
        }
      `)) : o.write(`
        const ${n}_present = ${i};
        if (${n}.issues.length) {${c(n, r)}
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${r}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${n}_present) {
          newResult[${r}] = ${n}.value;
        }

      `);
		}
		return o.write("payload.value = newResult;"), o.write("return payload;"), o.compile();
	}, o, s = jp, c = !Dm.jitless, l = c && Mp.value, u = t.catchall, d;
	e._zod.parse = (i, f) => {
		d ??= r.value;
		let p = i.value;
		return s(p) ? c && l && f?.async === !1 && f.jitless !== !0 ? (o ||= a(t.shape), i = o(i, f), u ? a_([], p, i, f, d, e, f?.abortEarly === !0) : i) : n(i, f) : (i.issues.push({
			expected: "object",
			code: "invalid_type",
			input: p,
			inst: e
		}), i);
	};
});
function c_(e, t, n, r) {
	for (let n of e) if (n.issues.length === 0) return t.value = n.value, t;
	let i = e.filter((e) => !Zp(e));
	return i.length === 1 ? (t.value = i[0].value, i[0]) : (t.issues.push({
		code: "invalid_union",
		input: t.value,
		inst: n,
		errors: e.map((e) => e.issues.map((e) => rm(e, r, Om())))
	}), t);
}
var l_ = /*@__PURE__*/ I("$ZodUnion", (e, t) => {
	R.init(e, t), F(e, "optin", (e) => e.def.options.some((e) => e._zod.optin === "defaulted") ? "defaulted" : e.def.options.some((e) => e._zod.optin !== void 0) ? "optional" : void 0), F(e, "optout", (e) => e.def.options.some((e) => e._zod.optout === "optional") ? "optional" : void 0), F(e, "values", (e) => {
		if (e.def.options.every((e) => e._zod.values)) return new Set(e.def.options.flatMap((e) => Array.from(e._zod.values)));
	}), F(e, "pattern", (e) => {
		if (e.def.options.every((e) => e._zod.pattern)) {
			let t = e.def.options.map((e) => e._zod.pattern);
			return RegExp(`^(${t.map((e) => _p(e.source)).join("|")})$`);
		}
	});
	let n = t.options.length === 1 ? t.options[0]._zod.run : null;
	e._zod.parse = (r, i) => {
		if (n) return n(r, i);
		let a = !1, o = [];
		for (let e of t.options) {
			let t = e._zod.run({
				value: r.value,
				issues: []
			}, i);
			if (t instanceof Promise) o.push(t), a = !0;
			else {
				if (t.issues.length === 0) return t;
				o.push(t);
			}
		}
		return a ? Promise.all(o).then((t) => c_(t, r, e, i)) : c_(o, r, e, i);
	};
}), u_ = /*@__PURE__*/ I("$ZodIntersection", (e, t) => {
	R.init(e, t), e._zod.parse = (e, n) => {
		let r = e.value, i = t.left._zod.run({
			value: r,
			issues: []
		}, n), a = t.right._zod.run({
			value: r,
			issues: []
		}, n);
		return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => f_(e, t, n)) : f_(e, i, a);
	};
});
function d_(e, t) {
	if (e === t || e instanceof Date && t instanceof Date && +e == +t) return {
		valid: !0,
		data: e
	};
	if (Np(e) && Np(t)) {
		let n = Object.keys(t), r = Object.keys(e).filter((e) => n.indexOf(e) !== -1), i = {
			...e,
			...t
		};
		Object.prototype.hasOwnProperty.call(i, "__proto__") && delete i.__proto__;
		for (let n of r) {
			if (n === "__proto__") continue;
			let r = d_(e[n], t[n]);
			if (!r.valid) return {
				valid: !1,
				mergeErrorPath: [n, ...r.mergeErrorPath]
			};
			i[n] = r.data;
		}
		return {
			valid: !0,
			data: i
		};
	}
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return {
			valid: !1,
			mergeErrorPath: []
		};
		let n = [];
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = t[r], o = d_(i, a);
			if (!o.valid) return {
				valid: !1,
				mergeErrorPath: [r, ...o.mergeErrorPath]
			};
			n.push(o.data);
		}
		return {
			valid: !0,
			data: n
		};
	}
	return {
		valid: !1,
		mergeErrorPath: []
	};
}
function f_(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i, a = /* @__PURE__ */ new Map(), o = (e, t) => {
		let n;
		if (e.code === "unrecognized_keys" && !e.path?.length) i ??= e, n = e.keys;
		else if (e.code === "invalid_key" && e.origin === "record" && e.path?.length === 1) {
			let t = String(e.path[0]);
			a.has(t) || a.set(t, e), n = [t];
		} else return !1;
		for (let e of n) r.has(e) || r.set(e, {}), r.get(e)[t] = !0;
		return !0;
	};
	for (let n of t.issues) o(n, "l") || e.issues.push(n);
	for (let t of n.issues) o(t, "r") || e.issues.push(t);
	let s = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
	if (s.length) {
		let t = i ? s.filter((e) => i.keys.includes(e)) : [];
		t.length && e.issues.push({
			...i,
			keys: t
		});
		for (let n of s) !t.includes(n) && a.has(n) && e.issues.push(a.get(n));
	}
	let c = d_(t.value, n.value);
	if (!c.valid) {
		if (Zp(e)) return e;
		throw Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
	}
	return e.value = c.data, e;
}
var p_ = /*@__PURE__*/ I("$ZodRecord", (e, t) => {
	R.init(e, t);
	let n = Dm.memoizer;
	n?.attach(e), e._zod.parse = (r, i) => {
		let a = r.value;
		if (!Np(a)) return r.issues.push({
			expected: "record",
			code: "invalid_type",
			input: a,
			inst: e
		}), r;
		let o = [], s = t.keyType._zod.values;
		if (s && !t.partial) {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c = /* @__PURE__ */ new Set();
			for (let n of s) if (typeof n == "string" || typeof n == "number" || typeof n == "symbol") {
				if (c.add(typeof n == "number" ? n.toString() : n), n === "__proto__") continue;
				let s = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (s.issues.length) {
					r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: s.issues.map((e) => rm(e, i, Om())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let l = s.value;
				if (l === "__proto__") continue;
				let u = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				u instanceof Promise ? o.push(u.then((e) => {
					e.issues.length && r.issues.push(...$p(n, e.issues)), r.value[l] = e.value;
				})) : (u.issues.length && r.issues.push(...$p(n, u.issues)), r.value[l] = u.value);
			}
			let l;
			for (let e in a) if (!c.has(e)) {
				if (t.mode === "loose") {
					if (e === "__proto__") continue;
					r.value[e] = a[e];
				} else l ??= [], l.push(e);
			}
			l && l.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: l,
				continue: !0
			});
		} else {
			r.value = n ? n.alloc(e, r, {}, i) : {};
			let c;
			for (let n of Reflect.ownKeys(a)) {
				if (n === "__proto__" || !Object.prototype.propertyIsEnumerable.call(a, n)) continue;
				let l = t.keyType._zod.run({
					value: n,
					issues: []
				}, i);
				if (l instanceof Promise) throw Error("Async schemas not supported in object keys currently");
				if (typeof n == "string" && Mh.test(n) && l.issues.length) {
					let e = t.keyType._zod.run({
						value: Number(n),
						issues: []
					}, i);
					if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
					e.issues.length === 0 && (l = e);
				}
				if (l.issues.length) {
					t.mode === "loose" ? r.value[n] = a[n] : s ? (c ??= [], c.push(n)) : r.issues.push({
						code: "invalid_key",
						origin: "record",
						issues: l.issues.map((e) => rm(e, i, Om())),
						input: n,
						path: [n],
						inst: e
					});
					continue;
				}
				let u = l.value;
				if (u === "__proto__") continue;
				let d = t.valueType._zod.run({
					value: a[n],
					issues: []
				}, i);
				d instanceof Promise ? o.push(d.then((e) => {
					e.issues.length && r.issues.push(...$p(n, e.issues)), r.value[u] = e.value;
				})) : (d.issues.length && r.issues.push(...$p(n, d.issues)), r.value[u] = d.value);
			}
			c && c.length > 0 && r.issues.push({
				code: "unrecognized_keys",
				input: a,
				inst: e,
				keys: c,
				continue: !0
			});
		}
		return o.length ? Promise.all(o).then(() => r) : r;
	};
}), m_ = /*@__PURE__*/ I("$ZodEnum", (e, t) => {
	R.init(e, t);
	let n = dp(t.entries), r = new Set(n);
	e._zod.values = r, F(e, "pattern", (e) => {
		let t = dp(e.def.entries).filter((e) => Fp.has(typeof e));
		return RegExp(t.length ? `^(${t.map((e) => Ip(e.toString())).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (t, i) => {
		let a = t.value;
		return r.has(a) || t.issues.push({
			code: "invalid_value",
			values: n,
			input: a,
			inst: e
		}), t;
	};
}), h_ = /*@__PURE__*/ I("$ZodLiteral", (e, t) => {
	R.init(e, t);
	let n = new Set(t.values);
	e._zod.values = n, F(e, "pattern", (e) => {
		let t = e.def.values;
		return RegExp(t.length ? `^(${t.map((e) => typeof e == "string" ? Ip(e) : e ? Ip(e.toString()) : String(e)).join("|")})$` : "^[^\\s\\S]$");
	}), e._zod.parse = (r, i) => {
		let a = r.value;
		return n.has(a) || r.issues.push({
			code: "invalid_value",
			values: t.values,
			input: a,
			inst: e
		}), r;
	};
}), g_ = /*@__PURE__*/ I("$ZodTransform", (e, t) => {
	R.init(e, t), e._zod.optin = "optional", Dm.memoizer?.guard(e), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Em(e.constructor.name);
		let i = t.transform(n.value, n);
		if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then((e) => (n.value = e, n));
		if (i instanceof Promise) throw new Tm();
		return n.value = i, n;
	};
});
function __(e, t) {
	return e.value = t.issues.length ? void 0 : t.value, e;
}
var v_ = /*@__PURE__*/ I("$ZodOptional", (e, t) => {
	R.init(e, t), F(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", F(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? /* @__PURE__ */ new Set([...t, void 0]) : void 0;
	}), F(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${_p(t.source)})?$`) : void 0;
	}), e._zod.parse = (e, n) => {
		if (e.value === void 0) {
			if (t.innerType._zod.optin !== "defaulted") return e;
			let r = t.innerType._zod.run({
				value: e.value,
				issues: []
			}, n);
			return r instanceof Promise ? r.then((t) => __(e, t)) : __(e, r);
		}
		return t.innerType._zod.run(e, n);
	};
}), y_ = /*@__PURE__*/ I("$ZodExactOptional", (e, t) => {
	v_.init(e, t), F(e, "values", (e) => e.def.innerType._zod.values), F(e, "pattern", (e) => e.def.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n);
}), b_ = /*@__PURE__*/ I("$ZodNullable", (e, t) => {
	R.init(e, t), F(e, "optin", (e) => e.def.innerType._zod.optin), F(e, "optout", (e) => e.def.innerType._zod.optout), F(e, "pattern", (e) => {
		let t = e.def.innerType._zod.pattern;
		return t ? RegExp(`^(${_p(t.source)}|null)$`) : void 0;
	}), F(e, "values", (e) => e.def.innerType._zod.values ? /* @__PURE__ */ new Set([...e.def.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => e.value === null ? e : t.innerType._zod.run(e, n);
}), x_ = /*@__PURE__*/ I("$ZodDefault", (e, t) => {
	R.init(e, t), e._zod.optin = "defaulted", F(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		if (e.value === void 0) return e.value = t.defaultValue, e;
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => S_(e, t)) : S_(r, t);
	};
});
function S_(e, t) {
	return e.value === void 0 && (e.value = t.defaultValue), e;
}
var C_ = /*@__PURE__*/ I("$ZodPrefault", (e, t) => {
	R.init(e, t), e._zod.optin = "defaulted", F(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => (n.direction === "backward" || e.value === void 0 && (e.value = t.defaultValue), t.innerType._zod.run(e, n));
}), w_ = /*@__PURE__*/ I("$ZodNonOptional", (e, t) => {
	R.init(e, t), F(e, "values", (e) => {
		let t = e.def.innerType._zod.values;
		return t ? new Set([...t].filter((e) => e !== void 0)) : void 0;
	}), e._zod.parse = (n, r) => {
		let i = t.innerType._zod.run(n, r);
		return i instanceof Promise ? i.then((t) => T_(t, e)) : T_(i, e);
	};
});
function T_(e, t) {
	return !e.issues.length && e.value === void 0 && e.issues.push({
		code: "invalid_type",
		expected: "nonoptional",
		input: e.value,
		inst: t
	}), e;
}
function E_(e, t, n, r) {
	return t.issues.length ? (e.value = n.catchValue({
		...t,
		value: e.value,
		error: { issues: t.issues.map((e) => rm(e, r, Om())) },
		input: e.value
	}), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var D_ = /*@__PURE__*/ I("$ZodCatch", (e, t) => {
	R.init(e, t), F(e, "optin", (e) => e.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), F(e, "optout", (e) => e.def.innerType._zod.optout), F(e, "values", (e) => e.def.innerType._zod.values), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run({
			value: e.value,
			issues: []
		}, n);
		return r instanceof Promise ? r.then((r) => E_(e, r, t, n)) : E_(e, r, t, n);
	};
}), O_ = /*@__PURE__*/ I("$ZodPipe", (e, t) => {
	R.init(e, t), F(e, "values", (e) => e.def.in._zod.values), F(e, "optin", (e) => e.def.in._zod.optin), F(e, "optout", (e) => e.def.out._zod.optout), F(e, "propValues", (e) => e.def.in._zod.propValues), e._zod.parse = (e, n) => {
		if (n.direction === "backward") {
			let r = t.out._zod.run(e, n);
			return r instanceof Promise ? r.then((e) => k_(e, t.in, n)) : k_(r, t.in, n);
		}
		let r = t.in._zod.run(e, n);
		return r instanceof Promise ? r.then((e) => k_(e, t.out, n)) : k_(r, t.out, n);
	};
});
function k_(e, t, n) {
	return e.issues.some((e) => e.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({
		value: e.value,
		issues: e.issues
	}, n);
}
var A_ = /*@__PURE__*/ I("$ZodReadonly", (e, t) => {
	R.init(e, t), F(e, "propValues", (e) => e.def.innerType._zod.propValues), F(e, "values", (e) => e.def.innerType._zod.values), F(e, "optin", (e) => e.def.innerType?._zod?.optin), F(e, "optout", (e) => e.def.innerType?._zod?.optout), e._zod.parse = (e, n) => {
		if (n.direction === "backward") return t.innerType._zod.run(e, n);
		let r = t.innerType._zod.run(e, n);
		return r instanceof Promise ? r.then(j_) : j_(r);
	};
});
function j_(e) {
	return e.memo || (e.value = Object.freeze(e.value)), e;
}
var M_ = /*@__PURE__*/ I("$ZodLazy", (e, t) => {
	R.init(e, t), bp(e._zod, "innerType", () => {
		let e = t;
		return e._cachedInner ||= t.getter(), e._cachedInner;
	}), F(e, "pattern", (e) => e.innerType?._zod?.pattern), F(e, "propValues", (e) => e.innerType?._zod?.propValues), F(e, "optin", (e) => e.innerType?._zod?.optin ?? void 0), F(e, "optout", (e) => e.innerType?._zod?.optout ?? void 0), e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n);
}), N_ = /*@__PURE__*/ I("$ZodCustom", (e, t) => {
	L.init(e, t), R.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = (n) => {
		let r = n.value, i = t.fn(r);
		if (i instanceof Promise) return i.then((t) => P_(t, n, r, e));
		P_(i, n, r, e);
	};
});
function P_(e, t, n, r) {
	if (!e) {
		let e = {
			code: "custom",
			input: n,
			inst: r,
			path: [...r._zod.def.path ?? []],
			continue: !r._zod.def.abort
		};
		r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(cm(e));
	}
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/memoizer.js
var F_ = class extends Error {
	constructor() {
		super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
	}
}, I_ = "~memo", L_ = [];
function R_(e) {
	return typeof e == "object" && !!e;
}
function z_(e) {
	return e.map((e) => e.path ? {
		...e,
		path: e.path.slice()
	} : { ...e });
}
var B_ = /*@__PURE__*/ new WeakMap(), V_ = 0, H_ = 1, U_ = 2;
function W_(e, t, n) {
	let r = B_.get(e);
	if (r !== void 0) return r ? U_ : V_;
	if (t.has(e)) return U_;
	t.add(e);
	let i = V_, a = (e) => {
		if (i !== U_ && e?._zod) {
			let r = W_(e, t, n);
			r > i && (i = r);
		}
	}, o = (e, r) => {
		let i = V_;
		for (let a of Reflect.ownKeys(e)) {
			let o = Object.getOwnPropertyDescriptor(e, a);
			if (r && !o.enumerable) continue;
			let s = o.get ? H_ : o.value?._zod ? W_(o.value, t, n) : V_;
			s > i && (i = s);
		}
		return i;
	}, s = (e) => {
		e > i && (i = e);
	}, c = e._zod.def;
	switch (c.type) {
		case "object": {
			let e = Sp(c);
			s(e ? o(e, !0) : H_), a(c.catchall);
			break;
		}
		case "array":
			a(c.element);
			break;
		case "tuple":
			for (let e of c.items) a(e);
			a(c.rest);
			break;
		case "record":
		case "map":
			a(c.keyType), a(c.valueType);
			break;
		case "set":
			a(c.valueType);
			break;
		case "union":
			for (let e of c.options) a(e);
			break;
		case "intersection":
			a(c.left), a(c.right);
			break;
		case "optional":
		case "nullable":
		case "default":
		case "prefault":
		case "catch":
		case "readonly":
		case "nonoptional":
		case "promise":
		case "success":
			a(c.innerType);
			break;
		case "pipe":
			a(c.in), a(c.out);
			break;
		case "function":
			a(c.input), a(c.output);
			break;
		case "lazy": {
			let r = c._cachedInner ?? (n ? e._zod.innerType : void 0);
			s(r ? W_(r, t, !1) : H_);
			break;
		}
		case "template_literal":
		case "string":
		case "number":
		case "int":
		case "boolean":
		case "bigint":
		case "symbol":
		case "undefined":
		case "null":
		case "void":
		case "never":
		case "any":
		case "unknown":
		case "date":
		case "nan":
		case "enum":
		case "literal":
		case "file":
		case "transform":
		case "custom": break;
		default: for (let e in c) {
			let t = Object.getOwnPropertyDescriptor(c, e);
			if (!t || t.get) continue;
			let n = t.value;
			if (n && typeof n == "object") {
				if (n._zod) a(n);
				else if (Array.isArray(n)) for (let e of n) a(e);
			}
		}
	}
	return t.delete(e), G_(e, i);
}
function G_(e, t) {
	return t !== H_ && B_.set(e, t === U_), t;
}
function K_(e, t) {
	let n = e.buckets.get(t);
	return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
var q_, J_ = [], Y_ = {
	alloc(e, t, n) {
		let r = q_;
		if (!r) return n;
		q_ = void 0;
		let i = {
			value: n,
			issues: null
		};
		return r.set(t.value, i), J_.push(i), n;
	},
	guard(e) {
		var t;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, n = (e, n) => {
				if (n.direction !== "backward" && Z_(n, e.value)) throw new F_();
				return t(e, n);
			};
			e._zod.parse = n, e._zod.run === t && (e._zod.run = n);
		});
	},
	attach(e) {
		var t;
		let n, r = !1, i, a;
		(t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
			let t = e._zod.parse, o = (s, c) => {
				if (n === void 0) {
					let i = W_(e, /* @__PURE__ */ new Set(), !1);
					if (i === V_) return e._zod.parse = t, e._zod.run === o && (e._zod.run = t), t(s, c);
					i === U_ || r ? n = !0 : r = !0;
				}
				let l = s.value;
				if (!R_(l)) return t(s, c);
				let u = c[I_];
				u || (u = {
					buckets: /* @__PURE__ */ new WeakMap(),
					backEdges: void 0
				}, c[I_] = u);
				let d;
				i === c ? d = a : (d = K_(u, e), i = c, a = d);
				let f = d.get(l);
				if (f) return s.value = f.value, f.issues ? f.issues.length && s.issues.push(...z_(f.issues)) : (s.memo = !0, u.backEdges ?? (u.backEdges = /* @__PURE__ */ new WeakSet()), u.backEdges.add(f.value)), s;
				q_ = d;
				let p = J_.length, m = t(s, c);
				q_ = void 0;
				let h = J_.length > p ? J_.pop() : void 0;
				return m instanceof Promise ? m.then((e) => (h && (h.issues = e.issues.length ? z_(e.issues) : L_), e)) : (h && (h.issues = m.issues.length ? z_(m.issues) : L_), m);
			};
			e._zod.parse = o, e._zod.run === t && (e._zod.run = o);
		});
	}
};
function X_() {
	return Y_;
}
function Z_(e, t) {
	let n = e[I_]?.backEdges;
	return n !== void 0 && R_(t) && n.has(t);
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/locales/en.js
var Q_ = () => {
	let e = {
		string: {
			unit: "characters",
			verb: "to have"
		},
		file: {
			unit: "bytes",
			verb: "to have"
		},
		array: {
			unit: "items",
			verb: "to have"
		},
		set: {
			unit: "items",
			verb: "to have"
		},
		map: {
			unit: "entries",
			verb: "to have"
		}
	};
	function t(t) {
		return e[t] ?? null;
	}
	let n = {
		regex: "input",
		email: "email address",
		url: "URL",
		emoji: "emoji",
		uuid: "UUID",
		uuidv4: "UUIDv4",
		uuidv6: "UUIDv6",
		nanoid: "nanoid",
		guid: "GUID",
		cuid: "cuid",
		cuid2: "cuid2",
		ulid: "ULID",
		xid: "XID",
		ksuid: "KSUID",
		datetime: "ISO datetime",
		date: "ISO date",
		time: "ISO time",
		duration: "ISO duration",
		ipv4: "IPv4 address",
		ipv6: "IPv6 address",
		mac: "MAC address",
		cidrv4: "IPv4 range",
		cidrv6: "IPv6 range",
		base64: "base64-encoded string",
		base64url: "base64url-encoded string",
		json_string: "JSON string",
		e164: "E.164 number",
		currency_code: "currency code",
		credit_card: "credit card number",
		iban: "IBAN",
		jwt: "JWT",
		template_literal: "input"
	}, r = { nan: "NaN" };
	function i(e, t) {
		return e === "number" && typeof t == "number" && !Number.isFinite(t) ? String(t) : r[e] ?? e;
	}
	return (e) => {
		switch (e.code) {
			case "invalid_type": return `Invalid input: expected ${i(e.expected)}, received ${i(sm(e.input), e.input)}`;
			case "invalid_value": return e.values.length === 1 ? `Invalid input: expected ${Rp(e.values[0])}` : `Invalid option: expected one of ${fp(e.values, "|")}`;
			case "too_big": {
				let n = e.exact ? "exactly " : e.inclusive ? "<=" : "<", r = t(e.origin);
				return r ? `Too big: expected ${e.origin ?? "value"} to have ${n}${e.maximum.toString()} ${r.unit ?? "elements"}` : `Too big: expected ${e.origin ?? "value"} to be ${n}${e.maximum.toString()}`;
			}
			case "too_small": {
				let n = e.exact ? "exactly " : e.inclusive ? ">=" : ">", r = t(e.origin);
				return r ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}` : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
			}
			case "invalid_format": {
				let t = e;
				return t.format === "starts_with" ? `Invalid string: must start with "${t.prefix}"` : t.format === "ends_with" ? `Invalid string: must end with "${t.suffix}"` : t.format === "includes" ? `Invalid string: must include "${t.includes}"` : t.format === "regex" ? `Invalid string: must match pattern ${t.pattern}` : `Invalid ${n[t.format] ?? e.format}`;
			}
			case "not_multiple_of": return `Invalid number: must be a multiple of ${e.divisor}`;
			case "unrecognized_keys": return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${fp(e.keys, ", ")}`;
			case "invalid_key": return `Invalid key in ${e.origin}`;
			case "invalid_union": return e.options && Array.isArray(e.options) && e.options.length > 0 ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(" | ")}` : e.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
			case "invalid_element": return `Invalid value in ${e.origin}`;
			default: return "Invalid input";
		}
	};
};
function $_() {
	return { localeError: Q_() };
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/registries.js
var ev, tv = class {
	constructor() {
		this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
	}
	add(e, ...t) {
		let n = t[0];
		return this._map.set(e, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, e), this;
	}
	clear() {
		return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
	}
	remove(e) {
		let t = this._map.get(e);
		return t && typeof t == "object" && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
	}
	get(e) {
		let t = e._zod.parent;
		if (t) {
			let n = { ...this.get(t) ?? {} };
			delete n.id;
			let r = {
				...n,
				...this._map.get(e)
			};
			return Object.keys(r).length ? r : void 0;
		}
		return this._map.get(e);
	}
	has(e) {
		return this._map.has(e);
	}
};
function nv() {
	return new tv();
}
(ev = globalThis).__zod_globalRegistry ?? (ev.__zod_globalRegistry = nv());
var rv = globalThis.__zod_globalRegistry;
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/api.js
function iv(e) {
	return e.checks &&= [...e.checks], e;
}
// @__NO_SIDE_EFFECTS__
function av(e, t) {
	return new e(iv({
		type: "string",
		...P(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function ov(e, t) {
	return new e({
		type: "string",
		format: "email",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function sv(e, t) {
	return new e({
		type: "string",
		format: "guid",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function cv(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function lv(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v4",
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function uv(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v6",
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function dv(e, t) {
	return new e({
		type: "string",
		format: "uuid",
		check: "string_format",
		abort: !1,
		version: "v7",
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function fv(e, t) {
	return new e({
		type: "string",
		format: "url",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function pv(e, t) {
	return new e({
		type: "string",
		format: "emoji",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function mv(e, t) {
	return new e({
		type: "string",
		format: "nanoid",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function hv(e, t) {
	return new e({
		type: "string",
		format: "cuid",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function gv(e, t) {
	return new e({
		type: "string",
		format: "cuid2",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function _v(e, t) {
	return new e({
		type: "string",
		format: "ulid",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function vv(e, t) {
	return new e({
		type: "string",
		format: "xid",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function yv(e, t) {
	return new e({
		type: "string",
		format: "ksuid",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function bv(e, t) {
	return new e({
		type: "string",
		format: "ipv4",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function xv(e, t) {
	return new e({
		type: "string",
		format: "ipv6",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Sv(e, t) {
	return new e({
		type: "string",
		format: "cidrv4",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Cv(e, t) {
	return new e({
		type: "string",
		format: "cidrv6",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function wv(e, t) {
	return new e({
		type: "string",
		format: "base64",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Tv(e, t) {
	return new e({
		type: "string",
		format: "base64url",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ev(e, t) {
	return new e({
		type: "string",
		format: "e164",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Dv(e, t) {
	return new e({
		type: "string",
		format: "jwt",
		check: "string_format",
		abort: !1,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Ov(e, t) {
	return new e({
		type: "string",
		format: "datetime",
		check: "string_format",
		offset: !1,
		local: !1,
		precision: null,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function kv(e, t) {
	return new e({
		type: "string",
		format: "date",
		check: "string_format",
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Av(e, t) {
	return new e({
		type: "string",
		format: "time",
		check: "string_format",
		precision: null,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function jv(e, t) {
	return new e({
		type: "string",
		format: "duration",
		check: "string_format",
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Mv(e, t) {
	return new e(iv({
		type: "number",
		checks: [],
		...P(t)
	}));
}
// @__NO_SIDE_EFFECTS__
function Nv(e, t) {
	return new e({
		type: "number",
		check: "number_format",
		abort: !1,
		format: "safeint",
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Pv(e, t) {
	return new e({
		type: "boolean",
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Fv(e, t) {
	return new e({
		type: "null",
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Iv(e) {
	return new e({ type: "any" });
}
// @__NO_SIDE_EFFECTS__
function Lv(e) {
	return new e({ type: "unknown" });
}
// @__NO_SIDE_EFFECTS__
function Rv(e, t) {
	return new e({
		type: "never",
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function zv(e, t) {
	return new e({
		type: "date",
		coerce: !0,
		...P(t)
	});
}
// @__NO_SIDE_EFFECTS__
function Bv(e, t) {
	return new zh({
		check: "less_than",
		...P(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function Vv(e, t) {
	return new zh({
		check: "less_than",
		...P(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function Hv(e, t) {
	return new Bh({
		check: "greater_than",
		...P(t),
		value: e,
		inclusive: !1
	});
}
// @__NO_SIDE_EFFECTS__
function Uv(e, t) {
	return new Bh({
		check: "greater_than",
		...P(t),
		value: e,
		inclusive: !0
	});
}
// @__NO_SIDE_EFFECTS__
function Wv(e, t) {
	return new Vh({
		check: "multiple_of",
		...P(t),
		value: e
	});
}
// @__NO_SIDE_EFFECTS__
function Gv(e, t) {
	return new Uh({
		check: "max_length",
		...P(t),
		maximum: e
	});
}
// @__NO_SIDE_EFFECTS__
function Kv(e, t) {
	return new Wh({
		check: "min_length",
		...P(t),
		minimum: e
	});
}
// @__NO_SIDE_EFFECTS__
function qv(e, t) {
	return new Gh({
		check: "length_equals",
		...P(t),
		length: e
	});
}
// @__NO_SIDE_EFFECTS__
function Jv(e, t) {
	return new qh({
		check: "string_format",
		format: "regex",
		...P(t),
		pattern: e
	});
}
// @__NO_SIDE_EFFECTS__
function Yv(e) {
	return new Jh({
		check: "string_format",
		format: "lowercase",
		...P(e)
	});
}
// @__NO_SIDE_EFFECTS__
function Xv(e) {
	return new Yh({
		check: "string_format",
		format: "uppercase",
		...P(e)
	});
}
// @__NO_SIDE_EFFECTS__
function Zv(e, t) {
	return new Xh({
		check: "string_format",
		format: "includes",
		...P(t),
		includes: e
	});
}
// @__NO_SIDE_EFFECTS__
function Qv(e, t) {
	return new Zh({
		check: "string_format",
		format: "starts_with",
		...P(t),
		prefix: e
	});
}
// @__NO_SIDE_EFFECTS__
function $v(e, t) {
	return new Qh({
		check: "string_format",
		format: "ends_with",
		...P(t),
		suffix: e
	});
}
// @__NO_SIDE_EFFECTS__
function ey(e) {
	return new $h({
		check: "overwrite",
		tx: e
	});
}
// @__NO_SIDE_EFFECTS__
function ty(e) {
	return /* @__PURE__ */ ey((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function ny() {
	return /* @__PURE__ */ ey((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function ry() {
	return /* @__PURE__ */ ey((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function iy() {
	return /* @__PURE__ */ ey((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function ay() {
	return /* @__PURE__ */ ey((e) => kp(e));
}
// @__NO_SIDE_EFFECTS__
function oy(e, t, n) {
	return new e({
		type: "array",
		element: t,
		...P(n)
	});
}
// @__NO_SIDE_EFFECTS__
function sy(e, t, n) {
	return new e({
		type: "custom",
		check: "custom",
		fn: t,
		...P(n)
	});
}
// @__NO_SIDE_EFFECTS__
function cy(e, t) {
	let n = /* @__PURE__ */ ly((t) => (t.addIssue = (e) => {
		if (typeof e == "string") t.issues.push(cm(e, t.value, n._zod.def));
		else {
			let r = e;
			r.fatal && (r.continue = !1), r.code ??= "custom", "input" in r || (r.input = t.value), r.inst ??= n, r.continue ??= !n._zod.def.abort, t.issues.push(cm(r));
		}
	}, e(t.value, t)), t);
	return n;
}
// @__NO_SIDE_EFFECTS__
function ly(e, t) {
	let n = new L({
		check: "custom",
		...P(t)
	});
	return n._zod.check = e, n;
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/core/to-json-schema.js
function uy(e, ...t) {
	for (let n of t) for (let t of Reflect.ownKeys(n)) Object.prototype.propertyIsEnumerable.call(n, t) && xp(e, t, n[t]);
	return e;
}
function dy(e) {
	let t = e?.target ?? "draft-2020-12";
	return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
		processors: e.processors ?? {},
		metadataRegistry: e?.metadata ?? rv,
		target: t,
		unrepresentable: e?.unrepresentable ?? "throw",
		override: e?.override ?? (() => {}),
		io: e?.io ?? "output",
		counter: 0,
		seen: /* @__PURE__ */ new Map(),
		sharedDefsExtractedFor: void 0,
		sharedEmitDoneFor: void 0,
		cycles: e?.cycles ?? "ref",
		reused: e?.reused ?? "inline",
		intersections: [],
		deferred: [],
		external: e?.external ?? void 0
	};
}
function fy(e, t, n, r, i) {
	let a = typeof t.unrepresentable == "function" ? t.unrepresentable({
		zodSchema: e,
		path: r.path,
		message: i
	}) : t.unrepresentable;
	if (a === "any") return !1;
	if (a === void 0 || a === "throw") throw Error(i);
	return Object.assign(n, a), !0;
}
function B(e, t, n = {
	path: [],
	schemaPath: []
}) {
	var r;
	let i = e._zod.def, a = t.seen.get(e);
	if (a) return a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema;
	let o = {
		schema: {},
		count: 1,
		cycle: void 0,
		path: n.path
	};
	t.seen.set(e, o), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
	let s = e._zod.toJSONSchema?.();
	if (s) o.schema = s;
	else {
		let r = {
			...n,
			schemaPath: [...n.schemaPath, e],
			path: n.path
		};
		if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
		else {
			let n = o.schema, a = t.processors[i.type];
			if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
			a(e, t, n, r);
		}
		let a = e._zod.parent;
		a && (o.ref ||= a, B(a, t, r), t.seen.get(a).isParent = !0);
	}
	let c = t.metadataRegistry.get(e);
	return c && uy(o.schema, c), t.io === "input" && V(e) && (delete o.schema.examples, delete o.schema.default), t.io === "input" && "_prefault" in o.schema && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema;
}
function py(e) {
	return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function my(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	if (e.external && e.sharedDefsExtractedFor === e.external) return;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.seen.entries()) {
		let n = e.metadataRegistry.get(t[0])?.id;
		if (n) {
			let e = r.get(n);
			if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
			r.set(n, t[0]);
		}
	}
	let i = (t) => {
		let r = e.target === "draft-2020-12" ? "$defs" : "definitions";
		if (e.external) {
			let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? ((e) => e);
			if (n) return { ref: i(n) };
			let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
			return t[1].defId = a, {
				defId: a,
				ref: `${i("__shared")}#/${r}/${py(a)}`
			};
		}
		let i = `#/${r}/`;
		if (t[1] === n && !t[1].schema.id) return { ref: "#" };
		let a = t[1].schema.id ?? `__schema${e.counter++}`;
		return {
			defId: a,
			ref: i + py(a)
		};
	}, a = (e) => {
		if (e[1].schema.$ref) return;
		let t = e[1], { ref: n, defId: r } = i(e);
		t.def = { ...t.schema }, r && (t.defId = r);
		let a = t.schema;
		for (let e in a) delete a[e];
		a.$ref = n;
	};
	if (e.cycles === "throw") for (let t of e.seen.entries()) {
		let e = t[1];
		if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
	}
	for (let n of e.seen.entries()) {
		let r = n[1];
		if (t === n[0]) a(n);
		else {
			if (e.external) {
				let r = e.external.registry.get(n[0])?.id;
				if (t !== n[0] && r) {
					a(n);
					continue;
				}
			}
			(e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && e.reused === "ref") && a(n);
		}
	}
	e.external && (e.sharedDefsExtractedFor = e.external);
}
function hy(e) {
	let t = e.anyOf;
	if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
	let n = [];
	for (let e of t) {
		if (!e || typeof e != "object") return;
		hy(e);
		let t = Object.keys(e);
		if (t.length !== 1 || t[0] !== "type") return;
		let r = e.type;
		for (let e of Array.isArray(r) ? r : [r]) {
			if (typeof e != "string") return;
			n.includes(e) || n.push(e);
		}
	}
	delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
var gy = /* @__PURE__ */ new Set([
	"type",
	"properties",
	"required",
	"additionalProperties"
]), _y = ["oneOf", "anyOf"];
function vy(e) {
	let t = e.additionalProperties;
	return t === void 0 || t === !1 || typeof t != "object" || !t ? null : Object.keys(t).length ? t : null;
}
function yy(e) {
	let t = [];
	for (let n of e) {
		if (typeof n != "object" || n.type !== "object") return null;
		for (let e in n) if (!gy.has(e)) return null;
		t.push(n);
	}
	let n = {}, r = /* @__PURE__ */ new Set();
	for (let e of t) {
		for (let r in e.properties) {
			if (Object.prototype.hasOwnProperty.call(n, r)) continue;
			let e = [];
			for (let n of t) {
				let t = n.properties?.[r] ?? vy(n);
				t != null && (e.some((e) => JSON.stringify(e) === JSON.stringify(t)) || e.push(t));
			}
			xp(n, r, e.length === 1 ? e[0] : yy(e) ?? { allOf: e });
		}
		for (let t of e.required ?? []) r.add(t);
	}
	let i = {
		type: "object",
		properties: n
	};
	if (r.size && (i.required = [...r]), t.every((e) => e.additionalProperties === !1)) i.additionalProperties = !1;
	else {
		let e = [];
		for (let n of t) {
			let t = vy(n);
			t && !e.some((e) => JSON.stringify(e) === JSON.stringify(t)) && e.push(t);
		}
		e.length === 1 ? i.additionalProperties = e[0] : e.length > 1 && (i.additionalProperties = { allOf: e });
	}
	return i;
}
function by(e) {
	let t = e.allOf;
	if (!Array.isArray(t) || t.length < 2) return;
	for (let t of gy) if (t in e) return;
	let n = t.filter((e) => _y.some((t) => Array.isArray(e[t]))), r = null;
	if (!n.length) r = yy(t);
	else {
		let e = n[0], i = _y.find((t) => Array.isArray(e[t]));
		if (Object.keys(e).length !== 1) return;
		let a = t.filter((t) => t !== e), o = e[i].map((e) => yy([...a, e]));
		if (o.some((e) => !e)) return;
		r = { [i]: o };
	}
	r && (delete e.allOf, uy(e, r));
}
function xy(e, t) {
	let n = e.seen.get(t);
	if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
	let r = (t) => {
		let n = e.seen.get(t);
		if (n.ref === null) return;
		let i = n.def ?? n.schema, a = { ...i }, o = n.ref;
		if (n.ref = null, o) {
			r(o);
			let n = e.seen.get(o), s = n.schema;
			if (s.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : uy(i, s), uy(i, a), t._zod.parent === o) for (let e in i) e !== "$ref" && e !== "allOf" && (e in a || delete i[e]);
			if (s.$ref && n.def) for (let e in i) e !== "$ref" && e !== "allOf" && e in n.def && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
		}
		let s = t._zod.parent;
		if (s && s !== o) {
			r(s);
			let t = e.seen.get(s);
			if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for (let e in i) e !== "$ref" && e !== "allOf" && e in t.def && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
		}
		e.override({
			zodSchema: t,
			jsonSchema: i,
			path: n.path ?? []
		});
	};
	if (!e.external || e.sharedEmitDoneFor !== e.external) {
		for (let t of [...e.seen.entries()].reverse()) r(t[0]);
		if (e.target !== "openapi-3.0") for (let t of e.seen.entries()) hy(t[1].def ?? t[1].schema);
		for (let t of e.deferred) t();
		if (e.intersections.length) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e.seen.values()) for (let e of [n.schema, n.def]) {
				let n = e?.allOf;
				if (!Array.isArray(n)) continue;
				let r = t.get(n);
				r ? r.push(e) : t.set(n, [e]);
			}
			for (let n of e.intersections) for (let e of t.get(n) ?? []) by(e);
		}
	}
	let i = {};
	if (e.target === "draft-2020-12" ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? i.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
		let n = e.external.registry.get(t)?.id;
		if (!n) throw Error("Schema is missing an `id` property");
		i.$id = e.external.uri(n);
	}
	uy(i, n.defId ? n.schema : n.def ?? n.schema);
	let a = e.metadataRegistry.get(t)?.id;
	a !== void 0 && i.id === a && delete i.id;
	let o = e.external?.defs ?? {};
	if (!e.external || e.sharedEmitDoneFor !== e.external) for (let t of e.seen.entries()) {
		let e = t[1];
		e.def && e.defId && (e.def.id === e.defId && delete e.def.id, xp(o, e.defId, e.def));
	}
	e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(o).length > 0 && (e.target === "draft-2020-12" ? i.$defs = o : i.definitions = o);
	try {
		let n = JSON.parse(JSON.stringify(i));
		return Object.defineProperty(n, "~standard", {
			value: {
				...t["~standard"],
				jsonSchema: {
					input: Cy(t, "input", e.processors),
					output: Cy(t, "output", e.processors)
				}
			},
			enumerable: !1,
			writable: !1
		}), n;
	} catch {
		throw Error("Error converting schema to JSON.");
	}
}
function V(e, t) {
	let n = t ?? { seen: /* @__PURE__ */ new Set() };
	if (n.seen.has(e)) return !1;
	n.seen.add(e);
	let r = e._zod.def;
	if (r.type === "transform") return !0;
	if (r.type === "array") return V(r.element, n);
	if (r.type === "set") return V(r.valueType, n);
	if (r.type === "lazy") return V(r.getter(), n);
	if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch") return V(r.innerType, n);
	if (r.type === "intersection") return V(r.left, n) || V(r.right, n);
	if (r.type === "record" || r.type === "map") return V(r.keyType, n) || V(r.valueType, n);
	if (r.type === "pipe") return e._zod.traits.has("$ZodCodec") ? !0 : V(r.in, n) || V(r.out, n);
	if (r.type === "object") {
		for (let e in r.shape) if (V(r.shape[e], n)) return !0;
		return !1;
	}
	if (r.type === "union") {
		for (let e of r.options) if (V(e, n)) return !0;
		return !1;
	}
	if (r.type === "tuple") {
		for (let e of r.items) if (V(e, n)) return !0;
		return !!(r.rest && V(r.rest, n));
	}
	return !1;
}
var Sy = (e, t = {}) => (n) => {
	let r = dy({
		...n,
		processors: t
	});
	return B(e, r), my(r, e), xy(r, e);
}, Cy = (e, t, n = {}) => (r) => {
	let { libraryOptions: i, target: a } = r ?? {}, o = dy({
		...i ?? {},
		target: a,
		io: t,
		processors: n
	});
	return B(e, o), my(o, e), xy(o, e);
}, wy = (e, t, n) => {
	(e[t] === void 0 || n > e[t]) && (e[t] = n);
}, Ty = (e, t, n) => {
	(e[t] === void 0 || n < e[t]) && (e[t] = n);
}, Ey = (e, t) => {
	wy(e, "minimum", t), Ty(e, "maximum", t);
}, Dy = (e, t) => {
	e.multipleOf ??= [], e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Oy = (e, t) => {
	e.patterns ??= /* @__PURE__ */ new Set(), e.patterns.add(t);
}, ky = (e, t) => {
	e.mime = e.mime ? e.mime.filter((e) => t.includes(e)) : [...t];
}, Ay = (e, t) => {
	e.format = t, t.includes("int") && (e.isInt = !0);
}, jy = (e, t) => wy(e, "minimum", t.minimum), My = (e, t) => Ty(e, "maximum", t.maximum), Ny = (e) => (t, n) => {
	Ay(t, n.format);
	let [r, i] = e[n.format];
	wy(t, "minimum", r), Ty(t, "maximum", i);
}, Py = {
	greater_than: (e, t) => wy(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
	less_than: (e, t) => Ty(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
	multiple_of: (e, t) => Dy(e, t.value),
	number_format: Ny(Bp),
	bigint_format: Ny(Vp),
	min_length: jy,
	max_length: My,
	length_equals: (e, t) => Ey(e, t.length),
	min_size: jy,
	max_size: My,
	size_equals: (e, t) => Ey(e, t.size),
	string_format: (e, t) => {
		Ay(e, t.format), t.pattern && Oy(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
	},
	mime_type: (e, t) => ky(e, t.mime)
};
function H(e) {
	let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
	for (let e of r) Py[e._zod.def.check]?.(t, e._zod.def);
	let i = e._zod.bag;
	i.minimum !== void 0 && wy(t, "minimum", i.minimum), i.exclusiveMinimum !== void 0 && wy(t, "exclusiveMinimum", i.exclusiveMinimum), i.maximum !== void 0 && Ty(t, "maximum", i.maximum), i.exclusiveMaximum !== void 0 && Ty(t, "exclusiveMaximum", i.exclusiveMaximum), i.multipleOf !== void 0 && Dy(t, i.multipleOf), i.format !== void 0 && (t.format ??= i.format, i.format.includes("int") && (t.isInt = !0)), i.mime && ky(t, i.mime);
	for (let e of i.patterns ?? []) Oy(t, e);
	return t;
}
var Fy = {
	guid: "uuid",
	url: "uri",
	datetime: "date-time",
	json_string: "json-string",
	regex: ""
}, Iy = /* @__PURE__ */ new Map([[Ig, bh], [Rg, xh]]), Ly = (e) => Iy.get(e) ?? e, Ry = (e, t, n, r) => {
	let i = n;
	i.type = "string";
	let { minimum: a, maximum: o, format: s, patterns: c, contentEncoding: l, laxFormat: u } = H(e);
	if (typeof a == "number" && (i.minLength = a), typeof o == "number" && (i.maxLength = o), s && (i.format = Fy[s] ?? s, i.format === "" && delete i.format, (s === "time" || u) && delete i.format), l && (i.contentEncoding = l), c && c.size > 0) {
		let e = [...c].map(Ly);
		e.length === 1 ? i.pattern = e[0].source : e.length > 1 && (i.allOf = [...e.map((e) => ({
			...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
			pattern: e.source
		}))]);
	}
}, zy = (e, t, n, r) => {
	let i = n, { minimum: a, maximum: o, multipleOf: s, exclusiveMaximum: c, exclusiveMinimum: l, isInt: u } = H(e);
	i.type = u ? "integer" : "number";
	let d = typeof l == "number" && l >= (a ?? -Infinity), f = typeof c == "number" && c <= (o ?? Infinity), p = t.target === "draft-04" || t.target === "openapi-3.0";
	if (d ? p ? (i.minimum = l, i.exclusiveMinimum = !0) : i.exclusiveMinimum = l : typeof a == "number" && (i.minimum = a), f ? p ? (i.maximum = c, i.exclusiveMaximum = !0) : i.exclusiveMaximum = c : typeof o == "number" && (i.maximum = o), s) {
		let n = /* @__PURE__ */ new Set();
		for (let a of s) Number.isFinite(a) && a !== 0 ? n.add(Math.abs(a)) : fy(e, t, i, r, `A multipleOf divisor of ${a} cannot be represented in JSON Schema`);
		let [a, ...o] = n;
		a !== void 0 && (i.multipleOf = a), o.length && (i.allOf = [...i.allOf ?? [], ...o.map((e) => ({ multipleOf: e }))]);
	}
}, By = (e, t, n, r) => {
	n.type = "boolean";
}, Vy = (e, t, n, r) => {
	t.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
}, Hy = (e, t, n, r) => {
	n.not = {};
}, Uy = (e, t, n, r) => {
	fy(e, t, n, r, "Date cannot be represented in JSON Schema");
}, Wy = (e, t, n, r) => {
	let i = e._zod.def, a = dp(i.entries);
	a.length === 0 ? n.not = {} : (a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), n.enum = a);
}, Gy = (e, t, n, r) => {
	let i = e._zod.def;
	if (i.values.length === 0) {
		n.not = {};
		return;
	}
	let a = [];
	for (let o of i.values) if (o === void 0) {
		if (fy(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema")) return;
	} else if (typeof o == "bigint") {
		if (fy(e, t, n, r, "BigInt literals cannot be represented in JSON Schema")) return;
		a.push(Number(o));
	} else a.push(o);
	if (a.length !== 0) {
		if (a.length === 1) {
			let e = a[0];
			n.type = e === null ? "null" : typeof e, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [e] : n.const = e;
		} else a.every((e) => typeof e == "number") && (n.type = "number"), a.every((e) => typeof e == "string") && (n.type = "string"), a.every((e) => typeof e == "boolean") && (n.type = "boolean"), a.every((e) => e === null) && (n.type = "null"), n.enum = a;
	}
}, Ky = (e, t, n, r) => {
	fy(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, qy = (e, t, n, r) => {
	fy(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, Jy = (e, t, n, r) => {
	let i = n, a = e._zod.def, { minimum: o, maximum: s } = H(e);
	typeof o == "number" && (i.minItems = o), typeof s == "number" && (i.maxItems = s), i.type = "array", i.items = B(a.element, t, {
		...r,
		path: [...r.path, "items"]
	});
};
function Yy(e) {
	let t = e._zod.def;
	return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? Yy(t.out) : t.type === "catch" ? Yy(t.innerType) : e._zod.optin;
}
var Xy = (e, t, n, r) => {
	let i = n, a = e._zod.def, o = a.shape;
	if (Object.getOwnPropertySymbols(o).length && fy(e, t, i, r, "Symbol keys cannot be represented in JSON Schema")) return;
	i.type = "object", i.properties = {};
	for (let e in o) xp(i.properties, e, B(o[e], t, {
		...r,
		path: [
			...r.path,
			"properties",
			e
		]
	}));
	let s = [];
	for (let e of Object.keys(o)) {
		let n = a.shape[e];
		(t.io === "input" ? Yy(n) === void 0 : n._zod.optout === void 0) && s.push(e);
	}
	s.length > 0 && (i.required = s), a.catchall?._zod.def.type === "never" ? i.additionalProperties = !1 : a.catchall ? a.catchall && (i.additionalProperties = B(a.catchall, t, {
		...r,
		path: [...r.path, "additionalProperties"]
	})) : t.io === "output" && (i.additionalProperties = !1);
}, Zy = (e, t, n, r) => {
	let i = e._zod.def, a = i.inclusive === !1, o = i.options.map((e, n) => B(e, t, {
		...r,
		path: [
			...r.path,
			a ? "oneOf" : "anyOf",
			n
		]
	}));
	a ? n.oneOf = o : n.anyOf = o;
}, Qy = (e, t, n, r) => {
	let i = e._zod.def, a = B(i.left, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			0
		]
	}), o = B(i.right, t, {
		...r,
		path: [
			...r.path,
			"allOf",
			1
		]
	}), s = (e) => "allOf" in e && Object.keys(e).length === 1, c = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
	n.allOf = c, t.intersections.push(c);
};
function $y(e, t, n) {
	if (t.$ref) {
		if (n.has(t)) return t;
		n.add(t);
		let r = e.get(t)?.def;
		if (!r) return t;
		let i = $y(e, r, n);
		return i === r ? t : i;
	}
	for (let r of ["anyOf", "oneOf"]) {
		let i = t[r];
		if (!Array.isArray(i)) continue;
		let a = i.map((t) => $y(e, t, n));
		a.some((e, t) => e !== i[t]) && (t = {
			...t,
			[r]: a
		});
	}
	let r = Array.isArray(t.type) ? t.type : [t.type], i = !r.includes("string") && r.some((e) => e === "number" || e === "integer"), a = t.enum ?? (t.const === void 0 ? void 0 : [t.const]);
	if (!i && !a?.some((e) => typeof e == "number")) return t;
	let { minimum: o, maximum: s, exclusiveMinimum: c, exclusiveMaximum: l, multipleOf: u, format: d, id: f, ...p } = t;
	return p.enum ? p.enum = p.enum.map((e) => typeof e == "number" ? String(e) : e) : typeof p.const == "number" && (p.const = String(p.const)), i && (p.type = "string", a || (p.pattern = (r.includes("number") ? Mh : jh).source)), p;
}
var eb = /* @__PURE__ */ new WeakMap();
function tb(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e.seen.values()) n.def && !t.has(n.schema) && t.set(n.schema, n);
	let n = /* @__PURE__ */ new Map();
	for (let r of eb.get(e) ?? []) {
		let i = e.seen.get(r), a = (i?.def ?? i?.schema)?.propertyNames;
		if (!a || a === !0 || n.has(a)) continue;
		let o = $y(t, a, /* @__PURE__ */ new Set());
		o !== a && n.set(a, o);
	}
	if (n.size) for (let t of e.seen.values()) for (let e of [t.schema, t.def]) {
		let t = e && n.get(e.propertyNames);
		t && (e.propertyNames = t);
	}
}
var nb = (e, t, n, r) => {
	let i = n, a = e._zod.def;
	i.type = "object";
	let o = a.keyType, s = H(o).patterns;
	if (a.mode === "loose" && s && s.size > 0) {
		let e = B(a.valueType, t, {
			...r,
			path: [
				...r.path,
				"patternProperties",
				"*"
			]
		});
		i.patternProperties = {};
		for (let t of s) xp(i.patternProperties, Ly(t).source, e);
	} else {
		if (t.target === "draft-07" || t.target === "draft-2020-12") {
			i.propertyNames = B(a.keyType, t, {
				...r,
				path: [...r.path, "propertyNames"]
			});
			let n = eb.get(t);
			n || (n = [], eb.set(t, n), t.deferred.push(() => tb(t))), n.push(e);
		}
		i.additionalProperties = B(a.valueType, t, {
			...r,
			path: [...r.path, "additionalProperties"]
		});
	}
	let c = o._zod.values, l = t.io === "input" && Yy(a.valueType) !== void 0;
	if (c && !a.partial && !l) {
		let e = [...c].filter((e) => typeof e == "string" || typeof e == "number");
		e.length > 0 && (i.required = e.map(String));
	}
}, rb = (e, t, n, r) => {
	let i = e._zod.def, a = B(i.innerType, t, r), o = t.seen.get(e);
	t.target === "openapi-3.0" ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, { type: "null" }];
}, ib = (e, t, n, r) => {
	let i = e._zod.def;
	B(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, ab = Symbol();
function ob(e, t, n, r, i) {
	let a = !1, o = JSON.stringify(e, (e, t) => typeof t == "bigint" ? (a = !0, null) : t);
	return a ? (fy(t, n, r, i, "BigInt defaults cannot be represented in JSON Schema"), ab) : JSON.parse(o);
}
var sb = (e, t, n, r) => {
	let i = e._zod.def;
	B(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o = ob(i.defaultValue, e, t, n, r);
	o !== ab && (n.default = o);
}, cb = (e, t, n, r) => {
	let i = e._zod.def;
	B(i.innerType, t, r);
	let a = t.seen.get(e);
	if (a.ref = i.innerType, t.io !== "input") return;
	let o = ob(i.defaultValue, e, t, n, r);
	o !== ab && (n._prefault = o);
}, lb = (e, t, n, r) => {
	let i = e._zod.def;
	B(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
	let o;
	try {
		o = i.catchValue(void 0);
	} catch {
		fy(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
		return;
	}
	n.default = o;
}, ub = (e, t, n, r) => {
	let i = e._zod.def, a = i.in._zod.traits.has("$ZodTransform"), o = t.io === "input" ? a ? i.out : i.in : i.out;
	B(o, t, r);
	let s = t.seen.get(e);
	s.ref = o;
}, db = (e, t, n, r) => {
	let i = e._zod.def;
	B(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType, n.readOnly = !0;
}, fb = (e, t, n, r) => {
	let i = e._zod.def;
	B(i.innerType, t, r);
	let a = t.seen.get(e);
	a.ref = i.innerType;
}, pb = (e, t, n, r) => {
	let i = e._zod.innerType;
	B(i, t, r);
	let a = t.seen.get(e);
	a.ref = i;
}, mb = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function hb(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		get() {
			let e = n(this);
			return Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			}), e;
		},
		set(e) {
			Object.defineProperty(this, t, {
				value: e,
				configurable: !0,
				writable: !0
			});
		}
	});
}
var gb = /*@__PURE__*/ I("ZodError", (e, t) => {
	Pm.init(e, t), e.name = "ZodError";
	let n = Object.getPrototypeOf(e);
	mb.has(n) || (mb.add(n), hb(n, "format", (e) => (t) => Lm(e, t)), hb(n, "flatten", (e) => (t) => Im(e, t)), hb(n, "addIssue", (e) => (t) => {
		e.issues.push(t), e.message = JSON.stringify(e.issues, pp, 2);
	}), hb(n, "addIssues", (e) => (t) => {
		e.issues.push(...t), e.message = JSON.stringify(e.issues, pp, 2);
	}), Object.defineProperty(n, "isEmpty", {
		configurable: !0,
		enumerable: !1,
		get() {
			return this.issues.length === 0;
		}
	}));
}, void 0, { Parent: Error }), _b = /* @__PURE__ */ zm(gb), vb = /* @__PURE__ */ Bm(gb), yb = /* @__PURE__ */ Vm(gb), bb = /* @__PURE__ */ Um(gb), xb = /* @__PURE__ */ Ym(gb), Sb = /* @__PURE__ */ Xm(gb), Cb = /* @__PURE__ */ Zm(gb), wb = /* @__PURE__ */ Qm(gb), Tb = /* @__PURE__ */ $m(gb), Eb = /* @__PURE__ */ eh(gb), Db = /* @__PURE__ */ th(gb), Ob = /* @__PURE__ */ nh(gb);
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/schemas.js
function kb() {
	Dm.localeError || Om($_());
}
function Ab() {
	Dm.memoizer || Om({ memoizer: X_() });
}
var U = /*@__PURE__*/ I("ZodType", (e, t) => (kb(), R.init(e, t), e.def = t, e.type = t.type, e), {
	check(...e) {
		let t = this.def;
		return this.clone(N(t, { checks: [...t.checks ?? [], ...e.map((e) => typeof e == "function" ? { _zod: {
			check: e,
			def: { check: "custom" },
			onattach: []
		} } : e)] }), { parent: !0 });
	},
	with(...e) {
		return this.check(...e);
	},
	clone(e, t) {
		return Lp(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	refine(e, t) {
		return this.check(Yx(e, t));
	},
	superRefine(e, t) {
		return this.check(Xx(e, t));
	},
	overwrite(e) {
		return this.check(/* @__PURE__ */ ey(e));
	},
	optional() {
		return kx(this);
	},
	exactOptional() {
		return jx(this);
	},
	nullable() {
		return Nx(this);
	},
	nullish() {
		return kx(Nx(this));
	},
	nonoptional(e) {
		return zx(this, e);
	},
	array() {
		return q(this);
	},
	or(e) {
		return Y([this, e]);
	},
	and(e) {
		return bx(this, e);
	},
	transform(e) {
		return Ux(this, Dx(e));
	},
	default(e) {
		return Fx(this, e);
	},
	prefault(e) {
		return Lx(this, e);
	},
	catch(e) {
		return Vx(this, e);
	},
	pipe(e) {
		return Ux(this, e);
	},
	readonly() {
		return Gx(this);
	},
	describe(e) {
		let t = this.clone();
		return rv.add(t, { description: e }), t;
	},
	meta(...e) {
		if (e.length === 0) return rv.get(this);
		let t = this.clone();
		return rv.add(t, e[0]), t;
	},
	isOptional() {
		return this.safeParse(void 0).success;
	},
	isNullable() {
		return this.safeParse(null).success;
	},
	apply(e, ...t) {
		return t.length === 0 ? e(this) : e(this, ...t);
	},
	get "~standard"() {
		return dm(this, "~standard", {
			...ig(this),
			jsonSchema: {
				input: Cy(this, "input"),
				output: Cy(this, "output")
			}
		});
	},
	set "~standard"(e) {
		um(this, "~standard", e);
	},
	parse: function e(t, n) {
		return _b(this, t, n, { callee: e });
	},
	parseAsync: async function e(t, n) {
		return await vb(this, t, n, { callee: e });
	},
	safeParse(e, t) {
		return yb(this, e, t);
	},
	async safeParseAsync(e, t) {
		return bb(this, e, t);
	},
	get spa() {
		return this?.safeParseAsync;
	},
	set spa(e) {
		um(this, "spa", e);
	},
	validate(e, t) {
		return Km(this, e, t);
	},
	validateAsync(e, t) {
		return Jm(this, e, t);
	},
	encode: function e(t, n) {
		return xb(this, t, n, { callee: e });
	},
	decode: function e(t, n) {
		return Sb(this, t, n, { callee: e });
	},
	encodeAsync: async function e(t, n) {
		return await Cb(this, t, n, { callee: e });
	},
	decodeAsync: async function e(t, n) {
		return await wb(this, t, n, { callee: e });
	},
	safeEncode(e, t) {
		return Tb(this, e, t);
	},
	safeDecode(e, t) {
		return Eb(this, e, t);
	},
	async safeEncodeAsync(e, t) {
		return Db(this, e, t);
	},
	async safeDecodeAsync(e, t) {
		return Ob(this, e, t);
	},
	toJSONSchema(e) {
		return Sy(this, {})(e);
	},
	get description() {
		return rv.get(this)?.description;
	},
	get _def() {
		return this._zod.def;
	}
}), jb = /*@__PURE__*/ I("_ZodString", (e, t) => {
	ag.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Ry(e, t, n, r);
}, /*@__PURE__*/ fm({
	format: (e) => H(e).format ?? null,
	minLength: (e) => H(e).minimum ?? null,
	maxLength: (e) => H(e).maximum ?? null
}, {
	regex(...e) {
		return this.check(/* @__PURE__ */ Jv(...e));
	},
	includes(...e) {
		return this.check(/* @__PURE__ */ Zv(...e));
	},
	startsWith(...e) {
		return this.check(/* @__PURE__ */ Qv(...e));
	},
	endsWith(...e) {
		return this.check(/* @__PURE__ */ $v(...e));
	},
	min(...e) {
		return this.check(/* @__PURE__ */ Kv(...e));
	},
	max(...e) {
		return this.check(/* @__PURE__ */ Gv(...e));
	},
	length(...e) {
		return this.check(/* @__PURE__ */ qv(...e));
	},
	nonempty(...e) {
		return this.check(/* @__PURE__ */ Kv(1, ...e));
	},
	lowercase(e) {
		return this.check(/* @__PURE__ */ Yv(e));
	},
	uppercase(e) {
		return this.check(/* @__PURE__ */ Xv(e));
	},
	trim() {
		return this.check(/* @__PURE__ */ ny());
	},
	normalize(...e) {
		return this.check(/* @__PURE__ */ ty(...e));
	},
	toLowerCase() {
		return this.check(/* @__PURE__ */ ry());
	},
	toUpperCase() {
		return this.check(/* @__PURE__ */ iy());
	},
	slugify() {
		return this.check(/* @__PURE__ */ ay());
	}
})), Mb = /*@__PURE__*/ I("ZodString", (e, t) => {
	ag.init(e, t), jb.init(e, t);
}, {
	email(e) {
		return this.check(/* @__PURE__ */ ov(Lb, e));
	},
	url(e) {
		return this.check(/* @__PURE__ */ fv(Bb, e));
	},
	jwt(e) {
		return this.check(/* @__PURE__ */ Dv(tx, e));
	},
	emoji(e) {
		return this.check(/* @__PURE__ */ pv(Vb, e));
	},
	guid(e) {
		return this.check(/* @__PURE__ */ sv(Rb, e));
	},
	uuid(e) {
		return this.check(/* @__PURE__ */ cv(zb, e));
	},
	uuidv4(e) {
		return this.check(/* @__PURE__ */ lv(zb, e));
	},
	uuidv6(e) {
		return this.check(/* @__PURE__ */ uv(zb, e));
	},
	uuidv7(e) {
		return this.check(/* @__PURE__ */ dv(zb, e));
	},
	nanoid(e) {
		return this.check(/* @__PURE__ */ mv(Hb, e));
	},
	cuid(e) {
		return this.check(/* @__PURE__ */ hv(Ub, e));
	},
	cuid2(e) {
		return this.check(/* @__PURE__ */ gv(Wb, e));
	},
	ulid(e) {
		return this.check(/* @__PURE__ */ _v(Gb, e));
	},
	base64(e) {
		return this.check(/* @__PURE__ */ wv(Qb, e));
	},
	base64url(e) {
		return this.check(/* @__PURE__ */ Tv($b, e));
	},
	xid(e) {
		return this.check(/* @__PURE__ */ vv(Kb, e));
	},
	ksuid(e) {
		return this.check(/* @__PURE__ */ yv(qb, e));
	},
	ipv4(e) {
		return this.check(/* @__PURE__ */ bv(Jb, e));
	},
	ipv6(e) {
		return this.check(/* @__PURE__ */ xv(Yb, e));
	},
	cidrv4(e) {
		return this.check(/* @__PURE__ */ Sv(Xb, e));
	},
	cidrv6(e) {
		return this.check(/* @__PURE__ */ Cv(Zb, e));
	},
	e164(e) {
		return this.check(/* @__PURE__ */ Ev(ex, e));
	},
	datetime(e) {
		return this.check(/* @__PURE__ */ Ov(Nb, e));
	},
	date(e) {
		return this.check(/* @__PURE__ */ kv(Pb, e));
	},
	time(e) {
		return this.check(/* @__PURE__ */ Av(Fb, e));
	},
	duration(e) {
		return this.check(/* @__PURE__ */ jv(Ib, e));
	}
});
function W(e) {
	return /* @__PURE__ */ av(Mb, e);
}
var G = /*@__PURE__*/ I("ZodStringFormat", (e, t) => {
	z.init(e, t), jb.init(e, t);
}), Nb = /*@__PURE__*/ I("ZodISODateTime", (e, t) => {
	wg.init(e, t), G.init(e, t);
}), Pb = /*@__PURE__*/ I("ZodISODate", (e, t) => {
	Tg.init(e, t), G.init(e, t);
}), Fb = /*@__PURE__*/ I("ZodISOTime", (e, t) => {
	Eg.init(e, t), G.init(e, t);
}), Ib = /*@__PURE__*/ I("ZodISODuration", (e, t) => {
	Dg.init(e, t), G.init(e, t);
}), Lb = /*@__PURE__*/ I("ZodEmail", (e, t) => {
	cg.init(e, t), G.init(e, t);
}), Rb = /*@__PURE__*/ I("ZodGUID", (e, t) => {
	og.init(e, t), G.init(e, t);
}), zb = /*@__PURE__*/ I("ZodUUID", (e, t) => {
	sg.init(e, t), G.init(e, t);
}), Bb = /*@__PURE__*/ I("ZodURL", (e, t) => {
	gg.init(e, t), G.init(e, t);
}), Vb = /*@__PURE__*/ I("ZodEmoji", (e, t) => {
	_g.init(e, t), G.init(e, t);
}), Hb = /*@__PURE__*/ I("ZodNanoID", (e, t) => {
	vg.init(e, t), G.init(e, t);
}), Ub = /*@__PURE__*/ I("ZodCUID", (e, t) => {
	yg.init(e, t), G.init(e, t);
}), Wb = /*@__PURE__*/ I("ZodCUID2", (e, t) => {
	bg.init(e, t), G.init(e, t);
}), Gb = /*@__PURE__*/ I("ZodULID", (e, t) => {
	xg.init(e, t), G.init(e, t);
}), Kb = /*@__PURE__*/ I("ZodXID", (e, t) => {
	Sg.init(e, t), G.init(e, t);
}), qb = /*@__PURE__*/ I("ZodKSUID", (e, t) => {
	Cg.init(e, t), G.init(e, t);
}), Jb = /*@__PURE__*/ I("ZodIPv4", (e, t) => {
	Og.init(e, t), G.init(e, t);
}), Yb = /*@__PURE__*/ I("ZodIPv6", (e, t) => {
	jg.init(e, t), G.init(e, t);
}), Xb = /*@__PURE__*/ I("ZodCIDRv4", (e, t) => {
	Mg.init(e, t), G.init(e, t);
}), Zb = /*@__PURE__*/ I("ZodCIDRv6", (e, t) => {
	Pg.init(e, t), G.init(e, t);
}), Qb = /*@__PURE__*/ I("ZodBase64", (e, t) => {
	Lg.init(e, t), G.init(e, t);
}), $b = /*@__PURE__*/ I("ZodBase64URL", (e, t) => {
	Bg.init(e, t), G.init(e, t);
}), ex = /*@__PURE__*/ I("ZodE164", (e, t) => {
	Vg.init(e, t), G.init(e, t);
}), tx = /*@__PURE__*/ I("ZodJWT", (e, t) => {
	Ug.init(e, t), G.init(e, t);
}), nx = /*@__PURE__*/ I("ZodNumber", (e, t) => {
	Wg.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => zy(e, t, n, r), e.isFinite = !0;
}, /*@__PURE__*/ fm({
	minValue: (e) => {
		let { minimum: t, exclusiveMinimum: n } = H(e);
		return Math.max(t ?? -Infinity, n ?? -Infinity);
	},
	maxValue: (e) => {
		let { maximum: t, exclusiveMaximum: n } = H(e);
		return Math.min(t ?? Infinity, n ?? Infinity);
	},
	isInt: (e) => {
		let { isInt: t, multipleOf: n } = H(e);
		return !!t || !!n?.some(Number.isSafeInteger);
	},
	format: (e) => H(e).format ?? null
}, {
	gt(e, t) {
		return this.check(/* @__PURE__ */ Hv(e, t));
	},
	gte(e, t) {
		return this.check(/* @__PURE__ */ Uv(e, t));
	},
	min(e, t) {
		return this.check(/* @__PURE__ */ Uv(e, t));
	},
	lt(e, t) {
		return this.check(/* @__PURE__ */ Bv(e, t));
	},
	lte(e, t) {
		return this.check(/* @__PURE__ */ Vv(e, t));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ Vv(e, t));
	},
	int(e) {
		return this.check(ix(e));
	},
	safe(e) {
		return this.check(ix(e));
	},
	positive(e) {
		return this.check(/* @__PURE__ */ Hv(0, e));
	},
	nonnegative(e) {
		return this.check(/* @__PURE__ */ Uv(0, e));
	},
	negative(e) {
		return this.check(/* @__PURE__ */ Bv(0, e));
	},
	nonpositive(e) {
		return this.check(/* @__PURE__ */ Vv(0, e));
	},
	multipleOf(e, t) {
		return this.check(/* @__PURE__ */ Wv(e, t));
	},
	step(e, t) {
		return this.check(/* @__PURE__ */ Wv(e, t));
	},
	finite() {
		return this;
	}
}));
function K(e) {
	return /* @__PURE__ */ Mv(nx, e);
}
var rx = /*@__PURE__*/ I("ZodNumberFormat", (e, t) => {
	Gg.init(e, t), nx.init(e, t);
});
function ix(e) {
	return /* @__PURE__ */ Nv(rx, e);
}
var ax = /*@__PURE__*/ I("ZodBoolean", (e, t) => {
	Kg.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => By(e, t, n, r);
});
function ox(e) {
	return /* @__PURE__ */ Pv(ax, e);
}
var sx = /*@__PURE__*/ I("ZodNull", (e, t) => {
	qg.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Vy(e, t, n, r);
});
function cx(e) {
	return /* @__PURE__ */ Fv(sx, e);
}
var lx = /*@__PURE__*/ I("ZodAny", (e, t) => {
	Jg.init(e, t), U.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function ux() {
	return /* @__PURE__ */ Iv(lx);
}
var dx = /*@__PURE__*/ I("ZodUnknown", (e, t) => {
	Yg.init(e, t), U.init(e, t), e._zod.processJSONSchema = (e, t, n) => void 0;
});
function fx() {
	return /* @__PURE__ */ Lv(dx);
}
var px = /*@__PURE__*/ I("ZodNever", (e, t) => {
	Xg.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Hy(e, t, n, r);
});
function mx(e) {
	return /* @__PURE__ */ Rv(px, e);
}
var hx = /*@__PURE__*/ I("ZodDate", (e, t) => {
	Zg.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Uy(e, t, n, r), e.min = (t, n) => e.check(/* @__PURE__ */ Uv(t, n)), e.max = (t, n) => e.check(/* @__PURE__ */ Vv(t, n));
}, /*@__PURE__*/ fm({
	minDate: (e) => {
		let { minimum: t } = H(e);
		return t ? new Date(t) : null;
	},
	maxDate: (e) => {
		let { maximum: t } = H(e);
		return t ? new Date(t) : null;
	}
}, {})), gx = /*@__PURE__*/ I("ZodArray", (e, t) => {
	Ab(), t_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Jy(e, t, n, r), e.element = t.element;
}, {
	min(e, t) {
		return this.check(/* @__PURE__ */ Kv(e, t));
	},
	nonempty(e) {
		return this.check(/* @__PURE__ */ Kv(1, e));
	},
	max(e, t) {
		return this.check(/* @__PURE__ */ Gv(e, t));
	},
	length(e, t) {
		return this.check(/* @__PURE__ */ qv(e, t));
	},
	unwrap() {
		return this.element;
	}
});
function q(e, t) {
	return /* @__PURE__ */ oy(gx, e, t);
}
var _x = /*@__PURE__*/ I("ZodObject", (e, t) => {
	Ab(), s_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Xy(e, t, n, r), vm(e, "shape", (e) => e._zod.def.shape, !1);
}, {
	keyof() {
		return wx(Object.keys(this._zod.def.shape));
	},
	catchall(e) {
		return this.clone(N(this._zod.def, { catchall: e }));
	},
	passthrough() {
		return this.clone(N(this._zod.def, { catchall: fx() }));
	},
	loose() {
		return this.clone(N(this._zod.def, { catchall: fx() }));
	},
	strict() {
		return this.clone(N(this._zod.def, { catchall: mx() }));
	},
	strip() {
		return this.clone(N(this._zod.def, { catchall: void 0 }));
	},
	extend(e) {
		return Gp(this, e);
	},
	safeExtend(e) {
		return qp(this, e);
	},
	merge(e) {
		return Jp(this, e);
	},
	pick(e) {
		return Hp(this, e);
	},
	omit(e) {
		return Wp(this, e);
	},
	partial(...e) {
		return Yp(Ox, this, e[0]);
	},
	exactPartial(...e) {
		return Yp(Ax, this, e[0], "exactPartial");
	},
	required(...e) {
		return Xp(Rx, this, e[0]);
	}
});
function J(e, t) {
	return new _x({
		type: "object",
		shape: e ?? {},
		...P(t)
	});
}
var vx = /*@__PURE__*/ I("ZodUnion", (e, t) => {
	l_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Zy(e, t, n, r), e.options = t.options;
});
function Y(e, t) {
	return new vx({
		type: "union",
		options: e,
		...P(t)
	});
}
var yx = /*@__PURE__*/ I("ZodIntersection", (e, t) => {
	u_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Qy(e, t, n, r);
});
function bx(e, t) {
	return new yx({
		type: "intersection",
		left: e,
		right: t
	});
}
var xx = /*@__PURE__*/ I("ZodRecord", (e, t) => {
	Ab(), p_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => nb(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType;
});
function Sx(e, t, n) {
	return !t || !t._zod ? new xx({
		type: "record",
		keyType: W(),
		valueType: e,
		...P(t)
	}) : new xx({
		type: "record",
		keyType: e,
		valueType: t,
		...P(n)
	});
}
var Cx = /*@__PURE__*/ I("ZodEnum", (e, t) => {
	m_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Wy(e, t, n, r), e.enum = t.entries, e.options = [...e._zod.values];
	let n = new Set(Object.keys(t.entries));
	e.extract = (e, r) => {
		let i = {};
		for (let r of e) if (n.has(r)) i[r] = t.entries[r];
		else throw Error(`Key ${r} not found in enum`);
		return new Cx({
			...t,
			checks: [],
			...P(r),
			entries: i
		});
	}, e.exclude = (e, r) => {
		let i = { ...t.entries };
		for (let t of e) if (n.has(t)) delete i[t];
		else throw Error(`Key ${t} not found in enum`);
		return new Cx({
			...t,
			checks: [],
			...P(r),
			entries: i
		});
	};
});
function wx(e, t) {
	return new Cx({
		type: "enum",
		entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
		...P(t)
	});
}
var Tx = /*@__PURE__*/ I("ZodLiteral", (e, t) => {
	h_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Gy(e, t, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", { get() {
		if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
		return t.values[0];
	} });
});
function X(e, t) {
	return new Tx({
		type: "literal",
		values: Array.isArray(e) ? e : [e],
		...P(t)
	});
}
var Ex = /*@__PURE__*/ I("ZodTransform", (e, t) => {
	Ab(), g_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => qy(e, t, n, r), e._zod.parse = (n, r) => {
		if (r.direction === "backward") throw new Em(e.constructor.name);
		n.addIssue = (r) => {
			if (typeof r == "string") n.issues.push(cm(r, n.value, t));
			else {
				let t = r;
				t.fatal && (t.continue = !1), t.code ??= "custom", "input" in t || (t.input = n.value), t.inst ??= e, n.issues.push(cm(t));
			}
		};
		let i = t.transform(n.value, n);
		return i instanceof Promise ? i.then((e) => (n.value = e, n)) : (n.value = i, n);
	};
});
function Dx(e) {
	return new Ex({
		type: "transform",
		transform: e
	});
}
var Ox = /*@__PURE__*/ I("ZodOptional", (e, t) => {
	v_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => fb(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function kx(e) {
	return new Ox({
		type: "optional",
		innerType: e
	});
}
var Ax = /*@__PURE__*/ I("ZodExactOptional", (e, t) => {
	y_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => fb(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function jx(e) {
	return new Ax({
		type: "optional",
		innerType: e
	});
}
var Mx = /*@__PURE__*/ I("ZodNullable", (e, t) => {
	b_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => rb(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Nx(e) {
	return new Mx({
		type: "nullable",
		innerType: e
	});
}
var Px = /*@__PURE__*/ I("ZodDefault", (e, t) => {
	x_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => sb(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function Fx(e, t) {
	return new Px({
		type: "default",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : Pp(t);
		}
	});
}
var Ix = /*@__PURE__*/ I("ZodPrefault", (e, t) => {
	C_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => cb(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Lx(e, t) {
	return new Ix({
		type: "prefault",
		innerType: e,
		get defaultValue() {
			return typeof t == "function" ? t() : Pp(t);
		}
	});
}
var Rx = /*@__PURE__*/ I("ZodNonOptional", (e, t) => {
	w_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => ib(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function zx(e, t) {
	return new Rx({
		type: "nonoptional",
		innerType: e,
		...P(t)
	});
}
var Bx = /*@__PURE__*/ I("ZodCatch", (e, t) => {
	D_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => lb(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function Vx(e, t) {
	return new Bx({
		type: "catch",
		innerType: e,
		catchValue: typeof t == "function" ? t : bm(t)
	});
}
var Hx = /*@__PURE__*/ I("ZodPipe", (e, t) => {
	O_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => ub(e, t, n, r), e.in = t.in, e.out = t.out;
});
function Ux(e, t) {
	return new Hx({
		type: "pipe",
		in: e,
		out: t
	});
}
var Wx = /*@__PURE__*/ I("ZodReadonly", (e, t) => {
	A_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => db(e, t, n, r), e.unwrap = () => e._zod.def.innerType;
});
function Gx(e) {
	return new Wx({
		type: "readonly",
		innerType: e
	});
}
var Kx = /*@__PURE__*/ I("ZodLazy", (e, t) => {
	M_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => pb(e, t, n, r), e.unwrap = () => e._zod.def.getter();
});
function qx(e) {
	return new Kx({
		type: "lazy",
		getter: e
	});
}
var Jx = /*@__PURE__*/ I("ZodCustom", (e, t) => {
	N_.init(e, t), U.init(e, t), e._zod.processJSONSchema = (t, n, r) => Ky(e, t, n, r);
});
function Yx(e, t = {}) {
	return /* @__PURE__ */ sy(Jx, e, t);
}
function Xx(e, t) {
	return /* @__PURE__ */ cy(e, t);
}
// ../../node_modules/.pnpm/zod@4.6.7/node_modules/zod/v4/classic/coerce.js
function Zx(e) {
	return /* @__PURE__ */ zv(hx, e);
}
// src/lib/model/line.model.ts
var Qx = J({
	start: K(),
	end: K(),
	text: W(),
	gutter: W().optional()
}), $x = Qx.extend({
	lineNumber: K(),
	uuid: W().default(lp),
	maxLineWeight: K().default(0),
	flatText: W(),
	html: W(),
	element: ux().optional()
}), eS = J({
	border: W().optional(),
	fill: W().optional()
}), tS = J({
	height: K(),
	x: K(),
	y: K()
}), nS = J({
	x: K(),
	y1: K(),
	y2: K()
}), rS = J({
	uuid: W(),
	annotationUuid: Y([W(), K()]),
	lineNumber: K(),
	path: eS,
	draggable: J({
		start: tS.optional(),
		end: tS.optional()
	}),
	height: tS,
	weight: K()
}), iS = J({
	draws: q(rS).default([]),
	dimensions: nS.optional()
}), aS = J({
	label: W(),
	padding: K(),
	fontSize: K()
}), oS = Y([X("gutter"), X("text")]), sS = Y([W(), K()]), cS = J({
	id: sS,
	start: K(),
	end: K(),
	label: W().optional(),
	textSelection: W().optional()
}), lS = J({ renderStyle: ux() }), uS = J({
	backgroundColor: W(),
	borderColor: W(),
	borderRadius: K(),
	borderWidth: K(),
	gutterWidth: K(),
	gutterGap: K(),
	tagTextColor: W(),
	tagBorderColor: W(),
	tagBackgroundColor: W(),
	tagBorderWidth: K()
}), dS = J({
	default: uS,
	edit: uS,
	active: uS,
	hover: uS
}), fS = J({
	weight: K().optional().nullish(),
	isGutter: ox(),
	render: W(),
	lines: q($x).default([])
}), pS = cS.extend({
	_render: fS,
	_style: dS,
	_drawMetadata: iS,
	_tagMetadata: aS.nullish()
}), mS = J({
	border: W().optional(),
	background: W().optional(),
	borderActive: W().optional(),
	backgroundActive: W().optional(),
	gutterColor: W().optional(),
	color: W().optional(),
	tagBackground: W().optional(),
	tagColor: W().optional()
}), hS = (0, w.default)((e, t) => t <= e ? 0 : t - e), gS = (0, w.default)((e, t, n) => t <= n ? t - e : n - e), _S = (e, t) => ({
	start: hS(e.start, t.start),
	end: gS(e.start, e.end, t.end)
}), vS = (e, t, n) => {
	if (!t) return $x.parse(e);
	if (!ht(e, t)) return null;
	if (!t.ignoreLines) return $x.parse(e);
	let r = e;
	if (r.start < t.start) {
		let e = _S(r, t);
		r = n(r, t.start, r.end, e);
	}
	if (r.end > t.end) {
		let e = _S(r, t);
		r = n(r, r.start, t.end, e);
	}
	return $x.parse(r);
}, yS = (e, t, n) => e.map((e) => vS(e, t, n)).filter(Boolean), bS = (0, w.default)((e, t) => {
	let n = e?.split("\n") ?? [""], r = t;
	return n.map((e, t) => {
		let n = r + e.length + 1, i = $x.parse({
			lineNumber: t,
			start: r,
			end: n,
			id: `line-${t}`,
			text: e,
			html: `${e}`,
			flatText: e
		});
		return r = n, i;
	});
}), xS = (e, t, n, r) => {
	let i = e.flatText.substring(r.start, r.end);
	return $x.parse({
		...e,
		text: i,
		flatText: i,
		html: i,
		start: t,
		end: n
	});
}, SS = (e, t, n) => yS(bS(e, n), t, xS), CS = class extends ap {
	constructor(...e) {
		super(...e), this.name = "PlainTextAdapter_" + Date.now();
	}
	_parse(e) {
		return {
			lines: SS(e, this.limit, this.annotationAdapter.startOffset),
			flatText: e
		};
	}
}, wS = (e = {}) => new CS(e), TS = (0, w.default)((e, t) => {
	e = e.replace(/\r\n/g, "\n").replace(/\u000b/g, "\n");
	let n = /^([0-9/]+[a-z]?)\./g, r = t, i, a, o = e.split("\n"), s = [];
	for (let e = 0; e < o.length; e++) {
		i = r + (o[e].length - 1);
		let t = o[e].match(n);
		a = t ? t[0] : "";
		let c = r + a.length, l = Math.max(i, c), u = o[e].replace(n, ""), d = $x.parse({
			gutter: a,
			text: u,
			start: c,
			end: l,
			id: `line-${e}`,
			html: u,
			flatText: u,
			lineNumber: e
		});
		s.push(d), r = i + 2;
	}
	return s;
}), ES = (e, t, n, r) => {
	let i = e.flatText.substring(r.start, r.end);
	return $x.parse({
		...e,
		text: i,
		flatText: i,
		html: i,
		start: t,
		end: n
	});
}, DS = (e, t, n) => yS(TS(e, n), t, ES), OS = class extends ap {
	constructor(...e) {
		super(...e), this.name = "TextLineAdapter";
	}
	_parse(e) {
		return {
			lines: DS(e, this.limit, this.annotationAdapter.startOffset),
			flatText: e
		};
	}
}, kS = (e = {}) => new OS(e), AS = class {}, jS = class extends AS {
	constructor(...e) {
		super(...e), this.text = "", this.offsetStart = 0, this.textLength = 0;
	}
	setText(e, t) {
		this.text = e ?? "", this.offsetStart = t, this.textLength = this.text.length + t;
	}
	fixOffset(e) {
		return {
			start: e.start,
			end: e.end,
			modified: !1
		};
	}
};
// ../../node_modules/.pnpm/quickselect@3.0.0/node_modules/quickselect/index.js
function MS(e, t, n = 0, r = e.length - 1, i = PS) {
	for (; r > n;) {
		if (r - n > 600) {
			let a = r - n + 1, o = t - n + 1, s = Math.log(a), c = .5 * Math.exp(2 * s / 3), l = .5 * Math.sqrt(s * c * (a - c) / a) * (o - a / 2 < 0 ? -1 : 1);
			MS(e, t, Math.max(n, Math.floor(t - o * c / a + l)), Math.min(r, Math.floor(t + (a - o) * c / a + l)), i);
		}
		let a = e[t], o = n, s = r;
		for (NS(e, n, t), i(e[r], a) > 0 && NS(e, n, r); o < s;) {
			for (NS(e, o, s), o++, s--; i(e[o], a) < 0;) o++;
			for (; i(e[s], a) > 0;) s--;
		}
		i(e[n], a) === 0 ? NS(e, n, s) : (s++, NS(e, s, r)), s <= t && (n = s + 1), t <= s && (r = s - 1);
	}
}
function NS(e, t, n) {
	let r = e[t];
	e[t] = e[n], e[n] = r;
}
function PS(e, t) {
	return e < t ? -1 : +(e > t);
}
// ../../node_modules/.pnpm/rbush@4.0.1/node_modules/rbush/index.js
var FS = class {
	constructor(e = 9) {
		this._maxEntries = Math.max(4, e), this._minEntries = Math.max(2, Math.ceil(this._maxEntries * .4)), this.clear();
	}
	all() {
		return this._all(this.data, []);
	}
	search(e) {
		let t = this.data, n = [];
		if (!qS(e, t)) return n;
		let r = this.toBBox, i = [];
		for (; t;) {
			for (let a = 0; a < t.children.length; a++) {
				let o = t.children[a], s = t.leaf ? r(o) : o;
				qS(e, s) && (t.leaf ? n.push(o) : KS(e, s) ? this._all(o, n) : i.push(o));
			}
			t = i.pop();
		}
		return n;
	}
	collides(e) {
		let t = this.data;
		if (!qS(e, t)) return !1;
		let n = [];
		for (; t;) {
			for (let r = 0; r < t.children.length; r++) {
				let i = t.children[r], a = t.leaf ? this.toBBox(i) : i;
				if (qS(e, a)) {
					if (t.leaf || KS(e, a)) return !0;
					n.push(i);
				}
			}
			t = n.pop();
		}
		return !1;
	}
	load(e) {
		if (!(e && e.length)) return this;
		if (e.length < this._minEntries) {
			for (let t = 0; t < e.length; t++) this.insert(e[t]);
			return this;
		}
		let t = this._build(e.slice(), 0, e.length - 1, 0);
		if (!this.data.children.length) this.data = t;
		else if (this.data.height === t.height) this._splitRoot(this.data, t);
		else {
			if (this.data.height < t.height) {
				let e = this.data;
				this.data = t, t = e;
			}
			this._insert(t, this.data.height - t.height - 1, !0);
		}
		return this;
	}
	insert(e) {
		return e && this._insert(e, this.data.height - 1), this;
	}
	clear() {
		return this.data = JS([]), this;
	}
	remove(e, t) {
		if (!e) return this;
		let n = this.data, r = this.toBBox(e), i = [], a = [], o, s, c;
		for (; n || i.length;) {
			if (n || (n = i.pop(), s = i[i.length - 1], o = a.pop(), c = !0), n.leaf) {
				let r = IS(e, n.children, t);
				if (r !== -1) return n.children.splice(r, 1), i.push(n), this._condense(i), this;
			}
			!c && !n.leaf && KS(n, r) ? (i.push(n), a.push(o), o = 0, s = n, n = n.children[0]) : s ? (o++, n = s.children[o], c = !1) : n = null;
		}
		return this;
	}
	toBBox(e) {
		return e;
	}
	compareMinX(e, t) {
		return e.minX - t.minX;
	}
	compareMinY(e, t) {
		return e.minY - t.minY;
	}
	toJSON() {
		return this.data;
	}
	fromJSON(e) {
		return this.data = e, this;
	}
	_all(e, t) {
		let n = [];
		for (; e;) e.leaf ? t.push(...e.children) : n.push(...e.children), e = n.pop();
		return t;
	}
	_build(e, t, n, r) {
		let i = n - t + 1, a = this._maxEntries, o;
		if (i <= a) return o = JS(e.slice(t, n + 1)), LS(o, this.toBBox), o;
		r || (r = Math.ceil(Math.log(i) / Math.log(a)), a = Math.ceil(i / a ** (r - 1))), o = JS([]), o.leaf = !1, o.height = r;
		let s = Math.ceil(i / a), c = s * Math.ceil(Math.sqrt(a));
		YS(e, t, n, c, this.compareMinX);
		for (let i = t; i <= n; i += c) {
			let t = Math.min(i + c - 1, n);
			YS(e, i, t, s, this.compareMinY);
			for (let n = i; n <= t; n += s) {
				let i = Math.min(n + s - 1, t);
				o.children.push(this._build(e, n, i, r - 1));
			}
		}
		return LS(o, this.toBBox), o;
	}
	_chooseSubtree(e, t, n, r) {
		for (; r.push(t), !(t.leaf || r.length - 1 === n);) {
			let n = Infinity, r = Infinity, i;
			for (let a = 0; a < t.children.length; a++) {
				let o = t.children[a], s = HS(o), c = WS(e, o) - s;
				c < r ? (r = c, n = s < n ? s : n, i = o) : c === r && s < n && (n = s, i = o);
			}
			t = i || t.children[0];
		}
		return t;
	}
	_insert(e, t, n) {
		let r = n ? e : this.toBBox(e), i = [], a = this._chooseSubtree(r, this.data, t, i);
		for (a.children.push(e), zS(a, r); t >= 0 && i[t].children.length > this._maxEntries;) this._split(i, t), t--;
		this._adjustParentBBoxes(r, i, t);
	}
	_split(e, t) {
		let n = e[t], r = n.children.length, i = this._minEntries;
		this._chooseSplitAxis(n, i, r);
		let a = this._chooseSplitIndex(n, i, r), o = JS(n.children.splice(a, n.children.length - a));
		o.height = n.height, o.leaf = n.leaf, LS(n, this.toBBox), LS(o, this.toBBox), t ? e[t - 1].children.push(o) : this._splitRoot(n, o);
	}
	_splitRoot(e, t) {
		this.data = JS([e, t]), this.data.height = e.height + 1, this.data.leaf = !1, LS(this.data, this.toBBox);
	}
	_chooseSplitIndex(e, t, n) {
		let r, i = Infinity, a = Infinity;
		for (let o = t; o <= n - t; o++) {
			let t = RS(e, 0, o, this.toBBox), s = RS(e, o, n, this.toBBox), c = GS(t, s), l = HS(t) + HS(s);
			c < i ? (i = c, r = o, a = l < a ? l : a) : c === i && l < a && (a = l, r = o);
		}
		return r || n - t;
	}
	_chooseSplitAxis(e, t, n) {
		let r = e.leaf ? this.compareMinX : BS, i = e.leaf ? this.compareMinY : VS;
		this._allDistMargin(e, t, n, r) < this._allDistMargin(e, t, n, i) && e.children.sort(r);
	}
	_allDistMargin(e, t, n, r) {
		e.children.sort(r);
		let i = this.toBBox, a = RS(e, 0, t, i), o = RS(e, n - t, n, i), s = US(a) + US(o);
		for (let r = t; r < n - t; r++) {
			let t = e.children[r];
			zS(a, e.leaf ? i(t) : t), s += US(a);
		}
		for (let r = n - t - 1; r >= t; r--) {
			let t = e.children[r];
			zS(o, e.leaf ? i(t) : t), s += US(o);
		}
		return s;
	}
	_adjustParentBBoxes(e, t, n) {
		for (let r = n; r >= 0; r--) zS(t[r], e);
	}
	_condense(e) {
		for (let t = e.length - 1, n; t >= 0; t--) e[t].children.length === 0 ? t > 0 ? (n = e[t - 1].children, n.splice(n.indexOf(e[t]), 1)) : this.clear() : LS(e[t], this.toBBox);
	}
};
function IS(e, t, n) {
	if (!n) return t.indexOf(e);
	for (let r = 0; r < t.length; r++) if (n(e, t[r])) return r;
	return -1;
}
function LS(e, t) {
	RS(e, 0, e.children.length, t, e);
}
function RS(e, t, n, r, i) {
	i ||= JS(null), i.minX = Infinity, i.minY = Infinity, i.maxX = -Infinity, i.maxY = -Infinity;
	for (let a = t; a < n; a++) {
		let t = e.children[a];
		zS(i, e.leaf ? r(t) : t);
	}
	return i;
}
function zS(e, t) {
	return e.minX = Math.min(e.minX, t.minX), e.minY = Math.min(e.minY, t.minY), e.maxX = Math.max(e.maxX, t.maxX), e.maxY = Math.max(e.maxY, t.maxY), e;
}
function BS(e, t) {
	return e.minX - t.minX;
}
function VS(e, t) {
	return e.minY - t.minY;
}
function HS(e) {
	return (e.maxX - e.minX) * (e.maxY - e.minY);
}
function US(e) {
	return e.maxX - e.minX + (e.maxY - e.minY);
}
function WS(e, t) {
	return (Math.max(t.maxX, e.maxX) - Math.min(t.minX, e.minX)) * (Math.max(t.maxY, e.maxY) - Math.min(t.minY, e.minY));
}
function GS(e, t) {
	let n = Math.max(e.minX, t.minX), r = Math.max(e.minY, t.minY), i = Math.min(e.maxX, t.maxX), a = Math.min(e.maxY, t.maxY);
	return Math.max(0, i - n) * Math.max(0, a - r);
}
function KS(e, t) {
	return e.minX <= t.minX && e.minY <= t.minY && t.maxX <= e.maxX && t.maxY <= e.maxY;
}
function qS(e, t) {
	return t.minX <= e.maxX && t.minY <= e.maxY && t.maxX >= e.minX && t.maxY >= e.minY;
}
function JS(e) {
	return {
		children: e,
		height: 1,
		leaf: !0,
		minX: Infinity,
		minY: Infinity,
		maxX: -Infinity,
		maxY: -Infinity
	};
}
function YS(e, t, n, r, i) {
	let a = [t, n];
	for (; a.length;) {
		if (n = a.pop(), t = a.pop(), n - t <= r) continue;
		let o = t + Math.ceil((n - t) / r / 2) * r;
		MS(e, o, t, n, i), a.push(t, o, o, n);
	}
}
// ../../node_modules/.pnpm/tokenizr@2.2.1/node_modules/tokenizr/dst/tokenizr.esm.js
var XS = (e) => e.charCodeAt(0).toString(16).toUpperCase(), ZS = (e, t) => {
	let n = e.length, r = Math.max(t - 20, 0), i = Math.min(t + 20, n), a = (e, t, n) => e.substring(t, t + n).replaceAll(/\\/g, "\\\\").replaceAll(/\x08/g, "\\b").replaceAll(/\t/g, "\\t").replaceAll(/\n/g, "\\n").replaceAll(/\f/g, "\\f").replaceAll(/\r/g, "\\r").replaceAll(/[\x00-\x07\x0B\x0E\x0F]/g, (e) => "\\x0" + XS(e)).replaceAll(/[\x10-\x1F\x80-\xFF]/g, (e) => "\\x" + XS(e)).replaceAll(/[\u0100-\u0FFF]/g, (e) => "\\u0" + XS(e)).replaceAll(/[\u1000-\uFFFF]/g, (e) => "\\u" + XS(e));
	return {
		prologTrunc: r > 0,
		prologText: a(e, r, t - r),
		tokenText: a(e, t, 1),
		epilogText: a(e, t + 1, i - (t + 1)),
		epilogTrunc: i < n
	};
}, QS = class {
	constructor(e, t, n, r = 0, i = 0, a = 0) {
		this.type = e, this.value = t, this.text = n, this.pos = r, this.line = i, this.column = a;
	}
	toString(e = (e, t) => t) {
		return `${e("type", this.type)} (value: ${e("value", JSON.stringify(this.value))}, text: ${e("text", JSON.stringify(this.text))}, pos: ${e("pos", this.pos.toString())}, line: ${e("line", this.line.toString())}, column: ${e("column", this.column.toString())})`;
	}
	isA(e, t) {
		return !(e !== this.type || t !== void 0 && t !== this.value);
	}
}, $S = class extends Error {
	constructor(e, t, n, r, i) {
		super(e), this.name = "ParsingError", this.message = e, this.pos = t, this.line = n, this.column = r, this.input = i;
	}
	toString() {
		let e = ZS(this.input, this.pos), t = `line ${this.line} (column ${this.column}): `, n = e.prologTrunc ? "..." : "\"", r = e.epilogTrunc ? "..." : "\"", i = " ".repeat(t.length + n.length + e.prologText.length);
		return "Parsing Error: " + this.message + "\n" + t + n + e.prologText + e.tokenText + e.epilogText + r + "\n" + i + "^";
	}
}, eC = class {
	constructor(e) {
		this._tokenizr = e, this._data = {}, this._repeat = !1, this._reject = !1, this._ignore = !1, this._match = null;
	}
	data(e, t) {
		let n = this._data[e];
		return arguments.length === 2 && (this._data[e] = t), n;
	}
	info() {
		return {
			line: this._tokenizr._line,
			column: this._tokenizr._column,
			pos: this._tokenizr._pos,
			len: this._match?.[0]?.length ?? 0
		};
	}
	push(e) {
		return this._tokenizr.push(e), this;
	}
	pop() {
		return this._tokenizr.pop();
	}
	state(e) {
		return e === void 0 ? this._tokenizr.state() : (this._tokenizr.state(e), this);
	}
	tag(e) {
		return this._tokenizr.tag(e), this;
	}
	tagged(e) {
		return this._tokenizr.tagged(e);
	}
	untag(e) {
		return this._tokenizr.untag(e), this;
	}
	repeat() {
		return this._tokenizr._log("    REPEAT"), this._repeat = !0, this;
	}
	reject() {
		return this._tokenizr._log("    REJECT"), this._reject = !0, this;
	}
	ignore() {
		return this._tokenizr._log("    IGNORE"), this._ignore = !0, this;
	}
	accept(e, t) {
		return t ??= this._match?.[0], this._tokenizr._log(`    ACCEPT: type: ${e}, value: ${JSON.stringify(t)} (${typeof t}), text: "${this._match?.[0] ?? ""}"`), this._tokenizr._pending.push(new QS(e, t, this._match?.[0] ?? "", this._tokenizr._pos, this._tokenizr._line, this._tokenizr._column)), this;
	}
	stop() {
		return this._tokenizr._stopped = !0, this;
	}
}, tC = class {
	constructor() {
		this._before = null, this._after = null, this._finish = null, this._rules = [], this._debug = !1, this._input = "", this._len = 0, this._eof = !1, this._pos = 0, this._line = 1, this._column = 1, this._state = ["default"], this._tag = {}, this._transaction = [], this._pending = [], this._stopped = !1, this._ctx = new eC(this);
	}
	reset() {
		return this._input = "", this._len = 0, this._eof = !1, this._pos = 0, this._line = 1, this._column = 1, this._state = ["default"], this._tag = {}, this._transaction = [], this._pending = [], this._stopped = !1, this._ctx = new eC(this), this;
	}
	error(e) {
		return new $S(e, this._pos, this._line, this._column, this._input);
	}
	debug(e) {
		return this._debug = e, this;
	}
	_log(e) {
		this._debug && console.log(`tokenizr: ${e}`);
	}
	input(e) {
		if (typeof e != "string") throw Error("parameter \"input\" not a String");
		return this.reset(), this._input = e, this._len = e.length, this;
	}
	push(e) {
		if (arguments.length !== 1) throw Error("invalid number of arguments");
		if (typeof e != "string") throw Error("parameter \"state\" not a String");
		return this._log(`    STATE (PUSH): old: <${this._state[this._state.length - 1]}>, new: <${e}>`), this._state.push(e), this;
	}
	pop() {
		if (arguments.length !== 0) throw Error("invalid number of arguments");
		if (this._state.length < 2) throw Error("no more custom states to pop");
		return this._log(`    STATE (POP): old: <${this._state[this._state.length - 1]}>, new: <${this._state[this._state.length - 2]}>`), this._state.pop();
	}
	state(e) {
		if (arguments.length === 1) {
			if (typeof e != "string") throw Error("parameter \"state\" not a String");
			return this._log(`    STATE (SET): old: <${this._state[this._state.length - 1]}>, new: <${e}>`), this._state[this._state.length - 1] = e, this;
		}
		if (arguments.length === 0) return this._state[this._state.length - 1];
		throw Error("invalid number of arguments");
	}
	tag(e) {
		if (arguments.length !== 1) throw Error("invalid number of arguments");
		if (typeof e != "string") throw Error("parameter \"tag\" not a String");
		return this._log(`    TAG (ADD): ${e}`), this._tag[e] = !0, this;
	}
	tagged(e) {
		if (arguments.length !== 1) throw Error("invalid number of arguments");
		if (typeof e != "string") throw Error("parameter \"tag\" not a String");
		return this._tag[e] === !0;
	}
	untag(e) {
		if (arguments.length !== 1) throw Error("invalid number of arguments");
		if (typeof e != "string") throw Error("parameter \"tag\" not a String");
		return this._log(`    TAG (DEL): ${e}`), delete this._tag[e], this;
	}
	before(e) {
		return this._before = e, this;
	}
	after(e) {
		return this._after = e, this;
	}
	finish(e) {
		return this._finish = e, this;
	}
	rule(e, t, n, r = "unknown") {
		if (arguments.length === 2 && typeof t == "function" ? ([t, n] = [e, t], e = "*") : arguments.length === 3 && typeof t == "function" && ([t, n, r] = [
			e,
			t,
			n
		], e = "*"), typeof e != "string") throw Error("parameter \"state\" not a String");
		if (!(t instanceof RegExp)) throw Error("parameter \"pattern\" not a RegExp");
		if (typeof n != "function") throw Error("parameter \"action\" not a Function");
		if (typeof r != "string") throw Error("parameter \"name\" not a String");
		let i = e.split(/\s*,\s*/g).map((e) => {
			let t = e.split(/\s+/g), n = t.filter((e) => !e.startsWith("#")), r = t.filter((e) => e.startsWith("#")).map((e) => e.slice(1));
			if (n.length !== 1) throw Error("exactly one state required");
			return {
				state: n[0],
				tags: r
			};
		}), a = "y";
		t.multiline && (a += "m"), t.dotAll && (a += "s"), t.ignoreCase && (a += "i"), t.unicode && (a += "u");
		let o = new RegExp(t.source, a);
		return this._log(`RULE: configure rule (state: ${e}, pattern: ${o.source})`), this._rules.push({
			state: i,
			pattern: o,
			action: n,
			name: r
		}), this;
	}
	_progress(e, t) {
		let n = this._line, r = this._column, i = this._input;
		for (let n = e; n < t; n++) {
			let e = i.charAt(n);
			e === "\r" ? (this._line++, this._column = 1, n + 1 < t && i.charAt(n + 1) === "\n" && n++) : e === "\n" ? (this._line++, this._column = 1) : e === "	" ? this._column += 8 - (this._column - 1) % 8 : this._column++;
		}
		this._log(`    PROGRESS: characters: ${t - e}, from: <line ${n}, column ${r}>, to: <line ${this._line}, column ${this._column}>`);
	}
	_tokenize() {
		let e = () => {
			this._eof || (this._finish !== null && this._finish.call(this._ctx, this._ctx), this._eof = !0, this._pending.push(new QS("EOF", "", "", this._pos, this._line, this._column)));
		};
		if (this._stopped || this._pos >= this._len) {
			e();
			return;
		}
		let t = !0;
		for (; t;) {
			if (t = !1, this._debug) {
				let e = ZS(this._input, this._pos), t = Object.keys(this._tag).map((e) => `#${e}`).join(" ");
				this._log(`INPUT: state: <${this._state[this._state.length - 1]}>, tags: <${t}>, text: ` + (e.prologTrunc ? "..." : "\"") + `${e.prologText}<${e.tokenText}>${e.epilogText}` + (e.epilogTrunc ? "..." : "\"") + `, at: <line ${this._line}, column ${this._column}>`);
			}
			for (let n = 0; n < this._rules.length; n++) {
				if (this._debug) {
					let e = this._rules[n].state.map((e) => {
						let t = e.state;
						return e.tags.length > 0 && (t += " " + e.tags.map((e) => `#${e}`).join(" ")), t;
					}).join(", ");
					this._log(`  RULE: state(s): <${e}>, pattern: ${this._rules[n].pattern.source}`);
				}
				let r = !1, i = this._rules[n].state.findIndex((e) => e.state === this._state[this._state.length - 1]);
				if (i < 0 && (i = this._rules[n].state.findIndex((e) => e.state === "*")), i >= 0 && (r = this._rules[n].state[i].tags.every((e) => this._tag[e])), !r) continue;
				this._rules[n].pattern.lastIndex = this._pos;
				let a = this._rules[n].pattern.exec(this._input);
				if (a !== null && a.index === this._pos) {
					if (this._debug && this._log("    MATCHED: " + JSON.stringify(a)), this._ctx._match = a, this._ctx._repeat = !1, this._ctx._reject = !1, this._ctx._ignore = !1, this._before !== null && this._before.call(this._ctx, this._ctx, a, this._rules[n]), this._rules[n].action.call(this._ctx, this._ctx, a), this._after !== null && this._after.call(this._ctx, this._ctx, a, this._rules[n]), this._stopped) {
						e();
						return;
					}
					if (this._ctx._reject) continue;
					if (this._ctx._repeat) {
						t = !0;
						break;
					}
					if (this._ctx._ignore) {
						if (this._progress(this._pos, this._rules[n].pattern.lastIndex), this._pos = this._rules[n].pattern.lastIndex, this._pos >= this._len) {
							e();
							return;
						}
						t = !0;
						break;
					}
					if (this._pending.length > 0) {
						this._progress(this._pos, this._rules[n].pattern.lastIndex), this._pos = this._rules[n].pattern.lastIndex, this._pos >= this._len && e();
						return;
					}
					throw Error("action of pattern \"" + this._rules[n].pattern.source + "\" neither rejected nor accepted any token(s)");
				}
			}
		}
		throw this.error("token not recognized");
	}
	token() {
		if (this._pending.length === 0 && this._tokenize(), this._pending.length > 0) {
			let e = this._pending.shift();
			return this._transaction.length > 0 && this._transaction[0].push(e), this._log(`TOKEN: ${e.toString()}`), e;
		}
		return null;
	}
	tokens() {
		let e = [], t;
		for (; (t = this.token()) !== null;) e.push(t);
		return e;
	}
	peek(e) {
		if (arguments.length === 0 && (e = 0), typeof e != "number" || e < 0) throw Error("parameter \"offset\" not a positive Number");
		for (; e >= this._pending.length;) {
			let e = this._pending.length;
			if (this._tokenize(), this._eof || this._pending.length === e) break;
		}
		if (e >= this._pending.length) throw Error("not enough tokens available for peek operation");
		return this._log(`PEEK: ${this._pending[e].toString()}`), this._pending[e];
	}
	skip(e) {
		e === void 0 && (e = 1);
		for (let t = 0; t < e; t++) if (this.token() === null) throw Error("not enough tokens available for skip operation");
		return this;
	}
	consume(e, t) {
		if (this._pending.length === 0 && this._tokenize(), this._pending.length === 0) throw Error("not enough tokens available for consume operation");
		let n = this.token();
		return this._log(`CONSUME: ${n.toString()}`), (arguments.length === 2 && !n.isA(e, t) || arguments.length === 1 && !n.isA(e)) && (() => {
			throw new $S(`expected: <type: ${e}, value: ${JSON.stringify(t)} (${typeof t})>, found: <type: ${n.type}, value: ${JSON.stringify(n.value)} (${typeof n.value})>`, n.pos, n.line, n.column, this._input);
		})(), n;
	}
	begin() {
		return this._log(`BEGIN: level ${this._transaction.length}`), this._transaction.unshift([]), this;
	}
	depth() {
		if (this._transaction.length === 0) throw Error("cannot determine depth -- no active transaction");
		return this._transaction[0].length;
	}
	commit() {
		if (this._transaction.length === 0) throw Error("cannot commit transaction -- no active transaction");
		let e = this._transaction.shift();
		return this._transaction.length > 0 && (this._transaction[0] = this._transaction[0].concat(e)), this._log(`COMMIT: level ${this._transaction.length}`), this;
	}
	rollback() {
		if (this._transaction.length === 0) throw Error("cannot rollback transaction -- no active transaction");
		let e = this._transaction.shift();
		return this._pending = e.concat(this._pending), this._log(`ROLLBACK: level ${this._transaction.length}`), this;
	}
	alternatives(...e) {
		let t = null, n = !1, r = [];
		for (let i = 0; i < e.length; i++) {
			let a = 0;
			try {
				this.begin(), a = this._transaction.length, t = e[i].call(this), this.commit(), n = !0;
				break;
			} catch (e) {
				for (; this._transaction.length > a;) this.rollback();
				e instanceof Error ? (this._log(`EXCEPTION: ${e.message}`), r.push({
					ex: e,
					depth: this.depth()
				})) : (this._log("EXCEPTION: alternative failed"), r.push({
					ex: /* @__PURE__ */ Error("alternative failed"),
					depth: this.depth()
				})), this.rollback();
				continue;
			}
		}
		if (!n && r.length > 0) throw r.sort((e, t) => t.depth - e.depth), r[0].ex;
		return t;
	}
	static {
		this.Token = QS;
	}
	static {
		this.ParsingError = $S;
	}
	static {
		this.ActionContext = eC;
	}
}, nC = (e) => {
	let t = new tC();
	return t.rule(/†/, (e) => {
		e.accept("start");
	}), t.rule(/\d+\./, (e) => {
		e.ignore();
	}), t.rule(/(\s+)|(,)|\./, (e) => {
		e.ignore();
	}), t.rule(/[^\s,.]+/, (e) => {
		e.accept("token");
	}), t.input(e), t.tokens();
}, rC = class extends jS {
	constructor(e = nC) {
		super(), this.words = [], this.tokenizer = e, this.tree = new FS();
	}
	setText(e, t) {
		(this.text !== e || this.offsetStart !== t) && (super.setText(e, t), this.words = this.parseWords(), this.buildTree());
	}
	parseWords() {
		let e = this.tokenizer(this.text), t = [];
		for (let n of e) if (n.type === "token" || n.type === "start") {
			let e = n.pos + this.offsetStart, r = n.pos + n.text.length + this.offsetStart;
			t.push({
				start: e,
				end: r,
				word: n.text
			});
		}
		return t;
	}
	buildTree() {
		this.tree.clear();
		let e = this.words.map((e) => ({
			minX: e.start,
			maxX: e.end,
			minY: 0,
			maxY: 0,
			word: e
		}));
		this.tree.load(e);
	}
	fixOffset(e) {
		if (this.words.length === 0) return {
			start: e.start,
			end: e.end,
			modified: !1
		};
		let t = this.snapStart(e.start), n = this.snapEnd(e.end), r = t, i = n;
		if (r > i || !this.hasWordInRange(r, i)) {
			let t = Math.floor((e.start + e.end) / 2), n = this.findWordContaining(t) || this.findClosestWord(t);
			n && (r = n.start, i = n.end);
		}
		return {
			start: r,
			end: i,
			modified: r !== e.start || i !== e.end
		};
	}
	snapStart(e) {
		let t = this.findWordContaining(e);
		if (t) {
			if (e < t.start + (t.end - t.start) / 2) return t.start;
			{
				let e = this.findNextWord(t);
				return e ? e.start : t.end + 1;
			}
		}
		return this.findClosestWordStart(e);
	}
	snapEnd(e) {
		let t = this.findWordContaining(e);
		if (t) {
			if (e < t.start + (t.end - t.start) / 2) {
				let e = this.findPreviousWord(t);
				return e ? e.end : t.start - 1;
			}
			return t.end;
		}
		return e > this.textLength ? this.textLength : e;
	}
	findWordContaining(e) {
		let t = this.tree.search({
			minX: e,
			maxX: e,
			minY: 0,
			maxY: 0
		});
		for (let n of t) if (e >= n.word.start && e <= n.word.end) return n.word;
		return null;
	}
	findNextWord(e) {
		let t = this.words.indexOf(e);
		return t >= 0 && t < this.words.length - 1 ? this.words[t + 1] : null;
	}
	findPreviousWord(e) {
		let t = this.words.indexOf(e);
		return t > 0 ? this.words[t - 1] : null;
	}
	findClosestWordStart(e) {
		let t = this.words[0], n = Math.abs(e - t.start);
		for (let r of this.words) {
			let i = Math.abs(e - r.start);
			i < n && (n = i, t = r);
		}
		return t.start;
	}
	findClosestWordEnd(e) {
		let t = this.words[this.words.length - 1], n = Math.abs(e - t.end);
		for (let r of this.words) {
			let i = Math.abs(e - r.end);
			i < n && (n = i, t = r);
		}
		return t.end;
	}
	findClosestWord(e) {
		if (this.words.length === 0) return null;
		let t = this.words[0], n = Math.min(Math.abs(e - t.start), Math.abs(e - t.end));
		for (let r of this.words) {
			let i = Math.min(Math.abs(e - r.start), Math.abs(e - r.end));
			i < n && (n = i, t = r);
		}
		return t;
	}
	hasWordInRange(e, t) {
		for (let n of this.words) if (n.start <= t && n.end >= e) return !0;
		return !1;
	}
	getWords() {
		return this.words;
	}
}, iC = (0, w.default)((e, t, n, r, i = 10) => {
	let a = t - r, o = a - i;
	o < 0 && (o = 0);
	let s = n - r + 1, c = s + i;
	return c > e.length && (c = e.length), {
		prefix: e.substring(o, a),
		exact: e.substring(a, s),
		suffix: e.substring(s, c)
	};
}), Z = W(), aC = Y([
	W().datetime({ offset: !0 }),
	Zx().transform((e) => e.toISOString()),
	X(""),
	cx()
]), oC = W().regex(/^[a-zA-Z]{1,8}(-[a-zA-Z0-9]{1,8})*$/), sC = wx([
	"ltr",
	"rtl",
	"auto"
]), cC = Y([
	X("oa:assessing"),
	X("oa:bookmarking"),
	X("oa:classifying"),
	X("oa:commenting"),
	X("oa:describing"),
	X("oa:editing"),
	X("oa:highlighting"),
	X("oa:identifying"),
	X("oa:linking"),
	X("oa:moderating"),
	X("oa:questioning"),
	X("oa:replying"),
	X("oa:tagging"),
	W()
]), lC = J({
	type: X("FragmentSelector"),
	value: W(),
	conformsTo: Z.optional(),
	refinedBy: qx(() => _C).optional()
}), uC = J({
	type: X("CssSelector"),
	value: W(),
	refinedBy: qx(() => _C).optional()
}), dC = J({
	type: X("XPathSelector"),
	value: W(),
	refinedBy: qx(() => _C).optional()
}), fC = J({
	type: X("TextQuoteSelector"),
	exact: W(),
	prefix: W().optional(),
	suffix: W().optional(),
	refinedBy: qx(() => _C).optional()
}), pC = J({
	type: X("TextPositionSelector"),
	start: K().int().nonnegative(),
	end: K().int().nonnegative(),
	refinedBy: qx(() => _C).optional()
}), mC = J({
	type: X("DataPositionSelector"),
	start: K().int().nonnegative(),
	end: K().int().nonnegative(),
	refinedBy: qx(() => _C).optional()
}), hC = J({
	type: X("SvgSelector"),
	value: W().optional(),
	id: Z.optional(),
	refinedBy: qx(() => _C).optional()
}), gC = J({
	type: X("RangeSelector"),
	startSelector: qx(() => _C),
	endSelector: qx(() => _C),
	refinedBy: qx(() => _C).optional()
}), _C = qx(() => Y([
	lC,
	uC,
	dC,
	fC,
	pC,
	mC,
	hC,
	gC
])), vC = Y([J({
	type: X("TimeState"),
	sourceDate: Y([aC, q(aC)]).optional(),
	sourceDateStart: aC.optional(),
	sourceDateEnd: aC.optional(),
	cachedSource: Z.optional()
}), J({
	type: X("HttpRequestState"),
	value: W()
})]), yC = J({
	type: X("CssStylesheet"),
	id: Z.optional(),
	value: W().optional()
}), bC = wx([
	"Person",
	"Organization",
	"Software"
]), xC = J({
	id: Z.optional(),
	type: Y([bC, q(bC)]).optional(),
	name: Y([W(), q(W())]).optional(),
	nickname: W().optional(),
	email: Y([W(), q(W())]).optional(),
	email_sha1: Y([W(), q(W())]).optional(),
	homepage: Y([Z, q(Z)]).optional()
}), SC = J({
	id: Z.optional(),
	type: W().optional()
}), CC = J({
	"@context": Y([W(), q(Y([W(), Sx(W(), W())]))]).optional(),
	id: Z.optional(),
	format: Y([W(), q(W())]).optional(),
	language: Y([oC, q(oC)]).optional(),
	processingLanguage: oC.optional(),
	textDirection: sC.optional(),
	accessibility: Y([W(), q(W())]).optional(),
	rights: Y([Z, q(Z)]).optional(),
	canonical: Z.optional(),
	via: Y([Z, q(Z)]).optional(),
	creator: Y([xC, q(xC)]).optional(),
	created: aC.optional(),
	modified: aC.optional(),
	audience: Y([SC, q(SC)]).optional(),
	scope: Z.optional()
}), wC = Y([X("TextualBody"), q(W()).refine((e) => e.includes("TextualBody"), { message: "Type array must include \"TextualBody\"" })]), TC = CC.extend({
	type: wC,
	value: W(),
	purpose: Y([cC, q(cC)]).optional()
}).passthrough(), EC = CC.extend({
	type: X("SpecificResource").optional(),
	source: Z,
	selector: Y([_C, q(_C)]).optional(),
	state: Y([vC, q(vC)]).optional(),
	styleClass: W().optional(),
	renderedVia: Y([xC, q(xC)]).optional(),
	purpose: Y([cC, q(cC)]).optional()
}).passthrough(), DC = CC.extend({
	id: Z,
	type: Y([W(), q(W())]).optional(),
	purpose: Y([cC, q(cC)]).optional()
}).passthrough(), OC = Y([
	TC,
	EC,
	DC,
	J({
		type: X("Choice"),
		items: q(Y([
			TC,
			EC,
			DC
		]))
	}),
	Sx(W(), fx()),
	Z
]), kC = Y([
	EC,
	DC,
	Z
]), AC = J({
	"@context": Y([X("http://www.w3.org/ns/anno.jsonld"), q(W())]).optional(),
	id: Z,
	type: X("Annotation"),
	body: Y([OC, q(OC)]).optional(),
	target: Y([kC, q(kC)]),
	motivation: Y([cC, q(cC)]).optional(),
	creator: Y([xC, q(xC)]).optional(),
	created: aC.optional(),
	modified: aC.optional(),
	generator: Y([xC, q(xC)]).optional(),
	generated: aC.optional(),
	audience: Y([SC, q(SC)]).optional(),
	rights: Y([Z, q(Z)]).optional(),
	canonical: Z.optional(),
	via: Y([Z, q(Z)]).optional(),
	stylesheet: Y([yC, Z]).optional()
}), jC = J({
	id: Z,
	type: X("AnnotationPage"),
	partOf: Z.optional(),
	startIndex: K().int().nonnegative().optional(),
	next: Z.optional(),
	prev: Z.optional(),
	items: q(AC).optional()
});
J({
	"@context": Y([X("http://www.w3.org/ns/anno.jsonld"), q(W())]).optional(),
	id: Z,
	type: X("AnnotationCollection"),
	label: W().optional(),
	total: K().int().nonnegative().optional(),
	first: Y([jC, Z]).optional(),
	last: Z.optional()
});
// ../w3c/utils/src/lib/annotation/annotation-helpers.ts
var MC = (e) => e === void 0 ? [] : Array.isArray(e) ? e : [e], NC = (e) => typeof e == "string", PC = (e) => TC.safeParse(e).success, FC = (e) => !NC(e) && EC.safeParse(e).success, IC = (e) => MC(e.target), LC = (e) => IC(e).filter(FC).flatMap((e) => MC(e.selector)), RC = (e) => (t) => LC(t).filter((t) => !NC(t) && t.type === e), zC = RC("TextQuoteSelector"), BC = RC("TextPositionSelector"), VC = (e) => JSON.parse(JSON.stringify(e)), Q = (e) => e === void 0 ? [] : Array.isArray(e) ? e : [e], HC = (e) => Q(e.target), UC = (e) => Q(e.body), WC = (e, t) => {
	let n = [...Q(e), ...Q(t)];
	return n.length === 0 ? void 0 : n.length === 1 ? n[0] : n;
}, GC = (e, t) => {
	if (typeof e == "string") return !1;
	let n = e.type;
	return n === void 0 ? !1 : Array.isArray(n) ? n.includes(t) : n === t;
}, KC = (e, t) => {
	let n = [.../* @__PURE__ */ new Set([...Q(e), ...Q(t)])];
	return n.length === 0 ? void 0 : n.length === 1 ? n[0] : n;
}, qC = (e, t) => {
	let n = t.type, r = [...Q(e.selector).filter((e) => e.type !== n), t];
	return {
		...e,
		selector: r.length === 1 ? r[0] : r
	};
}, JC = (e, t) => {
	let n = Q(e.selector).filter((e) => e.type !== t);
	return {
		...e,
		selector: n.length === 0 ? void 0 : n.length === 1 ? n[0] : n
	};
}, YC = class e {
	state;
	constructor(e) {
		this.state = e ? VC(e) : {
			"@context": "http://www.w3.org/ns/anno.jsonld",
			type: "Annotation"
		};
	}
	clone() {
		return new e(VC(this.state));
	}
	setId(e) {
		return this.state.id = e, this;
	}
	setContext(e) {
		return this.state["@context"] = e, this;
	}
	addContext(e) {
		let t = this.state["@context"], n = t === void 0 ? [] : Array.isArray(t) ? [...t] : [t];
		return n.includes(e) || n.push(e), this.state["@context"] = n.length === 1 ? n[0] : n, this;
	}
	setMotivation(e) {
		return this.state.motivation = e, this;
	}
	addMotivation(e) {
		let t = Q(this.state.motivation), n = [.../* @__PURE__ */ new Set([...t, e])];
		return this.state.motivation = n.length === 1 ? n[0] : n, this;
	}
	removeMotivation(e) {
		let t = Q(this.state.motivation).filter((t) => t !== e);
		return this.state.motivation = t.length === 0 ? void 0 : t.length === 1 ? t[0] : t, this;
	}
	setTarget(e) {
		return this.state.target = e, this;
	}
	addTarget(e) {
		let t = HC(this.state);
		return this.state.target = [...t, e], this;
	}
	replaceTarget(e, t) {
		let n = HC(this.state).map((n) => typeof n == "string" ? n === e ? t : n : FC(n) && n.source === e ? t : n);
		return this.state.target = n.length === 1 ? n[0] : n, this;
	}
	removeTarget(e) {
		let t = HC(this.state).filter((t) => typeof t == "string" ? t !== e : !FC(t) || t.source !== e);
		return this.state.target = t.length === 1 ? t[0] : t, this;
	}
	updateTextQuoteSelector(e, t) {
		return this._upsertSelectorOnTarget({
			type: "TextQuoteSelector",
			...e
		}, t);
	}
	updateTextPositionSelector(e, t) {
		return this._upsertSelectorOnTarget({
			type: "TextPositionSelector",
			...e
		}, t);
	}
	updateFragmentSelector(e, t) {
		return this._upsertSelectorOnTarget({
			type: "FragmentSelector",
			...e
		}, t);
	}
	updateSvgSelector(e, t) {
		return this._upsertSelectorOnTarget({
			type: "SvgSelector",
			...e
		}, t);
	}
	removeTextQuoteSelector(e) {
		return this._removeSelectorFromTarget("TextQuoteSelector", e);
	}
	removeTextPositionSelector(e) {
		return this._removeSelectorFromTarget("TextPositionSelector", e);
	}
	removeFragmentSelector(e) {
		return this._removeSelectorFromTarget("FragmentSelector", e);
	}
	setBody(e) {
		return this.state.body = e, this;
	}
	addBody(e) {
		let t = UC(this.state);
		return this.state.body = [...t, e], this;
	}
	updateTextualBody(e, t, n) {
		let r = {
			type: "TextualBody",
			value: e,
			...t ? { purpose: t } : {},
			...n
		};
		if (!t) return this.updateBodyByType("TextualBody", r);
		let i = UC(this.state), a = i.findIndex((e) => PC(e) && Q(e.purpose).includes(t)), o = a === -1 ? [...i, r] : i.map((e, t) => t === a ? r : e);
		return this.state.body = o.length === 1 ? o[0] : o, this;
	}
	updateBodyByType(e, t) {
		let n = UC(this.state), r = n.findIndex((t) => GC(t, e)), i = r === -1 ? [...n, t] : n.map((e, n) => n === r ? t : e);
		return this.state.body = i.length === 1 ? i[0] : i, this;
	}
	removeTextualBody(e) {
		let t = UC(this.state).filter((t) => PC(t) ? e ? !Q(t.purpose).includes(e) : !1 : !0);
		return this.state.body = t.length === 0 ? void 0 : t.length === 1 ? t[0] : t, this;
	}
	setCreator(e) {
		return this.state.creator = e, this;
	}
	setGenerator(e) {
		return this.state.generator = e, this;
	}
	setCreated(e) {
		return this.state.created = e instanceof Date ? e.toISOString() : e, this;
	}
	setModified(e) {
		return this.state.modified = e instanceof Date ? e.toISOString() : e, this;
	}
	touch() {
		return this.state.modified = (/* @__PURE__ */ new Date()).toISOString(), this;
	}
	setStylesheet(e) {
		return this.state.stylesheet = e, this;
	}
	merge(e) {
		let t = VC(e);
		return t["@context"] !== void 0 && (this.state["@context"] = t["@context"]), t.id !== void 0 && (this.state.id = t.id), t.type !== void 0 && (this.state.type = t.type), t.created !== void 0 && (this.state.created = t.created), t.modified !== void 0 && (this.state.modified = t.modified), t.generated !== void 0 && (this.state.generated = t.generated), t.canonical !== void 0 && (this.state.canonical = t.canonical), t.stylesheet !== void 0 && (this.state.stylesheet = t.stylesheet), t.motivation !== void 0 && (this.state.motivation = KC(this.state.motivation, t.motivation)), t.rights !== void 0 && (this.state.rights = KC(this.state.rights, t.rights)), t.via !== void 0 && (this.state.via = KC(this.state.via, t.via)), t.target !== void 0 && (this.state.target = WC(this.state.target, t.target)), t.body !== void 0 && (this.state.body = WC(this.state.body, t.body)), t.creator !== void 0 && (this.state.creator = WC(this.state.creator, t.creator)), t.generator !== void 0 && (this.state.generator = WC(this.state.generator, t.generator)), t.audience !== void 0 && (this.state.audience = WC(this.state.audience, t.audience)), this;
	}
	getTextQuoteSelector(e) {
		let t = this.state;
		return e ? HC(this.state).filter((t) => FC(t) && t.source === e).flatMap((e) => Q(e.selector).filter((e) => e.type === "TextQuoteSelector")) : zC(t);
	}
	getTextPositionSelector(e) {
		let t = this.state;
		return e ? HC(this.state).filter((t) => FC(t) && t.source === e).flatMap((e) => Q(e.selector).filter((e) => e.type === "TextPositionSelector")) : BC(t);
	}
	getFragmentSelector(e) {
		return HC(this.state).filter((t) => FC(t) && (!e || t.source === e)).flatMap((e) => Q(e.selector).filter((e) => e.type === "FragmentSelector"));
	}
	getBodiesByType(e) {
		return UC(this.state).filter((t) => GC(t, e));
	}
	getBodiesByPurpose(e) {
		return UC(this.state).filter((t) => {
			if (typeof t == "string") return !1;
			let n = t.purpose;
			return n === void 0 ? !1 : !e || Q(n).includes(e);
		});
	}
	getSpecificResourceTargets(e) {
		return HC(this.state).filter((t) => FC(t) && (!e || t.source === e));
	}
	getSourceUri() {
		return this.getSpecificResourceTargets()[0]?.source;
	}
	peek() {
		return VC(this.state);
	}
	build() {
		let e = AC.safeParse(this.state);
		if (!e.success) {
			let t = e.error.issues.map((e) => `  • ${e.path.join(".")} — ${e.message}`).join("\n");
			throw Error(`Invalid W3C Annotation:\n${t}`);
		}
		return e.data;
	}
	safeBuild() {
		let e = AC.safeParse(this.state);
		return e.success ? {
			success: !0,
			data: e.data
		} : {
			success: !1,
			errors: e.error.issues
		};
	}
	validate() {
		let e = AC.safeParse(this.state);
		return e.success ? [] : e.error.issues;
	}
	_findOrCreateSpecificResource(e) {
		let t = HC(this.state), n = t.find((t) => FC(t) ? !e || t.source === e : !1);
		if (n) return n;
		if (e) {
			let n = {
				type: "SpecificResource",
				source: e
			};
			return this.state.target = [...t, n], n;
		}
		return null;
	}
	_upsertSelectorOnTarget(e, t) {
		let n = this._findOrCreateSpecificResource(t);
		if (!n) throw Error(t ? `No SpecificResource target found with source "${t}"` : "No SpecificResource target found. Provide a sourceUri to create one.");
		let r = qC(n, e), i = HC(this.state).map((e) => e === n ? r : e);
		return this.state.target = i.length === 1 ? i[0] : i, this;
	}
	_removeSelectorFromTarget(e, t) {
		let n = HC(this.state).map((n) => !FC(n) || t && n.source !== t ? n : JC(n, e));
		return this.state.target = n.length === 1 ? n[0] : n, this;
	}
}, XC = (e) => new YC(e), ZC = {
	INVALID_ANNOTATION: "Invalid annotation",
	INVALID_LINE: "Invalid line"
}, QC = class {
	constructor() {
		this.eventMap = /* @__PURE__ */ new Map(), this.errorSet = [], this.eventMap.set("all", []);
	}
	register(e, t) {
		this.eventMap.has(e) || this.eventMap.set(e, []), this.eventMap.get(e)?.push(t);
	}
	registerError(e) {
		this.errorSet.push(e);
	}
	sendError(e, t, ...n) {
		A.warn(`[${ZC[e]}] - `, t, ...n), this.errorSet.forEach((r) => r({
			code: e,
			error: ZC[e],
			message: t,
			params: n
		}));
	}
	sendEvent(e, t, n) {
		let r = [this.eventMap.get(e), this.eventMap.get("all")].flat();
		for (let i of r) i && i({
			event: e,
			mouseEvent: n,
			data: t
		});
	}
}, $C = class {
	constructor() {
		this.eventMap = /* @__PURE__ */ new Map(), this.block = !1;
	}
	on(e, t) {
		return this.eventMap.has(e) || this.eventMap.set(e, []), this.eventMap.get(e)?.push(t), this;
	}
	get isBlocking() {
		return this.block;
	}
	blockEvents(e) {
		A.debug("InternalEventListener", `Events  "blocked": ${e}`), this.block = !0;
	}
	unBlockEvents(e) {
		A.debug("InternalEventListener", `Events "unblocked": ${e}`), this.block = !1;
	}
	sendEvent(e, t, n) {
		let r = this.eventMap.get(e) ?? [];
		for (let i of r) i && i({
			event: e,
			mouseEvent: n,
			data: t
		});
	}
}, $ = class {
	constructor(e) {
		this.annotationModule = e, this.eventListener = this.inject(QC), this.internalEventListener = this.inject($C);
	}
	inject(e) {
		return this.annotationModule.inject(e);
	}
	getSnapper() {
		return this.annotationModule.getSnapper();
	}
	get textAdapter() {
		return this.annotationModule.getTextAdapter();
	}
	get annotationAdapter() {
		return this.annotationModule.getAnnotationAdapter();
	}
}, ew = class extends $ {
	setTagFn(e) {
		this.tagFn = e;
	}
	getTagConfig(e, t) {
		if (!this.tagFn || !t.renderTag) return null;
		let n = this.tagFn(e);
		return n ? aS.parse({
			label: n,
			padding: 1,
			fontSize: 8
		}) : null;
	}
}, tw = (e, t, n = !0) => {
	if (e.start === t.start) {
		let r = n ? -1 : 1, i = n ? 1 : -1;
		return t.end < e.end ? r : i;
	}
	return e.start < t.start ? -1 : 1;
}, nw = class e {
	static init(t) {
		return new e(t);
	}
	constructor(e) {
		this.tree = new FS(), this.annotationById = /* @__PURE__ */ new Map();
		let t = e.map((e) => (this.annotationById.set(e.id, e), this.toRBushItem(e)));
		this.tree.load(t);
	}
	toRBushItem(e) {
		return {
			minX: e.start,
			maxX: e.end,
			minY: 0,
			maxY: 0,
			annotation: e
		};
	}
	overlaps(e, t) {
		return e.start < t.end && t.start < e.end;
	}
	findCandidates(e) {
		return e.start === e.end ? [] : this.tree.search({
			minX: e.start,
			maxX: e.end,
			minY: 0,
			maxY: 0
		});
	}
	isMatchingCandidate(e, t) {
		return e.annotation.id !== t.id && this.overlaps(t, e.annotation);
	}
	getOverlaps(e) {
		return this.findCandidates(e).filter((t) => this.isMatchingCandidate(t, e)).map((e) => e.annotation);
	}
	hasOverlap(e) {
		return this.findCandidates(e).some((t) => this.isMatchingCandidate(t, e));
	}
}, rw = class e {
	static calculate(t, n) {
		return new e(t, n);
	}
	constructor(e, t) {
		this.annotations = e, this.annotationRenders = t, this.totalMaxWeight = 0, this.annotationOverlap = nw.init(e), e.forEach((e) => {
			e._render.weight = null;
		});
		let n = this.assignWeights();
		this.renderWeights = n.renderWeights, this.renderOrder = n.renderOrders, this.calculateBasedOnRenderOrder();
	}
	assignWeights() {
		let e = /* @__PURE__ */ new Map(), t = {};
		e.set(0, []), this.annotationRenders.forEach((n) => {
			t[n.name] = n.weightOrder, e.set(n.weightOrder, []);
		}), this.annotations.forEach((n) => {
			let r = t[n._render.render] ?? 0;
			e.get(r)?.push(n), n._render.lines.forEach((e) => this.resetLineMaxWeight(e));
		});
		let n = [];
		for (let [t, r] of e.entries()) r.length > 0 && n.push(t);
		return {
			renderOrders: n,
			renderWeights: e
		};
	}
	calculateBasedOnRenderOrder() {
		this.renderOrder.forEach((e, t) => {
			this.calculateAnnotationArray(this.renderWeights.get(e), t);
		});
	}
	calculateAnnotationArray(e, t) {
		e.sort(tw).forEach((e) => {
			let n = 0;
			this.annotationOverlap.hasOverlap(e) && (n = (dc(this.annotationOverlap.getOverlaps(e), (e) => e._render.weight)?._render.weight ?? t - 1) + 1), e._render.weight = n, this.setTotalMaxWeight(n), e._render.lines.forEach((e) => this.setMaxWeightForLine(e, n));
		});
	}
	setMaxWeightForLine(e, t) {
		t > (e.maxLineWeight ?? 0) && (e.maxLineWeight = t);
	}
	setTotalMaxWeight(e) {
		e > this.totalMaxWeight && (this.totalMaxWeight = e);
	}
	resetLineMaxWeight(e) {
		e.maxLineWeight = e.maxLineWeight ?? 0;
	}
	get maxWeight() {
		return this.totalMaxWeight;
	}
}, iw = (e, t) => {
	let n = /* @__PURE__ */ new Map();
	t.forEach((e) => {
		let t = e._render.lines ?? [], r = t.length;
		t.forEach((t, i) => {
			let a = n.get(t.uuid) ?? [];
			a.push({
				annotation: e,
				height: r,
				index: i
			}), n.set(t.uuid, a);
		});
	});
	let r = 0;
	return e.forEach((e) => {
		if (!n.has(e.uuid)) return;
		let t = xc(n.get(e.uuid), (e) => -e.height), i = t.map((e) => e.annotation._render.weight).filter((e) => e !== void 0);
		t.forEach((e) => {
			if (e.index > 0) {
				!e.annotation._render.weight === void 0 && A.warn("no weight for annotation", e.annotation);
				return;
			}
			if (e.annotation._render.weight !== void 0) {
				A.warn("!!! weight for annotation already set?", e.annotation);
				return;
			}
			let t = 0;
			for (; e.annotation._render.weight === void 0;) i.includes(t) ? t++ : (i.push(t), e.annotation._render.weight = t), r < t && (r = t);
		});
	}), r;
}, aw = class {
	constructor() {
		this.originalAnnotationsMap = /* @__PURE__ */ new Map(), this.parsedAnnotationsMap = /* @__PURE__ */ new Map(), this.gutter = {
			maxWeight: 0,
			paddingLeft: 0
		}, this.positions = {
			minStartPosition: 0,
			maxStartPosition: 0
		}, this.getAnnotationsSortedBy = Object.assign(() => this.getAnnotations(), { sortBy: (e) => e === "weight" ? this.getSortedByWeightAnnotations() : this.getAnnotations() });
	}
	getAnnotations() {
		return Array.from(this.parsedAnnotationsMap.values());
	}
	getSortedByWeightAnnotations() {
		return this.getAnnotations().sort((e, t) => t._render.weight - e._render.weight);
	}
	addAnnotation(e, t, n) {
		this.originalAnnotationsMap.set(e, t), this.parsedAnnotationsMap.set(e, n);
	}
	getOriginalAnnotation(e) {
		return this.originalAnnotationsMap.get(e);
	}
	clear() {
		this.originalAnnotationsMap.clear(), this.parsedAnnotationsMap.clear();
	}
	getParsedAnnotation(e) {
		return this.parsedAnnotationsMap.get(e);
	}
	calculateWeights(e, t) {
		this.calculateGutterWeights(e, t), this.calculateTextAnnotationsWeight(e, t);
	}
	calculateGutterWeights(e, t) {
		let n = this.getAnnotations().filter((e) => e._render.isGutter);
		iw(e, n);
		let r = dc(n, (e) => e._render.weight)?._render.weight ?? 0, i = t.getGutterRenders().map((e) => e.annotationRenderStyle.getDefaultStyle().default), a = (dc(i, (e) => e.gutterWidth)?.gutterWidth ?? 0) + (dc(i, (e) => e.gutterGap)?.gutterGap ?? 0);
		this.gutter = {
			maxWeight: r,
			paddingLeft: a * r
		};
	}
	calculateTextAnnotationsWeight(e, t) {
		let n = this.getAnnotations().filter((e) => !e._render.isGutter);
		rw.calculate(n, t.getTextRenders());
	}
	addDrawAnnotations(e, t, n) {
		let r = this.getParsedAnnotation(e);
		r._drawMetadata.draws = t, r._drawMetadata.dimensions = n;
	}
	clearDrawAnnotation() {
		this.parsedAnnotationsMap.forEach((e) => {
			e._drawMetadata.draws = [], e._drawMetadata.dimensions = void 0;
		});
	}
}, ow = {
	backgroundColor: "#ff3b3b",
	backgroundOpacity: .3,
	borderColor: "#ff3b3b",
	borderOpacity: .6,
	borderWidth: 2,
	borderRadius: 6,
	tagTextColor: "#000000",
	tagBackgroundColor: "#ffffff",
	tagBackgroundOpacity: .1,
	tagBorderColor: "#ff3b3b",
	tagBorderOpacity: .6,
	tagBorderWidth: 1,
	gutterGap: 6,
	gutterWidth: 3
}, sw = {
	default: ow,
	hover: {
		borderWidth: 2,
		backgroundColor: "#cccccc",
		borderColor: "#cccccc",
		borderOpacity: .9
	},
	active: {
		backgroundOpacity: .8,
		borderOpacity: .9,
		borderWidth: 2
	},
	edit: {
		backgroundColor: "#ff3b3b",
		borderColor: "#ff3b3b",
		borderOpacity: .9,
		borderWidth: 2
	}
}, cw = (0, w.default)((e) => {
	let t = parseInt(e.slice(1), 16);
	return `${t >> 16 & 255},${t >> 8 & 255},${t & 255}`;
}), lw = (0, w.default)((e, t) => e === "transparent" ? "transparent" : `rgba(${cw(e)},${t})`), uw = (...e) => {
	let t = (t) => {
		for (let n of e) {
			let e = n?.[t];
			if (e !== void 0) return e;
		}
		throw Error(`value not found ${t}`);
	};
	return {
		generateColor: (e, n) => lw(t(e), t(n) ?? 1),
		getValue: t
	};
}, dw = (e, t) => {
	let n = (n) => {
		let r = uw(t?.[n] ?? {}, e?.[n] ?? {}, sw[n] ?? {}, sw.default ?? {});
		return {
			backgroundColor: r.generateColor("backgroundColor", "backgroundOpacity"),
			borderColor: r.generateColor("borderColor", "borderOpacity"),
			borderWidth: r.getValue("borderWidth"),
			borderRadius: r.getValue("borderRadius"),
			gutterWidth: r.getValue("gutterWidth"),
			gutterGap: r.getValue("gutterGap"),
			tagTextColor: r.getValue("tagTextColor"),
			tagBackgroundColor: r.generateColor("tagBackgroundColor", "tagBackgroundOpacity"),
			tagBorderColor: r.generateColor("tagBorderColor", "tagBorderOpacity"),
			tagBorderWidth: r.getValue("tagBorderWidth")
		};
	};
	return {
		default: n("default"),
		edit: n("edit"),
		hover: n("hover"),
		active: n("active")
	};
}, fw = "DEFAULT", pw = {
	styleFn: (e) => null,
	defaultStyle: fw
}, mw = class extends $ {
	constructor(e) {
		super(e), this.styleParams = pw, this.origStyleMap = /* @__PURE__ */ new Map();
	}
	registerStyle(e, t) {
		this.origStyleMap.set(e, t), this.annotationModule.getAllRenderInstances().forEach((n) => {
			n.annotationRenderStyle.registerStyle(e, t);
		});
	}
	updateAllStyles() {
		this.annotationModule.getAllRenderInstances().forEach((e) => {
			e.annotationRenderStyle.setDefaultStyleName(this.styleParams.defaultStyle), e.annotationRenderStyle.setStyleFn(this.styleParams.styleFn);
			for (let [t, n] of this.origStyleMap.entries()) e.annotationRenderStyle.registerStyle(t, n);
		});
	}
	setParams(e) {
		this.styleParams = fc(this.styleParams, e), this.updateAllStyles();
	}
}, hw = (e, t) => {
	let n = e.start - t.start, r = e.end - t.start;
	return n < 0 && (n = 0), {
		start: n,
		end: r
	};
}, gw = (e, t, n) => {
	let r = n.element;
	if (!r) return A.debug("getRange", `No textElement for line ${n.lineNumber} found for annotation ${t.id}`), null;
	let { start: i, end: a } = hw(t, n);
	return a < 0 ? null : _w(e, r, i, a);
}, _w = (e, t, n, r) => {
	if (!t) return [];
	if (t.childNodes?.length > 0) {
		let i = 0, a = [];
		for (let o of t.childNodes) {
			if (i > r) break;
			let t = o.textContent.length, s = _w(e, o, n - i, r - i);
			i += t, a.push(...s);
		}
		return a;
	}
	let i = t.textContent.length;
	if (n < 0 && (n = 0), n >= i) return [];
	let a = Math.min(i, r), o = document.createRange();
	return o.setStart(t, n), o.setEnd(t, a), Array.from(o.getClientRects()).map((t) => ({
		original: {
			x: t.x,
			y: t.y,
			height: t.height,
			width: t.width
		},
		dimensions: Xf(e, t)
	})).flat();
}, vw = class {
	constructor(e = {}) {
		this.defaultStyle = e, this.styleMap = /* @__PURE__ */ new Map(), this.defaultStyleName = fw, this.styleFn = pw.styleFn, this.styleMap.set(fw, dw({}, this.defaultStyle));
	}
	registerStyle(e, t) {
		this.styleMap.set(e, dw(this.defaultStyle, t));
	}
	getDefaultStyle() {
		let e = this.styleMap.get(this.defaultStyleName) ?? this.styleMap.get("DEFAULT");
		return e ||= dw({}, this.defaultStyle), e;
	}
	setDefaultStyleName(e) {
		this.styleMap.has(e) ? this.defaultStyleName = e : A.warn("Style not found: " + e + ". Default style name remains unchanged.");
	}
	setStyleFn(e) {
		this.styleFn = e;
	}
	getStyle(e) {
		if (!e) return this.getDefaultStyle();
		let t = this.styleFn(e);
		return t === null ? (A.verbose("StyleInstances", "No style specified for annotation, returning default style."), this.getDefaultStyle()) : typeof t == "string" ? this.styleMap.get(t) || (A.warn("Style not found: " + t + ". Returning default style."), this.defaultStyle) : dw(this.defaultStyle, t);
	}
	updateDefaultStyle(e) {
		this.defaultStyle = fc(Xo(this.defaultStyle), Xo(e));
	}
}, yw = class extends np {
	constructor(e, t, n) {
		super(), this.name = e, this.annotationRenderStyle = new vw({
			default: fc(Xo(t.default), Xo(n.default)),
			edit: fc(Xo(t.edit), Xo(n.edit)),
			active: fc(Xo(t.active), Xo(n.active)),
			hover: fc(Xo(t.hover), Xo(n.hover))
		});
	}
	getStyle(e) {
		return this.annotationRenderStyle.getStyle(e);
	}
}, bw = {
	hover: { color: {
		border: "rgba(100, 100, 100, 0.5)",
		fill: "rgba(1, 1, 1, 0.1)"
	} },
	edit: { color: { border: "rgba(255,0,0,0.9)" } }
}, xw = (e, t, n, r) => ({ fill: `M${e},${t} 
          H${e + n} 
          V${t + r} 
          H${e} 
          Z` }), Sw = (e, t, n) => {
	let r = n._style.default.gutterWidth, i = n._style.default.gutterGap;
	if (!n._render.lines || n._render.lines.length === 0) return A.warn("no lines to render for annotation", n), {
		draws: [],
		dimensions: void 0
	};
	let a = e.maxGutterWeight - n._render.weight, o = {
		x: (r + i) * a,
		y: -1,
		height: 0
	};
	return (n._render.lines ?? []).forEach((e) => {
		let r = gw(t, n, e);
		if (!r?.length || r.length === 0) return;
		let i = r[0], a = r[r?.length - 1];
		o.x < 0 && (o.x = i.dimensions.x), o.y < 0 && (o.y = i.dimensions.y), o.height = a.dimensions.y + a.dimensions.height;
	}), {
		draws: [{
			weight: n._render.weight,
			uuid: lp(),
			annotationUuid: n.id,
			lineNumber: 0,
			path: xw(o.x, o.y, r, o.height),
			draggable: {},
			height: o
		}],
		dimensions: {
			x: o.x,
			y1: o.y,
			y2: o.y + o.height
		}
	};
}, Cw = (e, t = {}) => ({
	borderColor: "transparent",
	backgroundColor: e,
	tagBorderColor: e,
	borderOpacity: 0,
	borderRadius: 0,
	...t
}), ww = { default: Cw(ow.backgroundColor) }, Tw = class extends yw {
	constructor(e, t = {}) {
		super(e, ww, t), this.weightOrder = 1, this.isGutter = !0, this.renderTag = !1;
	}
	createDraws(e) {
		let t = this.svgModel.getTextElementDimensions();
		return Sw({
			textDirection: this.textAdapter.textDirection,
			maxGutterWeight: this.annotationAdapter.gutter.maxWeight
		}, t, e);
	}
}, Ew = class extends yw {
	constructor(e, t, n) {
		super(e, t, n), this.borders = !0, this.fillBg = !0;
	}
	createDraws(e) {
		let t = this.svgModel.getTextElementDimensions(), n = this.textAdapter.textDirection, r = this.textAdapter.style, i = e._style.default.borderRadius, a = [], o = r.lineOffset / 2, s = r.padding * e._render.weight, c = s * 2, l = r.lineHeight + s * 2, u, d = e._render.lines ?? [];
		return d.forEach((r, f) => {
			let p = gw(t, e, r), m = d[f - 1]?.end, h = !m || m <= e.start, g = d[f + 1]?.start, _ = !g || e.end < g;
			p?.forEach((t, d) => {
				let f = t.dimensions, m = f.height + c;
				m < l && (m = l);
				let g = f.x, v = f.y - s - o, y = h && d === 0, b = d === p.length - 1 && _;
				if (n === "rtl") {
					let e = b;
					b = y, y = e;
				}
				u ||= {
					x: g,
					y1: v,
					y2: v + m
				}, a.push({
					weight: e._render.weight,
					uuid: lp(),
					annotationUuid: e.id,
					lineNumber: r.lineNumber,
					path: this.createPath({
						x: g,
						y: v,
						width: f.width,
						height: m,
						r: i,
						leftBorder: y,
						rightBorder: b
					}),
					draggable: {
						start: y ? {
							x: g,
							y: v,
							height: m
						} : void 0,
						end: b ? {
							x: g + f.width,
							y: v,
							height: m
						} : void 0
					},
					height: {
						x: g,
						y: v,
						height: m
					}
				});
			});
		}), a || console.warn(`No draws for annotation ${e.id}`), {
			draws: a,
			dimensions: u
		};
	}
}, Dw = (0, w.default)((e, t, n, r, i) => [
	`H${n - i}`,
	`A${i},${i} 0 0 1 ${n},${t + i}`,
	`V${r - i}`,
	`A${i},${i} 0 0 1 ${n - i},${r}`
]), Ow = (0, w.default)((e, t, n, r) => [
	`H${e + r}`,
	`A${r},${r} 0 0 1 ${e},${n - r}`,
	`V${t + r}`,
	`A${r},${r} 0 0 1 ${e + r},${t}`
]), kw = ({ x: e, y: t, width: n, height: r, r: i, leftBorder: a, rightBorder: o }) => {
	let s = e + n, c = t + r, l = [`M${e + (a ? i : 0)},${t}`];
	return o ? l.push(Dw(e, t, s, c, i)) : l.push(Dw(e, t, s, c, 0)), a ? l.push(Ow(e, t, c, i)) : l.push(Ow(e, t, c, 0)), l.flat().join(" ");
}, Aw = ({ x: e, y: t, width: n, height: r, r: i, leftBorder: a, rightBorder: o }) => {
	let s = e + n, c = t + r, l = [`M${e + (a ? i : 0)},${t}`], u = a ? e + i : e;
	return o ? (l.push(Dw(e, t, s, c, i)), l.push(`H${u}`)) : l.push([
		`M${u},${t}`,
		`H${s}`,
		`M${s},${c}`
	]), a ? l.push(Ow(e, t, c, i)) : l.push(`H${e}`), l.flat().join(" ");
}, jw = (e) => ({
	border: Aw(e),
	fill: kw(e)
}), Mw = (e, t = {}) => ({
	backgroundColor: e,
	borderColor: e,
	tagBorderColor: e,
	...t
}), Nw = class extends Ew {
	constructor(e, t = {}) {
		super(e, {}, t), this.weightOrder = 1, this.isGutter = !1, this.renderTag = !0;
	}
	createPath(e) {
		return jw(e);
	}
}, Pw = (0, w.default)((e, t, n, r) => `M${e} ${t + r} h ${n}`), Fw = (e) => {
	let t = kw(e), { x: n, y: r, height: i, width: a } = e;
	return {
		border: Pw(n, r, a, i),
		fill: t
	};
}, Iw = (e, t = {}) => ({
	backgroundColor: "transparent",
	borderColor: e,
	tagBorderColor: e,
	backgroundOpacity: 0,
	borderRadius: 0,
	...t
}), Lw = {
	default: Iw(ow.backgroundColor),
	hover: { borderWidth: 4 }
}, Rw = class extends Ew {
	constructor(e, t = {}) {
		super(e, Lw, t), this.weightOrder = 2, this.isGutter = !1, this.renderTag = !0, this.fillBg = !1;
	}
	createPath(e) {
		return Fw(e);
	}
}, zw = {
	highlight: "highlight",
	underline: "underline",
	gutter: "gutter"
}, Bw = class extends $ {
	constructor(e) {
		super(e), this.renderParams = {
			defaultRenderer: zw.highlight,
			styleFn: (e) => null,
			renderFn: (e) => null
		}, this.annotationModule.registerRender(zw.highlight, () => new Nw(zw.highlight)), this.annotationModule.registerRender(zw.gutter, () => new Tw(zw.gutter)), this.annotationModule.registerRender(zw.underline, () => new Rw(zw.underline)), this.annotationModule.inject(mw).updateAllStyles();
	}
	setParams(e) {
		this.renderParams = fc(this.renderParams, e);
	}
	get defaultRenderer() {
		return this.renderParams.defaultRenderer;
	}
	getRenders() {
		return this.annotationModule.getAllRenderInstances();
	}
	getGutterRenders() {
		return Array.from(this.getRenders()).filter((e) => e.isGutter);
	}
	getTextRenders() {
		return Array.from(this.getRenders()).filter((e) => !e.isGutter);
	}
	getDefaultRenderer() {
		if (this.annotationModule.hasRender(this.defaultRenderer)) return this.annotationModule.injectRender(this.defaultRenderer);
		throw Error("Default renderer not found: " + this.defaultRenderer);
	}
	getRenderer(e) {
		let t = this.renderParams.renderFn?.(e);
		if (t ||= (A.verbose("RenderInstances", "Fallback to default renderer as no render was specified for annotation.", e), this.defaultRenderer), this.annotationModule.hasRender(t)) return this.annotationModule.injectRender(t);
		if (t === this.defaultRenderer) throw Error("Default renderer not found: " + this.defaultRenderer);
		return A.warn("RenderInstances", `Renderer "${t}" not found for annotation. fallback to default renderer: [${this.defaultRenderer}]`), this.annotationModule.injectRender(this.defaultRenderer);
	}
	get highlightInstance() {
		return this.annotationModule.injectRender("highlight");
	}
	createDraws(e) {
		let t = e._render.render;
		return this.annotationModule.injectRender(t).createDraws(e);
	}
}, Vw = { text: { handleRadius: 6 } }, Hw = class extends rp {
	constructor(...e) {
		super(...e), this.annotationCache = new aw(), this.annotations = this.annotationCache.getAnnotationsSortedBy;
	}
	setModule(e) {
		super.setModule(e), this.styleInstance = this.inject(mw), this.renderInstance = this.inject(Bw), this.tagRenderer = this.inject(ew);
	}
	parse(e) {
		let t = this._parse(e);
		if (!t) return null;
		let n = this.renderInstance.getRenderer(e), r = fS.parse({
			weight: void 0,
			isGutter: n.isGutter,
			render: n.name
		}), i = iS.parse({}), a = n.getStyle(e), o = dS.parse(a), s = pS.parse({
			...t,
			_render: r,
			_style: o,
			_tagMetadata: this.tagRenderer.getTagConfig(e, n),
			_drawMetadata: i
		});
		return this.addAnnotation(t.id, e, s), s;
	}
	hover(e) {
		return !0;
	}
	createAnnotation(e) {
		let t = this.renderInstance.highlightInstance, n = t.annotationRenderStyle.getDefaultStyle(), r = fS.parse({
			weight: 0,
			isGutter: t.isGutter,
			render: t.name
		}), i = iS.parse({}), a = dS.parse(n);
		return pS.parse({
			_render: r,
			_drawMetadata: i,
			_style: a,
			id: lp(),
			start: e,
			end: e + 1
		});
	}
	setParams(e) {
		this.edit = e.edit ?? this.edit ?? !1, this.create = e.create ?? this.create ?? !1, this.config = fc(Xo(this.config ?? Vw), e.config), this.startOffset = e.startOffset ?? this.startOffset ?? 0;
	}
	getOriginalAnnotation(e) {
		return this.annotationCache.getOriginalAnnotation(e);
	}
	getAnnotation(e) {
		return this.annotationCache.getParsedAnnotation(e);
	}
	addDrawAnnotations(e, t, n) {
		return this.annotationCache.addDrawAnnotations(e, t, n);
	}
	addAnnotation(e, t, n) {
		this.annotationCache.addAnnotation(e, t, n);
	}
	clear() {
		this.annotationCache.clear();
	}
	clearDraws() {
		return this.annotationCache.clearDrawAnnotation();
	}
	calculateWeights(e) {
		return this.annotationCache.calculateWeights(e, this.renderInstance);
	}
	get gutter() {
		return this.annotationCache.gutter;
	}
	get position() {
		return this.annotationCache.positions;
	}
}, Uw = class extends Hw {
	constructor(e = {}) {
		super(e), this.name = "W3CAnnotationAdapter", this.w3cBuilderMap = /* @__PURE__ */ new Map();
	}
	setParams(e) {
		this.sourceUri = e.sourceUri ?? this.sourceUri, this.language = e.language ?? this.language, super.setParams(e);
	}
	_parse(e) {
		let t = XC(e), n = t.getTextPositionSelector(this.sourceUri)[0];
		return n ? (this.w3cBuilderMap.set(e.id, t), cS.parse({
			id: e.id,
			start: n.start,
			end: n.end
		})) : null;
	}
	format(e, t, n) {
		if (!e) return null;
		let r = this.getOriginalAnnotation(e.id);
		if (!t && !n) return r;
		if (!t && !e.id) throw Error("annotation id is required");
		let i = t ? XC() : this.w3cBuilderMap.get(e.id);
		if (!i) throw Error(`No builder found for annotation ${e.id}. This should not happen.`);
		let a = this.sourceUri ?? "";
		t && i.setId(`new:annotation:${e.id}`), i.getSpecificResourceTargets(a).length || i.setTarget({
			type: "SpecificResource",
			language: this.language,
			source: a,
			textDirection: this.textAdapter.textDirection ?? "ltr"
		}), i.updateTextPositionSelector({
			start: e.start,
			end: e.end
		}, a);
		let o = iC(this.textAdapter.fullFlatText, e.start, e.end, this.startOffset);
		i.updateTextQuoteSelector({
			prefix: o.prefix,
			suffix: o.suffix,
			exact: o.exact
		}, a);
		let s = i.build();
		return this.w3cBuilderMap.set(e.id, i), s;
	}
}, Ww = (e = {}) => new Uw(e), Gw = class extends Hw {
	constructor(...e) {
		super(...e), this.name = "DefaultAnnotationAdapter";
	}
	_parse(e) {
		let t = cS.safeParse(e);
		return t.success ? t.data : (A.warn(e, t.error), e);
	}
	format(e, t, n) {
		if (!e) return null;
		let r = this.getOriginalAnnotation(e.id);
		if (!n) return r;
		let i = iC(this.textAdapter.fullFlatText, e.start, e.end, this.startOffset), a = cS.safeParse({
			...e,
			text: i.exact,
			suffix: i.suffix,
			prefix: i.prefix
		}), o;
		return a.success ? o = a.data : (A.warn(e, a.error), o = e), o = {
			...r ?? {},
			...o
		}, o;
	}
}, Kw = (e = {}) => new Gw(e), qw = (e, t) => {
	if (t instanceof ap || t.TYPE === "TextAdapter") return e.updateTextAdapter(t), t;
	let n = e.getTextAdapter();
	return n.setParams(t), n;
}, Jw = (e, t) => {
	if (t instanceof Hw) return e.updateAnnotationAdapter(t), t;
	let n = e.getAnnotationAdapter();
	return n.setParams(t), n;
}, Yw = (e, t) => {
	let n = e.getTextAdapter().fullFlatText;
	e.updateSnapper(t);
	let r = e.getAnnotationAdapter();
	return t.setText(n, r.startOffset), t;
}, Xw = class {
	constructor(e) {
		this.annotationModule = e, this.textElement = null, this.resizeObserver = null, this.prevSvgNode = null, this.internalEventListener = this.annotationModule.inject($C);
	}
	get wrapper() {
		return this.element ?? null;
	}
	setMainElement(e) {
		this.mainElement = e, this.textElement && (this.mainElement.removeChild(this.textElement), A.warn("element already initialized, clear and reinitialize"));
		let t = document.createElement("div");
		this.mainElement.innerHTML = "", this.mainElement.appendChild(t), this.element = t, this.element.innerHTML = "", this.element.classList.add(Qf.wrapper), this.startObserving();
	}
	clear() {
		this.prevSvgNode && this.element?.removeChild(this.prevSvgNode), this.textElement && this.element?.removeChild(this.textElement);
	}
	setTextElement(e) {
		this.textElement = e, this.element?.append(e);
	}
	setSvg(e) {
		this.prevSvgNode = e, e && this.element?.prepend(e);
	}
	startObserving() {
		if (A.debug("CreateAnnotations", "Start observing element", this.mainElement), this.resizeObserver) return;
		let e = null;
		this.resizeObserver = new ResizeObserver((t) => {
			let n = t[t.length - 1]?.contentRect.width ?? null;
			A.verbose("CreateAnnotations", "resize detected", n), e !== null && n !== e && this.internalEventListener.sendEvent("redraw-svg", void 0), e = n;
		}), this.element && (A.debug("CreateAnnotations", "start observing", this.mainElement), this.resizeObserver.observe(this.mainElement));
	}
	stopObserving() {
		this.resizeObserver &&= (A.debug("CreateAnnotations", "Stop observing element", this.mainElement), this.mainElement && (this.resizeObserver?.unobserve(this.mainElement), this.mainElement.innerHTML = ""), this.resizeObserver?.disconnect(), null);
	}
	destroy() {
		this.textElement = null, this.prevSvgNode = null, this.stopObserving();
	}
}, Zw = (e, t, n) => {
	e.start >= e.end && n.sendError("INVALID_ANNOTATION", `start (${e.start}) must be less than end (${e.end})`, e), t < e.start ? n.sendError("INVALID_ANNOTATION", `Invalid annotation: start (${e.start}) must be less than text length (${t})`, e) : t < e.end && n.sendError("INVALID_ANNOTATION", `Invalid annotation: end (${e.end}) must be less than text length (${t})`, e);
}, Qw = (e, t) => {
	let n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (ht(i, t) && n.push(i), t.end <= i.end) break;
	}
	return n;
}, $w = (e, t) => e.querySelector(`[data-line-uid="${t.uuid}"]`), eT = [
	"annotation-create--move",
	"annotation-create--start",
	"annotation-create--end"
], tT = [
	...eT,
	"annotation-edit--move",
	"annotation-edit--start",
	"annotation-edit--end"
], nT = class extends $ {
	sendEvent({ event: e, mouseEvent: t, annotationUuid: n }, r = {}) {
		let i = this.annotationAdapter.getAnnotation(n), a = eT.includes(e), o = tT.includes(e), s = r.annotation, c = {
			annotation: this.annotationAdapter.format(s ? {
				...i,
				...s
			} : i, a, o),
			annotationUuid: n
		};
		return this.eventListener.sendEvent(e, c, t), i;
	}
}, rT = class extends $ {
	addToAnnotation(e, t) {
		return new iT(this.annotationModule, e, t);
	}
}, iT = class extends $ {
	constructor(e, t, n) {
		super(e), this.annotation = t, this.externalEventSender = this.inject(nT), this.annotationColors = this.inject(AT), n?.on("mouseover", this.hover()).on("mouseleave", this.leave()).on("dblclick", this.doubleClick()).on("click", this.click());
	}
	sendEvent(e, t) {
		return this.externalEventSender.sendEvent({
			event: e,
			mouseEvent: t,
			annotationUuid: this.annotation?.id || ""
		});
	}
	hover() {
		return (e) => {
			if (this.internalEventListener.isBlocking) return;
			let t = this.sendEvent("mouse-enter", e);
			this.annotationAdapter.hover(t) && this.annotationColors.colorAnnotation(this.annotation.id, "hover");
		};
	}
	leave() {
		return (e) => {
			this.internalEventListener.isBlocking || (this.sendEvent("mouse-leave", e), this.annotationColors.resetAnnotationColor(this.annotation.id));
		};
	}
	click() {
		return (e) => {
			this.internalEventListener.isBlocking || this.sendEvent("click", e);
		};
	}
	doubleClick() {
		return (e) => {
			this.internalEventListener.isBlocking || (e.preventDefault(), this.sendEvent("double-click", e));
		};
	}
}, aT = (0, w.default)((e, t, n, r) => (r ||= 0, n >= e - r && n <= t + r)), oT = (e, t, n = 0) => {
	if (t.contains(e)) {
		let r = 0;
		for (let i = 0; i < t.childNodes.length; i++) {
			let a = t.childNodes[i];
			if (a.contains(e)) return a === e ? n + r : oT(e, a, n + r);
			r += a.textContent.length;
		}
	}
	return 0;
}, sT = (e) => {
	let t = e.parentNode, n = t.getAttribute(j.LINE_UID);
	if (!n) for (; t && !n;) t = t.parentNode, t && (n = t.getAttribute?.(j.LINE_UID));
	if (!t) return {
		lineElement: null,
		lineUid: null,
		offset: 0,
		lineHeight: 0
	};
	let r = window.getComputedStyle?.(t).lineHeight, i = parseFloat(r), a = oT(e, t);
	return {
		lineElement: t,
		lineUid: n,
		offset: a,
		lineHeight: i
	};
}, cT = (0, w.default)((e, t) => (e - t) / 2), lT = (e, t, n) => {
	let r = e.search({
		minX: t,
		minY: n,
		maxX: t,
		maxY: n
	});
	for (let e of r) if (aT(e.minX, e.maxX, t) && aT(e.minY, e.maxY, n)) return e;
	return null;
};
function uT(e, t, n, r) {
	let i = Xf(n, {
		x: e,
		y: t,
		height: 0,
		width: 0
	}), a = i.x, o = i.y, s = lT(r, a, o);
	if (!s) return null;
	let c = s.textPosition, l = a < s.centerX ? "left" : "right";
	return {
		newIndex: s.textPosition,
		characterPos: c,
		side: l
	};
}
var dT = ({ characterPos: e, side: t }, n, r) => {
	let i = r === "start" ? e : n?.start, a = r === "end" ? e : n?.end, o = Math.min(i, a), s = Math.max(i, a);
	if (o === e) {
		if (t === "right") return {
			start: o + 1,
			end: s
		};
	} else if (t === "right") return {
		start: o,
		end: s + 1
	};
	return {
		start: o,
		end: s
	};
}, fT = globalThis.document || null, pT = (e, t) => {
	let n = fT?.createElement("div"), { lineHeight: r } = mT(t.style.padding, e.maxLineWeight, t.style.lineHeight);
	return n.style.setProperty("--gutter--line-height", `${r}px`), n.className = Qf.line.gutter.wrapper, n.innerHTML = e.gutter ?? "", n.setAttribute("data-gutter-uid", e.uuid), n;
}, mT = (0, w.default)((e, t, n) => {
	let r = e * t;
	return {
		linePadding: r,
		lineHeight: r + n + e * 2
	};
}), hT = (e, t) => {
	let n = fT.createElement("div"), { linePadding: r, lineHeight: i } = mT(t.style.padding, e.maxLineWeight, t.style.lineHeight);
	return n.style.setProperty("--line-padding", `${r}px`), n.style.setProperty("--line-height", `${i}px`), n.className = `${Qf.line.text.wrapper} ${t.textDirection}`, n.innerHTML = t?.flatText ? e.flatText : e.html, n.setAttribute("data-line-uid", e.uuid), n.setAttribute("data-annotation-role", "line"), n;
}, gT = (e, t, n) => {
	e.innerHTML = "";
	let r = n.gutter.paddingLeft;
	e.className = `${Qf.text} `, e.style.setProperty("--gutter-left", `${r}px`), A.verbose("DrawText", "Draw the lines", t.lines.length), t.lines.forEach((n) => {
		e.appendChild(pT(n, t)), e.appendChild(hT(n, t));
	});
}, _T = 1, vT = (e, t, n) => {
	let r = (e) => Math.max(e.minY - n, 0, n - e.maxY), i = e.reduce((e, t) => Math.min(e, r(t)), Infinity), a = null, o = Infinity;
	for (let n of e) {
		if (r(n) > i + _T) continue;
		let e = t === void 0 ? n.textPosition : Math.max(n.minX - t, 0, t - n.maxX);
		e < o && (o = e, a = n);
	}
	return a?.textPosition ?? null;
}, yT = (e, t) => {
	let n = new FS(), r = e, i = Kf(r), a = document.createTreeWalker(r, NodeFilter.SHOW_TEXT, null), o, s = null, c = 0;
	for (; o = a.nextNode();) {
		let e = o.textContent;
		if (!e) continue;
		let { lineUid: r, lineHeight: a } = sT(o);
		if (!r) continue;
		let l = t.getLine(r);
		if (l) {
			r !== s && (c = 0), s = r;
			for (let t = 0; t < e.length; t++) {
				let r = document.createRange();
				r.setStart(o, t), r.setEnd(o, t + 1);
				let s = Xf(i, r.getBoundingClientRect()), u = cT(a, s.height), d = l.start + t + c, f = s.x, p = s.y - u, m = s.width, h = s.height + u * 2, g = f + m / 2, _ = {
					minX: f,
					minY: p,
					maxX: f + m,
					maxY: p + h,
					textPosition: d,
					centerX: g,
					text: e[t]
				};
				n.insert(_);
			}
			c += e.length;
		}
	}
	return n;
}, bT = class extends $ {
	constructor(...e) {
		super(...e), this.svgModel = this.inject(tp);
	}
	createTree() {
		this.textTree = yT(this.svgModel.textElement, this.textAdapter);
	}
	getCharacterFromTextNodesAtPoint(e, t) {
		return uT(e, t, this.svgModel.getTextElementDimensions(), this.textTree);
	}
	findNearestCharacter(e, t) {
		if (!this.textTree) return null;
		let { x: n, y: r } = Xf(this.svgModel.getTextElementDimensions(), {
			x: e ?? 0,
			y: t,
			width: 0,
			height: 0
		});
		return vT(this.textTree.all(), e === void 0 ? void 0 : n, r);
	}
	getCharacterClientY(e) {
		let t = this.textTree?.all().find((t) => t.textPosition === e);
		if (!t) return null;
		let n = this.svgModel.getTextElementDimensions();
		return n.original.y + t.minY * n.scale;
	}
	draw() {
		return gT(this.svgModel.textElement, this.textAdapter, this.annotationAdapter), this;
	}
	compute() {
		let e = this.svgModel.textElement;
		return this.textAdapter.lines.forEach((t) => {
			let n = $w(e, t);
			n ? t.element = n : A.debug("computeLinePositions", `Text line with UUID ${t.uuid} not found in the text element.`);
		}), this;
	}
}, xT = class extends $ {
	constructor(e, t = {}) {
		super(e), this.draw = this.inject(VT), this.active = !1, this.onKeydown = (e) => {
			e.key === "Escape" && this.cancel();
		}, this.annotation = t.annotation ?? null, this.originalStartEnd = {
			start: this.annotation?.start,
			end: this.annotation?.end
		};
	}
	start(e, t, n) {
		if (this.annotationAdapter.edit && !this.internalEventListener.isBlocking) {
			this.internalEventListener.blockEvents("annotation-edit--start"), this.active = !0, this.dummyAnnotation = void 0, document.addEventListener("keydown", this.onKeydown);
			try {
				this.onStart(e, t);
			} catch (e) {
				throw this.release("annotation edit failed to start"), e;
			}
			this.sendExternalEvent("annotation-edit--start"), this.draw.tag.removeTag(this.annotation.id);
		}
	}
	move(e, t, n) {
		if (!this.active || !this.annotationAdapter.edit) return;
		let r = this.onDrag(e, t);
		if (!r) return;
		let { startEnd: i, prevPosition: a } = r, o = this.drawDummyAnnotation(i, a);
		o && (this.dummyAnnotation = o, this.sendExternalEvent("annotation-edit--move", this.dummyAnnotation?.id));
	}
	end(e) {
		if (!this.active) return;
		if (!this.dummyAnnotation) return this.cancel();
		let t = this.release("ending annotation edit");
		this.draw.annotation.removeDraw(t.id), this.annotation && (t.id = this.annotation.id), this.internalEventListener.sendEvent("annotation--update", { annotation: t }), this.sendExternalEvent("annotation-edit--end", t.id, {
			start: t.start,
			end: t.end
		});
	}
	cancel() {
		if (!this.active) return;
		let e = this.release("cancelling annotation edit");
		e && this.draw.annotation.removeDraw(e.id), this.annotation && (this.draw.annotation.setClass(this.annotation.id, ""), this.draw.tag.drawTag(this.annotation), this.sendExternalEvent("annotation-edit--cancel", this.annotation.id, this.originalStartEnd));
	}
	release(e) {
		this.active = !1, this.internalEventListener.unBlockEvents(e), document.removeEventListener("keydown", this.onKeydown);
		let t = this.dummyAnnotation;
		return this.dummyAnnotation = void 0, t;
	}
	drawDummyAnnotation(e, t) {
		let n = this.annotation, r = pS.parse({
			...Xo(n),
			...e,
			id: $f
		});
		r._render.weight = n._render.weight + 1;
		let i = this.annotationModule.getSnapper(), a = i.fixOffset(r);
		if (a.end < a.start && (r.start = a.start, a = i.fixOffset(r)), !(a.end <= a.start) && !(t && a.start === t.start && a.end === t.end)) return r.start = a.start, r.end = a.end, this.draw.annotation.dummy(r), r;
	}
	sendExternalEvent(e, t, n = this.dummyAnnotation) {
		let r = this.annotation;
		r && this.internalEventListener.sendEvent("send-event--annotation", {
			event: e,
			annotationUuid: r.id || "",
			additionalData: {
				annotation: {
					start: n?.start ?? r.start,
					end: n?.end ?? r.end
				},
				annotationUuid: t,
				moveId: t
			}
		});
	}
}, ST = class extends xT {
	constructor(e, t, n, r) {
		super(n, { annotation: t }), this.minStartPosition = e, this.getCharacterFromTextNodesAtPoint = r, this.dragBusy = !1, this.pickupIndex = 0, this.textStart = 0;
	}
	onStart(e) {
		this.dragBusy = !1;
		let t = this.annotation?._drawMetadata?.draws ?? [], n = t.find((e) => e.draggable?.start)?.draggable?.start, r = t.find((e) => e.draggable?.end)?.draggable?.end;
		if (!n || !r) return;
		this.startDimensions = n, this.endDimensions = r;
		let i = this.getCharacterFromTextNodesAtPoint(e);
		i && (this.pickupIndex = i.characterPos, this.textStart = this.minStartPosition, this.dragBusy = !0, this.draw.annotation.setClass(this.annotation.id, "move"));
	}
	onDrag(e, t) {
		if (!this.dragBusy) return null;
		let n = this.getCharacterFromTextNodesAtPoint(e);
		if (!n) return null;
		let r = this.originalStartEnd, i = n.characterPos - this.pickupIndex, a = r.start + i;
		if (a < this.textStart) return null;
		let o = this.originalStartEnd.end + i;
		return o < a ? null : {
			startEnd: {
				start: a,
				end: o
			},
			prevPosition: this.dummyAnnotation && bc(this.dummyAnnotation, ["start", "end"])
		};
	}
}, CT = (e, t) => {
	let n = e.inject(bT), r = new ST(e.getAnnotationAdapter().position.minStartPosition, t, e, ({ x: e, y: t }) => n.getCharacterFromTextNodesAtPoint(e, t));
	return Bu().on("drag", (e) => {
		let t = e.sourceEvent.clientX, n = e.sourceEvent.clientY;
		r.move({
			x: t,
			y: n
		}, "start", e);
	}).on("start", (e) => {
		let t = e.sourceEvent.clientX, n = e.sourceEvent.clientY;
		r.start({
			x: t,
			y: n
		}, "start", e);
	}).on("end", (e) => {
		r.end(e);
	});
}, wT = class extends xT {
	constructor(e, t, n) {
		super(t, { annotation: e }), this.getCharacterFromTextNodesAtPoint = n;
	}
	onStart(e, t) {}
	onDrag(e, t) {
		let n = this.getCharacterFromTextNodesAtPoint(e);
		return n ? {
			startEnd: dT(n, this.originalStartEnd, t),
			prevPosition: (this.dummyAnnotation && bc(this.dummyAnnotation, ["start", "end"])) ?? void 0
		} : null;
	}
}, TT = (e, t, n) => {
	t.draggable && (t.draggable.start && ET(n, e, t.draggable.start, "start"), t.draggable.end && ET(n, e, t.draggable.end, "end"));
}, ET = (e, t, n, r) => {
	let i = e.getAnnotationAdapter(), a = i.config.text.handleRadius, o = e.inject(bT), s = e.inject(tp), c = new wT(t, e, ({ x: e, y: t }) => o.getCharacterFromTextNodesAtPoint(e, t)), l = (e) => {
		c.end(e);
	}, u = (e) => ({
		x: e.sourceEvent.clientX,
		y: e.sourceEvent.clientY
	}), d = (e) => {
		c.move(u(e), r, e);
	}, f = (e) => {
		c.start(u(e), r, e);
	}, p = a, m = s.handles.append("rect").attr(j.ANNOTATION_UID, t.id).attr(j.ANNOTATION_ROLE, "handle").attr("width", p).attr("height", n.height).attr("fill", "gray").attr("opacity", 0).attr("x", n.x - p / 2).attr("y", n.y).call(Bu().on("drag", d).on("start", f).on("end", l));
	return e.inject(rT).addToAnnotation(t, m), m.on("mouseenter", () => {
		m.attr("class", i.edit ? "handle" : "");
	}), m;
}, DT = (e, t, n, r) => {
	let i = e[t];
	r?.attr("fill", i.backgroundColor ?? "none").attr("border", "none").attr("stroke", "none"), n?.attr("fill", "none").attr("stroke", i.borderColor ?? "none").attr("stroke-width", i.borderWidth ?? 0);
}, OT = (e, t, n, r = "default") => {
	let i = null, a = t.annotations.append("g").attr("data-annotation-uid", e.annotationUuid), o = null;
	return e.path.fill && (o = a.append("path").attr(j.ANNOTATION_UID, e.annotationUuid).attr("data-annotation-start", e.lineNumber).attr(j.ANNOTATION_ROLE, ep.FILL).attr("d", e.path.fill)), e.path.border && (i = a.append("path").attr(j.ANNOTATION_UID, e.annotationUuid).attr(j.ANNOTATION_ROLE, ep.BORDER).attr("d", e.path.border).attr("fill", "none")), DT(n, r, i, o), {
		rect: o,
		border: i
	};
}, kT = (e, t) => {
	let n = e.inject(tp);
	t._drawMetadata.draws.forEach((r) => {
		let { rect: i, border: a } = OT(r, n, t._style);
		TT(t, r, e), e.inject(rT).addToAnnotation(t, i), i?.call(CT(e, t)), a?.call(CT(e, t));
	});
}, AT = class extends $ {
	constructor(...e) {
		super(...e), this.svgModel = this.inject(tp), this.activeIds = /* @__PURE__ */ new Set(), this.highlightedIds = /* @__PURE__ */ new Set(), this.renderInstances = this.annotationModule.inject(Bw);
	}
	highlightAnnotations(e) {
		let t = new Set(this.highlightedIds);
		return this.highlightedIds.clear(), e.forEach((e) => this.highlightedIds.add(e)), this.color(), this.resetColors(t), this;
	}
	selectAnnotations(e) {
		let t = new Set(this.activeIds);
		return this.activeIds.clear(), e.forEach((e) => {
			this.highlightedIds.delete(e), this.activeIds.add(e);
		}), this.color(), this.resetColors(t), this;
	}
	resetColors(e) {
		return e.forEach((e) => this.resetAnnotationColor(e)), this;
	}
	color() {
		return this.resetColors(this.highlightedIds).resetColors(this.activeIds), this;
	}
	getAnnotationColor(e) {
		return this.activeIds.has(e.id) ? "active" : this.highlightedIds.has(e.id) ? "hover" : "default";
	}
	resetAnnotationColor(e) {
		let t = this.annotationAdapter.getAnnotation(e);
		if (!t) {
			A.warn("No annotation found for uuid", e);
			return;
		}
		let n = this.getAnnotationColor(t);
		n ? this.colorAnnotation(e, n) : A.warn("No default color found for annotation", e);
	}
	colorAnnotation(e, t) {
		DT(this.annotationAdapter.getAnnotation(e)?._style ?? this.renderInstances.getDefaultRenderer().annotationRenderStyle.getDefaultStyle(), t, this.svgModel.findBorders(e), this.svgModel.findFills(e));
	}
}, jT = class extends $ {
	constructor(...e) {
		super(...e), this.annotationColors = this.inject(AT), this.svgModel = this.annotationModule.inject(tp), this.renderInstances = this.annotationModule.inject(Bw);
	}
	drawAll() {
		return this.annotationAdapter.annotations.sortBy("weight").forEach((e) => this.draw(e)), this.color(), this;
	}
	color() {
		this.annotationColors.color();
	}
	highlight(e) {
		this.annotationColors.highlightAnnotations(e);
	}
	select(e) {
		this.annotationColors.selectAnnotations(e);
	}
	draw(e) {
		kT(this.annotationModule, e);
	}
	dummy(e) {
		let t = $f;
		e._render.lines = Qw(this.textAdapter.lines, e), this.createDraws(e, t);
	}
	createDraws(e, t) {
		let n = t ?? e.id;
		this.removeDraw(n);
		let r = this.renderInstances.highlightInstance, i = e._style ?? this.renderInstances.getDefaultRenderer().annotationRenderStyle.getDefaultStyle();
		r.createDraws(e).draws.forEach((e) => {
			OT({
				...e,
				annotationUuid: n
			}, this.svgModel, i, "edit");
		});
	}
	compute() {
		this.annotationAdapter.annotations().forEach((e) => {
			this.computeOne(e);
		});
	}
	computeOne(e) {
		let t = this.renderInstances.createDraws(e);
		this.annotationAdapter.addDrawAnnotations(e.id, t.draws, t.dimensions);
	}
	removeDraw(e, t = "") {
		this.svgModel?.findRelatedAnnotations(e, t)?.remove();
	}
	setClass(e, t) {
		this.svgModel?.setClass(e, t);
	}
}, MT = class extends $ {
	constructor(e, t) {
		super(e), this.getCharacterFromTextNodesAtPoint = t, this.drawing = !1, this.drawingAndMove = !1, this.dummyAnnotation = null, this.prevEndIndex = null, this.draw = this.inject(VT);
	}
	startCreate(e, t) {
		this.annotationAdapter.create && (this.internalEventListener.isBlocking || this.drawing || (this.dummyAnnotation = null, this.drawing = !0, this.createDummyAnnotation(e, t), this.dummyAnnotation ? this.internalEventListener.sendEvent("send-event--annotation", {
			event: "annotation-create--start",
			mouseEvent: t,
			annotationUuid: this.dummyAnnotation.id || "",
			additionalData: { annotation: this.dummyAnnotation }
		}) : console.warn("no character found")));
	}
	moveCreate(e, t) {
		if (!this.drawing) return;
		this.internalEventListener.blockEvents("starting annotation creation"), this.drawingAndMove = !0, this.createDummyAnnotation(e, t, !0);
		let n = this.dummyAnnotation;
		this.internalEventListener.sendEvent("send-event--annotation", {
			event: "annotation-create--move",
			mouseEvent: t,
			annotationUuid: n?.id || "",
			additionalData: { annotation: n }
		});
	}
	endCreate(e, t) {
		if (this.prevEndIndex = null, this.drawing = !1, !this.drawingAndMove) return !1;
		this.drawingAndMove = !1, this.internalEventListener.unBlockEvents("ending annotation creation");
		let n = this.dummyAnnotation;
		return this.dummyAnnotation = null, this.internalEventListener.sendEvent("send-event--annotation", {
			event: "annotation-create--end",
			mouseEvent: t,
			annotationUuid: n?.id || "",
			additionalData: { annotation: n }
		}), this.internalEventListener.sendEvent("annotation--add", { annotation: n }), !0;
	}
	createInitialDummyAnnotation(e) {
		return this.dummyAnnotation = this.annotationAdapter.createAnnotation(e), this.startIndex = e, this.prevEndIndex = e + 1, this.dummyAnnotation;
	}
	createDummyAnnotation(e, t, n = !1) {
		let r = this.getCharacterFromTextNodesAtPoint(e);
		if (!r) return;
		this.dummyAnnotation ||= this.createInitialDummyAnnotation(r.characterPos);
		let i = this.dummyAnnotation, { start: a, end: o } = dT(r, {
			start: this.startIndex,
			end: this.prevEndIndex
		}, "end");
		if (a === o) return;
		i.start = a, i.end = o;
		let s = this.getSnapper().fixOffset(i);
		return i.start = s.start, i.end = s.end, n && this.draw.annotation.dummy(i), this.prevEndIndex = r.characterPos, this.dummyAnnotation = i, e;
	}
}, NT = (e) => {
	let t = e.inject(tp).svg, n = e.inject(bT), r = (e) => ({
		x: e.clientX,
		y: e.clientY
	}), i = new MT(e, ({ x: e, y: t }) => n.getCharacterFromTextNodesAtPoint(e, t));
	t.on("mousedown", (e) => {
		i.startCreate(r(e), e);
	}), t.on("mousemove", (e) => {
		i.moveCreate(r(e), e);
	}), t.on("mouseup", (e) => {
		i.endCreate(r(e), e);
	});
}, PT = (0, w.default)((e, t, n, r, i) => {
	let a = e + 4;
	return {
		rectDimensions: {
			x: a,
			y: t - r / 2,
			width: n + i * 2,
			height: r + i * 2
		},
		textDimensions: {
			x: a + i,
			y: t + i
		}
	};
}), FT = (e, t, n) => {
	let r = t.append("text").attr("font-size", n).text(e), i = r.node()?.getBBox(), a = i?.width || 0, o = i?.height || 0;
	return r.remove(), {
		textWidth: a,
		textHeight: o
	};
}, IT = (e) => !(!e._tagMetadata || !e._drawMetadata.dimensions), LT = (e, t) => {
	let n = t._tagMetadata;
	if (!n) return;
	let r = t._drawMetadata.dimensions;
	if (!r) return;
	let i = t._style.default, a = {
		x: r.x,
		y: r.y2
	}, o = e.append("g").attr(j.ANNOTATION_UID, t.id).attr(j.ANNOTATION_ROLE, ep.TAG), s = `${n.fontSize}px`, c = n.padding, { textWidth: l, textHeight: u } = FT(n.label, o, n.fontSize), { rectDimensions: d, textDimensions: f } = PT(a.x, a.y, l, u, c);
	o.append("rect").attr(j.ANNOTATION_UID, t.id).attr(j.ANNOTATION_ROLE, ep.TAG).attr("x", d.x).attr("y", d.y).attr("width", d.width).attr("height", d.height).attr("fill", "white").attr("pointer-events", "none").attr("rx", 3), o.append("rect").attr(j.ANNOTATION_UID, t.id).attr(j.ANNOTATION_ROLE, ep.TAG).attr("x", d.x).attr("y", d.y).attr("width", d.width).attr("height", d.height).attr("fill", i.tagBackgroundColor ?? "none").attr("stroke", i.tagBorderColor ?? "none").attr("stroke-width", i.tagBorderWidth ?? 0).attr("pointer-events", "none").attr("rx", 3), o.append("text").attr("x", f.x).attr("y", f.y).attr("dominant-baseline", "central").attr("font-size", s).attr("pointer-events", "none").attr("fill", i.tagTextColor).text(n.label);
}, RT = class extends $ {
	constructor(...e) {
		super(...e), this.svgModel = super.inject(tp);
	}
	drawAll() {
		this.annotationAdapter.annotations().forEach((e) => this.drawTag(e));
	}
	drawTag(e) {
		let t = this.svgModel.tagSvg;
		return IT(e) ? (this.removeTag(e.id), LT(t, e), !0) : !1;
	}
	removeTag(e) {
		this.svgModel?.findTags(e)?.remove();
	}
}, zT = (e, t = 2, n = document.body) => {
	let r = document.createElement("span");
	r.style.visibility = "hidden", r.style.position = "absolute", r.style.whiteSpace = "pre", r.textContent = e, n.appendChild(r);
	let i = BT(r);
	return n.removeChild(r), i + t;
}, BT = (e) => {
	let t = window.getComputedStyle(e);
	if (t.lineHeight !== "normal") return parseFloat(t.lineHeight);
	let n = document.createElement("span");
	n.style.visibility = "hidden", n.textContent = "Mg", e.appendChild(n);
	let r = n.offsetHeight;
	return e.removeChild(n), r;
}, VT = class extends $ {
	constructor(e) {
		super(e), this.annotation = this.inject(jT), this.text = this.inject(bT), this.tag = this.inject(RT);
	}
	initialDraw() {
		return this.text.createTree(), NT(this.annotationModule), this.annotation.drawAll(), this;
	}
	drawTags() {
		return this.tag.drawAll(), this;
	}
	setText(e) {
		let t = this.annotationAdapter.startOffset, n = this.textAdapter, r = this.getSnapper(), i = this.textAdapter.parse(e, t);
		return n.setLines(i), r.setText(e, t), n.setLineHeight(zT(e, n.style.lineOffset, this.inject(Xw).wrapper ?? void 0)), this;
	}
	setAnnotations(e) {
		let t = this.textAdapter, n = this.annotationAdapter, r = this.textAdapter.lines, i = t.getLimit();
		return t.clear(), n.clear(), e?.forEach((e) => {
			let t = n.parse(e);
			t && (!i || ht(t, i)) && this.setAnnotation(t);
		}), n.calculateWeights(r), this;
	}
	setAnnotation(e) {
		let t = this.textAdapter.textLength;
		Zw(e, t, this.eventListener);
		let n = Qw(this.textAdapter.lines, e);
		n?.length ? e._render.lines = n : A.warn("Invalid annotation: no lines found for annotation", e);
	}
	initDraw(e, t) {
		return this.setText(e), this.setAnnotations(t), this;
	}
	compute() {
		return this.text.compute(), this.annotationAdapter.clearDraws(), this.annotation.compute(), this;
	}
}, HT = "ANNOTATION_ADAPTER", UT = "TEXT_ADAPTER", WT = "SNAPPER", GT = class {
	constructor(e, t) {
		this.container = e.createScope(), this.configure(t);
	}
	configure(e) {
		this.container.register($C).register(QC), this.container.register(tp, () => new tp()), this.container.register(UT, () => e.textAdapter).register(HT, () => e.annotationAdapter), this.container.register(RT, () => new RT(this)).register(nT, () => new nT(this)).register(rT, () => new rT(this)).register(AT, () => new AT(this)).register(VT, () => new VT(this)).register(jT, () => new jT(this)).register(bT, () => new bT(this)).register(mw, () => new mw(this)).register(Bw, () => new Bw(this)).register(ew, () => new ew(this)).register(WT, () => new jS()), this.container.register(Xw, () => new Xw(this)), this.inject(UT).setModule(this), this.inject(HT).setModule(this);
	}
	inject(e) {
		return this.container.get(e);
	}
	destroy() {
		this.container.destroy();
	}
	updateTextAdapter(e) {
		return console.warn("Use  createAnnotatedText(id, {textAdapter})"), this.hasTextAdapter() ? this.container.update(UT, () => e) : this.container.register(UT, () => e), this.getTextAdapter().setModule(this), this;
	}
	updateAnnotationAdapter(e) {
		return console.warn("Use  createAnnotatedText(id, {annotationAdapter})"), this.hasAnnotationAdapter() ? this.container.update(HT, () => e) : this.container.register(HT, () => e), this.getAnnotationAdapter().setModule(this), this;
	}
	useDefaultAnnotationAdapter() {
		return A.warn("use default annotation adapter"), this.container.register(HT, Kw), this.updateAnnotationAdapter(Kw()), this.inject(HT);
	}
	useDefaultTextAdapter() {
		return A.warn("use default text adapter"), this.updateTextAdapter(wS()), this.container.register(UT, wS), this.inject(UT);
	}
	updateSnapper(e) {
		return this.container.update(WT, () => e), this;
	}
	getSnapper() {
		return this.inject(WT);
	}
	getTextAdapter() {
		try {
			let e = this.inject(UT);
			if (e) return e;
		} catch {}
		return this.useDefaultTextAdapter();
	}
	hasTextAdapter() {
		try {
			if (this.inject(UT)) return !0;
		} catch {}
		return !1;
	}
	hasAnnotationAdapter() {
		try {
			if (this.inject(HT)) return !0;
		} catch {}
		return !1;
	}
	getAnnotationAdapter() {
		return this.hasAnnotationAdapter() ? this.inject(HT) : (console.warn("use default annotation adapter"), this.useDefaultAnnotationAdapter());
	}
	getAllRenderInstances() {
		let e = this.container.getAllTokens().filter((e) => String(e).startsWith("RENDER_INSTANCE_"));
		return this.container.getMany(e);
	}
	registerRender(e, t) {
		t().setModule(this), this.container.register(`RENDER_INSTANCE_${e}`, t), this.injectRender(e).setModule(this);
	}
	hasRender(e) {
		return this.container.has(`RENDER_INSTANCE_${e}`);
	}
	injectRender(e) {
		return this.inject(`RENDER_INSTANCE_${e}`);
	}
}, KT = new class e {
	constructor(e) {
		this.parent = e, this.factories = /* @__PURE__ */ new Map(), this.instances = /* @__PURE__ */ new Map();
	}
	register(e, t) {
		let n = t ?? (() => new e());
		return this.factories.set(e, n), this;
	}
	update(e, t) {
		if (!this.factories.has(e)) throw Error(`Cannot update unregistered service: ${String(e)}`);
		return this.factories.set(e, t), this.instances.delete(e), this;
	}
	get(e) {
		if (this.instances.has(e)) return this.instances.get(e);
		if (this.factories.has(e)) {
			let t = this.factories.get(e)();
			return this.instances.set(e, t), t;
		}
		if (this.parent) return this.parent.get(e);
		throw Error(`Service not found: ${String(e)}`);
	}
	has(e) {
		return this.factories.has(e) || (this.parent?.has(e) ?? !1);
	}
	getTokens() {
		return Array.from(this.factories.keys());
	}
	getAllTokens() {
		let e = new Set(this.factories.keys());
		if (this.parent) for (let t of this.parent.getAllTokens()) e.add(t);
		return Array.from(e);
	}
	getMany(e) {
		return e.map((e) => this.get(e));
	}
	createScope() {
		return new e(this);
	}
	reset() {
		this.instances.clear();
	}
	destroy() {
		this.factories.clear(), this.instances.clear();
	}
}(), qT = {
	buttons: !1,
	wheel: !1,
	keyboard: !1,
	min: .5,
	max: 4,
	step: .25
}, JT = (e, { min: t, max: n }) => Math.min(n, Math.max(t, e)), YT = (e) => Math.round(e * 100) / 100, XT = (e) => {
	for (let t = e.parentElement; t; t = t.parentElement) {
		let { overflowY: e } = getComputedStyle(t);
		if (/auto|scroll/.test(e) && t.scrollHeight > t.clientHeight) return t;
	}
	return document.scrollingElement ?? document.documentElement;
}, ZT = (e) => {
	let t = e.getBoundingClientRect(), n = XT(e), r = n === document.scrollingElement ? {
		top: 0,
		bottom: window.innerHeight
	} : n.getBoundingClientRect(), i = Math.max(t.top, r.top, 0), a = Math.min(t.bottom, r.bottom, window.innerHeight);
	return {
		x: t.left + t.width / 2,
		y: (i + a) / 2
	};
}, QT = (e, t, n) => {
	let r = document.createElement("button");
	return r.type = "button", r.textContent = t, e && r.setAttribute("aria-label", e), r.addEventListener("click", () => {
		let e = r.getBoundingClientRect();
		n({ y: e.top + e.height / 2 });
	}), r;
}, $T = (e, t) => {
	let n = document.createElement("div");
	n.className = Qf.zoom, n.setAttribute("role", "toolbar"), n.setAttribute("aria-label", "Zoom"), n.dir = "ltr";
	let r = (e, n) => t.setZoom(YT(t.getZoom() + e), n), i = QT("Zoom out", "−", (t) => r(-e.step, t)), a = QT("", "100%", (e) => t.setZoom(1, e));
	a.title = "Reset zoom", a.setAttribute("aria-live", "polite");
	let o = QT("Zoom in", "+", (t) => r(e.step, t));
	return n.append(i, a, o), {
		toolbar: n,
		update: (t) => {
			a.textContent = `${Math.round(t * 100)}%`, i.disabled = t <= e.min, o.disabled = t >= e.max;
		}
	};
}, eE = (e, t, n) => {
	let r = [], i = (t, n) => {
		e.addEventListener(t, n, { passive: !1 }), r.push(() => e.removeEventListener(t, n));
	}, a = () => void 0;
	if (t.buttons) {
		let i = $T(t, n);
		e.prepend(i.toolbar), a = i.update, r.push(() => i.toolbar.remove());
	}
	if (t.wheel) {
		let a = null, o, s = () => {
			if (!a) return;
			let { zoom: t, anchor: r } = a;
			a = null, e.style.transform = "", e.style.transformOrigin = "", n.setZoom(t, r);
		}, c = (t, r) => {
			if (!a) {
				let t = e.getBoundingClientRect();
				e.style.transformOrigin = `${r.x - t.left}px ${r.y - t.top}px`;
			}
			a = {
				zoom: t,
				anchor: a?.anchor ?? r
			}, e.style.transform = `scale(${t / n.getZoom()})`, clearTimeout(o), o = setTimeout(s, 150);
		};
		i("wheel", (e) => {
			if (!e.ctrlKey && !e.metaKey || (e.preventDefault(), n.isBlocked())) return;
			let r = a?.zoom ?? n.getZoom(), i = Math.max(-100, Math.min(100, e.deltaY)), o = JT(r * Math.exp(-i * .002), t);
			c(o, {
				x: e.clientX,
				y: e.clientY
			});
		});
		let l = 1;
		i("gesturestart", (e) => {
			e.preventDefault(), l = a?.zoom ?? n.getZoom();
		}), i("gesturechange", (e) => {
			if (e.preventDefault(), n.isBlocked()) return;
			let r = JT(l * e.scale, t);
			c(r, {
				x: e.clientX,
				y: e.clientY
			});
		}), r.push(() => {
			clearTimeout(o), a = null, e.style.transform = "", e.style.transformOrigin = "";
		});
	}
	if (t.keyboard) {
		let a = e.getAttribute("tabindex");
		a === null && (e.tabIndex = 0), i("keydown", (e) => {
			if (!e.ctrlKey && !e.metaKey) return;
			let r = n.getZoom(), i = e.key === "+" || e.key === "=" ? r + t.step : e.key === "-" ? r - t.step : e.key === "0" ? 1 : null;
			i !== null && (e.preventDefault(), n.setZoom(YT(i)));
		}), r.push(() => {
			a === null && e.removeAttribute("tabindex");
		});
	}
	return {
		update: a,
		destroy: () => r.forEach((e) => e())
	};
}, tE = globalThis.document || null, nE = class {
	constructor(e, t) {
		this.id = e, this.annotationsMap = /* @__PURE__ */ new Map(), this.zoom = 1, this.zoomOptions = qT, this.zoomControls = null, this.annotationModule = new GT(KT, t), this.svgModel = this.annotationModule.inject(tp), this.mainContainer = this.annotationModule.inject(Xw), this.draw = this.annotationModule.inject(VT);
		let n = this.annotationModule.inject($C);
		this.eventListener = this.annotationModule.inject(QC), this.init(), n.on("annotation--add", ({ data: e }) => {
			let t = this.annotationModule.getAnnotationAdapter().format(e.annotation, !0, !0);
			this.addAnnotation(t);
		}).on("annotation--update", ({ data: e }) => {
			let t = this.annotationModule.getAnnotationAdapter().format(e.annotation, !1, !0);
			this.addAnnotation(t);
		}).on("send-event--annotation", ({ data: e }) => {
			this.annotationModule.inject(nT).sendEvent(e, e.additionalData);
		}).on("redraw-svg", () => {
			this.redrawSvg();
		});
	}
	annotations() {
		return Array.from(this.annotationsMap.values());
	}
	setText(e) {
		return this.text = e || "", this.draw.initDraw(this.text, this.annotations()), this.setAnnotations(this.annotations()), this;
	}
	setSnapper(e) {
		return Yw(this.annotationModule, e), this;
	}
	setTagLabelFn(e) {
		return this.annotationModule.inject(ew).setTagFn(e), this.recalculate(), this;
	}
	setAnnotations(e) {
		return this.annotationsMap.clear(), e.forEach((e) => {
			this.annotationsMap.set(e.id, e);
		}), this.recalculate(), this;
	}
	recalculate() {
		let e = Date.now();
		if (!this.text) return A.debug("setAnnotations", "------ no lines set, cannot set annotations"), this;
		let t = Date.now();
		this.draw.initDraw(this.text, this.annotations()), A.time(t, "  draw.initDraw 	");
		let n = Date.now();
		return this.redrawSvg(), A.time(n, "  redrawSvg 		"), A.time(e, "recalculate 		"), this;
	}
	on(e, t) {
		return this.eventListener.register(e, t), this;
	}
	onError(e) {
		return this.eventListener.registerError(e), this;
	}
	init() {
		if (!tE) return;
		let e = this.id, t = tE?.getElementById(e);
		t ? (this.mainContainer.setMainElement(t), this.text && this.redrawSvg()) : A.error("element not found", e);
	}
	async redrawSvg() {
		if (!tE) return;
		this.mainContainer.clear(), this.svgModel.createTextElement(), this.draw.text.draw(), this.mainContainer.setTextElement(this.svgModel.textElement), this.svgModel.createModel();
		let e = Date.now();
		this.draw.compute().initialDraw(), this.mainContainer.setSvg(this.svgModel.node()), this.draw.drawTags(), this.updateZoomControls(), A.time(e, " 	 initialDraw 	");
	}
	destroy() {
		return A.debug("CreateAnnotations", "destroy", this.id), this.eventListener.sendEvent("destroy", null, null), this.zoomControls?.destroy(), this.zoomControls = null, this.mainContainer.destroy(), this;
	}
	getZoom() {
		return this.zoom;
	}
	isInteracting() {
		return this.annotationModule.inject($C).isBlocking;
	}
	setZoom(e, t) {
		if (this.isInteracting()) return this;
		let n = JT(e, this.zoomOptions), r = this.mainContainer.wrapper;
		if (n === this.zoom || !r) return this.zoom = n, this;
		let i = t ?? ZT(r), a = this.text ? this.draw.text.findNearestCharacter(i.x, i.y) : null, o = a === null ? null : this.draw.text.getCharacterClientY(a);
		this.zoom = n, r.style.setProperty("--annotated-text-zoom", `${n}`), this.recalculate();
		let s = a === null ? null : this.draw.text.getCharacterClientY(a);
		return o !== null && s !== null && (XT(r).scrollTop += s - o), this.eventListener.sendEvent("zoom", { zoom: n }), this;
	}
	setZoomControls(e) {
		this.zoomOptions = {
			...qT,
			...e
		}, this.zoomControls?.destroy(), this.zoomControls = null;
		let t = this.mainContainer.wrapper;
		return t && (this.zoomControls = eE(t, this.zoomOptions, {
			getZoom: () => this.zoom,
			setZoom: (e, t) => this.setZoom(e, t),
			isBlocked: () => this.isInteracting()
		})), this.setZoom(this.zoom), this.updateZoomControls(), this;
	}
	updateZoomControls() {
		this.zoomControls?.update(this.zoom);
	}
	highlightAnnotations(e) {
		return this.draw.annotation.highlight(e), this;
	}
	selectAnnotations(e) {
		return this.draw.annotation.select(e), this;
	}
	setAnnotationAdapter(e) {
		return Jw(this.annotationModule, e), this.recalculate(), this;
	}
	setAnnotationAdapterParams(e) {
		return Jw(this.annotationModule, e), this.recalculate(), this;
	}
	setTextAdapter(e) {
		return qw(this.annotationModule, e), this.recalculate(), this;
	}
	setTextAdapterParams(e) {
		return qw(this.annotationModule, e), this.recalculate(), this;
	}
	scrollToAnnotation(e) {
		let t = this.annotationModule.getAnnotationAdapter().getAnnotation(e)?._render.lines;
		if (!t) return A.warn("No lines found for annotation", e), this;
		let n = t[0].element;
		return n ? (n.scrollIntoView({
			behavior: "smooth",
			block: "center",
			inline: "nearest"
		}), this) : (A.warn("No line element found for annotation", e), this);
	}
	addAnnotation(e) {
		return this.annotationsMap.has(e.id) ? this.updateAnnotation(e.id, e) : (this.annotationsMap.set(e.id, e), this.setAnnotations(this.annotations()), this);
	}
	updateAnnotation(e, t) {
		return this.annotationsMap.has(t.id) ? (this.annotationsMap.set(t.id, t), this.setAnnotations(this.annotations()), this) : this.addAnnotation(t);
	}
	deleteAnnotation(e) {
		return this.annotationsMap.delete(e), this.setAnnotations(this.annotations()), this;
	}
	setRenderParams(e) {
		return this.annotationModule.inject(Bw).setParams(e), this.recalculate(), this;
	}
	registerRender(e) {
		return this.annotationModule.registerRender(e.name, () => e), this.annotationModule.inject(mw).updateAllStyles(), this.recalculate(), this;
	}
	registerRenders(...e) {
		return e.forEach((e) => {
			this.annotationModule.registerRender(e.name, () => e);
		}), this.annotationModule.inject(mw).updateAllStyles(), this;
	}
	updateRenderStyle(e, t) {
		return this.annotationModule.injectRender(e).annotationRenderStyle.updateDefaultStyle(t), this.annotationModule.inject(mw).updateAllStyles(), this.recalculate(), this;
	}
	registerStyle(e, t) {
		return this.annotationModule.inject(mw).registerStyle(e, t), this.annotationModule.inject(mw).updateAllStyles(), this.recalculate(), this;
	}
	setStyleParams(e) {
		return this.annotationModule.inject(mw).setParams(e), this.annotationModule.inject(mw).updateAllStyles(), this.recalculate(), this;
	}
	registerStyles(e) {
		let t = this.annotationModule.inject(mw);
		return Object.keys(e).forEach((n) => {
			t.registerStyle(n, e[n]);
		}), this.annotationModule.inject(mw).updateAllStyles(), this.recalculate(), this;
	}
}, rE = /* @__PURE__ */ new Map(), iE = (e, t) => {
	let n = new nE(e, {
		annotationAdapter: t?.annotationAdapter ?? Kw(),
		textAdapter: t?.textAdapter ?? wS()
	});
	return n.on("destroy", () => {
		rE.delete(e), A.verbose("AnnotatedText with ID", e, "has been destroyed and removed from cache.");
	}), n;
}, aE = (e) => {
	let t = rE.get(e);
	if (!t) throw Error("AnnotatedText with this ID does not exist");
	return t;
}, oE = () => {
	rE.clear();
};
export { Hw as AnnotationAdapter, yw as AnnotationRender, tT as CHANGED_EVENTS, A as Debugger, Kw as DefaultAnnotationAdapter, Gw as DefaultAnnotationAdapterImpl, bw as DefaultAnnotationRenderStyle, zw as DefaultRenders, jS as DefaultSnapper, ip as DefaultTextAdapterStyle, ZC as Errors, Tw as GutterAnnotationRender, Nw as HighlightAnnotationRender, eT as NEW_EVENTS, wS as PlainTextAdapter, CS as PlainTextAdapterImpl, AS as Snapper, Ew as SvgAnnotationRender, ap as TextAdapter, kS as TextLineAdapter, OS as TextLineAdapterImpl, Rw as UnderLineAnnotationRender, Ww as W3CAnnotationAdapter, Uw as W3CAnnotationAdapterImpl, rC as WordSnapper, mS as annotationColorSchema, nS as annotationDimensionSchema, iS as annotationDrawMetadataSchema, eS as annotationDrawPath, rS as annotationDrawSchema, sS as annotationIdSchema, cS as annotationSchema, oS as annotationTargetSchema, oE as clearAnnotatedTextCache, iE as createAnnotatedText, kw as createAnnotationFill, xw as createGutterPath, Cw as createGutterStyle, jw as createHighlightPath, Mw as createHighlightStyle, Ow as createLeftBorder, Dw as createRightBorder, Iw as createUnderlineStyle, tS as dimensionsSchema, aE as getAnnotatedText, ht as isIntersection, Qx as lineSchema, fS as renderSchema, lS as renderStyleSchema, iC as selectText, uS as styleDetailSchema, dS as styleSchema, aS as tagDrawMetadataSchema, pS as textAnnotationSchema, $x as textLineSchema };
