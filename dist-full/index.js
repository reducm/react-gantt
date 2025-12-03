import { jsx as p, jsxs as G, Fragment as ve } from 'react/jsx-runtime';
import As, {
  useState as B,
  useEffect as F,
  useRef as O,
  createContext as jt,
  useContext as ge,
  useMemo as $,
  useCallback as T,
  forwardRef as mt,
  useImperativeHandle as pt,
  Fragment as mo,
} from 'react';
import { createPortal as Ls } from 'react-dom';
function Oe(t, e = 'data-id') {
  let n = t;
  for (!n.tagName && t.target && (n = t.target); n; ) {
    if (n.getAttribute && n.getAttribute(e)) return n;
    n = n.parentNode;
  }
  return null;
}
function In(t, e = 'data-id') {
  const n = Oe(t, e);
  return n ? n.getAttribute(e) : null;
}
function zt(t, e = 'data-id') {
  const n = Oe(t, e);
  return n ? Nt(n.getAttribute(e)) : null;
}
function Nt(t) {
  if (typeof t == 'string') {
    const e = t * 1;
    if (!isNaN(e)) return e;
  }
  return t;
}
function Is() {
  return {
    detect: () => !0,
    addEvent: function (t, e, n) {
      return t.addEventListener(e, n), () => t.removeEventListener(e, n);
    },
    addGlobalEvent: function (t, e) {
      return (
        document.addEventListener(t, e),
        () => document.removeEventListener(t, e)
      );
    },
    getTopNode: function () {
      return window.document.body;
    },
  };
}
var We = Is();
function Xn(t) {
  Object.assign(We, t);
}
function yr(t, e, n) {
  function r(o) {
    const s = Oe(o);
    if (!s) return;
    const i = Nt(s.dataset.id);
    if (typeof e == 'function') return e(i, o);
    let a,
      l = o.target;
    for (; l != s; ) {
      if (((a = l.dataset ? l.dataset.action : null), a && e[a])) {
        e[a](i, o);
        return;
      }
      l = l.parentNode;
    }
    e[n] && e[n](i, o);
  }
  We.addEvent(t, n, r);
}
function po(t, e) {
  yr(t, e, 'click'), e.dblclick && yr(t, e.dblclick, 'dblclick');
}
function Ws(t, e) {
  for (let n = t.length - 1; n >= 0; n--)
    if (t[n] === e) {
      t.splice(n, 1);
      break;
    }
}
var go = /* @__PURE__ */ new Date(),
  ln = !1,
  tn = [],
  ut = [],
  vr = (t) => {
    if (ln) {
      ln = !1;
      return;
    }
    for (let e = ut.length - 1; e >= 0; e--) {
      const { node: n, date: r, props: o } = ut[e];
      if (
        !(r > go) &&
        !n.contains(t.target) &&
        n !== t.target &&
        (o.callback && o.callback(t), o.modal || t.defaultPrevented)
      )
        break;
    }
  },
  Hs = (t) => {
    (go = /* @__PURE__ */ new Date()), (ln = !0);
    for (let e = ut.length - 1; e >= 0; e--) {
      const { node: n } = ut[e];
      if (!n.contains(t.target) && n !== t.target) {
        ln = !1;
        break;
      }
    }
  };
function Bt(t, e) {
  tn.length ||
    (tn = [
      We.addGlobalEvent('click', vr, t),
      We.addGlobalEvent('contextmenu', vr, t),
      We.addGlobalEvent('mousedown', Hs, t),
    ]),
    typeof e != 'object' && (e = { callback: e });
  const n = { node: t, date: /* @__PURE__ */ new Date(), props: e };
  return (
    ut.push(n),
    {
      destroy() {
        Ws(ut, n), ut.length || (tn.forEach((r) => r()), (tn = []));
      },
    }
  );
}
var Os = (t) => t.indexOf('bottom') !== -1,
  Ps = (t) => t.indexOf('left') !== -1,
  br = (t) => t.indexOf('right') !== -1,
  zs = (t) => t.indexOf('top') !== -1,
  kr = (t) => t.indexOf('fit') !== -1,
  Sr = (t) => t.indexOf('overlap') !== -1,
  Fs = (t) => t.indexOf('center') !== -1;
function Vs(t, e) {
  let n = 0;
  const r = We.getTopNode(t);
  for (; t && t !== r; ) {
    const o = getComputedStyle(t).position;
    if (
      ((o === 'absolute' || o === 'relative' || o === 'fixed') &&
        (n = parseInt(getComputedStyle(t).zIndex) || 0),
      (t = t.parentNode),
      t === e)
    )
      break;
  }
  return n;
}
var Le, nt, At, Qe;
function Ys(t, e, n = 'bottom', r = 0, o = 0) {
  if (!t) return null;
  (Le = r), (nt = o), (At = 'auto');
  let s = 0,
    i = 0;
  const a = js(t),
    l = Sr(n) ? We.getTopNode(t) : a;
  if (!a) return null;
  const c = a.getBoundingClientRect(),
    u = t.getBoundingClientRect(),
    d = l.getBoundingClientRect();
  if (e) {
    const g = Vs(e, a);
    s = Math.max(g + 1, 20);
  }
  if (e) {
    if (
      ((Qe = e.getBoundingClientRect()),
      kr(n) && (At = Qe.width + 'px'),
      n !== 'point')
    )
      if (Fs(n))
        kr(n) ? (Le = 0) : ((Le = d.width / 2), (i = 1)),
          (nt = (d.height - u.height) / 2);
      else {
        const g = Sr(n) ? 0 : 1;
        (Le = br(n) ? Qe.right + g : Qe.left - g),
          (nt = Os(n) ? Qe.bottom + 1 : Qe.top);
      }
  } else Qe = { left: r, right: r, top: o, bottom: o };
  Ps(n) && ((Le = Qe.left), (i = 2)), zs(n) && (nt = Qe.top - u.height);
  const h = nt + u.height - d.bottom;
  return (
    h > 0 && (nt -= h),
    Le + u.width - d.right > 0 && (br(n) ? (i = 2) : (Le = d.right - u.width)),
    i && (Le = Math.round(Le - (u.width * i) / 2)),
    Le < 0 && (n !== 'left' ? (Le = 0) : (Le = Qe.right)),
    (Le += l.scrollLeft - c.left),
    (nt += l.scrollTop - c.top),
    (At = At || 'auto'),
    { x: Le, y: nt, z: s, width: At }
  );
}
function js(t) {
  const e = We.getTopNode(t);
  for (t && (t = t.parentElement); t; ) {
    const n = getComputedStyle(t).position;
    if (t === e || n === 'relative' || n === 'absolute' || n === 'fixed')
      return t;
    t = t.parentNode;
  }
  return null;
}
var $r = /* @__PURE__ */ new Date().valueOf();
function Je() {
  return ($r += 1), $r;
}
function Ie(t) {
  return t < 10 ? '0' + t : t.toString();
}
function Bs(t) {
  const e = Ie(t);
  return e.length == 2 ? '0' + e : e;
}
function wo(t) {
  const e = Math.floor(t / 11) * 11;
  return {
    start: e,
    end: e + 11,
  };
}
function Gs(t) {
  let e = t.getDay();
  e === 0 && (e = 7);
  const n = new Date(t.valueOf());
  n.setDate(t.getDate() + (4 - e));
  const r = n.getFullYear(),
    o = Math.floor((n.getTime() - new Date(r, 0, 1).getTime()) / 864e5);
  return 1 + Math.floor(o / 7);
}
var Cr = ['', ''];
function Ks(t, e, n) {
  switch (t) {
    case '%d':
      return Ie(e.getDate());
    case '%m':
      return Ie(e.getMonth() + 1);
    case '%j':
      return e.getDate();
    case '%n':
      return e.getMonth() + 1;
    case '%y':
      return Ie(e.getFullYear() % 100);
    case '%Y':
      return e.getFullYear();
    case '%D':
      return n.dayShort[e.getDay()];
    case '%l':
      return n.dayFull[e.getDay()];
    case '%M':
      return n.monthShort[e.getMonth()];
    case '%F':
      return n.monthFull[e.getMonth()];
    case '%h':
      return Ie(((e.getHours() + 11) % 12) + 1);
    case '%g':
      return ((e.getHours() + 11) % 12) + 1;
    case '%G':
      return e.getHours();
    case '%H':
      return Ie(e.getHours());
    case '%i':
      return Ie(e.getMinutes());
    case '%a':
      return ((e.getHours() > 11 ? n.pm : n.am) || Cr)[0];
    case '%A':
      return ((e.getHours() > 11 ? n.pm : n.am) || Cr)[1];
    case '%s':
      return Ie(e.getSeconds());
    case '%S':
      return Bs(e.getMilliseconds());
    case '%W':
      return Ie(Gs(e));
    case '%c': {
      let r = e.getFullYear() + '';
      return (
        (r += '-' + Ie(e.getMonth() + 1)),
        (r += '-' + Ie(e.getDate())),
        (r += 'T'),
        (r += Ie(e.getHours())),
        (r += ':' + Ie(e.getMinutes())),
        (r += ':' + Ie(e.getSeconds())),
        r
      );
    }
    default:
      return t;
  }
}
var qs = /%[a-zA-Z]/g;
function St(t, e) {
  return typeof t == 'function'
    ? t
    : function (n) {
        return n
          ? (n.getMonth || (n = new Date(n)), t.replace(qs, (r) => Ks(r, n, e)))
          : '';
      };
}
function _r(t) {
  return t && typeof t == 'object' && !Array.isArray(t);
}
function Wn(t, e) {
  for (const n in e) {
    const r = e[n];
    _r(t[n]) && _r(r) ? (t[n] = Wn({ ...t[n] }, e[n])) : (t[n] = e[n]);
  }
  return t;
}
function Mt(t) {
  return {
    getGroup(e) {
      const n = t[e];
      return (r) => (n && n[r]) || r;
    },
    getRaw() {
      return t;
    },
    extend(e, n) {
      if (!e) return this;
      let r;
      return n ? (r = Wn({ ...e }, t)) : (r = Wn({ ...t }, e)), Mt(r);
    },
  };
}
function _e(t) {
  const [e, n] = B(t),
    r = O(t);
  return (
    F(() => {
      if (r.current !== t) {
        if (
          Array.isArray(r.current) &&
          Array.isArray(t) &&
          r.current.length === 0 &&
          t.length === 0
        )
          return;
        (r.current = t), n(t);
      }
    }, [t]),
    [e, n]
  );
}
function Us(t, e, n) {
  const [r, o] = B(() => e);
  return (
    t || console.warn(`Writable ${n} is not defined`),
    F(
      () =>
        t
          ? t.subscribe((i) => {
              o(() => i);
            })
          : void 0,
      [t],
    ),
    r
  );
}
function ne(t, e) {
  const n = t.getState(),
    r = t.getReactiveState();
  return Us(r[e], n[e], e);
}
function ct(t, e) {
  const [n, r] = B(() => null);
  return (
    F(() => {
      if (!t) return;
      const o = t.getReactiveState(),
        s = o ? o[e] : null;
      return s ? s.subscribe((a) => r(() => a)) : void 0;
    }, [t, e]),
    n
  );
}
function Qs(t, e) {
  const n = O(e);
  n.current = e;
  const [r, o] = B(1);
  return (
    F(
      () =>
        t.subscribe((i) => {
          (n.current = i), o((a) => a + 1);
        }),
      [t],
    ),
    [n.current, r]
  );
}
function cn(t, e) {
  const n = t.getState(),
    r = t.getReactiveState();
  return Qs(r[e], n[e]);
}
function Jn(t, e) {
  return typeof t == 'function' ? (typeof e == 'object' ? t(e) : t()) : t;
}
function xo(t) {
  const e = {};
  return (
    t.split(';').forEach((n) => {
      const [r, o] = n.split(':');
      if (o) {
        let s = r.trim();
        s.indexOf('-') &&
          (s = s.replace(/-([a-z])/g, (i, a) => a.toUpperCase())),
          (e[s] = o.trim());
      }
    }),
    e
  );
}
function yo(t) {
  let e = t,
    n = [];
  return {
    subscribe: (a) => {
      n.push(a), a(e);
    },
    unsubscribe: (a) => {
      n = n.filter((l) => l !== a);
    },
    set: (a) => {
      (e = a), n.forEach((l) => l(e));
    },
    update: (a) => {
      (e = a(e)), n.forEach((l) => l(e));
    },
  };
}
function Nr(t, e, n) {
  function r(o) {
    const s = Oe(o);
    if (!s) return;
    const i = Nt(s.dataset.id);
    if (typeof e == 'function') return e(i, o);
    let a,
      l = o.target;
    for (; l != s; ) {
      if (((a = l.dataset ? l.dataset.action : null), a && e[a])) {
        e[a](i, o);
        return;
      }
      l = l.parentNode;
    }
    e[n] && e[n](i, o);
  }
  return We.addEvent(t, n, r);
}
function Xs(t, e) {
  const n = [Nr(t, e, 'click')];
  return (
    e.dblclick && n.push(Nr(t, e.dblclick, 'dblclick')),
    () => {
      n.forEach((r) => r());
    }
  );
}
const Js = 'en-US',
  Zs = {
    monthFull: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    monthShort: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    dayFull: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    dayShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    hours: 'Hours',
    minutes: 'Minutes',
    done: 'Done',
    clear: 'Clear',
    today: 'Today',
    am: ['am', 'AM'],
    pm: ['pm', 'PM'],
    weekStart: 0,
    clockFormat: 24,
  },
  ei = {
    ok: 'OK',
    cancel: 'Cancel',
    select: 'Select',
    'No data': 'No data',
    'Rows per page': 'Rows per page',
    'Total pages': 'Total pages',
  },
  ti = {
    timeFormat: '%H:%i',
    dateFormat: '%m/%d/%Y',
    monthYearFormat: '%F %Y',
    yearFormat: '%Y',
  },
  vo = {
    core: ei,
    calendar: Zs,
    formats: ti,
    lang: Js,
  };
function ni({
  value: t = '',
  id: e = Je(),
  placeholder: n = '',
  title: r = '',
  disabled: o = !1,
  error: s = !1,
  readonly: i = !1,
  onChange: a,
}) {
  const [l, c] = _e(t),
    u = T(
      (f) => {
        const g = f.target.value;
        c(g), a && a({ value: g, input: !0 });
      },
      [a],
    ),
    d = T(
      (f) => {
        const g = f.target.value;
        c(g), a && a({ value: g });
      },
      [a],
    ),
    h = O(null);
  return (
    F(() => {
      const f = d,
        g = h.current;
      return (
        g.addEventListener('change', f),
        () => {
          g && g.removeEventListener('change', f);
        }
      );
    }, [d]),
    /* @__PURE__ */ p('textarea', {
      className: `wx-3yFVAC wx-textarea ${s ? 'wx-error' : ''}`,
      id: e,
      disabled: o,
      placeholder: n,
      readOnly: i,
      title: r,
      value: l,
      onInput: u,
      ref: h,
    })
  );
}
function dt({
  type: t = '',
  css: e = '',
  icon: n = '',
  disabled: r = !1,
  title: o = '',
  text: s = '',
  children: i,
  onClick: a,
}) {
  const l = $(() => {
      let u = t
        ? t
            .split(' ')
            .filter((d) => d !== '')
            .map((d) => 'wx-' + d)
            .join(' ')
        : '';
      return e + (e ? ' ' : '') + u;
    }, [t, e]),
    c = (u) => {
      a && a(u);
    };
  return /* @__PURE__ */ G('button', {
    title: o,
    className: `wx-2ZWgb4 wx-button ${l} ${n && !i ? 'wx-icon' : ''}`,
    disabled: r,
    onClick: c,
    children: [
      n && /* @__PURE__ */ p('i', { className: 'wx-2ZWgb4 ' + n }),
      i || s || ' ',
    ],
  });
}
function ri({
  id: t = Je(),
  label: e = '',
  inputValue: n = '',
  value: r = !1,
  onChange: o,
  disabled: s = !1,
}) {
  const [i, a] = _e(r);
  return /* @__PURE__ */ G('div', {
    className: 'wx-2IvefP wx-checkbox',
    children: [
      /* @__PURE__ */ p('input', {
        type: 'checkbox',
        id: t,
        disabled: s,
        className: 'wx-2IvefP wx-check',
        checked: i,
        value: n,
        onChange: ({ target: l }) => {
          const c = l.checked;
          a(c), o && o({ value: c, inputValue: n });
        },
      }),
      /* @__PURE__ */ G('label', {
        htmlFor: t,
        className: 'wx-2IvefP wx-label',
        children: [
          /* @__PURE__ */ p('span', { className: 'wx-2IvefP wx-before' }),
          e &&
            /* @__PURE__ */ p('span', {
              className: 'wx-2IvefP wx-after',
              children: e,
            }),
        ],
      }),
    ],
  });
}
function Tt({
  position: t = 'bottom',
  align: e = 'start',
  autoFit: n = !0,
  onCancel: r,
  width: o = '100%',
  children: s,
}) {
  const i = O(null),
    [a, l] = B(t),
    [c, u] = B(e);
  return (
    F(() => {
      l(t);
    }, [t]),
    F(() => {
      u(e);
    }, [e]),
    F(() => {
      if (n) {
        const d = i.current;
        if (d) {
          const h = d.getBoundingClientRect(),
            f = We.getTopNode(d).getBoundingClientRect();
          h.right >= f.right && u('end'), h.bottom >= f.bottom && l('top');
        }
      }
    }, [n, c, a]),
    F(() => {
      const d = (h) => {
        r && r(h);
      };
      if (i.current) return Bt(i.current, d).destroy;
    }, [r]),
    /* @__PURE__ */ p('div', {
      ref: i,
      className: `wx-32GZ52 wx-dropdown wx-${a}-${c}`,
      style: { width: o },
      children: s,
    })
  );
}
const Gt = jt('willow'),
  oi = jt({}),
  Fe = jt(null),
  Pe = /* @__PURE__ */ Object.freeze(
    /* @__PURE__ */ Object.defineProperty(
      {
        __proto__: null,
        helpers: oi,
        i18n: Fe,
        theme: Gt,
      },
      Symbol.toStringTag,
      { value: 'Module' },
    ),
  );
function Kt() {
  return Mt(vo);
}
function si() {
  let t = null,
    e = !1,
    n,
    r,
    o,
    s;
  const i = (u, d, h, f) => {
      (n = u), (r = d), (o = h), (s = f);
    },
    a = (u) => {
      (t = u), (e = t !== null), o(t);
    },
    l = (u, d) => {
      if (u !== null && n) {
        const h = n.querySelectorAll('.wx-list > .wx-item')[u];
        h && (h.scrollIntoView({ block: 'nearest' }), d && d.preventDefault());
      }
    },
    c = (u, d) => {
      const h = u === null ? null : Math.max(0, Math.min(t + u, r.length - 1));
      h !== t && (a(h), n ? l(h, d) : requestAnimationFrame(() => l(h, d)));
    };
  return {
    move: (u) => {
      const d = zt(u),
        h = r.findIndex((f) => f.id == d);
      h !== t && a(h);
    },
    keydown: (u, d) => {
      switch (u.code) {
        case 'Enter':
          e ? s() : a(0);
          break;
        case 'Space':
          e || a(0);
          break;
        case 'Escape':
          o((t = null));
          break;
        case 'Tab':
          o((t = null));
          break;
        case 'ArrowDown':
          c(e ? 1 : d || 0, u);
          break;
        case 'ArrowUp':
          c(e ? -1 : d || 0, u);
          break;
      }
    },
    init: i,
    navigate: c,
  };
}
function gn({ items: t = [], children: e, onSelect: n, onReady: r }) {
  const o = O(),
    s = O(si()),
    [i, a] = B(null),
    l = O(i),
    c = (ge(Fe) || Kt()).getGroup('core'),
    u = (d) => {
      d && d.stopPropagation(), n && n({ id: t[l.current]?.id });
    };
  return (
    F(() => {
      s.current.init(
        o.current,
        t,
        (d) => {
          a(d), (l.current = d);
        },
        u,
      );
    }, [t, !!o.current]),
    F(() => {
      r && r(s.current);
    }, []),
    i === null
      ? null
      : /* @__PURE__ */ p(Tt, {
          onCancel: () => s.current.navigate(null),
          children: /* @__PURE__ */ p('div', {
            className: 'wx-233fr7 wx-list',
            ref: o,
            onClick: u,
            onMouseMove: s.current.move,
            children: t.length
              ? t.map((d, h) =>
                  /* @__PURE__ */ p(
                    'div',
                    {
                      className: `wx-233fr7 wx-item ${h === i ? 'wx-focus' : ''}`,
                      'data-id': d.id,
                      children: e ? Jn(e, { option: d }) : d.label,
                    },
                    d.id,
                  ),
                )
              : /* @__PURE__ */ p('div', {
                  className: 'wx-233fr7 wx-no-data',
                  children: c('No data'),
                }),
          }),
        })
  );
}
function ii({
  value: t = '',
  onValueChange: e,
  id: n = Je(),
  options: r = [],
  textOptions: o = null,
  textField: s = 'label',
  placeholder: i = '',
  title: a = '',
  disabled: l = !1,
  error: c = !1,
  clear: u = !1,
  children: d,
  onChange: h,
}) {
  const f = O(null),
    g = O(null),
    [m, x] = _e(t),
    [w, y] = B(!1),
    [b, v] = B(''),
    S = O(null),
    [k, C] = B(!1),
    E = $(() => {
      if (w) return b;
      if (m || m === 0) {
        const Z = (o || r).find((q) => q.id === m);
        if (Z) return Z[s];
      }
      return '';
    }, [w, b, m, o, r, s]),
    A = $(
      () =>
        !E || !w
          ? r
          : r.filter((Z) => Z[s].toLowerCase().includes(E.toLowerCase())),
      [E, w, r, s],
    ),
    M = T(() => A.findIndex((Z) => Z.id === m), [A, m]),
    _ = T((Z) => {
      (f.current = Z.navigate), (g.current = Z.keydown);
    }, []),
    H = T(
      (Z, q) => {
        if (Z || Z === 0) {
          let W = r.find((L) => L.id === Z);
          if ((y(!1), q && f.current(null), W && m !== W.id)) {
            const L = W.id;
            x(L), e && e(L), h && h({ value: L });
          }
        }
        !k && q && S.current.focus();
      },
      [r, m, k, e, h],
    ),
    P = T(
      ({ id: Z }) => {
        H(Z, !0);
      },
      [H],
    ),
    I = T(
      (Z) => {
        Z && Z.stopPropagation(),
          x(''),
          y(!1),
          e && e(''),
          h && h({ value: '' });
      },
      [e, h],
    ),
    j = T(
      (Z) => {
        if (!r.length) return;
        if (Z === '' && u) {
          I();
          return;
        }
        let q = r.find((L) => L[s] === Z);
        q || (q = r.find((L) => L[s].toLowerCase().includes(Z.toLowerCase())));
        const W = q ? q.id : m || r[0].id;
        H(W, !1);
      },
      [r, s, u, m, H, I],
    ),
    J = T(() => {
      v(S.current.value), y(!0), A.length ? f.current(0) : f.current(null);
    }, [A.length, f]),
    te = T(() => {
      C(!0);
    }, []),
    ae = T(() => {
      C(!1),
        setTimeout(() => {
          k || j(E);
        }, 200);
    }, [k, j, E]);
  return /* @__PURE__ */ G('div', {
    className: 'wx-1j11Jk wx-combo',
    onClick: () => f.current(M()),
    onKeyDown: (Z) => g.current(Z, M()),
    title: a,
    children: [
      /* @__PURE__ */ p('input', {
        className: 'wx-1j11Jk wx-input ' + (c ? 'wx-error' : ''),
        id: n,
        ref: S,
        value: E,
        disabled: l,
        placeholder: i,
        onFocus: te,
        onBlur: ae,
        onInput: J,
      }),
      u && !l && m
        ? /* @__PURE__ */ p('i', {
            className: 'wx-1j11Jk wx-icon wxi-close',
            onClick: I,
          })
        : /* @__PURE__ */ p('i', {
            className: 'wx-1j11Jk wx-icon wxi-angle-down',
          }),
      !l &&
        /* @__PURE__ */ p(gn, {
          items: A,
          onReady: _,
          onSelect: P,
          children: ({ option: Z }) =>
            /* @__PURE__ */ p(ve, { children: d ? d({ option: Z }) : Z[s] }),
        }),
    ],
  });
}
function wn({
  value: t = '',
  id: e = Je(),
  readonly: n = !1,
  focus: r = !1,
  select: o = !1,
  type: s = 'text',
  placeholder: i = '',
  disabled: a = !1,
  error: l = !1,
  inputStyle: c = {},
  title: u = '',
  css: d = '',
  icon: h = '',
  clear: f = !1,
  onChange: g,
}) {
  const [m, x] = _e(t),
    w = O(null),
    y = $(
      () => (h && d.indexOf('wx-icon-left') === -1 ? 'wx-icon-right ' + d : d),
      [h, d],
    ),
    b = $(() => h && d.indexOf('wx-icon-left') !== -1, [h, d]);
  F(() => {
    const E = setTimeout(() => {
      r && w.current && w.current.focus(), o && w.current && w.current.select();
    }, 1);
    return () => clearTimeout(E);
  }, [r, o]);
  const v = T(
      (E) => {
        const A = E.target.value;
        x(A), g && g({ value: A, input: !0 });
      },
      [g],
    ),
    S = T((E) => g && g({ value: E.target.value }), [g]);
  function k(E) {
    E.stopPropagation(), x(''), g && g({ value: '' });
  }
  let C = s;
  return (
    s !== 'password' && s !== 'number' && (C = 'text'),
    F(() => {
      const E = S,
        A = w.current;
      return (
        A.addEventListener('change', E),
        () => {
          A && A.removeEventListener('change', E);
        }
      );
    }, [S]),
    /* @__PURE__ */ G('div', {
      className: `wx-hQ64J4 wx-text ${y} ${l ? 'wx-error' : ''} ${a ? 'wx-disabled' : ''} ${f ? 'wx-clear' : ''}`,
      children: [
        /* @__PURE__ */ p('input', {
          className: 'wx-hQ64J4 wx-input',
          ref: w,
          id: e,
          readOnly: n,
          disabled: a,
          placeholder: i,
          type: C,
          style: c,
          title: u,
          value: m,
          onInput: v,
        }),
        f && !a && m
          ? /* @__PURE__ */ G(ve, {
              children: [
                /* @__PURE__ */ p('i', {
                  className: 'wx-hQ64J4 wx-icon wxi-close',
                  onClick: k,
                }),
                b &&
                  /* @__PURE__ */ p('i', {
                    className: `wx-hQ64J4 wx-icon ${h}`,
                  }),
              ],
            })
          : h
            ? /* @__PURE__ */ p('i', { className: `wx-hQ64J4 wx-icon ${h}` })
            : null,
      ],
    })
  );
}
function ai({ date: t, type: e, part: n, onShift: r }) {
  const { calendar: o, formats: s } = ge(Fe).getRaw(),
    i = t.getFullYear(),
    a = $(() => {
      switch (e) {
        case 'month':
          return St(s.monthYearFormat, o)(t);
        case 'year':
          return St(s.yearFormat, o)(t);
        case 'duodecade': {
          const { start: c, end: u } = wo(i),
            d = St(s.yearFormat, o);
          return `${d(new Date(c, 0, 1))} - ${d(new Date(u, 11, 31))}`;
        }
        default:
          return '';
      }
    }, [t, e, i, o, s]);
  function l() {
    r && r({ diff: 0, type: e });
  }
  return /* @__PURE__ */ G('div', {
    className: 'wx-8HQVQV wx-header',
    children: [
      n !== 'right'
        ? /* @__PURE__ */ p('i', {
            className: 'wx-8HQVQV wx-pager wxi-angle-left',
            onClick: () => r && r({ diff: -1, type: e }),
          })
        : /* @__PURE__ */ p('span', { className: 'wx-8HQVQV wx-spacer' }),
      /* @__PURE__ */ p('span', {
        className: 'wx-8HQVQV wx-label',
        onClick: l,
        children: a,
      }),
      n !== 'left'
        ? /* @__PURE__ */ p('i', {
            className: 'wx-8HQVQV wx-pager wxi-angle-right',
            onClick: () => r && r({ diff: 1, type: e }),
          })
        : /* @__PURE__ */ p('span', { className: 'wx-8HQVQV wx-spacer' }),
    ],
  });
}
function Zn({ onClick: t, children: e }) {
  return /* @__PURE__ */ p('button', {
    className: 'wx-3s8W4d wx-button',
    onClick: t,
    children: e,
  });
}
function li({
  value: t,
  current: e,
  part: n = '',
  markers: r = null,
  onCancel: o,
  onChange: s,
}) {
  const i = (ge(Fe) || Kt()).getRaw().calendar,
    a = (i.weekStart || 7) % 7,
    l = i.dayShort.slice(a).concat(i.dayShort.slice(0, a)),
    c = (v, S, k) =>
      new Date(
        v.getFullYear(),
        v.getMonth() + (S || 0),
        v.getDate() + (k || 0),
      );
  let u = n !== 'normal';
  function d(v) {
    const S = v.getDay();
    return S === 0 || S === 6;
  }
  function h() {
    const v = c(e, 0, 1 - e.getDate());
    return v.setDate(v.getDate() - ((v.getDay() - (a - 7)) % 7)), v;
  }
  function f() {
    const v = c(e, 1, -e.getDate());
    return v.setDate(v.getDate() + ((6 - v.getDay() + a) % 7)), v;
  }
  const g = O(0);
  function m(v, S) {
    S.timeStamp !== g.current &&
      ((g.current = S.timeStamp),
      S.stopPropagation(),
      s && s(new Date(new Date(v))),
      o && o());
  }
  const x = $(
      () =>
        n == 'normal'
          ? [t ? c(t).valueOf() : 0]
          : t
            ? [
                t.start ? c(t.start).valueOf() : 0,
                t.end ? c(t.end).valueOf() : 0,
              ]
            : [0, 0],
      [n, t],
    ),
    w = $(() => {
      const v = h(),
        S = f(),
        k = e.getMonth();
      let C = [];
      for (let E = v; E <= S; E.setDate(E.getDate() + 1)) {
        const A = {
          day: E.getDate(),
          in: E.getMonth() === k,
          date: E.valueOf(),
        };
        let M = '';
        if (
          ((M += A.in ? '' : ' wx-inactive'),
          (M += x.indexOf(A.date) > -1 ? ' wx-selected' : ''),
          u)
        ) {
          const _ = A.date == x[0],
            H = A.date == x[1];
          _ && !H ? (M += ' wx-left') : H && !_ && (M += ' wx-right'),
            A.date > x[0] && A.date < x[1] && (M += ' wx-inrange');
        }
        if (((M += d(E) ? ' wx-weekend' : ''), r)) {
          const _ = r(E);
          _ && (M += ' ' + _);
        }
        C.push({ ...A, css: M });
      }
      return C;
    }, [e, x, u, r]),
    y = O(null);
  let b = O({});
  return (
    (b.current.click = m),
    F(() => {
      po(y.current, b.current);
    }, []),
    /* @__PURE__ */ G('div', {
      children: [
        /* @__PURE__ */ p('div', {
          className: 'wx-398RBS wx-weekdays',
          children: l.map((v) =>
            /* @__PURE__ */ p(
              'div',
              { className: 'wx-398RBS wx-weekday', children: v },
              v,
            ),
          ),
        }),
        /* @__PURE__ */ p('div', {
          className: 'wx-398RBS wx-days',
          ref: y,
          children: w.map((v) =>
            /* @__PURE__ */ p(
              'div',
              {
                className: `wx-398RBS wx-day ${v.css} ${v.in ? '' : 'wx-out'}`,
                'data-id': v.date,
                children: v.day,
              },
              v.date,
            ),
          ),
        }),
      ],
    })
  );
}
function ci({
  value: t,
  current: e,
  part: n,
  onCancel: r,
  onChange: o,
  onShift: s,
}) {
  const [i, a] = _e(t || /* @__PURE__ */ new Date()),
    [l, c] = _e(e || /* @__PURE__ */ new Date()),
    u = ge(Fe).getRaw().calendar,
    d = u.monthShort || [],
    h = $(() => l.getMonth(), [l]),
    f = T(
      (x, w) => {
        if (x != null) {
          w.stopPropagation();
          const y = new Date(l);
          y.setMonth(x), c(y), s && s({ current: y });
        }
        n === 'normal' && a(new Date(l)), r && r();
      },
      [l, n, s, r],
    ),
    g = T(() => {
      const x = new Date(bo(i, n) || l);
      x.setMonth(l.getMonth()), x.setFullYear(l.getFullYear()), o && o(x);
    }, [i, l, n, o]),
    m = T(
      (x) => {
        const w = x.target.closest('[data-id]');
        if (w) {
          const y = parseInt(w.getAttribute('data-id'), 10);
          f(y, x);
        }
      },
      [f],
    );
  return /* @__PURE__ */ G(ve, {
    children: [
      /* @__PURE__ */ p('div', {
        className: 'wx-34U8T8 wx-months',
        onClick: m,
        children: d.map((x, w) =>
          /* @__PURE__ */ p(
            'div',
            {
              className: 'wx-34U8T8 wx-month' + (h === w ? ' wx-current' : ''),
              'data-id': w,
              children: x,
            },
            w,
          ),
        ),
      }),
      /* @__PURE__ */ p('div', {
        className: 'wx-34U8T8 wx-buttons',
        children: /* @__PURE__ */ p(Zn, { onClick: g, children: u.done }),
      }),
    ],
  });
}
const Nn = 'wx-1XEF33',
  ui = ({
    value: t,
    current: e,
    onCancel: n,
    onChange: r,
    onShift: o,
    part: s,
  }) => {
    const i = ge(Fe).getRaw().calendar,
      [a, l] = _e(e),
      [c, u] = _e(t),
      d = $(() => a.getFullYear(), [a]),
      h = $(() => {
        const { start: w, end: y } = wo(d),
          b = [];
        for (let v = w; v <= y; ++v) b.push(v);
        return b;
      }, [d]),
      f = {
        click: g,
      };
    function g(w, y) {
      if (w) {
        y.stopPropagation();
        const b = new Date(a);
        b.setFullYear(w), l(b), o && o({ current: b });
      }
      s === 'normal' && u(new Date(a)), n && n();
    }
    function m() {
      const w = new Date(bo(c, s) || a);
      w.setFullYear(a.getFullYear()), r && r(w);
    }
    const x = O(null);
    return (
      F(() => {
        x.current && po(x.current, f);
      }, []),
      /* @__PURE__ */ G(ve, {
        children: [
          /* @__PURE__ */ p('div', {
            className: Nn + ' wx-years',
            ref: x,
            children: h.map((w, y) =>
              /* @__PURE__ */ p(
                'div',
                {
                  className:
                    Nn +
                    ` wx-year ${d == w ? 'wx-current' : ''} ${y === 0 ? 'wx-prev-decade' : ''} ${y === 11 ? 'wx-next-decade' : ''}`,
                  'data-id': w,
                  children: w,
                },
                y,
              ),
            ),
          }),
          /* @__PURE__ */ p('div', {
            className: Nn + ' wx-buttons',
            children: /* @__PURE__ */ p(Zn, { onClick: m, children: i.done }),
          }),
        ],
      })
    );
  },
  Mr = {
    month: {
      component: li,
      next: hi,
      prev: di,
    },
    year: {
      component: ci,
      next: mi,
      prev: fi,
    },
    duodecade: {
      component: ui,
      next: gi,
      prev: pi,
    },
  };
function di(t) {
  return (t = new Date(t)), t.setMonth(t.getMonth() - 1), t;
}
function hi(t) {
  return (t = new Date(t)), t.setMonth(t.getMonth() + 1), t;
}
function fi(t) {
  return (t = new Date(t)), t.setFullYear(t.getFullYear() - 1), t;
}
function mi(t) {
  return (t = new Date(t)), t.setFullYear(t.getFullYear() + 1), t;
}
function pi(t) {
  return (t = new Date(t)), t.setFullYear(t.getFullYear() - 10), t;
}
function gi(t) {
  return (t = new Date(t)), t.setFullYear(t.getFullYear() + 10), t;
}
function bo(t, e) {
  let n;
  if (e === 'normal') n = t;
  else {
    const { start: r, end: o } = t;
    e === 'left' ? (n = r) : e == 'right' ? (n = o) : (n = r && o);
  }
  return n;
}
const wi = ['clear', 'today'];
function xi(t) {
  if (t === 'done') return -1;
  if (t === 'clear') return null;
  if (t === 'today') return /* @__PURE__ */ new Date();
}
function yi({
  value: t,
  current: e,
  onCurrentChange: n,
  part: r = 'normal',
  markers: o = null,
  buttons: s,
  onShift: i,
  onChange: a,
}) {
  const l = ge(Fe).getGroup('calendar'),
    [c, u] = B('month'),
    d = Array.isArray(s) ? s : s ? wi : [],
    h = (w, y) => {
      w.preventDefault(), a && a({ value: y });
    },
    f = () => {
      c === 'duodecade' ? u('year') : c === 'year' && u('month');
    },
    g = (w) => {
      const { diff: y, current: b } = w;
      if (y === 0) {
        c === 'month' ? u('year') : c === 'year' && u('duodecade');
        return;
      }
      if (y) {
        const v = Mr[c];
        n(y > 0 ? v.next(e) : v.prev(e));
      } else b && n(b);
      i && i();
    },
    m = (w) => {
      u('month'), a && a({ select: !0, value: w });
    },
    x = $(() => Mr[c].component, [c]);
  return /* @__PURE__ */ p('div', {
    className: `wx-2Gr4AS wx-calendar ${r !== 'normal' && r !== 'both' ? 'wx-part' : ''}`,
    children: /* @__PURE__ */ G('div', {
      className: 'wx-2Gr4AS wx-wrap',
      children: [
        /* @__PURE__ */ p(ai, { date: e, part: r, type: c, onShift: g }),
        /* @__PURE__ */ G('div', {
          children: [
            /* @__PURE__ */ p(x, {
              value: t,
              current: e,
              onCurrentChange: n,
              part: r,
              markers: o,
              onCancel: f,
              onChange: m,
              onShift: g,
            }),
            c === 'month' &&
              d.length > 0 &&
              /* @__PURE__ */ p('div', {
                className: 'wx-2Gr4AS wx-buttons',
                children: d.map((w) =>
                  /* @__PURE__ */ p(
                    'div',
                    {
                      className: 'wx-2Gr4AS wx-button-item',
                      children: /* @__PURE__ */ p(Zn, {
                        onClick: (y) => h(y, xi(w)),
                        children: l(w),
                      }),
                    },
                    w,
                  ),
                ),
              }),
          ],
        }),
      ],
    }),
  });
}
function qt(t) {
  let { words: e = null, optional: n = !1, children: r } = t,
    o = ge(Fe);
  const s = $(() => {
    let i = o;
    return (
      (!i || !i.extend) && (i = Mt(vo)), e !== null && (i = i.extend(e, n)), i
    );
  }, [e, n, o]);
  return /* @__PURE__ */ p(Fe.Provider, { value: s, children: r });
}
function Tr(t, e, n, r) {
  if (!t || r) {
    const o = e ? new Date(e) : /* @__PURE__ */ new Date();
    o.setDate(1), n(o);
  } else if (t.getDate() !== 1) {
    const o = new Date(t);
    o.setDate(1), n(o);
  }
}
const vi = ['clear', 'today'];
function ko({
  value: t,
  current: e,
  markers: n = null,
  buttons: r = vi,
  onChange: o,
}) {
  const [s, i] = _e(t),
    [a, l] = _e(e);
  F(() => {
    Tr(a, s, l, !1);
  }, [s, a]);
  const c = T(
      (d) => {
        const h = d.value;
        h ? (i(new Date(h)), Tr(a, new Date(h), l, !0)) : i(null),
          o && o({ value: h ? new Date(h) : null });
      },
      [o, a],
    ),
    u = T(
      (d) => {
        l(d);
      },
      [l],
    );
  return a
    ? /* @__PURE__ */ p(qt, {
        children: /* @__PURE__ */ p(yi, {
          value: s,
          current: a,
          markers: n,
          buttons: r,
          onChange: c,
          onCurrentChange: u,
        }),
      })
    : null;
}
const bi = ['clear', 'today'];
function ki({
  value: t,
  id: e = Je(),
  disabled: n = !1,
  error: r = !1,
  width: o = 'unset',
  align: s = 'start',
  placeholder: i = '',
  format: a = '',
  buttons: l = bi,
  css: c = '',
  title: u = '',
  editable: d = !1,
  clear: h = !1,
  onChange: f,
}) {
  const { calendar: g, formats: m } = (ge(Fe) || Kt()).getRaw(),
    x = a || m?.dateFormat;
  let w = typeof x == 'function' ? x : St(x, g);
  const [y, b] = B(t),
    [v, S] = B(!1);
  F(() => {
    b(t);
  }, [t]);
  function k() {
    S(!1);
  }
  function C(M) {
    const _ = M === y || (M && y && M.valueOf() === y.valueOf()) || (!M && !y);
    b(M), _ || (f && f({ value: M })), setTimeout(k, 1);
  }
  const E = $(() => (y ? w(y) : ''), [y, w]);
  function A({ value: M, input: _ }) {
    if ((!d && !h) || _) return;
    let H = typeof d == 'function' ? d(M) : M ? new Date(M) : null;
    (H = isNaN(H) ? y || null : H || null), C(H);
  }
  return (
    F(() => {
      const M = k;
      return (
        window.addEventListener('scroll', M),
        () => window.removeEventListener('scroll', M)
      );
    }, []),
    /* @__PURE__ */ G('div', {
      className: 'wx-1lKOFG wx-datepicker',
      onClick: () => S(!0),
      children: [
        /* @__PURE__ */ p(wn, {
          css: c,
          title: u,
          value: E,
          id: e,
          readonly: !d,
          disabled: n,
          error: r,
          placeholder: i,
          onInput: k,
          onChange: A,
          icon: 'wxi-calendar',
          inputStyle: {
            cursor: 'pointer',
            width: '100%',
            paddingRight:
              'calc(var(--wx-input-icon-size) + var(--wx-input-icon-indent) * 2)',
          },
          clear: h,
        }),
        v &&
          !n &&
          /* @__PURE__ */ p(Tt, {
            onCancel: k,
            width: o,
            align: s,
            autoFit: !!s,
            children: /* @__PURE__ */ p(ko, {
              buttons: l,
              value: y,
              onChange: (M) => C(M.value),
            }),
          }),
      ],
    })
  );
}
function So({
  value: t = '',
  options: e = [],
  textOptions: n = null,
  placeholder: r = '',
  disabled: o = !1,
  error: s = !1,
  title: i = '',
  textField: a = 'label',
  clear: l = !1,
  children: c,
  onChange: u,
}) {
  const d = O(null),
    h = O(null);
  let [f, g] = _e(t);
  function m(v) {
    (d.current = v.navigate), (h.current = v.keydown);
  }
  const x = $(
      () => (f || f === 0 ? (n || e).find((v) => v.id === f) : null),
      [f, n, e],
    ),
    w = T(
      ({ id: v }) => {
        (v || v === 0) && (g(v), d.current(null), u && u({ value: v }));
      },
      [g, u],
    ),
    y = T(
      (v) => {
        v.stopPropagation(), g(''), u && u({ value: '' });
      },
      [g, u],
    ),
    b = T(() => e.findIndex((v) => v.id === f), [e, f]);
  return /* @__PURE__ */ G('div', {
    className: `wx-2YgblL wx-richselect ${s ? 'wx-2YgblL wx-error' : ''} ${o ? 'wx-2YgblL wx-disabled' : ''} ${c ? '' : 'wx-2YgblL wx-nowrap'}`,
    title: i,
    onClick: () => d.current(b()),
    onKeyDown: (v) => h.current(v, b()),
    tabIndex: 0,
    children: [
      /* @__PURE__ */ p('div', {
        className: 'wx-2YgblL wx-label',
        children: x
          ? c
            ? c(x)
            : x[a]
          : r
            ? /* @__PURE__ */ p('span', {
                className: 'wx-2YgblL wx-placeholder',
                children: r,
              })
            : ' ',
      }),
      l && !o && f
        ? /* @__PURE__ */ p('i', {
            className: 'wx-2YgblL wx-icon wxi-close',
            onClick: y,
          })
        : /* @__PURE__ */ p('i', {
            className: 'wx-2YgblL wx-icon wxi-angle-down',
          }),
      !o &&
        /* @__PURE__ */ p(gn, {
          items: e,
          onReady: m,
          onSelect: w,
          children: ({ option: v }) => (c ? c(v) : v[a]),
        }),
    ],
  });
}
function Hn({
  id: t = Je(),
  label: e = '',
  css: n = '',
  min: r = 0,
  max: o = 100,
  value: s = 0,
  step: i = 1,
  title: a = '',
  disabled: l = !1,
  onChange: c,
}) {
  const [u, d] = _e(s),
    h = O({ value: u, input: u }),
    f = $(() => ((u - r) / (o - r)) * 100 + '%', [u, r, o]),
    g = $(
      () =>
        l
          ? ''
          : `linear-gradient(90deg, var(--wx-slider-primary) 0% ${f}, var(--wx-slider-background) ${f} 100%)`,
      [l, f],
    );
  function m({ target: y }) {
    const b = y.value * 1;
    d(b),
      c &&
        c({
          value: b,
          previous: h.current.input,
          input: !0,
        }),
      (h.current.input = b);
  }
  function x({ target: y }) {
    const b = y.value * 1;
    d(b),
      c && c({ value: b, previous: h.current.value }),
      (h.current.value = b);
  }
  F(() => {
    d(s);
  }, [s]);
  const w = O(null);
  return (
    F(() => {
      if (w.current)
        return (
          w.current.addEventListener('change', x),
          () => {
            w.current && w.current.removeEventListener('change', x);
          }
        );
    }, [w, x]),
    /* @__PURE__ */ G('div', {
      className: `wx-2EDJ8G wx-slider ${n}`,
      title: a,
      children: [
        e &&
          /* @__PURE__ */ p('label', {
            className: 'wx-2EDJ8G wx-label',
            htmlFor: t,
            children: e,
          }),
        /* @__PURE__ */ p('div', {
          className: 'wx-2EDJ8G wx-inner',
          children: /* @__PURE__ */ p('input', {
            id: t,
            className: 'wx-2EDJ8G wx-input',
            type: 'range',
            min: r,
            max: o,
            step: i,
            disabled: l,
            value: u,
            onInput: m,
            style: { background: g },
            ref: w,
          }),
        }),
      ],
    })
  );
}
const Si = ({
  id: t = Je(),
  value: e = 0,
  step: n = 1,
  min: r = 0,
  max: o = 1 / 0,
  error: s = !1,
  disabled: i = !1,
  readonly: a = !1,
  onChange: l,
}) => {
  const [c, u] = _e(e),
    d = T(() => {
      if (a || c <= r) return;
      const m = c - n;
      u(m), l && l({ value: m });
    }, [c, a, r, n, l]),
    h = T(() => {
      if (a || c >= o) return;
      const m = c + n;
      u(m), l && l({ value: m });
    }, [c, a, o, n, l]),
    f = T(() => {
      if (!a) {
        const m = Math.round(Math.min(o, Math.max(c, r)) / n) * n,
          x = isNaN(m) ? Math.max(r, 0) : m;
        u(x), l && l({ value: x });
      }
    }, [a, c, o, r, n, l]),
    g = T(
      (m) => {
        const x = m.target.value * 1;
        u(x), l && l({ value: x, input: !0 });
      },
      [l],
    );
  return /* @__PURE__ */ G('div', {
    className: `wx-22t21n wx-counter ${i ? 'wx-disabled' : ''} ${a ? 'wx-readonly' : ''} ${s ? 'wx-error' : ''}`,
    children: [
      /* @__PURE__ */ p('button', {
        'aria-label': '-',
        className: 'wx-22t21n wx-btn wx-btn-dec',
        disabled: i,
        onClick: d,
        children: /* @__PURE__ */ p('svg', {
          className: 'wx-22t21n wx-dec',
          width: '12',
          height: '2',
          viewBox: '0 0 12 2',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          children: /* @__PURE__ */ p('path', {
            d: 'M11.2501 1.74994H0.750092V0.249939H11.2501V1.74994Z',
          }),
        }),
      }),
      /* @__PURE__ */ p('input', {
        id: t,
        type: 'text',
        className: 'wx-22t21n wx-input',
        disabled: i,
        readOnly: a,
        required: !0,
        value: c,
        onBlur: f,
        onInput: g,
      }),
      /* @__PURE__ */ p('button', {
        'aria-label': '-',
        className: 'wx-22t21n wx-btn wx-btn-inc',
        disabled: i,
        onClick: h,
        children: /* @__PURE__ */ p('svg', {
          className: 'wx-22t21n wx-inc',
          width: '12',
          height: '12',
          viewBox: '0 0 12 12',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          children: /* @__PURE__ */ p('path', {
            d: `M11.2501
								6.74994H6.75009V11.2499H5.25009V6.74994H0.750092V5.24994H5.25009V0.749939H6.75009V5.24994H11.2501V6.74994Z`,
          }),
        }),
      }),
    ],
  });
};
function $i({ notice: t = {} }) {
  function e() {
    t.remove && t.remove();
  }
  return /* @__PURE__ */ G('div', {
    className: `wx-11sNg5 wx-notice wx-${t.type ? t.type : ''}`,
    role: 'status',
    'aria-live': 'polite',
    children: [
      /* @__PURE__ */ p('div', {
        className: 'wx-11sNg5 wx-text',
        children: t.text,
      }),
      /* @__PURE__ */ p('div', {
        className: 'wx-11sNg5 wx-button',
        children: /* @__PURE__ */ p('i', {
          className: 'wx-11sNg5 wxi-close',
          onClick: e,
        }),
      }),
    ],
  });
}
function Ci({ data: t = [] }) {
  return /* @__PURE__ */ p('div', {
    className: 'wx-3nwoO9 wx-notices',
    children: t.map((e) => /* @__PURE__ */ p($i, { notice: e }, e.id)),
  });
}
function _i({
  title: t = '',
  buttons: e = ['cancel', 'ok'],
  header: n,
  children: r,
  footer: o,
  onConfirm: s,
  onCancel: i,
}) {
  const a = (ge(Fe) || Kt()).getGroup('core'),
    l = O(null);
  F(() => {
    l.current?.focus();
  }, []);
  function c(d) {
    switch (d.code) {
      case 'Enter': {
        const h = d.target.tagName;
        if (h === 'TEXTAREA' || h === 'BUTTON') return;
        s && s({ event: d });
        break;
      }
      case 'Escape':
        i && i({ event: d });
        break;
    }
  }
  function u(d, h) {
    const f = { event: d, button: h };
    h === 'cancel' ? i && i(f) : s && s(f);
  }
  return /* @__PURE__ */ p('div', {
    className: 'wx-1FxkZa wx-modal',
    ref: l,
    tabIndex: 0,
    onKeyDown: c,
    children: /* @__PURE__ */ G('div', {
      className: 'wx-1FxkZa wx-window',
      children: [
        n ||
          (t
            ? /* @__PURE__ */ p('div', {
                className: 'wx-1FxkZa wx-header',
                children: t,
              })
            : null),
        /* @__PURE__ */ p('div', { children: r }),
        o ||
          (e &&
            /* @__PURE__ */ p('div', {
              className: 'wx-1FxkZa wx-buttons',
              children: e.map((d) =>
                /* @__PURE__ */ p(
                  'div',
                  {
                    className: 'wx-1FxkZa wx-button',
                    children: /* @__PURE__ */ p(dt, {
                      type: `block ${d === 'ok' ? 'primary' : 'secondary'}`,
                      onClick: (h) => u(h, d),
                      children: a(d),
                    }),
                  },
                  d,
                ),
              ),
            })),
      ],
    }),
  });
}
function Ni({ children: t }, e) {
  const [n, r] = B(null),
    [o, s] = B([]);
  return (
    pt(
      e,
      () => ({
        showModal: (i) => {
          const a = { ...i };
          return (
            r(a),
            new Promise((l, c) => {
              (a.resolve = (u) => {
                r(null), l(u);
              }),
                (a.reject = (u) => {
                  r(null), c(u);
                });
            })
          );
        },
        showNotice: (i) => {
          (i = { ...i }),
            (i.id = i.id || Je()),
            (i.remove = () => s((a) => a.filter((l) => l.id !== i.id))),
            i.expire != -1 && setTimeout(i.remove, i.expire || 5100),
            s((a) => [...a, i]);
        },
      }),
      [],
    ),
    /* @__PURE__ */ G(ve, {
      children: [
        t,
        n &&
          /* @__PURE__ */ p(_i, {
            title: n.title,
            buttons: n.buttons,
            onConfirm: n.resolve,
            onCancel: n.reject,
            children: n.message,
          }),
        /* @__PURE__ */ p(Ci, { data: o }),
      ],
    })
  );
}
mt(Ni);
function Ft({
  label: t = '',
  position: e = '',
  css: n = '',
  error: r = !1,
  type: o = '',
  required: s = !1,
  children: i,
}) {
  const a = $(() => Je(), []);
  return /* @__PURE__ */ G('div', {
    className:
      `wx-2oVUvC wx-field wx-${e} ${n} ${r ? 'wx-error' : ''} ${s ? 'wx-required' : ''}`.trim(),
    children: [
      t &&
        /* @__PURE__ */ p('label', {
          className: 'wx-2oVUvC wx-label',
          htmlFor: a,
          children: t,
        }),
      /* @__PURE__ */ p('div', {
        className: `wx-2oVUvC wx-field-control wx-${o}`,
        children: Jn(i, { id: a }),
      }),
    ],
  });
}
const $o = ({
    value: t = !1,
    type: e = '',
    icon: n = '',
    disabled: r = !1,
    iconActive: o = '',
    onClick: s,
    title: i = '',
    css: a = '',
    text: l = '',
    textActive: c = '',
    children: u,
    active: d,
    onChange: h,
  }) => {
    const [f, g] = _e(t),
      m = $(() => (f ? 'pressed' : '') + (e ? ' ' + e : ''), [f, e]),
      x = T(
        (w) => {
          let y = !f;
          s && s(w), w.defaultPrevented || (g(y), h && h({ value: y }));
        },
        [f, s, h],
      );
    return f && d
      ? /* @__PURE__ */ p(dt, {
          title: i,
          text: (f && c) || l,
          css: a,
          type: m,
          icon: (f && o) || n,
          onClick: x,
          disabled: r,
          children: Jn(d, { value: f }),
        })
      : u
        ? /* @__PURE__ */ p(dt, {
            title: i,
            text: (f && c) || l,
            css: a,
            type: m,
            icon: (f && o) || n,
            onClick: x,
            disabled: r,
            children: u,
          })
        : /* @__PURE__ */ p(dt, {
            title: i,
            text: (f && c) || l,
            css: a,
            type: m,
            icon: (f && o) || n,
            onClick: x,
            disabled: r,
          });
  },
  Dr = new Date(0, 0, 0, 0, 0);
function Mi({
  value: t = Dr,
  id: e,
  title: n = '',
  css: r = '',
  disabled: o = !1,
  error: s = !1,
  format: i = '',
  onChange: a,
}) {
  let [l, c] = _e(t);
  const { calendar: u, formats: d } = (ge(Fe) || Kt()).getRaw(),
    h = u.clockFormat == 12,
    f = 23,
    g = 59,
    m = $(() => {
      const W = i || d?.timeFormat;
      return typeof W == 'function' ? W : St(W, u);
    }, [i, d, u]),
    x = $(() => m(new Date(0, 0, 0, 1)).indexOf('01') != -1, [m]),
    w = (W, L) => (W < 10 && L ? `0${W}` : `${W}`).slice(-2),
    y = (W) => w(W, !0),
    b = (W) => `${W}`.replace(/[^\d]/g, '') || 0,
    v = (W) => (h && ((W = W % 12), W === 0) ? '12' : w(W, x)),
    S = T((W, L) => ((W = b(W)), Math.min(W, L)), []),
    [k, C] = B(null),
    E = l || Dr,
    A = S(E.getHours(), f),
    M = S(E.getMinutes(), g),
    _ = A > 12,
    H = v(A),
    P = y(M),
    I = $(() => m(new Date(0, 0, 0, A, M)), [A, M, m]),
    j = T(() => {
      C(!0);
    }, []),
    J = T(() => {
      const W = new Date(E);
      W.setHours(W.getHours() + (_ ? -12 : 12)), c(W), a && a({ value: W });
    }, [E, _, a]),
    te = T(
      ({ value: W }) => {
        if (E.getHours() === W) return;
        const L = new Date(E);
        L.setHours(W), c(L), a && a({ value: L });
      },
      [E, a],
    ),
    ae = T(
      ({ value: W }) => {
        if (E.getMinutes() === W) return;
        const L = new Date(E);
        L.setMinutes(W), c(L), a && a({ value: L });
      },
      [E, a],
    ),
    Z = T(
      (W) => (
        (W = S(W, f)),
        h && ((W = W * 1), W === 12 && (W = 0), _ && (W += 12)),
        W
      ),
      [S, h, _],
    ),
    q = T(() => {
      C(null);
    }, []);
  return /* @__PURE__ */ G('div', {
    className: `wx-7f497i wx-timepicker ${s ? 'wx-7f497i wx-error' : ''} ${o ? 'wx-7f497i wx-disabled' : ''}`,
    onClick: o ? void 0 : j,
    style: { cursor: o ? 'default' : 'pointer' },
    children: [
      /* @__PURE__ */ p(wn, {
        id: e,
        css: r,
        title: n,
        value: I,
        readonly: !0,
        disabled: o,
        error: s,
        icon: 'wxi-clock',
        inputStyle: {
          cursor: 'pointer',
          width: '100%',
          paddingRight:
            'calc(var(--wx-input-icon-size) + var(--wx-input-icon-indent) * 2)',
        },
      }),
      k &&
        !o &&
        /* @__PURE__ */ p(Tt, {
          onCancel: q,
          width: 'unset',
          children: /* @__PURE__ */ G('div', {
            className: 'wx-7f497i wx-wrapper',
            children: [
              /* @__PURE__ */ G('div', {
                className: 'wx-7f497i wx-timer',
                children: [
                  /* @__PURE__ */ p('input', {
                    className: 'wx-7f497i wx-digit',
                    value: H,
                    onChange: (W) => {
                      const L = Z(W.target.value);
                      te({ value: L });
                    },
                  }),
                  /* @__PURE__ */ p('div', {
                    className: 'wx-7f497i wx-separator',
                    children: ':',
                  }),
                  /* @__PURE__ */ p('input', {
                    className: 'wx-7f497i wx-digit',
                    value: P,
                    onChange: (W) => {
                      const L = S(W.target.value, g);
                      ae({ value: L });
                    },
                  }),
                  h &&
                    /* @__PURE__ */ p($o, {
                      value: _,
                      onClick: J,
                      active: () =>
                        /* @__PURE__ */ p('span', { children: 'pm' }),
                      children: /* @__PURE__ */ p('span', { children: 'am' }),
                    }),
                ],
              }),
              /* @__PURE__ */ p(Ft, {
                width: 'unset',
                children: /* @__PURE__ */ p(Hn, {
                  label: u.hours,
                  value: A,
                  onChange: te,
                  max: f,
                }),
              }),
              /* @__PURE__ */ p(Ft, {
                width: 'unset',
                children: /* @__PURE__ */ p(Hn, {
                  label: u.minutes,
                  value: M,
                  onChange: ae,
                  max: g,
                }),
              }),
            ],
          }),
        }),
    ],
  });
}
function Ti({ children: t }) {
  return /* @__PURE__ */ p('div', {
    className: 'wx-KgpO9N wx-modal',
    children: /* @__PURE__ */ p('div', {
      className: 'wx-KgpO9N wx-window',
      children: t,
    }),
  });
}
function Di({ position: t = 'right', children: e, onCancel: n }) {
  const r = O(null);
  return (
    F(() => Bt(r.current, n).destroy, []),
    /* @__PURE__ */ p('div', {
      ref: r,
      className: `wx-2L733M wx-sidearea wx-pos-${t}`,
      children: e,
    })
  );
}
function Co({ theme: t = '', target: e, children: n }) {
  const r = O(null),
    o = O(null),
    [s, i] = B(null);
  r.current || (r.current = document.createElement('div'));
  const a = ge(Gt);
  return (
    F(() => {
      i(e || Ei(o.current) || We.getTopNode(o.current));
    }, [o.current]),
    /* @__PURE__ */ G(ve, {
      children: [
        /* @__PURE__ */ p('span', { ref: o, style: { display: 'none' } }),
        o.current && s
          ? Ls(
              /* @__PURE__ */ p('div', {
                className: `wx-3ZWsT0 wx-${t || a}-theme`,
                children: n,
              }),
              s,
            )
          : null,
      ],
    })
  );
}
function Ei(t) {
  const e = We.getTopNode(t);
  for (; t && t !== e && !t.getAttribute('data-wx-portal-root'); )
    t = t.parentNode;
  return t;
}
function Ri() {
  return /* @__PURE__ */ p(ve, {});
}
function Er(t) {
  const { fonts: e = !0, children: n } = t;
  return /* @__PURE__ */ p(Gt.Provider, {
    value: 'material',
    children: /* @__PURE__ */ G(ve, {
      children: [
        n &&
          /* @__PURE__ */ p('div', {
            className: 'wx-material-theme',
            children: n,
          }),
        e &&
          /* @__PURE__ */ G(ve, {
            children: [
              /* @__PURE__ */ p('link', {
                rel: 'preconnect',
                href: 'https://cdn.webix.com',
                crossOrigin: 'true',
              }),
              /* @__PURE__ */ p(Ri, {}),
              /* @__PURE__ */ p('link', {
                rel: 'stylesheet',
                href: 'https://webix.io/dev/fonts/wxi/wx-icons.css',
              }),
            ],
          }),
      ],
    }),
  });
}
function _o() {
  return /* @__PURE__ */ p(ve, {});
}
function Rr(t) {
  const { fonts: e = !0, children: n } = t;
  return /* @__PURE__ */ p(Gt.Provider, {
    value: 'willow',
    children: /* @__PURE__ */ G(ve, {
      children: [
        n &&
          n &&
          /* @__PURE__ */ p('div', {
            className: 'wx-willow-theme',
            children: n,
          }),
        e &&
          /* @__PURE__ */ G(ve, {
            children: [
              /* @__PURE__ */ p('link', {
                rel: 'preconnect',
                href: 'https://cdn.webix.com',
                crossOrigin: 'true',
              }),
              /* @__PURE__ */ p(_o, {}),
              /* @__PURE__ */ p('link', {
                rel: 'stylesheet',
                href: 'https://webix.io/dev/fonts/wxi/wx-icons.css',
              }),
            ],
          }),
      ],
    }),
  });
}
function Ar(t) {
  const { fonts: e = !0, children: n } = t;
  return /* @__PURE__ */ p(Gt.Provider, {
    value: 'willow-dark',
    children: /* @__PURE__ */ G(ve, {
      children: [
        n &&
          n &&
          /* @__PURE__ */ p('div', {
            className: 'wx-willow-dark-theme',
            children: n,
          }),
        e &&
          /* @__PURE__ */ G(ve, {
            children: [
              /* @__PURE__ */ p('link', {
                rel: 'preconnect',
                href: 'https://cdn.webix.com',
                crossOrigin: 'true',
              }),
              /* @__PURE__ */ p(_o, {}),
              /* @__PURE__ */ p('link', {
                rel: 'stylesheet',
                href: 'https://webix.io/dev/fonts/wxi/wx-icons.css',
              }),
            ],
          }),
      ],
    }),
  });
}
Xn(We);
const xn = {
  gantt: {
    // Header / sidebar
    'Task name': 'Task name',
    'Start date': 'Start date',
    'Add task': 'Add task',
    Duration: 'Duration',
    Task: 'Task',
    Milestone: 'Milestone',
    'Summary task': 'Summary task',
    // Sidebar
    Save: 'Save',
    Delete: 'Delete',
    Name: 'Name',
    Description: 'Description',
    'Select type': 'Select type',
    Type: 'Type',
    'End date': 'End date',
    Progress: 'Progress',
    Predecessors: 'Predecessors',
    Successors: 'Successors',
    'Add task name': 'Add task name',
    'Add description': 'Add description',
    'Select link type': 'Select link type',
    'End-to-start': 'End-to-start',
    'Start-to-start': 'Start-to-start',
    'End-to-end': 'End-to-end',
    'Start-to-end': 'Start-to-end',
    // Context menu / toolbar
    Add: 'Add',
    'Child task': 'Child task',
    'Task above': 'Task above',
    'Task below': 'Task below',
    'Convert to': 'Convert to',
    Edit: 'Edit',
    Cut: 'Cut',
    Copy: 'Copy',
    Paste: 'Paste',
    Move: 'Move',
    Up: 'Up',
    Down: 'Down',
    Indent: 'Indent',
    Outdent: 'Outdent',
    'Split task': 'Split task',
    // Toolbar
    'New task': 'New task',
    'Move up': 'Move up',
    'Move down': 'Move down',
  },
};
var Ai = /* @__PURE__ */ new Date().valueOf(),
  Li = () => Ai++;
function Ii(t, e) {
  if (Object.keys(t).length !== Object.keys(e).length) return !1;
  for (const n in e) {
    const r = t[n],
      o = e[n];
    if (!yn(r, o)) return !1;
  }
  return !0;
}
function yn(t, e) {
  if (
    typeof t == 'number' ||
    typeof t == 'string' ||
    typeof t == 'boolean' ||
    t === null
  )
    return t === e;
  if (
    typeof t != typeof e ||
    ((t === null || e === null) && t !== e) ||
    (t instanceof Date && e instanceof Date && t.getTime() !== e.getTime())
  )
    return !1;
  if (typeof t == 'object')
    if (Array.isArray(t) && Array.isArray(e)) {
      if (t.length !== e.length) return !1;
      for (let r = t.length - 1; r >= 0; r--) if (!yn(t[r], e[r])) return !1;
      return !0;
    } else return Ii(t, e);
  return t === e;
}
function un(t) {
  if (typeof t != 'object' || t === null) return t;
  if (t instanceof Date) return new Date(t);
  if (t instanceof Array) return t.map(un);
  const e = {};
  for (const n in t) e[n] = un(t[n]);
  return e;
}
var No = class {
    constructor(t) {
      (this._nextHandler = null),
        (this._dispatch = t),
        (this.exec = this.exec.bind(this));
    }
    async exec(t, e) {
      return (
        this._dispatch(t, e),
        this._nextHandler && (await this._nextHandler.exec(t, e)),
        e
      );
    }
    setNext(t) {
      return (this._nextHandler = t);
    }
  },
  Mo = /* @__PURE__ */ new Date().valueOf(),
  Wi = () => Mo++;
function To() {
  return 'temp://' + Mo++;
}
var Lr = class {
    constructor(t) {
      (this._data = t), (this._pool = /* @__PURE__ */ new Map());
      for (let e = 0; e < t.length; e++) {
        const n = t[e];
        this._pool.set(n.id, n);
      }
    }
    add(t) {
      (t = { id: Wi(), ...t }), this._data.push(t), this._pool.set(t.id, t);
    }
    update(t, e) {
      const n = this._data.findIndex((o) => o.id == t),
        r = { ...this._data[n], ...e };
      (this._data[n] = r), this._pool.set(r.id, r);
    }
    remove(t) {
      (this._data = this._data.filter((e) => e.id != t)), this._pool.delete(t);
    }
    filter(t) {
      this._data = this._data.filter((e) => {
        const n = t(e);
        return n || this._pool.delete(e.id), n;
      });
    }
    byId(t) {
      return this._pool.get(t);
    }
    map(t) {
      return this._data.map(t);
    }
    forEach(t) {
      this._data.forEach(t);
    }
  },
  Hi = class {
    constructor(e) {
      const n = { id: 0, $level: 0, data: [], parent: null },
        r = /* @__PURE__ */ new Map();
      r.set(0, n), (this._pool = r), e && e.length && this.parse(e, 0);
    }
    parse(e, n) {
      const r = this._pool;
      for (let s = 0; s < e.length; s++) {
        const i = e[s];
        (i.parent = i.parent || n), (i.data = null), r.set(i.id, i);
      }
      for (let s = 0; s < e.length; s++) {
        const i = e[s],
          a = r.get(i.parent);
        a && (a.data || (a.data = []), a.data.push(i));
      }
      const o = r.get(n);
      this.setLevel(o, o.$level + 1, !1);
    }
    add(e, n) {
      const r = this._pool.get(e.parent || 0);
      (e.$level = r.$level + 1),
        this._pool.set(e.id, e),
        r.data
          ? n === -1
            ? (r.data = [...r.data, e])
            : Ir(r, n, e)
          : (r.data = [e]);
    }
    addAfter(e, n) {
      if (!n) return this.add(e, -1);
      const r = this.byId(n),
        o = this.byId(r.parent),
        s = nn(o, r.id) + 1;
      (e.parent = o.id), (e.$level = o.$level + 1), this.add(e, s);
    }
    remove(e) {
      const n = this._pool.get(e);
      this._remove(n);
      const r = this._pool.get(n.parent);
      (r.data = r.data.filter((o) => o.id != e)), this._clearBranch(r);
    }
    _remove(e) {
      e.data && e.data.forEach((n) => this._remove(n)), this._pool.delete(e.id);
    }
    update(e, n) {
      let r = this._pool.get(e);
      const o = this._pool.get(r.parent),
        s = nn(o, r.id);
      (r = { ...r, ...n }),
        o && s >= 0 && ((o.data[s] = r), (o.data = [...o.data])),
        this._pool.set(r.id, r);
    }
    move(e, n, r) {
      const o = this._pool.get(e),
        s = n === 'child',
        i = this._pool.get(r),
        a = i.$level + (s ? 1 : 0);
      if (!o || !i) return;
      const l = this._pool.get(o.parent),
        c = s ? i : this._pool.get(i.parent);
      c.data || (c.data = []);
      const u = nn(l, o.id);
      Oi(l, u);
      const d = s ? c.data.length : nn(c, i.id) + (n === 'after' ? 1 : 0);
      if ((Ir(c, d, o), l.id === c.id && u === d)) return null;
      (o.parent = c.id),
        o.$level !== a && ((o.$level = a), this.setLevel(o, a + 1, !0)),
        this.update(o.id, o),
        this._clearBranch(l);
    }
    _clearBranch(e) {
      e.data &&
        !e.data.length &&
        (e.open && delete e.open, this.update(e.id, { data: null }));
    }
    toArray() {
      const e = [],
        n = this._pool.get(0).data;
      return n && Do(n, e), e;
    }
    byId(e) {
      return this._pool.get(e);
    }
    getBranch(e) {
      return this._pool.get(e).data;
    }
    forEach(e) {
      this._pool.forEach((n, r) => {
        r !== 0 && e(n);
      });
    }
    eachChild(e, n) {
      const r = this.byId(n);
      !r ||
        !r.data ||
        r.data.forEach((o, s) => {
          e(this.byId(o.id), s), this.eachChild(e, o.id);
        });
    }
    setLevel(e, n, r) {
      e.data &&
        (e.data = e.data.map(
          (o) => (
            r && ((o = { ...o }), this._pool.set(o.id, o)),
            (o.$level = n),
            o.data && this.setLevel(o, n + 1, r),
            o
          ),
        ));
    }
  };
function Do(t, e) {
  t.forEach((n) => {
    e.push(n), n.open === !0 && Do(n.data, e);
  });
}
function Oi(t, e) {
  const n = [...t.data];
  n.splice(e, 1), (t.data = n);
}
function Ir(t, e, n) {
  const r = [...t.data];
  r.splice(e, 0, n), (t.data = r);
}
function nn(t, e) {
  return t?.data.findIndex((n) => n.id === e);
}
var Eo = 2,
  Pi = class {
    constructor(e) {
      e && ((this._writable = e.writable), (this._async = e.async)),
        (this._values = {}),
        (this._state = {});
    }
    setState(e, n = 0) {
      const r = {};
      return this._wrapProperties(e, this._state, this._values, '', r, n), r;
    }
    getState() {
      return this._values;
    }
    getReactive() {
      return this._state;
    }
    _wrapProperties(e, n, r, o, s, i) {
      for (const a in e) {
        const l = n[a],
          c = r[a],
          u = e[a];
        if (
          l &&
          ((c === u && typeof u != 'object') ||
            (u instanceof Date &&
              c instanceof Date &&
              c.getTime() === u.getTime()))
        )
          continue;
        const d = o + (o ? '.' : '') + a;
        l
          ? (l.__parse(u, d, s, i) && (r[a] = u),
            i & Eo ? (s[d] = l.__trigger) : l.__trigger())
          : (u && u.__reactive
              ? (n[a] = this._wrapNested(u, u, d, s))
              : (n[a] = this._wrapWritable(u)),
            (r[a] = u)),
          (s[d] = s[d] || null);
      }
    }
    _wrapNested(e, n, r, o) {
      const s = this._wrapWritable(e);
      return (
        this._wrapProperties(e, s, n, r, o, 0),
        (s.__parse = (i, a, l, c) => (
          this._wrapProperties(i, s, n, a, l, c), !1
        )),
        s
      );
    }
    _wrapWritable(e) {
      const n = [],
        r = function () {
          for (let o = 0; o < n.length; o++) n[o](e);
        };
      return {
        subscribe: (o) => (
          n.push(o),
          this._async ? setTimeout(o, 1, e) : o(e),
          () => {
            const s = n.indexOf(o);
            s >= 0 && n.splice(s, 1);
          }
        ),
        __trigger: () => {
          n.length && (this._async ? setTimeout(r, 1) : r());
        },
        __parse: function (o) {
          return (e = o), !0;
        },
      };
    }
  },
  zi = class {
    constructor(e, n, r, o) {
      typeof e == 'function'
        ? (this._setter = e)
        : (this._setter = e.setState.bind(e)),
        (this._routes = n),
        (this._parsers = r),
        (this._prev = {}),
        (this._triggers = /* @__PURE__ */ new Map()),
        (this._sources = /* @__PURE__ */ new Map()),
        this._routes.forEach((s) => {
          s.in.forEach((i) => {
            const a = this._triggers.get(i) || [];
            a.push(s), this._triggers.set(i, a);
          }),
            s.out.forEach((i) => {
              const a = this._sources.get(i) || {};
              s.in.forEach((l) => (a[l] = !0)), this._sources.set(i, a);
            });
        }),
        this._routes.forEach((s) => {
          s.length = Math.max(...s.in.map((i) => Ro(i, this._sources, 1)));
        }),
        (this._bus = o);
    }
    init(e) {
      const n = {};
      for (const r in e)
        if (this._prev[r] !== e[r]) {
          const o = this._parsers[r];
          n[r] = o ? o(e[r]) : e[r];
        }
      (this._prev = this._prev ? { ...this._prev, ...e } : { ...e }),
        this.setState(n),
        this._bus && this._bus.exec('init-state', n);
    }
    setStateAsync(e) {
      const n = this._setter(e, Eo);
      return (
        this._async
          ? Object.assign(this._async.signals, n)
          : (this._async = {
              signals: n,
              timer: setTimeout(this._applyState.bind(this), 1),
            }),
        n
      );
    }
    _applyState() {
      const e = this._async;
      if (e) {
        (this._async = null), this._triggerUpdates(e.signals, []);
        for (const n in e.signals) {
          const r = e.signals[n];
          r && r();
        }
      }
    }
    setState(e, n = []) {
      const r = this._setter(e);
      return this._triggerUpdates(r, n), r;
    }
    _triggerUpdates(e, n) {
      const r = Object.keys(e),
        o = !n.length;
      n = n || [];
      for (let s = 0; s < r.length; s++) {
        const i = r[s],
          a = this._triggers.get(i);
        a &&
          a.forEach((l) => {
            n.indexOf(l) == -1 && n.push(l);
          });
      }
      o && this._execNext(n);
    }
    _execNext(e) {
      for (; e.length; ) {
        e.sort((r, o) => (r.length < o.length ? 1 : -1));
        const n = e[e.length - 1];
        e.splice(e.length - 1), n.exec(e);
      }
    }
  };
function Ro(t, e, n) {
  const r = e.get(t);
  if (!r) return n;
  const o = Object.keys(r).map((s) => Ro(s, e, n + 1));
  return Math.max(...o);
}
var Fi = class {
  constructor() {
    (this._nextHandler = null),
      (this._handlers = {}),
      (this._tag = /* @__PURE__ */ new WeakMap()),
      (this.exec = this.exec.bind(this));
  }
  on(e, n, r) {
    let o = this._handlers[e];
    o
      ? r && r.intercept
        ? o.unshift(n)
        : o.push(n)
      : (o = this._handlers[e] = [n]),
      r && r.tag && this._tag.set(n, r.tag);
  }
  intercept(e, n, r) {
    this.on(e, n, { ...r, intercept: !0 });
  }
  detach(e) {
    for (const n in this._handlers) {
      const r = this._handlers[n];
      for (let o = r.length - 1; o >= 0; o--)
        this._tag.get(r[o]) === e && r.splice(o, 1);
    }
  }
  async exec(e, n) {
    const r = this._handlers[e];
    if (r)
      for (let o = 0; o < r.length; o++) {
        const s = r[o](n);
        if (s === !1 || (s && s.then && (await s) === !1)) return;
      }
    return this._nextHandler && (await this._nextHandler.exec(e, n)), n;
  }
  setNext(e) {
    return (this._nextHandler = e);
  }
};
function Vi(t, e) {
  return typeof t == 'string'
    ? t.localeCompare(e, void 0, { numeric: !0 })
    : typeof t == 'object'
      ? t.getTime() - e.getTime()
      : (t ?? 0) - (e ?? 0);
}
function Yi(t, e) {
  return typeof t == 'string'
    ? -t.localeCompare(e, void 0, { numeric: !0 })
    : typeof e == 'object'
      ? e.getTime() - t.getTime()
      : (e ?? 0) - (t ?? 0);
}
function ji({ key: t, order: e }) {
  const n = e === 'asc' ? Vi : Yi;
  return (r, o) => n(r[t], o[t]);
}
function Bi(t) {
  if (!t || !t.length) return;
  const e = t.map((n) => ji(n));
  return t.length === 1
    ? e[0]
    : function (n, r) {
        for (let o = 0; o < e.length; o++) {
          const s = e[o](n, r);
          if (s !== 0) return s;
        }
        return 0;
      };
}
function Gi(t, e) {
  return t.sort(Bi(e));
}
function ce(t) {
  const e = Object.prototype.toString.call(t);
  return t instanceof Date || (typeof t == 'object' && e === '[object Date]')
    ? new t.constructor(+t)
    : typeof t == 'number' ||
        e === '[object Number]' ||
        typeof t == 'string' ||
        e === '[object String]'
      ? new Date(t)
      : /* @__PURE__ */ new Date(NaN);
}
function Ve(t, e) {
  return t instanceof Date ? new t.constructor(e) : new Date(e);
}
function vn(t, e) {
  const n = ce(t);
  return isNaN(e) ? Ve(t, NaN) : (e && n.setDate(n.getDate() + e), n);
}
function er(t, e) {
  const n = ce(t);
  if (isNaN(e)) return Ve(t, NaN);
  if (!e) return n;
  const r = n.getDate(),
    o = Ve(t, n.getTime());
  o.setMonth(n.getMonth() + e + 1, 0);
  const s = o.getDate();
  return r >= s ? o : (n.setFullYear(o.getFullYear(), o.getMonth(), r), n);
}
function Ao(t, e) {
  const n = +ce(t);
  return Ve(t, n + e);
}
const bn = 6048e5,
  Ki = 864e5,
  Lo = 6e4,
  Io = 36e5;
function qi(t, e) {
  return Ao(t, e * Io);
}
let Ui = {};
function kn() {
  return Ui;
}
function ot(t, e) {
  const n = kn(),
    r =
      e?.weekStartsOn ??
      e?.locale?.options?.weekStartsOn ??
      n.weekStartsOn ??
      n.locale?.options?.weekStartsOn ??
      0,
    o = ce(t),
    s = o.getDay(),
    i = (s < r ? 7 : 0) + s - r;
  return o.setDate(o.getDate() - i), o.setHours(0, 0, 0, 0), o;
}
function Ct(t) {
  return ot(t, { weekStartsOn: 1 });
}
function Wo(t) {
  const e = ce(t),
    n = e.getFullYear(),
    r = Ve(t, 0);
  r.setFullYear(n + 1, 0, 4), r.setHours(0, 0, 0, 0);
  const o = Ct(r),
    s = Ve(t, 0);
  s.setFullYear(n, 0, 4), s.setHours(0, 0, 0, 0);
  const i = Ct(s);
  return e.getTime() >= o.getTime()
    ? n + 1
    : e.getTime() >= i.getTime()
      ? n
      : n - 1;
}
function ht(t) {
  const e = ce(t);
  return e.setHours(0, 0, 0, 0), e;
}
function dn(t) {
  const e = ce(t),
    n = new Date(
      Date.UTC(
        e.getFullYear(),
        e.getMonth(),
        e.getDate(),
        e.getHours(),
        e.getMinutes(),
        e.getSeconds(),
        e.getMilliseconds(),
      ),
    );
  return n.setUTCFullYear(e.getFullYear()), +t - +n;
}
function tr(t, e) {
  const n = ht(t),
    r = ht(e),
    o = +n - dn(n),
    s = +r - dn(r);
  return Math.round((o - s) / Ki);
}
function On(t) {
  const e = Wo(t),
    n = Ve(t, 0);
  return n.setFullYear(e, 0, 4), n.setHours(0, 0, 0, 0), Ct(n);
}
function Qi(t, e) {
  return Ao(t, e * Lo);
}
function Xi(t, e) {
  const n = e * 3;
  return er(t, n);
}
function Ho(t, e) {
  const n = e * 7;
  return vn(t, n);
}
function Ji(t, e) {
  return er(t, e * 12);
}
function Ot(t, e) {
  const n = ce(t),
    r = ce(e),
    o = n.getTime() - r.getTime();
  return o < 0 ? -1 : o > 0 ? 1 : o;
}
function Zi(t, e) {
  const n = ht(t),
    r = ht(e);
  return +n == +r;
}
function ea(t) {
  return (
    t instanceof Date ||
    (typeof t == 'object' &&
      Object.prototype.toString.call(t) === '[object Date]')
  );
}
function ta(t) {
  if (!ea(t) && typeof t != 'number') return !1;
  const e = ce(t);
  return !isNaN(Number(e));
}
function nr(t, e) {
  const n = Ct(t),
    r = Ct(e),
    o = +n - dn(n),
    s = +r - dn(r);
  return Math.round((o - s) / bn);
}
function na(t, e) {
  const n = ce(t),
    r = ce(e),
    o = n.getFullYear() - r.getFullYear(),
    s = n.getMonth() - r.getMonth();
  return o * 12 + s;
}
function ra(t, e) {
  const n = ce(t),
    r = ce(e);
  return n.getFullYear() - r.getFullYear();
}
function rr(t) {
  return (e) => {
    const n = (t ? Math[t] : Math.trunc)(e);
    return n === 0 ? 0 : n;
  };
}
function Oo(t, e) {
  return +ce(t) - +ce(e);
}
function oa(t, e, n) {
  const r = Oo(t, e) / Io;
  return rr(n?.roundingMethod)(r);
}
function sa(t, e, n) {
  const r = Oo(t, e) / Lo;
  return rr(n?.roundingMethod)(r);
}
function Po(t) {
  const e = ce(t);
  return e.setHours(23, 59, 59, 999), e;
}
function or(t) {
  const e = ce(t),
    n = e.getMonth();
  return (
    e.setFullYear(e.getFullYear(), n + 1, 0), e.setHours(23, 59, 59, 999), e
  );
}
function ia(t) {
  const e = ce(t);
  return +Po(e) == +or(e);
}
function zo(t, e) {
  const n = ce(t),
    r = ce(e),
    o = Ot(n, r),
    s = Math.abs(na(n, r));
  let i;
  if (s < 1) i = 0;
  else {
    n.getMonth() === 1 && n.getDate() > 27 && n.setDate(30),
      n.setMonth(n.getMonth() - o * s);
    let a = Ot(n, r) === -o;
    ia(ce(t)) && s === 1 && Ot(t, r) === 1 && (a = !1),
      (i = o * (s - Number(a)));
  }
  return i === 0 ? 0 : i;
}
function aa(t, e, n) {
  const r = zo(t, e) / 3;
  return rr(n?.roundingMethod)(r);
}
function la(t, e) {
  const n = ce(t),
    r = ce(e),
    o = Ot(n, r),
    s = Math.abs(ra(n, r));
  n.setFullYear(1584), r.setFullYear(1584);
  const i = Ot(n, r) === -o,
    a = o * (s - +i);
  return a === 0 ? 0 : a;
}
function Vt(t) {
  const e = ce(t),
    n = e.getMonth(),
    r = n - (n % 3);
  return e.setMonth(r, 1), e.setHours(0, 0, 0, 0), e;
}
function Fo(t) {
  const e = ce(t);
  return e.setDate(1), e.setHours(0, 0, 0, 0), e;
}
function ca(t) {
  const e = ce(t),
    n = e.getFullYear();
  return e.setFullYear(n + 1, 0, 0), e.setHours(23, 59, 59, 999), e;
}
function Vo(t) {
  const e = ce(t),
    n = Ve(t, 0);
  return n.setFullYear(e.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
function ua(t) {
  const e = ce(t);
  return e.setMinutes(59, 59, 999), e;
}
function da(t, e) {
  const n = e?.weekStartsOn,
    r = ce(t),
    o = r.getDay(),
    s = (o < n ? -7 : 0) + 6 - (o - n);
  return r.setDate(r.getDate() + s), r.setHours(23, 59, 59, 999), r;
}
function sr(t) {
  const e = ce(t),
    n = e.getMonth(),
    r = n - (n % 3) + 3;
  return e.setMonth(r, 0), e.setHours(23, 59, 59, 999), e;
}
const ha = {
    lessThanXSeconds: {
      one: 'less than a second',
      other: 'less than {{count}} seconds',
    },
    xSeconds: { one: '1 second', other: '{{count}} seconds' },
    halfAMinute: 'half a minute',
    lessThanXMinutes: {
      one: 'less than a minute',
      other: 'less than {{count}} minutes',
    },
    xMinutes: { one: '1 minute', other: '{{count}} minutes' },
    aboutXHours: { one: 'about 1 hour', other: 'about {{count}} hours' },
    xHours: { one: '1 hour', other: '{{count}} hours' },
    xDays: { one: '1 day', other: '{{count}} days' },
    aboutXWeeks: { one: 'about 1 week', other: 'about {{count}} weeks' },
    xWeeks: { one: '1 week', other: '{{count}} weeks' },
    aboutXMonths: { one: 'about 1 month', other: 'about {{count}} months' },
    xMonths: { one: '1 month', other: '{{count}} months' },
    aboutXYears: { one: 'about 1 year', other: 'about {{count}} years' },
    xYears: { one: '1 year', other: '{{count}} years' },
    overXYears: { one: 'over 1 year', other: 'over {{count}} years' },
    almostXYears: { one: 'almost 1 year', other: 'almost {{count}} years' },
  },
  fa = (t, e, n) => {
    let r;
    const o = ha[t];
    return (
      typeof o == 'string'
        ? (r = o)
        : e === 1
          ? (r = o.one)
          : (r = o.other.replace('{{count}}', e.toString())),
      n?.addSuffix
        ? n.comparison && n.comparison > 0
          ? 'in ' + r
          : r + ' ago'
        : r
    );
  };
function Mn(t) {
  return (e = {}) => {
    const n = e.width ? String(e.width) : t.defaultWidth;
    return t.formats[n] || t.formats[t.defaultWidth];
  };
}
const ma = {
    full: 'EEEE, MMMM do, y',
    long: 'MMMM do, y',
    medium: 'MMM d, y',
    short: 'MM/dd/yyyy',
  },
  pa = {
    full: 'h:mm:ss a zzzz',
    long: 'h:mm:ss a z',
    medium: 'h:mm:ss a',
    short: 'h:mm a',
  },
  ga = {
    full: "{{date}} 'at' {{time}}",
    long: "{{date}} 'at' {{time}}",
    medium: '{{date}}, {{time}}',
    short: '{{date}}, {{time}}',
  },
  wa = {
    date: Mn({ formats: ma, defaultWidth: 'full' }),
    time: Mn({ formats: pa, defaultWidth: 'full' }),
    dateTime: Mn({ formats: ga, defaultWidth: 'full' }),
  },
  xa = {
    lastWeek: "'last' eeee 'at' p",
    yesterday: "'yesterday at' p",
    today: "'today at' p",
    tomorrow: "'tomorrow at' p",
    nextWeek: "eeee 'at' p",
    other: 'P',
  },
  ya = (t, e, n, r) => xa[t];
function Lt(t) {
  return (e, n) => {
    const r = n?.context ? String(n.context) : 'standalone';
    let o;
    if (r === 'formatting' && t.formattingValues) {
      const i = t.defaultFormattingWidth || t.defaultWidth,
        a = n?.width ? String(n.width) : i;
      o = t.formattingValues[a] || t.formattingValues[i];
    } else {
      const i = t.defaultWidth,
        a = n?.width ? String(n.width) : t.defaultWidth;
      o = t.values[a] || t.values[i];
    }
    const s = t.argumentCallback ? t.argumentCallback(e) : e;
    return o[s];
  };
}
const va = {
    narrow: ['B', 'A'],
    abbreviated: ['BC', 'AD'],
    wide: ['Before Christ', 'Anno Domini'],
  },
  ba = {
    narrow: ['1', '2', '3', '4'],
    abbreviated: ['Q1', 'Q2', 'Q3', 'Q4'],
    wide: ['1st quarter', '2nd quarter', '3rd quarter', '4th quarter'],
  },
  ka = {
    narrow: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
    abbreviated: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    wide: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
  },
  Sa = {
    narrow: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
    short: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    abbreviated: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    wide: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
  },
  $a = {
    narrow: {
      am: 'a',
      pm: 'p',
      midnight: 'mi',
      noon: 'n',
      morning: 'morning',
      afternoon: 'afternoon',
      evening: 'evening',
      night: 'night',
    },
    abbreviated: {
      am: 'AM',
      pm: 'PM',
      midnight: 'midnight',
      noon: 'noon',
      morning: 'morning',
      afternoon: 'afternoon',
      evening: 'evening',
      night: 'night',
    },
    wide: {
      am: 'a.m.',
      pm: 'p.m.',
      midnight: 'midnight',
      noon: 'noon',
      morning: 'morning',
      afternoon: 'afternoon',
      evening: 'evening',
      night: 'night',
    },
  },
  Ca = {
    narrow: {
      am: 'a',
      pm: 'p',
      midnight: 'mi',
      noon: 'n',
      morning: 'in the morning',
      afternoon: 'in the afternoon',
      evening: 'in the evening',
      night: 'at night',
    },
    abbreviated: {
      am: 'AM',
      pm: 'PM',
      midnight: 'midnight',
      noon: 'noon',
      morning: 'in the morning',
      afternoon: 'in the afternoon',
      evening: 'in the evening',
      night: 'at night',
    },
    wide: {
      am: 'a.m.',
      pm: 'p.m.',
      midnight: 'midnight',
      noon: 'noon',
      morning: 'in the morning',
      afternoon: 'in the afternoon',
      evening: 'in the evening',
      night: 'at night',
    },
  },
  _a = (t, e) => {
    const n = Number(t),
      r = n % 100;
    if (r > 20 || r < 10)
      switch (r % 10) {
        case 1:
          return n + 'st';
        case 2:
          return n + 'nd';
        case 3:
          return n + 'rd';
      }
    return n + 'th';
  },
  Na = {
    ordinalNumber: _a,
    era: Lt({ values: va, defaultWidth: 'wide' }),
    quarter: Lt({
      values: ba,
      defaultWidth: 'wide',
      argumentCallback: (t) => t - 1,
    }),
    month: Lt({ values: ka, defaultWidth: 'wide' }),
    day: Lt({ values: Sa, defaultWidth: 'wide' }),
    dayPeriod: Lt({
      values: $a,
      defaultWidth: 'wide',
      formattingValues: Ca,
      defaultFormattingWidth: 'wide',
    }),
  };
function It(t) {
  return (e, n = {}) => {
    const r = n.width,
      o = (r && t.matchPatterns[r]) || t.matchPatterns[t.defaultMatchWidth],
      s = e.match(o);
    if (!s) return null;
    const i = s[0],
      a = (r && t.parsePatterns[r]) || t.parsePatterns[t.defaultParseWidth],
      l = Array.isArray(a) ? Ta(a, (d) => d.test(i)) : Ma(a, (d) => d.test(i));
    let c;
    (c = t.valueCallback ? t.valueCallback(l) : l),
      (c = n.valueCallback ? n.valueCallback(c) : c);
    const u = e.slice(i.length);
    return { value: c, rest: u };
  };
}
function Ma(t, e) {
  for (const n in t)
    if (Object.prototype.hasOwnProperty.call(t, n) && e(t[n])) return n;
}
function Ta(t, e) {
  for (let n = 0; n < t.length; n++) if (e(t[n])) return n;
}
function Da(t) {
  return (e, n = {}) => {
    const r = e.match(t.matchPattern);
    if (!r) return null;
    const o = r[0],
      s = e.match(t.parsePattern);
    if (!s) return null;
    let i = t.valueCallback ? t.valueCallback(s[0]) : s[0];
    i = n.valueCallback ? n.valueCallback(i) : i;
    const a = e.slice(o.length);
    return { value: i, rest: a };
  };
}
const Ea = /^(\d+)(th|st|nd|rd)?/i,
  Ra = /\d+/i,
  Aa = {
    narrow: /^(b|a)/i,
    abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
    wide: /^(before christ|before common era|anno domini|common era)/i,
  },
  La = { any: [/^b/i, /^(a|c)/i] },
  Ia = {
    narrow: /^[1234]/i,
    abbreviated: /^q[1234]/i,
    wide: /^[1234](th|st|nd|rd)? quarter/i,
  },
  Wa = { any: [/1/i, /2/i, /3/i, /4/i] },
  Ha = {
    narrow: /^[jfmasond]/i,
    abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
    wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i,
  },
  Oa = {
    narrow: [
      /^j/i,
      /^f/i,
      /^m/i,
      /^a/i,
      /^m/i,
      /^j/i,
      /^j/i,
      /^a/i,
      /^s/i,
      /^o/i,
      /^n/i,
      /^d/i,
    ],
    any: [
      /^ja/i,
      /^f/i,
      /^mar/i,
      /^ap/i,
      /^may/i,
      /^jun/i,
      /^jul/i,
      /^au/i,
      /^s/i,
      /^o/i,
      /^n/i,
      /^d/i,
    ],
  },
  Pa = {
    narrow: /^[smtwf]/i,
    short: /^(su|mo|tu|we|th|fr|sa)/i,
    abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
    wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i,
  },
  za = {
    narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
    any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i],
  },
  Fa = {
    narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
    any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i,
  },
  Va = {
    any: {
      am: /^a/i,
      pm: /^p/i,
      midnight: /^mi/i,
      noon: /^no/i,
      morning: /morning/i,
      afternoon: /afternoon/i,
      evening: /evening/i,
      night: /night/i,
    },
  },
  Ya = {
    ordinalNumber: Da({
      matchPattern: Ea,
      parsePattern: Ra,
      valueCallback: (t) => parseInt(t, 10),
    }),
    era: It({
      matchPatterns: Aa,
      defaultMatchWidth: 'wide',
      parsePatterns: La,
      defaultParseWidth: 'any',
    }),
    quarter: It({
      matchPatterns: Ia,
      defaultMatchWidth: 'wide',
      parsePatterns: Wa,
      defaultParseWidth: 'any',
      valueCallback: (t) => t + 1,
    }),
    month: It({
      matchPatterns: Ha,
      defaultMatchWidth: 'wide',
      parsePatterns: Oa,
      defaultParseWidth: 'any',
    }),
    day: It({
      matchPatterns: Pa,
      defaultMatchWidth: 'wide',
      parsePatterns: za,
      defaultParseWidth: 'any',
    }),
    dayPeriod: It({
      matchPatterns: Fa,
      defaultMatchWidth: 'any',
      parsePatterns: Va,
      defaultParseWidth: 'any',
    }),
  },
  ja = {
    code: 'en-US',
    formatDistance: fa,
    formatLong: wa,
    formatRelative: ya,
    localize: Na,
    match: Ya,
    options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
  };
function Ba(t) {
  const e = ce(t);
  return tr(e, Vo(e)) + 1;
}
function Ga(t) {
  const e = ce(t),
    n = +Ct(e) - +On(e);
  return Math.round(n / bn) + 1;
}
function Yo(t, e) {
  const n = ce(t),
    r = n.getFullYear(),
    o = kn(),
    s =
      e?.firstWeekContainsDate ??
      e?.locale?.options?.firstWeekContainsDate ??
      o.firstWeekContainsDate ??
      o.locale?.options?.firstWeekContainsDate ??
      1,
    i = Ve(t, 0);
  i.setFullYear(r + 1, 0, s), i.setHours(0, 0, 0, 0);
  const a = ot(i, e),
    l = Ve(t, 0);
  l.setFullYear(r, 0, s), l.setHours(0, 0, 0, 0);
  const c = ot(l, e);
  return n.getTime() >= a.getTime()
    ? r + 1
    : n.getTime() >= c.getTime()
      ? r
      : r - 1;
}
function Ka(t, e) {
  const n = kn(),
    r =
      e?.firstWeekContainsDate ??
      e?.locale?.options?.firstWeekContainsDate ??
      n.firstWeekContainsDate ??
      n.locale?.options?.firstWeekContainsDate ??
      1,
    o = Yo(t, e),
    s = Ve(t, 0);
  return s.setFullYear(o, 0, r), s.setHours(0, 0, 0, 0), ot(s, e);
}
function qa(t, e) {
  const n = ce(t),
    r = +ot(n, e) - +Ka(n, e);
  return Math.round(r / bn) + 1;
}
function ke(t, e) {
  const n = t < 0 ? '-' : '',
    r = Math.abs(t).toString().padStart(e, '0');
  return n + r;
}
const rt = {
    y(t, e) {
      const n = t.getFullYear(),
        r = n > 0 ? n : 1 - n;
      return ke(e === 'yy' ? r % 100 : r, e.length);
    },
    M(t, e) {
      const n = t.getMonth();
      return e === 'M' ? String(n + 1) : ke(n + 1, 2);
    },
    d(t, e) {
      return ke(t.getDate(), e.length);
    },
    a(t, e) {
      const n = t.getHours() / 12 >= 1 ? 'pm' : 'am';
      switch (e) {
        case 'a':
        case 'aa':
          return n.toUpperCase();
        case 'aaa':
          return n;
        case 'aaaaa':
          return n[0];
        case 'aaaa':
        default:
          return n === 'am' ? 'a.m.' : 'p.m.';
      }
    },
    h(t, e) {
      return ke(t.getHours() % 12 || 12, e.length);
    },
    H(t, e) {
      return ke(t.getHours(), e.length);
    },
    m(t, e) {
      return ke(t.getMinutes(), e.length);
    },
    s(t, e) {
      return ke(t.getSeconds(), e.length);
    },
    S(t, e) {
      const n = e.length,
        r = t.getMilliseconds(),
        o = Math.trunc(r * Math.pow(10, n - 3));
      return ke(o, e.length);
    },
  },
  yt = {
    midnight: 'midnight',
    noon: 'noon',
    morning: 'morning',
    afternoon: 'afternoon',
    evening: 'evening',
    night: 'night',
  },
  Wr = {
    G: function (t, e, n) {
      const r = t.getFullYear() > 0 ? 1 : 0;
      switch (e) {
        case 'G':
        case 'GG':
        case 'GGG':
          return n.era(r, { width: 'abbreviated' });
        case 'GGGGG':
          return n.era(r, { width: 'narrow' });
        case 'GGGG':
        default:
          return n.era(r, { width: 'wide' });
      }
    },
    y: function (t, e, n) {
      if (e === 'yo') {
        const r = t.getFullYear(),
          o = r > 0 ? r : 1 - r;
        return n.ordinalNumber(o, { unit: 'year' });
      }
      return rt.y(t, e);
    },
    Y: function (t, e, n, r) {
      const o = Yo(t, r),
        s = o > 0 ? o : 1 - o;
      if (e === 'YY') {
        const i = s % 100;
        return ke(i, 2);
      }
      return e === 'Yo'
        ? n.ordinalNumber(s, { unit: 'year' })
        : ke(s, e.length);
    },
    R: function (t, e) {
      const n = Wo(t);
      return ke(n, e.length);
    },
    u: function (t, e) {
      const n = t.getFullYear();
      return ke(n, e.length);
    },
    Q: function (t, e, n) {
      const r = Math.ceil((t.getMonth() + 1) / 3);
      switch (e) {
        case 'Q':
          return String(r);
        case 'QQ':
          return ke(r, 2);
        case 'Qo':
          return n.ordinalNumber(r, { unit: 'quarter' });
        case 'QQQ':
          return n.quarter(r, { width: 'abbreviated', context: 'formatting' });
        case 'QQQQQ':
          return n.quarter(r, { width: 'narrow', context: 'formatting' });
        case 'QQQQ':
        default:
          return n.quarter(r, { width: 'wide', context: 'formatting' });
      }
    },
    q: function (t, e, n) {
      const r = Math.ceil((t.getMonth() + 1) / 3);
      switch (e) {
        case 'q':
          return String(r);
        case 'qq':
          return ke(r, 2);
        case 'qo':
          return n.ordinalNumber(r, { unit: 'quarter' });
        case 'qqq':
          return n.quarter(r, { width: 'abbreviated', context: 'standalone' });
        case 'qqqqq':
          return n.quarter(r, { width: 'narrow', context: 'standalone' });
        case 'qqqq':
        default:
          return n.quarter(r, { width: 'wide', context: 'standalone' });
      }
    },
    M: function (t, e, n) {
      const r = t.getMonth();
      switch (e) {
        case 'M':
        case 'MM':
          return rt.M(t, e);
        case 'Mo':
          return n.ordinalNumber(r + 1, { unit: 'month' });
        case 'MMM':
          return n.month(r, { width: 'abbreviated', context: 'formatting' });
        case 'MMMMM':
          return n.month(r, { width: 'narrow', context: 'formatting' });
        case 'MMMM':
        default:
          return n.month(r, { width: 'wide', context: 'formatting' });
      }
    },
    L: function (t, e, n) {
      const r = t.getMonth();
      switch (e) {
        case 'L':
          return String(r + 1);
        case 'LL':
          return ke(r + 1, 2);
        case 'Lo':
          return n.ordinalNumber(r + 1, { unit: 'month' });
        case 'LLL':
          return n.month(r, { width: 'abbreviated', context: 'standalone' });
        case 'LLLLL':
          return n.month(r, { width: 'narrow', context: 'standalone' });
        case 'LLLL':
        default:
          return n.month(r, { width: 'wide', context: 'standalone' });
      }
    },
    w: function (t, e, n, r) {
      const o = qa(t, r);
      return e === 'wo'
        ? n.ordinalNumber(o, { unit: 'week' })
        : ke(o, e.length);
    },
    I: function (t, e, n) {
      const r = Ga(t);
      return e === 'Io'
        ? n.ordinalNumber(r, { unit: 'week' })
        : ke(r, e.length);
    },
    d: function (t, e, n) {
      return e === 'do'
        ? n.ordinalNumber(t.getDate(), { unit: 'date' })
        : rt.d(t, e);
    },
    D: function (t, e, n) {
      const r = Ba(t);
      return e === 'Do'
        ? n.ordinalNumber(r, { unit: 'dayOfYear' })
        : ke(r, e.length);
    },
    E: function (t, e, n) {
      const r = t.getDay();
      switch (e) {
        case 'E':
        case 'EE':
        case 'EEE':
          return n.day(r, { width: 'abbreviated', context: 'formatting' });
        case 'EEEEE':
          return n.day(r, { width: 'narrow', context: 'formatting' });
        case 'EEEEEE':
          return n.day(r, { width: 'short', context: 'formatting' });
        case 'EEEE':
        default:
          return n.day(r, { width: 'wide', context: 'formatting' });
      }
    },
    e: function (t, e, n, r) {
      const o = t.getDay(),
        s = (o - r.weekStartsOn + 8) % 7 || 7;
      switch (e) {
        case 'e':
          return String(s);
        case 'ee':
          return ke(s, 2);
        case 'eo':
          return n.ordinalNumber(s, { unit: 'day' });
        case 'eee':
          return n.day(o, { width: 'abbreviated', context: 'formatting' });
        case 'eeeee':
          return n.day(o, { width: 'narrow', context: 'formatting' });
        case 'eeeeee':
          return n.day(o, { width: 'short', context: 'formatting' });
        case 'eeee':
        default:
          return n.day(o, { width: 'wide', context: 'formatting' });
      }
    },
    c: function (t, e, n, r) {
      const o = t.getDay(),
        s = (o - r.weekStartsOn + 8) % 7 || 7;
      switch (e) {
        case 'c':
          return String(s);
        case 'cc':
          return ke(s, e.length);
        case 'co':
          return n.ordinalNumber(s, { unit: 'day' });
        case 'ccc':
          return n.day(o, { width: 'abbreviated', context: 'standalone' });
        case 'ccccc':
          return n.day(o, { width: 'narrow', context: 'standalone' });
        case 'cccccc':
          return n.day(o, { width: 'short', context: 'standalone' });
        case 'cccc':
        default:
          return n.day(o, { width: 'wide', context: 'standalone' });
      }
    },
    i: function (t, e, n) {
      const r = t.getDay(),
        o = r === 0 ? 7 : r;
      switch (e) {
        case 'i':
          return String(o);
        case 'ii':
          return ke(o, e.length);
        case 'io':
          return n.ordinalNumber(o, { unit: 'day' });
        case 'iii':
          return n.day(r, { width: 'abbreviated', context: 'formatting' });
        case 'iiiii':
          return n.day(r, { width: 'narrow', context: 'formatting' });
        case 'iiiiii':
          return n.day(r, { width: 'short', context: 'formatting' });
        case 'iiii':
        default:
          return n.day(r, { width: 'wide', context: 'formatting' });
      }
    },
    a: function (t, e, n) {
      const r = t.getHours() / 12 >= 1 ? 'pm' : 'am';
      switch (e) {
        case 'a':
        case 'aa':
          return n.dayPeriod(r, {
            width: 'abbreviated',
            context: 'formatting',
          });
        case 'aaa':
          return n
            .dayPeriod(r, { width: 'abbreviated', context: 'formatting' })
            .toLowerCase();
        case 'aaaaa':
          return n.dayPeriod(r, { width: 'narrow', context: 'formatting' });
        case 'aaaa':
        default:
          return n.dayPeriod(r, { width: 'wide', context: 'formatting' });
      }
    },
    b: function (t, e, n) {
      const r = t.getHours();
      let o;
      switch (
        (r === 12
          ? (o = yt.noon)
          : r === 0
            ? (o = yt.midnight)
            : (o = r / 12 >= 1 ? 'pm' : 'am'),
        e)
      ) {
        case 'b':
        case 'bb':
          return n.dayPeriod(o, {
            width: 'abbreviated',
            context: 'formatting',
          });
        case 'bbb':
          return n
            .dayPeriod(o, { width: 'abbreviated', context: 'formatting' })
            .toLowerCase();
        case 'bbbbb':
          return n.dayPeriod(o, { width: 'narrow', context: 'formatting' });
        case 'bbbb':
        default:
          return n.dayPeriod(o, { width: 'wide', context: 'formatting' });
      }
    },
    B: function (t, e, n) {
      const r = t.getHours();
      let o;
      switch (
        (r >= 17
          ? (o = yt.evening)
          : r >= 12
            ? (o = yt.afternoon)
            : r >= 4
              ? (o = yt.morning)
              : (o = yt.night),
        e)
      ) {
        case 'B':
        case 'BB':
        case 'BBB':
          return n.dayPeriod(o, {
            width: 'abbreviated',
            context: 'formatting',
          });
        case 'BBBBB':
          return n.dayPeriod(o, { width: 'narrow', context: 'formatting' });
        case 'BBBB':
        default:
          return n.dayPeriod(o, { width: 'wide', context: 'formatting' });
      }
    },
    h: function (t, e, n) {
      if (e === 'ho') {
        let r = t.getHours() % 12;
        return r === 0 && (r = 12), n.ordinalNumber(r, { unit: 'hour' });
      }
      return rt.h(t, e);
    },
    H: function (t, e, n) {
      return e === 'Ho'
        ? n.ordinalNumber(t.getHours(), { unit: 'hour' })
        : rt.H(t, e);
    },
    K: function (t, e, n) {
      const r = t.getHours() % 12;
      return e === 'Ko'
        ? n.ordinalNumber(r, { unit: 'hour' })
        : ke(r, e.length);
    },
    k: function (t, e, n) {
      let r = t.getHours();
      return (
        r === 0 && (r = 24),
        e === 'ko' ? n.ordinalNumber(r, { unit: 'hour' }) : ke(r, e.length)
      );
    },
    m: function (t, e, n) {
      return e === 'mo'
        ? n.ordinalNumber(t.getMinutes(), { unit: 'minute' })
        : rt.m(t, e);
    },
    s: function (t, e, n) {
      return e === 'so'
        ? n.ordinalNumber(t.getSeconds(), { unit: 'second' })
        : rt.s(t, e);
    },
    S: function (t, e) {
      return rt.S(t, e);
    },
    X: function (t, e, n) {
      const r = t.getTimezoneOffset();
      if (r === 0) return 'Z';
      switch (e) {
        case 'X':
          return Or(r);
        case 'XXXX':
        case 'XX':
          return lt(r);
        case 'XXXXX':
        case 'XXX':
        default:
          return lt(r, ':');
      }
    },
    x: function (t, e, n) {
      const r = t.getTimezoneOffset();
      switch (e) {
        case 'x':
          return Or(r);
        case 'xxxx':
        case 'xx':
          return lt(r);
        case 'xxxxx':
        case 'xxx':
        default:
          return lt(r, ':');
      }
    },
    O: function (t, e, n) {
      const r = t.getTimezoneOffset();
      switch (e) {
        case 'O':
        case 'OO':
        case 'OOO':
          return 'GMT' + Hr(r, ':');
        case 'OOOO':
        default:
          return 'GMT' + lt(r, ':');
      }
    },
    z: function (t, e, n) {
      const r = t.getTimezoneOffset();
      switch (e) {
        case 'z':
        case 'zz':
        case 'zzz':
          return 'GMT' + Hr(r, ':');
        case 'zzzz':
        default:
          return 'GMT' + lt(r, ':');
      }
    },
    t: function (t, e, n) {
      const r = Math.trunc(t.getTime() / 1e3);
      return ke(r, e.length);
    },
    T: function (t, e, n) {
      const r = t.getTime();
      return ke(r, e.length);
    },
  };
function Hr(t, e = '') {
  const n = t > 0 ? '-' : '+',
    r = Math.abs(t),
    o = Math.trunc(r / 60),
    s = r % 60;
  return s === 0 ? n + String(o) : n + String(o) + e + ke(s, 2);
}
function Or(t, e) {
  return t % 60 === 0
    ? (t > 0 ? '-' : '+') + ke(Math.abs(t) / 60, 2)
    : lt(t, e);
}
function lt(t, e = '') {
  const n = t > 0 ? '-' : '+',
    r = Math.abs(t),
    o = ke(Math.trunc(r / 60), 2),
    s = ke(r % 60, 2);
  return n + o + e + s;
}
const Pr = (t, e) => {
    switch (t) {
      case 'P':
        return e.date({ width: 'short' });
      case 'PP':
        return e.date({ width: 'medium' });
      case 'PPP':
        return e.date({ width: 'long' });
      case 'PPPP':
      default:
        return e.date({ width: 'full' });
    }
  },
  jo = (t, e) => {
    switch (t) {
      case 'p':
        return e.time({ width: 'short' });
      case 'pp':
        return e.time({ width: 'medium' });
      case 'ppp':
        return e.time({ width: 'long' });
      case 'pppp':
      default:
        return e.time({ width: 'full' });
    }
  },
  Ua = (t, e) => {
    const n = t.match(/(P+)(p+)?/) || [],
      r = n[1],
      o = n[2];
    if (!o) return Pr(t, e);
    let s;
    switch (r) {
      case 'P':
        s = e.dateTime({ width: 'short' });
        break;
      case 'PP':
        s = e.dateTime({ width: 'medium' });
        break;
      case 'PPP':
        s = e.dateTime({ width: 'long' });
        break;
      case 'PPPP':
      default:
        s = e.dateTime({ width: 'full' });
        break;
    }
    return s.replace('{{date}}', Pr(r, e)).replace('{{time}}', jo(o, e));
  },
  Qa = { p: jo, P: Ua },
  Xa = /^D+$/,
  Ja = /^Y+$/,
  Za = ['D', 'DD', 'YY', 'YYYY'];
function el(t) {
  return Xa.test(t);
}
function tl(t) {
  return Ja.test(t);
}
function nl(t, e, n) {
  const r = rl(t, e, n);
  if ((console.warn(r), Za.includes(t))) throw new RangeError(r);
}
function rl(t, e, n) {
  const r = t[0] === 'Y' ? 'years' : 'days of the month';
  return `Use \`${t.toLowerCase()}\` instead of \`${t}\` (in \`${e}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const ol = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
  sl = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
  il = /^'([^]*?)'?$/,
  al = /''/g,
  ll = /[a-zA-Z]/;
function Pn(t, e, n) {
  const r = kn(),
    o = n?.locale ?? r.locale ?? ja,
    s =
      n?.firstWeekContainsDate ??
      n?.locale?.options?.firstWeekContainsDate ??
      r.firstWeekContainsDate ??
      r.locale?.options?.firstWeekContainsDate ??
      1,
    i =
      n?.weekStartsOn ??
      n?.locale?.options?.weekStartsOn ??
      r.weekStartsOn ??
      r.locale?.options?.weekStartsOn ??
      0,
    a = ce(t);
  if (!ta(a)) throw new RangeError('Invalid time value');
  let l = e
    .match(sl)
    .map((u) => {
      const d = u[0];
      if (d === 'p' || d === 'P') {
        const h = Qa[d];
        return h(u, o.formatLong);
      }
      return u;
    })
    .join('')
    .match(ol)
    .map((u) => {
      if (u === "''") return { isToken: !1, value: "'" };
      const d = u[0];
      if (d === "'") return { isToken: !1, value: cl(u) };
      if (Wr[d]) return { isToken: !0, value: u };
      if (d.match(ll))
        throw new RangeError(
          'Format string contains an unescaped latin alphabet character `' +
            d +
            '`',
        );
      return { isToken: !1, value: u };
    });
  o.localize.preprocessor && (l = o.localize.preprocessor(a, l));
  const c = { firstWeekContainsDate: s, weekStartsOn: i, locale: o };
  return l
    .map((u) => {
      if (!u.isToken) return u.value;
      const d = u.value;
      ((!n?.useAdditionalWeekYearTokens && tl(d)) ||
        (!n?.useAdditionalDayOfYearTokens && el(d))) &&
        nl(d, e, String(t));
      const h = Wr[d[0]];
      return h(a, d, o.localize, c);
    })
    .join('');
}
function cl(t) {
  const e = t.match(il);
  return e ? e[1].replace(al, "'") : t;
}
function Bo(t) {
  const e = ce(t),
    n = e.getFullYear(),
    r = e.getMonth(),
    o = Ve(t, 0);
  return o.setFullYear(n, r + 1, 0), o.setHours(0, 0, 0, 0), o.getDate();
}
function ul(t) {
  const e = ce(t).getFullYear();
  return e % 400 === 0 || (e % 4 === 0 && e % 100 !== 0);
}
function Go(t) {
  const e = ce(t);
  return String(new Date(e)) === 'Invalid Date' ? NaN : ul(e) ? 366 : 365;
}
function dl(t) {
  const e = On(t),
    n = +On(Ho(e, 60)) - +e;
  return Math.round(n / bn);
}
function vt(t, e) {
  const n = ce(t),
    r = ce(e);
  return +n == +r;
}
function hl(t) {
  const e = ce(t);
  return e.setMinutes(0, 0, 0), e;
}
function fl(t, e, n) {
  const r = ot(t, n),
    o = ot(e, n);
  return +r == +o;
}
function ml(t, e) {
  const n = ce(t),
    r = ce(e);
  return n.getFullYear() === r.getFullYear() && n.getMonth() === r.getMonth();
}
function pl(t, e) {
  const n = Vt(t),
    r = Vt(e);
  return +n == +r;
}
function gl(t, e) {
  const n = ce(t),
    r = ce(e);
  return n.getFullYear() === r.getFullYear();
}
const zn = 8,
  Ko = 4,
  wl = 3,
  zr = 7,
  xl = zn + Ko;
function qo(t, e) {
  (t.open || t.type != 'summary') &&
    t.data?.forEach((n) => {
      (n.$x += e), qo(n, e);
    });
}
function Fn(t, e, n, r) {
  const o = t.getSummaryId(e.id);
  if (o) {
    const s = t.byId(o),
      i = { xMin: 1 / 0, xMax: 0 };
    Uo(s, i, n, r), (s.$x = i.xMin), (s.$w = i.xMax - i.xMin), Fn(t, s, n, r);
  }
}
function Uo(t, e, n, r) {
  const { lengthUnit: o, start: s } = n;
  t.data?.forEach((i) => {
    if (!i.unscheduled) {
      typeof i.$x > 'u' &&
        ((i.$x = Math.round(n.diff(i.start, s, o) * r)),
        (i.$w = Math.round(n.diff(i.end, i.start, o, !0) * r)));
      const a = i.type === 'milestone' && i.$h ? i.$h / 2 : 0;
      e.xMin > i.$x && (e.xMin = i.$x + a);
      const l = i.$x + i.$w - a;
      e.xMax < l && (e.xMax = l);
    }
    i.type !== 'summary' && Uo(i, e, n, r);
  });
}
function ir(t, e) {
  let n;
  e && (n = e.filter((o) => o.parent == t.id));
  const r = { data: n, ...t };
  if (r.data?.length)
    r.data.forEach((o) => {
      if (o.unscheduled && !o.data) return;
      (e || (o.type != 'summary' && o.data)) &&
        (o.unscheduled && (o = { ...o, start: void 0, end: void 0 }),
        (o = ir(o, e))),
        o.start &&
          (!r.start || r.start > o.start) &&
          (r.start = new Date(o.start));
      const s = o.type === 'milestone' ? o.start : o.end;
      s && (!r.end || r.end < s) && (r.end = new Date(s));
    });
  else if (t.type === 'summary')
    throw Error(
      'Summary tasks must have start and end dates if they have no subtasks',
    );
  return r;
}
function yl(t, e, n, r, o, s) {
  return Fr(t, e, n, r, o, s, !1), s && Fr(t, e, n, r, o, s, !0), t;
}
function Fr(t, e, n, r, o, s, i) {
  const { start: a, end: l, lengthUnit: c, diff: u } = o,
    d = (i ? 'base_' : '') + 'start',
    h = (i ? 'base_' : '') + 'end',
    f = '$x' + (i ? '_base' : ''),
    g = '$y' + (i ? '_base' : ''),
    m = '$w' + (i ? '_base' : ''),
    x = '$h' + (i ? '_base' : ''),
    w = '$skip' + (i ? '_baseline' : '');
  let y = t[d],
    b = t[h];
  if (i && !y) {
    t[w] = !0;
    return;
  }
  t[d] < a && (t[h] < a || vt(t[h], a)) ? (y = b = a) : t[d] > l && (y = b = l),
    (t[f] = Math.round(u(y, a, c) * n)),
    (t[g] = i ? t.$y + t.$h + Ko : r * e + wl),
    (t[m] = Math.round(u(b, y, c, !0) * n)),
    (t[x] = i ? zn : s ? r - zr - xl : r - zr),
    t.type === 'milestone' &&
      ((t[f] = t[f] - t.$h / 2),
      (t[m] = t.$h),
      i && ((t[g] = t.$y + zn), (t[m] = t[x] = t.$h))),
    t.unscheduled && !i ? (t.$skip = !0) : (t[w] = vt(y, b));
}
class vl extends Hi {
  _sort;
  constructor(e) {
    super(), this.parse(e, 0);
  }
  parse(e, n) {
    if (!e || !e.length) return;
    const r = e.map((o) => this.normalizeTask(o, e));
    super.parse(r, n), this._sort && this.sortBranch(this._sort, n);
  }
  getBranch(e) {
    const n = this._pool.get(e);
    return this._pool.get(n.parent || 0).data;
  }
  contains(e, n) {
    const r = this._pool.get(e).data;
    let o = !1;
    if (r)
      for (let s = 0; s < r.length; s++) {
        if (r[s].id === n) {
          o = !0;
          break;
        }
        if (r[s].data && ((o = this.contains(r[s].id, n)), o)) break;
      }
    return o;
  }
  getIndexById(e) {
    return this.getBranch(e).findIndex((n) => n.id === e);
  }
  add(e, n) {
    const r = this.normalizeTask(e);
    return super.add(r, n), r;
  }
  copy(e, n, r) {
    const o = this.add({ ...e, id: null, data: null, parent: n }, r);
    let s = [[e.id, o.id]];
    return (
      e.data?.forEach((i, a) => {
        const l = this.copy(i, o.id, a);
        s = s.concat(l);
      }),
      s
    );
  }
  normalizeTask(e, n) {
    const r = e.id || To(),
      o = e.parent || 0,
      s = e.text || '',
      i = e.type || 'task',
      a = e.progress || 0,
      l = e.details || '',
      c = { ...e, id: r, text: s, parent: o, progress: a, type: i, details: l };
    if (c.type === 'summary' && !(c.start && c.end)) {
      const { start: u, end: d } = ir({ ...c }, n);
      (c.start = u), (c.end = d);
    }
    return c;
  }
  getSummaryId(e) {
    const n = this._pool.get(e);
    if (!n.parent) return null;
    const r = this._pool.get(n.parent);
    return r.type === 'summary' ? r.id : this.getSummaryId(r.id);
  }
  sort(e) {
    (this._sort = e), e && this.sortBranch(e, 0);
  }
  sortBranch(e, n) {
    const r = this._pool.get(n || 0).data;
    r &&
      (Gi(r, e),
      r.forEach((o) => {
        this.sortBranch(e, o.id);
      }));
  }
  serialize() {
    const e = [],
      n = this._pool.get(0).data;
    return n && Qo(n, e), e;
  }
}
function Qo(t, e) {
  t.forEach((n) => {
    e.push(n), n.data && Qo(n.data, e);
  });
}
const Vn = {
    year: la,
    quarter: aa,
    month: zo,
    week: nr,
    day: tr,
    hour: oa,
    minute: sa,
  },
  st = {
    year: { quarter: 4, month: 12, week: dl, day: bl, hour: kl },
    quarter: { month: 3, week: Sl, day: Xo, hour: $l },
    month: { week: Cl, day: _l, hour: Nl },
    week: { day: 7, hour: 168 },
    day: { hour: 24 },
    hour: { minute: 60 },
  };
function bl(t) {
  return t ? Go(t) : 365;
}
function kl(t) {
  return Go(t) * 24;
}
function Sl(t) {
  const e = Vt(t),
    n = vn(ht(sr(t)), 1);
  return nr(n, e);
}
function Xo(t) {
  if (t) {
    const e = Vt(t),
      n = sr(t);
    return tr(n, e) + 1;
  }
  return 91;
}
function $l(t) {
  return Xo(t) * 24;
}
function Cl(t) {
  if (t) {
    const e = Fo(t),
      n = vn(ht(or(t)), 1);
    return nr(n, e);
  }
  return 5;
}
function _l(t) {
  return t ? Bo(t) : 30;
}
function Nl(t) {
  return Bo(t) * 24;
}
function hn(t, e, n) {
  const r = st[t][e];
  return r ? (typeof r == 'number' ? r : r(n)) : 1;
}
function Ml(t, e) {
  return t === e || !!(st[t] && st[t][e]);
}
const fn = {
  year: Ji,
  quarter: Xi,
  month: er,
  week: Ho,
  day: vn,
  hour: qi,
  minute: Qi,
};
function ar(t) {
  return (e, n, r, o) =>
    !st[t][r] || typeof st[t][r] == 'number' || es(t, e, n)
      ? Ht(t, e, n, r, o)
      : Tl(e, n, t, r, o);
}
function Ht(t, e, n, r, o) {
  const s = r || t;
  let i = n,
    a = e;
  if (
    (o && ((i = et(s, n)), (a = et(s, e)), a < e && (a = Xe(s)(a, 1))), t !== s)
  ) {
    const l = Vn[s](a, i),
      c = hn(t, s, n);
    return l / c;
  } else return Vn[s](a, i);
}
function Tl(t, e, n, r, o) {
  let s = 0;
  const i = et(n, e);
  if (e > i) {
    const l = fn[n](i, 1);
    (s = Ht(n, l, e, r)), (e = l);
  }
  let a = 0;
  return (
    es(n, e, t) || ((a = Ht(n, et(n, t), e)), (e = fn[n](e, a))),
    (a += s + Ht(n, t, e, r)),
    !a && o && (a = Ht(n, t, e, r, o)),
    a
  );
}
function Xe(t) {
  return fn[t];
}
const Jo = {
  year: Vo,
  quarter: Vt,
  month: Fo,
  week: (t) => ot(t, { weekStartsOn: 1 }),
  day: ht,
  hour: hl,
};
function et(t, e) {
  const n = Jo[t];
  return n ? n(e) : new Date(e);
}
const Dl = {
    year: ca,
    quarter: sr,
    month: or,
    week: (t) => da(t, { weekStartsOn: 1 }),
    day: Po,
    hour: ua,
  },
  Zo = {
    year: gl,
    quarter: pl,
    month: ml,
    week: (t, e) => fl(t, e, { weekStartsOn: 1 }),
    day: Zi,
  };
function es(t, e, n) {
  const r = Zo[t];
  return r ? r(e, n) : !1;
}
const El = {
    start: Jo,
    end: Dl,
    add: fn,
    isSame: Zo,
    diff: Vn,
    smallerCount: st,
  },
  Vr = (t) => (typeof t == 'function' ? t(/* @__PURE__ */ new Date()) : t);
function Rl(t, e) {
  for (const n in e) {
    if (n === 'smallerCount') {
      const r = Object.keys(e[n])
        .sort((a, l) => Ge.indexOf(a) - Ge.indexOf(l))
        .shift();
      let o = Ge.indexOf(r);
      const s = e[n][r],
        i = Vr(s);
      for (let a = o - 1; a >= 0; a--) {
        const l = Ge[a],
          c = Vr(st[l][r]);
        if (i <= c) break;
        o = a;
      }
      Ge.splice(o, 0, t);
    }
    if (n === 'biggerCount') for (const r in e[n]) st[r][t] = e[n][r];
    else El[n][t] = e[n];
  }
}
function _t(t) {
  const e = /* @__PURE__ */ new Date();
  return t
    .map((n) => ({ item: n, len: Xe(n.unit)(e, 1) }))
    .sort((n, r) => (n.len < r.len ? -1 : 1))[0].item;
}
const Ge = ['year', 'quarter', 'month', 'week', 'day', 'hour'],
  rn = {
    year: 'yyyy',
    quarter: 'QQQ',
    month: 'MMM',
    week: 'w',
    day: 'MMM d',
    hour: 'HH:mm',
  },
  Yn = 50,
  jn = 300;
function Al(t, e, n, r, o) {
  let s = t,
    i = e,
    a = !1,
    l = !1;
  o &&
    o.forEach((u) => {
      (!t || n) && (!s || u.start <= s) && ((s = u.start), (a = !0));
      const d = u.type === 'milestone' ? u.start : u.end;
      (!e || n) && (!i || d >= i) && ((i = d), (l = !0));
    });
  const c = Xe(r || 'day');
  return (
    s
      ? a && (s = c(s, -1))
      : i
        ? (s = c(i, -30))
        : (s = /* @__PURE__ */ new Date()),
    i ? l && (i = c(i, 1)) : (i = c(s, 30)),
    { _start: s, _end: i }
  );
}
function Ll(t, e, n, r, o, s) {
  const i = _t(s).unit,
    a = ar(i),
    l = a(e, t, '', !0),
    c = et(i, e);
  (t = et(i, t)), (e = c < e ? Xe(i)(c, 1) : c);
  const u = l * r,
    d = o * s.length,
    h = s.map((g) => {
      const m = [],
        x = Xe(g.unit);
      let w = et(g.unit, t);
      for (; w < e; ) {
        let y = x(w, g.step);
        w < t && (w = t), y > e && (y = e);
        const b = a(y, w, '', !0) * r,
          v =
            typeof g.format == 'function'
              ? g.format(w, y)
              : Pn(w, g.format, { firstWeekContainsDate: 4, weekStartsOn: 1 });
        let S = '';
        g.css && (S += typeof g.css == 'function' ? g.css(w) : g.css),
          m.push({ width: b, value: v, date: w, css: S, unit: g.unit }),
          (w = y);
      }
      return { cells: m, add: x, height: o };
    });
  let f = r;
  return (
    i !== n && (f = Math.round(f / hn(i, n)) || 1),
    {
      rows: h,
      width: u,
      height: d,
      diff: a,
      start: t,
      end: e,
      lengthUnit: n,
      minUnit: i,
      lengthUnitWidth: f,
    }
  );
}
function Il(t, e, n) {
  const r = typeof t == 'boolean' ? {} : t,
    o = Ge.indexOf(_t(e).unit);
  if ((typeof r.level > 'u' && (r.level = o), r.levels))
    r.levels.forEach((a) => {
      a.minCellWidth || (a.minCellWidth = on(r.minCellWidth, Yn)),
        a.maxCellWidth || (a.maxCellWidth = on(r.maxCellWidth, jn));
    });
  else {
    const a = [],
      l = e.length || 1,
      c = on(r.minCellWidth, Yn),
      u = on(r.maxCellWidth, jn);
    e.forEach((d) => {
      d.format && !rn[d.unit] && (rn[d.unit] = d.format);
    }),
      Ge.forEach((d, h) => {
        if (h === o) a.push({ minCellWidth: c, maxCellWidth: u, scales: e });
        else {
          const f = [];
          if (h)
            for (let g = l - 1; g > 0; g--) {
              const m = Ge[h - g];
              m && f.push({ unit: m, step: 1, format: rn[m] });
            }
          f.push({ unit: d, step: 1, format: rn[d] }),
            a.push({ minCellWidth: c, maxCellWidth: u, scales: f });
        }
      }),
      (r.levels = a);
  }
  r.levels[r.level] || (r.level = 0);
  const s = r.levels[r.level],
    i = Math.min(Math.max(n, s.minCellWidth), s.maxCellWidth);
  return { _zoom: r, scales: s.scales, cellWidth: i };
}
function Wl(t, e, n, r, o, s, i) {
  t.level = n;
  let a;
  const l = r.scales || r,
    c = _t(l).unit,
    u = Hl(c, o);
  if (e === -1) {
    const f = hn(c, o);
    a = i * f;
  } else {
    const f = hn(_t(s).unit, c);
    a = Math.round(i / f);
  }
  const d = r.minCellWidth ?? Yn,
    h = r.maxCellWidth ?? jn;
  return {
    scales: l,
    cellWidth: Math.min(h, Math.max(d, a)),
    lengthUnit: u,
    zoom: t,
  };
}
function Hl(t, e) {
  const n = Ge.indexOf(t),
    r = Ge.indexOf(e);
  return r >= n ? (t === 'hour' ? 'hour' : 'day') : Ge[r];
}
function on(t, e) {
  return t ?? e;
}
const Tn = 20,
  Ol = function (t, e, n, r, o) {
    const s = Math.round(r / 2) - 3;
    if (!e || !n || !e.$y || !n.$y || e.$skip || n.$skip) return (t.$p = ''), t;
    let i = !1,
      a = !1;
    switch (t.type) {
      case 'e2s':
        a = !0;
        break;
      case 's2s':
        (i = !0), (a = !0);
        break;
      case 's2e':
        i = !0;
        break;
    }
    const l = i ? e.$x : e.$x + e.$w,
      c = o ? e.$y - 7 : e.$y,
      u = a ? n.$x : n.$x + n.$w,
      d = o ? n.$y - 7 : n.$y;
    if (l !== u || c !== d) {
      const h = Pl(l, c + s, u, d + s, i, a, r / 2, o),
        f = zl(u, d + s, a);
      t.$p = `${h},${f}`;
    }
    return t;
  };
function Pl(t, e, n, r, o, s, i, a) {
  const l = Tn * (o ? -1 : 1),
    c = Tn * (s ? -1 : 1),
    u = t + l,
    d = n + c,
    h = [t, e, u, e, 0, 0, 0, 0, d, r, n, r],
    f = d - u;
  let g = r - e;
  const m = s === o;
  return (
    m ||
      (((d <= t + Tn - 2 && s) || (d > t && !s)) &&
        (g = a ? g - i + 6 : g - i)),
    (m && s && u > d) || (m && !s && u < d)
      ? ((h[4] = h[2] + f), (h[5] = h[3]), (h[6] = h[4]), (h[7] = h[5] + g))
      : ((h[4] = h[2]), (h[5] = h[3] + g), (h[6] = h[4] + f), (h[7] = h[5])),
    h.join(',')
  );
}
function zl(t, e, n) {
  return n
    ? `${t - 5},${e - 3},${t - 5},${e + 3},${t},${e}`
    : `${t + 5},${e + 3},${t + 5},${e - 3},${t},${e}`;
}
const ts = ['start', 'end', 'duration'];
function Fl(t, e) {
  const { type: n, unscheduled: r } = t;
  return r || n === 'summary'
    ? !ts.includes(e)
    : n === 'milestone'
      ? !['end', 'duration'].includes(e)
      : !0;
}
function Vl(t, e) {
  return typeof e == 'function'
    ? e
    : ts.includes(t)
      ? (typeof e == 'string' && (e = { type: e, config: {} }),
        e.config || (e.config = {}),
        e.type === 'datepicker' && (e.config.buttons = ['today']),
        (n, r) => (Fl(n, r.id) ? e : null))
      : e;
}
function Yl(t) {
  return !t || !t.length
    ? []
    : t.map((e) => {
        const n = e.align || 'left',
          r = e.id === 'add-task',
          o = !r && e.flexgrow ? e.flexgrow : null,
          s = o ? 1 : e.width || (r ? 50 : 120);
        let i = e.template;
        if (!i)
          switch (e.id) {
            case 'start':
              i = (l) => Pn(l, 'dd-MM-yyyy');
              break;
            case 'end':
              i = (l) => (l ? Pn(l, 'dd-MM-yyyy') : '-');
              break;
          }
        const a = e.editor && Vl(e.id, e.editor);
        return {
          width: s,
          align: n,
          header: e.header,
          id: e.id,
          template: i,
          ...(o && { flexgrow: o }),
          cell: e.cell,
          resize: e.resize ?? !0,
          sort: e.sort ?? !r,
          ...(a && { editor: a }),
          ...(e.options && { options: e.options }),
        };
      });
}
const ns = [
  { id: 'text', header: 'Task name', flexgrow: 1, sort: !0 },
  { id: 'start', header: 'Start date', align: 'center', sort: !0 },
  { id: 'duration', header: 'Duration', width: 100, align: 'center', sort: !0 },
  {
    id: 'add-task',
    header: 'Add task',
    width: 50,
    align: 'center',
    sort: !1,
    resize: !1,
  },
];
function jl() {
  let t = !0;
  return (t = !1), t;
}
function bt(t, e, n, r) {
  const { selected: o, tasks: s } = t.getState(),
    i = o.length,
    a = !i && e === 'add-task',
    l = ['edit-task', 'paste-task'],
    c = ['copy-task', 'cut-task'],
    u = [
      'copy-task',
      'cut-task',
      'delete-task',
      'indent-task:remove',
      'move-task:down',
    ],
    d = ['indent-task:add', 'move-task:down', 'move-task:up'],
    h = { 'indent-task:remove': 2 },
    f = { parent: d.includes(e), level: h[e] };
  if (((n = n || (i ? o[o.length - 1] : null)), !(!n && !a))) {
    if (
      (e !== 'paste-task' && (t._temp = null),
      l.includes(e) || a || o.length === 1)
    )
      Yr(t, e, n, r);
    else if (i) {
      const g = c.includes(e) ? o : Bl(o, s, f);
      u.includes(e) && g.reverse(), g.forEach((m) => Yr(t, e, m, r));
    }
  }
}
function Bl(t, e, n) {
  let r = t.map((o) => {
    const s = e.byId(o);
    return {
      id: o,
      level: s.$level,
      parent: s.parent,
      index: e.getIndexById(o),
    };
  });
  return (
    (n.parent || n.level) &&
      (r = r.filter(
        (o) => (n.level && o.level <= n.level) || !t.includes(o.parent),
      )),
    r.sort((o, s) => o.level - s.level || o.index - s.index),
    r.map((o) => o.id)
  );
}
function Yr(t, e, n, r) {
  const o = t.exec ? t.exec : t.in.exec;
  let s = e.split(':')[0],
    i = e.split(':')[1],
    a = { id: n },
    l = {};
  if (s == 'copy-task' || s == 'cut-task') {
    t._temp || (t._temp = []), t._temp.push({ id: n, cut: s == 'cut-task' });
    return;
  } else if (s == 'paste-task') {
    t._temp &&
      t._temp.length &&
      (t._temp.forEach((c) => {
        o(c.cut ? 'move-task' : 'copy-task', {
          id: c.id,
          target: n,
          mode: 'after',
        });
      }),
      (t._temp = null));
    return;
  } else
    s === 'add-task'
      ? ((l = { task: { type: 'task', text: r('New Task') }, target: n }),
        (a = {}))
      : s === 'edit-task'
        ? (s = 'show-editor')
        : s === 'convert-task'
          ? ((s = 'update-task'), (l = { task: { type: i } }), (i = void 0))
          : s === 'indent-task' && (i = i === 'add');
  typeof i < 'u' && (l = { mode: i, ...l }), (a = { ...a, ...l }), o(s, a);
}
function lr(t, e) {
  return t.some((n) => (n.data ? lr(n.data, e) : n.id === e));
}
const Gl = (t) => Xe(t),
  Kl = (t) => ar(t);
function jr(t, e, n) {
  Br(t, e), t.base_start && Br(t, e, !0), Yt(e, n);
}
function Yt(t, e, n, r) {
  t.unscheduled || (n && ql(t, r), Gr(t, e)), t.base_start && Gr(t, e, !0);
}
function Br(t, e, n = !1) {
  e.type = e.type || t.type;
  const [r, o, s] = rs(n);
  e.type !== 'milestone'
    ? ((t[o] && e[r]) || (e[r] = t[r]),
      e[r] && !(e[s] || e[o])
        ? ((e[o] = t[o] > e[r] ? t[o] : null), e[o] || (e[s] = 1))
        : e[o] && !(e[s] || e[r])
          ? ((e[r] = t[r] < e[o] ? t[r] : e[o]),
            e[r] === e[o] && ((e[s] = 1), delete e[o]))
          : e[s] && !(e[r] || e[o]) && (e[r] = t[r]))
    : (e[o] && delete e[o], t[o] && delete t[o]);
}
function Gr(t, e = 'day', n) {
  const [r, o, s] = rs(n);
  t.type === 'milestone'
    ? (t[s] = 0)
    : t[r] &&
      (t[s]
        ? t[o] || (t[o] = Gl(e)(t[r], t[s]))
        : t[o]
          ? (t[s] = Kl(e)(t[o], t[r]))
          : ((t[o] = t[r]), (t[s] = 0)));
}
function rs(t) {
  return t
    ? ['base_start', 'base_end', 'base_duration']
    : ['start', 'end', 'duration'];
}
function ql(t, e) {
  e === 'duration' && (t.end = null),
    t.start &&
      t.end &&
      (t.start >= t.end ? (t.end = null) : (t.duration = null)),
    t.base_start &&
      t.base_end &&
      (t.base_start >= t.base_end
        ? (t.base_end = null)
        : (t.base_duration = null));
}
class Ul extends Pi {
  in;
  _router;
  constructor(e) {
    super({ writable: e, async: !1 }),
      (this._router = new zi(
        super.setState.bind(this),
        [
          {
            in: ['tasks', 'start', 'end', 'scales', 'autoScale'],
            out: ['_start', '_end'],
            exec: (o) => {
              const {
                _end: s,
                _start: i,
                start: a,
                end: l,
                tasks: c,
                scales: u,
                autoScale: d,
              } = this.getState();
              if (!a || !l || d) {
                const h = _t(u).unit,
                  f = Al(a, l, d, h, c);
                (f._end != s || f._start != i) && this.setState(f, o);
              } else this.setState({ _start: a, _end: l }, o);
            },
          },
          {
            in: [
              '_start',
              '_end',
              'cellWidth',
              'scaleHeight',
              'scales',
              'lengthUnit',
            ],
            out: ['_scales'],
            exec: (o) => {
              const s = this.getState();
              let { lengthUnit: i } = s;
              const {
                  _start: a,
                  _end: l,
                  cellWidth: c,
                  scaleHeight: u,
                  scales: d,
                } = s,
                h = _t(d).unit;
              Ml(h, i) || (i = h);
              const f = Ll(a, l, i, c, u, d);
              this.setState({ _scales: f }, o);
            },
          },
          {
            in: ['_scales', 'tasks', 'cellHeight', 'baselines'],
            out: ['_tasks'],
            exec: (o) => {
              const {
                  cellWidth: s,
                  cellHeight: i,
                  tasks: a,
                  _scales: l,
                  baselines: c,
                } = this.getState(),
                u = a.toArray().map((d, h) => yl(d, h, s, i, l, c));
              this.setState({ _tasks: u }, o);
            },
          },
          {
            in: ['_tasks', 'links', 'cellHeight'],
            out: ['_links'],
            exec: (o) => {
              const {
                  tasks: s,
                  links: i,
                  cellHeight: a,
                  baselines: l,
                } = this.getState(),
                c = i
                  .map((u) => {
                    const d = s.byId(u.source),
                      h = s.byId(u.target);
                    return Ol(u, d, h, a, l);
                  })
                  .filter((u) => u !== null);
              this.setState({ _links: c }, o);
            },
          },
          {
            in: ['tasks', 'activeTask'],
            out: ['_activeTask'],
            exec: (o) => {
              const { tasks: s, activeTask: i } = this.getState();
              this.setState({ _activeTask: s.byId(i) || null }, o);
            },
          },
          {
            in: ['tasks', 'selected'],
            out: ['_selected'],
            exec: (o) => {
              const { tasks: s, selected: i } = this.getState(),
                a = i.map((l) => s.byId(l)).filter((l) => !!l);
              this.setState({ _selected: a }, o);
            },
          },
          {
            in: ['start', 'end'],
            out: ['cellWidth'],
            exec: (o) => {
              const { _cellWidth: s, cellWidth: i } = this.getState();
              s != i && this.setState({ cellWidth: s }, o);
            },
          },
          {
            in: ['markers', '_scales', 'cellWidth'],
            out: ['_markers'],
            exec: (o) => {
              const { markers: s, _scales: i, cellWidth: a } = this.getState(),
                { start: l, diff: c } = i,
                u = s.map((d) => ((d.left = c(d.start, l) * a), d));
              this.setState({ _markers: u }, o);
            },
          },
        ],
        {
          tasks: (o) => new vl(o),
          links: (o) => new Lr(o),
          columns: (o) => Yl(o),
        },
      ));
    const n = (this.in = new Fi());
    n.on('show-editor', ({ id: o }) => {
      this.setStateAsync({ activeTask: o });
    }),
      n.on('select-task', ({ id: o, toggle: s, range: i, show: a }) => {
        const { selected: l, _tasks: c, activeTask: u } = this.getState();
        let d = !1,
          h;
        if (l.length && (s || i)) {
          const g = [...l];
          if (i) {
            const m = g[g.length - 1],
              x = c.findIndex((S) => S.id == m),
              w = c.findIndex((S) => S.id == o),
              y = Math.min(x, w),
              b = Math.max(x, w) + 1,
              v = c.slice(y, b).map((S) => S.id);
            x > w && v.reverse(),
              v.forEach((S) => {
                g.includes(S) || g.push(S);
              });
          } else if (s) {
            const m = g.findIndex((x) => x == o);
            m === -1 ? g.push(o) : ((d = !0), g.splice(m, 1));
          }
          h = g;
        } else h = [o];
        const f = { selected: h };
        a && h.length && (f._scrollTask = { id: h[0], mode: a }),
          this.setStateAsync(f),
          !d && u && u != o && n.exec('show-editor', { id: o });
      }),
      n.on('delete-link', ({ id: o }) => {
        const { links: s } = this.getState();
        s.remove(o), this.setStateAsync({ links: s });
      }),
      n.on('update-link', (o) => {
        const { links: s } = this.getState(),
          { id: i, link: a } = o;
        s.update(i, a), this.setStateAsync({ links: s }), (o.link = s.byId(i));
      }),
      n.on('add-link', (o) => {
        const { link: s } = o,
          { links: i } = this.getState();
        !s.source ||
          !s.target ||
          (s.type || (s.type = 'e2s'),
          (s.id = s.id || To()),
          i.add(s),
          this.setStateAsync({ links: i }),
          (o.id = s.id),
          (o.link = i.byId(s.id)));
      });
    let r = null;
    n.on('move-task', (o) => {
      const { tasks: s } = this.getState();
      let { mode: i, target: a } = o;
      const { id: l, inProgress: c } = o,
        u = s.byId(l);
      if (
        (typeof c > 'u'
          ? (o.source = u.parent)
          : (o.source = r = r ?? u.parent),
        c === !1)
      ) {
        s.update(u.id, { $reorder: !1 }),
          this.setState({ tasks: s }),
          (r = null);
        return;
      }
      if (a === l || s.contains(l, a)) {
        o.skipProvider = !0;
        return;
      }
      if (i === 'up' || i === 'down') {
        const d = s.getBranch(l);
        let h = s.getIndexById(l);
        if (i === 'up') {
          const f = u.parent === 0;
          if (h === 0 && f) {
            o.skipProvider = !0;
            return;
          }
          (h -= 1), (i = 'before');
        } else if (i === 'down') {
          const f = h === d.length - 1,
            g = u.parent === 0;
          if (f && g) {
            o.skipProvider = !0;
            return;
          }
          (h += 1), (i = 'after');
        }
        if (((a = (d[h] && d[h].id) || u.parent), a)) {
          const f = s.getBranch(a);
          let g = s.getIndexById(a),
            m = f[g];
          if (m.data) {
            if (i === 'before') {
              if (m.parent === u.parent) {
                for (; m.data; )
                  m.open || n.exec('open-task', { id: m.id, mode: !0 }),
                    (m = m.data[m.data.length - 1]);
                a = m.id;
              }
            } else if (i === 'after') {
              let y;
              m.parent === u.parent
                ? ((y = m), (m = m.data[0]), (a = m.id), (i = 'before'))
                : f.length - 1 !== g &&
                  ((y = m),
                  (g += 1),
                  (m = f[g]),
                  u.$level > m.$level && m.data
                    ? ((y = m), (m = m.data[0]), (a = m.id), (i = 'before'))
                    : (a = m.id)),
                y && !y.open && n.exec('open-task', { id: y.id, mode: !0 });
            }
          }
          const x = s.getSummaryId(u.id);
          s.move(l, i, a);
          const w = s.getSummaryId(l);
          x != w &&
            (x && this.resetSummaryDates(x, 'move-task'),
            w && this.resetSummaryDates(w, 'move-task'));
        }
      } else {
        const d = s.byId(a);
        let h = d,
          f = !1;
        for (; h.$level > u.$level; )
          (h = s.byId(h.parent)), h.id === l && (f = !0);
        if (f) return;
        const g = s.getSummaryId(u.id);
        if ((s.move(l, i, a), i == 'child')) {
          let x = d;
          for (; x.id !== 0 && !x.open; )
            n.exec('open-task', { id: x.id, mode: !0 }), (x = s.byId(x.parent));
        }
        const m = s.getSummaryId(l);
        g != m &&
          (g && this.resetSummaryDates(g, 'move-task'),
          m && this.resetSummaryDates(m, 'move-task'));
      }
      c ? this.setState({ tasks: s }) : this.setStateAsync({ tasks: s }),
        (o.target = a),
        (o.mode = i);
    }),
      n.on('drag-task', (o) => {
        const { id: s, width: i, left: a, top: l, inProgress: c } = o,
          u = this.getState(),
          { tasks: d, _tasks: h, _selected: f, _scales: g, cellWidth: m } = u,
          x = { _tasks: h, _selected: f },
          w = d.byId(s);
        typeof i < 'u' && ((w.$w = i), Fn(d, w, g, m)),
          typeof a < 'u' &&
            (w.type === 'summary' && qo(w, a - w.$x),
            (w.$x = a),
            Fn(d, w, g, m)),
          typeof l < 'u' && ((w.$y = l + 4), (w.$reorder = c)),
          typeof i < 'u' && (w.$w = i),
          typeof a < 'u' && (w.$x = a),
          typeof l < 'u' && ((w.$y = l + 4), (w.$reorder = c)),
          this.setState(x);
      }),
      n.on('update-task', (o) => {
        const { id: s, task: i, eventSource: a } = o;
        let l = o.diff;
        const { tasks: c, _scales: u, durationUnit: d } = this.getState(),
          h = c.byId(s);
        if (
          a === 'add-task' ||
          a === 'copy-task' ||
          a === 'move-task' ||
          a === 'update-task' ||
          a === 'delete-task'
        ) {
          jr(h, i, d), c.update(s, i);
          return;
        }
        const f = u.lengthUnit,
          g = Xe(f),
          m = ar(f);
        if (
          (l &&
            (i.start && (i.start = g(i.start, l)),
            i.end && (i.end = g(i.end, l))),
          i.start && i.end)
        ) {
          if (
            (!vt(i.start, h.start) || !vt(i.end, h.end)) &&
            h.type === 'summary' &&
            (!i.type || i.type === 'summary') &&
            h.data?.length
          ) {
            if (!l && ((l = m(i.start, h.start)), m(i.end, h.end) !== l))
              return;
            this.moveSummaryKids(h, (w) => g(w, l), 'update-task');
          }
        } else if (
          h.type == 'summary' &&
          ((i.start && !i.end) || (i.end && !i.start) || i.duration)
        )
          return;
        jr(h, i, d),
          c.update(s, i),
          i.type === 'summary' &&
            h.type !== 'summary' &&
            this.resetSummaryDates(s, 'update-task');
        const x = c.getSummaryId(s);
        x && this.resetSummaryDates(x, 'update-task'),
          this.setStateAsync({ tasks: c }),
          (o.task = c.byId(s));
      }),
      n.on('add-task', (o) => {
        const {
            tasks: s,
            _scales: i,
            baselines: a,
            unscheduledTasks: l,
            durationUnit: c,
          } = this.getState(),
          { target: u, mode: d, task: h, show: f } = o;
        h.unscheduled = l;
        let g = -1,
          m,
          x;
        if (
          (u
            ? ((x = s.byId(u)),
              d == 'child'
                ? ((m = x), (h.parent = m.id))
                : (x.parent !== null &&
                    ((m = s.byId(x.parent)), (h.parent = m.id)),
                  (g = s.getIndexById(u)),
                  d == 'after' && (g += 1)))
            : h.parent && (m = s.byId(h.parent)),
          !h.start)
        ) {
          if (m?.start) h.start = new Date(m.start.valueOf());
          else if (x) h.start = new Date(x.start.valueOf());
          else {
            const b = s.getBranch(0);
            let v;
            if (b?.length) {
              const S = b[b.length - 1];
              if (!S.$skip) {
                const k = new Date(S.start.valueOf());
                i.start <= k && (v = k);
              }
            }
            h.start = v || Xe(c)(i.start, 1);
          }
          (h.duration = 1),
            a && ((h.base_start = h.start), (h.base_duration = h.duration));
        }
        Yt(h, c);
        const w = s.add(h, g);
        if (m)
          for (; m && m.id; )
            n.exec('open-task', { id: m.id, mode: !0 }), (m = s.byId(m.parent));
        o.id = w.id;
        const y = s.getSummaryId(w.id);
        y && this.resetSummaryDates(y, 'add-task'),
          this.setStateAsync({ tasks: s }),
          n.exec('select-task', { id: w.id, show: f || !1 }),
          (o.id = w.id),
          (o.task = w);
      }),
      n.on('delete-task', (o) => {
        const { id: s } = o,
          { tasks: i, links: a, selected: l } = this.getState();
        o.source = i.byId(s).parent;
        const c = i.getSummaryId(s),
          u = [s];
        i.eachChild((h) => u.push(h.id), s),
          a.filter((h) => !(u.includes(h.source) || u.includes(h.target)));
        const d = { tasks: i, links: a };
        l.includes(s) && (d.selected = l.filter((h) => h !== s)),
          i.remove(s),
          c && this.resetSummaryDates(c, 'delete-task'),
          this.setStateAsync(d);
      }),
      n.on('indent-task', ({ id: o, mode: s }) => {
        const { tasks: i } = this.getState();
        if (s) {
          const a = i.getBranch(o)[i.getIndexById(o) - 1];
          a && n.exec('move-task', { id: o, mode: 'child', target: a.id });
        } else {
          const a = i.byId(o),
            l = i.byId(a.parent);
          l &&
            l.parent !== null &&
            n.exec('move-task', { id: o, mode: 'after', target: a.parent });
        }
      }),
      n.on('copy-task', (o) => {
        const { id: s, target: i, mode: a, eventSource: l } = o;
        if (l === 'copy-task') return;
        const { tasks: c, links: u } = this.getState();
        if (c.contains(s, i)) {
          o.skipProvider = !0;
          return;
        }
        const d = c.getSummaryId(s),
          h = c.getSummaryId(i);
        let f = c.getIndexById(i);
        a == 'before' && (f -= 1);
        const g = c.byId(s),
          m = c.copy(g, c.byId(i).parent, f + 1);
        (o.source = o.id),
          (o.id = m[0][1]),
          g.lazy && (o.lazy = !0),
          d != h && h && this.resetSummaryDates(h, 'copy-task');
        let x = [];
        for (let w = 1; w < m.length; w++) {
          const [y, b] = m[w];
          u.forEach((v) => {
            if (v.source === y) {
              const S = { ...v };
              delete S.target, x.push({ ...S, source: b });
            } else if (v.target === y) {
              const S = { ...v };
              delete S.source, x.push({ ...S, target: b });
            }
          });
        }
        x = x.reduce((w, y) => {
          const b = w.findIndex((v) => v.id === y.id);
          return b > -1 ? (w[b] = { ...w[b], ...y }) : w.push(y), w;
        }, []);
        for (let w = 1; w < m.length; w++) {
          const [y, b] = m[w],
            v = c.byId(b);
          n.exec('copy-task', {
            source: y,
            id: b,
            lazy: !!v.lazy,
            eventSource: 'copy-task',
            target: v.parent,
            mode: 'child',
          });
        }
        x.forEach((w) => {
          n.exec('add-link', {
            link: { source: w.source, target: w.target, type: w.type },
          });
        }),
          this.setStateAsync({ tasks: c });
      }),
      n.on('open-task', ({ id: o, mode: s }) => {
        const { tasks: i } = this.getState(),
          a = i.byId(o);
        a.lazy
          ? n.exec('request-data', { id: a.id })
          : (i.toArray().forEach((l) => (l.$y = 0)),
            i.update(o, { open: s }),
            this.setState({ tasks: i }));
      }),
      n.on('scroll-chart', ({ left: o, top: s }) => {
        if (!isNaN(o)) {
          const i = this.calcScaleDate(o);
          this.setState({ scrollLeft: o, _scaleDate: i });
        }
        isNaN(s) || this.setState({ scrollTop: s });
      }),
      n.on('render-data', (o) => {
        this.setState({ area: o });
      }),
      n.on('provide-data', (o) => {
        const { tasks: s, links: i } = this.getState(),
          a = s.byId(o.id);
        a.lazy ? ((a.lazy = !1), (a.open = !0)) : (a.data = []),
          s.parse(o.data.tasks, o.id),
          this.setStateAsync({
            tasks: s,
            links: new Lr(i.map((l) => l).concat(o.data.links)),
          });
      }),
      n.on('zoom-scale', ({ dir: o, offset: s }) => {
        const {
            zoom: i,
            cellWidth: a,
            _cellWidth: l,
            scrollLeft: c,
          } = this.getState(),
          u = s + c,
          d = this.calcScaleDate(u);
        let h = a;
        o < 0 && (h = l || a);
        const f = h + o * 50,
          g = i.levels[i.level],
          m = o < 0 && a > g.maxCellWidth;
        if (f < g.minCellWidth || f > g.maxCellWidth || m) {
          if (!this.changeScale(i, o)) return;
        } else this.setState({ cellWidth: f, _cellWidth: f });
        const { _scales: x, _start: w, cellWidth: y } = this.getState(),
          b = et(x.minUnit, w),
          v = x.diff(d, b, 'hour');
        typeof s > 'u' && (s = y);
        let S = Math.round(v * y) - s;
        S < 0 && (S = 0),
          this.setState({ scrollLeft: S, _scaleDate: d, _zoomOffset: s });
      }),
      n.on('expand-scale', ({ minWidth: o }) => {
        const {
            _start: s,
            _scales: i,
            start: a,
            end: l,
            _end: c,
            cellWidth: u,
            _scaleDate: d,
            _zoomOffset: h,
          } = this.getState(),
          f = Xe(i.minUnit);
        let g = i.width;
        if (a && l) {
          if (g < o && g) {
            const b = o / g;
            this.setState({ cellWidth: u * b });
          }
          return !0;
        }
        let m = 0;
        for (; g < o; ) (g += u), m++;
        const x = m ? (l ? -m : -1) : 0,
          w = a || f(s, x);
        let y = 0;
        if (d) {
          const b = i.diff(d, w, 'hour');
          y = Math.max(0, Math.round(b * u) - (h || 0));
        }
        this.setState({ _start: w, _end: l || f(c, m), scrollLeft: y });
      }),
      n.on('sort-tasks', ({ key: o, order: s, add: i }) => {
        const a = this.getState(),
          { tasks: l } = a;
        let c = a._sort;
        const u = { key: o, order: s };
        let d = c?.length || 0;
        d && i
          ? (c.forEach((h, f) => {
              h.key === o && (d = f);
            }),
            (c[d] = u))
          : (c = [u]),
          l.sort(c),
          this.setState({ _sort: c, tasks: l });
      }),
      n.on('hotkey', ({ key: o, event: s, eventSource: i }) => {
        switch (o) {
          case 'arrowup':
          case 'arrowdown': {
            const { selected: a, _tasks: l } = this.getState();
            s.preventDefault();
            const c = a.length;
            let u;
            if (
              (o === 'arrowup'
                ? (u = c ? this.getPrevRow(a[c - 1])?.id : l[l.length - 1]?.id)
                : (u = c ? this.getNextRow(a[c - 1])?.id : l[0]?.id),
              u)
            ) {
              const d = i === 'chart' ? 'xy' : !0;
              this.in.exec('select-task', { id: u, show: d });
            }
            break;
          }
          case 'ctrl+c': {
            bt(this, 'copy-task', null, null);
            break;
          }
          case 'ctrl+x': {
            bt(this, 'cut-task', null, null);
            break;
          }
          case 'ctrl+v': {
            bt(this, 'paste-task', null, null);
            break;
          }
          case 'ctrl+d':
          case 'backspace': {
            s.preventDefault(), bt(this, 'delete-task', null, null);
            break;
          }
        }
      });
  }
  init(e) {
    const n = this.getState().area
      ? {}
      : { scrollLeft: 0, scrollTop: 0, area: { from: 0, start: 0, end: 0 } };
    if (
      (e.cellWidth && (e._cellWidth = e.cellWidth),
      (e._sort = null),
      jl() && ((e.unscheduledTasks = !1), (e.baselines = !1), (e.markers = [])),
      Array.isArray(e.tasks) && e.tasks.forEach((r) => Yt(r, e.durationUnit)),
      this._router.init({
        _scrollTask: null,
        selected: [],
        markers: [],
        autoScale: !0,
        durationUnit: 'day',
        ...n,
        ...e,
      }),
      e.zoom)
    ) {
      const r = Il(e.zoom, e.scales, e.cellWidth);
      this.setState({
        zoom: r._zoom,
        cellWidth: r.cellWidth,
        _cellWidth: r.cellWidth,
        scales: r.scales,
      });
    }
  }
  setState(e, n) {
    return this._router.setState(e, n);
  }
  setStateAsync(e) {
    this._router.setStateAsync(e);
  }
  getTask(e) {
    const { tasks: n } = this.getState();
    return n.byId(e);
  }
  serialize() {
    const { tasks: e } = this.getState();
    return e.serialize();
  }
  changeScale(e, n) {
    const r = e.level + n,
      o = e.levels[r];
    if (o) {
      const { cellWidth: s, scales: i, _scales: a } = this.getState(),
        l = Wl(e, n, r, o, a.lengthUnit, i, s);
      return (l._cellWidth = l.cellWidth), this.setState(l), !0;
    }
    return !1;
  }
  isScheduled(e) {
    return this.getState().unscheduledTasks
      ? e.some((n) => !n.unscheduled || (n.data && this.isScheduled(n.data)))
      : !0;
  }
  resetSummaryDates(e, n) {
    const { tasks: r } = this.getState(),
      o = r.byId(e),
      s = o.data;
    if (s?.length && this.isScheduled(s)) {
      const i = ir({ ...o, start: void 0, end: void 0, duration: void 0 });
      if (!vt(o.start, i.start) || !vt(o.end, i.end)) {
        this.in.exec('update-task', { id: e, task: i, eventSource: n });
        const a = r.getSummaryId(e);
        a && this.resetSummaryDates(a, n);
      }
    }
  }
  moveSummaryKids(e, n, r) {
    const { tasks: o } = this.getState();
    e.data.forEach((s) => {
      const i = { ...o.byId(s.id), start: n(s.start) };
      i.type !== 'milestone' && (i.end = n(s.end)),
        delete i.id,
        this.in.exec('update-task', { id: s.id, task: i, eventSource: r }),
        s.data?.length && this.moveSummaryKids(s, n, r);
    });
  }
  calcScaleDate(e) {
    const { _scales: n, _start: r } = this.getState(),
      o = n.lengthUnit === 'day' ? n.lengthUnitWidth / 24 : n.lengthUnitWidth;
    return Xe('hour')(et(n.minUnit, r), Math.floor(e / o));
  }
  getNextRow(e) {
    const n = this.getState()._tasks,
      r = n.findIndex((o) => o.id == e);
    return n[r + 1];
  }
  getPrevRow(e) {
    const n = this.getState()._tasks,
      r = n.findIndex((o) => o.id == e);
    return n[r - 1];
  }
}
function Ql(t, e, n, r) {
  if (typeof document > 'u') return '';
  const o = document.createElement('canvas');
  {
    const s = Xl(o, t, e, 1, n);
    Jl(s, r, 0, t, 0, e);
  }
  return o.toDataURL();
}
function Xl(t, e, n, r, o) {
  t.setAttribute('width', (e * r).toString()),
    t.setAttribute('height', (n * r).toString());
  const s = t.getContext('2d');
  return s.translate(-0.5, -0.5), (s.strokeStyle = o), s;
}
function Jl(t, e, n, r, o, s) {
  t.beginPath(),
    t.moveTo(r, o),
    t.lineTo(r, s),
    e === 'full' && t.lineTo(n, s),
    t.stroke();
}
function cr(t) {
  return t.map((e) => {
    switch ((e.data && cr(e.data), e.id)) {
      case 'add-task:before':
      case 'move-task:up':
        e.check = (n, r) => !ec(n, r);
        break;
      case 'move-task:down':
        e.check = (n, r) => !tc(n, r);
        break;
      case 'indent-task:add':
        e.check = (n, r) => nc(n, r) !== n.parent;
        break;
      case 'indent-task:remove':
        e.check = (n) => !Zl(n);
        break;
    }
    return e;
  });
}
function Zl(t) {
  return t.parent === 0;
}
function ec(t, e) {
  return e[0]?.id === t.id;
}
function tc(t, e) {
  return e[e.length - 1]?.id === t.id;
}
function nc(t, e) {
  const n = e.findIndex((r) => r.id === t.id);
  return e[n - 1]?.id ?? t.parent;
}
const rc = (t) => (e) => e.type !== t,
  Bn = cr([
    {
      id: 'add-task',
      text: 'Add',
      icon: 'wxi-plus',
      data: [
        { id: 'add-task:child', text: 'Child task' },
        { id: 'add-task:before', text: 'Task above' },
        { id: 'add-task:after', text: 'Task below' },
      ],
    },
    { type: 'separator' },
    {
      id: 'convert-task',
      text: 'Convert to',
      icon: 'wxi-swap-horizontal',
      dataFactory: (t) => ({
        id: `convert-task:${t.id}`,
        text: `${t.label}`,
        check: rc(t.id),
      }),
    },
    { id: 'edit-task', text: 'Edit', icon: 'wxi-edit', subtext: 'Ctrl+E' },
    { id: 'cut-task', text: 'Cut', icon: 'wxi-content-cut', subtext: 'Ctrl+X' },
    {
      id: 'copy-task',
      text: 'Copy',
      icon: 'wxi-content-copy',
      subtext: 'Ctrl+C',
    },
    {
      id: 'paste-task',
      text: 'Paste',
      icon: 'wxi-content-paste',
      subtext: 'Ctrl+V',
    },
    {
      id: 'move-task',
      text: 'Move',
      icon: 'wxi-swap-vertical',
      data: [
        { id: 'move-task:up', text: 'Up' },
        { id: 'move-task:down', text: 'Down' },
      ],
    },
    { type: 'separator' },
    { id: 'indent-task:add', text: 'Indent', icon: 'wxi-indent' },
    { id: 'indent-task:remove', text: 'Outdent', icon: 'wxi-unindent' },
    { type: 'separator' },
    {
      id: 'delete-task',
      icon: 'wxi-delete',
      text: 'Delete',
      subtext: 'Ctrl+D / BS',
    },
  ]),
  Gn = cr([
    {
      id: 'add-task',
      comp: 'button',
      icon: 'wxi-plus',
      text: 'New task',
      type: 'primary',
    },
    {
      id: 'edit-task',
      comp: 'icon',
      icon: 'wxi-edit',
      menuText: 'Edit',
      text: 'Ctrl+E',
    },
    {
      id: 'delete-task',
      comp: 'icon',
      icon: 'wxi-delete',
      menuText: 'Delete',
      text: 'Ctrl+D, Backspace',
    },
    { comp: 'separator' },
    {
      id: 'move-task:up',
      comp: 'icon',
      icon: 'wxi-angle-up',
      menuText: 'Move up',
    },
    {
      id: 'move-task:down',
      comp: 'icon',
      icon: 'wxi-angle-down',
      menuText: 'Move down',
    },
    { comp: 'separator' },
    {
      id: 'copy-task',
      comp: 'icon',
      icon: 'wxi-content-copy',
      menuText: 'Copy',
      text: 'Ctrl+V',
    },
    {
      id: 'cut-task',
      comp: 'icon',
      icon: 'wxi-content-cut',
      menuText: 'Cut',
      text: 'Ctrl+X',
    },
    {
      id: 'paste-task',
      comp: 'icon',
      icon: 'wxi-content-paste',
      menuText: 'Paste',
      text: 'Ctrl+V',
    },
    { comp: 'separator' },
    {
      id: 'indent-task:add',
      comp: 'icon',
      icon: 'wxi-indent',
      menuText: 'Indent',
    },
    {
      id: 'indent-task:remove',
      comp: 'icon',
      icon: 'wxi-unindent',
      menuText: 'Outdent',
    },
  ]),
  os = [
    {
      key: 'text',
      comp: 'text',
      label: 'Name',
      config: { placeholder: 'Add task name' },
    },
    {
      key: 'details',
      comp: 'textarea',
      label: 'Description',
      config: { placeholder: 'Add description' },
    },
    { key: 'type', comp: 'select', label: 'Type' },
    { key: 'start', comp: 'date', label: 'Start date' },
    { key: 'end', comp: 'date', label: 'End date' },
    { key: 'duration', comp: 'counter', label: 'Duration', config: { min: 1 } },
    {
      key: 'unscheduled',
      comp: 'twostate',
      label: '',
      config: { value: !0, text: 'Unschedule', textActive: 'Schedule' },
    },
    {
      key: 'progress',
      comp: 'slider',
      label: 'Progress',
      config: { min: 1, max: 100 },
    },
    { key: 'links', comp: 'links', label: '' },
  ],
  ss = [
    { id: 'task', label: 'Task' },
    { id: 'summary', label: 'Summary task' },
    { id: 'milestone', label: 'Milestone' },
  ],
  it = jt(null);
/* @__PURE__ */ new Date().valueOf();
function oc(t, e) {
  if (Object.keys(t).length !== Object.keys(e).length) return !1;
  for (const n in e) {
    const r = t[n],
      o = e[n];
    if (!Ut(r, o)) return !1;
  }
  return !0;
}
function Ut(t, e) {
  if (
    typeof t == 'number' ||
    typeof t == 'string' ||
    typeof t == 'boolean' ||
    t === null
  )
    return t === e;
  if (
    typeof t != typeof e ||
    ((t === null || e === null) && t !== e) ||
    (t instanceof Date && e instanceof Date && t.getTime() !== e.getTime())
  )
    return !1;
  if (typeof t == 'object')
    if (Array.isArray(t) && Array.isArray(e)) {
      if (t.length !== e.length) return !1;
      for (let n = t.length - 1; n >= 0; n--) if (!Ut(t[n], e[n])) return !1;
      return !0;
    } else return oc(t, e);
  return t === e;
}
function Kn(t) {
  if (typeof t != 'object' || t === null) return t;
  if (t instanceof Date) return new Date(t);
  if (t instanceof Array) return t.map(Kn);
  const e = {};
  for (const n in t) e[n] = Kn(t[n]);
  return e;
}
var is = 2,
  sc = class {
    constructor(e) {
      e && ((this._writable = e.writable), (this._async = e.async)),
        (this._values = {}),
        (this._state = {});
    }
    setState(e, n = 0) {
      const r = {};
      return this._wrapProperties(e, this._state, this._values, '', r, n), r;
    }
    getState() {
      return this._values;
    }
    getReactive() {
      return this._state;
    }
    _wrapProperties(e, n, r, o, s, i) {
      for (const a in e) {
        const l = n[a],
          c = r[a],
          u = e[a];
        if (
          l &&
          ((c === u && typeof u != 'object') ||
            (u instanceof Date &&
              c instanceof Date &&
              c.getTime() === u.getTime()))
        )
          continue;
        const d = o + (o ? '.' : '') + a;
        l
          ? (l.__parse(u, d, s, i) && (r[a] = u),
            i & is ? (s[d] = l.__trigger) : l.__trigger())
          : (u && u.__reactive
              ? (n[a] = this._wrapNested(u, u, d, s))
              : (n[a] = this._wrapWritable(u)),
            (r[a] = u)),
          (s[d] = s[d] || null);
      }
    }
    _wrapNested(e, n, r, o) {
      const s = this._wrapWritable(e);
      return (
        this._wrapProperties(e, s, n, r, o, 0),
        (s.__parse = (i, a, l, c) => (
          this._wrapProperties(i, s, n, a, l, c), !1
        )),
        s
      );
    }
    _wrapWritable(e) {
      const n = [],
        r = function () {
          for (let o = 0; o < n.length; o++) n[o](e);
        };
      return {
        subscribe: (o) => (
          n.push(o),
          this._async ? setTimeout(o, 1, e) : o(e),
          () => {
            const s = n.indexOf(o);
            s >= 0 && n.splice(s, 1);
          }
        ),
        __trigger: () => {
          n.length && (this._async ? setTimeout(r, 1) : r());
        },
        __parse: function (o) {
          return (e = o), !0;
        },
      };
    }
  },
  ic = class {
    constructor(t, e, n, r) {
      typeof t == 'function'
        ? (this._setter = t)
        : (this._setter = t.setState.bind(t)),
        (this._routes = e),
        (this._parsers = n),
        (this._prev = {}),
        (this._triggers = /* @__PURE__ */ new Map()),
        (this._sources = /* @__PURE__ */ new Map()),
        this._routes.forEach((o) => {
          o.in.forEach((s) => {
            const i = this._triggers.get(s) || [];
            i.push(o), this._triggers.set(s, i);
          }),
            o.out.forEach((s) => {
              const i = this._sources.get(s) || {};
              o.in.forEach((a) => (i[a] = !0)), this._sources.set(s, i);
            });
        }),
        this._routes.forEach((o) => {
          o.length = Math.max(...o.in.map((s) => as(s, this._sources, 1)));
        }),
        (this._bus = r);
    }
    init(t) {
      const e = {};
      for (const n in t)
        if (this._prev[n] !== t[n]) {
          const r = this._parsers[n];
          e[n] = r ? r(t[n]) : t[n];
        }
      (this._prev = this._prev ? { ...this._prev, ...t } : { ...t }),
        this.setState(e),
        this._bus && this._bus.exec('init-state', e);
    }
    setStateAsync(t) {
      const e = this._setter(t, is);
      return (
        this._async
          ? Object.assign(this._async.signals, e)
          : (this._async = {
              signals: e,
              timer: setTimeout(this._applyState.bind(this), 1),
            }),
        e
      );
    }
    _applyState() {
      const t = this._async;
      if (t) {
        (this._async = null), this._triggerUpdates(t.signals, []);
        for (const e in t.signals) {
          const n = t.signals[e];
          n && n();
        }
      }
    }
    setState(t, e = []) {
      const n = this._setter(t);
      return this._triggerUpdates(n, e), n;
    }
    _triggerUpdates(t, e) {
      const n = Object.keys(t),
        r = !e.length;
      e = e || [];
      for (let o = 0; o < n.length; o++) {
        const s = n[o],
          i = this._triggers.get(s);
        i &&
          i.forEach((a) => {
            e.indexOf(a) == -1 && e.push(a);
          });
      }
      r && this._execNext(e);
    }
    _execNext(t) {
      for (; t.length; ) {
        t.sort((n, r) => (n.length < r.length ? 1 : -1));
        const e = t[t.length - 1];
        t.splice(t.length - 1), e.exec(t);
      }
    }
  };
function as(t, e, n) {
  const r = e.get(t);
  if (!r) return n;
  const o = Object.keys(r).map((s) => as(s, e, n + 1));
  return Math.max(...o);
}
var ac = class {
  constructor() {
    (this._nextHandler = null),
      (this._handlers = {}),
      (this._tag = /* @__PURE__ */ new WeakMap()),
      (this.exec = this.exec.bind(this));
  }
  on(e, n, r) {
    let o = this._handlers[e];
    o
      ? r && r.intercept
        ? o.unshift(n)
        : o.push(n)
      : (o = this._handlers[e] = [n]),
      r && r.tag && this._tag.set(n, r.tag);
  }
  intercept(e, n, r) {
    this.on(e, n, { ...r, intercept: !0 });
  }
  detach(e) {
    for (const n in this._handlers) {
      const r = this._handlers[n];
      for (let o = r.length - 1; o >= 0; o--)
        this._tag.get(r[o]) === e && r.splice(o, 1);
    }
  }
  async exec(e, n) {
    const r = this._handlers[e];
    if (r)
      for (let o = 0; o < r.length; o++) {
        const s = r[o](n);
        if (s === !1 || (s && s.then && (await s) === !1)) return;
      }
    return this._nextHandler && (await this._nextHandler.exec(e, n)), n;
  }
  setNext(e) {
    return (this._nextHandler = e);
  }
};
function lc(t) {
  return (e) => e[t];
}
function cc(t) {
  return (e, n) => (e[t] = n);
}
function ft(t, e) {
  return (e.getter || lc(e.id))(t);
}
function Kr(t, e, n) {
  return (e.setter || cc(e.id))(t, n);
}
function qr(t, e) {
  const n = document.createElement('a');
  (n.href = URL.createObjectURL(t)),
    (n.download = e),
    document.body.appendChild(n),
    n.click(),
    document.body.removeChild(n);
}
function Dt(t, e) {
  let n = ft(t, e) ?? '';
  return (
    e.template && (n = e.template(n, t, e)),
    e.optionsMap &&
      (Array.isArray(n)
        ? (n = n.map((r) => e.optionsMap.get(r)))
        : (n = e.optionsMap.get(n))),
    typeof n > 'u' ? '' : n + ''
  );
}
function uc(t, e) {
  const n = /\n|"|;|,/;
  let r = '';
  const o =
      e.rows ||
      `
`,
    s = e.cols || '	',
    i = t._columns,
    a = t.flatData;
  e.header !== !1 && i[0].header && (r = Ur('header', i, r, s, o));
  for (let l = 0; l < a.length; l++) {
    const c = [];
    for (let u = 0; u < i.length; u++) {
      let d = Dt(a[l], i[u]);
      n.test(d) && (d = '"' + d.replace(/"/g, '""') + '"'), c.push(d);
    }
    r += (r ? o : '') + c.join(s);
  }
  return e.footer !== !1 && i[0].footer && (r = Ur('footer', i, r, s, o)), r;
}
function Ur(t, e, n, r, o) {
  const s = /\n|"|;|,/;
  for (let i = 0; i < e[0][t].length; i++) {
    const a = [];
    for (let l = 0; l < e.length; l++) {
      let c = (e[l][t][i].text || '') + '';
      s.test(c) && (c = '"' + c.replace(/"/g, '""') + '"'), a.push(c);
    }
    n += (n ? o : '') + a.join(r);
  }
  return n;
}
function dc(t, e, n) {
  const r = [],
    o = [],
    s = [];
  let i = [];
  const a = t._columns,
    l = t.flatData,
    c = t._sizes;
  for (const d of a) s.push({ width: d.flexgrow ? c.columnWidth : d.width });
  let u = 0;
  e.header !== !1 &&
    a[0].header &&
    (Qr('header', a, r, o, u, e, n),
    (i = i.concat(c.headerRowHeights.map((d) => ({ height: d })))),
    (u += a[0].header.length));
  for (let d = 0; d < l.length; d++) {
    const h = [];
    for (let f = 0; f < a.length; f++) {
      const g = l[d],
        m = a[f],
        x = ft(g, m) ?? '';
      let w = Dt(g, m),
        y;
      e.cellStyle && (y = e.cellStyle(x, g, m)),
        e.cellTemplate && (w = e.cellTemplate(x, g, m) ?? w);
      const b = ls(w, 2, y, n);
      h.push(b);
    }
    r.push(h), i.push({ height: c.rowHeight });
  }
  return (
    (u += l.length),
    e.footer !== !1 &&
      a[0].footer &&
      (Qr('footer', a, r, o, u, e, n),
      (i = i.concat(c.footerRowHeights.map((d) => ({ height: d }))))),
    { cells: r, merged: o, rowSizes: i, colSizes: s, styles: n }
  );
}
function Qr(t, e, n, r, o, s, i) {
  for (let a = 0; a < e[0][t].length; a++) {
    const l = [];
    for (let c = 0; c < e.length; c++) {
      const u = e[c][t][a],
        d = u.colspan ? u.colspan - 1 : 0,
        h = u.rowspan ? u.rowspan - 1 : 0;
      (d || h) &&
        r.push({
          from: { row: a + o, column: c },
          to: { row: a + o + h, column: c + d },
        });
      let f = u.text ?? '',
        g;
      s.headerCellStyle && (g = s.headerCellStyle(f, u, e[c], t)),
        s.headerCellTemplate && (f = s.headerCellTemplate(f, u, e[c], t) ?? f);
      let m;
      t == 'header'
        ? a == e[0][t].length - 1
          ? (m = 1)
          : (m = 0)
        : a
          ? (m = 4)
          : (m = 3);
      const x = ls(f, m, g, i);
      l.push(x);
    }
    n.push(l);
  }
}
function ls(t, e, n, r) {
  let o = e;
  if (
    (t &&
      t instanceof Date &&
      ((t = fc(t)), (n = n || {}), (n.format = n.format || 'dd/mm/yyyy')),
    n)
  ) {
    n = { ...r[e], ...n };
    const s = r.findIndex((i) => Ut(i, n));
    s < 0 ? (r.push(n), (o = r.length - 1)) : (o = s);
  }
  return { v: t + '', s: o };
}
function hc(t) {
  const e = {
      material: '#000000',
      willow: '#000000',
      'willow-dark': '#ffffff',
    },
    n = { material: 'none', willow: 'none', 'willow-dark': '#2a2b2d' },
    r = { material: '#fafafb', willow: '#f2f3f7', 'willow-dark': '#20262b' },
    o = {
      material: '0.5px solid #dfdfdf',
      willow: '0.5px solid #e6e6e6',
      'willow-dark': '0.5px solid #384047',
    },
    s = { material: '#dfdfdf', willow: '#e6e6e6', 'willow-dark': '#384047' },
    i = e[t],
    a = '0.5px solid ' + s[t],
    l = { verticalAlign: 'center', align: 'left' },
    c = {
      fontWeight: 'bold',
      color: i,
      background: r[t],
      ...l,
      borderBottom: a,
      borderRight: a,
    };
  return {
    cell: {
      color: i,
      background: n[t],
      borderBottom: o[t],
      borderRight: o[t],
      ...l,
    },
    header: { ...c },
    footer: { ...c },
  };
}
function fc(t) {
  return t
    ? 25569 + (t.getTime() - t.getTimezoneOffset() * 6e4) / (86400 * 1e3)
    : null;
}
const mc = 'portrait',
  pc = 100,
  gc = 'a4',
  wc = {
    a3: { width: 11.7, height: 16.5 },
    a4: { width: 8.27, height: 11.7 },
    letter: { width: 8.5, height: 11 },
  };
function xc(t, e) {
  const n = [];
  let r = [],
    o = 0;
  const s = t.filter((a) => !a.hidden),
    i = yc(e);
  return (
    s.forEach((a, l) => {
      o + a.width <= i
        ? ((o += a.width), r.push(a))
        : (r.length && n.push(r), (r = [a]), (o = a.width)),
        l === s.length - 1 && r.length && n.push(r);
    }),
    n
  );
}
function Xr(t, e, n) {
  const r = [];
  return (
    t.forEach((o, s) => {
      const i = o[e];
      for (let a = 0; a < n.length; a++) {
        r[a] || (r[a] = []);
        const l = { ...i[a] };
        if (r[a][s] !== null) {
          if (!s && !l.rowspan && !l.colspan) {
            let c = 1,
              u = t[s + c][e][a],
              d = l.width;
            for (; !u.rowspan && !u.colspan; )
              c++, (u = t[s + c][e][a]), (d += u.width);
            (l.colspan = c), (l.width = d), (l.height = n[a]);
          }
          if ((r[a].push(l), !l.collapsed && l.colspan > 1)) {
            let c = l.colspan - 1;
            if (l.colspan + s > t.length) {
              const u = l.colspan - (l.colspan + s - t.length);
              (l.colspan = u),
                (l.width = t
                  .slice(s, s + c + 1)
                  .reduce((d, h) => d + h.width, 0)),
                u > 1 && (c = u - 1);
            }
            for (let u = 0; u < c; u++) r[a].push(null);
          }
          if (l.rowspan > 1) {
            const c = l.rowspan;
            for (let u = 1; u < c; u++)
              r[a + u] || (r[a + u] = []), r[a + u].push(null);
          }
        }
      }
      if (o.collapsed)
        for (let a = 0; a < r.length; a++) {
          const l = r[a],
            c = l[s];
          if (c && c.collapsed) {
            if (((l[s] = null), !a)) break;
          } else {
            const u = c || l.findLast((d) => d?.colspan >= 1);
            u && ((u.colspan = u.colspan - 1), (u.width = u.width - o.width));
          }
        }
    }),
    r.map((o) => o.filter((s) => s && s.colspan !== 0))
  );
}
function yc(t) {
  const { mode: e, ppi: n, paper: r } = t,
    { width: o, height: s } = wc[r];
  return vc(e === 'portrait' ? o : s, n);
}
function vc(t, e) {
  return t * e;
}
function bc(t = {}) {
  const { mode: e, ppi: n, paper: r } = t;
  return { mode: e || mc, ppi: n || pc, paper: r || gc };
}
function cs(t, e) {
  return t.flexgrow
    ? `min-width:${e}px;width:auto`
    : `width:${t.width}px; max-width:${t.width}px; height:${t.height}px`;
}
function kc(t, e, n) {
  let r = t[n.id];
  if (n.filter.type === 'richselect' && r) {
    const o =
      n.filter.config?.options || e.find(({ id: s }) => s == n.id).options;
    o && (r = o.find(({ id: s }) => s == r).label);
  }
  return r ?? '';
}
const Jr = ['resize-column', 'hide-column', 'update-cell'],
  Sc = ['delete-row', 'update-row', 'update-cell'],
  $c = ['move-item'],
  Cc = ['resize-column', 'move-item'];
class _c {
  undo = [];
  redo = [];
  progress = {};
  in;
  getState;
  setState;
  _previousValues = {};
  constructor(e, n, r) {
    (this.in = e),
      (this.getState = n),
      (this.setState = r),
      this.setHandlers(),
      this.resetStateHistory();
  }
  getHandlers() {
    return {
      'add-row': {
        handler: (e) => ({
          action: 'delete-row',
          data: { id: e.id },
          source: { action: 'add-row', data: e },
        }),
      },
      'delete-row': {
        handler: (e) => {
          const { id: n } = e,
            { data: r } = this.getPrev(),
            o = r.findIndex((s) => s.id == n);
          return {
            action: 'add-row',
            data: {
              id: n,
              row: r[o],
              before: o < r.length - 1 ? r[o + 1].id : void 0,
            },
            source: { action: 'delete-row', data: e },
          };
        },
      },
      'update-cell': {
        handler: (e) => {
          const { id: n, column: r } = e,
            o = this.getRow(n),
            s = this.getColumn(r),
            i = ft(o, s);
          return Ut(i, e.value)
            ? null
            : {
                action: 'update-cell',
                data: { id: n, column: r, value: i },
                source: { action: 'update-cell', data: e },
              };
        },
      },
      'update-row': {
        handler: (e) => {
          const { id: n } = e,
            r = this.getRow(n);
          return {
            action: 'update-row',
            data: { id: n, row: r },
            source: { action: 'update-row', data: e },
          };
        },
      },
      'resize-column': {
        handler: (e) => {
          const { id: n, width: r } = e,
            o = this.getColumn(n),
            { _sizes: s } = this.getState();
          return {
            action: 'resize-column',
            data: { id: n, width: o.width ?? s.columnWidth },
            source: { action: 'resize-column', data: { id: n, width: r } },
          };
        },
      },
      'hide-column': {
        handler: (e) => {
          const { id: n } = e,
            r = this.getColumn(n);
          return {
            action: 'hide-column',
            data: { id: n, mode: r.hidden },
            source: { action: 'hide-column', data: e },
          };
        },
      },
      'collapse-column': {
        handler: (e) => {
          const { id: n, row: r, mode: o } = e;
          return {
            action: 'collapse-column',
            data: { id: n, row: r, mode: typeof o == 'boolean' ? !o : o },
            source: { action: 'collapse-column', data: e },
          };
        },
      },
      'move-item': {
        handler: (e) => {
          const { id: n, target: r, mode: o } = e,
            { flatData: s } = this.getPrev(),
            i = s.findIndex((a) => a.id == n);
          return {
            action: 'move-item',
            data: {
              id: n,
              target: s[i + (i ? -1 : 1)].id,
              mode: i ? 'after' : 'before',
            },
            source: {
              action: 'move-item',
              data: { id: n, target: r, mode: o },
            },
          };
        },
      },
      'open-row': {
        handler: (e) => {
          const { id: n, nested: r } = e;
          return {
            action: 'close-row',
            data: { id: n, nested: r },
            source: { action: 'open-row', data: e },
          };
        },
      },
      'close-row': {
        handler: (e) => {
          const { id: n, nested: r } = e;
          return {
            action: 'open-row',
            data: { id: n, nested: r },
            source: { action: 'close-row', data: e },
          };
        },
      },
    };
  }
  resetHistory() {
    (this.undo = []),
      (this.redo = []),
      (this.progress = {}),
      this.resetStateHistory();
  }
  getPrev() {
    return this._previousValues;
  }
  setHandlers() {
    const e = this.getHandlers();
    for (const n in e)
      this.in.intercept(n, (r) => {
        if (
          !(r.eventSource === 'undo' || r.eventSource === 'redo' || r.skipUndo)
        ) {
          if (Cc.includes(n)) {
            ((r.inProgress && !this.progress[n]) ||
              typeof r.inProgress != 'boolean') &&
              ($c.includes(n) && this.setPrev('flatData'),
              Jr.includes(n) && this.setPrev('columns')),
              (this.progress[n] = r.inProgress);
            return;
          }
          Sc.includes(n) && this.setPrev('data'),
            Jr.includes(n) && this.setPrev('columns');
        }
      }),
        this.in.on(n, (r) => {
          if (
            r.eventSource === 'undo' ||
            r.eventSource === 'redo' ||
            r.skipUndo ||
            r.inProgress
          )
            return;
          const o = e[n].handler(r);
          o && this.addToHistory(o);
        });
  }
  setPrev(e) {
    this._previousValues[e] = Kn(this.getState()[e]);
  }
  addToHistory(e) {
    this.undo.push(e), (this.redo = []), this.setStateHistory();
  }
  handleUndo() {
    if (!this.undo.length) return;
    const e = this.undo.pop();
    this.redo.push({ ...e.source, source: e }),
      this.in.exec(e.action, { ...e.data, eventSource: 'undo' }),
      this.setStateHistory();
  }
  handleRedo() {
    if (!this.redo.length) return;
    const e = this.redo.pop();
    this.undo.push({ ...e.source, source: e }),
      this.in.exec(e.action, { ...e.data, eventSource: 'redo' }),
      this.setStateHistory();
  }
  resetStateHistory() {
    this.setState({ history: { undo: 0, redo: 0 } });
  }
  setStateHistory() {
    this.setState({
      history: { undo: this.undo.length, redo: this.redo.length },
    });
  }
  getRow(e) {
    const { data: n } = this.getPrev();
    return this.getState().tree
      ? this.getTreeRow(n, e)
      : n.find((r) => r.id == e);
  }
  getTreeRow(e, n) {
    for (let r = 0; r < e.length; r++) {
      if (e[r].id == n) return e[r];
      if (e[r].data) {
        const o = this.getTreeRow(e[r].data, n);
        if (o) return o;
      }
    }
    return null;
  }
  getColumn(e) {
    const { columns: n } = this.getPrev();
    return n.find((r) => r.id == e);
  }
}
function ur() {
  let t = !0;
  return (t = !1), t;
}
function us(t, e) {
  return typeof t > 'u' || t === null
    ? -1
    : typeof e > 'u' || e === null
      ? 1
      : t === e
        ? 0
        : t > e
          ? 1
          : -1;
}
function Nc(t, e) {
  return -us(t, e);
}
function Mc(t, e) {
  const n = t === 'asc' ? us : Nc;
  return function (r, o) {
    return n(ft(r, e), ft(o, e));
  };
}
function Tc(t, e) {
  if (!t || !t.length) return;
  const n = t.map((r) =>
    Mc(
      r.order,
      e.find((o) => o.id == r.key),
    ),
  );
  return t.length === 1
    ? n[0]
    : function (r, o) {
        for (let s = 0; s < n.length; s++) {
          const i = n[s](r, o);
          if (i !== 0) return i;
        }
        return 0;
      };
}
const sn = 28,
  Dc = 20;
function Ec() {
  if (typeof document > 'u') return 'willow';
  const t = document.querySelector('[class^="wx"][class$="theme"]');
  return t ? t.className.substring(3, t.className.length - 6) : 'willow';
}
function mn(t, e, n, r, o) {
  const s = document.createElement('div'),
    i = document.createElement('div'),
    a = document.body;
  o = o ? `${o}px` : 'auto';
  let l, c;
  (i.className = e),
    s.classList.add(`wx-${n}-theme`),
    (s.style.cssText = `height:auto;position:absolute;top:0px;left:100px;overflow:hidden;width=${o};white-space:nowrap;`),
    s.appendChild(i),
    a.appendChild(s),
    typeof t != 'object' && (t = [t]);
  for (let u = 0; u < t.length; u++) {
    i.innerText = t[u] + '';
    const d = s.getBoundingClientRect(),
      h = Math.ceil(d.width) + (r && r.length ? r[u] : 0),
      f = Math.ceil(d.height);
    (l = Math.max(l || 0, h)), (c = Math.max(c || 0, f));
  }
  return s.remove(), { width: l, height: c };
}
function Zr(t, e, n, r, o) {
  const s = [];
  for (let i = 0; i < t.length; i++) {
    const a = t[i][e],
      l = a.length;
    for (let c = 0; c < l; c++) {
      const { text: u, vertical: d, collapsed: h, rowspan: f, css: g } = a[c];
      if (!u) {
        s[c] = Math.max(s[c] || 0, r);
        continue;
      }
      let m = 0;
      if (d && !h) {
        let x = `wx-measure-cell-${e}`;
        if (
          ((x += g ? ` ${g}` : ''),
          (m = mn(u, x, o).width),
          (f > 1 || !a[c + 1]) && n > c + 1)
        ) {
          const w = f || n - c,
            y = s.slice(c, c + w).reduce((b, v) => b + v, 0);
          if (y < m) {
            const b = Math.ceil((m - y) / w);
            for (let v = c; v < c + w; v++) s[v] = (s[v] || r) + b;
          }
          continue;
        }
      }
      s[c] = Math.max(s[c] || r, m);
    }
  }
  return s;
}
function Rc(t, e, n) {
  const r = [],
    o = [];
  let s = 'wx-measure-cell-body';
  s += t.css ? ` ${t.css}` : '';
  for (let i = 0; i < e.length; i++) {
    const a = e[i],
      l = Dt(a, t);
    l &&
      (r.push(l),
      t.treetoggle
        ? o.push(
            e[i].$level * sn + (e[i].$count ? sn : 0) + (t.draggable ? sn : 0),
          )
        : t.draggable && o.push(sn));
  }
  return mn(r, s, n, o).width;
}
function Ac(t, e) {
  const n = 'wx-measure-cell-header',
    r = t.sort ? Dc : 0;
  let o = t.header;
  if (typeof o == 'string') return mn(o, n, e).width + r;
  let s;
  Array.isArray(o) || (o = [o]);
  for (let i = 0; i < o.length; i++) {
    const a = o[i],
      l = typeof a == 'string' ? a : a.text,
      c = n + (typeof a == 'string' ? '' : ` ${a.css}`);
    let u = mn(l, c, e).width;
    i === o.length - 1 && (u += r), (s = Math.max(s || 0, u));
  }
  return s;
}
const Lc = {
  text: (t, e) => (t ? t.toLowerCase().indexOf(e.toLowerCase()) !== -1 : !e),
  richselect: (t, e) => (typeof e != 'number' && !e ? !0 : t == e),
};
function Ic(t) {
  return Lc[t];
}
class Wc extends sc {
  in;
  _router;
  _branches;
  _xlsxWorker;
  _historyManager;
  constructor(e) {
    super({ writable: e, async: !1 });
    const n = {
      rowHeight: 37,
      columnWidth: 160,
      headerHeight: 36,
      footerHeight: 36,
    };
    this._router = new ic(
      super.setState.bind(this),
      [
        {
          in: ['columns', 'sizes', '_skin'],
          out: ['_columns', '_sizes'],
          exec: (o) => {
            const { columns: s, sizes: i, _skin: a } = this.getState(),
              l = this.copyColumns(s),
              c = l.reduce((h, f) => Math.max(f.header.length, h), 0),
              u = l.reduce((h, f) => Math.max(f.footer.length, h), 0);
            l.forEach(this.setCollapsibleColumns);
            const d = this.normalizeSizes(l, i, c, u, a);
            l.forEach((h, f) => {
              this.normalizeColumns(l, f, 'header', c, d),
                this.normalizeColumns(l, f, 'footer', u, d);
            }),
              this.setState({ _columns: l, _sizes: d }, o);
          },
        },
        {
          in: ['data', 'tree', '_filterIds'],
          out: ['flatData'],
          exec: (o) => {
            const { data: s, tree: i, _filterIds: a } = this.getState(),
              l = i
                ? this.flattenRows(s, [], a)
                : s.filter((c) => !a || a.includes(c.id));
            this.setState({ flatData: l }, o);
          },
        },
      ],
      { sizes: (o) => ({ ...n, ...o }) },
    );
    const r = (this.in = new ac());
    r.on('close-editor', ({ ignore: o }) => {
      const { editor: s } = this.getState();
      s && (o || r.exec('update-cell', s), this.setState({ editor: null }));
    }),
      r.on('open-editor', ({ id: o, column: s }) => {
        let i = this.getState().editor;
        i && r.exec('close-editor', {});
        const a = this.getRow(o),
          l = s ? this.getColumn(s) : this.getNextEditor(a);
        if (l?.editor) {
          let c = l.editor;
          if ((typeof c == 'function' && (c = c(a, l)), !c)) return;
          (i = {
            column: l.id,
            id: o,
            value: ft(a, l) ?? '',
            renderedValue: Dt(a, l),
          }),
            typeof c == 'object' &&
              c.config &&
              ((i.config = c.config),
              c.config.options && (i.options = c.config.options)),
            l.options && !i.options && (i.options = l.options),
            this.setState({ editor: i });
        }
      }),
      r.on('editor', ({ value: o }) => {
        const s = this.getState().editor;
        s && ((s.value = o), this.setState({ editor: s }));
      }),
      r.on('add-row', (o) => {
        const s = this.getState();
        let { data: i } = s;
        const { select: a, _filterIds: l } = s,
          { row: c, before: u, after: d, select: h } = o;
        if (((o.id = c.id = o.id || c.id || Dn()), u || d)) {
          const g = u || d,
            m = i.findIndex((x) => x.id === g);
          i.splice(m + (d ? 1 : 0), 0, o.row), (i = [...i]);
        } else i = [...i, o.row];
        const f = { data: i };
        l && (f._filterIds = [...l, o.id]),
          this.setState(f),
          !(typeof h == 'boolean' && !h) &&
            (h || a) &&
            r.exec('select-row', { id: c.id, show: !0 });
      }),
      r.on('delete-row', (o) => {
        const { data: s, selectedRows: i, focusCell: a } = this.getState(),
          { id: l } = o,
          c = { data: s.filter((u) => u.id !== l) };
        this.isSelected(l) && (c.selectedRows = i.filter((u) => u !== l)),
          this.setState(c),
          a?.row === l &&
            this.in.exec('focus-cell', { eventSource: 'delete-row' });
      }),
      r.on('update-cell', (o) => {
        const s = this.getState();
        let { data: i } = s;
        i = [...i];
        const { tree: a } = s,
          { id: l, column: c, value: u } = o,
          d = this.getColumn(c);
        if (a) {
          const h = { ...this._branches[l] };
          Kr(h, d, u);
          const f = this.updateTreeRow(h);
          h.$parent === 0 && (i = f);
        } else {
          const h = i.findIndex((g) => g.id == l),
            f = { ...i[h] };
          Kr(f, d, u), (i[h] = f);
        }
        this.setState({ data: i });
      }),
      r.on('update-row', (o) => {
        let { data: s } = this.getState();
        const { id: i, row: a } = o,
          l = s.findIndex((c) => c.id == i);
        (s = [...s]), (s[l] = { ...s[l], ...a }), this.setState({ data: s });
      }),
      r.on(
        'select-row',
        ({ id: o, toggle: s, range: i, mode: a, show: l, column: c }) => {
          const u = this.getState(),
            { focusCell: d } = u;
          let { selectedRows: h } = u;
          if ((h.length || (i = s = !1), i)) {
            const { data: f } = this.getState();
            let g = f.findIndex((x) => x.id == h[h.length - 1]),
              m = f.findIndex((x) => x.id == o);
            g > m && ([g, m] = [m, g]),
              f.slice(g, m + 1).forEach((x) => {
                h.indexOf(x.id) === -1 && h.push(x.id);
              });
          } else if (s && this.isSelected(o)) {
            if (a === !0) return;
            h = h.filter((f) => f !== o);
          } else if (s) {
            if (a === !1) return;
            h.push(o);
          } else h = [o];
          this.setState({ selectedRows: h }),
            d?.row !== o &&
              this.in.exec('focus-cell', { eventSource: 'select-row' }),
            l && this.in.exec('scroll', { row: o, column: c });
        },
      ),
      this.in.on('focus-cell', (o) => {
        const { row: s, column: i, eventSource: a } = o,
          { _columns: l, split: c } = this.getState();
        s && i
          ? (this.setState({ focusCell: { row: s, column: i } }),
            a !== 'click' &&
              ((!c.left || l.findIndex((u) => u.id == o.column) >= c.left) &&
              (!c.right ||
                l.findIndex((u) => u.id == o.column) < l.length - c.right)
                ? this.in.exec('scroll', { row: s, column: i })
                : this.in.exec('scroll', { row: s })))
          : this.setState({ focusCell: null });
      }),
      r.on('resize-column', (o) => {
        const { id: s, auto: i, maxRows: a, inProgress: l } = o;
        if (l === !1) return;
        let c = o.width || 0;
        const u = [...this.getState().columns],
          d = u.find((h) => h.id == s);
        if (i) {
          if (i == 'data' || i === !0) {
            const { flatData: h, _skin: f } = this.getState();
            let g = h.length;
            a && (g = Math.min(a, g));
            const m = h.slice(0, g);
            c = Rc(d, m, f);
          }
          if (i == 'header' || i === !0) {
            const { _skin: h } = this.getState();
            c = Math.max(Ac(d, h), c);
          }
        }
        (d.width = Math.max(17, c)),
          delete d.flexgrow,
          this.setState({ columns: u });
      }),
      r.on('hide-column', (o) => {
        const { id: s, mode: i } = o,
          a = [...this.getState().columns],
          l = a.find((u) => u.id == s),
          c = a.reduce((u, d) => u + (d.hidden ? 0 : 1), 0);
        !i || c > 1
          ? ((l.hidden = !l.hidden), this.setState({ columns: a }))
          : (o.skipUndo = !0);
      }),
      r.on('sort-rows', (o) => {
        const { key: s, add: i } = o;
        let { order: a = 'asc' } = o;
        const l = this.getState();
        let c = l.sortMarks;
        const { columns: u, data: d, tree: h } = l,
          f = Object.keys(c),
          g = f.length;
        c[s] && (a = c[s].order === 'asc' ? 'desc' : 'asc'),
          !i || !g || (g === 1 && c[s])
            ? (c = { [s]: { order: a } })
            : (g === 1 && (c[f[0]] = { ...c[f[0]], index: 0 }),
              (c = { ...c, [s]: { order: a, index: c[s]?.index ?? g } }));
        const m = Object.keys(c)
          .sort((w, y) => c[w].index - c[y].index)
          .map((w) => ({ key: w, order: c[w].order }));
        this.setState({ sortMarks: c });
        const x = Tc(m, u);
        if (x) {
          const w = [...d];
          h ? this.sortTree(w, x) : w.sort(x), this.setState({ data: w });
        }
      }),
      r.on('filter-rows', (o) => {
        const { value: s, key: i, filter: a } = o;
        if (!Object.keys(o).length) {
          this.setState({ filterValues: {}, _filterIds: null });
          return;
        }
        const l = this.getState(),
          { data: c, tree: u } = l;
        let d = l.filterValues;
        const h = {};
        i && ((d = { ...d, [i]: s }), (h.filterValues = d));
        const f = a ?? this.createFilter(d);
        let g = [];
        u
          ? (g = this.filterTree(c, f, g))
          : c.forEach((m) => {
              f(m) && g.push(m.id);
            }),
          (h._filterIds = g),
          this.setState(h);
      }),
      r.on('collapse-column', (o) => {
        const { id: s, row: i, mode: a } = o,
          l = [...this.getState().columns],
          c = this.getColumn(s).header,
          u = Array.isArray(c) ? c[i] : c;
        typeof u == 'object' &&
          ((u.collapsed = a ?? !u.collapsed), this.setState({ columns: l }));
      }),
      r.on('move-item', (o) => {
        const { id: s, target: i, mode: a = 'after', inProgress: l } = o,
          { data: c, flatData: u, tree: d } = this.getState(),
          h = u.findIndex((m) => m.id == s),
          f = u.findIndex((m) => m.id == i);
        if (h === -1 || f === -1 || l === !1) return;
        let g;
        d ? (g = this.moveItem(s, i, c, a)) : (g = this.moveItem(s, i, c, a)),
          this.setState({ data: d ? this.normalizeTreeRows(g) : g });
      }),
      r.on('open-row', (o) => {
        const { id: s, nested: i } = o;
        this.toggleBranch(s, !0, i);
      }),
      r.on('close-row', (o) => {
        const { id: s, nested: i } = o;
        this.toggleBranch(s, !1, i);
      }),
      r.on(
        'export',
        (o) =>
          new Promise((s, i) => {
            const a = o.options || {},
              l = `${a.fileName || 'data'}.${a.format}`;
            if (a.format == 'csv') {
              const c = uc(this.getState(), a);
              a.download !== !1
                ? qr(new Blob(['\uFEFF' + c], { type: 'text/csv' }), l)
                : (o.result = c),
                s(!0);
            } else if (a.format == 'xlsx') {
              let c = a.styles;
              !c && c !== !1 && (c = hc(this.getState()._skin));
              const u = c,
                d = u
                  ? [
                      { ...u.header },
                      { ...(u.lastHeaderCell || u.header) },
                      { ...u.cell },
                      { ...(u.firstFooterCell || u.footer) },
                      { ...u.footer },
                    ]
                  : Array(5).fill({}),
                {
                  cells: h,
                  merged: f,
                  rowSizes: g,
                  colSizes: m,
                  styles: x,
                } = dc(this.getState(), a, d),
                w =
                  a.cdn ||
                  'https://cdn.dhtmlx.com/libs/json2excel/1.3.2/worker.js';
              this.getXlsxWorker(w).then((y) => {
                (y.onmessage = (b) => {
                  if (b.data.type == 'ready') {
                    const v = b.data.blob;
                    a.download !== !1 ? qr(v, l) : (o.result = v), s(!0);
                  }
                }),
                  y.postMessage({
                    type: 'convert',
                    data: {
                      data: [
                        {
                          name: a.sheetName || 'data',
                          cells: h,
                          cols: m,
                          rows: g,
                          merged: f,
                        },
                      ],
                      styles: x,
                    },
                  });
              });
            } else i();
          }),
      ),
      r.on('hotkey', ({ key: o, event: s, isInput: i }) => {
        switch (o) {
          case 'arrowup': {
            const { flatData: a, focusCell: l, select: c } = this.getState();
            if ((s.preventDefault(), i)) return;
            const u = l ? l.column : this._getFirstVisibleColumn()?.id,
              d = l ? this.getPrevRow(l.row)?.id : a[a.length - 1]?.id;
            u &&
              d &&
              (this.in.exec('focus-cell', {
                row: d,
                column: u,
                eventSource: 'key',
              }),
              c && this.in.exec('select-row', { id: d }));
            break;
          }
          case 'arrowdown': {
            const { flatData: a, focusCell: l, select: c } = this.getState();
            if ((s.preventDefault(), i)) return;
            const u = l ? l.column : this._getFirstVisibleColumn()?.id,
              d = l ? this.getNextRow(l.row)?.id : a[0]?.id;
            u &&
              d &&
              (this.in.exec('focus-cell', {
                row: d,
                column: u,
                eventSource: 'key',
              }),
              c && this.in.exec('select-row', { id: d }));
            break;
          }
          case 'arrowright': {
            const { focusCell: a } = this.getState();
            if (i) return;
            if ((s.preventDefault(), a)) {
              const l = this.getNextColumn(a.column, !0)?.id;
              l &&
                this.in.exec('focus-cell', {
                  row: a.row,
                  column: l,
                  eventSource: 'key',
                });
            }
            break;
          }
          case 'arrowleft': {
            const { focusCell: a } = this.getState();
            if (i) return;
            if ((s.preventDefault(), a)) {
              const l = this.getPrevColumn(a.column, !0)?.id;
              l &&
                this.in.exec('focus-cell', {
                  row: a.row,
                  column: l,
                  eventSource: 'key',
                });
            }
            break;
          }
          case 'tab': {
            const { editor: a, focusCell: l, select: c } = this.getState();
            if (a) {
              s.preventDefault();
              const u = a.column;
              let d = a.id,
                h = this.getNextEditor(this.getRow(d), this.getColumn(u));
              if (!h) {
                const f = this.getNextRow(d);
                f && ((d = f.id), (h = this.getNextEditor(f)));
              }
              h &&
                (this.in.exec('open-editor', { id: d, column: h.id }),
                this.in.exec('focus-cell', {
                  row: d,
                  column: h.id,
                  eventSource: 'key',
                }),
                c &&
                  !this.isSelected(d) &&
                  this.in.exec('select-row', { id: d }));
            } else l && this.in.exec('focus-cell', { eventSource: 'key' });
            break;
          }
          case 'shift+tab': {
            const { editor: a, focusCell: l, select: c } = this.getState();
            if (a) {
              s.preventDefault();
              const u = a.column;
              let d = a.id,
                h = this.getPrevEditor(this.getRow(d), this.getColumn(u));
              if (!h) {
                const f = this.getPrevRow(d);
                f && ((d = f.id), (h = this.getPrevEditor(f)));
              }
              h &&
                (this.in.exec('open-editor', { id: d, column: h.id }),
                this.in.exec('focus-cell', {
                  row: d,
                  column: h.id,
                  eventSource: 'key',
                }),
                c &&
                  !this.isSelected(d) &&
                  this.in.exec('select-row', { id: d }));
            } else l && this.in.exec('focus-cell', { eventSource: 'key' });
            break;
          }
          case 'escape': {
            const { editor: a } = this.getState();
            a &&
              (this.in.exec('close-editor', { ignore: !0 }),
              this.in.exec('focus-cell', {
                row: a.id,
                column: a.column,
                eventSource: 'key',
              }));
            break;
          }
          case 'f2': {
            const { editor: a, focusCell: l } = this.getState();
            !a &&
              l &&
              this.in.exec('open-editor', { id: l.row, column: l.column });
            break;
          }
          case 'enter': {
            const { focusCell: a, tree: l } = this.getState();
            if (!i && l && a && this.getColumn(a.column).treetoggle) {
              const c = this.getRow(a.row);
              if (!c.data) return;
              this.in.exec(c.open ? 'close-row' : 'open-row', {
                id: a.row,
                nested: !0,
              });
            }
            break;
          }
          case 'home': {
            const { editor: a, focusCell: l } = this.getState();
            if (!a && l) {
              s.preventDefault();
              const c = this._getFirstVisibleColumn()?.id;
              this.in.exec('focus-cell', {
                row: l.row,
                column: c,
                eventSource: 'key',
              });
            }
            break;
          }
          case 'ctrl+home': {
            const {
              editor: a,
              focusCell: l,
              flatData: c,
              select: u,
            } = this.getState();
            if (!a && l) {
              s.preventDefault();
              const d = c[0]?.id,
                h = this._getFirstVisibleColumn()?.id;
              d &&
                h &&
                (this.in.exec('focus-cell', {
                  row: d,
                  column: h,
                  eventSource: 'key',
                }),
                u &&
                  !this.isSelected(d) &&
                  this.in.exec('select-row', { id: d }));
            }
            break;
          }
          case 'end': {
            const { editor: a, focusCell: l } = this.getState();
            if (!a && l) {
              s.preventDefault();
              const c = this._getLastVisibleColumn()?.id,
                u = l.row;
              this.in.exec('focus-cell', {
                row: u,
                column: c,
                eventSource: 'key',
              });
            }
            break;
          }
          case 'ctrl+end': {
            const {
              editor: a,
              focusCell: l,
              flatData: c,
              select: u,
            } = this.getState();
            if (!a && l) {
              s.preventDefault();
              const d = c.at(-1).id,
                h = this._getLastVisibleColumn()?.id;
              d &&
                h &&
                (this.in.exec('focus-cell', {
                  row: d,
                  column: h,
                  eventSource: 'key',
                }),
                u &&
                  !this.isSelected(d) &&
                  this.in.exec('select-row', { id: d }));
            }
            break;
          }
          case 'ctrl+z': {
            this.in.exec('undo', {});
            break;
          }
          case 'ctrl+y': {
            this.in.exec('redo', {});
            break;
          }
        }
      }),
      r.on('scroll', (o) => {
        const {
          _columns: s,
          split: i,
          _sizes: a,
          flatData: l,
          dynamic: c,
        } = this.getState();
        let u = -1,
          d = -1,
          h = 0;
        if (o.column) {
          u = 0;
          const f = s.findIndex((g) => g.id == o.column);
          h = s[f].width;
          for (let g = i.left ?? 0; g < f; g++) {
            const m = s[g];
            m.hidden || (u += m.width);
          }
        }
        if (o.row && !c) {
          const f = l.findIndex((g) => g.id === o.row);
          f >= 0 && (d = a.rowHeight * f);
        }
        this.setState({
          scroll: { top: d, left: u, width: h, height: a.rowHeight },
        });
      }),
      r.on('print', (o) => {
        const s = bc(o);
        this.setState({ _print: s }), this.setStateAsync({ _print: null });
      }),
      r.on('undo', () => {
        this._historyManager?.handleUndo();
      }),
      r.on('redo', () => {
        this._historyManager?.handleRedo();
      }),
      this.initOnce();
  }
  getXlsxWorker(e) {
    if (!this._xlsxWorker) {
      const n = window.URL.createObjectURL(
        new Blob([`importScripts('${e}');`], { type: 'text/javascript' }),
      );
      this._xlsxWorker = new Promise((r) => {
        const o = new Worker(n);
        o.addEventListener('message', (s) => {
          s.data.type === 'init' && r(o);
        });
      });
    }
    return this._xlsxWorker;
  }
  initOnce() {
    const e = {
      sortMarks: {},
      _filterIds: null,
      data: [],
      filterValues: {},
      scroll: null,
      editor: null,
      focusCell: null,
      _print: null,
      history: { undo: 0, redo: 0 },
    };
    this._router.init(e);
  }
  init(e) {
    e.hasOwnProperty('_skin') && !e._skin && (e._skin = Ec()),
      e.columns &&
        e.columns.forEach((n) => {
          n.options &&
            (n.optionsMap = new Map(n.options.map((r) => [r.id, r.label])));
        }),
      Ut(this.getState().data, e.data) ||
        (e.tree
          ? ((this._branches = { 0: { data: e.data } }),
            (e.data = this.normalizeTreeRows(e.data)))
          : (e.data = this.normalizeRows(e.data)),
        this.setState({ _filterIds: null, filterValues: {}, sortMarks: {} }),
        this._historyManager && this._historyManager.resetHistory()),
      ur() && (e.tree && (e.undo = !1), e.split?.right && (e.split.right = 0)),
      e.undo &&
        !this._historyManager &&
        (this._historyManager = new _c(
          this.in,
          this.getState.bind(this),
          this.setState.bind(this),
        )),
      this._router.init({ ...e });
  }
  setState(e, n) {
    return this._router.setState(e, n);
  }
  setStateAsync(e) {
    this._router.setStateAsync(e);
  }
  getRow(e) {
    const { tree: n } = this.getState();
    return n ? this._branches[e] : this.getState().data.find((r) => r.id == e);
  }
  getRowIndex(e, n) {
    return n || (n = this.getState().flatData), n.findIndex((r) => r.id == e);
  }
  getNextRow(e) {
    const n = this.getState().flatData,
      r = this.getRowIndex(e, n);
    return n[r + 1];
  }
  getPrevRow(e) {
    const n = this.getState().flatData,
      r = this.getRowIndex(e, n);
    return n[r - 1];
  }
  getColumn(e) {
    return this.getState().columns.find((n) => n.id == e);
  }
  getNextColumn(e, n) {
    const r = this.getState()._columns,
      o = r.findIndex((s) => s.id == e);
    return n ? this._getFirstVisibleColumn(o + 1) : r[o + 1];
  }
  getPrevColumn(e, n) {
    const r = this.getState()._columns,
      o = r.findIndex((s) => s.id == e);
    return n ? this._getLastVisibleColumn(o - 1) : r[o - 1];
  }
  _getFirstVisibleColumn(e) {
    const n = this.getState()._columns;
    let r = e ?? 0;
    for (; r < n.length && (n[r]?.hidden || n[r]?.collapsed); ) r++;
    return n[r];
  }
  _getLastVisibleColumn(e) {
    const n = this.getState()._columns;
    let r = e ?? n.length - 1;
    for (; r < n.length && (n[r]?.hidden || n[r]?.collapsed); ) r--;
    return n[r];
  }
  isCellEditable(e, n) {
    const { editor: r, hidden: o } = n;
    return !r || o ? !1 : typeof r == 'function' ? r(e, n) : !0;
  }
  getNextEditor(e, n) {
    let r = this.getState().columns;
    if (n) {
      const o = r.findIndex((s) => s.id == n.id);
      r = r.slice(o + 1);
    }
    return r.find((o) => this.isCellEditable(e, o));
  }
  getPrevEditor(e, n) {
    let r = this.getState().columns;
    if (n) {
      const o = r.findLastIndex((s) => s.id == n.id);
      r = r.slice(0, o);
    }
    return r.findLast((o) => this.isCellEditable(e, o));
  }
  toggleBranch(e, n, r) {
    let o = this._branches[e],
      { data: s } = this.getState();
    if (((s = [...s]), e !== 0)) {
      o = { ...o, open: n };
      const i = this.updateTreeRow(o);
      o.$parent === 0 && (s = i);
    }
    r &&
      o.data?.length &&
      o.data.forEach((i) => {
        const a = this.toggleKids(i, n, r);
        e === 0 && (s = a);
      }),
      this.setState({ data: s });
  }
  toggleKids(e, n, r) {
    e = { ...e, open: n };
    const o = this.updateTreeRow(e);
    return (
      r &&
        e.data?.length &&
        e.data.forEach((s) => {
          this.toggleKids(s, n, r);
        }),
      o
    );
  }
  updateTreeRow(e) {
    const n = e.id;
    this._branches[n] = e;
    const r = this._branches[e.$parent],
      o = r.data.findIndex((s) => s.id == n);
    return (r.data = [...r.data]), (r.data[o] = e), r.data;
  }
  isSelected(e) {
    return this.getState().selectedRows.indexOf(e) !== -1;
  }
  findAndRemove(e, n) {
    for (let r = 0; r < e.length; r++) {
      if (e[r].id == n) return e.splice(r, 1)[0];
      if (e[r].data) {
        const o = [...e[r].data],
          s = this.findAndRemove(o, n);
        if (s) return (e[r] = { ...e[r], data: o }), s;
      }
    }
    return null;
  }
  insertItem(e, n, r, o) {
    for (let s = 0; s < e.length; s++) {
      if (e[s].id == n) {
        const i = e[s],
          a = o === 'before' ? s : s + 1;
        if (i.data) {
          if (o === 'before') {
            const l = s > 0 ? e[s - 1] : null;
            return (
              l?.data && l.open
                ? (e[s - 1] = { ...l, data: [...l.data, r] })
                : e.splice(a, 0, r),
              !0
            );
          } else if (i.open) return (e[s] = { ...i, data: [r, ...i.data] }), !0;
        }
        return e.splice(a, 0, r), !0;
      }
      if (
        e[s].data &&
        ((e[s] = { ...e[s], data: [...e[s].data] }),
        this.insertItem(e[s].data, n, r, o))
      )
        return !0;
    }
    return !1;
  }
  moveItem(e, n, r, o) {
    const s = [...r],
      i = this.findAndRemove(s, e);
    return this.insertItem(s, n, i, o), s;
  }
  copyColumns(e) {
    const n = [];
    return (
      e.forEach((r) => {
        const o = { ...r };
        this.copyHeaderFooter(o, 'header'),
          this.copyHeaderFooter(o, 'footer'),
          n.push(o);
      }),
      n
    );
  }
  copyHeaderFooter(e, n) {
    let r = e[n];
    (r = Array.isArray(r) ? [...r] : [r]),
      r.forEach((o, s) => {
        r[s] = typeof o == 'string' ? { text: o } : { ...o };
      }),
      (e[n] = r);
  }
  setCollapsibleColumns(e, n, r) {
    let o = e.header;
    for (let s = 0; s < o.length; s++) {
      const i = o[s];
      if (i.collapsible && i.collapsed) {
        if (i.collapsible !== 'first') {
          (e.collapsed = !0), (e.width = 36), (i.vertical = !0);
          const l = o.length - s;
          (o = o.slice(0, s + 1)), (o[s].rowspan = l);
        }
        const a = i.colspan;
        if (a) {
          const l = o[s + 1];
          let c = 1;
          l && l.colspan && !l.collapsed && (c = l.colspan);
          for (let u = c; u < a; u++) {
            const d = r[n + u];
            d && (d.hidden = !0);
          }
        }
      }
    }
  }
  normalizeColumns(e, n, r, o, s) {
    const i = e[n];
    i.width || (i.width = i.flexgrow ? 17 : s.columnWidth),
      (i._colindex = n + 1);
    const a = i[r],
      l = s[`${r}RowHeights`];
    for (let c = 0; c < o; c++) {
      const u = a[c];
      (u.id = i.id),
        c === a.length - 1 &&
          (u.rowspan = u.rowspan ? Math.min(u.rowspan, o - c) : o - c);
      for (let d = 1; d < u.rowspan; d++) {
        a.splice(c + d, 0, { _hidden: !0 });
        for (let h = 1; h < u.colspan; h++) e[n + h][r].splice(c + d, 0, {});
      }
      if (u.rowspan) {
        const d = (u.rowspan === o ? l : l.slice(c, u.rowspan + c)).reduce(
          (h, f) => h + f,
          0,
        );
        (u.height = d), c + u.rowspan != o && u.height--;
      }
      if (u.colspan) {
        let d = i.width,
          h = i.flexgrow || 0;
        const f = u.colspan;
        for (let g = 1; g < f; g++) {
          const m = e[n + g];
          m &&
            (m.hidden
              ? (u.colspan -= 1)
              : m.flexgrow
                ? (h += m.flexgrow)
                : (d += m.width || s.columnWidth)),
            h ? (u.flexgrow = h) : (u.width = d);
        }
      } else (u.width = i.width), (u.flexgrow = i.flexgrow);
      r === 'header' &&
        u.filter &&
        typeof u.filter == 'string' &&
        (u.filter = { type: u.filter });
    }
    a.length > o && (a.length = o), (i[r] = a);
  }
  normalizeRows(e) {
    return (
      e.forEach((n) => {
        n.id || (n.id = Dn());
      }),
      e
    );
  }
  normalizeTreeRows(e, n, r) {
    return (
      e.forEach((o) => {
        o.id || (o.id = Dn()),
          (o.$level = n || 0),
          (o.$parent = r || 0),
          (this._branches[o.id] = o),
          o.data &&
            (o.data.length
              ? ((o.$count = o.data.length),
                this.normalizeTreeRows(o.data, o.$level + 1, o.id))
              : (delete o.data, delete o.$count, delete o.open));
      }),
      e
    );
  }
  sortTree(e, n) {
    e.sort(n),
      e.forEach((r) => {
        r.data && this.sortTree(r.data, n);
      });
  }
  filterTree(e, n, r) {
    return (
      e.forEach((o) => {
        n(o) && r.push(o.id), o.data && this.filterTree(o.data, n, r);
      }),
      r
    );
  }
  flattenRows(e, n, r) {
    const o = n;
    return (
      e.forEach((s) => {
        (!r || r.includes(s.id)) && o.push(s),
          s.data?.length && s.open !== !1 && this.flattenRows(s.data, o, r);
      }),
      o
    );
  }
  createFilter(e) {
    const { _columns: n } = this.getState(),
      r = [];
    for (const o in e) {
      const { config: s, type: i } = n
          .find((l) => l.id == o)
          .header.find((l) => l.filter).filter,
        a = e[o];
      r.push((l) => (s?.handler ? s.handler(l[o], a) : Ic(i)(l[o], a)));
    }
    return (o) => {
      for (let s = 0; s < r.length; s++) if (!r[s](o)) return !1;
      return !0;
    };
  }
  normalizeSizes(e, n, r, o, s) {
    const i = Zr(e, 'header', r, n.headerHeight, s),
      a = Zr(e, 'footer', o, n.footerHeight, s),
      l = i.reduce((u, d) => u + d, 0),
      c = a.reduce((u, d) => u + d, 0);
    return {
      ...n,
      headerRowHeights: i,
      footerRowHeights: a,
      headerHeight: l,
      footerHeight: c,
    };
  }
}
let Hc = /* @__PURE__ */ new Date().valueOf();
function Dn() {
  return 'temp://' + Hc++;
}
function Oc(t, e = 'data-id') {
  let n = t;
  for (!n.tagName && t.target && (n = t.target); n; ) {
    if (n.getAttribute && n.getAttribute(e)) return n;
    n = n.parentNode;
  }
  return null;
}
/* @__PURE__ */ new Date().valueOf();
function dr(t, { keys: e, exec: n }) {
  for (const o in e) {
    const s = o.toLowerCase().replace(/ /g, '');
    s !== o && (e[s] = e[o]);
  }
  function r(o) {
    let s = o.code.replace('Key', '').toLowerCase();
    s === ' ' && (s = 'space');
    const i = `${o.ctrlKey || o.metaKey ? 'ctrl+' : ''}${o.shiftKey ? 'shift+' : ''}${o.altKey ? 'alt+' : ''}${s.replace(/^key/, '')}`,
      a = e[i];
    if (typeof a < 'u') {
      const l =
        o.target.tagName === 'INPUT' ||
        o.target.tagName === 'TEXTAREA' ||
        Oc(o.target, 'data-header-id')?.classList.contains('wx-filter') ||
        !!o.target.closest('.wx-cell.wx-editor');
      typeof a == 'function'
        ? a({ key: i, event: o, node: t, isInput: l })
        : a && n({ key: i, event: o, node: t, isInput: l });
    }
  }
  return (
    t.addEventListener('keydown', r),
    {
      destroy: () => {
        t.removeEventListener('keydown', r);
      },
    }
  );
}
function Pc(t, e) {
  let n = null;
  e.scroll.subscribe((r) => {
    if (!r || r === n) return;
    n = r;
    const { left: o, top: s, height: i, width: a } = r,
      l = e.getHeight(),
      c = e.getWidth(),
      u = e.getScrollMargin();
    if (s >= 0) {
      const d = t.scrollTop;
      s < d ? (t.scrollTop = s) : s + i > d + l && (t.scrollTop = s - l + i);
    }
    if (o >= 0) {
      const d = t.scrollLeft;
      o < d
        ? (t.scrollLeft = o)
        : o + a > d + c - u && (t.scrollLeft = o - c + a + u);
    }
  });
}
function Pt(t) {
  const e = t.getAttribute('data-id'),
    n = parseInt(e);
  return isNaN(n) || n.toString() != e ? e : n;
}
function zc(t, e, n) {
  const r = t.getBoundingClientRect(),
    o = e.querySelector('.wx-body').getBoundingClientRect();
  return {
    top: r.top - o.top,
    left: r.left - o.left,
    dt: r.bottom - n.clientY,
    db: n.clientY - r.top,
  };
}
function eo(t) {
  return t && t.getAttribute('data-context-id');
}
const to = 5;
function Fc(t, e) {
  let n, r, o, s, i, a, l, c, u;
  function d(k) {
    (s = k.clientX),
      (i = k.clientY),
      (a = {
        ...zc(n, t, k),
        y: e.getTask(o).$y,
      }),
      (document.body.style.userSelect = 'none');
  }
  function h(k) {
    (n = Oe(k)),
      eo(n) &&
        ((o = Pt(n)),
        (u = setTimeout(() => {
          (c = !0), e && e.touchStart && e.touchStart(), d(k.touches[0]);
        }, 500)),
        t.addEventListener('touchmove', y),
        t.addEventListener('contextmenu', f),
        window.addEventListener('touchend', b));
  }
  function f(k) {
    if (c || u) return k.preventDefault(), !1;
  }
  function g(k) {
    k.which === 1 &&
      ((n = Oe(k)),
      eo(n) &&
        ((o = Pt(n)),
        t.addEventListener('mousemove', w),
        window.addEventListener('mouseup', v),
        d(k)));
  }
  function m(k) {
    t.removeEventListener('mousemove', w),
      t.removeEventListener('touchmove', y),
      document.body.removeEventListener('mouseup', v),
      document.body.removeEventListener('touchend', b),
      (document.body.style.userSelect = ''),
      k &&
        (t.removeEventListener('mousedown', g),
        t.removeEventListener('touchstart', h));
  }
  function x(k) {
    const C = k.clientX - s,
      E = k.clientY - i;
    if (!r) {
      if (
        (Math.abs(C) < to && Math.abs(E) < to) ||
        (e && e.start && e.start({ id: o, e: k }) === !1)
      )
        return;
      (r = n.cloneNode(!0)),
        (r.style.pointerEvents = 'none'),
        r.classList.add('wx-reorder-task'),
        (r.style.position = 'absolute'),
        (r.style.left = a.left + 'px'),
        (r.style.top = a.top + 'px'),
        (n.style.visibility = 'hidden'),
        n.parentNode.insertBefore(r, n);
    }
    if (r) {
      const A = Math.round(Math.max(0, a.top + E));
      if (e && e.move && e.move({ id: o, top: A, detail: l }) === !1) return;
      const M = e.getTask(o),
        _ = M.$y;
      if (!a.start && a.y == _) return S();
      (a.start = !0), (a.y = M.$y - 4), (r.style.top = A + 'px');
      const H = document.elementFromPoint(k.clientX, k.clientY),
        P = Oe(H);
      if (P && P !== n) {
        const I = Pt(P),
          j = P.getBoundingClientRect(),
          J = j.top + j.height / 2,
          te = k.clientY + a.db > J && P.nextElementSibling !== n,
          ae = k.clientY - a.dt < J && P.previousElementSibling !== n;
        l?.after == I || l?.before == I
          ? (l = null)
          : te
            ? (l = { id: o, after: I })
            : ae && (l = { id: o, before: I });
      }
    }
  }
  function w(k) {
    x(k);
  }
  function y(k) {
    c
      ? (k.preventDefault(), x(k.touches[0]))
      : u && (clearTimeout(u), (u = null));
  }
  function b() {
    (c = null), u && (clearTimeout(u), (u = null)), S();
  }
  function v() {
    S();
  }
  function S() {
    n && (n.style.visibility = ''),
      r &&
        (r.parentNode.removeChild(r),
        e && e.end && e.end({ id: o, top: a.top })),
      (o = n = r = a = l = null),
      m();
  }
  return (
    t.style.position !== 'absolute' && (t.style.position = 'relative'),
    t.addEventListener('mousedown', g),
    t.addEventListener('touchstart', h),
    {
      destroy() {
        m(!0);
      },
    }
  );
}
const Vc = {
  grid: {
    'Add before': 'Add before',
    'Add after': 'Add after',
    Copy: 'Copy',
    Delete: 'Delete',
  },
};
function ds(t, e) {
  return t.map((n) => {
    const r = e(n);
    return n.data && n.data.length && (r.data = ds(n.data, e)), r;
  });
}
function hs(t, e) {
  const n = [];
  return (
    t.forEach((r) => {
      if (r.data) {
        const o = hs(r.data, e);
        o.length && n.push({ ...r, data: o });
      } else e(r) && n.push(r);
    }),
    n
  );
}
let Yc = 1;
function jc(t) {
  return ds(t, (e) => {
    const n = { ...e, id: e.id || Yc++ };
    return n.type && (n.comp = n.type), n;
  });
}
const fs = {};
function Bc(t) {
  return fs[t] || t;
}
function Gc(t, e) {
  fs[t] = e;
}
function Kc({ onClick: t, onShow: e, option: n }) {
  const r = O(null),
    o = T(() => {
      e(n.data ? n.id : !1, r.current);
    }, [e, n]),
    s = $(() => (n && n.comp ? Bc(n.comp) : null), [n]);
  return /* @__PURE__ */ G('div', {
    ref: r,
    className: `wx-cDCz9rZQ wx-option ${n.css || ''}`,
    'data-id': n.id,
    onMouseEnter: o,
    onClick: t,
    children: [
      n.icon
        ? /* @__PURE__ */ p('i', { className: `wx-cDCz9rZQ wx-icon ${n.icon}` })
        : null,
      n.comp
        ? s
          ? /* @__PURE__ */ p(s, { item: n, option: n })
          : null
        : /* @__PURE__ */ G('span', {
            className: 'wx-cDCz9rZQ wx-value',
            children: [' ', n.text, ' '],
          }),
      n.subtext
        ? /* @__PURE__ */ p('span', {
            className: 'wx-cDCz9rZQ wx-subtext',
            children: n.subtext,
          })
        : null,
      n.data
        ? /* @__PURE__ */ p('i', {
            className: 'wx-cDCz9rZQ wx-sub-icon wxi-angle-right',
          })
        : null,
    ],
  });
}
function hr({
  options: t,
  left: e = 0,
  top: n = 0,
  at: r = 'bottom',
  parent: o = null,
  mount: s = null,
  context: i = null,
  css: a = '',
  onClick: l,
}) {
  const [c, u] = B(-1e4),
    [d, h] = B(-1e4),
    [f, g] = B(20),
    [m, x] = B(),
    w = O(null),
    [y, b] = B(!1),
    [v, S] = B(null),
    k = T(() => {
      const _ = Ys(w.current, o, r, e, n);
      _ && (u(_.x), h(_.y), g(_.z), x(_.width));
    }, [o, r, e, n]);
  F(() => {
    s && s(k);
  }, []);
  const C = T(() => {
      b(!1);
    }, []),
    E = T(() => {
      l && l({ action: null, option: null });
    }, [l]),
    A = T((_, H) => {
      b(_), S(H);
    }, []),
    M = $(() => jc(t), [t]);
  return (
    F(() => {
      k();
    }, [o, k]),
    F(() => {
      if (w.current) return Bt(w.current, { callback: E, modal: !0 }).destroy;
    }, [E]),
    /* @__PURE__ */ p('div', {
      ref: w,
      'data-wx-menu': 'true',
      className: `wx-XMmAGqVx wx-menu ${a}`,
      style: {
        position: 'absolute',
        top: d + 'px',
        left: c + 'px',
        width: m,
        zIndex: f,
      },
      onMouseLeave: C,
      children: M.map((_) =>
        /* @__PURE__ */ G(
          mo,
          {
            children: [
              _.comp === 'separator'
                ? /* @__PURE__ */ p('div', {
                    className: 'wx-XMmAGqVx wx-separator',
                  })
                : /* @__PURE__ */ p(Kc, {
                    option: _,
                    onShow: A,
                    onClick: (H) => {
                      if (!_.data && !H.defaultPrevented) {
                        const P = {
                          context: i,
                          action: _,
                          option: _,
                          event: H,
                        };
                        _.handler && _.handler(P),
                          l && l(P),
                          H.stopPropagation();
                      }
                    },
                  }),
              _.data && y === _.id
                ? /* @__PURE__ */ p(hr, {
                    css: a,
                    options: _.data,
                    at: 'right-overlap',
                    parent: v,
                    context: i,
                    onClick: l,
                  })
                : null,
            ],
          },
          _.id,
        ),
      ),
    })
  );
}
const qc = mt(function (t, e) {
  const {
      options: n,
      at: r = 'bottom',
      resolver: o = null,
      dataKey: s = 'contextId',
      filter: i = null,
      css: a = '',
      children: l,
      onClick: c,
    } = t,
    [u, d] = B(null),
    [h, f] = B(null),
    [g, m] = B(0),
    [x, w] = B(0),
    y = $(() => (u !== null && i ? hs(n, (k) => i(k, u)) : n), [u, i, n]),
    b = T(
      (k) => {
        f(null), c && c(k);
      },
      [c],
    ),
    v = T((k, C) => {
      let E = null;
      for (; k && k.dataset && !E; ) (E = k.dataset[C]), (k = k.parentNode);
      return E ? Nt(E) : null;
    }, []),
    S = T(
      (k, C) => {
        if (!k) {
          f(null);
          return;
        }
        if (k.defaultPrevented) return;
        const E = k.target;
        if (E && E.dataset && E.dataset.menuIgnore) return;
        m(k.clientX + 1), w(k.clientY + 1);
        let A = typeof C < 'u' ? C : v(E, s);
        (o && ((A = o(A, k)), !A)) || (d(A), f(E), k.preventDefault());
      },
      [s, v, o],
    );
  return (
    pt(e, () => ({ show: S }), [S]),
    /* @__PURE__ */ G(ve, {
      children: [
        l
          ? /* @__PURE__ */ p('span', {
              onClick: S,
              'data-menu-ignore': 'true',
              children: typeof l == 'function' ? l() : l,
            })
          : null,
        h
          ? /* @__PURE__ */ p(Co, {
              children: /* @__PURE__ */ p(
                hr,
                {
                  css: a,
                  at: r,
                  top: x,
                  left: g,
                  parent: h,
                  context: u,
                  onClick: b,
                  options: y,
                },
                h,
              ),
            })
          : null,
      ],
    })
  );
});
mt(function (t, e) {
  const {
      options: n,
      at: r = 'bottom',
      css: o = '',
      children: s,
      onClick: i,
    } = t,
    [a, l] = B(null);
  function c(g) {
    l(null), i && i(g);
  }
  const u = T((g) => {
    l(g.target), g.preventDefault();
  }, []);
  pt(e, () => ({ show: u }), [u]);
  function d(g) {
    let m = g.target;
    for (; !m.dataset.menuIgnore; ) l(m), (m = m.parentNode);
  }
  const h = O(0),
    f = O(a);
  return (
    F(() => {
      f.current !== a && ((h.current += 1), (f.current = a));
    }, [a]),
    /* @__PURE__ */ G(ve, {
      children: [
        /* @__PURE__ */ p('span', {
          onClick: d,
          'data-menu-ignore': 'true',
          children: s,
        }),
        a
          ? /* @__PURE__ */ p(Co, {
              children: /* @__PURE__ */ p(
                hr,
                {
                  css: o,
                  at: r,
                  parent: a,
                  options: n,
                  onClick: c,
                },
                h.current,
              ),
            })
          : null,
      ],
    })
  );
});
const ms = mt(function (t, e) {
  const {
      options: n,
      at: r = 'bottom',
      resolver: o = null,
      dataKey: s = 'contextId',
      filter: i = null,
      css: a = '',
      children: l,
    } = t,
    c = t.onClick ?? t.onclick,
    u = O(null),
    d = T((h, f) => {
      u.current.show(h, f);
    }, []);
  return (
    pt(
      e,
      () => ({
        show: d,
      }),
      [d],
    ),
    /* @__PURE__ */ G(ve, {
      children: [
        l
          ? /* @__PURE__ */ p('span', {
              onContextMenu: d,
              'data-menu-ignore': 'true',
              children: l,
            })
          : null,
        /* @__PURE__ */ p(qc, {
          css: a,
          at: r,
          options: n,
          resolver: o,
          dataKey: s,
          filter: i,
          ref: u,
          onClick: c,
        }),
      ],
    })
  );
});
var Uc = Array.isArray,
  Qc = Object.defineProperty;
function Xc(t) {
  for (var e = 0; e < t.length; e++) t[e]();
}
var no = globalThis.process?.env?.NODE_ENV,
  ps = no && !no.toLowerCase().startsWith('prod');
function Jc(t) {
  if (ps) {
    const e = new Error(`rune_outside_svelte
The \`${t}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files
https://svelte.dev/e/rune_outside_svelte`);
    throw ((e.name = 'Svelte error'), e);
  } else throw new Error('https://svelte.dev/e/rune_outside_svelte');
}
var kt = [];
function Zc() {
  var t = kt;
  (kt = []), Xc(t);
}
function eu(t) {
  if (kt.length === 0) {
    var e = kt;
    queueMicrotask(() => {
      e === kt && Zc();
    });
  }
  kt.push(t);
}
function tu(t) {
  try {
    return t();
  } finally {
  }
}
function nu(t, e, n, r = {}) {
  function o(s) {
    if ((r.capture || ou.call(e, s), !s.cancelBubble))
      return tu(() => n?.call(this, s));
  }
  return (
    t.startsWith('pointer') || t.startsWith('touch') || t === 'wheel'
      ? eu(() => {
          e.addEventListener(t, o, r);
        })
      : e.addEventListener(t, o, r),
    o
  );
}
function ru(t, e, n, r = {}) {
  var o = nu(e, t, n, r);
  return () => {
    t.removeEventListener(e, o, r);
  };
}
var ro = null;
function ou(t) {
  var e = this,
    n =
      /** @type {Node} */
      e.ownerDocument,
    r = t.type,
    o = t.composedPath?.() || [],
    s =
      /** @type {null | Element} */
      o[0] || t.target;
  ro = t;
  var i = 0,
    a = ro === t && t.__root;
  if (a) {
    var l = o.indexOf(a);
    if (l !== -1 && (e === document || e === /** @type {any} */ window)) {
      t.__root = e;
      return;
    }
    var c = o.indexOf(e);
    if (c === -1) return;
    l <= c && (i = l);
  }
  if (((s = /** @type {Element} */ o[i] || t.target), s !== e)) {
    Qc(t, 'currentTarget', {
      configurable: !0,
      get() {
        return s || n;
      },
    });
    try {
      for (var u, d = []; s !== null; ) {
        var h =
          s.assignedSlot || s.parentNode || /** @type {any} */ s.host || null;
        try {
          var f = s['__' + r];
          if (
            f != null &&
            (!(/** @type {any} */ s.disabled) || // DOM could've been updated already by the time this is reached, so we check this as well
              // -> the target could not have been disabled because it emits the event in the first place
              t.target === s)
          )
            if (Uc(f)) {
              var [g, ...m] = f;
              g.apply(s, [t, ...m]);
            } else f.call(s, t);
        } catch (x) {
          u ? d.push(x) : (u = x);
        }
        if (t.cancelBubble || h === e || h === null) break;
        s = h;
      }
      if (u) {
        for (let x of d)
          queueMicrotask(() => {
            throw x;
          });
        throw u;
      }
    } finally {
      (t.__root = e), delete t.currentTarget;
    }
  }
}
if (ps) {
  let t = function (e) {
    if (!(e in globalThis)) {
      let n;
      Object.defineProperty(globalThis, e, {
        configurable: !0,
        // eslint-disable-next-line getter-return
        get: () => {
          if (n !== void 0) return n;
          Jc(e);
        },
        set: (r) => {
          n = r;
        },
      });
    }
  };
  t('$state'),
    t('$effect'),
    t('$derived'),
    t('$inspect'),
    t('$props'),
    t('$bindable');
}
var su = {
  addEvent: ru,
};
const ze = jt(null);
function iu(t, e) {
  const n = new ResizeObserver((r) => {
    requestAnimationFrame(() => e(r[0].contentRect));
  });
  return (
    n.observe(t.parentNode),
    {
      destroy() {
        n.disconnect();
      },
    }
  );
}
const oo = 5,
  au = 700;
function lu(t) {
  return Nt(t.getAttribute('data-id'));
}
function an(t) {
  const e = t.getBoundingClientRect(),
    n = document.body,
    r = e.top + n.scrollTop - n.clientTop || 0,
    o = e.left + n.scrollLeft - n.clientLeft || 0;
  return {
    y: Math.round(r),
    x: Math.round(o),
    width: t.offsetWidth,
    height: t.offsetHeight,
  };
}
function qn(t, e) {
  const n = an(e);
  return { x: t.clientX - n.x, y: t.clientY - n.y };
}
function cu(t, e) {
  const n = e.current;
  let r = null,
    o,
    s,
    i = !1,
    a = !1;
  const l = document.createElement('DIV');
  (l.className = 'wx-drag-zone'), l.setAttribute('tabindex', -1);
  function c() {
    clearTimeout(o), (o = null);
  }
  function u(C) {
    const E = Oe(C);
    E &&
      ((r = {
        container: l,
        sourceNode: C.target,
        from: lu(E),
        pos: qn(C, t),
      }),
      (s = r.pos),
      d(C));
  }
  function d(C) {
    if (!r) return;
    const E = (r.pos = qn(C, t));
    if (!i) {
      if (
        !a &&
        !C?.target?.getAttribute('draggable-data') &&
        Math.abs(s.x - E.x) < oo &&
        Math.abs(s.y - E.y) < oo
      )
        return;
      if (S(C) === !1) return k();
    }
    if (a) {
      const A =
          window.scrollX ||
          document.documentElement.scrollLeft ||
          document.body.scrollLeft,
        M =
          window.scrollY ||
          document.documentElement.scrollTop ||
          document.body.scrollTop;
      r.targetNode = document.elementFromPoint(C.pageX - A, C.pageY - M);
    } else r.targetNode = C.target;
    n.move && n.move(C, r),
      (l.style.left = -(r.offset ? r.offset.x : 0) + 'px'),
      (l.style.top = r.pos.y + (r.offset ? r.offset.y : 0) + 'px');
  }
  function h(C) {
    l.parentNode && l.parentNode.removeChild(l),
      (l.innerHTML = ''),
      i && n.end && n.end(C, r),
      (r = s = null),
      k();
  }
  function f(C) {
    (n.getReorder && !n.getReorder()) ||
      (C.button === 0 &&
        (v(C),
        window.addEventListener('mousemove', g),
        window.addEventListener('mouseup', m),
        u(C)));
  }
  function g(C) {
    d(C);
  }
  function m(C) {
    h(C);
  }
  function x(C) {
    if (n.getReorder && !n.getReorder()) return;
    (o = setTimeout(() => {
      (a = !0), u(C.touches[0]);
    }, au)),
      v(C);
    function E() {
      o && c(),
        C.target.removeEventListener('touchmove', w),
        C.target.removeEventListener('touchend', E),
        h(C);
    }
    C.target.addEventListener('touchmove', w),
      C.target.addEventListener('touchend', E),
      t.addEventListener('contextmenu', y);
  }
  function w(C) {
    i ? (C.preventDefault(), d(C.touches[0])) : o && c();
  }
  function y(C) {
    if (i || o) return C.preventDefault(), !1;
  }
  function b(C) {
    C.preventDefault();
  }
  function v(C) {
    if (!n.getDraggableInfo) return;
    const { hasDraggable: E } = n.getDraggableInfo();
    (!E || C.target.getAttribute('draggable-data')) &&
      ((document.body.style.userSelect = 'none'),
      (document.body.style.webkitUserSelect = 'none'));
  }
  function S(C) {
    if (((i = !0), n.start)) {
      if (n.start(C, r) === !1) return !1;
      t.appendChild(l), (document.body.style.cursor = 'move');
    }
  }
  function k(C) {
    (i = a = !1),
      (document.body.style.cursor = ''),
      (document.body.style.userSelect = ''),
      (document.body.style.webkitUserSelect = ''),
      window.removeEventListener('mousemove', g),
      window.removeEventListener('mouseup', m),
      C &&
        (t.removeEventListener('mousedown', f),
        t.removeEventListener('touchstart', x),
        t.removeEventListener('dragstart', b));
  }
  return (
    t.addEventListener('mousedown', f),
    t.addEventListener('touchstart', x),
    t.addEventListener('dragstart', b),
    {
      destroy() {
        k(!0);
      },
    }
  );
}
const uu = 4e-3;
function du() {
  return {
    dirX: 0,
    dirY: 0,
    scrollSpeedFactor: 1,
  };
}
function hu(t, e, n, r) {
  const {
      node: o,
      left: s,
      top: i,
      bottom: a,
      sense: l,
      xScroll: c,
      yScroll: u,
    } = r,
    d = qn(t, o);
  n.scrollState || (n.scrollState = du());
  let h = 0,
    f = 0;
  d.x < s + l ? (h = -1) : d.x > e.width - l && (h = 1),
    d.y < i + Math.round(l / 2)
      ? (f = -1)
      : d.y > e.height - a - Math.round(l / 2) && (f = 1),
    (n.scrollState.dirX !== h || n.scrollState.dirY !== f) &&
      (gs(n), (n.scrollState.dirX = h), (n.scrollState.dirY = f)),
    ((c && n.scrollState.dirX !== 0) || (u && n.scrollState.dirY !== 0)) &&
      fu(n, r, {
        x: n.scrollState.dirX,
        y: n.scrollState.dirY,
      });
}
function fu(t, e, n) {
  t.autoScrollTimer ||
    (t.autoScrollTimer = setTimeout(() => {
      t.activeAutoScroll = setInterval(mu, 15, t, e, n);
    }, 250));
}
function gs(t) {
  (t.scrollSpeedFactor = 1),
    t.autoScrollTimer &&
      ((t.autoScrollTimer = clearTimeout(t.autoScrollTimer)),
      (t.activeAutoScroll = clearInterval(t.activeAutoScroll)));
}
function mu(t, e, n) {
  const { x: r, y: o } = n;
  (t.scrollSpeedFactor += uu), r !== 0 && gu(t, e, r), o !== 0 && pu(t, e, o);
}
function pu(t, e, n) {
  const r = e.node.scrollTop;
  ws(r + Math.round(e.sense / 3) * t.scrollSpeedFactor * n, 'scrollTop', e);
}
function gu(t, e, n) {
  const r = e.node.scrollLeft;
  ws(r + Math.round(e.sense / 3) * t.scrollSpeedFactor * n, 'scrollLeft', e);
}
function ws(t, e, n) {
  n.node[e] = t;
}
function wu(t) {
  return {
    tab: !0,
    'shift+tab': !0,
    arrowup: !0,
    arrowdown: !0,
    arrowright: !0,
    arrowleft: !0,
    enter: !0,
    escape: !0,
    f2: !0,
    home: !0,
    end: !0,
    'ctrl+home': !0,
    'ctrl+end': !0,
    'ctrl+z': t.undo,
    'ctrl+y': t.undo,
  };
}
function Sn(t, e, n, r, o, s) {
  const i = {};
  return (
    t && ((i.width = `${t}px`), (i.minWidth = `${t}px`)),
    e && (i.flexGrow = e),
    s && (i.height = `${s}px`),
    n &&
      ((i.position = 'sticky'),
      n.left && (i.left = `${r}px`),
      n.right && (i.right = `${o}px`)),
    i
  );
}
function xs(t, e, n) {
  let r = '';
  if (t.fixed)
    for (const o in t.fixed)
      r += t.fixed[o] === -1 ? 'wx-shadow ' : 'wx-fixed ';
  return (
    (r += e.rowspan > 1 ? 'wx-rowspan ' : ''),
    (r += e.colspan > 1 ? 'wx-colspan ' : ''),
    (r += e.vertical ? 'wx-vertical ' : ''),
    (r += n ? n(t) + ' ' : ''),
    r
  );
}
function xu(t) {
  const {
      row: e,
      column: n,
      cellStyle: r = null,
      columnStyle: o = null,
      children: s,
      reorder: i,
    } = t,
    [a, l] = _e(t.focusable),
    c = ge(ze),
    u = ne(c, 'focusCell'),
    d = $(
      () => Sn(n.width, n.flexgrow, n.fixed, n.left, n.right),
      [n.width, n.flexgrow, n.fixed, n.left, n.right],
    );
  function h(b, v) {
    let S = 'wx-cell';
    return (
      (S += n.fixed ? ' ' + (n.fixed === -1 ? 'wx-shadow' : 'wx-fixed') : ''),
      (S += b ? ' ' + b(n) : ''),
      (S += v ? ' ' + v(e, n) : ''),
      (S += n.treetoggle ? ' wx-tree-cell' : ''),
      S
    );
  }
  const f = $(() => h(o, r), [o, r, n, e]),
    g = $(
      () =>
        typeof n.draggable == 'function'
          ? n.draggable(e, n) !== !1
          : n.draggable,
      [n, e],
    ),
    m = O(null);
  F(() => {
    const b = u?.row === e.id && u?.column === n.id;
    m.current && a && b && m.current.focus();
  }, [u, a, e.id, n.id]);
  const x = T(() => {
    a &&
      !u &&
      c.exec('focus-cell', {
        row: e.id,
        column: n.id,
        eventSource: 'focus',
      });
  }, [c, a, u, e.id, n.id]);
  F(
    () => () => {
      a && u && (c.exec('focus-cell', { eventSource: 'destroy' }), l(!1));
    },
    [c, l],
  );
  const w = $(() => {
      const b = (n.fixed && n.fixed.left === -1) || n.fixed.right === -1,
        v = n.fixed && n.fixed.right;
      return [f, b ? 'wx-shadow' : '', v ? 'wx-fixed-right' : '']
        .filter(Boolean)
        .join(' ');
    }, [f, n]),
    y = n.cell;
  return /* @__PURE__ */ G('div', {
    className: 'wx-TSCaXsGV ' + w,
    ref: m,
    onFocus: x,
    style: d,
    'data-row-id': e.id,
    'data-col-id': n.id,
    tabIndex: a ? '0' : '-1',
    role: 'gridcell',
    'aria-colindex': n._colindex,
    'aria-readonly': n.editor ? void 0 : !0,
    children: [
      i && n.draggable
        ? g
          ? /* @__PURE__ */ p('i', {
              'draggable-data': 'true',
              className: 'wx-TSCaXsGV wx-draggable wxi-drag',
            })
          : /* @__PURE__ */ p('i', {
              className: 'wx-TSCaXsGV wx-draggable-stub',
            })
        : null,
      n.treetoggle
        ? /* @__PURE__ */ G(ve, {
            children: [
              /* @__PURE__ */ p('span', {
                style: { marginLeft: `${e.$level * 28}px` },
              }),
              e.$count
                ? /* @__PURE__ */ p('i', {
                    'data-action': 'toggle-row',
                    className: `wx-TSCaXsGV wx-table-tree-toggle wxi-menu-${e.open !== !1 ? 'down' : 'right'}`,
                  })
                : null,
            ],
          })
        : null,
      y
        ? /* @__PURE__ */ p(y, {
            api: c,
            row: e,
            column: n,
            onAction: ({ action: b, data: v }) => c.exec(b, v),
          })
        : s
          ? s()
          : Dt(e, n),
    ],
  });
}
function so(t, e) {
  let n, r;
  function o(a) {
    (n = a.clientX),
      (t.style.opacity = 1),
      (document.body.style.cursor = 'ew-resize'),
      (document.body.style.userSelect = 'none'),
      window.addEventListener('mousemove', s),
      window.addEventListener('mouseup', i),
      e && e.down && e.down(t);
  }
  function s(a) {
    (r = a.clientX - n), e && e.move && e.move(r);
  }
  function i() {
    (t.style.opacity = ''),
      (document.body.style.cursor = ''),
      (document.body.style.userSelect = ''),
      e && e.up && e.up(r),
      window.removeEventListener('mousemove', s),
      window.removeEventListener('mouseup', i);
  }
  return (
    t.addEventListener('mousedown', o),
    {
      destroy() {
        t.removeEventListener('mousedown', o);
      },
    }
  );
}
function yu({ filter: t, column: e, action: n, filterValue: r }) {
  function o({ value: s }) {
    n({ value: s, key: e.id });
  }
  return /* @__PURE__ */ p(wn, {
    ...(t.config ?? {}),
    value: r,
    onChange: o,
  });
}
function vu({ filter: t, column: e, action: n, filterValue: r }) {
  const o = ge(ze),
    s = ne(o, 'flatData'),
    i = $(() => t?.config?.options || e?.options || l(), [t, e, s]),
    a = $(() => t?.config?.template, [t]);
  function l() {
    const d = [];
    return (
      s.forEach((h) => {
        const f = ft(h, e);
        d.includes(f) || d.push(f);
      }),
      d.map((h) => ({ id: h, label: h }))
    );
  }
  function c({ value: d }) {
    n({ value: d, key: e.id });
  }
  function u(d) {
    d.key !== 'Tab' && d.preventDefault();
  }
  return /* @__PURE__ */ p('div', {
    style: { width: '100%' },
    onKeyDown: u,
    children: /* @__PURE__ */ p(So, {
      placeholder: '',
      clear: !0,
      ...(t?.config ?? {}),
      options: i,
      value: r,
      onChange: c,
      children: (d) => (a ? a(d) : d.label),
    }),
  });
}
const bu = {
  text: yu,
  richselect: vu,
};
function ku({ filter: t, column: e }) {
  const n = ge(ze),
    r = ne(n, 'filterValues');
  function o(i) {
    n.exec('filter-rows', i);
  }
  const s = $(() => bu[t.type], [t.type]);
  return /* @__PURE__ */ p(s, {
    filter: t,
    column: e,
    action: o,
    filterValue: r[e.id],
  });
}
function Su(t) {
  const {
      cell: e,
      column: n,
      row: r,
      lastRow: o,
      sortRow: s,
      columnStyle: i,
      bodyHeight: a,
      hasSplit: l,
    } = t,
    c = ge(ze),
    u = ne(c, 'sortMarks'),
    d = $(() => (u ? u[n.id] : void 0), [u, n.id]),
    h = O(),
    f = T(
      (I) => {
        h.current = e.flexgrow ? I.parentNode.clientWidth : e.width;
      },
      [e.flexgrow, e.width],
    ),
    g = T(
      (I, j) => {
        c.exec('resize-column', {
          id: e.id,
          width: Math.max(1, (h.current || 0) + I),
          inProgress: j,
        });
      },
      [c, e.id],
    ),
    m = T((I) => g(I, !0), [g]),
    x = T((I) => g(I, !1), [g]),
    w = T(
      (I) => {
        !n.sort ||
          e.filter ||
          c.exec('sort-rows', { key: e.id, add: I.ctrlKey });
      },
      [c, e.id, e.filter, n.sort],
    ),
    y = T(
      (I) => {
        I && I.stopPropagation(),
          c.exec('collapse-column', { id: e.id, row: r });
      },
      [c, e.id, r],
    ),
    b = T(
      (I) => {
        I.key === 'Enter' && y();
      },
      [y],
    ),
    v = T(
      (I) => {
        I.key === 'Enter' && !e.filter && w(I);
      },
      [w, e.filter],
    ),
    S = $(() => e.collapsed && n.collapsed, [e.collapsed, n.collapsed]),
    k = $(() => S && !l && e.collapsible !== 'header', [S, l, e.collapsible]),
    C = $(() => (k ? { top: -a / 2, position: 'absolute' } : {}), [k, a]),
    E = $(
      () =>
        Sn(
          e.width,
          e.flexgrow,
          n.fixed,
          n.left,
          e.right ?? n.right,
          e.height + (S && k ? a : 0),
        ),
      [
        e.width,
        e.flexgrow,
        n.fixed,
        n.left,
        e.right,
        n.right,
        e.height,
        S,
        k,
        a,
      ],
    ),
    A = $(() => xs(n, e, i), [n, e, i]),
    M = T(
      () => Object.fromEntries(Object.entries(e).filter(([I]) => I !== 'cell')),
      [e],
    ),
    _ = `wx-cell ${A} ${e.css || ''} wx-collapsed`,
    H = [
      'wx-cell',
      A,
      e.css || '',
      e.filter ? 'wx-filter' : '',
      n.fixed && n.fixed.right ? 'wx-fixed-right' : '',
    ]
      .filter(Boolean)
      .join(' '),
    P = O(null);
  return (
    F(() => {
      const I = P.current;
      if (!I) return;
      const j = so(I, { down: f, move: m, up: x });
      return () => {
        typeof j == 'function' && j();
      };
    }, [f, m, x, so]),
    S
      ? /* @__PURE__ */ p('div', {
          className: 'wx-RsQD74qC ' + _,
          style: E,
          role: 'button',
          'aria-label': `Expand column ${e.text || ''}`,
          'aria-expanded': !e.collapsed,
          tabIndex: 0,
          onKeyDown: b,
          onClick: y,
          'data-header-id': n.id,
          children: /* @__PURE__ */ p('div', {
            className: 'wx-RsQD74qC wx-text',
            style: C,
            children: e.text || '',
          }),
        })
      : /* @__PURE__ */ G('div', {
          className: 'wx-RsQD74qC ' + H,
          style: E,
          onClick: w,
          'data-header-id': n.id,
          tabIndex: !e._hidden && n.sort && !e.filter ? 0 : void 0,
          role: 'columnheader',
          'aria-colindex': e._colindex,
          'aria-colspan': e.colspan > 1 ? e.colspan : void 0,
          'aria-rowspan': e.rowspan > 1 ? e.rowspan : void 0,
          'aria-sort':
            !d?.order || e.filter
              ? 'none'
              : d?.order === 'asc'
                ? 'ascending'
                : 'descending',
          onKeyDown: v,
          children: [
            e.collapsible
              ? /* @__PURE__ */ p('div', {
                  className: 'wx-RsQD74qC wx-collapse',
                  role: 'button',
                  'aria-label': e.collapsed
                    ? 'Expand column'
                    : 'Collapse column',
                  'aria-expanded': !e.collapsed,
                  tabIndex: 0,
                  onKeyDown: b,
                  onClick: y,
                  children: /* @__PURE__ */ p('i', {
                    className: `wx-RsQD74qC wxi-angle-${e.collapsed ? 'down' : 'right'}`,
                  }),
                })
              : null,
            e.cell
              ? (() => {
                  const I = e.cell;
                  return /* @__PURE__ */ p(I, {
                    api: c,
                    cell: M(),
                    column: n,
                    row: r,
                    onAction: ({ action: j, data: J }) => c.exec(j, J),
                  });
                })()
              : e.filter
                ? /* @__PURE__ */ p(ku, { filter: e.filter, column: n })
                : /* @__PURE__ */ p('div', {
                    className: 'wx-RsQD74qC wx-text',
                    children: e.text || '',
                  }),
            n.resize && o && !e._hidden
              ? /* @__PURE__ */ p('div', {
                  className: 'wx-RsQD74qC wx-grip',
                  role: 'presentation',
                  'aria-label': 'Resize column',
                  ref: P,
                  onClick: (I) => I.stopPropagation(),
                  children: /* @__PURE__ */ p('div', {}),
                })
              : null,
            s
              ? /* @__PURE__ */ p('div', {
                  className: 'wx-RsQD74qC wx-sort',
                  children: d
                    ? /* @__PURE__ */ G(ve, {
                        children: [
                          typeof d.index < 'u'
                            ? /* @__PURE__ */ p('div', {
                                className: 'wx-RsQD74qC wx-order',
                                children: d.index + 1,
                              })
                            : null,
                          /* @__PURE__ */ p('i', {
                            className: `wx-RsQD74qC wxi-arrow-${d.order === 'asc' ? 'up' : 'down'}`,
                          }),
                        ],
                      })
                    : null,
                })
              : null,
          ],
        })
  );
}
function $u({ cell: t, column: e, row: n, columnStyle: r }) {
  const o = ge(ze),
    s = $(
      () =>
        Sn(
          t?.width,
          t?.flexgrow,
          e?.fixed,
          e?.left,
          t?.right ?? e?.right,
          t?.height,
        ),
      [t?.width, t?.flexgrow, e?.fixed, e?.left, t?.right, e?.right, t?.height],
    ),
    i = $(() => xs(e, t, r), [e, t, r]),
    a = T(
      () =>
        Object.fromEntries(
          Object.entries(t || {}).filter(([c]) => c !== 'cell'),
        ),
      [t],
    ),
    l =
      `wx-6Sdi3Dfd wx-cell ${i || ''} ${t?.css || ''}` +
      (e?.fixed && e?.fixed.right ? ' wx-fixed-right' : '');
  return /* @__PURE__ */ p('div', {
    className: l,
    style: s,
    children:
      !e?.collapsed && !t?.collapsed
        ? t?.cell
          ? As.createElement(t.cell, {
              api: o,
              cell: a(),
              column: e,
              row: n,
              onAction: ({ action: c, data: u }) => o.exec(c, u),
            })
          : /* @__PURE__ */ p('div', {
              className: 'wx-6Sdi3Dfd wx-text',
              children: t?.text || '',
            })
        : null,
  });
}
function io({
  deltaLeft: t,
  contentWidth: e,
  columns: n,
  type: r = 'header',
  columnStyle: o,
  bodyHeight: s,
}) {
  const i = ge(ze),
    a = ne(i, '_sizes'),
    l = ne(i, 'split'),
    c = $(() => a?.[`${r}RowHeights`], [a, r]),
    u = $(() => {
      let m = [];
      if (n && n.length) {
        const x = n[0][r].length;
        for (let w = 0; w < x; w++) {
          let y = 0;
          m.push([]),
            n.forEach((b, v) => {
              const S = { ...b[r][w] };
              if ((y || m[w].push(S), S.colspan > 1)) {
                if (((y = S.colspan - 1), !ur() && b.right)) {
                  let k = b.right;
                  for (let C = 1; C < S.colspan; C++) k -= n[v + C].width;
                  S.right = k;
                }
              } else y && y--;
            });
        }
      }
      return m;
    }, [n, r]),
    d = $(() => l?.left || l?.right, [l]);
  function h(m) {
    return n.find((x) => x.id === m);
  }
  function f(m, x) {
    let w = x;
    return m.rowspan && (w += m.rowspan - 1), w === u.length - 1;
  }
  function g(m, x, w) {
    if (!w.sort) return !1;
    for (let y = u.length - 1; y >= 0; y--) {
      const b = w.header[y];
      if (!b.filter && !b._hidden) return x === y;
    }
    return f(m, x);
  }
  return /* @__PURE__ */ p('div', {
    className: `wx-sAsPVaUK wx-${r}`,
    style: { paddingLeft: `${t}px`, width: `${e}px` },
    role: 'rowgroup',
    children: u.map((m, x) =>
      /* @__PURE__ */ p(
        'div',
        {
          className:
            r === 'header' ? 'wx-sAsPVaUK wx-h-row' : 'wx-sAsPVaUK wx-f-row',
          style: { height: `${c?.[x]}px`, display: 'flex' },
          role: 'row',
          children: m.map((w) => {
            const y = h(w.id);
            return r === 'header'
              ? /* @__PURE__ */ p(
                  Su,
                  {
                    cell: w,
                    columnStyle: o,
                    column: y,
                    row: x,
                    lastRow: f(w, x),
                    bodyHeight: s,
                    sortRow: g(w, x, y),
                    hasSplit: d,
                  },
                  w.id,
                )
              : /* @__PURE__ */ p(
                  $u,
                  {
                    cell: w,
                    columnStyle: o,
                    column: h(w.id),
                    row: x,
                  },
                  w.id,
                );
          }),
        },
        x,
      ),
    ),
  });
}
function Cu({ overlay: t }) {
  const e = ge(ze);
  function n(o) {
    return typeof o == 'function';
  }
  const r = t;
  return /* @__PURE__ */ p('div', {
    className: 'wx-1ty666CQ wx-overlay',
    children: n(t)
      ? /* @__PURE__ */ p(r, {
          onAction: ({ action: o, data: s }) => e.exec(o, s),
        })
      : t,
  });
}
function _u(t) {
  const { actions: e, editor: n } = t,
    [r, o] = B(n?.value || ''),
    s = O(null);
  F(() => {
    s.current && s.current.focus();
  }, []);
  function i() {
    s.current && (o(s.current.value), e.updateValue(s.current.value));
  }
  function a({ key: l }) {
    l === 'Enter' && e.save();
  }
  return /* @__PURE__ */ p('input', {
    className: 'wx-e7Ao5ejY wx-text',
    onInput: i,
    onKeyDown: a,
    ref: s,
    type: 'text',
    value: r,
  });
}
function Nu({ actions: t, editor: e, onAction: n }) {
  const [r, o] = B(e?.value),
    [s, i] = B(e?.renderedValue),
    [a, l] = B(e?.options || []),
    c = $(() => e?.config?.template, [e]),
    u = $(() => e?.config?.cell, [e]),
    d = $(() => (a || []).findIndex((y) => y.id === r), [a, r]),
    h = O(null),
    f = O(null),
    g = T(
      (y) => {
        (h.current = y.navigate), (f.current = y.keydown), h.current(d);
      },
      [d, h],
    ),
    m = T(
      (y) => {
        const b = y?.target?.value ?? '';
        i(b);
        const v = b
          ? (e?.options || []).filter((S) =>
              (S.label || '').toLowerCase().includes(b.toLowerCase()),
            )
          : e?.options || [];
        l(v), v.length ? h.current(-1 / 0) : h.current(null);
      },
      [e],
    ),
    x = O(null);
  F(() => {
    x.current && x.current.focus();
  }, []),
    F(() => {
      o(e?.value), i(e?.renderedValue), l(e?.options || []);
    }, [e]);
  const w = T(
    ({ id: y }) => {
      t.updateValue(y), t.save();
    },
    [t],
  );
  return /* @__PURE__ */ G(ve, {
    children: [
      /* @__PURE__ */ p('input', {
        className: 'wx-0UYfSd1x wx-input',
        ref: x,
        value: s ?? '',
        onChange: m,
        onKeyDown: (y) => (f.current ? f.current(y, d) : void 0),
      }),
      /* @__PURE__ */ p(gn, {
        items: a,
        onReady: g,
        onSelect: w,
        children: ({ option: y }) =>
          c
            ? c(y)
            : u
              ? /* @__PURE__ */ p(u, { data: y, onAction: n })
              : y.label,
      }),
    ],
  });
}
function Mu({ actions: t, editor: e, onAction: n }) {
  const [r] = B(() => e.value || /* @__PURE__ */ new Date()),
    [o] = B(() => e.config?.template),
    [s] = B(() => e.config?.cell);
  function i({ value: l }) {
    t.updateValue(l), t.save();
  }
  const a = O(null);
  return (
    F(() => {
      a.current && a.current.focus(),
        typeof window < 'u' &&
          window.getSelection &&
          window.getSelection().removeAllRanges();
    }, []),
    /* @__PURE__ */ G(ve, {
      children: [
        /* @__PURE__ */ p('div', {
          className: 'wx-lNWNYUb6 wx-value',
          ref: a,
          tabIndex: 0,
          onClick: () => t.cancel(),
          onKeyDown: (l) => l.preventDefault(),
          children: o
            ? o(r)
            : s
              ? /* @__PURE__ */ p(s, { data: e.value, onAction: n })
              : /* @__PURE__ */ p('span', {
                  className: 'wx-lNWNYUb6 wx-text',
                  children: e.renderedValue,
                }),
        }),
        /* @__PURE__ */ p(Tt, {
          width: 'auto',
          children: /* @__PURE__ */ p(ko, {
            value: r,
            onChange: i,
            buttons: e.config?.buttons,
          }),
        }),
      ],
    })
  );
}
function Tu(t) {
  const { actions: e, editor: n } = t,
    r = t.onAction ?? t.onaction,
    o = n.config || {},
    [s] = B(n.options.find((m) => m.id === n.value)),
    [i] = B(n.value),
    [a] = B(n.options),
    l = $(() => a.findIndex((m) => m.id === i), [a, i]);
  function c({ id: m }) {
    e.updateValue(m), e.save();
  }
  let u;
  const [d, h] = B();
  function f(m) {
    (u = m.navigate), h(() => m.keydown), u(l);
  }
  const g = O(null);
  return (
    F(() => {
      g.current && g.current.focus(),
        typeof window < 'u' &&
          window.getSelection &&
          window.getSelection().removeAllRanges();
    }, []),
    /* @__PURE__ */ G(ve, {
      children: [
        /* @__PURE__ */ p('div', {
          ref: g,
          className: 'wx-ywGRk611 wx-value',
          tabIndex: 0,
          onClick: () => e.cancel(),
          onKeyDown: (m) => {
            d(m, l), m.preventDefault();
          },
          children: o.template
            ? o.template(s)
            : o.cell
              ? (() => {
                  const m = o.cell;
                  return /* @__PURE__ */ p(m, { data: s, onAction: r });
                })()
              : /* @__PURE__ */ p('span', {
                  className: 'wx-ywGRk611 wx-text',
                  children: n.renderedValue,
                }),
        }),
        /* @__PURE__ */ p(gn, {
          items: a,
          onReady: f,
          onSelect: c,
          children: ({ option: m }) =>
            o.template
              ? o.template(m)
              : o.cell
                ? (() => {
                    const x = o.cell;
                    return /* @__PURE__ */ p(x, { data: m, onAction: r });
                  })()
                : m.label,
        }),
      ],
    })
  );
}
const Du = {
  text: _u,
  combo: Nu,
  datepicker: Mu,
  richselect: Tu,
};
function Eu({ column: t, row: e }) {
  const n = ge(ze),
    r = ne(n, 'editor'),
    o = T(
      (g, m) => {
        n.exec('close-editor', { ignore: g }),
          m &&
            n.exec('focus-cell', {
              ...m,
              eventSource: 'click',
            });
      },
      [n],
    ),
    s = T(
      (g) => {
        const m = g ? null : { row: r?.id, column: r?.column };
        o(!1, m);
      },
      [r, o],
    ),
    i = T(() => {
      o(!0, { row: r?.id, column: r?.column });
    }, [r, o]),
    a = T(
      (g) => {
        n.exec('editor', { value: g });
      },
      [n],
    ),
    l = T(
      (g) => {
        g.key === 'Enter' && r && i();
      },
      [r, i],
    ),
    c = $(
      () => Sn(t.width, t.flexgrow, t.fixed, t.left, t.right),
      [t.width, t.flexgrow, t.fixed, t.left, t.right],
    ),
    u = $(() => {
      let g = t.editor;
      typeof g == 'function' && (g = g(e, t));
      let m = typeof g == 'string' ? g : g.type;
      return Du[m];
    }, [t, e]),
    d = O(null);
  F(() => {
    if (!d.current) return;
    const g = Bt(d.current, () => s(!0));
    return () => {
      typeof g == 'function' && g();
    };
  }, [s]),
    F(() => {
      d.current && typeof c == 'string' && d.current.setAttribute('style', c);
    }, [c]);
  const h = typeof e.$parent < 'u' ? 'gridcell' : 'cell',
    f = typeof e.$parent < 'u' ? !t.editor : void 0;
  return /* @__PURE__ */ p('div', {
    className: 'wx-8l724t2g wx-cell wx-editor',
    ref: d,
    style: typeof c == 'object' && c !== null ? c : void 0,
    role: h,
    'aria-readonly': f,
    tabIndex: -1,
    onClick: (g) => g.stopPropagation(),
    onDoubleClick: (g) => g.stopPropagation(),
    onKeyDown: l,
    children: u
      ? /* @__PURE__ */ p(u, {
          editor: r,
          actions: { save: s, cancel: i, updateValue: a },
          onAction: ({ action: g, data: m }) => n.exec(g, m),
        })
      : null,
  });
}
function ao(t) {
  const { columns: e, type: n, columnStyle: r } = t,
    o = ge(ze),
    { filterValues: s, _columns: i, _sizes: a } = o.getState();
  function l(c) {
    return r ? ' ' + r(c) : '';
  }
  return /* @__PURE__ */ p(ve, {
    children: e.map((c, u) =>
      /* @__PURE__ */ p(
        'tr',
        {
          children: c.map((d) => {
            const h = i.find((m) => m.id == d.id),
              f = `wx-print-cell-${n}${l(h)}${d.filter ? ' wx-print-cell-filter' : ''}${d.vertical ? ' wx-vertical' : ''}`,
              g = d.cell;
            return /* @__PURE__ */ p(
              'th',
              {
                style: xo(cs(d, a.columnWidth)),
                className: 'wx-Gy81xq2u ' + f,
                rowSpan: d.rowspan,
                colSpan: d.colspan,
                children: g
                  ? /* @__PURE__ */ p(g, {
                      api: o,
                      cell: Object.fromEntries(
                        Object.entries(d).filter(([m]) => m !== 'cell'),
                      ),
                      column: h,
                      row: u,
                    })
                  : d.filter
                    ? /* @__PURE__ */ p('div', {
                        className: 'wx-Gy81xq2u wx-print-filter',
                        children: kc(s, i, d),
                      })
                    : /* @__PURE__ */ p('div', {
                        className: 'wx-Gy81xq2u wx-text',
                        children: d.text ?? '',
                      }),
              },
              d.id,
            );
          }),
        },
        u,
      ),
    ),
  });
}
function Ru(t) {
  const {
      columns: e,
      rowStyle: n,
      columnStyle: r,
      cellStyle: o,
      header: s,
      footer: i,
      reorder: a,
    } = t,
    l = ge(ze),
    { flatData: c, _sizes: u } = l.getState(),
    d = s && Xr(e, 'header', u.headerRowHeights),
    h = i && Xr(e, 'footer', u.footerRowHeights);
  function f(m, x) {
    let w = '';
    return (w += r ? ' ' + r(x) : ''), (w += o ? ' ' + o(m, x) : ''), w;
  }
  function g(m, x) {
    return typeof x.draggable == 'function'
      ? x.draggable(m, x) !== !1
      : x.draggable;
  }
  return /* @__PURE__ */ G('table', {
    className: `wx-8NTMLH0z wx-print-grid ${e.some((m) => m.flexgrow) ? 'wx-flex-columns' : ''}`,
    children: [
      s
        ? /* @__PURE__ */ p('thead', {
            children: /* @__PURE__ */ p(ao, {
              columns: d,
              type: 'header',
              columnStyle: r,
            }),
          })
        : null,
      /* @__PURE__ */ p('tbody', {
        children: c.map((m, x) =>
          /* @__PURE__ */ p(
            'tr',
            {
              className: 'wx-8NTMLH0z wx-row' + (n ? ' ' + n(m) : ''),
              children: e.map((w) =>
                w.collapsed
                  ? null
                  : /* @__PURE__ */ G(
                      'td',
                      {
                        className: `wx-8NTMLH0z wx-print-cell wx-cell ${f(m, w)}`,
                        style: xo(cs(w, u.columnWidth)),
                        children: [
                          a && w.draggable
                            ? /* @__PURE__ */ p('span', {
                                className: 'wx-8NTMLH0z wx-print-draggable',
                                children: g(m, w)
                                  ? /* @__PURE__ */ p('i', {
                                      className: 'wx-8NTMLH0z wxi-drag',
                                    })
                                  : null,
                              })
                            : null,
                          w.treetoggle
                            ? /* @__PURE__ */ G(ve, {
                                children: [
                                  /* @__PURE__ */ p('span', {
                                    style: { marginLeft: m.$level * 28 + 'px' },
                                  }),
                                  m.$count
                                    ? /* @__PURE__ */ p('i', {
                                        className: `wx-8NTMLH0z wx-print-grid-tree-toggle wxi-menu-${m.open !== !1 ? 'down' : 'right'}`,
                                      })
                                    : null,
                                ],
                              })
                            : null,
                          w.cell
                            ? (() => {
                                const y = w.cell;
                                return /* @__PURE__ */ p(y, {
                                  api: l,
                                  row: m,
                                  column: w,
                                });
                              })()
                            : /* @__PURE__ */ p('span', { children: Dt(m, w) }),
                        ],
                      },
                      w.id,
                    ),
              ),
            },
            x,
          ),
        ),
      }),
      i
        ? /* @__PURE__ */ p('tfoot', {
            children: /* @__PURE__ */ p(ao, {
              columns: h,
              type: 'footer',
              columnStyle: r,
            }),
          })
        : null,
    ],
  });
}
function Au(t) {
  const { config: e, ...n } = t,
    r = ge(ze),
    { _skin: o, _columns: s } = r.getState(),
    i = $(() => xc(s, e), []),
    a = O(null);
  return (
    F(() => {
      const l = document.body;
      l.classList.add('wx-print');
      const c = a.current;
      if (!c) return;
      const u = c.cloneNode(!0);
      l.appendChild(u);
      const d = `@media print { @page { size: ${e.paper} ${e.mode}; }`,
        h = document.createElement('style');
      h.setAttribute('type', 'text/css'),
        h.setAttribute('media', 'print'),
        document.getElementsByTagName('head')[0].appendChild(h),
        h.appendChild(document.createTextNode(d)),
        window.print(),
        h.remove(),
        l.classList.remove('wx-print'),
        u.remove();
    }, []),
    /* @__PURE__ */ p('div', {
      className: `wx-4zwCKA7C wx-${o}-theme wx-print-container`,
      ref: a,
      children: i.map((l, c) =>
        /* @__PURE__ */ p(
          'div',
          {
            className: 'wx-4zwCKA7C wx-print-grid-wrapper',
            children: /* @__PURE__ */ p(Ru, { columns: l, ...n }),
          },
          c,
        ),
      ),
    })
  );
}
function Lu(t) {
  const {
      header: e,
      footer: n,
      overlay: r,
      multiselect: o,
      reorder: s,
      onreorder: i,
      rowStyle: a,
      columnStyle: l,
      cellStyle: c,
      autoRowHeight: u,
      resize: d,
      clientWidth: h,
      clientHeight: f,
      responsiveLevel: g,
    } = t,
    m = ge(ze),
    x = ne(m, 'dynamic'),
    w = ne(m, '_columns'),
    y = ne(m, 'flatData'),
    b = ne(m, 'split'),
    v = ne(m, '_sizes'),
    [S, k] = cn(m, 'selectedRows'),
    C = ne(m, 'select'),
    E = ne(m, 'editor'),
    A = ne(m, 'tree'),
    M = ne(m, 'focusCell'),
    _ = ne(m, '_print'),
    H = ne(m, 'undo'),
    [P, I] = B(0);
  F(() => {
    I(Ms());
  }, []);
  const [j, J] = B(0),
    [te, ae] = B(0),
    Z = $(() => (w || []).some((D) => !D.hidden && D.flexgrow), [w]),
    q = $(() => v?.rowHeight || 0, [v]),
    W = O(null),
    [L, z] = B(null),
    [de, he] = B(null),
    fe = $(() => {
      let D = [],
        Q = 0;
      return (
        b &&
          b.left &&
          ((D = (w || [])
            .slice(0, b.left)
            .filter((ie) => !ie.hidden)
            .map((ie) => ({ ...ie }))),
          D.forEach((ie) => {
            (ie.fixed = { left: 1 }), (ie.left = Q), (Q += ie.width);
          }),
          D.length && (D[D.length - 1].fixed = { left: -1 })),
        { columns: D, width: Q }
      );
    }, [b, w]),
    ue = $(() => {
      let D = [],
        Q = 0;
      if (b && b.right) {
        D = (w || [])
          .slice(b.right * -1)
          .filter((ie) => !ie.hidden)
          .map((ie) => ({ ...ie }));
        for (let ie = D.length - 1; ie >= 0; ie--) {
          const be = D[ie];
          (be.fixed = { right: 1 }), (be.right = Q), (Q += be.width);
        }
        D.length && (D[0].fixed = { right: -1 });
      }
      return { columns: D, width: Q };
    }, [b, w]),
    V = $(() => {
      const D = (w || [])
        .slice(b?.left || 0, (w || []).length - (b?.right ?? 0))
        .filter((Q) => !Q.hidden);
      return (
        D.forEach((Q) => {
          Q.fixed = 0;
        }),
        D
      );
    }, [w, b]),
    ee = $(
      () => (w || []).reduce((D, Q) => (Q.hidden || (D += Q.width), D), 0),
      [w],
    ),
    K = 1;
  function se(D, Q, ie) {
    let be = Q,
      Me = D;
    if (V.length) {
      let Se = V.length;
      for (let pe = D; pe >= 0; pe--)
        V[pe][ie].forEach((Ee) => {
          Ee.colspan > 1 && pe > D - Ee.colspan && pe < Se && (Se = pe);
        });
      if (Se !== V.length && Se < D) {
        for (let pe = Se; pe < D; pe++) be -= V[pe].width;
        Me = Se;
      }
    }
    return { index: Me, delta: be };
  }
  const re = $(() => {
      let D, Q, ie;
      const be = j,
        Me = j + (h || 0);
      let Se = 0,
        pe = 0,
        Ee = 0,
        Ze = 0;
      V.forEach((at, xt) => {
        be > Ee && ((Se = xt), (Ze = Ee)),
          (Ee = Ee + at.width),
          Me > Ee && (pe = xt + K);
      });
      const tt = { header: 0, footer: 0 };
      for (let at = pe; at >= Se; at--)
        ['header', 'footer'].forEach((xt) => {
          V[at] &&
            V[at][xt].forEach((Rs) => {
              const _n = Rs.colspan;
              if (_n && _n > 1) {
                const xr = _n - (pe - at + 1);
                xr > 0 && (tt[xt] = Math.max(tt[xt], xr));
              }
            });
        });
      const wt = se(Se, Ze, 'header'),
        Jt = se(Se, Ze, 'footer'),
        Rt = wt.delta,
        Zt = wt.index,
        en = Jt.delta,
        Cn = Jt.index;
      return (
        Z && ee > (h || 0)
          ? (D = Q = ie = [...fe.columns, ...V, ...ue.columns])
          : ((D = [...fe.columns, ...V.slice(Se, pe + 1), ...ue.columns]),
            (Q = [
              ...fe.columns,
              ...V.slice(Zt, pe + tt.header + 1),
              ...ue.columns,
            ]),
            (ie = [
              ...fe.columns,
              ...V.slice(Cn, pe + tt.footer + 1),
              ...ue.columns,
            ])),
        {
          data: D || [],
          header: Q || [],
          footer: ie || [],
          d: Ze,
          df: en,
          dh: Rt,
        }
      );
    }, [V, fe, ue, j, h, Z, ee]),
    $e = $(() => (e && v?.headerHeight) || 0, [e, v]),
    De = $(() => (n && v?.footerHeight) || 0, [n, v]),
    Ae = $(() => (h && f ? ee >= h : !1), [h, f, ee]),
    Ke = $(() => (f || 0) - $e - De - (Ae ? P : 0), [f, $e, De, Ae, P]),
    je = $(() => Math.ceil((Ke || 0) / (q || 1)) + 1, [Ke, q]),
    qe = O([]),
    [Be, Ue] = B(0),
    [He, R] = B(void 0),
    X = $(() => {
      let D = 0,
        Q = 0;
      if (u) {
        let Me = te;
        for (; Me > 0; ) (Me -= qe.current[D] || q), D++;
        Q = te - Me;
        for (let Se = Math.max(0, D - 2 - 1); Se < D; Se++)
          Q -= qe.current[D - Se] || q;
        D = Math.max(0, D - 2);
      } else
        (D = Math.floor(te / (q || 1))),
          (D = Math.max(0, D - 2)),
          (Q = D * (q || 0));
      const ie = x ? x.rowCount : (y || []).length,
        be = Math.min(ie, D + (je || 0) + 2);
      return { d: Q, start: D, end: be };
    }, [u, te, q, x, y, je]),
    we = $(() => {
      const D = x ? x.rowCount : (y || []).length,
        Q = D * (q || 0);
      return u ? Be + X.d + (D - (He || 0)) * (q || 0) : Q;
    }, [x, y, q, u, Be, X.d, He]),
    oe = $(
      () => (h && f ? we + $e + De >= f - (ee >= (h || 0) ? P : 0) : !1),
      [h, f, we, $e, De, ee, P],
    ),
    me = $(
      () => (Z && ee <= (h || 0) ? (h || 0) - 0 - (oe ? P : 0) : ee),
      [Z, ee, h, oe, P, Ae],
    ),
    Ne = $(
      () =>
        Z && ee <= (h || 0) ? h || 0 : me < (h || 0) ? ee + (oe ? P : 0) : -1,
      [Z, ee, h, me, oe, P],
    ),
    Re = O({});
  F(() => {
    if (x && (Re.current.start !== X.start || Re.current.end !== X.end)) {
      const { start: D, end: Q } = X;
      (Re.current = { start: D, end: Q }),
        m && m.exec && m.exec('request-data', { row: { start: D, end: Q } });
    }
  }, [x, X, m]);
  const N = $(() => (x ? y || [] : (y || []).slice(X.start, X.end)), [x, y, X]),
    Y = $(
      () => (S || []).filter((D) => (N || []).some((Q) => Q.id === D)),
      [k, N],
    ),
    U = $(() => X.start, [X.start]),
    le = T((D) => {
      ae(D.target.scrollTop), J(D.target.scrollLeft);
    }, []),
    ye = T((D) => {
      D.shiftKey && D.preventDefault(),
        W.current && W.current.focus && W.current.focus();
    }, []),
    xe = T(() => !!(w || []).find((D) => !!D.draggable), [w]),
    Ce = O(null),
    Te = O(null),
    $s = O({
      dblclick: (D, Q) => {
        const ie = { id: D, column: In(Q, 'data-col-id') };
        m.exec('open-editor', ie);
      },
      click: (D, Q) => {
        if (Ce.current) return;
        const ie = In(Q, 'data-col-id'),
          be = m.getState().focusCell;
        if (
          ((!be || be.row !== D || be.column !== ie) &&
            m.exec('focus-cell', { row: D, column: ie, eventSource: 'click' }),
          C === !1)
        )
          return;
        const Me = o && Q.ctrlKey,
          Se = o && Q.shiftKey,
          pe = m.getState().selectedRows;
        (pe.length !== 1 || pe[0] !== D) &&
          C &&
          m.exec('select-row', { id: D, toggle: Me, range: Se });
      },
      'toggle-row': (D) => {
        const Q = m.getRow(D);
        m.exec(Q.open !== !1 ? 'close-row' : 'open-row', { id: D });
      },
      'ignore-click': () => !1,
    }),
    Qt = $(
      () => ({
        top: $e,
        bottom: De,
        left: fe.width,
        xScroll: Ae,
        yScroll: oe,
        sense: u && de ? de.offsetHeight : Math.max(v?.rowHeight || 0, 40),
        node: W.current && W.current.firstElementChild,
      }),
      [$e, De, fe.width, Ae, oe, u, de, v],
    );
  function Cs(D, Q) {
    const { container: ie, sourceNode: be, from: Me } = Q;
    if (xe() && !be.getAttribute('draggable-data')) return !1;
    z(Me), m.getRow(Me).open && m.exec('close-row', { id: Me, nested: !0 });
    const Se = Oe(be, 'data-id'),
      pe = Se.cloneNode(!0);
    pe.classList.remove('wx-selected'),
      pe
        .querySelectorAll('[tabindex]')
        .forEach((wt) => wt.setAttribute('tabindex', '-1')),
      ie.appendChild(pe),
      he(pe);
    const Ee = j - re.d,
      Ze = oe ? P : 0;
    ie.style.width =
      Math.min((h || 0) - Ze, Z && ee <= (h || 0) ? me : me - Ze) + Ee + 'px';
    const tt = an(Se);
    (Q.offset = {
      x: Ee,
      y: -Math.round(tt.height / 2),
    }),
      Te.current || (Te.current = D.clientY);
  }
  function _s(D, Q) {
    const { from: ie } = Q,
      be = Q.pos,
      Me = an(W.current);
    be.x = Me.x;
    const Se = Qt.top;
    if (be.y < Se) be.y = Se;
    else {
      const pe =
        Me.height - (Ae && P > 0 ? P : Math.round(Qt.sense / 2)) - Qt.bottom;
      be.y > pe && (be.y = pe);
    }
    if (W.current.contains(Q.targetNode)) {
      const pe = Oe(Q.targetNode, 'data-id'),
        Ee = Nt(pe?.getAttribute('data-id'));
      if (Ee && Ee !== ie) {
        Q.to = Ee;
        const Ze = u ? de?.offsetHeight : v?.rowHeight;
        if (te === 0 || be.y > Se + Ze - 1) {
          const tt = pe.getBoundingClientRect(),
            wt = an(de).y,
            Jt = tt.y,
            Rt = wt > Jt ? -1 : 1,
            Zt = Rt === 1 ? 'after' : 'before',
            en = Math.abs(m.getRowIndex(ie) - m.getRowIndex(Ee)),
            Cn = en !== 1 ? (Zt === 'before' ? 'after' : 'before') : Zt;
          if (
            en === 1 &&
            ((Rt === -1 && D.clientY > Te.current) ||
              (Rt === 1 && D.clientY < Te.current))
          )
            return;
          (Te.current = D.clientY),
            m.exec('move-item', {
              id: ie,
              target: Ee,
              mode: Cn,
              inProgress: !0,
            });
        }
      }
      i && i({ event: D, context: Q });
    }
    hu(D, Me, Q, Qt);
  }
  function Ns(D, Q) {
    const { from: ie, to: be } = Q;
    m.exec('move-item', {
      id: ie,
      target: be,
      inProgress: !1,
    }),
      (Ce.current = setTimeout(() => {
        Ce.current = 0;
      }, 1)),
      z(null),
      he(null),
      (Te.current = null),
      gs(Q);
  }
  function Ms() {
    const D = document.createElement('div');
    (D.style.cssText =
      'position:absolute;left:-1000px;width:100px;padding:0px;margin:0px;min-height:100px;overflow-y:scroll;'),
      document.body.appendChild(D);
    const Q = D.offsetWidth - D.clientWidth;
    return document.body.removeChild(D), Q;
  }
  const Ts = $(() => (Ne > 0 ? { width: `${Ne}px` } : void 0), [Ne]),
    mr = O(null);
  function Ds() {
    Promise.resolve().then(() => {
      let D = 0,
        Q = U;
      const ie = mr.current;
      ie &&
        (Array.from(ie.children).forEach((be, Me) => {
          (qe.current[U + Me] = be.offsetHeight), (D += be.offsetHeight), Q++;
        }),
        Ue(D),
        R(Q));
    });
  }
  F(() => {
    N && u && Ds();
  }, [N, u, U]);
  let [gt, $n] = B();
  F(() => {
    if (M && (!C || !Y.length || Y.includes(M.row))) $n({ ...M });
    else if (N.length && re.data.length) {
      if (
        !gt ||
        (Y.length && !Y.includes(gt.row)) ||
        N.findIndex((D) => D.id == gt.row) === -1 ||
        re.data.findIndex((D) => D.id == gt.column && !D.collapsed) === -1
      ) {
        const D = Y[0] || N[0].id,
          Q = re.data.findIndex((ie) => !ie.collapsed);
        $n(Q !== -1 ? { row: D, column: re.data[Q].id } : null);
      }
    } else $n(null);
  }, [M]);
  const pr = O(null);
  F(() => {
    const D = W.current;
    if (!D) return;
    const Q = iu(D, d);
    return () => {
      typeof Q == 'function' && Q();
    };
  }, [d]);
  const gr = O({});
  Object.assign(gr.current, {
    start: Cs,
    move: _s,
    end: Ns,
    getReorder: () => s,
    getDraggableInfo: () => ({ hasDraggable: xe() }),
  }),
    F(() => {
      const D = W.current;
      return D ? cu(D, gr).destroy : void 0;
    }, [s, W.current]),
    F(() => {
      const D = W.current;
      return D
        ? dr(D, {
            keys: wu({ undo: H }),
            exec: (Q) => m.exec('hotkey', Q),
          }).destroy
        : void 0;
    }, [m, H]);
  const Xt = O({
    scroll: m.getReactiveState().scroll,
  });
  (Xt.current.getWidth = () => (h || 0) - (oe ? P : 0)),
    (Xt.current.getHeight = () => Ke),
    (Xt.current.getScrollMargin = () => fe.width + ue.width),
    F(() => {
      Pc(pr.current, Xt.current);
    }, []);
  const wr = O(null);
  F(() => {
    const D = wr.current;
    if (!D) return;
    const Q = [];
    return (
      Q.push(
        Bt(D, () => m.exec('focus-cell', { eventSource: 'click' })).destroy,
      ),
      Q.push(Xs(D, $s.current)),
      () => Q.forEach((ie) => ie())
    );
  }, []);
  const Es = `wx-grid ${g ? `wx-responsive-${g}` : ''}`;
  return /* @__PURE__ */ G(ve, {
    children: [
      /* @__PURE__ */ p('div', {
        className: 'wx-4VuBwK2D ' + Es,
        style: {
          '--header-height': `${$e}px`,
          '--footer-height': `${De}px`,
          '--split-left-width': `${fe.width}px`,
          '--split-right-width': `${ue.width}px`,
        },
        children: /* @__PURE__ */ p('div', {
          ref: W,
          className: 'wx-4VuBwK2D wx-table-box',
          style: Ts,
          role: A ? 'treegrid' : 'grid',
          'aria-colcount': re.data.length,
          'aria-rowcount': N.length,
          'aria-multiselectable': A && o ? !0 : void 0,
          tabIndex: -1,
          children: /* @__PURE__ */ G('div', {
            ref: pr,
            className: 'wx-4VuBwK2D wx-scroll',
            style: {
              overflowX: Ae ? 'scroll' : 'hidden',
              overflowY: oe ? 'scroll' : 'hidden',
            },
            onScroll: le,
            children: [
              e
                ? /* @__PURE__ */ p('div', {
                    className: 'wx-4VuBwK2D wx-header-wrapper',
                    children: /* @__PURE__ */ p(io, {
                      contentWidth: me,
                      deltaLeft: re.dh,
                      columns: re.header,
                      columnStyle: l,
                      bodyHeight: Ke - +n,
                    }),
                  })
                : null,
              /* @__PURE__ */ G('div', {
                ref: wr,
                className: 'wx-4VuBwK2D wx-body',
                style: { width: `${me}px`, height: `${we}px` },
                onMouseDown: (D) => ye(D),
                children: [
                  r ? /* @__PURE__ */ p(Cu, { overlay: r }) : null,
                  /* @__PURE__ */ p('div', {
                    ref: mr,
                    className: 'wx-4VuBwK2D wx-data',
                    style: {
                      paddingTop: `${X.d}px`,
                      paddingLeft: `${re.d}px`,
                    },
                    children: N.map((D, Q) => {
                      const ie = S.indexOf(D.id) !== -1,
                        be = L === D.id,
                        Me =
                          'wx-row' +
                          (u ? ' wx-autoheight' : '') +
                          (a ? ' ' + a(D) : '') +
                          (ie ? ' wx-selected' : '') +
                          (be ? ' wx-inactive' : ''),
                        Se = u ? { minHeight: `${q}px` } : { height: `${q}px` };
                      return /* @__PURE__ */ p(
                        'div',
                        {
                          className: 'wx-4VuBwK2D ' + Me,
                          'data-id': D.id,
                          'data-context-id': D.id,
                          style: Se,
                          role: 'row',
                          'aria-rowindex': Q,
                          'aria-expanded': D.open,
                          'aria-level': A ? D.$level + 1 : void 0,
                          'aria-selected': A ? ie : void 0,
                          tabIndex: -1,
                          children: re.data.map((pe) =>
                            pe.collapsed
                              ? /* @__PURE__ */ p(
                                  'div',
                                  {
                                    className:
                                      'wx-4VuBwK2D wx-cell wx-collapsed',
                                  },
                                  pe.id,
                                )
                              : E?.id === D.id && E.column == pe.id
                                ? /* @__PURE__ */ p(
                                    Eu,
                                    { row: D, column: pe },
                                    pe.id,
                                  )
                                : /* @__PURE__ */ p(
                                    xu,
                                    {
                                      row: D,
                                      column: pe,
                                      columnStyle: l,
                                      cellStyle: c,
                                      reorder: s,
                                      focusable:
                                        gt?.row === D.id && gt?.column == pe.id,
                                    },
                                    pe.id,
                                  ),
                          ),
                        },
                        D.id,
                      );
                    }),
                  }),
                ],
              }),
              n && (y || []).length
                ? /* @__PURE__ */ p(io, {
                    type: 'footer',
                    contentWidth: me,
                    deltaLeft: re.df,
                    columns: re.footer,
                    columnStyle: l,
                  })
                : null,
            ],
          }),
        }),
      }),
      _
        ? /* @__PURE__ */ p(Au, {
            config: _,
            rowStyle: a,
            columnStyle: l,
            cellStyle: c,
            header: e,
            footer: n,
            reorder: s,
          })
        : null,
    ],
  });
}
const Iu = (t) =>
    t
      .split('-')
      .map((e) => (e ? e.charAt(0).toUpperCase() + e.slice(1) : ''))
      .join(''),
  Wu = mt(function (
    {
      data: t = [],
      columns: e = [],
      rowStyle: n = null,
      columnStyle: r = null,
      cellStyle: o = null,
      selectedRows: s,
      select: i = !0,
      multiselect: a = !1,
      header: l = !0,
      footer: c = !1,
      dynamic: u = null,
      overlay: d = null,
      reorder: h = !1,
      onReorder: f = null,
      autoRowHeight: g = !1,
      sizes: m,
      split: x,
      tree: w = !1,
      autoConfig: y = !1,
      init: b = null,
      responsive: v = null,
      sortMarks: S,
      undo: k = !1,
      ...C
    },
    E,
  ) {
    const A = O();
    A.current = C;
    const M = $(() => new Wc(yo), []),
      _ = $(() => M.in, [M]),
      H = O(null);
    H.current === null &&
      ((H.current = new No((V, ee) => {
        const K = 'on' + Iu(V);
        A.current && A.current[K] && A.current[K](ee);
      })),
      _.setNext(H.current));
    const P = $(
        () => ({
          getState: M.getState.bind(M),
          getReactiveState: M.getReactive.bind(M),
          getStores: () => ({ data: M }),
          exec: _.exec,
          setNext: (V) => ((H.current = H.current.setNext(V)), H.current),
          intercept: _.intercept.bind(_),
          on: _.on.bind(_),
          detach: _.detach.bind(_),
          getRow: M.getRow.bind(M),
          getRowIndex: M.getRowIndex.bind(M),
          getColumn: M.getColumn.bind(M),
        }),
        [M, _],
      ),
      [I, j] = B(0),
      [J, te] = B(0),
      [ae, Z] = B(null),
      [q, W] = B(null),
      L = $(() => {
        if (y && !e.length && t.length) {
          const V = t[0],
            ee = [];
          for (let K in V)
            if (K !== 'id' && K[0] !== '$') {
              let se = {
                id: K,
                header: K[0].toUpperCase() + K.slice(1),
              };
              typeof y == 'object' && (se = { ...se, ...y }), ee.push(se);
            }
          return ee;
        }
        return (q && q.columns) ?? e;
      }, [y, e, t, q]),
      z = $(() => (q && q.sizes) ?? m, [q, m]),
      de = T(
        (V) => {
          if ((j(V.width), te(V.height), v)) {
            const ee =
              Object.keys(v)
                .map(Number)
                .sort((K, se) => K - se)
                .find((K) => V.width <= K) ?? null;
            ee !== ae && (W(v[ee]), Z(ee));
          }
        },
        [v, ae],
      ),
      he = $(() => {
        let V = !w;
        return ur() || (V = !0), V ? h : !1;
      }, [w, h]),
      fe = ge(Pe.theme),
      ue = O(0);
    return (
      F(() => {
        if (!ue.current) b && b(P);
        else {
          const V = M.getState();
          M.init({
            data: t,
            columns: L,
            split: x || V.split,
            sizes: z || V.sizes,
            selectedRows: s || V.selectedRows,
            dynamic: u,
            tree: w,
            sortMarks: S || V.sortMarks,
            undo: k,
            _skin: fe,
            _select: i,
          });
        }
        ue.current++;
      }, [M, t, L, x, z, s, u, w, S, k, fe, i, b, P]),
      ue.current === 0 &&
        M.init({
          data: t,
          columns: L,
          split: x || { left: 0 },
          sizes: z || {},
          selectedRows: s || [],
          dynamic: u,
          tree: w,
          sortMarks: S || {},
          undo: k,
          _skin: fe,
          select: i,
        }),
      pt(
        E,
        () => ({
          ...P,
        }),
        [P],
      ),
      /* @__PURE__ */ p(ze.Provider, {
        value: P,
        children: /* @__PURE__ */ p(qt, {
          words: Vc,
          optional: !0,
          children: /* @__PURE__ */ p(Lu, {
            header: l,
            footer: c,
            overlay: d,
            rowStyle: n,
            columnStyle: r,
            cellStyle: o,
            reorder: he,
            onReorder: f,
            multiselect: a,
            autoRowHeight: g,
            clientWidth: I,
            clientHeight: J,
            responsiveLevel: ae,
            resize: de,
          }),
        }),
      })
    );
  });
function Hu({ item: t }) {
  return /* @__PURE__ */ G('div', {
    tabIndex: -1,
    role: 'menuitem',
    'aria-label': t.hidden ? `Show ${t.text} column` : `Hide ${t.text} column`,
    children: [
      /* @__PURE__ */ p('div', {
        className: 'wx-v13lZxja wx-icon' + (t.hidden ? ' wx-hidden' : ''),
        children: /* @__PURE__ */ p('i', { className: 'wx-v13lZxja wxi-eye' }),
      }),
      /* @__PURE__ */ p('span', { children: t.text }),
    ],
  });
}
function Ou({ columns: t = null, api: e, children: n }) {
  F(() => {
    Gc('table-header', Hu);
  }, []);
  function r(l) {
    for (let c = l.header.length - 1; c >= 0; c--) {
      const u = l.header[c].text;
      if (u) return u;
    }
    return l.id;
  }
  function o(l) {
    const c = l.action;
    c && e.exec('hide-column', { id: c.id, mode: !c.hidden });
  }
  function s(l) {
    return l;
  }
  const i = ct(e, '_columns'),
    a = $(() => {
      if (e) {
        const l = Array.isArray(i) ? i : [];
        return (t ? l.filter((c) => t[c.id]) : l).map((c) => {
          const u = r(c);
          return {
            id: c.id,
            text: u,
            type: 'table-header',
            hidden: c.hidden,
          };
        });
      } else return [];
    }, [e, t, i]);
  return /* @__PURE__ */ p(ms, {
    dataKey: 'headerId',
    options: a,
    onClick: o,
    at: 'point',
    resolver: s,
    children: typeof n == 'function' ? n() : n,
  });
}
Xn(su);
function Pu({ row: t, column: e }) {
  function n(o, s) {
    return {
      justifyContent: s.align,
      paddingLeft: `${(o.$level - 1) * 20}px`,
    };
  }
  const r = e && e._cell;
  return /* @__PURE__ */ G('div', {
    className: 'wx-pqc08MHU wx-content',
    style: n(t, e),
    children: [
      t.data || t.lazy
        ? /* @__PURE__ */ p('i', {
            className: `wx-pqc08MHU wx-toggle-icon wxi-menu-${t.open ? 'down' : 'right'}`,
            'data-action': 'open-task',
          })
        : /* @__PURE__ */ p('i', {
            className: 'wx-pqc08MHU wx-toggle-placeholder',
          }),
      /* @__PURE__ */ p('div', {
        className: 'wx-pqc08MHU wx-text',
        children: r ? /* @__PURE__ */ p(r, { row: t, column: e }) : t.text,
      }),
    ],
  });
}
function lo({ column: t, cell: e }) {
  const n = $(() => t.id, [t?.id]);
  return e || t.id == 'add-task'
    ? /* @__PURE__ */ p('div', {
        style: { textAlign: t.align },
        children: /* @__PURE__ */ p('i', {
          className: 'wx-9DAESAHW wx-action-icon wxi-plus',
          'data-action': n,
        }),
      })
    : null;
}
function zu(t) {
  const {
      readonly: e,
      compactMode: n,
      width: r = 0,
      display: o = 'all',
      columnWidth: s = 0,
      onTableAPIChange: i,
    } = t,
    [a, l] = _e(s),
    [c, u] = B(),
    d = ge(Pe.i18n),
    h = $(() => d.getGroup('gantt'), [d]),
    f = ge(it),
    g = ne(f, 'scrollTop'),
    m = ne(f, 'cellHeight'),
    x = ne(f, '_scrollTask'),
    w = ne(f, '_selected'),
    y = ne(f, 'area'),
    b = ne(f, '_tasks'),
    v = ne(f, '_scales'),
    S = ne(f, 'columns'),
    k = ne(f, '_sort'),
    C = ne(f, 'durationUnit'),
    E = O(null),
    A = O(!0),
    [M, _] = B(null),
    H = $(() => (!b || !y ? [] : b.slice(y.start, y.end)), [b, y]),
    P = T(
      (N, Y) => {
        if (Y === 'add-task')
          f.exec(Y, {
            target: N,
            task: { text: h('New Task') },
            mode: 'child',
            show: !0,
          });
        else if (Y === 'open-task') {
          const U = H.find((le) => le.id === N);
          (U?.data || U?.lazy) && f.exec(Y, { id: N, mode: !U.open });
        }
      },
      [H],
    ),
    I = T(
      (N) => {
        const Y = zt(N),
          U = N.target.dataset.action;
        U && N.preventDefault(),
          Y
            ? U === 'add-task' || U === 'open-task'
              ? P(Y, U)
              : f.exec('select-task', {
                  id: Y,
                  toggle: N.ctrlKey || N.metaKey,
                  range: N.shiftKey,
                  show: !0,
                })
            : U === 'add-task' && P(null, U);
      },
      [f, P],
    ),
    j = O(null),
    J = O(null),
    [te, ae] = B(0),
    [Z, q] = B(!1);
  F(() => {
    const N = J.current;
    if (!N || typeof ResizeObserver > 'u') return;
    const Y = () => ae(N.clientWidth);
    Y();
    const U = new ResizeObserver(Y);
    return U.observe(N), () => U.disconnect();
  }, []);
  const W = O(null),
    L = T(
      (N) => {
        const Y = N.id,
          { before: U, after: le } = N,
          ye = N.onMove;
        let xe = U || le,
          Ce = U ? 'before' : 'after';
        if (ye) {
          if (Ce === 'after') {
            const Te = f.getTask(xe);
            Te.data?.length &&
              Te.open &&
              ((Ce = 'before'), (xe = Te.data[0].id));
          }
          W.current = { id: Y, [Ce]: xe };
        } else W.current = null;
        f.exec('move-task', {
          id: Y,
          mode: Ce,
          target: xe,
          inProgress: ye,
        });
      },
      [f],
    ),
    z = $(() => y?.from ?? 0, [y]),
    de = $(() => v?.height ?? 0, [v]),
    he = $(
      () => (!n && o !== 'grid' ? (a ?? 0) > (r ?? 0) : (a ?? 0) > (te ?? 0)),
      [n, o, a, r, te],
    ),
    fe = $(() => {
      const N = {};
      return (
        (he && o === 'all') || (o === 'grid' && he)
          ? (N.width = a)
          : o === 'grid' && (N.width = '100%'),
        N
      );
    }, [he, o, a]),
    ue = $(() => (M && !H.find((N) => N.id === M.id) ? [...H, M] : H), [H, M]),
    V = $(() => {
      let N = (S || []).map((le) => {
        le = { ...le };
        const ye = le.header;
        if (typeof ye == 'object') {
          const xe = ye.text && h(ye.text);
          le.header = { ...ye, text: xe };
        } else le.header = h(ye);
        return le;
      });
      const Y = N.findIndex((le) => le.id === 'text'),
        U = N.findIndex((le) => le.id === 'add-task');
      if (
        (Y !== -1 && (N[Y].cell && (N[Y]._cell = N[Y].cell), (N[Y].cell = Pu)),
        U !== -1)
      ) {
        N[U].cell = N[U].cell || lo;
        const le = N[U].header;
        if (
          (typeof le != 'object' && (N[U].header = { text: le }),
          (N[U].header.cell = le.cell || lo),
          e)
        )
          N.splice(U, 1);
        else if (n) {
          const [ye] = N.splice(U, 1);
          N.unshift(ye);
        }
      }
      return N.length > 0 && (N[N.length - 1].resize = !1), N;
    }, [S, h, e, n]),
    ee = $(
      () =>
        o === 'all'
          ? `${r}px`
          : o === 'grid'
            ? 'calc(100% - 4px)'
            : V.find((N) => N.id === 'add-task')
              ? '50px'
              : '0',
      [o, r, V],
    ),
    K = $(() => {
      if (ue && k?.length) {
        const N = {};
        return (
          k.forEach(({ key: Y, order: U }, le) => {
            N[Y] = {
              order: U,
              ...(k.length > 1 && { index: le }),
            };
          }),
          N
        );
      }
      return {};
    }, [ue, k]),
    se = T(() => V.some((N) => N.flexgrow && !N.hidden), []),
    re = $(() => se(), [se, Z]),
    $e = $(() => {
      let N = o === 'chart' ? V.filter((U) => U.id === 'add-task') : V;
      const Y = o === 'all' ? r : te;
      if (!re) {
        let U = a,
          le = !1;
        if (V.some((ye) => ye.$width)) {
          let ye = 0;
          (U = V.reduce(
            (xe, Ce) => (
              Ce.hidden || ((ye += Ce.width), (xe += Ce.$width || Ce.width)), xe
            ),
            0,
          )),
            ye > U && U > Y && (le = !0);
        }
        if (le || U < Y) {
          let ye = 1;
          return (
            le || (ye = (Y - 50) / (U - 50 || 1)),
            N.map(
              (xe) => (
                xe.id !== 'add-task' &&
                  !xe.hidden &&
                  (xe.$width || (xe.$width = xe.width),
                  (xe.width = xe.$width * ye)),
                xe
              ),
            )
          );
        }
      }
      return N;
    }, [o, V, re, a, r, te]),
    De = T(
      (N) => {
        if (!se()) {
          const Y = $e.reduce(
            (U, le) => (
              N && le.$width && (le.$width = le.width),
              U + (le.hidden ? 0 : le.width)
            ),
            0,
          );
          Y !== a && l(Y);
        }
        q(!0), q(!1);
      },
      [se, $e, a, l],
    ),
    Ae = T(() => {
      V.filter((Y) => Y.flexgrow && !Y.hidden).length === 1 &&
        V.forEach((Y) => {
          Y.$width && !Y.flexgrow && !Y.hidden && (Y.width = Y.$width);
        });
    }, []),
    Ke = T(
      (N) => {
        if (!e) {
          const Y = zt(N),
            U = In(N, 'data-col-id');
          !(U && V.find((ye) => ye.id == U))?.editor &&
            Y &&
            f.exec('show-editor', { id: Y });
        }
      },
      [f, e],
      // cols is defined later; relies on latest value at call time
    ),
    je = T(() => {
      A.current = !1;
    }, []),
    qe = T(
      (N) => {
        (A.current = !0), (E.current = N.touches[0].clientY + (g ?? 0));
      },
      [g],
    ),
    Be = T(
      (N) => {
        if (A.current) {
          const Y = (E.current ?? 0) - N.touches[0].clientY;
          return f.exec('scroll-chart', { top: Y }), N.preventDefault(), !1;
        }
      },
      [f],
    ),
    Ue = $(() => (Array.isArray(w) ? w.map((N) => N.id) : []), [w]);
  F(() => {
    const N = () => je();
    return (
      window.addEventListener('touchend', N),
      () => window.removeEventListener('touchend', N)
    );
  }, [je]);
  const He = T(() => {
    if (j.current && ue !== null) {
      const N = j.current.querySelector('.wx-body');
      N && (N.style.top = -((g ?? 0) - (z ?? 0)) + 'px');
    }
    J.current && (J.current.scrollTop = 0);
  }, [ue, g, z]);
  F(() => {
    j.current && He();
  }, [g, z, He]),
    F(() => {
      const N = j.current;
      if (!N) return;
      const Y = N.querySelector('.wx-table-box .wx-body');
      if (!Y || typeof ResizeObserver > 'u') return;
      const U = new ResizeObserver(() => {
        He();
      });
      return (
        U.observe(Y),
        () => {
          U.disconnect();
        }
      );
    }, [$e, fe, o, ee, ue, He]),
    F(() => {
      if (!x || !c) return;
      const { id: N } = x,
        Y = c.getState().focusCell;
      Y &&
        Y.row !== N &&
        j.current &&
        j.current.contains(document.activeElement) &&
        c.exec('focus-cell', {
          row: N,
          column: Y.column,
        });
    }, [x, c]);
  const R = T(
      ({ id: N }) => {
        if (e) return !1;
        f.getTask(N).open && f.exec('open-task', { id: N, mode: !1 });
        const Y = f.getState()._tasks.find((U) => U.id === N);
        if ((_(Y || null), !Y)) return !1;
      },
      [f, e],
    ),
    X = T(
      ({ id: N, top: Y }) => {
        W.current
          ? L({ ...W.current, onMove: !1 })
          : f.exec('drag-task', {
              id: N,
              top: Y + (z ?? 0),
              inProgress: !1,
            }),
          _(null);
      },
      [f, L, z],
    ),
    we = T(
      ({ id: N, top: Y, detail: U }) => {
        U && L({ ...U, onMove: !0 }),
          f.exec('drag-task', {
            id: N,
            top: Y + (z ?? 0),
            inProgress: !0,
          });
      },
      [f, L, z],
    );
  F(() => {
    const N = j.current;
    return N
      ? Fc(N, {
          start: R,
          touchStart: je,
          end: X,
          move: we,
          getTask: f.getTask,
        }).destroy
      : void 0;
  }, [f, R, je, X, we]);
  const oe = T(
      (N) => {
        const { key: Y, isInput: U } = N;
        if (!U && (Y === 'arrowup' || Y === 'arrowdown'))
          return (N.eventSource = 'grid'), f.exec('hotkey', N), !1;
        if (Y === 'enter') {
          const le = c?.getState().focusCell;
          if (le) {
            const { row: ye, column: xe } = le;
            xe === 'add-task'
              ? P(ye, 'add-task')
              : xe === 'text' && P(ye, 'open-task');
          }
        }
      },
      [f, P, c],
    ),
    me = O(null),
    Ne = () => {
      me.current = {
        setTableAPI: u,
        handleHotkey: oe,
        sortVal: k,
        api: f,
        adjustColumns: Ae,
        setColumnWidth: De,
        tasks: H,
        durationUnitVal: C,
        onTableAPIChange: i,
      };
    };
  Ne(),
    F(() => {
      Ne();
    }, [u, oe, k, f, Ae, De, H, C, i]);
  const Re = T((N) => {
    u(N),
      N.intercept('hotkey', (Y) => me.current.handleHotkey(Y)),
      N.intercept('scroll', () => !1),
      N.intercept('select-row', () => !1),
      N.intercept('sort-rows', (Y) => {
        const U = me.current.sortVal,
          { key: le, add: ye } = Y,
          xe = U ? U.find((Te) => Te.key === le) : null;
        let Ce = 'asc';
        return (
          xe && (Ce = !xe || xe.order === 'asc' ? 'desc' : 'asc'),
          f.exec('sort-tasks', {
            key: le,
            order: Ce,
            add: ye,
          }),
          !1
        );
      }),
      N.on('resize-column', () => {
        me.current.setColumnWidth(!0);
      }),
      N.on('hide-column', (Y) => {
        Y.mode || me.current.adjustColumns(), me.current.setColumnWidth();
      }),
      N.intercept('update-cell', (Y) => {
        const { id: U, column: le, value: ye } = Y,
          xe = me.current.tasks.find((Ce) => Ce.id === U);
        if (xe) {
          const Ce = { ...xe };
          let Te = ye;
          Te && !isNaN(Te) && !(Te instanceof Date) && (Te *= 1),
            (Ce[le] = Te),
            Yt(Ce, me.current.durationUnitVal, !0, le),
            f.exec('update-task', {
              id: U,
              task: Ce,
            });
        }
        return !1;
      }),
      i && i(N);
  }, []);
  return /* @__PURE__ */ p('div', {
    className: 'wx-rHj6070p wx-table-container',
    style: { flex: `0 0 ${ee}` },
    ref: J,
    children: /* @__PURE__ */ p('div', {
      ref: j,
      style: fe,
      className: 'wx-rHj6070p wx-table',
      onTouchStart: qe,
      onTouchMove: Be,
      onClick: I,
      onDoubleClick: Ke,
      children: /* @__PURE__ */ p(Wu, {
        init: Re,
        sizes: {
          rowHeight: m,
          headerHeight: (de ?? 0) - 1,
        },
        rowStyle: (N) =>
          N.$reorder ? 'wx-rHj6070p wx-reorder-task' : 'wx-rHj6070p',
        columnStyle: (N) =>
          `wx-rHj6070p wx-text-${N.align}${N.id === 'add-task' ? ' wx-action' : ''}`,
        data: ue,
        columns: $e,
        selectedRows: [...Ue],
        sortMarks: K,
      }),
    }),
  });
}
function Fu({ borders: t = '' }) {
  const e = ge(it),
    n = ne(e, 'cellWidth'),
    r = ne(e, 'cellHeight'),
    o = O(null),
    [s, i] = B('#e4e4e4');
  F(() => {
    if (typeof getComputedStyle < 'u' && o.current) {
      const l = getComputedStyle(o.current).getPropertyValue(
        '--wx-gantt-border',
      );
      i(l ? l.substring(l.indexOf('#')) : '#1d1e261a');
    }
  }, []);
  const a = {
    width: '100%',
    height: '100%',
    background: n != null && r != null ? `url(${Ql(n, r, s, t)})` : void 0,
    position: 'absolute',
  };
  return /* @__PURE__ */ p('div', { ref: o, style: a });
}
function Vu(t) {
  const {
      readonly: e,
      taskTemplate: n,
      useLink: r,
      useDrag: o,
      useProgress: s,
      barOnClick: i,
      barOnDoubleClick: a,
    } = t,
    l = ge(it),
    [c, u] = cn(l, '_tasks'),
    [d, h] = cn(l, '_links'),
    f = ne(l, 'area'),
    g = ne(l, '_scales'),
    m = ne(l, 'taskTypes'),
    x = ne(l, 'baselines'),
    w = ne(l, '_selected'),
    y = ne(l, '_scrollTask'),
    b = $(() => {
      if (!f || !Array.isArray(c)) return [];
      const R = f.start ?? 0,
        X = f.end ?? 0;
      return c.slice(R, X).map((we) => ({ ...we }));
    }, [u, f]),
    v = $(() => g.lengthUnitWidth, [g]),
    S = O(!1),
    [k, C] = B(void 0),
    [E, A] = B(null),
    M = O(null),
    [_, H] = B(void 0),
    P = O(null),
    [I, j] = B(0),
    J = O(null),
    te = $(() => {
      const R = J.current;
      return !!(w.length && R && R.contains(document.activeElement));
    }, [w, J.current]),
    ae = $(() => te && w[w.length - 1]?.id, [te, w]);
  F(() => {
    if (y) {
      if (te && y) {
        const { id: R } = y,
          X = J.current?.querySelector(`.wx-bar[data-id='${R}']`);
        X && X.focus({ preventScroll: !0 });
      }
      console.log(`%c Bars: scroll to task ${y.id}`, 'color: orange', {
        useProgress: s,
        useLink: r,
        barOnClick: i,
        barOnDoubleClick: a,
      });
    }
  }, [y]),
    F(() => {
      const R = J.current;
      if (R && (j(R.offsetWidth || 0), typeof ResizeObserver < 'u')) {
        const X = new ResizeObserver((we) => {
          we[0] && j(we[0].contentRect.width);
        });
        return X.observe(R), () => X.disconnect();
      }
    }, [J.current]);
  const Z = T(() => {
      document.body.style.userSelect = 'none';
    }, []),
    q = T(() => {
      document.body.style.userSelect = '';
    }, []),
    W = T(
      (R, X, we) => {
        if (
          (we || (we = l.getTask(Pt(R))),
          we.type === 'milestone' || we.type == 'summary')
        )
          return '';
        const oe = R.getBoundingClientRect(),
          me = (X.clientX - oe.left) / oe.width;
        let Ne = 0.2 / (oe.width > 200 ? oe.width / 200 : 1);
        return me < Ne ? 'start' : me > 1 - Ne ? 'end' : '';
      },
      [l],
    ),
    L = T(
      (R, X) => {
        const { clientX: we } = X,
          oe = Pt(R),
          me = l.getTask(oe),
          Ne = X.target.classList;
        if (!e) {
          if (Ne.contains('wx-progress-marker')) {
            const { progress: Re } = l.getTask(oe);
            (M.current = {
              id: oe,
              x: we,
              progress: Re,
              dx: 0,
              node: R,
              marker: X.target,
            }),
              X.target.classList.add('wx-progress-in-drag');
          } else {
            const Re = W(R, X, me) || 'move';
            A({
              id: oe,
              mode: Re,
              x: we,
              dx: 0,
              l: me.$x,
              w: me.$w,
            });
          }
          Z();
        }
      },
      [l, e, W, Z],
    ),
    z = T(
      (R) => {
        if (R.button !== 0) return;
        const X = Oe(R);
        X && L(X, R);
      },
      [e, v, I, E, k],
    ),
    de = T(
      (R) => {
        const X = Oe(R);
        X &&
          (P.current = setTimeout(() => {
            H(!0), L(X, R.touches[0]);
          }, 300));
      },
      [e],
    ),
    he = T(() => {
      if (M.current) {
        const { dx: R, id: X, marker: we, value: oe } = M.current;
        (M.current = null),
          typeof oe < 'u' &&
            R &&
            l.exec('update-task', { id: X, task: { progress: oe } }),
          we.classList.remove('wx-progress-in-drag'),
          (S.current = !0),
          q();
      } else if (E) {
        const { id: R, mode: X, dx: we, l: oe, w: me, start: Ne } = E;
        if ((A(null), Ne)) {
          const Re = Math.round(we / v);
          if (!Re)
            l.exec('drag-task', {
              id: R,
              width: me,
              left: oe,
              inProgress: !1,
            });
          else {
            let N = {},
              Y = l.getTask(R);
            X == 'move'
              ? ((N.start = Y.start), (N.end = Y.end))
              : (N[X] = Y[X]),
              l.exec('update-task', {
                id: R,
                task: N,
                diff: Re,
              });
          }
          S.current = !0;
        }
        q();
      }
    }, [l, q, E, v]),
    fe = T(
      (R, X) => {
        const { clientX: we } = X;
        if (!e)
          if (M.current) {
            const { node: oe, x: me, id: Ne } = M.current,
              Re = (M.current.dx = we - me),
              N = Math.round((Re / oe.offsetWidth) * 100);
            let Y = M.current.progress + N;
            (M.current.value = Y = Math.min(Math.max(0, Y), 100)),
              l.exec('update-task', {
                id: Ne,
                task: { progress: Y },
                inProgress: !0,
              });
          } else if (E) {
            const { mode: oe, l: me, w: Ne, x: Re, id: N, start: Y } = E,
              U = we - Re;
            if (
              (!Y && Math.abs(U) < 20) ||
              (oe === 'start' && Ne - U < v) ||
              (oe === 'end' && Ne + U < v) ||
              (oe == 'move' &&
                ((U < 0 && me + U < 0) || (U > 0 && me + Ne + U > I)))
            )
              return;
            const le = { ...E, dx: U };
            let ye, xe;
            oe === 'start'
              ? ((ye = me + U), (xe = Ne - U))
              : oe === 'end'
                ? ((ye = me), (xe = Ne + U))
                : oe === 'move' && ((ye = me + U), (xe = Ne));
            let Ce = {
              id: N,
              width: xe,
              left: ye,
              inProgress: !0,
            };
            l.exec('drag-task', Ce);
            const Te = l.getTask(N);
            if (
              !le.start &&
              ((oe == 'move' && Te.$x == me) || (oe != 'move' && Te.$w == Ne))
            ) {
              (S.current = !0), he();
              return;
            }
            (le.start = !0), A(le);
          } else {
            const oe = Oe(R);
            if (oe) {
              const me = W(oe, X);
              oe.style.cursor = me && !e ? 'col-resize' : 'pointer';
            }
          }
      },
      [l, e, E, v, I, W],
    ),
    ue = T(
      (R) => {
        fe(R, R);
      },
      [fe],
    ),
    V = T(
      (R) => {
        _
          ? (R.preventDefault(), fe(R, R.touches[0]))
          : P.current && (clearTimeout(P.current), (P.current = null));
      },
      [_, fe],
    ),
    ee = T(() => {
      he();
    }, [he]),
    K = T(() => {
      H(null), P.current && (clearTimeout(P.current), (P.current = null)), he();
    }, [he]);
  F(
    () => (
      window.addEventListener('mouseup', ee),
      () => {
        window.removeEventListener('mouseup', ee);
      }
    ),
    [ee],
  );
  const se = T(
      (R) => {
        if (!e) {
          const X = zt(R.target);
          X &&
            !R.target.classList.contains('wx-link') &&
            l.exec('show-editor', { id: X });
        }
      },
      [l, e],
    ),
    re = ['e2s', 's2s', 'e2e', 's2e'],
    $e = T((R, X) => re[(R ? 1 : 0) + (X ? 0 : 2)], []),
    De = T(
      (R, X) => {
        const we = k.id,
          oe = k.start;
        return R === we
          ? !0
          : !!d.find(
              (me) =>
                me.target == R && me.source == we && me.type === $e(oe, X),
            );
      },
      [k, h, $e],
    ),
    Ae = T(() => {
      k && C(null);
    }, [k]),
    Ke = T(
      (R) => {
        if (S.current) {
          S.current = !1;
          return;
        }
        const X = zt(R.target);
        if (X) {
          const we = R.target.classList;
          if (we.contains('wx-link')) {
            const oe = we.contains('wx-left');
            if (!k) {
              C({ id: X, start: oe });
              return;
            }
            k.id !== X &&
              !De(X, oe) &&
              l.exec('add-link', {
                link: {
                  source: k.id,
                  target: X,
                  type: $e(k.start, oe),
                },
              });
          } else
            l.exec('select-task', {
              id: X,
              toggle: R.ctrlKey || R.metaKey,
              range: R.shiftKey,
            });
        }
        Ae();
      },
      [l, k, h],
    ),
    je = T(
      (R) => ({
        left: `${R.$x}px`,
        top: `${R.$y}px`,
        width: `${R.$w}px`,
        height: `${R.$h}px`,
      }),
      [],
    ),
    qe = T(
      (R) => ({
        left: `${R.$x_base}px`,
        top: `${R.$y_base}px`,
        width: `${R.$w_base}px`,
        height: `${R.$h_base}px`,
      }),
      [],
    ),
    Be = T(
      (R) => {
        if (_ || P.current) return R.preventDefault(), !1;
      },
      [_],
    ),
    Ue = T(
      (R) => {
        let X = m.some((we) => R === we.id) ? R : 'task';
        return (
          X !== 'task' &&
            X !== 'milestone' &&
            X !== 'summary' &&
            (X = `task ${X}`),
          X
        );
      },
      [m],
    ),
    He = T(
      (R) => {
        l.exec(R.action, R.data);
      },
      [l],
    );
  return /* @__PURE__ */ p('div', {
    className: 'wx-GKbcLEGA wx-bars',
    style: { lineHeight: `${b.length ? b[0].$h : 0}px` },
    ref: J,
    onContextMenu: Be,
    onMouseDown: z,
    onMouseMove: ue,
    onTouchStart: de,
    onTouchMove: V,
    onTouchEnd: K,
    onClick: Ke,
    onDoubleClick: se,
    onDragStart: (R) => (R.preventDefault(), !1),
    children: b.map((R) => {
      if (R.$skip && R.$skip_baseline) return null;
      const X =
          `wx-bar wx-${Ue(R.type)}` +
          (_ && E && R.id === E.id ? ' wx-touch' : '') +
          (k && k.id === R.id ? ' wx-selected' : '') +
          (R.$reorder ? ' wx-reorder-task' : ''),
        we =
          'wx-link wx-left' +
          (k ? ' wx-visible' : '') +
          (!k || !De(R.id, !0) ? ' wx-target' : '') +
          (k && k.id === R.id && k.start ? ' wx-selected' : ''),
        oe =
          'wx-link wx-right' +
          (k ? ' wx-visible' : '') +
          (!k || !De(R.id, !1) ? ' wx-target' : '') +
          (k && k.id === R.id && !k.start ? ' wx-selected' : '');
      return /* @__PURE__ */ G(
        mo,
        {
          children: [
            !R.$skip &&
              /* @__PURE__ */ G('div', {
                className: 'wx-GKbcLEGA ' + X,
                style: je(R),
                'data-tooltip-id': R.id,
                'data-id': R.id,
                tabIndex: ae === R.id ? 0 : -1,
                onClick: i,
                onDoubleClick: a,
                children: [
                  !e && r
                    ? /* @__PURE__ */ p('div', {
                        className: 'wx-GKbcLEGA ' + we,
                        children: /* @__PURE__ */ p('div', {
                          className: 'wx-GKbcLEGA wx-inner',
                        }),
                      })
                    : null,
                  R.type !== 'milestone'
                    ? /* @__PURE__ */ G(ve, {
                        children: [
                          R.progress && s
                            ? /* @__PURE__ */ p('div', {
                                className: 'wx-GKbcLEGA wx-progress-wrapper',
                                children: /* @__PURE__ */ p('div', {
                                  className: 'wx-GKbcLEGA wx-progress-percent',
                                  style: { width: `${R.progress}%` },
                                }),
                              })
                            : null,
                          !e && s
                            ? /* @__PURE__ */ p('div', {
                                className: 'wx-GKbcLEGA wx-progress-marker',
                                style: { left: `calc(${R.progress}% - 10px)` },
                                children: R.progress,
                              })
                            : null,
                          n
                            ? /* @__PURE__ */ p(n, {
                                data: R,
                                api: l,
                                onAction: He,
                              })
                            : /* @__PURE__ */ p('div', {
                                className: 'wx-GKbcLEGA wx-content',
                                children: R.text || '',
                              }),
                        ],
                      })
                    : /* @__PURE__ */ G(ve, {
                        children: [
                          /* @__PURE__ */ p('div', {
                            className: 'wx-GKbcLEGA wx-content',
                          }),
                          n
                            ? /* @__PURE__ */ p(n, {
                                data: R,
                                api: l,
                                onAction: He,
                              })
                            : /* @__PURE__ */ p('div', {
                                className: 'wx-GKbcLEGA wx-text-out',
                                children: R.text,
                              }),
                        ],
                      }),
                  !e && r
                    ? /* @__PURE__ */ p('div', {
                        className: 'wx-GKbcLEGA ' + oe,
                        children: /* @__PURE__ */ p('div', {
                          className: 'wx-GKbcLEGA wx-inner',
                        }),
                      })
                    : null,
                ],
              }),
            x && !R.$skip_baseline
              ? /* @__PURE__ */ p('div', {
                  className:
                    'wx-GKbcLEGA wx-baseline' +
                    (R.type === 'milestone' ? ' wx-milestone' : ''),
                  style: qe(R),
                })
              : null,
          ],
        },
        R.id,
      );
    }),
  });
}
function Yu() {
  const t = ge(it),
    e = ne(t, '_links');
  return /* @__PURE__ */ p('svg', {
    className: 'wx-dkx3NwEn wx-links',
    children: (e || []).map((n) =>
      /* @__PURE__ */ p(
        'polyline',
        {
          className: 'wx-dkx3NwEn wx-line',
          points: n.$p,
        },
        n.id,
      ),
    ),
  });
}
function ju(t) {
  const { highlightTime: e } = t,
    n = ge(it),
    r = ne(n, '_scales'),
    o = {
      width: `${(r && r.width) != null ? r.width : 0}px`,
    };
  return /* @__PURE__ */ p('div', {
    className: 'wx-ZkvhDKir wx-scale',
    style: o,
    children: (r?.rows || []).map((s, i) =>
      /* @__PURE__ */ p(
        'div',
        {
          className: 'wx-ZkvhDKir wx-row',
          style: { height: `${s.height}px` },
          children: (s.cells || []).map((a, l) => {
            const c = e ? e(a.date, a.unit) : '',
              u = ['wx-cell', a.css, c].filter(Boolean).join(' ');
            return /* @__PURE__ */ p(
              'div',
              {
                className: 'wx-ZkvhDKir ' + u,
                style: { width: `${a.width}px` },
                children: a.value,
              },
              l,
            );
          }),
        },
        i,
      ),
    ),
  });
}
function Bu(t) {
  const {
      readonly: e,
      useLink: n,
      useDrag: r,
      useProgress: o,
      barOnClick: s,
      barOnDoubleClick: i,
      fullWidth: a,
      fullHeight: l,
      taskTemplate: c,
      cellBorders: u,
      highlightTime: d,
    } = t,
    h = ge(it),
    [f, g] = cn(h, '_selected'),
    m = ne(h, 'scrollLeft'),
    x = ne(h, 'scrollTop'),
    w = ne(h, 'cellHeight'),
    y = ne(h, 'cellWidth'),
    b = ne(h, '_scales'),
    v = ne(h, '_markers'),
    S = ne(h, '_scrollTask'),
    k = ne(h, 'zoom'),
    [C, E] = B(),
    A = O(null),
    M = 1 + (b?.rows?.length || 0),
    _ = $(() => {
      const L = [];
      return (
        f &&
          f.length &&
          w &&
          f.forEach((z) => {
            L.push({ height: `${w}px`, top: `${z.$y - 3}px` });
          }),
        L
      );
    }, [g, w]),
    H = $(() => Math.max(C || 0, l), [C, l]);
  F(() => {
    const L = A.current;
    L && typeof x == 'number' && (L.scrollTop = x);
  }, [x]);
  const P = () => {
    I();
  };
  function I(L) {
    const z = A.current;
    if (!z) return;
    const de = {};
    (de.left = z.scrollLeft), h.exec('scroll-chart', de);
  }
  function j() {
    const L = A.current,
      de = Math.ceil((C || 0) / (w || 1)) + 1,
      he = Math.floor(((L && L.scrollTop) || 0) / (w || 1)),
      fe = Math.max(0, he - M),
      ue = he + de + M,
      V = fe * (w || 0);
    h.exec('render-data', {
      start: fe,
      end: ue,
      from: V,
    });
  }
  F(() => {
    j();
  }, [C, x, m]);
  const J = T(
    (L) => {
      if (!L) return;
      const { id: z, mode: de } = L;
      if (de.toString().indexOf('x') < 0) return;
      const he = A.current;
      if (!he) return;
      const { clientWidth: fe } = he,
        ue = h.getTask(z);
      if (ue.$x + ue.$w < he.scrollLeft)
        h.exec('scroll-chart', { left: ue.$x - (y || 0) }),
          (he.scrollLeft = ue.$x - (y || 0));
      else if (ue.$x >= fe + he.scrollLeft) {
        const V = fe < ue.$w ? y || 0 : ue.$w;
        h.exec('scroll-chart', { left: ue.$x - fe + V }),
          (he.scrollLeft = ue.$x - fe + V);
      }
    },
    [h, y, m],
  );
  F(() => {
    J(S);
  }, [S]);
  function te(L) {
    if (k && (L.ctrlKey || L.metaKey)) {
      L.preventDefault();
      const z = A.current,
        de = -Math.sign(L.deltaY),
        he = L.clientX - (z ? z.getBoundingClientRect().left : 0);
      h.exec('zoom-scale', {
        dir: de,
        offset: he,
      });
    }
  }
  function ae(L) {
    const z = d(L.date, L.unit);
    return z
      ? {
          css: z,
          width: L.width,
        }
      : null;
  }
  const Z = $(
      () =>
        b && (b.minUnit === 'hour' || b.minUnit === 'day') && d
          ? b.rows[b.rows.length - 1].cells.map(ae)
          : null,
      [b, d],
    ),
    q = T(
      (L) => {
        (L.eventSource = 'chart'), h.exec('hotkey', L);
      },
      [h],
    );
  F(() => {
    const L = A.current;
    if (!L) return;
    const z = () => E(L.clientHeight);
    z();
    const de = new ResizeObserver(() => z());
    return (
      de.observe(L),
      () => {
        de.disconnect();
      }
    );
  }, [A.current]);
  const W = O(null);
  return (
    F(() => {
      const L = A.current;
      if (L && !W.current)
        return (
          (W.current = dr(L, {
            keys: {
              arrowup: !0,
              arrowdown: !0,
            },
            exec: (z) => q(z),
          })),
          () => {
            W.current?.destroy(), (W.current = null);
          }
        );
    }, []),
    F(() => {
      const L = A.current;
      if (!L) return;
      const z = te;
      return (
        L.addEventListener('wheel', z),
        () => {
          L.removeEventListener('wheel', z);
        }
      );
    }, [te]),
    /* @__PURE__ */ G('div', {
      className: 'wx-mR7v2Xag wx-chart',
      tabIndex: -1,
      ref: A,
      onScroll: P,
      children: [
        /* @__PURE__ */ p(ju, { highlightTime: d, scales: b }),
        v && v.length
          ? /* @__PURE__ */ p('div', {
              className: 'wx-mR7v2Xag wx-markers',
              style: { height: `${H}px` },
              children: v.map((L, z) =>
                /* @__PURE__ */ p(
                  'div',
                  {
                    className: `wx-mR7v2Xag wx-marker ${L.css || 'wx-default'}`,
                    style: { left: `${L.left}px` },
                    children: /* @__PURE__ */ p('div', {
                      className: 'wx-mR7v2Xag wx-content',
                      children: L.text,
                    }),
                  },
                  z,
                ),
              ),
            })
          : null,
        /* @__PURE__ */ G('div', {
          className: 'wx-mR7v2Xag wx-area',
          style: { width: `${a}px`, height: `${H}px` },
          children: [
            Z
              ? /* @__PURE__ */ p('div', {
                  className: 'wx-mR7v2Xag wx-gantt-holidays',
                  style: { height: '100%' },
                  children: Z.map((L, z) =>
                    L
                      ? /* @__PURE__ */ p(
                          'div',
                          {
                            className: 'wx-mR7v2Xag ' + L.css,
                            style: {
                              width: `${L.width}px`,
                              left: `${z * L.width}px`,
                            },
                          },
                          z,
                        )
                      : null,
                  ),
                })
              : null,
            /* @__PURE__ */ p(Fu, { borders: u }),
            f && f.length
              ? f.map((L, z) =>
                  L.$y
                    ? /* @__PURE__ */ p(
                        'div',
                        {
                          className: 'wx-mR7v2Xag wx-selected',
                          'data-id': L.id,
                          style: _[z],
                        },
                        L.id,
                      )
                    : null,
                )
              : null,
            /* @__PURE__ */ p(Yu, {}),
            /* @__PURE__ */ p(Vu, {
              readonly: e,
              taskTemplate: c,
              useLink: n,
              useDrag: r,
              useProgress: o,
              barOnClick: s,
              barOnDoubleClick: i,
            }),
          ],
        }),
      ],
    })
  );
}
function Gu(t) {
  const {
      position: e = 'after',
      size: n = 4,
      dir: r = 'x',
      minValue: o = 0,
      maxValue: s = 0,
      onMove: i,
      onDisplayChange: a,
      compactMode: l,
    } = t,
    [c, u] = _e(t.value ?? 0),
    [d, h] = _e(t.display ?? 'all');
  function f(_) {
    let H = 0;
    e == 'center' ? (H = n / 2) : e == 'before' && (H = n);
    const P = {
      size: [n + 'px', 'auto'],
      p: [_ - H + 'px', '0px'],
      p2: ['auto', '0px'],
    };
    if (r != 'x') for (let I in P) P[I] = P[I].reverse();
    return P;
  }
  const [g, m] = B(!1),
    x = O(0),
    w = O();
  function y(_) {
    return r == 'x' ? _.clientX : _.clientY;
  }
  const b = T((_) => {
      const H = w.current + y(_) - x.current;
      (!o || o <= H) && (!s || s >= H) && (u(H), i(H));
    }, []),
    v = T(() => {
      (document.body.style.cursor = ''),
        (document.body.style.userSelect = ''),
        m(!1),
        window.removeEventListener('mousemove', b),
        window.removeEventListener('mouseup', v);
    }, [b]),
    S = $(
      () => (d !== 'all' ? 'auto' : r == 'x' ? 'ew-resize' : 'ns-resize'),
      [d, r],
    ),
    k = T(
      (_) => {
        (x.current = y(_)),
          (w.current = c),
          m(!0),
          (document.body.style.cursor = S),
          (document.body.style.userSelect = 'none'),
          window.addEventListener('mousemove', b),
          window.addEventListener('mouseup', v);
      },
      [S, b, v, c],
    );
  function C() {
    let _;
    l
      ? (_ = d === 'chart' ? 'grid' : 'chart')
      : (_ = d === 'all' ? 'chart' : 'all'),
      h(_),
      a(_);
  }
  function E() {
    let _;
    l
      ? (_ = d === 'grid' ? 'chart' : 'grid')
      : (_ = d === 'all' ? 'grid' : 'all'),
      h(_),
      a(_);
  }
  const A = $(() => f(c), [c, e, n, r]),
    M = [
      'wx-resizer',
      `wx-resizer-${r}`,
      `wx-resizer-display-${d}`,
      g ? 'wx-resizer-active' : '',
    ]
      .filter(Boolean)
      .join(' ');
  return /* @__PURE__ */ G('div', {
    className: 'wx-pFykzMlT ' + M,
    onMouseDown: k,
    style: { width: A.size[0], height: A.size[1], cursor: S },
    children: [
      /* @__PURE__ */ G('div', {
        className: 'wx-pFykzMlT wx-button-expand-box',
        children: [
          /* @__PURE__ */ p('div', {
            className:
              'wx-pFykzMlT wx-button-expand-content wx-button-expand-left',
            children: /* @__PURE__ */ p('i', {
              className: 'wx-pFykzMlT wxi-menu-left',
              onClick: C,
            }),
          }),
          /* @__PURE__ */ p('div', {
            className:
              'wx-pFykzMlT wx-button-expand-content wx-button-expand-right',
            children: /* @__PURE__ */ p('i', {
              className: 'wx-pFykzMlT wxi-menu-right',
              onClick: E,
            }),
          }),
        ],
      }),
      /* @__PURE__ */ p('div', { className: 'wx-pFykzMlT wx-resizer-line' }),
    ],
  });
}
const Ku = 650;
function ys(t) {
  let e;
  function n() {
    (e = new ResizeObserver((o) => {
      for (let s of o)
        if (s.target === document.body) {
          let i = s.contentRect.width <= Ku;
          t(i);
        }
    })),
      e.observe(document.body);
  }
  function r() {
    e && (e.disconnect(), (e = null));
  }
  return {
    observe: n,
    disconnect: r,
  };
}
function qu(t) {
  const {
      taskTemplate: e,
      readonly: n,
      useLink: r,
      useDrag: o,
      useProgress: s,
      barOnClick: i,
      barOnDoubleClick: a,
      cellBorders: l,
      highlightTime: c,
      onTableAPIChange: u,
    } = t,
    d = ge(it),
    h = ne(d, '_tasks'),
    f = ne(d, '_scales'),
    g = ne(d, 'cellHeight'),
    m = ne(d, 'columns'),
    x = ne(d, '_scrollTask'),
    [w, y] = B(!1);
  let [b, v] = B(0);
  const [S, k] = B(void 0),
    [C, E] = B(void 0),
    [A, M] = B(void 0),
    [_, H] = B('all'),
    P = O(null),
    I = T(
      (K) => {
        y(
          (se) => (
            K !== se &&
              (K
                ? ((P.current = _), _ === 'all' && H('grid'))
                : (!P.current || P.current === 'all') && H('all')),
            K
          ),
        );
      },
      [_],
    );
  F(() => {
    const K = ys(I);
    return (
      K.observe(),
      () => {
        K.disconnect();
      }
    );
  }, [I]);
  const j = $(() => {
    let K;
    return (
      m.every((se) => se.width && !se.flexgrow)
        ? (K = m.reduce((se, re) => se + parseInt(re.width), 0))
        : w && _ === 'chart'
          ? (K = parseInt(m.find((se) => se.id === 'action')?.width) || 50)
          : (K = 440),
      (b = K),
      K
    );
  }, [m, w, _]);
  F(() => {
    v(j);
  }, [j]);
  const J = $(() => (S ?? 0) - (A ?? 0), [S, A]),
    te = $(() => f.width, [f]),
    ae = $(() => h.length * g, [h, g]),
    Z = $(() => f.height + ae + J, [f, ae, J]),
    q = $(() => b + te, [b, te]),
    W = O(null),
    L = T(() => {
      Promise.resolve().then(() => {
        if ((S ?? 0) > (q ?? 0)) {
          const K = (S ?? 0) - b;
          d.exec('expand-scale', { minWidth: K });
        }
      });
    }, [S, q, b, d]);
  F(() => {
    let K;
    return (
      W.current && ((K = new ResizeObserver(L)), K.observe(W.current)),
      () => {
        K && K.disconnect();
      }
    );
  }, [W.current, L]);
  const z = O(null),
    de = O(null),
    he = T(() => {
      const K = z.current;
      K &&
        d.exec('scroll-chart', {
          top: K.scrollTop,
        });
    }, [d]),
    fe = O({
      rTasks: [],
      rScales: { height: 0 },
      rCellHeight: 0,
      scrollSize: 0,
      ganttDiv: null,
      ganttHeight: 0,
    });
  F(() => {
    fe.current = {
      rTasks: h,
      rScales: f,
      rCellHeight: g,
      scrollSize: J,
      ganttDiv: z.current,
      ganttHeight: C ?? 0,
    };
  }, [h, f, g, J, C]);
  const ue = T(
    (K) => {
      if (!K) return;
      const {
        rTasks: se,
        rScales: re,
        rCellHeight: $e,
        scrollSize: De,
        ganttDiv: Ae,
        ganttHeight: Ke,
      } = fe.current;
      if (!Ae) return;
      const { id: je } = K,
        qe = se.findIndex((Be) => Be.id === je);
      if (qe > -1) {
        const Be = Ke - re.height,
          Ue = qe * $e,
          He = Ae.scrollTop;
        let R = null;
        Ue < He ? (R = Ue) : Ue + $e > He + Be && (R = Ue - Be + $e + De),
          R !== null &&
            (d.exec('scroll-chart', { top: Math.max(R, 0) }),
            (z.current.scrollTop = Math.max(R, 0)));
      }
    },
    [d],
  );
  F(() => {
    ue(x);
  }, [x]),
    F(() => {
      const K = z.current;
      if (!K) return;
      const se = () => {
        E(K.offsetHeight), k(K.offsetWidth);
      };
      se();
      const re = new ResizeObserver(se);
      return re.observe(K), () => re.disconnect();
    }, [z.current]),
    F(() => {
      const K = de.current;
      if (!K) return;
      const se = () => {
        M(K.offsetWidth);
      };
      se();
      const re = new ResizeObserver(se);
      return re.observe(K), () => re.disconnect();
    }, [de.current]);
  const V = O(null),
    ee = O(null);
  return (
    F(() => {
      if (ee.current) return;
      const K = V.current;
      if (K)
        return (
          (ee.current = dr(K, {
            keys: {
              'ctrl+c': !0,
              'ctrl+v': !0,
              'ctrl+x': !0,
              'ctrl+d': !0,
              backspace: !0,
            },
            exec: (se) => {
              se.isInput || d.exec('hotkey', se);
            },
          })),
          () => {
            ee.current?.destroy(), (ee.current = null);
          }
        );
    }, []),
    /* @__PURE__ */ p('div', {
      className: 'wx-jlbQoHOz wx-gantt',
      ref: z,
      onScroll: he,
      children: /* @__PURE__ */ p('div', {
        className: 'wx-jlbQoHOz wx-pseudo-rows',
        style: { height: Z, width: '100%' },
        ref: de,
        children: /* @__PURE__ */ p('div', {
          className: 'wx-jlbQoHOz wx-stuck',
          style: {
            height: C,
            width: A,
          },
          children: /* @__PURE__ */ G('div', {
            tabIndex: 0,
            className: 'wx-jlbQoHOz wx-layout',
            ref: V,
            children: [
              m.length
                ? /* @__PURE__ */ G(ve, {
                    children: [
                      /* @__PURE__ */ p(zu, {
                        display: _,
                        compactMode: w,
                        columnWidth: j,
                        width: b,
                        readonly: n,
                        fullHeight: ae,
                        onTableAPIChange: u,
                      }),
                      /* @__PURE__ */ p(Gu, {
                        value: b,
                        display: _,
                        compactMode: w,
                        minValue: '50',
                        maxValue: '800',
                        onMove: (K) => v(K),
                        onDisplayChange: (K) => H(K),
                      }),
                    ],
                  })
                : null,
              /* @__PURE__ */ p('div', {
                className: 'wx-jlbQoHOz wx-content',
                ref: W,
                children: /* @__PURE__ */ p(Bu, {
                  readonly: n,
                  useDrag: o,
                  useLink: r,
                  useProgress: s,
                  barOnClick: i,
                  barOnDoubleClick: a,
                  fullWidth: te,
                  fullHeight: ae,
                  taskTemplate: e,
                  cellBorders: l,
                  highlightTime: c,
                }),
              }),
            ],
          }),
        }),
      }),
    })
  );
}
const Uu = (t) =>
    t
      .split('-')
      .map((e) => (e ? e.charAt(0).toUpperCase() + e.slice(1) : ''))
      .join(''),
  Qu = [
    { unit: 'month', step: 1, format: 'MMMM yyy' },
    { unit: 'day', step: 1, format: 'd' },
  ],
  Xu = mt(function (
    {
      taskTemplate: e = null,
      markers: n = [],
      taskTypes: r = ss,
      tasks: o = [],
      selected: s = [],
      activeTask: i = null,
      links: a = [],
      scales: l = Qu,
      columns: c = ns,
      start: u = null,
      end: d = null,
      lengthUnit: h = 'day',
      durationUnit: f = 'day',
      cellWidth: g = 100,
      cellHeight: m = 38,
      scaleHeight: x = 36,
      readonly: w = !1,
      cellBorders: y = 'full',
      zoom: b = !1,
      baselines: v = !1,
      highlightTime: S = null,
      init: k = null,
      autoScale: C = !0,
      unscheduledTasks: E = !1,
      useLink: A = !0,
      // 添加的控制参数
      useDrag: M = !0,
      // 添加是否支持拖动参数
      useProgress: _ = !0,
      barOnClick: H = null,
      barOnDoubleClick: P = null,
      ...I
    },
    j,
  ) {
    const J = O();
    J.current = I;
    const te = $(() => new Ul(yo), []),
      ae = $(() => te.in, [te]),
      Z = O(null);
    Z.current === null &&
      ((Z.current = new No((he, fe) => {
        const ue = 'on' + Uu(he);
        J.current && J.current[ue] && J.current[ue](fe);
      })),
      ae.setNext(Z.current));
    const [q, W] = B(null),
      L = O(null);
    L.current = q;
    const z = $(
      () => ({
        getState: te.getState.bind(te),
        getReactiveState: te.getReactive.bind(te),
        getStores: () => ({ data: te }),
        exec: ae.exec,
        setNext: (he) => ((Z.current = Z.current.setNext(he)), Z.current),
        intercept: ae.intercept.bind(ae),
        on: ae.on.bind(ae),
        detach: ae.detach.bind(ae),
        getTask: te.getTask.bind(te),
        serialize: te.serialize.bind(te),
        getTable: (he) =>
          he
            ? new Promise((fe) => setTimeout(() => fe(L.current), 1))
            : L.current,
      }),
      [te, ae],
    );
    pt(
      j,
      () => ({
        ...z,
      }),
      [z],
    );
    const de = O(0);
    return (
      F(() => {
        de.current
          ? te.init({
              tasks: o,
              links: a,
              start: u,
              columns: c,
              end: d,
              lengthUnit: h,
              cellWidth: g,
              cellHeight: m,
              scaleHeight: x,
              scales: l,
              taskTypes: r,
              zoom: b,
              selected: s,
              activeTask: i,
              baselines: v,
              autoScale: C,
              unscheduledTasks: E,
              markers: n,
              durationUnit: f,
            })
          : k && k(z),
          de.current++;
      }, [o, a, u, c, d, h, g, m, x, l, r, b, s, i, v, C, E, n, f]),
      de.current === 0 &&
        te.init({
          tasks: o,
          links: a,
          start: u,
          columns: c,
          end: d,
          lengthUnit: h,
          cellWidth: g,
          cellHeight: m,
          scaleHeight: x,
          scales: l,
          taskTypes: r,
          zoom: b,
          selected: s,
          activeTask: i,
          baselines: v,
          autoScale: C,
          unscheduledTasks: E,
          markers: n,
          durationUnit: f,
        }),
      /* @__PURE__ */ p(qt, {
        words: xn,
        optional: !0,
        children: /* @__PURE__ */ p(it.Provider, {
          value: z,
          children: /* @__PURE__ */ p(qu, {
            taskTemplate: e,
            readonly: w,
            useDrag: M,
            useLink: A,
            useProgress: _,
            barOnClick: H,
            barOnDoubleClick: P,
            cellBorders: y,
            highlightTime: S,
            onTableAPIChange: W,
          }),
        }),
      })
    );
  });
function Ju({ appearance: t = 'primary', icon: e = '', onClick: n }) {
  return /* @__PURE__ */ p('button', {
    className: `wx-TyZ1fHBj wx-button ${t}`,
    onClick: n,
    children: e
      ? /* @__PURE__ */ p('i', { className: `wx-TyZ1fHBj wx-button-icon ${e}` })
      : null,
  });
}
class Zu {
  constructor() {
    this.store = /* @__PURE__ */ new Map();
  }
  limit(e) {
    this._scope = e;
  }
  isActive() {
    return !this._scope || this._scope();
  }
  add(e, n) {
    this.store.set(e.toLowerCase().replace(/[ ]/g, ''), n);
  }
}
const $t = [],
  ed = {
    subscribe: (t) => {
      td();
      const e = new Zu();
      return (
        $t.push(e),
        t(e),
        () => {
          const n = $t.findIndex((r) => r === e);
          n >= 0 && $t.splice(n, 1);
        }
      );
    },
  };
var co = !1;
function td() {
  co ||
    ((co = !0),
    document.addEventListener('keydown', (t) => {
      if (
        $t.length &&
        (t.ctrlKey ||
          t.altKey ||
          t.metaKey ||
          t.shiftKey ||
          t.key.length > 1 ||
          t.key === ' ')
      ) {
        const e = [];
        t.ctrlKey && e.push('ctrl'),
          t.altKey && e.push('alt'),
          t.metaKey && e.push('meta'),
          t.shiftKey && e.push('shift');
        let n = t.key.toLocaleLowerCase();
        t.key === ' ' && (n = 'space'), e.push(n);
        const r = e.join('+');
        for (let o = $t.length - 1; o >= 0; o--) {
          const s = $t[o],
            i = s.store.get(r) || s.store.get(n),
            a = t.target.tagName;
          if (i && a !== 'INPUT' && a !== 'TEXTAREA' && s.isActive()) {
            i(t), t.preventDefault();
            return;
          }
        }
      }
    }));
}
function nd({ hotkey: t = null, children: e }) {
  const n = O(null),
    [r, o] = B(!1),
    s = O(r);
  F(() => {
    s.current = r;
  }, [r]);
  const i = O(() => {
    const a = n.current,
      l = !s.current;
    l && a ? a.requestFullscreen() : s.current && document.exitFullscreen(),
      o(l);
  });
  return (
    F(() => {
      t && ed.subscribe((a) => a.add(t, i.current));
    }, []),
    F(() => {
      const a = () => {
        o(document.fullscreenElement === n.current);
      };
      return (
        document.addEventListener('fullscreenchange', a),
        () => {
          document.removeEventListener('fullscreenchange', a);
        }
      );
    }, []),
    /* @__PURE__ */ G('div', {
      tabIndex: 0,
      className: 'wx-KG2RkQhB wx-fullscreen',
      ref: n,
      children: [
        e,
        /* @__PURE__ */ p('div', {
          className: 'wx-KG2RkQhB wx-fullscreen-icon',
          children: /* @__PURE__ */ p(Ju, {
            appearance: 'transparent',
            icon: `wxi-${r ? 'collapse' : 'expand'}`,
            onClick: () => i.current(),
          }),
        }),
      ],
    })
  );
}
const vs = {};
function rd(t) {
  return vs[t] || t;
}
function Et(t, e) {
  vs[t] = e;
}
function bs({ menu: t = !1 }) {
  return /* @__PURE__ */ p('div', {
    className: `wx-z1qpqrvg wx-separator${t ? '-menu' : ''}`,
    children: ' ',
  });
}
function ks() {
  return /* @__PURE__ */ p('div', { className: 'wx-1IhFzpJV wx-spacer' });
}
const od = ({ key: t, text: e, ...n }) => n;
function fr(t) {
  const { item: e = {}, menu: n = !1, values: r, onClick: o, onChange: s } = t,
    i = $(() => rd(e.comp || 'label'), [e]),
    a = T(() => {
      e && e.handler && e.handler(e), o && o({ item: e });
    }, [e, o]),
    l = $(() => (e && e.key && r ? r[e.key] : void 0), [e, r]),
    c = T(
      ({ value: d }) => {
        e && e.handler && e.handler(e, d), s && s({ value: d, item: e });
      },
      [e, s],
    ),
    u = $(
      () => (n ? (e ? e.menuText || e.text : void 0) : e ? e.text : void 0),
      [n, e],
    );
  if (e && e.comp == 'spacer') return /* @__PURE__ */ p(ks, {});
  if (e && e.comp == 'separator') return /* @__PURE__ */ p(bs, { menu: n });
  {
    const d = i,
      h = [
        'wx-tb-element',
        e && e.css ? e.css : '',
        e && e.spacer ? 'wx-spacer' : '',
        n ? 'wx-menu' : '',
      ]
        .filter(Boolean)
        .join(' ');
    return /* @__PURE__ */ p('div', {
      className: 'wx-KVAsgMam ' + h,
      'data-id': e ? e.id : void 0,
      children: /* @__PURE__ */ p(d, {
        value: l,
        onChange: c,
        onClick: a,
        text: u,
        menu: n,
        ...od(e),
      }),
    });
  }
}
function pn({
  item: t,
  values: e = null,
  menu: n = !1,
  onChange: r,
  onClick: o,
}) {
  const [s, i] = B(!0),
    a = () => i(!0),
    l = () => i(!1),
    c = (d) => {
      a(), o && o(d);
    },
    u = [
      'wx-wSVFAGym',
      'wx-tb-group',
      t.css || '',
      t.layout == 'column' ? 'wx-column' : '',
      t.collapsed && !n ? 'wx-group-collapsed' : '',
    ]
      .filter(Boolean)
      .join(' ');
  return /* @__PURE__ */ p('div', {
    className: u,
    children:
      t.collapsed && !n
        ? /* @__PURE__ */ G(ve, {
            children: [
              /* @__PURE__ */ G('div', {
                className: 'wx-wSVFAGym wx-collapsed',
                onClick: l,
                children: [
                  t.icon
                    ? /* @__PURE__ */ p('i', {
                        className: `wx-wSVFAGym icon ${t.icon}`,
                      })
                    : null,
                  t.text
                    ? /* @__PURE__ */ p('div', {
                        className: 'wx-wSVFAGym wx-label-text',
                        children: t.text,
                      })
                    : null,
                  t.text && !t.icon
                    ? /* @__PURE__ */ p('i', {
                        className: 'wx-wSVFAGym wx-label-arrow wxi-angle-down',
                      })
                    : null,
                ],
              }),
              s
                ? null
                : /* @__PURE__ */ p(Tt, {
                    width: '',
                    oncancel: a,
                    children: /* @__PURE__ */ p('div', {
                      className: 'wx-wSVFAGym wx-drop-group',
                      children: /* @__PURE__ */ p(pn, {
                        item: { ...t, text: '', collapsed: !1 },
                        values: e,
                        menu: n,
                        onChange: r,
                        onClick: c,
                      }),
                    }),
                  }),
            ],
          })
        : /* @__PURE__ */ G(ve, {
            children: [
              /* @__PURE__ */ p('div', {
                className: 'wx-wSVFAGym wx-tb-body',
                children: t.items.map((d, h) =>
                  d.items
                    ? /* @__PURE__ */ p(
                        pn,
                        {
                          item: d,
                          values: e,
                          onClick: c,
                          onChange: r,
                        },
                        d.id || h,
                      )
                    : /* @__PURE__ */ p(
                        fr,
                        {
                          item: d,
                          values: e,
                          onClick: c,
                          onChange: r,
                        },
                        d.id || h,
                      ),
                ),
              }),
              t.text
                ? /* @__PURE__ */ p('div', {
                    className: 'wx-wSVFAGym wx-label',
                    children: t.text,
                  })
                : null,
            ],
          }),
  });
}
function sd({
  items: t = [],
  css: e,
  values: n,
  width: r,
  onClick: o,
  onChange: s,
}) {
  const [i, a] = B(void 0),
    l = O(null);
  function c() {
    a(null);
  }
  function u() {
    a(!0);
  }
  function d(h) {
    c(), o && o(h);
  }
  return /* @__PURE__ */ G('div', {
    className: `wx-Yo6BuX0p wx-menu ${e || ''}`,
    ref: l,
    'data-id': '$menu',
    children: [
      /* @__PURE__ */ p(dt, { icon: 'wxi-dots-h', onClick: u }),
      i
        ? /* @__PURE__ */ p(Tt, {
            width: `${r}px`,
            onCancel: c,
            children: /* @__PURE__ */ p('div', {
              className: 'wx-Yo6BuX0p wx-drop-menu',
              children: t.map((h, f) =>
                h.items
                  ? /* @__PURE__ */ p(
                      pn,
                      {
                        item: h,
                        values: n,
                        menu: !0,
                        onClick: d,
                        onChange: s,
                      },
                      h.id || f,
                    )
                  : /* @__PURE__ */ p(
                      fr,
                      {
                        item: h,
                        values: n,
                        menu: !0,
                        onClick: d,
                        onChange: s,
                      },
                      h.id || f,
                    ),
              ),
            }),
          })
        : null,
    ],
  });
}
function id(t) {
  return (
    t.forEach((e) => {
      e.id || (e.id = Je());
    }),
    t
  );
}
function Un(t) {
  const {
      items: e,
      menuCss: n = '',
      css: r = '',
      values: o,
      overflow: s = 'menu',
      onClick: i,
      onChange: a,
    } = t,
    [l, c] = _e(e || []),
    [u, d] = _e(o || null),
    h = $(() => id(l), [l]),
    f = O(null),
    g = O(-1),
    [m, x] = B([]),
    w = O(h);
  F(() => {
    w.current = h;
  }, [l]);
  const y = O(s);
  F(() => {
    y.current = s;
  }, [s]);
  const b = O(m);
  F(() => {
    b.current = m;
  }, [m]);
  const v = O(!1);
  function S(M) {
    u && ((u[M.item.key] = M.value), d({ ...u })), a && a(M);
  }
  function k() {
    const M = f.current;
    if (!M) return 0;
    const _ = M.children,
      H = w.current || [];
    let P = 0;
    for (let I = 0; I < H.length; I++)
      H[I].comp !== 'spacer' &&
        ((P += _[I].clientWidth), H[I].comp === 'separator' && (P += 8));
    return P;
  }
  function C() {
    const M = f.current,
      _ = w.current || [];
    if (M) {
      for (let H = _.length - 1; H >= 0; H--)
        if (_[H].items && !_[H].collapsed) {
          (_[H].collapsed = !0),
            (_[H].$width = M.children[H].offsetWidth),
            (v.current = !0),
            c([..._]);
          return;
        }
    }
  }
  function E(M) {
    const _ = f.current,
      H = w.current || [];
    if (_) {
      for (let P = 0; P < H.length; P++)
        if (H[P].collapsed && H[P].$width) {
          H[P].$width - _.children[P].offsetWidth < M + 10 &&
            ((H[P].collapsed = !1), (v.current = !0)),
            c([...H]);
          return;
        }
    }
  }
  function A() {
    const M = f.current;
    if (!M) return;
    const _ = w.current || [],
      H = y.current;
    if (H === 'wrap') return;
    const P = M.clientWidth;
    if (M.scrollWidth > P) {
      if (H === 'collapse') return C();
      const I = M.children;
      let j = 0;
      for (let J = 0; J < _.length; J++) {
        if (
          ((j += I[J].clientWidth),
          _[J].comp === 'separator' && (j += 8),
          j > P - 40)
        ) {
          if (g.current === J) return;
          g.current = J;
          const te = [];
          for (let ae = J; ae < _.length; ae++)
            te.push(_[ae]), (I[ae].style.visibility = 'hidden');
          J > 0 &&
            _[J - 1].comp === 'separator' &&
            (I[J - 1].style.visibility = 'hidden'),
            x(te);
          break;
        }
        I[J].style.visibility = '';
      }
    } else {
      const I = P - k();
      if (I <= 0) return;
      if (H === 'collapse') return E(I);
      if ((b.current || []).length) {
        g.current = null;
        const j = M.children;
        for (let J = 0; J < _.length; J++) j[J].style.visibility = '';
        x([]);
      }
    }
  }
  return (
    F(() => {
      v.current && ((v.current = !1), A());
    }, [l]),
    F(() => {
      const M = new ResizeObserver(() => A());
      return (
        f.current && M.observe(f.current),
        () => {
          M.disconnect();
        }
      );
    }, []),
    /* @__PURE__ */ G('div', {
      className: `wx-VdPSJj8y wx-toolbar ${r || ''} ${s === 'wrap' ? 'wx-wrap' : ''}`,
      ref: f,
      children: [
        h.map((M) =>
          M.items
            ? /* @__PURE__ */ p(
                pn,
                {
                  item: M,
                  values: u,
                  onClick: i,
                  onChange: S,
                },
                M.id,
              )
            : /* @__PURE__ */ p(
                fr,
                {
                  item: M,
                  values: u,
                  onClick: i,
                  onChange: S,
                },
                M.id,
              ),
        ),
        !!m.length &&
          /* @__PURE__ */ p(sd, {
            items: m,
            css: n,
            values: u,
            onClick: i,
            onChange: S,
          }),
      ],
    })
  );
}
function ad(t) {
  const {
    icon: e,
    text: n = '',
    css: r,
    type: o,
    disabled: s,
    menu: i,
    onClick: a,
  } = t;
  return i
    ? /* @__PURE__ */ G('div', {
        className: 'wx-HXpG4gnx wx-item',
        onClick: a,
        children: [
          /* @__PURE__ */ p('i', {
            className: `wx-HXpG4gnx ${e || 'wxi-empty'} ${r || ''}`,
          }),
          n,
        ],
      })
    : /* @__PURE__ */ p(dt, {
        icon: e,
        type: o,
        css: r,
        text: n,
        disabled: s,
        onClick: a,
      });
}
function ld(t) {
  const { text: e, value: n, children: r } = t;
  return r
    ? /* @__PURE__ */ p('div', {
        className: 'wx-PTEZGYcj wx-label',
        children: r(),
      })
    : /* @__PURE__ */ p('div', {
        className: 'wx-PTEZGYcj wx-label',
        children: n || e,
      });
}
function cd(t) {
  const {
    icon: e,
    text: n,
    css: r,
    type: o,
    disabled: s,
    menu: i,
    onClick: a,
  } = t;
  return i
    ? /* @__PURE__ */ G('div', {
        className: 'wx-3cuSqONJ wx-item',
        onClick: a,
        children: [
          e
            ? /* @__PURE__ */ p('i', {
                className: `wx-3cuSqONJ ${e || ''} ${r || ''}`,
              })
            : null,
          n,
        ],
      })
    : /* @__PURE__ */ p(dt, {
        icon: e,
        type: o,
        css: r,
        title: n,
        disabled: s,
        onClick: a,
      });
}
function ud({
  id: t = '',
  text: e = '',
  css: n = '',
  icon: r = '',
  onClick: o,
}) {
  function s() {
    o && o({ id: t });
  }
  return /* @__PURE__ */ G('div', {
    className: `wx-U0Bx7pIR wx-label ${n}`,
    onClick: s,
    children: [
      r ? /* @__PURE__ */ p('i', { className: 'wx-U0Bx7pIR ' + r }) : null,
      e,
    ],
  });
}
Et('button', ad);
Et('separator', bs);
Et('spacer', ks);
Et('label', ld);
Et('item', ud);
Et('icon', cd);
function dd({ api: t = null, items: e = [...Gn] }) {
  const n = ge(Pe.i18n),
    r = $(() => n || Mt(xn), [n]),
    o = $(() => r.getGroup('gantt'), [r]),
    s = ct(t, '_selected'),
    i = ct(t, '_tasks'),
    a = $(
      () =>
        e.map((c) => {
          let u = { ...c, disabled: !1 };
          return (
            (u.handler = lr(Gn, u.id)
              ? (d) => bt(t, d.id, null, o)
              : u.handler),
            u.text && (u.text = o(u.text)),
            u.menuText && (u.menuText = o(u.menuText)),
            u
          );
        }),
      [e, t, o],
    ),
    l = $(
      () =>
        t && s?.length
          ? a.map((c) => {
              if (!c.check) return c;
              const u = s.some((d) => !c.check(d, i));
              return { ...c, disabled: u };
            })
          : [{ ...a[0], disabled: !1 }],
      [t, s, i, a],
    );
  return n
    ? /* @__PURE__ */ p(Un, { items: l })
    : /* @__PURE__ */ p(Pe.i18n.Provider, {
        value: r,
        children: /* @__PURE__ */ p(Un, { items: l }),
      });
}
const hd = 'en-US',
  fd = {
    monthFull: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    monthShort: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    dayFull: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    dayShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    hours: 'Hours',
    minutes: 'Minutes',
    done: 'Done',
    clear: 'Clear',
    today: 'Today',
    am: ['am', 'AM'],
    pm: ['pm', 'PM'],
    weekStart: 0,
    clockFormat: 24,
  },
  md = {
    ok: 'OK',
    cancel: 'Cancel',
    select: 'Select',
    'No data': 'No data',
    'Rows per page': 'Rows per page',
    'Total pages': 'Total pages',
  },
  pd = {
    timeFormat: '%H:%i',
    dateFormat: '%m/%d/%Y',
    monthYearFormat: '%F %Y',
    yearFormat: '%Y',
  },
  Ss = {
    core: md,
    calendar: fd,
    formats: pd,
    lang: hd,
  },
  gd = mt(function (
    {
      options: e,
      api: n = null,
      resolver: r = null,
      filter: o = null,
      at: s = 'point',
      children: i,
      onClick: a,
      css: l,
    },
    c,
  ) {
    const u = $(() => e ?? [...Bn], [e]),
      [d] = _e(u),
      h = O(null),
      f = O(null),
      g = ge(Pe.i18n),
      m = $(() => g || Mt({ ...xn, ...Ss }), [g]),
      x = $(() => m.getGroup('gantt'), [m]),
      w = ct(n, 'taskTypes'),
      y = ct(n, '_tasks'),
      b = ct(n, 'selected'),
      v = ct(n, '_selected');
    F(() => {
      n &&
        (n.on('scroll-chart', () => {
          h.current && h.current.show && h.current.show();
        }),
        n.on('drag-task', () => {
          h.current && h.current.show && h.current.show();
        }));
    }, [n]);
    function S(I) {
      return I.map(
        (j) => (
          (j = { ...j }),
          j.text && (j.text = x(j.text)),
          j.subtext && (j.subtext = x(j.subtext)),
          j.data && (j.data = S(j.data)),
          j
        ),
      );
    }
    function k() {
      const I = d.find((j) => j.id === 'convert-task');
      return (
        I &&
          ((I.data = []),
          (w || []).forEach((j) => {
            I.data.push(I.dataFactory(j));
          })),
        S(d)
      );
    }
    const C = $(() => (n ? k() : null), [n, d, w, x]),
      E = $(() => (v && v.length ? v : []), [v]),
      A = T(
        (I, j) => {
          let J = I ? n?.getTask(I) : null;
          if (r) {
            const te = r(I, j);
            J = te === !0 ? J : te;
          }
          return (
            J &&
              ((f.current = J.id),
              (!Array.isArray(b) || !b.includes(J.id)) &&
                n &&
                n.exec &&
                n.exec('select-task', { id: J.id })),
            J
          );
        },
        [n, r, b],
      ),
      M = T(
        (I) => {
          const j = I.action;
          j && (lr(Bn, j.id) && bt(n, j.id, f.current, x), a && a(I));
        },
        [n, x, a],
      ),
      _ = T(
        (I, j) => {
          const J = E.length ? E : j ? [j] : [];
          let te = o ? o(I, j) : !0;
          if (I.check && te) {
            const ae = J.some((Z) => !I.check(Z, y));
            I.css = ae ? 'wx-disabled' : '';
          }
          return te;
        },
        [o, E, y],
      );
    pt(c, () => ({
      show: (I, j) => {
        h.current && h.current.show && h.current.show(I, j);
      },
    }));
    const H = T((I) => {
        h.current && h.current.show && h.current.show(I);
      }, []),
      P = /* @__PURE__ */ G(ve, {
        children: [
          /* @__PURE__ */ p(ms, {
            filter: _,
            options: C,
            dataKey: 'id',
            resolver: A,
            onClick: M,
            at: s,
            ref: h,
            css: l,
          }),
          /* @__PURE__ */ p('span', {
            onContextMenu: H,
            'data-menu-ignore': 'true',
            children: typeof i == 'function' ? i() : i,
          }),
        ],
      });
    if (!g && Pe.i18n?.Provider) {
      const I = Pe.i18n.Provider;
      return /* @__PURE__ */ p(I, { value: m, children: P });
    }
    return P;
  }),
  Qn = {};
function uo(t) {
  return typeof t < 'u' ? Qn[t] || t : Qn.text;
}
function Ye(t, e) {
  Qn[t] = e;
}
const wd = {
  editor: {},
};
function En(t) {
  const {
      editors: e,
      data: n,
      css: r = '',
      errors: o,
      focus: s = !1,
      onClick: i,
      children: a,
      onChange: l,
    } = t,
    c = O(null);
  F(() => {
    if (s) {
      const f = document.activeElement;
      if (f && c.current && c.current.contains(f)) return;
      const g = c.current
        ? c.current.querySelector(
            'input:not([disabled]), textarea:not([disabled]), select:not([disabled])',
          )
        : null;
      g &&
        setTimeout(() => {
          typeof g.select == 'function' && g.select(),
            typeof g.focus == 'function' && g.focus();
        }, 300);
    }
  }, []);
  const u = ge(Pe.i18n),
    d = $(() => u.getGroup('editor'), [u]),
    h = $(
      () =>
        e.config[0].comp === 'readonly' &&
        e.config.every((f) => !Object.keys(n).includes(f.key)),
      [e, n],
    );
  return /* @__PURE__ */ G('div', {
    className: 'wx-s2aE1xdZ wx-sections ' + r,
    ref: c,
    children: [
      a,
      h
        ? /* @__PURE__ */ p('div', {
            className: 'wx-s2aE1xdZ wx-overlay',
            children: d('No data'),
          })
        : null,
      e.config.map((f) => {
        if (!f.hidden) {
          const { key: g, onChange: m, ...x } = f;
          if (f.comp === 'readonly' || f.comp === 'section') {
            const w = uo(f.comp);
            return /* @__PURE__ */ p(
              w,
              {
                fieldKey: g,
                label: f.label,
                value: n[g],
                ...x,
                onClick: i,
              },
              g,
            );
          } else {
            const w = uo(f.comp);
            return /* @__PURE__ */ G(
              'div',
              {
                children: [
                  /* @__PURE__ */ p(Ft, {
                    label: f.labelTemplate
                      ? f.labelTemplate(n[g])
                      : (f.label ?? ''),
                    required: f.required,
                    children: ({ id: y }) =>
                      /* @__PURE__ */ p(
                        w,
                        {
                          fieldKey: g,
                          ...x,
                          onChange:
                            m ||
                            ((b) => {
                              l &&
                                l({
                                  value: b.value,
                                  key: g,
                                  input: b.input,
                                });
                            }),
                          id: y,
                          label: void 0,
                          error: o && o[g],
                          value: n[g],
                        },
                        g,
                      ),
                  }),
                  o && o[g] && f.validationMessage
                    ? /* @__PURE__ */ p('div', {
                        className: 'wx-s2aE1xdZ wx-message',
                        children: f.validationMessage,
                      })
                    : null,
                ],
              },
              g,
            );
          }
        }
        return null;
      }),
    ],
  });
}
function xd(t) {
  if (typeof t == 'string' && t.includes('.')) {
    const e = t.split('.');
    return (n) => {
      let r = n;
      return (
        e.forEach((o) => {
          r = r[o];
        }),
        r
      );
    };
  }
  return (e) => e[t];
}
function yd(t) {
  if (typeof t == 'string' && t.includes('.')) {
    const e = t.split('.');
    return (n, r) => {
      let o = n;
      e.forEach((s, i) => {
        i === e.length - 1 ? (o[s] = r) : (o = o[s]);
      });
    };
  }
  return (e, n) => (e[t] = n);
}
function vd(t) {
  const e = t.map((i) => {
      const a = { ...i };
      return (
        i.config && Object.assign(a, i.config),
        (a.key = i.key || Li()),
        (a.setter = i.setter || yd(i.key)),
        (a.getter = i.getter || xd(i.key)),
        a
      );
    }),
    n = (i) => {
      const a = {};
      return (
        e.forEach((l) => {
          l.comp !== 'section' &&
            (l.getter ? (a[l.key] = l.getter(i)) : (a[l.key] = i[l.key]));
        }),
        a
      );
    },
    r = (i, a, l) => (
      (l.length ? l.map((c) => e.find((u) => u.key === c)) : e).forEach((c) => {
        c.setter ? c.setter(i, a[c.key]) : (i[c.key] = a[c.key]);
      }),
      i
    ),
    o = (i, a) => {
      const l = n(i),
        c = [];
      return (
        e.forEach((u) => {
          const d = l[u.key],
            h = a[u.key];
          !yn(d, h) && (d !== void 0 || h) && c.push(u.key);
        }),
        c
      );
    },
    s = (i, a, l) => {
      let c = 0;
      const u = {};
      return (
        (a?.length ? a.map((d) => e.find((h) => h.key === d)) : e).forEach(
          (d) => {
            d.required && !i[d.key]
              ? ((u[d.key] = {
                  errorType: 'required',
                }),
                (d.validationMessage =
                  d.validationMessage ?? l('This field is required')),
                c++)
              : d.validation &&
                !d.validation(i[d.key]) &&
                ((u[d.key] = {
                  errorType: 'validation',
                }),
                (d.validationMessage =
                  d.validationMessage ?? l('Invalid value')),
                c++);
          },
        ),
        c > 0 ? u : null
      );
    };
  return {
    config: e.filter((i) => i.comp !== 'hidden'),
    getValues: n,
    setValues: r,
    diff: o,
    validateValues: s,
  };
}
function bd({
  values: t,
  items: e,
  css: n,
  activeBatch: r,
  autoSave: o,
  focus: s,
  readonly: i,
  topBar: a = !0,
  bottomBar: l = !0,
  layout: c = 'default',
  placement: u = 'inline',
  view: d,
  children: h,
  onChange: f,
  onSave: g,
  onAction: m,
  onValidation: x,
}) {
  const w = ge(Pe.i18n).getGroup('editor'),
    [y, b] = _e(t),
    [v, S] = B(null),
    k = $(() => {
      const q = vd(e);
      v &&
        q.config.forEach((z) => {
          z.comp === 'section' &&
            z.key === v &&
            (z.sectionMode === 'accordion'
              ? z.activeSection ||
                (q.config.forEach((de) => {
                  de.comp === 'section' &&
                    de.key !== z.key &&
                    (de.activeSection = !1);
                }),
                (z.activeSection = !0))
              : (z.activeSection = !z.activeSection));
        });
      let W = /* @__PURE__ */ new Set(),
        L = null;
      return (
        q.config.forEach((z) => {
          z.sectionMode === 'exclusive' && z.activeSection && (L = z.key),
            z.activeSection && W.add(z.key);
        }),
        q.config.forEach((z) => {
          z.hidden =
            z.hidden ||
            (r && r !== z.batch) ||
            (L && z.key != L && z.section !== L) ||
            (z.section && !W.has(z.section));
        }),
        i
          ? {
              ...q,
              config: q.config.map((z) => ({ ...z, comp: 'readonly' })),
              diff: () => [],
            }
          : q
      );
    }, [e, v, r, i]),
    [C, E] = B({}),
    [A, M] = B({});
  F(() => {
    y !== void 0 && (E(un(y)), M(un(y)));
  }, [y]);
  const _ = y,
    [H, P] = B([]);
  F(() => {
    y && P([]);
  }, [y]);
  function I(q) {
    return [...new Set(q)];
  }
  function j(q) {
    const W = k.validateValues(C, q, w);
    return yn(W, _.errors) || (x && x({ errors: W, values: C })), W;
  }
  function J(q, W) {
    if (o && !_.errors) {
      const L = k.setValues(y, W ?? A, q);
      b(L), g && g({ changes: q, values: L });
    } else P(q);
  }
  function te({ value: q, key: W, input: L }) {
    let z = { ...(A || {}), [W]: q };
    const de = {
      key: W,
      value: q,
      update: z,
    };
    if ((L && (de.input = L), f && f(de), !y)) return;
    (z = de.update), M(z);
    const he = k.diff(y, z),
      fe = k.setValues({ ...(C || {}) }, z, I([...he, W]));
    if ((E(fe), he.length)) {
      const ue = o ? [] : I([...he, ...Object.keys(_.errors ?? {}), W]);
      (_.errors = j(ue)), J(he, z);
    } else {
      const ue = Object.keys(_.errors ?? {});
      ue.length && (_.errors = j(ue)), P([]);
    }
  }
  function ae() {
    if (H.length && (o || (_.errors = j()), !_.errors)) {
      g &&
        g({
          changes: H,
          values: C,
        });
      const q = k.setValues(y, A, H);
      b(q), P([]), b({ ...C });
    }
  }
  function Z({ item: q }) {
    q.id === 'save' ? ae() : q.id === 'toggle-section' && S(q.key),
      m && m({ item: q, values: C, changes: H });
  }
  return /* @__PURE__ */ p(d, {
    topBar: a,
    bottomBar: l,
    placement: u,
    layout: c,
    readonly: i,
    autoSave: o,
    css: n,
    data: A,
    editors: k,
    focus: s,
    errors: _.errors,
    onClick: Z,
    onKeyDown: Z,
    onChange: te,
    children: h,
  });
}
function kd(t, { keys: e, action: n }) {
  function r(o) {
    let s = o.code.replace('Key', '').toLowerCase();
    const i = `${o.ctrlKey || o.metaKey ? 'ctrl+' : ''}${s}`,
      a = e[i];
    if (!a) return;
    const l =
      o.target.closest('.wx-combo') ||
      o.target.closest('.wx-multicombo') ||
      o.target.closest('.wx-richselect');
    (l && l.querySelector('.wx-list')) || (o.preventDefault(), n(a));
  }
  return (
    t.addEventListener('keydown', r),
    {
      destroy: () => {
        t.removeEventListener('keydown', r);
      },
    }
  );
}
function Sd(t) {
  const {
      editors: e,
      data: n,
      layout: r,
      errors: o,
      focus: s,
      onClick: i,
      onChange: a,
    } = t,
    l = $(() => {
      let c = [];
      if (
        r === 'columns' &&
        ((c = [
          { ...e, config: [] },
          { ...e, config: [] },
        ]),
        e.config.forEach((u) => {
          const d = u.column === 'left' ? 0 : 1;
          c[d].config.push(u);
        }),
        c[0].config.length)
      ) {
        const u = c[0].config[0];
        u.comp === 'text' &&
          (c[0][0] = {
            ...u,
            css: 'title',
            label: '',
          });
      }
      return c;
    }, [r, e]);
  return r === 'columns'
    ? /* @__PURE__ */ G('div', {
        className: 'wx-bNrSbszs wx-cols',
        children: [
          /* @__PURE__ */ p('div', {
            className: 'wx-bNrSbszs wx-left',
            children: /* @__PURE__ */ p(En, {
              editors: l[0],
              data: n,
              errors: o,
              onClick: i,
              onChange: a,
            }),
          }),
          /* @__PURE__ */ p('div', {
            className: 'wx-bNrSbszs wx-right',
            children: /* @__PURE__ */ p(En, {
              editors: l[1],
              data: n,
              focus: s,
              errors: o,
              onClick: i,
              onChange: a,
            }),
          }),
        ],
      })
    : /* @__PURE__ */ p(En, {
        editors: e,
        data: n,
        focus: s,
        errors: o,
        onClick: i,
        onChange: a,
      });
}
function ho({
  items: t,
  values: e = null,
  top: n = !0,
  onClick: r,
  onChange: o,
}) {
  const s = T(
    ({ item: i, value: a }) => {
      o && o({ key: i.key, value: a });
    },
    [o],
  );
  return t.length
    ? /* @__PURE__ */ p('div', {
        className: `wx-66OW1j0R wx-editor-toolbar ${n ? 'wx-topbar' : 'wx-bottom'}`,
        children: /* @__PURE__ */ p(Un, {
          items: t,
          values: e,
          onClick: r,
          onChange: s,
        }),
      })
    : null;
}
const Wt = () => ({ comp: 'spacer' }),
  Rn = (t) => ({
    comp: 'button',
    text: t('Cancel'),
    id: 'cancel',
  }),
  An = (t) => ({
    type: 'primary',
    comp: 'button',
    text: t('Save'),
    id: 'save',
  }),
  fo = () => ({
    comp: 'icon',
    icon: 'wxi-close',
    id: 'close',
  });
function Ln(t) {
  const {
      data: e,
      editors: n,
      focus: r,
      css: o,
      topBar: s,
      bottomBar: i,
      layout: a,
      placement: l,
      errors: c,
      readonly: u,
      autoSave: d,
      children: h,
      onClick: f,
      onKeyDown: g,
      onChange: m,
    } = t,
    x = ge(Pe.i18n),
    w = $(() => x.getGroup('editor'), [x]),
    y = $(() => s === !0 && i === !0, [s, i]),
    b = $(() => {
      let C = s && s.items ? s.items.map((E) => ({ ...E })) : [];
      return (
        y &&
          (u
            ? (C = [Wt(), fo()])
            : (d
                ? (C = [Wt(), fo()])
                : l !== 'modal' && (C = [Wt(), Rn(w), An(w)]),
              a === 'columns' && !C.length && (C = [Wt(), An(w), Rn(w)]))),
        C
      );
    }, [s, y, u, d, l, a, w]),
    v = $(() => {
      let C = i && i.items ? i.items.map((E) => ({ ...E })) : [];
      return (
        y &&
          (u ||
            (l === 'modal' && !d && (C = [Wt(), An(w), Rn(w)]),
            a === 'columns' && b.length && (C = []))),
        C
      );
    }, [i, y, u, l, d, a, b, w]),
    S = $(() => [...b, ...v], [b, v]),
    k = O(null);
  return (
    F(() => {
      const C = k.current;
      if (!C) return;
      const E = kd(C, {
        keys: {
          'ctrl+s': S.find((A) => A.id === 'save'),
          escape: S.find((A) => A.id === 'cancel' || A.id === 'close'),
          'ctrl+d': S.find((A) => A.id === 'delete'),
        },
        action: (A) => {
          g && g({ item: A });
        },
      });
      return () => {
        typeof E == 'function' && E();
      };
    }, [S, g]),
    /* @__PURE__ */ G('div', {
      className: o ? 'wx-85HDaNoA ' + o : 'wx-85HDaNoA',
      ref: k,
      children: [
        /* @__PURE__ */ p(ho, {
          ...(s && typeof s == 'object' ? s : {}),
          items: b,
          values: e,
          onClick: f,
          onChange: m,
        }),
        /* @__PURE__ */ G('div', {
          className: `wx-85HDaNoA wx-content${a === 'columns' ? ' wx-layout-columns' : ''}`,
          children: [
            h,
            /* @__PURE__ */ p(Sd, {
              editors: n,
              layout: a,
              data: e,
              focus: r,
              errors: c,
              onClick: f,
              onChange: m,
            }),
            /* @__PURE__ */ p(ho, {
              ...(i && typeof i == 'object' ? i : {}),
              items: v,
              values: e,
              top: !1,
              onClick: f,
              onChange: m,
            }),
          ],
        }),
      ],
    })
  );
}
function $d(t) {
  const { css: e, onClick: n, placement: r, ...o } = t;
  function s() {
    n && n({ item: { id: 'close' } });
  }
  return r === 'modal'
    ? /* @__PURE__ */ p(Ti, {
        children: /* @__PURE__ */ p(Ln, {
          css: `wx-panel ${e}`,
          onClick: n,
          placement: r,
          ...o,
        }),
      })
    : r === 'sidebar'
      ? /* @__PURE__ */ p(Di, {
          onCancel: s,
          children: /* @__PURE__ */ p(Ln, {
            css: `wx-panel ${e}`,
            onClick: n,
            placement: r,
            ...o,
          }),
        })
      : /* @__PURE__ */ p(Ln, {
          css: `wx-inline-form ${e}`,
          onClick: n,
          placement: r,
          ...o,
        });
}
function Cd(t) {
  const {
      values: e = {},
      items: n = [],
      css: r = '',
      activeBatch: o = null,
      topBar: s = !0,
      bottomBar: i = !0,
      focus: a = !1,
      autoSave: l = !1,
      layout: c = 'default',
      readonly: u = !1,
      placement: d = 'inline',
      children: h,
      ...f
    } = t,
    g = Object.keys(f).reduce((m, x) => {
      if (/^on[a-z]/.test(x)) {
        const w = 'on' + x.charAt(2).toUpperCase() + x.slice(3);
        w in f ? (m[x] = f[x]) : (m[w] = f[x]);
      } else m[x] = f[x];
      return m;
    }, {});
  return /* @__PURE__ */ p(qt, {
    words: wd,
    optional: !0,
    children: /* @__PURE__ */ p(bd, {
      view: $d,
      values: e,
      items: n,
      css: r,
      activeBatch: o,
      topBar: s,
      bottomBar: i,
      focus: a,
      autoSave: l,
      layout: c,
      readonly: u,
      placement: d,
      ...g,
      children: h,
    }),
  });
}
function _d({ value: t, options: e, label: n }) {
  const r = ge(Pe.i18n).getGroup('editor'),
    o = $(() => {
      let s = t;
      if ((typeof t == 'boolean' && (s = r(t ? 'Yes' : 'No')), e)) {
        const i = e.find((a) => a.id === t);
        i && (s = i.label);
      }
      return s;
    }, [t, e, r]);
  return o || o === 0 ? /* @__PURE__ */ p(Ft, { label: n, children: o }) : null;
}
function Nd({ fieldKey: t, label: e, activeSection: n, onClick: r }) {
  return /* @__PURE__ */ G('div', {
    className: `wx-OmgQq65I wx-section${n ? ' wx-section-active' : ''}`,
    onClick: () =>
      r &&
      r({
        item: { id: 'toggle-section', key: n ? null : t },
      }),
    children: [
      /* @__PURE__ */ p('h3', { children: e }),
      /* @__PURE__ */ p('i', {
        className: `wx-OmgQq65I wxi-angle-${n ? 'down' : 'right'} wx-icon`,
      }),
    ],
  });
}
Ye('text', wn);
Ye('textarea', ni);
Ye('checkbox', ri);
Ye('readonly', _d);
Ye('section', Nd);
Xn(We);
function Md({ api: t, autoSave: e, onLinksChange: n }) {
  const o = ge(Pe.i18n).getGroup('gantt'),
    s = ne(t, 'activeTask'),
    i = ne(t, '_links'),
    [a, l] = B();
  function c() {
    if (s) {
      const f = i
          .filter((m) => m.target == s)
          .map((m) => ({ link: m, task: t.getTask(m.source) })),
        g = i
          .filter((m) => m.source == s)
          .map((m) => ({ link: m, task: t.getTask(m.target) }));
      return [
        { title: o('Predecessors'), data: f },
        { title: o('Successors'), data: g },
      ];
    }
  }
  F(() => {
    l(c());
  }, [s, i]);
  const u = $(
    () => [
      { id: 'e2s', label: o('End-to-start') },
      { id: 's2s', label: o('Start-to-start') },
      { id: 'e2e', label: o('End-to-end') },
      { id: 's2e', label: o('Start-to-end') },
    ],
    [o],
  );
  function d(f) {
    e
      ? t.exec('delete-link', { id: f })
      : (l((g) =>
          (g || []).map((m) => ({
            ...m,
            data: m.data.filter((x) => x.link.id !== f),
          })),
        ),
        n &&
          n({
            id: f,
            action: 'delete-link',
            data: { id: f },
          }));
  }
  function h(f, g) {
    const m = f.value;
    e
      ? t.exec('update-link', {
          id: g,
          link: { type: m },
        })
      : (l((x) =>
          (x || []).map((w) => ({
            ...w,
            data: w.data.map((y) =>
              y.link.id === g ? { ...y, link: { ...y.link, type: m } } : y,
            ),
          })),
        ),
        n &&
          n({
            id: g,
            action: 'update-link',
            data: {
              id: g,
              link: { type: m },
            },
          }));
  }
  return /* @__PURE__ */ p(ve, {
    children: (a || []).map((f, g) =>
      f.data.length
        ? /* @__PURE__ */ p(
            'div',
            {
              className: 'wx-j93aYGQf wx-links',
              children: /* @__PURE__ */ p(Ft, {
                label: f.title,
                position: 'top',
                children: /* @__PURE__ */ p('table', {
                  children: /* @__PURE__ */ p('tbody', {
                    children: f.data.map((m) =>
                      /* @__PURE__ */ G(
                        'tr',
                        {
                          children: [
                            /* @__PURE__ */ p('td', {
                              className: 'wx-j93aYGQf wx-cell',
                              children: /* @__PURE__ */ p('div', {
                                className: 'wx-j93aYGQf wx-task-name',
                                children: m.task.text || '',
                              }),
                            }),
                            /* @__PURE__ */ p('td', {
                              className: 'wx-j93aYGQf wx-cell',
                              children: /* @__PURE__ */ p('div', {
                                className: 'wx-j93aYGQf wx-wrapper',
                                children: /* @__PURE__ */ p(ii, {
                                  value: m.link.type,
                                  placeholder: o('Select link type'),
                                  options: u,
                                  onChange: (x) => h(x, m.link.id),
                                  children: ({ option: x }) => x.label,
                                }),
                              }),
                            }),
                            /* @__PURE__ */ p('td', {
                              className: 'wx-j93aYGQf wx-cell',
                              children: /* @__PURE__ */ p('i', {
                                className:
                                  'wx-j93aYGQf wxi-delete wx-delete-icon',
                                onClick: () => d(m.link.id),
                                role: 'button',
                              }),
                            }),
                          ],
                        },
                        m.link.id,
                      ),
                    ),
                  }),
                }),
              }),
            },
            g,
          )
        : null,
    ),
  });
}
function Td(t) {
  const { value: e, time: n, format: r, onchange: o, onChange: s, ...i } = t,
    a = s ?? o;
  function l(c) {
    const u = new Date(c.value);
    u.setHours(e.getHours()),
      u.setMinutes(e.getMinutes()),
      a && a({ value: u });
  }
  return /* @__PURE__ */ G('div', {
    className: 'wx-hFsbgDln date-time-controll',
    children: [
      /* @__PURE__ */ p(ki, {
        ...i,
        value: e,
        onChange: l,
        format: r,
        buttons: ['today'],
        clear: !1,
      }),
      n ? /* @__PURE__ */ p(Mi, { value: e, onChange: a, format: r }) : null,
    ],
  });
}
Ye('select', So);
Ye('date', Td);
Ye('twostate', $o);
Ye('slider', Hn);
Ye('counter', Si);
Ye('links', Md);
function Dd({
  api: t,
  items: e = os,
  css: n = '',
  layout: r = 'default',
  readonly: o = !1,
  placement: s = 'sidebar',
  bottomBar: i = !0,
  topBar: a = !0,
  autoSave: l = !0,
  focus: c = !1,
}) {
  const u = ge(Pe.i18n),
    d = $(() => u || Mt({ ...xn, ...Ss }), [u]),
    h = $(() => d.getGroup('gantt'), [d]),
    f = d.getRaw(),
    g = $(() => {
      const V = f.gantt?.dateFormat || f.formats?.dateFormat;
      return St(V, f.calendar);
    }, [f]),
    m = $(() => {
      if (a === !0 && !o) {
        const V = [
          { comp: 'icon', icon: 'wxi-close', id: 'close' },
          { comp: 'spacer' },
          {
            comp: 'button',
            type: 'danger',
            text: h('Delete'),
            id: 'delete',
          },
        ];
        return l
          ? { items: V }
          : {
              items: [
                ...V,
                {
                  comp: 'button',
                  type: 'primary',
                  text: h('Save'),
                  id: 'save',
                },
              ],
            };
      }
      return a;
    }, [a, o, l, h]),
    [x, w] = B(!1),
    y = $(() => (x ? 'wx-full-screen' : ''), [x]),
    b = T((V) => {
      w(V);
    }, []);
  F(() => {
    const V = ys(b);
    return (
      V.observe(),
      () => {
        V.disconnect();
      }
    );
  }, [b]);
  const v = ne(t, '_activeTask'),
    S = $(() => v?.id, [v]),
    k = ne(t, 'durationUnit'),
    C = ne(t, 'unscheduledTasks'),
    E = ne(t, 'taskTypes'),
    [A, M] = _e(v?.type),
    _ = $(() => v?.unscheduled, [v]),
    [H, P] = B({});
  F(() => {
    P({});
  }, [S]);
  const I = $(() => A === 'milestone', [A]),
    j = $(() => A === 'summary', [A]);
  function J(V, ee) {
    const K = { start: 1, end: 1, duration: 1 };
    return V.map((se) => {
      const re = { ...se };
      if (
        (se.config && (re.config = { ...re.config }),
        re.comp === 'links' &&
          t &&
          ((re.api = t), (re.autoSave = l), (re.onLinksChange = q)),
        re.comp === 'select' && re.key === 'type')
      ) {
        let $e = re.options ?? (E || []);
        re.options = $e.map((De) => ({
          ...De,
          label: h(De.label),
        }));
      }
      return (
        re.comp === 'slider' &&
          re.key === 'progress' &&
          (re.labelTemplate = ($e) => `${h(re.label)} ${$e}%`),
        re.label && (re.label = h(re.label)),
        re.config?.placeholder &&
          (re.config.placeholder = h(re.config.placeholder)),
        C && K[re.key] && (ee ? (re.disabled = !0) : delete re.disabled),
        re
      );
    });
  }
  function te(V) {
    return V.filter(({ comp: ee, key: K, options: se }) => {
      switch (ee) {
        case 'date':
          return (!I || (K !== 'end' && K !== 'base_end')) && !j;
        case 'select':
          return se.length > 1;
        case 'twostate':
          return C && !j;
        case 'counter':
          return !j && !I;
        case 'slider':
          return !I;
        default:
          return !0;
      }
    });
  }
  const ae = $(() => {
      const V = J(e, _);
      return te(V);
    }, [e, _, I, j, C, E, h, t, l]),
    Z = $(() => {
      if (o && v) {
        let V = {};
        return (
          ae.forEach(({ key: ee, comp: K }) => {
            if (K !== 'links') {
              const se = v[ee];
              K === 'date' && se instanceof Date
                ? (V[ee] = g(se))
                : K === 'slider' && ee === 'progress'
                  ? (V[ee] = `${se}%`)
                  : (V[ee] = se);
            }
          }),
          V
        );
      }
      return v ? { ...v } : null;
    }, [o, v, ae, g]);
  function q({ id: V, action: ee, data: K }) {
    P((se) => ({
      ...se,
      [V]: { action: ee, data: K },
    }));
  }
  const W = T(() => {
      for (let V in H) {
        const { action: ee, data: K } = H[V];
        t.exec(ee, K);
      }
    }, [t, H]),
    L = T(() => {
      t.exec('delete-task', { id: S });
    }, [t, S]),
    z = T(() => {
      t.exec('show-editor', { id: null });
    }, [t]),
    de = T(
      (V) => {
        const { item: ee, changes: K } = V;
        ee.id === 'delete' && L(),
          ee.id === 'save' && (K.length ? z() : W()),
          ee.comp && z();
      },
      [t, S, l, W, L, z],
    ),
    he = T(
      (V, ee) => (
        C && V.type === 'summary' && (V.unscheduled = !1), Yt(V, k, !0, ee), V
      ),
      [C, k],
    ),
    fe = T(
      (V) => {
        let { update: ee, key: K, value: se } = V;
        (V.update = he({ ...ee }, K)), l || (K === 'type' && M(se));
      },
      [t, l],
    ),
    ue = T(
      (V) => {
        let { values: ee } = V;
        (ee = {
          ...ee,
          unscheduled: C && ee.unscheduled && ee.type !== 'summary',
        }),
          delete ee.links,
          delete ee.data,
          t.exec('update-task', {
            id: S,
            task: ee,
          }),
          l || W();
      },
      [t, S, C, l, W],
    );
  return Z
    ? /* @__PURE__ */ p(qt, {
        children: /* @__PURE__ */ p(Cd, {
          css: `wx-XkvqDXuw wx-gantt-editor ${y} ${n}`,
          items: ae,
          values: Z,
          topBar: m,
          bottomBar: i,
          placement: s,
          layout: r,
          readonly: o,
          autoSave: l,
          focus: c,
          onAction: de,
          onSave: ue,
          onChange: fe,
        }),
      })
    : null;
}
const Ed = ({ children: t, columns: e = null, api: n }) => {
  const [r, o] = B(null);
  return (
    F(() => {
      n && n.getTable(!0).then(o);
    }, [n]),
    /* @__PURE__ */ p(Ou, { api: r, columns: e, children: t })
  );
};
function Rd(t) {
  const { api: e, content: n, children: r } = t,
    o = O(null),
    s = O(null),
    [i, a] = B({}),
    [l, c] = B(null),
    [u, d] = B({});
  function h(v) {
    for (; v; ) {
      if (v.getAttribute) {
        const S = v.getAttribute('data-tooltip-id'),
          k = v.getAttribute('data-tooltip-at'),
          C = v.getAttribute('data-tooltip');
        if (S || C) return { id: S, tooltip: C, target: v, at: k };
      }
      v = v.parentNode;
    }
    return { id: null, tooltip: null, target: null, at: null };
  }
  F(() => {
    const v = s.current;
    if (v && u && (u.text || n)) {
      const S = v.getBoundingClientRect();
      let k = !1,
        C = u.left,
        E = u.top;
      S.right >= i.right && ((C = i.width - S.width - 5), (k = !0)),
        S.bottom >= i.bottom &&
          ((E = u.top - (S.bottom - i.bottom + 2)), (k = !0)),
        k && d((A) => A && { ...A, left: C, top: E });
    }
  }, [u, i, n]);
  const f = O(null),
    g = 300,
    m = (v) => {
      clearTimeout(f.current),
        (f.current = setTimeout(() => {
          v();
        }, g));
    };
  function x(v) {
    let { id: S, tooltip: k, target: C, at: E } = h(v.target);
    if ((d(null), c(null), !k))
      if (S) k = y(S);
      else {
        clearTimeout(f.current);
        return;
      }
    const A = v.clientX;
    m(() => {
      S && c(w(b(S)));
      const M = C.getBoundingClientRect(),
        _ = o.current,
        H = _
          ? _.getBoundingClientRect()
          : { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };
      let P, I;
      E === 'left'
        ? ((P = M.top + 5 - H.top), (I = M.right + 5 - H.left))
        : ((P = M.top + M.height - H.top), (I = A - H.left)),
        a(H),
        d({ top: P, left: I, text: k });
    });
  }
  function w(v) {
    return e?.getTask(b(v)) || null;
  }
  function y(v) {
    return w(v)?.text || '';
  }
  function b(v) {
    const S = parseInt(v);
    return isNaN(S) ? v : S;
  }
  return /* @__PURE__ */ G('div', {
    className: 'wx-KG0Lwsqo wx-tooltip-area',
    ref: o,
    onMouseMove: x,
    children: [
      u && (u.text || n)
        ? /* @__PURE__ */ p('div', {
            className: 'wx-KG0Lwsqo wx-gantt-tooltip',
            ref: s,
            style: { top: `${u.top}px`, left: `${u.left}px` },
            children: n
              ? /* @__PURE__ */ p(n, { data: l })
              : u.text
                ? /* @__PURE__ */ p('div', {
                    className: 'wx-KG0Lwsqo wx-gantt-tooltip-text',
                    children: u.text,
                  })
                : null,
          })
        : null,
      r,
    ],
  });
}
function Ad({ fonts: t = !0, children: e }) {
  return e
    ? /* @__PURE__ */ p(Er, { fonts: t, children: e() })
    : /* @__PURE__ */ p(Er, { fonts: t });
}
function Ld({ fonts: t = !0, children: e }) {
  return e
    ? /* @__PURE__ */ p(Rr, { fonts: t, children: e })
    : /* @__PURE__ */ p(Rr, { fonts: t });
}
function Id({ fonts: t = !0, children: e }) {
  return e
    ? /* @__PURE__ */ p(Ar, { fonts: t, children: e })
    : /* @__PURE__ */ p(Ar, { fonts: t });
}
const Bd = /* @__PURE__ */ Object.freeze(
  /* @__PURE__ */ Object.defineProperty(
    {
      __proto__: null,
      ContextMenu: gd,
      Editor: Dd,
      Fullscreen: nd,
      Gantt: Xu,
      HeaderMenu: Ed,
      Material: Ad,
      Toolbar: dd,
      Tooltip: Rd,
      Willow: Ld,
      WillowDark: Id,
      defaultColumns: ns,
      defaultEditorItems: os,
      defaultMenuOptions: Bn,
      defaultTaskTypes: ss,
      defaultToolbarButtons: Gn,
      registerEditorItem: Ye,
      registerScaleUnit: Rl,
    },
    Symbol.toStringTag,
    { value: 'Module' },
  ),
);
export { Bd as default };
