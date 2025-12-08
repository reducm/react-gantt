import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import Pt$2, {
  useState,
  useEffect,
  useRef,
  createContext,
  useContext,
  useMemo,
  useCallback,
  forwardRef,
  useImperativeHandle,
  Fragment as Fragment$1,
} from 'react';
import { createPortal } from 'react-dom';
function locate(el, attr = 'data-id') {
  let node = el;
  if (!node.tagName && el.target) node = el.target;
  while (node) {
    if (node.getAttribute) {
      const id3 = node.getAttribute(attr);
      if (id3) return node;
    }
    node = node.parentNode;
  }
  return null;
}
function locateAttr(el, attr = 'data-id') {
  const node = locate(el, attr);
  if (node) return node.getAttribute(attr);
  return null;
}
function locateID(el, attr = 'data-id') {
  const node = locate(el, attr);
  if (node) {
    return id(node.getAttribute(attr));
  }
  return null;
}
function id(value) {
  if (typeof value === 'string') {
    const t = value * 1;
    if (!isNaN(t)) return t;
  }
  return value;
}
function getEnv() {
  return {
    detect: () => true,
    addEvent: function (node, event, handler) {
      node.addEventListener(event, handler);
      return () => node.removeEventListener(event, handler);
    },
    addGlobalEvent: function (event, handler) {
      document.addEventListener(event, handler);
      return () => document.removeEventListener(event, handler);
    },
    getTopNode: function () {
      return window.document.body;
    },
  };
}
var env$1 = getEnv();
function setEnv(update) {
  Object.assign(env$1, update);
}
function delegateEvent$1(node, handlers, event) {
  function handleEvent(ev) {
    const node2 = locate(ev);
    if (!node2) return;
    const id3 = id(node2.dataset.id);
    if (typeof handlers === 'function') return handlers(id3, ev);
    let action;
    let test = ev.target;
    while (test != node2) {
      action = test.dataset ? test.dataset.action : null;
      if (action) {
        if (handlers[action]) {
          handlers[action](id3, ev);
          return;
        }
      }
      test = test.parentNode;
    }
    if (handlers[event]) handlers[event](id3, ev);
  }
  env$1.addEvent(node, event, handleEvent);
}
function delegateClick$1(node, handlers) {
  delegateEvent$1(node, handlers, 'click');
  if (handlers.dblclick) delegateEvent$1(node, handlers.dblclick, 'dblclick');
}
function remove(items, node) {
  for (let i = items.length - 1; i >= 0; i--) {
    if (items[i] === node) {
      items.splice(i, 1);
      break;
    }
  }
}
var activationDate = /* @__PURE__ */ new Date();
var skipNext = false;
var outsideHandlers = [];
var outsideListners = [];
var handleOutsideClick = (event) => {
  if (skipNext) {
    skipNext = false;
    return;
  }
  for (let i = outsideListners.length - 1; i >= 0; i--) {
    const { node, date, props } = outsideListners[i];
    if (date > activationDate) continue;
    if (!node.contains(event.target) && node !== event.target) {
      if (props.callback) props.callback(event);
      if (props.modal || event.defaultPrevented) break;
    }
  }
};
var handleMouseDown = (event) => {
  activationDate = /* @__PURE__ */ new Date();
  skipNext = true;
  for (let i = outsideListners.length - 1; i >= 0; i--) {
    const { node } = outsideListners[i];
    if (!node.contains(event.target) && node !== event.target) {
      skipNext = false;
      break;
    }
  }
};
function clickOutside(node, props) {
  if (!outsideHandlers.length) {
    outsideHandlers = [
      env$1.addGlobalEvent('click', handleOutsideClick, node),
      env$1.addGlobalEvent('contextmenu', handleOutsideClick, node),
      env$1.addGlobalEvent('mousedown', handleMouseDown, node),
    ];
  }
  if (typeof props !== 'object') {
    props = { callback: props };
  }
  const pack = { node, date: /* @__PURE__ */ new Date(), props };
  outsideListners.push(pack);
  return {
    destroy() {
      remove(outsideListners, pack);
      if (!outsideListners.length) {
        outsideHandlers.forEach((e) => e());
        outsideHandlers = [];
      }
    },
  };
}
var isBottom = (mode) => mode.indexOf('bottom') !== -1;
var isLeft = (mode) => mode.indexOf('left') !== -1;
var isRight = (mode) => mode.indexOf('right') !== -1;
var isTop = (mode) => mode.indexOf('top') !== -1;
var isFit = (mode) => mode.indexOf('fit') !== -1;
var isOverlap = (mode) => mode.indexOf('overlap') !== -1;
var isCenter = (mode) => mode.indexOf('center') !== -1;
function getMaxIndex(p, ap) {
  let zi = 0;
  const top = env$1.getTopNode(p);
  while (p) {
    if (p === top) break;
    const pos2 = getComputedStyle(p)['position'];
    if (pos2 === 'absolute' || pos2 === 'relative' || pos2 === 'fixed') {
      zi = parseInt(getComputedStyle(p)['zIndex']) || 0;
    }
    p = p.parentNode;
    if (p === ap) break;
  }
  return zi;
}
var x;
var y$1;
var width;
var pos;
function calculatePosition(self, parent, at2 = 'bottom', left = 0, top = 0) {
  if (!self) return null;
  x = left;
  y$1 = top;
  width = 'auto';
  let z2 = 0;
  let fixLeft = 0;
  const body = getAbsParent(self);
  const cont = isOverlap(at2) ? env$1.getTopNode(self) : body;
  if (!body) return null;
  const bodyRect = body.getBoundingClientRect();
  const selfRect = self.getBoundingClientRect();
  const contRect = cont.getBoundingClientRect();
  if (parent) {
    const zi = getMaxIndex(parent, body);
    z2 = Math.max(zi + 1, 20);
  }
  if (parent) {
    pos = parent.getBoundingClientRect();
    if (isFit(at2)) width = pos.width + 'px';
    if (at2 !== 'point') {
      if (isCenter(at2)) {
        if (isFit(at2)) {
          x = 0;
        } else {
          x = contRect.width / 2;
          fixLeft = 1;
        }
        y$1 = (contRect.height - selfRect.height) / 2;
      } else {
        const fix = isOverlap(at2) ? 0 : 1;
        x = isRight(at2) ? pos.right + fix : pos.left - fix;
        y$1 = isBottom(at2) ? pos.bottom + 1 : pos.top;
      }
    }
  } else pos = { left, right: left, top, bottom: top };
  if (isLeft(at2)) {
    x = pos.left;
    fixLeft = 2;
  }
  if (isTop(at2)) {
    y$1 = pos.top - selfRect.height;
  }
  const dy = y$1 + selfRect.height - contRect.bottom;
  if (dy > 0) y$1 -= dy;
  const dxR = x + selfRect.width - contRect.right;
  if (dxR > 0) {
    if (!isRight(at2)) {
      x = contRect.right - selfRect.width;
    } else {
      fixLeft = 2;
    }
  }
  if (fixLeft) x = Math.round(x - (selfRect.width * fixLeft) / 2);
  if (x < 0) {
    if (at2 !== 'left') {
      x = 0;
    } else {
      x = pos.right;
    }
  }
  x += cont.scrollLeft - bodyRect.left;
  y$1 += cont.scrollTop - bodyRect.top;
  width = width || 'auto';
  return { x, y: y$1, z: z2, width };
}
function getAbsParent(el) {
  const top = env$1.getTopNode(el);
  if (el) el = el.parentElement;
  while (el) {
    const pos2 = getComputedStyle(el)['position'];
    if (
      el === top ||
      pos2 === 'relative' ||
      pos2 === 'absolute' ||
      pos2 === 'fixed'
    )
      return el;
    el = el.parentNode;
  }
  return null;
}
var id2 = /* @__PURE__ */ new Date().valueOf();
function uid$1() {
  id2 += 1;
  return id2;
}
function toFixed(num) {
  if (num < 10) return '0' + num;
  return num.toString();
}
function toFixedMs(num) {
  const temp = toFixed(num);
  return temp.length == 2 ? '0' + temp : temp;
}
function getDuodecade(year) {
  const start = Math.floor(year / 11) * 11;
  return {
    start,
    end: start + 11,
  };
}
function getISOWeek(ndate) {
  let nday = ndate.getDay();
  if (nday === 0) {
    nday = 7;
  }
  const first_thursday = new Date(ndate.valueOf());
  first_thursday.setDate(ndate.getDate() + (4 - nday));
  const year_number = first_thursday.getFullYear();
  const ordinal_date = Math.floor(
    (first_thursday.getTime() - new Date(year_number, 0, 1).getTime()) / 864e5,
  );
  const weekNumber = 1 + Math.floor(ordinal_date / 7);
  return weekNumber;
}
var emptyAmPm = ['', ''];
function date2str(mask, date, locale2) {
  switch (mask) {
    case '%d':
      return toFixed(date.getDate());
    case '%m':
      return toFixed(date.getMonth() + 1);
    case '%j':
      return date.getDate();
    case '%n':
      return date.getMonth() + 1;
    case '%y':
      return toFixed(date.getFullYear() % 100);
    case '%Y':
      return date.getFullYear();
    case '%D':
      return locale2.dayShort[date.getDay()];
    case '%l':
      return locale2.dayFull[date.getDay()];
    case '%M':
      return locale2.monthShort[date.getMonth()];
    case '%F':
      return locale2.monthFull[date.getMonth()];
    case '%h':
      return toFixed(((date.getHours() + 11) % 12) + 1);
    case '%g':
      return ((date.getHours() + 11) % 12) + 1;
    case '%G':
      return date.getHours();
    case '%H':
      return toFixed(date.getHours());
    case '%i':
      return toFixed(date.getMinutes());
    case '%a':
      return ((date.getHours() > 11 ? locale2.pm : locale2.am) || emptyAmPm)[0];
    case '%A':
      return ((date.getHours() > 11 ? locale2.pm : locale2.am) || emptyAmPm)[1];
    case '%s':
      return toFixed(date.getSeconds());
    case '%S':
      return toFixedMs(date.getMilliseconds());
    case '%W':
      return toFixed(getISOWeek(date));
    case '%c': {
      let str = date.getFullYear() + '';
      str += '-' + toFixed(date.getMonth() + 1);
      str += '-' + toFixed(date.getDate());
      str += 'T';
      str += toFixed(date.getHours());
      str += ':' + toFixed(date.getMinutes());
      str += ':' + toFixed(date.getSeconds());
      return str;
    }
    default:
      return mask;
  }
}
var formatFlags = /%[a-zA-Z]/g;
function dateToString(format, locale2) {
  if (typeof format == 'function') return format;
  return function (date) {
    if (!date) return '';
    if (!date.getMonth) date = new Date(date);
    return format.replace(formatFlags, (s) => date2str(s, date, locale2));
  };
}
function isObject(a) {
  return a && typeof a === 'object' && !Array.isArray(a);
}
function extend(a, b2) {
  for (const key in b2) {
    const from = b2[key];
    if (isObject(a[key]) && isObject(from)) {
      a[key] = extend({ ...a[key] }, b2[key]);
    } else {
      a[key] = b2[key];
    }
  }
  return a;
}
function locale(words) {
  return {
    getGroup(group) {
      const block = words[group];
      return (key) => {
        return block ? block[key] || key : key;
      };
    },
    getRaw() {
      return words;
    },
    extend(values, optional) {
      if (!values) return this;
      let data2;
      if (optional) {
        data2 = extend({ ...values }, words);
      } else {
        data2 = extend({ ...words }, values);
      }
      return locale(data2);
    },
  };
}
function useWritableProp(propValue) {
  const [value, setValue] = useState(propValue);
  const prevPropRef = useRef(propValue);
  useEffect(() => {
    if (prevPropRef.current !== propValue) {
      if (
        Array.isArray(prevPropRef.current) &&
        Array.isArray(propValue) &&
        prevPropRef.current.length === 0 &&
        propValue.length === 0
      )
        return;
      prevPropRef.current = propValue;
      setValue(propValue);
    }
  }, [propValue]);
  return [value, setValue];
}
function useWritable(writable2, initialValue, name) {
  const [state, setState] = useState(() => initialValue);
  if (!writable2) console.warn(`Writable ${name} is not defined`);
  useEffect(() => {
    if (!writable2) return;
    const unsubscribe = writable2.subscribe((newValue) => {
      setState(() => newValue);
    });
    return unsubscribe;
  }, [writable2]);
  return state;
}
function useStore(store2, name) {
  const s = store2.getState();
  const r = store2.getReactiveState();
  return useWritable(r[name], s[name], name);
}
function useStoreLater(store2, name) {
  const [state, setState] = useState(() => null);
  useEffect(() => {
    if (!store2) return;
    const r = store2.getReactiveState();
    const wr = r ? r[name] : null;
    if (!wr) return;
    const unsubscribe = wr.subscribe((newValue) => setState(() => newValue));
    return unsubscribe;
  }, [store2, name]);
  return state;
}
function useWritableWithCounter(writable2, initialValue) {
  const state = useRef(initialValue);
  state.current = initialValue;
  const [counter, setCounter] = useState(1);
  useEffect(() => {
    const unsubscribe = writable2.subscribe((newValue) => {
      state.current = newValue;
      setCounter((v2) => v2 + 1);
    });
    return unsubscribe;
  }, [writable2]);
  return [state.current, counter];
}
function useStoreWithCounter(store2, name) {
  const s = store2.getState();
  const r = store2.getReactiveState();
  return useWritableWithCounter(r[name], s[name]);
}
function snippet(name, arg) {
  if (typeof name === 'function') {
    if (typeof arg === 'object') {
      return name(arg);
    } else {
      return name();
    }
  }
  return name;
}
function styleObject(text) {
  const out = {};
  text.split(';').forEach((x2) => {
    const [k2, v2] = x2.split(':');
    if (v2) {
      let n = k2.trim();
      if (n.indexOf('-'))
        n = n.replace(/-([a-z])/g, (_2, c) => c.toUpperCase());
      out[n] = v2.trim();
    }
  });
  return out;
}
function writable(value) {
  let _value = value;
  let listeners = [];
  const subscribe = (cb) => {
    listeners.push(cb);
    cb(_value);
  };
  const unsubscribe = (cb) => {
    listeners = listeners.filter((l) => l !== cb);
  };
  const update = (cb) => {
    _value = cb(_value);
    listeners.forEach((l) => l(_value));
  };
  const set = (v2) => {
    _value = v2;
    listeners.forEach((l) => l(_value));
  };
  return {
    subscribe,
    unsubscribe,
    set,
    update,
  };
}
function delegateEvent(node, handlers, event) {
  function handleEvent(ev) {
    const node2 = locate(ev);
    if (!node2) return;
    const id$1 = id(node2.dataset.id);
    if (typeof handlers === 'function') return handlers(id$1, ev);
    let action;
    let test = ev.target;
    while (test != node2) {
      action = test.dataset ? test.dataset.action : null;
      if (action) {
        if (handlers[action]) {
          handlers[action](id$1, ev);
          return;
        }
      }
      test = test.parentNode;
    }
    if (handlers[event]) handlers[event](id$1, ev);
  }
  return env$1.addEvent(node, event, handleEvent);
}
function delegateClick(node, handlers) {
  const result = [delegateEvent(node, handlers, 'click')];
  if (handlers.dblclick)
    result.push(delegateEvent(node, handlers.dblclick, 'dblclick'));
  return () => {
    result.forEach((r) => r());
  };
}
const lang$1 = 'en-US';
const calendar$1 = {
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
};
const core$1 = {
  ok: 'OK',
  cancel: 'Cancel',
  select: 'Select',
  'No data': 'No data',
  'Rows per page': 'Rows per page',
  'Total pages': 'Total pages',
};
const formats$1 = {
  timeFormat: '%H:%i',
  dateFormat: '%m/%d/%Y',
  monthYearFormat: '%F %Y',
  yearFormat: '%Y',
};
const data$1 = {
  core: core$1,
  calendar: calendar$1,
  formats: formats$1,
  lang: lang$1,
};
function gt$1({
  value: e = '',
  id: n = uid$1(),
  placeholder: t = '',
  title: a = '',
  disabled: r = false,
  error: i = false,
  readonly: o = false,
  onChange: s,
}) {
  const [c, u] = useWritableProp(e),
    f = useCallback(
      (m) => {
        const p = m.target.value;
        u(p), s && s({ value: p, input: true });
      },
      [s],
    ),
    d = useCallback(
      (m) => {
        const p = m.target.value;
        u(p), s && s({ value: p });
      },
      [s],
    ),
    x2 = useRef(null);
  return (
    useEffect(() => {
      const m = d,
        p = x2.current;
      return (
        p.addEventListener('change', m),
        () => {
          p && p.removeEventListener('change', m);
        }
      );
    }, [d]),
    /* @__PURE__ */ jsx('textarea', {
      className: `wx-3yFVAC wx-textarea ${i ? 'wx-error' : ''}`,
      id: n,
      disabled: r,
      placeholder: t,
      readOnly: o,
      title: a,
      value: c,
      onInput: f,
      ref: x2,
    })
  );
}
function ne$3({
  type: e = '',
  css: n = '',
  icon: t = '',
  disabled: a = false,
  title: r = '',
  text: i = '',
  children: o,
  onClick: s,
}) {
  const c = useMemo(() => {
      let f = e
        ? e
            .split(' ')
            .filter((d) => d !== '')
            .map((d) => 'wx-' + d)
            .join(' ')
        : '';
      return n + (n ? ' ' : '') + f;
    }, [e, n]),
    u = (f) => {
      s && s(f);
    };
  return /* @__PURE__ */ jsxs('button', {
    title: r,
    className: `wx-2ZWgb4 wx-button ${c} ${t && !o ? 'wx-icon' : ''}`,
    disabled: a,
    onClick: u,
    children: [
      t && /* @__PURE__ */ jsx('i', { className: 'wx-2ZWgb4 ' + t }),
      o || i || ' ',
    ],
  });
}
function $e$2({
  id: e = uid$1(),
  label: n = '',
  inputValue: t = '',
  value: a = false,
  onChange: r,
  disabled: i = false,
}) {
  const [o, s] = useWritableProp(a);
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-2IvefP wx-checkbox',
    children: [
      /* @__PURE__ */ jsx('input', {
        type: 'checkbox',
        id: e,
        disabled: i,
        className: 'wx-2IvefP wx-check',
        checked: o,
        value: t,
        onChange: ({ target: u }) => {
          const f = u.checked;
          s(f), r && r({ value: f, inputValue: t });
        },
      }),
      /* @__PURE__ */ jsxs('label', {
        htmlFor: e,
        className: 'wx-2IvefP wx-label',
        children: [
          /* @__PURE__ */ jsx('span', { className: 'wx-2IvefP wx-before' }),
          n &&
            /* @__PURE__ */ jsx('span', {
              className: 'wx-2IvefP wx-after',
              children: n,
            }),
        ],
      }),
    ],
  });
}
function te$4({
  position: e = 'bottom',
  align: n = 'start',
  autoFit: t = true,
  onCancel: a,
  width: r = '100%',
  children: i,
}) {
  const o = useRef(null),
    [s, c] = useState(e),
    [u, f] = useState(n);
  return (
    useEffect(() => {
      c(e);
    }, [e]),
    useEffect(() => {
      f(n);
    }, [n]),
    useEffect(() => {
      if (t) {
        const d = o.current;
        if (d) {
          const x2 = d.getBoundingClientRect(),
            m = env$1.getTopNode(d).getBoundingClientRect();
          x2.right >= m.right && f('end'), x2.bottom >= m.bottom && c('top');
        }
      }
    }, [t, u, s]),
    useEffect(() => {
      const d = (x2) => {
        a && a(x2);
      };
      if (o.current) return clickOutside(o.current, d).destroy;
    }, [a]),
    /* @__PURE__ */ jsx('div', {
      ref: o,
      className: `wx-32GZ52 wx-dropdown wx-${s}-${u}`,
      style: { width: r },
      children: i,
    })
  );
}
const le$3 = createContext('willow'),
  Te$2 = createContext({}),
  _$2 = createContext(null),
  yt = /* @__PURE__ */ Object.freeze(
    /* @__PURE__ */ Object.defineProperty(
      {
        __proto__: null,
        helpers: Te$2,
        i18n: _$2,
        theme: le$3,
      },
      Symbol.toStringTag,
      { value: 'Module' },
    ),
  );
function K$5() {
  return locale(data$1);
}
function Ae$1() {
  let e = null,
    n = false,
    t,
    a,
    r,
    i;
  const o = (x2, m, p, w) => {
      (t = x2), (a = m), (r = p), (i = w);
    },
    s = (x2) => {
      (e = x2), (n = e !== null), r(e);
    },
    c = (x2, m) => {
      if (x2 !== null && t) {
        const p = t.querySelectorAll('.wx-list > .wx-item')[x2];
        p && (p.scrollIntoView({ block: 'nearest' }), m && m.preventDefault());
      }
    },
    u = (x2, m) => {
      const p =
        x2 === null ? null : Math.max(0, Math.min(e + x2, a.length - 1));
      p !== e && (s(p), t ? c(p, m) : requestAnimationFrame(() => c(p, m)));
    };
  return {
    move: (x2) => {
      const m = locateID(x2),
        p = a.findIndex((w) => w.id == m);
      p !== e && s(p);
    },
    keydown: (x2, m) => {
      switch (x2.code) {
        case 'Enter':
          n ? i() : s(0);
          break;
        case 'Space':
          n || s(0);
          break;
        case 'Escape':
          r((e = null));
          break;
        case 'Tab':
          r((e = null));
          break;
        case 'ArrowDown':
          u(n ? 1 : m || 0, x2);
          break;
        case 'ArrowUp':
          u(n ? -1 : m || 0, x2);
          break;
      }
    },
    init: o,
    navigate: u,
  };
}
function ue$2({ items: e = [], children: n, onSelect: t, onReady: a }) {
  const r = useRef(),
    i = useRef(Ae$1()),
    [o, s] = useState(null),
    c = useRef(o),
    u = (useContext(_$2) || K$5()).getGroup('core'),
    f = (d) => {
      d && d.stopPropagation(), t && t({ id: e[c.current]?.id });
    };
  return (
    useEffect(() => {
      i.current.init(
        r.current,
        e,
        (d) => {
          s(d), (c.current = d);
        },
        f,
      );
    }, [e, !!r.current]),
    useEffect(() => {
      a && a(i.current);
    }, []),
    o === null
      ? null
      : /* @__PURE__ */ jsx(te$4, {
          onCancel: () => i.current.navigate(null),
          children: /* @__PURE__ */ jsx('div', {
            className: 'wx-233fr7 wx-list',
            ref: r,
            onClick: f,
            onMouseMove: i.current.move,
            children: e.length
              ? e.map((d, x2) =>
                  /* @__PURE__ */ jsx(
                    'div',
                    {
                      className: `wx-233fr7 wx-item ${x2 === o ? 'wx-focus' : ''}`,
                      'data-id': d.id,
                      children: n ? snippet(n, { option: d }) : d.label,
                    },
                    d.id,
                  ),
                )
              : /* @__PURE__ */ jsx('div', {
                  className: 'wx-233fr7 wx-no-data',
                  children: u('No data'),
                }),
          }),
        })
  );
}
function Vt$1({
  value: e = '',
  onValueChange: n,
  id: t = uid$1(),
  options: a = [],
  textOptions: r = null,
  textField: i = 'label',
  placeholder: o = '',
  title: s = '',
  disabled: c = false,
  error: u = false,
  clear: f = false,
  children: d,
  onChange: x2,
}) {
  const m = useRef(null),
    p = useRef(null),
    [w, h] = useWritableProp(e),
    [v2, g] = useState(false),
    [S2, N2] = useState(''),
    V2 = useRef(null),
    [M2, L2] = useState(false),
    k2 = useMemo(() => {
      if (v2) return S2;
      if (w || w === 0) {
        const C2 = (r || a).find((Q2) => Q2.id === w);
        if (C2) return C2[i];
      }
      return '';
    }, [v2, S2, w, r, a, i]),
    b2 = useMemo(
      () =>
        !k2 || !v2
          ? a
          : a.filter((C2) => C2[i].toLowerCase().includes(k2.toLowerCase())),
      [k2, v2, a, i],
    ),
    D2 = useCallback(() => b2.findIndex((C2) => C2.id === w), [b2, w]),
    F2 = useCallback((C2) => {
      (m.current = C2.navigate), (p.current = C2.keydown);
    }, []),
    H2 = useCallback(
      (C2, Q2) => {
        if (C2 || C2 === 0) {
          let T2 = a.find((O2) => O2.id === C2);
          if ((g(false), Q2 && m.current(null), T2 && w !== T2.id)) {
            const O2 = T2.id;
            h(O2), n && n(O2), x2 && x2({ value: O2 });
          }
        }
        !M2 && Q2 && V2.current.focus();
      },
      [a, w, M2, n, x2],
    ),
    I2 = useCallback(
      ({ id: C2 }) => {
        H2(C2, true);
      },
      [H2],
    ),
    R2 = useCallback(
      (C2) => {
        C2 && C2.stopPropagation(),
          h(''),
          g(false),
          n && n(''),
          x2 && x2({ value: '' });
      },
      [n, x2],
    ),
    A2 = useCallback(
      (C2) => {
        if (!a.length) return;
        if (C2 === '' && f) {
          R2();
          return;
        }
        let Q2 = a.find((O2) => O2[i] === C2);
        Q2 ||
          (Q2 = a.find((O2) => O2[i].toLowerCase().includes(C2.toLowerCase())));
        const T2 = Q2 ? Q2.id : w || a[0].id;
        H2(T2, false);
      },
      [a, i, f, w, H2, R2],
    ),
    j2 = useCallback(() => {
      N2(V2.current.value), g(true), b2.length ? m.current(0) : m.current(null);
    }, [b2.length, m]),
    z2 = useCallback(() => {
      L2(true);
    }, []),
    Z2 = useCallback(() => {
      L2(false),
        setTimeout(() => {
          M2 || A2(k2);
        }, 200);
    }, [M2, A2, k2]);
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-1j11Jk wx-combo',
    onClick: () => m.current(D2()),
    onKeyDown: (C2) => p.current(C2, D2()),
    title: s,
    children: [
      /* @__PURE__ */ jsx('input', {
        className: 'wx-1j11Jk wx-input ' + (u ? 'wx-error' : ''),
        id: t,
        ref: V2,
        value: k2,
        disabled: c,
        placeholder: o,
        onFocus: z2,
        onBlur: Z2,
        onInput: j2,
      }),
      f && !c && w
        ? /* @__PURE__ */ jsx('i', {
            className: 'wx-1j11Jk wx-icon wxi-close',
            onClick: R2,
          })
        : /* @__PURE__ */ jsx('i', {
            className: 'wx-1j11Jk wx-icon wxi-angle-down',
          }),
      !c &&
        /* @__PURE__ */ jsx(ue$2, {
          items: b2,
          onReady: F2,
          onSelect: I2,
          children: ({ option: C2 }) =>
            /* @__PURE__ */ jsx(Fragment, {
              children: d ? d({ option: C2 }) : C2[i],
            }),
        }),
    ],
  });
}
function de$3({
  value: e = '',
  id: n = uid$1(),
  readonly: t = false,
  focus: a = false,
  select: r = false,
  type: i = 'text',
  placeholder: o = '',
  disabled: s = false,
  error: c = false,
  inputStyle: u = {},
  title: f = '',
  css: d = '',
  icon: x2 = '',
  clear: m = false,
  onChange: p,
}) {
  const [w, h] = useWritableProp(e),
    v2 = useRef(null),
    g = useMemo(
      () => (x2 && d.indexOf('wx-icon-left') === -1 ? 'wx-icon-right ' + d : d),
      [x2, d],
    ),
    S2 = useMemo(() => x2 && d.indexOf('wx-icon-left') !== -1, [x2, d]);
  useEffect(() => {
    const k2 = setTimeout(() => {
      a && v2.current && v2.current.focus(),
        r && v2.current && v2.current.select();
    }, 1);
    return () => clearTimeout(k2);
  }, [a, r]);
  const N2 = useCallback(
      (k2) => {
        const b2 = k2.target.value;
        h(b2), p && p({ value: b2, input: true });
      },
      [p],
    ),
    V2 = useCallback((k2) => p && p({ value: k2.target.value }), [p]);
  function M2(k2) {
    k2.stopPropagation(), h(''), p && p({ value: '' });
  }
  let L2 = i;
  return (
    i !== 'password' && i !== 'number' && (L2 = 'text'),
    useEffect(() => {
      const k2 = V2,
        b2 = v2.current;
      return (
        b2.addEventListener('change', k2),
        () => {
          b2 && b2.removeEventListener('change', k2);
        }
      );
    }, [V2]),
    /* @__PURE__ */ jsxs('div', {
      className: `wx-hQ64J4 wx-text ${g} ${c ? 'wx-error' : ''} ${s ? 'wx-disabled' : ''} ${m ? 'wx-clear' : ''}`,
      children: [
        /* @__PURE__ */ jsx('input', {
          className: 'wx-hQ64J4 wx-input',
          ref: v2,
          id: n,
          readOnly: t,
          disabled: s,
          placeholder: o,
          type: L2,
          style: u,
          title: f,
          value: w,
          onInput: N2,
        }),
        m && !s && w
          ? /* @__PURE__ */ jsxs(Fragment, {
              children: [
                /* @__PURE__ */ jsx('i', {
                  className: 'wx-hQ64J4 wx-icon wxi-close',
                  onClick: M2,
                }),
                S2 &&
                  /* @__PURE__ */ jsx('i', {
                    className: `wx-hQ64J4 wx-icon ${x2}`,
                  }),
              ],
            })
          : x2
            ? /* @__PURE__ */ jsx('i', { className: `wx-hQ64J4 wx-icon ${x2}` })
            : null,
      ],
    })
  );
}
function Oe$2({ date: e, type: n, part: t, onShift: a }) {
  const { calendar: r, formats: i } = useContext(_$2).getRaw(),
    o = e.getFullYear(),
    s = useMemo(() => {
      switch (n) {
        case 'month':
          return dateToString(i.monthYearFormat, r)(e);
        case 'year':
          return dateToString(i.yearFormat, r)(e);
        case 'duodecade': {
          const { start: u, end: f } = getDuodecade(o),
            d = dateToString(i.yearFormat, r);
          return `${d(new Date(u, 0, 1))} - ${d(new Date(f, 11, 31))}`;
        }
        default:
          return '';
      }
    }, [e, n, o, r, i]);
  function c() {
    a && a({ diff: 0, type: n });
  }
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-8HQVQV wx-header',
    children: [
      t !== 'right'
        ? /* @__PURE__ */ jsx('i', {
            className: 'wx-8HQVQV wx-pager wxi-angle-left',
            onClick: () => a && a({ diff: -1, type: n }),
          })
        : /* @__PURE__ */ jsx('span', { className: 'wx-8HQVQV wx-spacer' }),
      /* @__PURE__ */ jsx('span', {
        className: 'wx-8HQVQV wx-label',
        onClick: c,
        children: s,
      }),
      t !== 'left'
        ? /* @__PURE__ */ jsx('i', {
            className: 'wx-8HQVQV wx-pager wxi-angle-right',
            onClick: () => a && a({ diff: 1, type: n }),
          })
        : /* @__PURE__ */ jsx('span', { className: 'wx-8HQVQV wx-spacer' }),
    ],
  });
}
function we$2({ onClick: e, children: n }) {
  return /* @__PURE__ */ jsx('button', {
    className: 'wx-3s8W4d wx-button',
    onClick: e,
    children: n,
  });
}
function Ye$1({
  value: e,
  current: n,
  part: t = '',
  markers: a = null,
  onCancel: r,
  onChange: i,
}) {
  const o = (useContext(_$2) || K$5()).getRaw().calendar,
    s = (o.weekStart || 7) % 7,
    c = o.dayShort.slice(s).concat(o.dayShort.slice(0, s)),
    u = (N2, V2, M2) =>
      new Date(
        N2.getFullYear(),
        N2.getMonth() + (V2 || 0),
        N2.getDate() + (M2 || 0),
      );
  let f = t !== 'normal';
  function d(N2) {
    const V2 = N2.getDay();
    return V2 === 0 || V2 === 6;
  }
  function x2() {
    const N2 = u(n, 0, 1 - n.getDate());
    return N2.setDate(N2.getDate() - ((N2.getDay() - (s - 7)) % 7)), N2;
  }
  function m() {
    const N2 = u(n, 1, -n.getDate());
    return N2.setDate(N2.getDate() + ((6 - N2.getDay() + s) % 7)), N2;
  }
  const p = useRef(0);
  function w(N2, V2) {
    V2.timeStamp !== p.current &&
      ((p.current = V2.timeStamp),
      V2.stopPropagation(),
      i && i(new Date(new Date(N2))),
      r && r());
  }
  const h = useMemo(
      () =>
        t == 'normal'
          ? [e ? u(e).valueOf() : 0]
          : e
            ? [
                e.start ? u(e.start).valueOf() : 0,
                e.end ? u(e.end).valueOf() : 0,
              ]
            : [0, 0],
      [t, e],
    ),
    v2 = useMemo(() => {
      const N2 = x2(),
        V2 = m(),
        M2 = n.getMonth();
      let L2 = [];
      for (let k2 = N2; k2 <= V2; k2.setDate(k2.getDate() + 1)) {
        const b2 = {
          day: k2.getDate(),
          in: k2.getMonth() === M2,
          date: k2.valueOf(),
        };
        let D2 = '';
        if (
          ((D2 += b2.in ? '' : ' wx-inactive'),
          (D2 += h.indexOf(b2.date) > -1 ? ' wx-selected' : ''),
          f)
        ) {
          const F2 = b2.date == h[0],
            H2 = b2.date == h[1];
          F2 && !H2 ? (D2 += ' wx-left') : H2 && !F2 && (D2 += ' wx-right'),
            b2.date > h[0] && b2.date < h[1] && (D2 += ' wx-inrange');
        }
        if (((D2 += d(k2) ? ' wx-weekend' : ''), a)) {
          const F2 = a(k2);
          F2 && (D2 += ' ' + F2);
        }
        L2.push({ ...b2, css: D2 });
      }
      return L2;
    }, [n, h, f, a]),
    g = useRef(null);
  let S2 = useRef({});
  return (
    (S2.current.click = w),
    useEffect(() => {
      delegateClick$1(g.current, S2.current);
    }, []),
    /* @__PURE__ */ jsxs('div', {
      children: [
        /* @__PURE__ */ jsx('div', {
          className: 'wx-398RBS wx-weekdays',
          children: c.map((N2) =>
            /* @__PURE__ */ jsx(
              'div',
              { className: 'wx-398RBS wx-weekday', children: N2 },
              N2,
            ),
          ),
        }),
        /* @__PURE__ */ jsx('div', {
          className: 'wx-398RBS wx-days',
          ref: g,
          children: v2.map((N2) =>
            /* @__PURE__ */ jsx(
              'div',
              {
                className: `wx-398RBS wx-day ${N2.css} ${N2.in ? '' : 'wx-out'}`,
                'data-id': N2.date,
                children: N2.day,
              },
              N2.date,
            ),
          ),
        }),
      ],
    })
  );
}
function We$1({
  value: e,
  current: n,
  part: t,
  onCancel: a,
  onChange: r,
  onShift: i,
}) {
  const [o, s] = useWritableProp(e || /* @__PURE__ */ new Date()),
    [c, u] = useWritableProp(n || /* @__PURE__ */ new Date()),
    f = useContext(_$2).getRaw().calendar,
    d = f.monthShort || [],
    x2 = useMemo(() => c.getMonth(), [c]),
    m = useCallback(
      (h, v2) => {
        if (h != null) {
          v2.stopPropagation();
          const g = new Date(c);
          g.setMonth(h), u(g), i && i({ current: g });
        }
        t === 'normal' && s(new Date(c)), a && a();
      },
      [c, t, i, a],
    ),
    p = useCallback(() => {
      const h = new Date(Me$2(o, t) || c);
      h.setMonth(c.getMonth()), h.setFullYear(c.getFullYear()), r && r(h);
    }, [o, c, t, r]),
    w = useCallback(
      (h) => {
        const v2 = h.target.closest('[data-id]');
        if (v2) {
          const g = parseInt(v2.getAttribute('data-id'), 10);
          m(g, h);
        }
      },
      [m],
    );
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx('div', {
        className: 'wx-34U8T8 wx-months',
        onClick: w,
        children: d.map((h, v2) =>
          /* @__PURE__ */ jsx(
            'div',
            {
              className:
                'wx-34U8T8 wx-month' + (x2 === v2 ? ' wx-current' : ''),
              'data-id': v2,
              children: h,
            },
            v2,
          ),
        ),
      }),
      /* @__PURE__ */ jsx('div', {
        className: 'wx-34U8T8 wx-buttons',
        children: /* @__PURE__ */ jsx(we$2, { onClick: p, children: f.done }),
      }),
    ],
  });
}
const ae$2 = 'wx-1XEF33',
  je$1 = ({
    value: e,
    current: n,
    onCancel: t,
    onChange: a,
    onShift: r,
    part: i,
  }) => {
    const o = useContext(_$2).getRaw().calendar,
      [s, c] = useWritableProp(n),
      [u, f] = useWritableProp(e),
      d = useMemo(() => s.getFullYear(), [s]),
      x2 = useMemo(() => {
        const { start: v2, end: g } = getDuodecade(d),
          S2 = [];
        for (let N2 = v2; N2 <= g; ++N2) S2.push(N2);
        return S2;
      }, [d]),
      m = {
        click: p,
      };
    function p(v2, g) {
      if (v2) {
        g.stopPropagation();
        const S2 = new Date(s);
        S2.setFullYear(v2), c(S2), r && r({ current: S2 });
      }
      i === 'normal' && f(new Date(s)), t && t();
    }
    function w() {
      const v2 = new Date(Me$2(u, i) || s);
      v2.setFullYear(s.getFullYear()), a && a(v2);
    }
    const h = useRef(null);
    return (
      useEffect(() => {
        h.current && delegateClick$1(h.current, m);
      }, []),
      /* @__PURE__ */ jsxs(Fragment, {
        children: [
          /* @__PURE__ */ jsx('div', {
            className: ae$2 + ' wx-years',
            ref: h,
            children: x2.map((v2, g) =>
              /* @__PURE__ */ jsx(
                'div',
                {
                  className:
                    ae$2 +
                    ` wx-year ${d == v2 ? 'wx-current' : ''} ${g === 0 ? 'wx-prev-decade' : ''} ${g === 11 ? 'wx-next-decade' : ''}`,
                  'data-id': v2,
                  children: v2,
                },
                g,
              ),
            ),
          }),
          /* @__PURE__ */ jsx('div', {
            className: ae$2 + ' wx-buttons',
            children: /* @__PURE__ */ jsx(we$2, {
              onClick: w,
              children: o.done,
            }),
          }),
        ],
      })
    );
  },
  pe$3 = {
    month: {
      component: Ye$1,
      next: Ge$2,
      prev: Je$1,
    },
    year: {
      component: We$1,
      next: _e$2,
      prev: Qe$1,
    },
    duodecade: {
      component: je$1,
      next: ze$1,
      prev: Ue$1,
    },
  };
function Je$1(e) {
  return (e = new Date(e)), e.setMonth(e.getMonth() - 1), e;
}
function Ge$2(e) {
  return (e = new Date(e)), e.setMonth(e.getMonth() + 1), e;
}
function Qe$1(e) {
  return (e = new Date(e)), e.setFullYear(e.getFullYear() - 1), e;
}
function _e$2(e) {
  return (e = new Date(e)), e.setFullYear(e.getFullYear() + 1), e;
}
function Ue$1(e) {
  return (e = new Date(e)), e.setFullYear(e.getFullYear() - 10), e;
}
function ze$1(e) {
  return (e = new Date(e)), e.setFullYear(e.getFullYear() + 10), e;
}
function Me$2(e, n) {
  let t;
  if (n === 'normal') t = e;
  else {
    const { start: a, end: r } = e;
    n === 'left' ? (t = a) : n == 'right' ? (t = r) : (t = a && r);
  }
  return t;
}
const Ke$2 = ['clear', 'today'];
function Ze$1(e) {
  if (e === 'done') return -1;
  if (e === 'clear') return null;
  if (e === 'today') return /* @__PURE__ */ new Date();
}
function re$4({
  value: e,
  current: n,
  onCurrentChange: t,
  part: a = 'normal',
  markers: r = null,
  buttons: i,
  onShift: o,
  onChange: s,
}) {
  const c = useContext(_$2).getGroup('calendar'),
    [u, f] = useState('month'),
    d = Array.isArray(i) ? i : i ? Ke$2 : [],
    x2 = (v2, g) => {
      v2.preventDefault(), s && s({ value: g });
    },
    m = () => {
      u === 'duodecade' ? f('year') : u === 'year' && f('month');
    },
    p = (v2) => {
      const { diff: g, current: S2 } = v2;
      if (g === 0) {
        u === 'month' ? f('year') : u === 'year' && f('duodecade');
        return;
      }
      if (g) {
        const N2 = pe$3[u];
        t(g > 0 ? N2.next(n) : N2.prev(n));
      } else S2 && t(S2);
      o && o();
    },
    w = (v2) => {
      f('month'), s && s({ select: true, value: v2 });
    },
    h = useMemo(() => pe$3[u].component, [u]);
  return /* @__PURE__ */ jsx('div', {
    className: `wx-2Gr4AS wx-calendar ${a !== 'normal' && a !== 'both' ? 'wx-part' : ''}`,
    children: /* @__PURE__ */ jsxs('div', {
      className: 'wx-2Gr4AS wx-wrap',
      children: [
        /* @__PURE__ */ jsx(Oe$2, { date: n, part: a, type: u, onShift: p }),
        /* @__PURE__ */ jsxs('div', {
          children: [
            /* @__PURE__ */ jsx(h, {
              value: e,
              current: n,
              onCurrentChange: t,
              part: a,
              markers: r,
              onCancel: m,
              onChange: w,
              onShift: p,
            }),
            u === 'month' &&
              d.length > 0 &&
              /* @__PURE__ */ jsx('div', {
                className: 'wx-2Gr4AS wx-buttons',
                children: d.map((v2) =>
                  /* @__PURE__ */ jsx(
                    'div',
                    {
                      className: 'wx-2Gr4AS wx-button-item',
                      children: /* @__PURE__ */ jsx(we$2, {
                        onClick: (g) => x2(g, Ze$1(v2)),
                        children: c(v2),
                      }),
                    },
                    v2,
                  ),
                ),
              }),
          ],
        }),
      ],
    }),
  });
}
function ce$4(e) {
  let { words: n = null, optional: t = false, children: a } = e,
    r = useContext(_$2);
  const i = useMemo(() => {
    let o = r;
    return (
      (!o || !o.extend) && (o = locale(data$1)),
      n !== null && (o = o.extend(n, t)),
      o
    );
  }, [n, t, r]);
  return /* @__PURE__ */ jsx(_$2.Provider, { value: i, children: a });
}
function ve$2(e, n, t, a) {
  if (!e || a) {
    const r = n ? new Date(n) : /* @__PURE__ */ new Date();
    r.setDate(1), t(r);
  } else if (e.getDate() !== 1) {
    const r = new Date(e);
    r.setDate(1), t(r);
  }
}
const qe$2 = ['clear', 'today'];
function Xe$1({
  value: e,
  current: n,
  markers: t = null,
  buttons: a = qe$2,
  onChange: r,
}) {
  const [i, o] = useWritableProp(e),
    [s, c] = useWritableProp(n);
  useEffect(() => {
    ve$2(s, i, c, false);
  }, [i, s]);
  const u = useCallback(
      (d) => {
        const x2 = d.value;
        x2 ? (o(new Date(x2)), ve$2(s, new Date(x2), c, true)) : o(null),
          r && r({ value: x2 ? new Date(x2) : null });
      },
      [r, s],
    ),
    f = useCallback(
      (d) => {
        c(d);
      },
      [c],
    );
  return s
    ? /* @__PURE__ */ jsx(ce$4, {
        children: /* @__PURE__ */ jsx(re$4, {
          value: i,
          current: s,
          markers: t,
          buttons: a,
          onChange: u,
          onCurrentChange: f,
        }),
      })
    : null;
}
const et$1 = ['clear', 'today'];
function $t$1({
  value: e,
  id: n = uid$1(),
  disabled: t = false,
  error: a = false,
  width: r = 'unset',
  align: i = 'start',
  placeholder: o = '',
  format: s = '',
  buttons: c = et$1,
  css: u = '',
  title: f = '',
  editable: d = false,
  clear: x2 = false,
  onChange: m,
}) {
  const { calendar: p, formats: w } = (useContext(_$2) || K$5()).getRaw(),
    h = s || w?.dateFormat;
  let v2 = typeof h == 'function' ? h : dateToString(h, p);
  const [g, S2] = useState(e),
    [N2, V2] = useState(false);
  useEffect(() => {
    S2(e);
  }, [e]);
  function M2() {
    V2(false);
  }
  function L2(D2) {
    const F2 =
      D2 === g || (D2 && g && D2.valueOf() === g.valueOf()) || (!D2 && !g);
    S2(D2), F2 || (m && m({ value: D2 })), setTimeout(M2, 1);
  }
  const k2 = useMemo(() => (g ? v2(g) : ''), [g, v2]);
  function b2({ value: D2, input: F2 }) {
    if ((!d && !x2) || F2) return;
    let H2 = typeof d == 'function' ? d(D2) : D2 ? new Date(D2) : null;
    (H2 = isNaN(H2) ? g || null : H2 || null), L2(H2);
  }
  return (
    useEffect(() => {
      const D2 = M2;
      return (
        window.addEventListener('scroll', D2),
        () => window.removeEventListener('scroll', D2)
      );
    }, []),
    /* @__PURE__ */ jsxs('div', {
      className: 'wx-1lKOFG wx-datepicker',
      onClick: () => V2(true),
      children: [
        /* @__PURE__ */ jsx(de$3, {
          css: u,
          title: f,
          value: k2,
          id: n,
          readonly: !d,
          disabled: t,
          error: a,
          placeholder: o,
          onInput: M2,
          onChange: b2,
          icon: 'wxi-calendar',
          inputStyle: {
            cursor: 'pointer',
            width: '100%',
            paddingRight:
              'calc(var(--wx-input-icon-size) + var(--wx-input-icon-indent) * 2)',
          },
          clear: x2,
        }),
        N2 &&
          !t &&
          /* @__PURE__ */ jsx(te$4, {
            onCancel: M2,
            width: r,
            align: i,
            autoFit: !!i,
            children: /* @__PURE__ */ jsx(Xe$1, {
              buttons: c,
              value: g,
              onChange: (D2) => L2(D2.value),
            }),
          }),
      ],
    })
  );
}
function Pt$1({
  value: e = '',
  options: n = [],
  textOptions: t = null,
  placeholder: a = '',
  disabled: r = false,
  error: i = false,
  title: o = '',
  textField: s = 'label',
  clear: c = false,
  children: u,
  onChange: f,
}) {
  const d = useRef(null),
    x2 = useRef(null);
  let [m, p] = useWritableProp(e);
  function w(N2) {
    (d.current = N2.navigate), (x2.current = N2.keydown);
  }
  const h = useMemo(
      () => (m || m === 0 ? (t || n).find((N2) => N2.id === m) : null),
      [m, t, n],
    ),
    v2 = useCallback(
      ({ id: N2 }) => {
        (N2 || N2 === 0) && (p(N2), d.current(null), f && f({ value: N2 }));
      },
      [p, f],
    ),
    g = useCallback(
      (N2) => {
        N2.stopPropagation(), p(''), f && f({ value: '' });
      },
      [p, f],
    ),
    S2 = useCallback(() => n.findIndex((N2) => N2.id === m), [n, m]);
  return /* @__PURE__ */ jsxs('div', {
    className: `wx-2YgblL wx-richselect ${i ? 'wx-2YgblL wx-error' : ''} ${r ? 'wx-2YgblL wx-disabled' : ''} ${u ? '' : 'wx-2YgblL wx-nowrap'}`,
    title: o,
    onClick: () => d.current(S2()),
    onKeyDown: (N2) => x2.current(N2, S2()),
    tabIndex: 0,
    children: [
      /* @__PURE__ */ jsx('div', {
        className: 'wx-2YgblL wx-label',
        children: h
          ? u
            ? u(h)
            : h[s]
          : a
            ? /* @__PURE__ */ jsx('span', {
                className: 'wx-2YgblL wx-placeholder',
                children: a,
              })
            : ' ',
      }),
      c && !r && m
        ? /* @__PURE__ */ jsx('i', {
            className: 'wx-2YgblL wx-icon wxi-close',
            onClick: g,
          })
        : /* @__PURE__ */ jsx('i', {
            className: 'wx-2YgblL wx-icon wxi-angle-down',
          }),
      !r &&
        /* @__PURE__ */ jsx(ue$2, {
          items: n,
          onReady: w,
          onSelect: v2,
          children: ({ option: N2 }) => (u ? u(N2) : N2[s]),
        }),
    ],
  });
}
function Ne$1({
  id: e = uid$1(),
  label: n = '',
  css: t = '',
  min: a = 0,
  max: r = 100,
  value: i = 0,
  step: o = 1,
  title: s = '',
  disabled: c = false,
  onChange: u,
}) {
  const [f, d] = useWritableProp(i),
    x2 = useRef({ value: f, input: f }),
    m = useMemo(() => ((f - a) / (r - a)) * 100 + '%', [f, a, r]),
    p = useMemo(
      () =>
        c
          ? ''
          : `linear-gradient(90deg, var(--wx-slider-primary) 0% ${m}, var(--wx-slider-background) ${m} 100%)`,
      [c, m],
    );
  function w({ target: g }) {
    const S2 = g.value * 1;
    d(S2),
      u &&
        u({
          value: S2,
          previous: x2.current.input,
          input: true,
        }),
      (x2.current.input = S2);
  }
  function h({ target: g }) {
    const S2 = g.value * 1;
    d(S2),
      u && u({ value: S2, previous: x2.current.value }),
      (x2.current.value = S2);
  }
  useEffect(() => {
    d(i);
  }, [i]);
  const v2 = useRef(null);
  return (
    useEffect(() => {
      if (v2.current)
        return (
          v2.current.addEventListener('change', h),
          () => {
            v2.current && v2.current.removeEventListener('change', h);
          }
        );
    }, [v2, h]),
    /* @__PURE__ */ jsxs('div', {
      className: `wx-2EDJ8G wx-slider ${t}`,
      title: s,
      children: [
        n &&
          /* @__PURE__ */ jsx('label', {
            className: 'wx-2EDJ8G wx-label',
            htmlFor: e,
            children: n,
          }),
        /* @__PURE__ */ jsx('div', {
          className: 'wx-2EDJ8G wx-inner',
          children: /* @__PURE__ */ jsx('input', {
            id: e,
            className: 'wx-2EDJ8G wx-input',
            type: 'range',
            min: a,
            max: r,
            step: o,
            disabled: c,
            value: f,
            onInput: w,
            style: { background: p },
            ref: v2,
          }),
        }),
      ],
    })
  );
}
const Et$1 = ({
  id: e = uid$1(),
  value: n = 0,
  step: t = 1,
  min: a = 0,
  max: r = 1 / 0,
  error: i = false,
  disabled: o = false,
  readonly: s = false,
  onChange: c,
}) => {
  const [u, f] = useWritableProp(n),
    d = useCallback(() => {
      if (s || u <= a) return;
      const w = u - t;
      f(w), c && c({ value: w });
    }, [u, s, a, t, c]),
    x2 = useCallback(() => {
      if (s || u >= r) return;
      const w = u + t;
      f(w), c && c({ value: w });
    }, [u, s, r, t, c]),
    m = useCallback(() => {
      if (!s) {
        const w = Math.round(Math.min(r, Math.max(u, a)) / t) * t,
          h = isNaN(w) ? Math.max(a, 0) : w;
        f(h), c && c({ value: h });
      }
    }, [s, u, r, a, t, c]),
    p = useCallback(
      (w) => {
        const h = w.target.value * 1;
        f(h), c && c({ value: h, input: true });
      },
      [c],
    );
  return /* @__PURE__ */ jsxs('div', {
    className: `wx-22t21n wx-counter ${o ? 'wx-disabled' : ''} ${s ? 'wx-readonly' : ''} ${i ? 'wx-error' : ''}`,
    children: [
      /* @__PURE__ */ jsx('button', {
        'aria-label': '-',
        className: 'wx-22t21n wx-btn wx-btn-dec',
        disabled: o,
        onClick: d,
        children: /* @__PURE__ */ jsx('svg', {
          className: 'wx-22t21n wx-dec',
          width: '12',
          height: '2',
          viewBox: '0 0 12 2',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          children: /* @__PURE__ */ jsx('path', {
            d: 'M11.2501 1.74994H0.750092V0.249939H11.2501V1.74994Z',
          }),
        }),
      }),
      /* @__PURE__ */ jsx('input', {
        id: e,
        type: 'text',
        className: 'wx-22t21n wx-input',
        disabled: o,
        readOnly: s,
        required: true,
        value: u,
        onBlur: m,
        onInput: p,
      }),
      /* @__PURE__ */ jsx('button', {
        'aria-label': '-',
        className: 'wx-22t21n wx-btn wx-btn-inc',
        disabled: o,
        onClick: x2,
        children: /* @__PURE__ */ jsx('svg', {
          className: 'wx-22t21n wx-inc',
          width: '12',
          height: '12',
          viewBox: '0 0 12 12',
          fill: 'none',
          xmlns: 'http://www.w3.org/2000/svg',
          children: /* @__PURE__ */ jsx('path', {
            d: `M11.2501
								6.74994H6.75009V11.2499H5.25009V6.74994H0.750092V5.24994H5.25009V0.749939H6.75009V5.24994H11.2501V6.74994Z`,
          }),
        }),
      }),
    ],
  });
};
function at$1({ notice: e = {} }) {
  function n() {
    e.remove && e.remove();
  }
  return /* @__PURE__ */ jsxs('div', {
    className: `wx-11sNg5 wx-notice wx-${e.type ? e.type : ''}`,
    role: 'status',
    'aria-live': 'polite',
    children: [
      /* @__PURE__ */ jsx('div', {
        className: 'wx-11sNg5 wx-text',
        children: e.text,
      }),
      /* @__PURE__ */ jsx('div', {
        className: 'wx-11sNg5 wx-button',
        children: /* @__PURE__ */ jsx('i', {
          className: 'wx-11sNg5 wxi-close',
          onClick: n,
        }),
      }),
    ],
  });
}
function ct$1({ data: e = [] }) {
  return /* @__PURE__ */ jsx('div', {
    className: 'wx-3nwoO9 wx-notices',
    children: e.map((n) => /* @__PURE__ */ jsx(at$1, { notice: n }, n.id)),
  });
}
function ot$1({
  title: e = '',
  buttons: n = ['cancel', 'ok'],
  header: t,
  children: a,
  footer: r,
  onConfirm: i,
  onCancel: o,
}) {
  const s = (useContext(_$2) || K$5()).getGroup('core'),
    c = useRef(null);
  useEffect(() => {
    c.current?.focus();
  }, []);
  function u(d) {
    switch (d.code) {
      case 'Enter': {
        const x2 = d.target.tagName;
        if (x2 === 'TEXTAREA' || x2 === 'BUTTON') return;
        i && i({ event: d });
        break;
      }
      case 'Escape':
        o && o({ event: d });
        break;
    }
  }
  function f(d, x2) {
    const m = { event: d, button: x2 };
    x2 === 'cancel' ? o && o(m) : i && i(m);
  }
  return /* @__PURE__ */ jsx('div', {
    className: 'wx-1FxkZa wx-modal',
    ref: c,
    tabIndex: 0,
    onKeyDown: u,
    children: /* @__PURE__ */ jsxs('div', {
      className: 'wx-1FxkZa wx-window',
      children: [
        t ||
          (e
            ? /* @__PURE__ */ jsx('div', {
                className: 'wx-1FxkZa wx-header',
                children: e,
              })
            : null),
        /* @__PURE__ */ jsx('div', { children: a }),
        r ||
          (n &&
            /* @__PURE__ */ jsx('div', {
              className: 'wx-1FxkZa wx-buttons',
              children: n.map((d) =>
                /* @__PURE__ */ jsx(
                  'div',
                  {
                    className: 'wx-1FxkZa wx-button',
                    children: /* @__PURE__ */ jsx(ne$3, {
                      type: `block ${d === 'ok' ? 'primary' : 'secondary'}`,
                      onClick: (x2) => f(x2, d),
                      children: s(d),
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
function it$1({ children: e }, n) {
  const [t, a] = useState(null),
    [r, i] = useState([]);
  return (
    useImperativeHandle(
      n,
      () => ({
        showModal: (o) => {
          const s = { ...o };
          return (
            a(s),
            new Promise((c, u) => {
              (s.resolve = (f) => {
                a(null), c(f);
              }),
                (s.reject = (f) => {
                  a(null), u(f);
                });
            })
          );
        },
        showNotice: (o) => {
          (o = { ...o }),
            (o.id = o.id || uid$1()),
            (o.remove = () => i((s) => s.filter((c) => c.id !== o.id))),
            o.expire != -1 && setTimeout(o.remove, o.expire || 5100),
            i((s) => [...s, o]);
        },
      }),
      [],
    ),
    /* @__PURE__ */ jsxs(Fragment, {
      children: [
        e,
        t &&
          /* @__PURE__ */ jsx(ot$1, {
            title: t.title,
            buttons: t.buttons,
            onConfirm: t.resolve,
            onCancel: t.reject,
            children: t.message,
          }),
        /* @__PURE__ */ jsx(ct$1, { data: r }),
      ],
    })
  );
}
forwardRef(it$1);
function ge$2({
  label: e = '',
  position: n = '',
  css: t = '',
  error: a = false,
  type: r = '',
  required: i = false,
  children: o,
}) {
  const s = useMemo(() => uid$1(), []);
  return /* @__PURE__ */ jsxs('div', {
    className:
      `wx-2oVUvC wx-field wx-${n} ${t} ${a ? 'wx-error' : ''} ${i ? 'wx-required' : ''}`.trim(),
    children: [
      e &&
        /* @__PURE__ */ jsx('label', {
          className: 'wx-2oVUvC wx-label',
          htmlFor: s,
          children: e,
        }),
      /* @__PURE__ */ jsx('div', {
        className: `wx-2oVUvC wx-field-control wx-${r}`,
        children: snippet(o, { id: s }),
      }),
    ],
  });
}
const dt$2 = ({
    value: e = false,
    type: n = '',
    icon: t = '',
    disabled: a = false,
    iconActive: r = '',
    onClick: i,
    title: o = '',
    css: s = '',
    text: c = '',
    textActive: u = '',
    children: f,
    active: d,
    onChange: x2,
  }) => {
    const [m, p] = useWritableProp(e),
      w = useMemo(() => (m ? 'pressed' : '') + (n ? ' ' + n : ''), [m, n]),
      h = useCallback(
        (v2) => {
          let g = !m;
          i && i(v2), v2.defaultPrevented || (p(g), x2 && x2({ value: g }));
        },
        [m, i, x2],
      );
    return m && d
      ? /* @__PURE__ */ jsx(ne$3, {
          title: o,
          text: (m && u) || c,
          css: s,
          type: w,
          icon: (m && r) || t,
          onClick: h,
          disabled: a,
          children: snippet(d, { value: m }),
        })
      : f
        ? /* @__PURE__ */ jsx(ne$3, {
            title: o,
            text: (m && u) || c,
            css: s,
            type: w,
            icon: (m && r) || t,
            onClick: h,
            disabled: a,
            children: f,
          })
        : /* @__PURE__ */ jsx(ne$3, {
            title: o,
            text: (m && u) || c,
            css: s,
            type: w,
            icon: (m && r) || t,
            onClick: h,
            disabled: a,
          });
  },
  ke$2 = new Date(0, 0, 0, 0, 0);
function Ot$1({
  value: e = ke$2,
  id: n,
  title: t = '',
  css: a = '',
  disabled: r = false,
  error: i = false,
  format: o = '',
  onChange: s,
}) {
  let [c, u] = useWritableProp(e);
  const { calendar: f, formats: d } = (useContext(_$2) || K$5()).getRaw(),
    x2 = f.clockFormat == 12,
    m = 23,
    p = 59,
    w = useMemo(() => {
      const T2 = o || d?.timeFormat;
      return typeof T2 == 'function' ? T2 : dateToString(T2, f);
    }, [o, d, f]),
    h = useMemo(() => w(new Date(0, 0, 0, 1)).indexOf('01') != -1, [w]),
    v2 = (T2, O2) => (T2 < 10 && O2 ? `0${T2}` : `${T2}`).slice(-2),
    g = (T2) => v2(T2, true),
    S2 = (T2) => `${T2}`.replace(/[^\d]/g, '') || 0,
    N2 = (T2) => (x2 && ((T2 = T2 % 12), T2 === 0) ? '12' : v2(T2, h)),
    V2 = useCallback((T2, O2) => ((T2 = S2(T2)), Math.min(T2, O2)), []),
    [M2, L2] = useState(null),
    k2 = c || ke$2,
    b2 = V2(k2.getHours(), m),
    D2 = V2(k2.getMinutes(), p),
    F2 = b2 > 12,
    H2 = N2(b2),
    I2 = g(D2),
    R2 = useMemo(() => w(new Date(0, 0, 0, b2, D2)), [b2, D2, w]),
    A2 = useCallback(() => {
      L2(true);
    }, []),
    j2 = useCallback(() => {
      const T2 = new Date(k2);
      T2.setHours(T2.getHours() + (F2 ? -12 : 12)),
        u(T2),
        s && s({ value: T2 });
    }, [k2, F2, s]),
    z2 = useCallback(
      ({ value: T2 }) => {
        if (k2.getHours() === T2) return;
        const O2 = new Date(k2);
        O2.setHours(T2), u(O2), s && s({ value: O2 });
      },
      [k2, s],
    ),
    Z2 = useCallback(
      ({ value: T2 }) => {
        if (k2.getMinutes() === T2) return;
        const O2 = new Date(k2);
        O2.setMinutes(T2), u(O2), s && s({ value: O2 });
      },
      [k2, s],
    ),
    C2 = useCallback(
      (T2) => (
        (T2 = V2(T2, m)),
        x2 && ((T2 = T2 * 1), T2 === 12 && (T2 = 0), F2 && (T2 += 12)),
        T2
      ),
      [V2, x2, F2],
    ),
    Q2 = useCallback(() => {
      L2(null);
    }, []);
  return /* @__PURE__ */ jsxs('div', {
    className: `wx-7f497i wx-timepicker ${i ? 'wx-7f497i wx-error' : ''} ${r ? 'wx-7f497i wx-disabled' : ''}`,
    onClick: r ? void 0 : A2,
    style: { cursor: r ? 'default' : 'pointer' },
    children: [
      /* @__PURE__ */ jsx(de$3, {
        id: n,
        css: a,
        title: t,
        value: R2,
        readonly: true,
        disabled: r,
        error: i,
        icon: 'wxi-clock',
        inputStyle: {
          cursor: 'pointer',
          width: '100%',
          paddingRight:
            'calc(var(--wx-input-icon-size) + var(--wx-input-icon-indent) * 2)',
        },
      }),
      M2 &&
        !r &&
        /* @__PURE__ */ jsx(te$4, {
          onCancel: Q2,
          width: 'unset',
          children: /* @__PURE__ */ jsxs('div', {
            className: 'wx-7f497i wx-wrapper',
            children: [
              /* @__PURE__ */ jsxs('div', {
                className: 'wx-7f497i wx-timer',
                children: [
                  /* @__PURE__ */ jsx('input', {
                    className: 'wx-7f497i wx-digit',
                    value: H2,
                    onChange: (T2) => {
                      const O2 = C2(T2.target.value);
                      z2({ value: O2 });
                    },
                  }),
                  /* @__PURE__ */ jsx('div', {
                    className: 'wx-7f497i wx-separator',
                    children: ':',
                  }),
                  /* @__PURE__ */ jsx('input', {
                    className: 'wx-7f497i wx-digit',
                    value: I2,
                    onChange: (T2) => {
                      const O2 = V2(T2.target.value, p);
                      Z2({ value: O2 });
                    },
                  }),
                  x2 &&
                    /* @__PURE__ */ jsx(dt$2, {
                      value: F2,
                      onClick: j2,
                      active: () =>
                        /* @__PURE__ */ jsx('span', { children: 'pm' }),
                      children: /* @__PURE__ */ jsx('span', { children: 'am' }),
                    }),
                ],
              }),
              /* @__PURE__ */ jsx(ge$2, {
                width: 'unset',
                children: /* @__PURE__ */ jsx(Ne$1, {
                  label: f.hours,
                  value: b2,
                  onChange: z2,
                  max: m,
                }),
              }),
              /* @__PURE__ */ jsx(ge$2, {
                width: 'unset',
                children: /* @__PURE__ */ jsx(Ne$1, {
                  label: f.minutes,
                  value: D2,
                  onChange: Z2,
                  max: p,
                }),
              }),
            ],
          }),
        }),
    ],
  });
}
function Yt$1({ children: e }) {
  return /* @__PURE__ */ jsx('div', {
    className: 'wx-KgpO9N wx-modal',
    children: /* @__PURE__ */ jsx('div', {
      className: 'wx-KgpO9N wx-window',
      children: e,
    }),
  });
}
function Wt$1({ position: e = 'right', children: n, onCancel: t }) {
  const a = useRef(null);
  return (
    useEffect(() => clickOutside(a.current, t).destroy, []),
    /* @__PURE__ */ jsx('div', {
      ref: a,
      className: `wx-2L733M wx-sidearea wx-pos-${e}`,
      children: n,
    })
  );
}
function jt$1({ theme: e = '', target: n, children: t }) {
  const a = useRef(null),
    r = useRef(null),
    [i, o] = useState(null);
  a.current || (a.current = document.createElement('div'));
  const s = useContext(le$3);
  return (
    useEffect(() => {
      o(n || wt$2(r.current) || env$1.getTopNode(r.current));
    }, [r.current]),
    /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx('span', { ref: r, style: { display: 'none' } }),
        r.current && i
          ? createPortal(
              /* @__PURE__ */ jsx('div', {
                className: `wx-3ZWsT0 wx-${e || s}-theme`,
                children: t,
              }),
              i,
            )
          : null,
      ],
    })
  );
}
function wt$2(e) {
  const n = env$1.getTopNode(e);
  for (; e && e !== n && !e.getAttribute('data-wx-portal-root'); )
    e = e.parentNode;
  return e;
}
function ft$2() {
  return /* @__PURE__ */ jsx(Fragment, {});
}
function Jt$1(e) {
  const { fonts: n = true, children: t } = e;
  return /* @__PURE__ */ jsx(le$3.Provider, {
    value: 'material',
    children: /* @__PURE__ */ jsxs(Fragment, {
      children: [
        t &&
          /* @__PURE__ */ jsx('div', {
            className: 'wx-material-theme',
            children: t,
          }),
        n &&
          /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsx('link', {
                rel: 'preconnect',
                href: 'https://cdn.webix.com',
                crossOrigin: 'true',
              }),
              /* @__PURE__ */ jsx(ft$2, {}),
              /* @__PURE__ */ jsx('link', {
                rel: 'stylesheet',
                href: 'https://webix.io/dev/fonts/wxi/wx-icons.css',
              }),
            ],
          }),
      ],
    }),
  });
}
function Re$2() {
  return /* @__PURE__ */ jsx(Fragment, {});
}
function Gt$1(e) {
  const { fonts: n = true, children: t } = e;
  return /* @__PURE__ */ jsx(le$3.Provider, {
    value: 'willow',
    children: /* @__PURE__ */ jsxs(Fragment, {
      children: [
        t &&
          t &&
          /* @__PURE__ */ jsx('div', {
            className: 'wx-willow-theme',
            children: t,
          }),
        n &&
          /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsx('link', {
                rel: 'preconnect',
                href: 'https://cdn.webix.com',
                crossOrigin: 'true',
              }),
              /* @__PURE__ */ jsx(Re$2, {}),
              /* @__PURE__ */ jsx('link', {
                rel: 'stylesheet',
                href: 'https://webix.io/dev/fonts/wxi/wx-icons.css',
              }),
            ],
          }),
      ],
    }),
  });
}
function Qt$1(e) {
  const { fonts: n = true, children: t } = e;
  return /* @__PURE__ */ jsx(le$3.Provider, {
    value: 'willow-dark',
    children: /* @__PURE__ */ jsxs(Fragment, {
      children: [
        t &&
          t &&
          /* @__PURE__ */ jsx('div', {
            className: 'wx-willow-dark-theme',
            children: t,
          }),
        n &&
          /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsx('link', {
                rel: 'preconnect',
                href: 'https://cdn.webix.com',
                crossOrigin: 'true',
              }),
              /* @__PURE__ */ jsx(Re$2, {}),
              /* @__PURE__ */ jsx('link', {
                rel: 'stylesheet',
                href: 'https://webix.io/dev/fonts/wxi/wx-icons.css',
              }),
            ],
          }),
      ],
    }),
  });
}
setEnv(env$1);
const en$1 = {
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
var iid = /* @__PURE__ */ new Date().valueOf();
var uid = () => iid++;
function isSameObject(left, right) {
  if (Object.keys(left).length !== Object.keys(right).length) return false;
  for (const key in right) {
    const v2 = left[key];
    const nv = right[key];
    if (!isSame(v2, nv)) return false;
  }
  return true;
}
function isSame(v2, nv) {
  const primitiveValue =
    typeof v2 === 'number' ||
    typeof v2 === 'string' ||
    typeof v2 === 'boolean' ||
    v2 === null;
  if (primitiveValue) return v2 === nv;
  if (typeof v2 !== typeof nv) return false;
  if ((v2 === null || nv === null) && v2 !== nv) return false;
  if (v2 instanceof Date && nv instanceof Date && v2.getTime() !== nv.getTime())
    return false;
  if (typeof v2 === 'object') {
    if (Array.isArray(v2) && Array.isArray(nv)) {
      if (v2.length !== nv.length) return false;
      for (let i = v2.length - 1; i >= 0; i--) {
        if (!isSame(v2[i], nv[i])) return false;
      }
      return true;
    } else {
      return isSameObject(v2, nv);
    }
  }
  return v2 === nv;
}
function deepCopy(obj) {
  if (typeof obj !== 'object') return obj;
  if (obj === null) return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof Array) return obj.map(deepCopy);
  const out = {};
  for (const key in obj) {
    out[key] = deepCopy(obj[key]);
  }
  return out;
}
var EventBusRouter = class {
  constructor(dispatch) {
    this._nextHandler = null;
    this._dispatch = dispatch;
    this.exec = this.exec.bind(this);
  }
  async exec(name, ev) {
    this._dispatch(name, ev);
    if (this._nextHandler) await this._nextHandler.exec(name, ev);
    return ev;
  }
  setNext(next) {
    return (this._nextHandler = next);
  }
};
var kt = /* @__PURE__ */ new Date().valueOf(),
  oe$2 = () => kt++;
function wt$1() {
  return 'temp://' + kt++;
}
var bt = class {
    constructor(t) {
      (this._data = t), (this._pool = /* @__PURE__ */ new Map());
      for (let e = 0; e < t.length; e++) {
        const n = t[e];
        this._pool.set(n.id, n);
      }
    }
    add(t) {
      (t = { id: oe$2(), ...t }), this._data.push(t), this._pool.set(t.id, t);
    }
    update(t, e) {
      const n = this._data.findIndex((s) => s.id == t),
        a = { ...this._data[n], ...e };
      (this._data[n] = a), this._pool.set(a.id, a);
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
  ce$3 = class ce {
    constructor(t) {
      const e = { id: 0, $level: 0, data: [], parent: null },
        n = /* @__PURE__ */ new Map();
      n.set(0, e), (this._pool = n), t && t.length && this.parse(t, 0);
    }
    parse(t, e) {
      const n = this._pool;
      for (let s = 0; s < t.length; s++) {
        const r = t[s];
        (r.parent = r.parent || e), (r.data = null), n.set(r.id, r);
      }
      for (let s = 0; s < t.length; s++) {
        const r = t[s],
          i = n.get(r.parent);
        i && (i.data || (i.data = []), i.data.push(r));
      }
      const a = n.get(e);
      this.setLevel(a, a.$level + 1, false);
    }
    add(t, e) {
      const n = this._pool.get(t.parent || 0);
      (t.$level = n.$level + 1),
        this._pool.set(t.id, t),
        n.data
          ? e === -1
            ? (n.data = [...n.data, t])
            : _t(n, e, t)
          : (n.data = [t]);
    }
    addAfter(t, e) {
      if (!e) return this.add(t, -1);
      const n = this.byId(e),
        a = this.byId(n.parent),
        s = L$1(a, n.id) + 1;
      (t.parent = a.id), (t.$level = a.$level + 1), this.add(t, s);
    }
    remove(t) {
      const e = this._pool.get(t);
      this._remove(e);
      const n = this._pool.get(e.parent);
      (n.data = n.data.filter((a) => a.id != t)), this._clearBranch(n);
    }
    _remove(t) {
      t.data && t.data.forEach((e) => this._remove(e)), this._pool.delete(t.id);
    }
    update(t, e) {
      let n = this._pool.get(t);
      const a = this._pool.get(n.parent),
        s = L$1(a, n.id);
      (n = { ...n, ...e }),
        a && s >= 0 && ((a.data[s] = n), (a.data = [...a.data])),
        this._pool.set(n.id, n);
    }
    move(t, e, n) {
      const a = this._pool.get(t),
        s = e === 'child',
        r = this._pool.get(n),
        i = r.$level + (s ? 1 : 0);
      if (!a || !r) return;
      const o = this._pool.get(a.parent),
        c = s ? r : this._pool.get(r.parent);
      c.data || (c.data = []);
      const u = L$1(o, a.id);
      ue$1(o, u);
      const l = s ? c.data.length : L$1(c, r.id) + (e === 'after' ? 1 : 0);
      if ((_t(c, l, a), o.id === c.id && u === l)) return null;
      (a.parent = c.id),
        a.$level !== i && ((a.$level = i), this.setLevel(a, i + 1, true)),
        this.update(a.id, a),
        this._clearBranch(o);
    }
    _clearBranch(t) {
      t.data &&
        !t.data.length &&
        (t.open && delete t.open, this.update(t.id, { data: null }));
    }
    toArray() {
      const t = [],
        e = this._pool.get(0).data;
      return e && xt(e, t), t;
    }
    byId(t) {
      return this._pool.get(t);
    }
    getBranch(t) {
      return this._pool.get(t).data;
    }
    forEach(t) {
      this._pool.forEach((e, n) => {
        n !== 0 && t(e);
      });
    }
    eachChild(t, e) {
      const n = this.byId(e);
      !n ||
        !n.data ||
        n.data.forEach((a, s) => {
          t(this.byId(a.id), s), this.eachChild(t, a.id);
        });
    }
    setLevel(t, e, n) {
      t.data &&
        (t.data = t.data.map(
          (a) => (
            n && ((a = { ...a }), this._pool.set(a.id, a)),
            (a.$level = e),
            a.data && this.setLevel(a, e + 1, n),
            a
          ),
        ));
    }
  };
function xt(t, e) {
  t.forEach((n) => {
    e.push(n), n.open === true && xt(n.data, e);
  });
}
function ue$1(t, e) {
  const n = [...t.data];
  n.splice(e, 1), (t.data = n);
}
function _t(t, e, n) {
  const a = [...t.data];
  a.splice(e, 0, n), (t.data = a);
}
function L$1(t, e) {
  return t?.data.findIndex((n) => n.id === e);
}
var vt = 2,
  de$2 = class de {
    constructor(t) {
      t && ((this._writable = t.writable), (this._async = t.async)),
        (this._values = {}),
        (this._state = {});
    }
    setState(t, e = 0) {
      const n = {};
      return this._wrapProperties(t, this._state, this._values, '', n, e), n;
    }
    getState() {
      return this._values;
    }
    getReactive() {
      return this._state;
    }
    _wrapProperties(t, e, n, a, s, r) {
      for (const i in t) {
        const o = e[i],
          c = n[i],
          u = t[i];
        if (
          o &&
          ((c === u && typeof u != 'object') ||
            (u instanceof Date &&
              c instanceof Date &&
              c.getTime() === u.getTime()))
        )
          continue;
        const l = a + (a ? '.' : '') + i;
        o
          ? (o.__parse(u, l, s, r) && (n[i] = u),
            r & vt ? (s[l] = o.__trigger) : o.__trigger())
          : (u && u.__reactive
              ? (e[i] = this._wrapNested(u, u, l, s))
              : (e[i] = this._wrapWritable(u)),
            (n[i] = u)),
          (s[l] = s[l] || null);
      }
    }
    _wrapNested(t, e, n, a) {
      const s = this._wrapWritable(t);
      return (
        this._wrapProperties(t, s, e, n, a, 0),
        (s.__parse = (r, i, o, c) => (
          this._wrapProperties(r, s, e, i, o, c), false
        )),
        s
      );
    }
    _wrapWritable(t) {
      const e = [],
        n = function () {
          for (let a = 0; a < e.length; a++) e[a](t);
        };
      return {
        subscribe: (a) => (
          e.push(a),
          this._async ? setTimeout(a, 1, t) : a(t),
          () => {
            const s = e.indexOf(a);
            s >= 0 && e.splice(s, 1);
          }
        ),
        __trigger: () => {
          e.length && (this._async ? setTimeout(n, 1) : n());
        },
        __parse: function (a) {
          return (t = a), true;
        },
      };
    }
  },
  le$2 = class le {
    constructor(t, e, n, a) {
      typeof t == 'function'
        ? (this._setter = t)
        : (this._setter = t.setState.bind(t)),
        (this._routes = e),
        (this._parsers = n),
        (this._prev = {}),
        (this._triggers = /* @__PURE__ */ new Map()),
        (this._sources = /* @__PURE__ */ new Map()),
        this._routes.forEach((s) => {
          s.in.forEach((r) => {
            const i = this._triggers.get(r) || [];
            i.push(s), this._triggers.set(r, i);
          }),
            s.out.forEach((r) => {
              const i = this._sources.get(r) || {};
              s.in.forEach((o) => (i[o] = true)), this._sources.set(r, i);
            });
        }),
        this._routes.forEach((s) => {
          s.length = Math.max(...s.in.map((r) => St$1(r, this._sources, 1)));
        }),
        (this._bus = a);
    }
    init(t) {
      const e = {};
      for (const n in t)
        if (this._prev[n] !== t[n]) {
          const a = this._parsers[n];
          e[n] = a ? a(t[n]) : t[n];
        }
      (this._prev = this._prev ? { ...this._prev, ...t } : { ...t }),
        this.setState(e),
        this._bus && this._bus.exec('init-state', e);
    }
    setStateAsync(t) {
      const e = this._setter(t, vt);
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
        a = !e.length;
      e = e || [];
      for (let s = 0; s < n.length; s++) {
        const r = n[s],
          i = this._triggers.get(r);
        i &&
          i.forEach((o) => {
            e.indexOf(o) == -1 && e.push(o);
          });
      }
      a && this._execNext(e);
    }
    _execNext(t) {
      for (; t.length; ) {
        t.sort((n, a) => (n.length < a.length ? 1 : -1));
        const e = t[t.length - 1];
        t.splice(t.length - 1), e.exec(t);
      }
    }
  };
function St$1(t, e, n) {
  const a = e.get(t);
  if (!a) return n;
  const s = Object.keys(a).map((r) => St$1(r, e, n + 1));
  return Math.max(...s);
}
var he$1 = class he {
  constructor() {
    (this._nextHandler = null),
      (this._handlers = {}),
      (this._tag = /* @__PURE__ */ new WeakMap()),
      (this.exec = this.exec.bind(this));
  }
  on(t, e, n) {
    let a = this._handlers[t];
    a
      ? n && n.intercept
        ? a.unshift(e)
        : a.push(e)
      : (a = this._handlers[t] = [e]),
      n && n.tag && this._tag.set(e, n.tag);
  }
  intercept(t, e, n) {
    this.on(t, e, { ...n, intercept: true });
  }
  detach(t) {
    for (const e in this._handlers) {
      const n = this._handlers[e];
      for (let a = n.length - 1; a >= 0; a--)
        this._tag.get(n[a]) === t && n.splice(a, 1);
    }
  }
  async exec(t, e) {
    const n = this._handlers[t];
    if (n)
      for (let a = 0; a < n.length; a++) {
        const s = n[a](e);
        if (s === false || (s && s.then && (await s) === false)) return;
      }
    return this._nextHandler && (await this._nextHandler.exec(t, e)), e;
  }
  setNext(t) {
    return (this._nextHandler = t);
  }
};
function fe(t, e) {
  return typeof t == 'string'
    ? t.localeCompare(e, void 0, { numeric: true })
    : typeof t == 'object'
      ? t.getTime() - e.getTime()
      : (t ?? 0) - (e ?? 0);
}
function me$2(t, e) {
  return typeof t == 'string'
    ? -t.localeCompare(e, void 0, { numeric: true })
    : typeof e == 'object'
      ? e.getTime() - t.getTime()
      : (e ?? 0) - (t ?? 0);
}
function ge$1({ key: t, order: e }) {
  const n = e === 'asc' ? fe : me$2;
  return (a, s) => n(a[t], s[t]);
}
function pe$2(t) {
  if (!t || !t.length) return;
  const e = t.map((n) => ge$1(n));
  return t.length === 1
    ? e[0]
    : function (n, a) {
        for (let s = 0; s < e.length; s++) {
          const r = e[s](n, a);
          if (r !== 0) return r;
        }
        return 0;
      };
}
function ye$1(t, e) {
  return t.sort(pe$2(e));
}
function y(t) {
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
function S$1(t, e) {
  return t instanceof Date ? new t.constructor(e) : new Date(e);
}
function U$3(t, e) {
  const n = y(t);
  return isNaN(e) ? S$1(t, NaN) : (e && n.setDate(n.getDate() + e), n);
}
function et(t, e) {
  const n = y(t);
  if (isNaN(e)) return S$1(t, NaN);
  if (!e) return n;
  const a = n.getDate(),
    s = S$1(t, n.getTime());
  s.setMonth(n.getMonth() + e + 1, 0);
  const r = s.getDate();
  return a >= r ? s : (n.setFullYear(s.getFullYear(), s.getMonth(), a), n);
}
function Mt(t, e) {
  const n = +y(t);
  return S$1(t, n + e);
}
const j = 6048e5,
  ke$1 = 864e5,
  Wt = 6e4,
  Dt = 36e5;
function we$1(t, e) {
  return Mt(t, e * Dt);
}
let be$1 = {};
function X() {
  return be$1;
}
function $$1(t, e) {
  const n = X(),
    a =
      e?.weekStartsOn ??
      e?.locale?.options?.weekStartsOn ??
      n.weekStartsOn ??
      n.locale?.options?.weekStartsOn ??
      0,
    s = y(t),
    r = s.getDay(),
    i = (r < a ? 7 : 0) + r - a;
  return s.setDate(s.getDate() - i), s.setHours(0, 0, 0, 0), s;
}
function E$1(t) {
  return $$1(t, { weekStartsOn: 1 });
}
function $t(t) {
  const e = y(t),
    n = e.getFullYear(),
    a = S$1(t, 0);
  a.setFullYear(n + 1, 0, 4), a.setHours(0, 0, 0, 0);
  const s = E$1(a),
    r = S$1(t, 0);
  r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0);
  const i = E$1(r);
  return e.getTime() >= s.getTime()
    ? n + 1
    : e.getTime() >= i.getTime()
      ? n
      : n - 1;
}
function I$1(t) {
  const e = y(t);
  return e.setHours(0, 0, 0, 0), e;
}
function Q$2(t) {
  const e = y(t),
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
function nt(t, e) {
  const n = I$1(t),
    a = I$1(e),
    s = +n - Q$2(n),
    r = +a - Q$2(a);
  return Math.round((s - r) / ke$1);
}
function at(t) {
  const e = $t(t),
    n = S$1(t, 0);
  return n.setFullYear(e, 0, 4), n.setHours(0, 0, 0, 0), E$1(n);
}
function xe$1(t, e) {
  return Mt(t, e * Wt);
}
function _e$1(t, e) {
  const n = e * 3;
  return et(t, n);
}
function Tt(t, e) {
  const n = e * 7;
  return U$3(t, n);
}
function ve$1(t, e) {
  return et(t, e * 12);
}
function z$1(t, e) {
  const n = y(t),
    a = y(e),
    s = n.getTime() - a.getTime();
  return s < 0 ? -1 : s > 0 ? 1 : s;
}
function Se$1(t, e) {
  const n = I$1(t),
    a = I$1(e);
  return +n == +a;
}
function Me$1(t) {
  return (
    t instanceof Date ||
    (typeof t == 'object' &&
      Object.prototype.toString.call(t) === '[object Date]')
  );
}
function We(t) {
  if (!Me$1(t) && typeof t != 'number') return false;
  const e = y(t);
  return !isNaN(Number(e));
}
function st(t, e) {
  const n = E$1(t),
    a = E$1(e),
    s = +n - Q$2(n),
    r = +a - Q$2(a);
  return Math.round((s - r) / j);
}
function De$1(t, e) {
  const n = y(t),
    a = y(e),
    s = n.getFullYear() - a.getFullYear(),
    r = n.getMonth() - a.getMonth();
  return s * 12 + r;
}
function $e$1(t, e) {
  const n = y(t),
    a = y(e);
  return n.getFullYear() - a.getFullYear();
}
function rt$1(t) {
  return (e) => {
    const n = (t ? Math[t] : Math.trunc)(e);
    return n === 0 ? 0 : n;
  };
}
function Ct(t, e) {
  return +y(t) - +y(e);
}
function Te$1(t, e, n) {
  const a = Ct(t, e) / Dt;
  return rt$1(n?.roundingMethod)(a);
}
function Ce$1(t, e, n) {
  const a = Ct(t, e) / Wt;
  return rt$1(n?.roundingMethod)(a);
}
function It(t) {
  const e = y(t);
  return e.setHours(23, 59, 59, 999), e;
}
function it(t) {
  const e = y(t),
    n = e.getMonth();
  return (
    e.setFullYear(e.getFullYear(), n + 1, 0), e.setHours(23, 59, 59, 999), e
  );
}
function Ie$1(t) {
  const e = y(t);
  return +It(e) == +it(e);
}
function Pt(t, e) {
  const n = y(t),
    a = y(e),
    s = z$1(n, a),
    r = Math.abs(De$1(n, a));
  let i;
  if (r < 1) i = 0;
  else {
    n.getMonth() === 1 && n.getDate() > 27 && n.setDate(30),
      n.setMonth(n.getMonth() - s * r);
    let o = z$1(n, a) === -s;
    Ie$1(y(t)) && r === 1 && z$1(t, a) === 1 && (o = false),
      (i = s * (r - Number(o)));
  }
  return i === 0 ? 0 : i;
}
function Pe(t, e, n) {
  const a = Pt(t, e) / 3;
  return rt$1(n?.roundingMethod)(a);
}
function Ee$1(t, e) {
  const n = y(t),
    a = y(e),
    s = z$1(n, a),
    r = Math.abs($e$1(n, a));
  n.setFullYear(1584), a.setFullYear(1584);
  const i = z$1(n, a) === -s,
    o = s * (r - +i);
  return o === 0 ? 0 : o;
}
function H$3(t) {
  const e = y(t),
    n = e.getMonth(),
    a = n - (n % 3);
  return e.setMonth(a, 1), e.setHours(0, 0, 0, 0), e;
}
function Et(t) {
  const e = y(t);
  return e.setDate(1), e.setHours(0, 0, 0, 0), e;
}
function Oe$1(t) {
  const e = y(t),
    n = e.getFullYear();
  return e.setFullYear(n + 1, 0, 0), e.setHours(23, 59, 59, 999), e;
}
function Ot(t) {
  const e = y(t),
    n = S$1(t, 0);
  return n.setFullYear(e.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
function Ye(t) {
  const e = y(t);
  return e.setMinutes(59, 59, 999), e;
}
function Ne(t, e) {
  const n = e?.weekStartsOn,
    a = y(t),
    s = a.getDay(),
    r = (s < n ? -7 : 0) + 6 - (s - n);
  return a.setDate(a.getDate() + r), a.setHours(23, 59, 59, 999), a;
}
function ot(t) {
  const e = y(t),
    n = e.getMonth(),
    a = n - (n % 3) + 3;
  return e.setMonth(a, 0), e.setHours(23, 59, 59, 999), e;
}
const ze = {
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
  He = (t, e, n) => {
    let a;
    const s = ze[t];
    return (
      typeof s == 'string'
        ? (a = s)
        : e === 1
          ? (a = s.one)
          : (a = s.other.replace('{{count}}', e.toString())),
      n?.addSuffix
        ? n.comparison && n.comparison > 0
          ? 'in ' + a
          : a + ' ago'
        : a
    );
  };
function ct(t) {
  return (e = {}) => {
    const n = e.width ? String(e.width) : t.defaultWidth;
    return t.formats[n] || t.formats[t.defaultWidth];
  };
}
const Ae = {
    full: 'EEEE, MMMM do, y',
    long: 'MMMM do, y',
    medium: 'MMM d, y',
    short: 'MM/dd/yyyy',
  },
  Fe$1 = {
    full: 'h:mm:ss a zzzz',
    long: 'h:mm:ss a z',
    medium: 'h:mm:ss a',
    short: 'h:mm a',
  },
  qe$1 = {
    full: "{{date}} 'at' {{time}}",
    long: "{{date}} 'at' {{time}}",
    medium: '{{date}}, {{time}}',
    short: '{{date}}, {{time}}',
  },
  Be = {
    date: ct({ formats: Ae, defaultWidth: 'full' }),
    time: ct({ formats: Fe$1, defaultWidth: 'full' }),
    dateTime: ct({ formats: qe$1, defaultWidth: 'full' }),
  },
  Le = {
    lastWeek: "'last' eeee 'at' p",
    yesterday: "'yesterday at' p",
    today: "'today at' p",
    tomorrow: "'tomorrow at' p",
    nextWeek: "eeee 'at' p",
    other: 'P',
  },
  Ue = (t, e, n, a) => Le[t];
function A$1(t) {
  return (e, n) => {
    const a = n?.context ? String(n.context) : 'standalone';
    let s;
    if (a === 'formatting' && t.formattingValues) {
      const i = t.defaultFormattingWidth || t.defaultWidth,
        o = n?.width ? String(n.width) : i;
      s = t.formattingValues[o] || t.formattingValues[i];
    } else {
      const i = t.defaultWidth,
        o = n?.width ? String(n.width) : t.defaultWidth;
      s = t.values[o] || t.values[i];
    }
    const r = t.argumentCallback ? t.argumentCallback(e) : e;
    return s[r];
  };
}
const je = {
    narrow: ['B', 'A'],
    abbreviated: ['BC', 'AD'],
    wide: ['Before Christ', 'Anno Domini'],
  },
  Xe = {
    narrow: ['1', '2', '3', '4'],
    abbreviated: ['Q1', 'Q2', 'Q3', 'Q4'],
    wide: ['1st quarter', '2nd quarter', '3rd quarter', '4th quarter'],
  },
  Qe = {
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
  Ge$1 = {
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
  Re$1 = {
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
  Je = {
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
  Ve$2 = (t, e) => {
    const n = Number(t),
      a = n % 100;
    if (a > 20 || a < 10)
      switch (a % 10) {
        case 1:
          return n + 'st';
        case 2:
          return n + 'nd';
        case 3:
          return n + 'rd';
      }
    return n + 'th';
  },
  Ke$1 = {
    ordinalNumber: Ve$2,
    era: A$1({ values: je, defaultWidth: 'wide' }),
    quarter: A$1({
      values: Xe,
      defaultWidth: 'wide',
      argumentCallback: (t) => t - 1,
    }),
    month: A$1({ values: Qe, defaultWidth: 'wide' }),
    day: A$1({ values: Ge$1, defaultWidth: 'wide' }),
    dayPeriod: A$1({
      values: Re$1,
      defaultWidth: 'wide',
      formattingValues: Je,
      defaultFormattingWidth: 'wide',
    }),
  };
function F$1(t) {
  return (e, n = {}) => {
    const a = n.width,
      s = (a && t.matchPatterns[a]) || t.matchPatterns[t.defaultMatchWidth],
      r = e.match(s);
    if (!r) return null;
    const i = r[0],
      o = (a && t.parsePatterns[a]) || t.parsePatterns[t.defaultParseWidth],
      c = Array.isArray(o) ? tn(o, (h) => h.test(i)) : Ze(o, (h) => h.test(i));
    let u;
    (u = t.valueCallback ? t.valueCallback(c) : c),
      (u = n.valueCallback ? n.valueCallback(u) : u);
    const l = e.slice(i.length);
    return { value: u, rest: l };
  };
}
function Ze(t, e) {
  for (const n in t)
    if (Object.prototype.hasOwnProperty.call(t, n) && e(t[n])) return n;
}
function tn(t, e) {
  for (let n = 0; n < t.length; n++) if (e(t[n])) return n;
}
function en(t) {
  return (e, n = {}) => {
    const a = e.match(t.matchPattern);
    if (!a) return null;
    const s = a[0],
      r = e.match(t.parsePattern);
    if (!r) return null;
    let i = t.valueCallback ? t.valueCallback(r[0]) : r[0];
    i = n.valueCallback ? n.valueCallback(i) : i;
    const o = e.slice(s.length);
    return { value: i, rest: o };
  };
}
const nn = /^(\d+)(th|st|nd|rd)?/i,
  an = /\d+/i,
  sn = {
    narrow: /^(b|a)/i,
    abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
    wide: /^(before christ|before common era|anno domini|common era)/i,
  },
  rn = { any: [/^b/i, /^(a|c)/i] },
  on$1 = {
    narrow: /^[1234]/i,
    abbreviated: /^q[1234]/i,
    wide: /^[1234](th|st|nd|rd)? quarter/i,
  },
  cn = { any: [/1/i, /2/i, /3/i, /4/i] },
  un = {
    narrow: /^[jfmasond]/i,
    abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
    wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i,
  },
  dn = {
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
  ln = {
    narrow: /^[smtwf]/i,
    short: /^(su|mo|tu|we|th|fr|sa)/i,
    abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
    wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i,
  },
  hn$1 = {
    narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
    any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i],
  },
  fn$1 = {
    narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
    any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i,
  },
  mn$1 = {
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
  gn$1 = {
    ordinalNumber: en({
      matchPattern: nn,
      parsePattern: an,
      valueCallback: (t) => parseInt(t, 10),
    }),
    era: F$1({
      matchPatterns: sn,
      defaultMatchWidth: 'wide',
      parsePatterns: rn,
      defaultParseWidth: 'any',
    }),
    quarter: F$1({
      matchPatterns: on$1,
      defaultMatchWidth: 'wide',
      parsePatterns: cn,
      defaultParseWidth: 'any',
      valueCallback: (t) => t + 1,
    }),
    month: F$1({
      matchPatterns: un,
      defaultMatchWidth: 'wide',
      parsePatterns: dn,
      defaultParseWidth: 'any',
    }),
    day: F$1({
      matchPatterns: ln,
      defaultMatchWidth: 'wide',
      parsePatterns: hn$1,
      defaultParseWidth: 'any',
    }),
    dayPeriod: F$1({
      matchPatterns: fn$1,
      defaultMatchWidth: 'any',
      parsePatterns: mn$1,
      defaultParseWidth: 'any',
    }),
  },
  pn$1 = {
    code: 'en-US',
    formatDistance: He,
    formatLong: Be,
    formatRelative: Ue,
    localize: Ke$1,
    match: gn$1,
    options: { weekStartsOn: 0, firstWeekContainsDate: 1 },
  };
function yn$1(t) {
  const e = y(t);
  return nt(e, Ot(e)) + 1;
}
function kn$1(t) {
  const e = y(t),
    n = +E$1(e) - +at(e);
  return Math.round(n / j) + 1;
}
function Yt(t, e) {
  const n = y(t),
    a = n.getFullYear(),
    s = X(),
    r =
      e?.firstWeekContainsDate ??
      e?.locale?.options?.firstWeekContainsDate ??
      s.firstWeekContainsDate ??
      s.locale?.options?.firstWeekContainsDate ??
      1,
    i = S$1(t, 0);
  i.setFullYear(a + 1, 0, r), i.setHours(0, 0, 0, 0);
  const o = $$1(i, e),
    c = S$1(t, 0);
  c.setFullYear(a, 0, r), c.setHours(0, 0, 0, 0);
  const u = $$1(c, e);
  return n.getTime() >= o.getTime()
    ? a + 1
    : n.getTime() >= u.getTime()
      ? a
      : a - 1;
}
function wn$1(t, e) {
  const n = X(),
    a =
      e?.firstWeekContainsDate ??
      e?.locale?.options?.firstWeekContainsDate ??
      n.firstWeekContainsDate ??
      n.locale?.options?.firstWeekContainsDate ??
      1,
    s = Yt(t, e),
    r = S$1(t, 0);
  return r.setFullYear(s, 0, a), r.setHours(0, 0, 0, 0), $$1(r, e);
}
function bn$1(t, e) {
  const n = y(t),
    a = +$$1(n, e) - +wn$1(n, e);
  return Math.round(a / j) + 1;
}
function b$1(t, e) {
  const n = t < 0 ? '-' : '',
    a = Math.abs(t).toString().padStart(e, '0');
  return n + a;
}
const T$1 = {
    y(t, e) {
      const n = t.getFullYear(),
        a = n > 0 ? n : 1 - n;
      return b$1(e === 'yy' ? a % 100 : a, e.length);
    },
    M(t, e) {
      const n = t.getMonth();
      return e === 'M' ? String(n + 1) : b$1(n + 1, 2);
    },
    d(t, e) {
      return b$1(t.getDate(), e.length);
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
      return b$1(t.getHours() % 12 || 12, e.length);
    },
    H(t, e) {
      return b$1(t.getHours(), e.length);
    },
    m(t, e) {
      return b$1(t.getMinutes(), e.length);
    },
    s(t, e) {
      return b$1(t.getSeconds(), e.length);
    },
    S(t, e) {
      const n = e.length,
        a = t.getMilliseconds(),
        s = Math.trunc(a * Math.pow(10, n - 3));
      return b$1(s, e.length);
    },
  },
  O = {
    midnight: 'midnight',
    noon: 'noon',
    morning: 'morning',
    afternoon: 'afternoon',
    evening: 'evening',
    night: 'night',
  },
  Nt$1 = {
    G: function (t, e, n) {
      const a = t.getFullYear() > 0 ? 1 : 0;
      switch (e) {
        case 'G':
        case 'GG':
        case 'GGG':
          return n.era(a, { width: 'abbreviated' });
        case 'GGGGG':
          return n.era(a, { width: 'narrow' });
        case 'GGGG':
        default:
          return n.era(a, { width: 'wide' });
      }
    },
    y: function (t, e, n) {
      if (e === 'yo') {
        const a = t.getFullYear(),
          s = a > 0 ? a : 1 - a;
        return n.ordinalNumber(s, { unit: 'year' });
      }
      return T$1.y(t, e);
    },
    Y: function (t, e, n, a) {
      const s = Yt(t, a),
        r = s > 0 ? s : 1 - s;
      if (e === 'YY') {
        const i = r % 100;
        return b$1(i, 2);
      }
      return e === 'Yo'
        ? n.ordinalNumber(r, { unit: 'year' })
        : b$1(r, e.length);
    },
    R: function (t, e) {
      const n = $t(t);
      return b$1(n, e.length);
    },
    u: function (t, e) {
      const n = t.getFullYear();
      return b$1(n, e.length);
    },
    Q: function (t, e, n) {
      const a = Math.ceil((t.getMonth() + 1) / 3);
      switch (e) {
        case 'Q':
          return String(a);
        case 'QQ':
          return b$1(a, 2);
        case 'Qo':
          return n.ordinalNumber(a, { unit: 'quarter' });
        case 'QQQ':
          return n.quarter(a, { width: 'abbreviated', context: 'formatting' });
        case 'QQQQQ':
          return n.quarter(a, { width: 'narrow', context: 'formatting' });
        case 'QQQQ':
        default:
          return n.quarter(a, { width: 'wide', context: 'formatting' });
      }
    },
    q: function (t, e, n) {
      const a = Math.ceil((t.getMonth() + 1) / 3);
      switch (e) {
        case 'q':
          return String(a);
        case 'qq':
          return b$1(a, 2);
        case 'qo':
          return n.ordinalNumber(a, { unit: 'quarter' });
        case 'qqq':
          return n.quarter(a, { width: 'abbreviated', context: 'standalone' });
        case 'qqqqq':
          return n.quarter(a, { width: 'narrow', context: 'standalone' });
        case 'qqqq':
        default:
          return n.quarter(a, { width: 'wide', context: 'standalone' });
      }
    },
    M: function (t, e, n) {
      const a = t.getMonth();
      switch (e) {
        case 'M':
        case 'MM':
          return T$1.M(t, e);
        case 'Mo':
          return n.ordinalNumber(a + 1, { unit: 'month' });
        case 'MMM':
          return n.month(a, { width: 'abbreviated', context: 'formatting' });
        case 'MMMMM':
          return n.month(a, { width: 'narrow', context: 'formatting' });
        case 'MMMM':
        default:
          return n.month(a, { width: 'wide', context: 'formatting' });
      }
    },
    L: function (t, e, n) {
      const a = t.getMonth();
      switch (e) {
        case 'L':
          return String(a + 1);
        case 'LL':
          return b$1(a + 1, 2);
        case 'Lo':
          return n.ordinalNumber(a + 1, { unit: 'month' });
        case 'LLL':
          return n.month(a, { width: 'abbreviated', context: 'standalone' });
        case 'LLLLL':
          return n.month(a, { width: 'narrow', context: 'standalone' });
        case 'LLLL':
        default:
          return n.month(a, { width: 'wide', context: 'standalone' });
      }
    },
    w: function (t, e, n, a) {
      const s = bn$1(t, a);
      return e === 'wo'
        ? n.ordinalNumber(s, { unit: 'week' })
        : b$1(s, e.length);
    },
    I: function (t, e, n) {
      const a = kn$1(t);
      return e === 'Io'
        ? n.ordinalNumber(a, { unit: 'week' })
        : b$1(a, e.length);
    },
    d: function (t, e, n) {
      return e === 'do'
        ? n.ordinalNumber(t.getDate(), { unit: 'date' })
        : T$1.d(t, e);
    },
    D: function (t, e, n) {
      const a = yn$1(t);
      return e === 'Do'
        ? n.ordinalNumber(a, { unit: 'dayOfYear' })
        : b$1(a, e.length);
    },
    E: function (t, e, n) {
      const a = t.getDay();
      switch (e) {
        case 'E':
        case 'EE':
        case 'EEE':
          return n.day(a, { width: 'abbreviated', context: 'formatting' });
        case 'EEEEE':
          return n.day(a, { width: 'narrow', context: 'formatting' });
        case 'EEEEEE':
          return n.day(a, { width: 'short', context: 'formatting' });
        case 'EEEE':
        default:
          return n.day(a, { width: 'wide', context: 'formatting' });
      }
    },
    e: function (t, e, n, a) {
      const s = t.getDay(),
        r = (s - a.weekStartsOn + 8) % 7 || 7;
      switch (e) {
        case 'e':
          return String(r);
        case 'ee':
          return b$1(r, 2);
        case 'eo':
          return n.ordinalNumber(r, { unit: 'day' });
        case 'eee':
          return n.day(s, { width: 'abbreviated', context: 'formatting' });
        case 'eeeee':
          return n.day(s, { width: 'narrow', context: 'formatting' });
        case 'eeeeee':
          return n.day(s, { width: 'short', context: 'formatting' });
        case 'eeee':
        default:
          return n.day(s, { width: 'wide', context: 'formatting' });
      }
    },
    c: function (t, e, n, a) {
      const s = t.getDay(),
        r = (s - a.weekStartsOn + 8) % 7 || 7;
      switch (e) {
        case 'c':
          return String(r);
        case 'cc':
          return b$1(r, e.length);
        case 'co':
          return n.ordinalNumber(r, { unit: 'day' });
        case 'ccc':
          return n.day(s, { width: 'abbreviated', context: 'standalone' });
        case 'ccccc':
          return n.day(s, { width: 'narrow', context: 'standalone' });
        case 'cccccc':
          return n.day(s, { width: 'short', context: 'standalone' });
        case 'cccc':
        default:
          return n.day(s, { width: 'wide', context: 'standalone' });
      }
    },
    i: function (t, e, n) {
      const a = t.getDay(),
        s = a === 0 ? 7 : a;
      switch (e) {
        case 'i':
          return String(s);
        case 'ii':
          return b$1(s, e.length);
        case 'io':
          return n.ordinalNumber(s, { unit: 'day' });
        case 'iii':
          return n.day(a, { width: 'abbreviated', context: 'formatting' });
        case 'iiiii':
          return n.day(a, { width: 'narrow', context: 'formatting' });
        case 'iiiiii':
          return n.day(a, { width: 'short', context: 'formatting' });
        case 'iiii':
        default:
          return n.day(a, { width: 'wide', context: 'formatting' });
      }
    },
    a: function (t, e, n) {
      const a = t.getHours() / 12 >= 1 ? 'pm' : 'am';
      switch (e) {
        case 'a':
        case 'aa':
          return n.dayPeriod(a, {
            width: 'abbreviated',
            context: 'formatting',
          });
        case 'aaa':
          return n
            .dayPeriod(a, { width: 'abbreviated', context: 'formatting' })
            .toLowerCase();
        case 'aaaaa':
          return n.dayPeriod(a, { width: 'narrow', context: 'formatting' });
        case 'aaaa':
        default:
          return n.dayPeriod(a, { width: 'wide', context: 'formatting' });
      }
    },
    b: function (t, e, n) {
      const a = t.getHours();
      let s;
      switch (
        (a === 12
          ? (s = O.noon)
          : a === 0
            ? (s = O.midnight)
            : (s = a / 12 >= 1 ? 'pm' : 'am'),
        e)
      ) {
        case 'b':
        case 'bb':
          return n.dayPeriod(s, {
            width: 'abbreviated',
            context: 'formatting',
          });
        case 'bbb':
          return n
            .dayPeriod(s, { width: 'abbreviated', context: 'formatting' })
            .toLowerCase();
        case 'bbbbb':
          return n.dayPeriod(s, { width: 'narrow', context: 'formatting' });
        case 'bbbb':
        default:
          return n.dayPeriod(s, { width: 'wide', context: 'formatting' });
      }
    },
    B: function (t, e, n) {
      const a = t.getHours();
      let s;
      switch (
        (a >= 17
          ? (s = O.evening)
          : a >= 12
            ? (s = O.afternoon)
            : a >= 4
              ? (s = O.morning)
              : (s = O.night),
        e)
      ) {
        case 'B':
        case 'BB':
        case 'BBB':
          return n.dayPeriod(s, {
            width: 'abbreviated',
            context: 'formatting',
          });
        case 'BBBBB':
          return n.dayPeriod(s, { width: 'narrow', context: 'formatting' });
        case 'BBBB':
        default:
          return n.dayPeriod(s, { width: 'wide', context: 'formatting' });
      }
    },
    h: function (t, e, n) {
      if (e === 'ho') {
        let a = t.getHours() % 12;
        return a === 0 && (a = 12), n.ordinalNumber(a, { unit: 'hour' });
      }
      return T$1.h(t, e);
    },
    H: function (t, e, n) {
      return e === 'Ho'
        ? n.ordinalNumber(t.getHours(), { unit: 'hour' })
        : T$1.H(t, e);
    },
    K: function (t, e, n) {
      const a = t.getHours() % 12;
      return e === 'Ko'
        ? n.ordinalNumber(a, { unit: 'hour' })
        : b$1(a, e.length);
    },
    k: function (t, e, n) {
      let a = t.getHours();
      return (
        a === 0 && (a = 24),
        e === 'ko' ? n.ordinalNumber(a, { unit: 'hour' }) : b$1(a, e.length)
      );
    },
    m: function (t, e, n) {
      return e === 'mo'
        ? n.ordinalNumber(t.getMinutes(), { unit: 'minute' })
        : T$1.m(t, e);
    },
    s: function (t, e, n) {
      return e === 'so'
        ? n.ordinalNumber(t.getSeconds(), { unit: 'second' })
        : T$1.s(t, e);
    },
    S: function (t, e) {
      return T$1.S(t, e);
    },
    X: function (t, e, n) {
      const a = t.getTimezoneOffset();
      if (a === 0) return 'Z';
      switch (e) {
        case 'X':
          return Ht(a);
        case 'XXXX':
        case 'XX':
          return P$2(a);
        case 'XXXXX':
        case 'XXX':
        default:
          return P$2(a, ':');
      }
    },
    x: function (t, e, n) {
      const a = t.getTimezoneOffset();
      switch (e) {
        case 'x':
          return Ht(a);
        case 'xxxx':
        case 'xx':
          return P$2(a);
        case 'xxxxx':
        case 'xxx':
        default:
          return P$2(a, ':');
      }
    },
    O: function (t, e, n) {
      const a = t.getTimezoneOffset();
      switch (e) {
        case 'O':
        case 'OO':
        case 'OOO':
          return 'GMT' + zt(a, ':');
        case 'OOOO':
        default:
          return 'GMT' + P$2(a, ':');
      }
    },
    z: function (t, e, n) {
      const a = t.getTimezoneOffset();
      switch (e) {
        case 'z':
        case 'zz':
        case 'zzz':
          return 'GMT' + zt(a, ':');
        case 'zzzz':
        default:
          return 'GMT' + P$2(a, ':');
      }
    },
    t: function (t, e, n) {
      const a = Math.trunc(t.getTime() / 1e3);
      return b$1(a, e.length);
    },
    T: function (t, e, n) {
      const a = t.getTime();
      return b$1(a, e.length);
    },
  };
function zt(t, e = '') {
  const n = t > 0 ? '-' : '+',
    a = Math.abs(t),
    s = Math.trunc(a / 60),
    r = a % 60;
  return r === 0 ? n + String(s) : n + String(s) + e + b$1(r, 2);
}
function Ht(t, e) {
  return t % 60 === 0
    ? (t > 0 ? '-' : '+') + b$1(Math.abs(t) / 60, 2)
    : P$2(t, e);
}
function P$2(t, e = '') {
  const n = t > 0 ? '-' : '+',
    a = Math.abs(t),
    s = b$1(Math.trunc(a / 60), 2),
    r = b$1(a % 60, 2);
  return n + s + e + r;
}
const At = (t, e) => {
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
  Ft = (t, e) => {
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
  xn$1 = (t, e) => {
    const n = t.match(/(P+)(p+)?/) || [],
      a = n[1],
      s = n[2];
    if (!s) return At(t, e);
    let r;
    switch (a) {
      case 'P':
        r = e.dateTime({ width: 'short' });
        break;
      case 'PP':
        r = e.dateTime({ width: 'medium' });
        break;
      case 'PPP':
        r = e.dateTime({ width: 'long' });
        break;
      case 'PPPP':
      default:
        r = e.dateTime({ width: 'full' });
        break;
    }
    return r.replace('{{date}}', At(a, e)).replace('{{time}}', Ft(s, e));
  },
  _n = { p: Ft, P: xn$1 },
  vn$1 = /^D+$/,
  Sn$1 = /^Y+$/,
  Mn$1 = ['D', 'DD', 'YY', 'YYYY'];
function Wn$1(t) {
  return vn$1.test(t);
}
function Dn$1(t) {
  return Sn$1.test(t);
}
function $n$1(t, e, n) {
  const a = Tn$1(t, e, n);
  if ((console.warn(a), Mn$1.includes(t))) throw new RangeError(a);
}
function Tn$1(t, e, n) {
  const a = t[0] === 'Y' ? 'years' : 'days of the month';
  return `Use \`${t.toLowerCase()}\` instead of \`${t}\` (in \`${e}\`) for formatting ${a} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const Cn$1 = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,
  In$1 = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,
  Pn$1 = /^'([^]*?)'?$/,
  En$1 = /''/g,
  On$1 = /[a-zA-Z]/;
function G$2(t, e, n) {
  const a = X(),
    s = n?.locale ?? a.locale ?? pn$1,
    r =
      n?.firstWeekContainsDate ??
      n?.locale?.options?.firstWeekContainsDate ??
      a.firstWeekContainsDate ??
      a.locale?.options?.firstWeekContainsDate ??
      1,
    i =
      n?.weekStartsOn ??
      n?.locale?.options?.weekStartsOn ??
      a.weekStartsOn ??
      a.locale?.options?.weekStartsOn ??
      0,
    o = y(t);
  if (!We(o)) throw new RangeError('Invalid time value');
  let c = e
    .match(In$1)
    .map((l) => {
      const h = l[0];
      if (h === 'p' || h === 'P') {
        const d = _n[h];
        return d(l, s.formatLong);
      }
      return l;
    })
    .join('')
    .match(Cn$1)
    .map((l) => {
      if (l === "''") return { isToken: false, value: "'" };
      const h = l[0];
      if (h === "'") return { isToken: false, value: Yn$1(l) };
      if (Nt$1[h]) return { isToken: true, value: l };
      if (h.match(On$1))
        throw new RangeError(
          'Format string contains an unescaped latin alphabet character `' +
            h +
            '`',
        );
      return { isToken: false, value: l };
    });
  s.localize.preprocessor && (c = s.localize.preprocessor(o, c));
  const u = { firstWeekContainsDate: r, weekStartsOn: i, locale: s };
  return c
    .map((l) => {
      if (!l.isToken) return l.value;
      const h = l.value;
      ((!n?.useAdditionalWeekYearTokens && Dn$1(h)) ||
        (!n?.useAdditionalDayOfYearTokens && Wn$1(h))) &&
        $n$1(h, e, String(t));
      const d = Nt$1[h[0]];
      return d(o, h, s.localize, u);
    })
    .join('');
}
function Yn$1(t) {
  const e = t.match(Pn$1);
  return e ? e[1].replace(En$1, "'") : t;
}
function qt(t) {
  const e = y(t),
    n = e.getFullYear(),
    a = e.getMonth(),
    s = S$1(t, 0);
  return s.setFullYear(n, a + 1, 0), s.setHours(0, 0, 0, 0), s.getDate();
}
function Nn$1(t) {
  const e = y(t).getFullYear();
  return e % 400 === 0 || (e % 4 === 0 && e % 100 !== 0);
}
function Bt(t) {
  const e = y(t);
  return String(new Date(e)) === 'Invalid Date' ? NaN : Nn$1(e) ? 366 : 365;
}
function zn$1(t) {
  const e = at(t),
    n = +at(Tt(e, 60)) - +e;
  return Math.round(n / j);
}
function Y$2(t, e) {
  const n = y(t),
    a = y(e);
  return +n == +a;
}
function Hn$1(t) {
  const e = y(t);
  return e.setMinutes(0, 0, 0), e;
}
function An$1(t, e, n) {
  const a = $$1(t, n),
    s = $$1(e, n);
  return +a == +s;
}
function Fn(t, e) {
  const n = y(t),
    a = y(e);
  return n.getFullYear() === a.getFullYear() && n.getMonth() === a.getMonth();
}
function qn(t, e) {
  const n = H$3(t),
    a = H$3(e);
  return +n == +a;
}
function Bn(t, e) {
  const n = y(t),
    a = y(e);
  return n.getFullYear() === a.getFullYear();
}
const ut$2 = 8,
  Lt = 4,
  Ln$1 = 3,
  Ut = 7,
  Un = ut$2 + Lt;
function jt(t, e) {
  (t.open || t.type != 'summary') &&
    t.data?.forEach((n) => {
      (n.$x += e), jt(n, e);
    });
}
function dt$1(t, e, n, a) {
  const s = t.getSummaryId(e.id);
  if (s) {
    const r = t.byId(s),
      i = { xMin: 1 / 0, xMax: 0 };
    Xt(r, i, n, a), (r.$x = i.xMin), (r.$w = i.xMax - i.xMin), dt$1(t, r, n, a);
  }
}
function Xt(t, e, n, a) {
  const { lengthUnit: s, start: r } = n;
  t.data?.forEach((i) => {
    if (!i.unscheduled) {
      typeof i.$x > 'u' &&
        ((i.$x = Math.round(n.diff(i.start, r, s) * a)),
        (i.$w = Math.round(n.diff(i.end, i.start, s, true) * a)));
      const o = i.type === 'milestone' && i.$h ? i.$h / 2 : 0;
      e.xMin > i.$x && (e.xMin = i.$x + o);
      const c = i.$x + i.$w - o;
      e.xMax < c && (e.xMax = c);
    }
    i.type !== 'summary' && Xt(i, e, n, a);
  });
}
function lt(t, e) {
  let n;
  e && (n = e.filter((s) => s.parent == t.id));
  const a = { data: n, ...t };
  if (a.data?.length)
    a.data.forEach((s) => {
      if (s.unscheduled && !s.data) return;
      (e || (s.type != 'summary' && s.data)) &&
        (s.unscheduled && (s = { ...s, start: void 0, end: void 0 }),
        (s = lt(s, e))),
        s.start &&
          (!a.start || a.start > s.start) &&
          (a.start = new Date(s.start));
      const r = s.type === 'milestone' ? s.start : s.end;
      r && (!a.end || a.end < r) && (a.end = new Date(r));
    });
  else if (t.type === 'summary')
    throw Error(
      'Summary tasks must have start and end dates if they have no subtasks',
    );
  return a;
}
function jn(t, e, n, a, s, r) {
  return Qt(t, e, n, a, s, r, false), r && Qt(t, e, n, a, s, r, true), t;
}
function Qt(t, e, n, a, s, r, i) {
  const { start: o, end: c, lengthUnit: u, diff: l } = s,
    h = (i ? 'base_' : '') + 'start',
    d = (i ? 'base_' : '') + 'end',
    p = '$x' + (i ? '_base' : ''),
    m = '$y' + (i ? '_base' : ''),
    f = '$w' + (i ? '_base' : ''),
    k2 = '$h' + (i ? '_base' : ''),
    g = '$skip' + (i ? '_baseline' : '');
  let w = t[h],
    x2 = t[d];
  if (i && !w) {
    t[g] = true;
    return;
  }
  t[h] < o && (t[d] < o || Y$2(t[d], o))
    ? (w = x2 = o)
    : t[h] > c && (w = x2 = c),
    (t[p] = Math.round(l(w, o, u) * n)),
    (t[m] = i ? t.$y + t.$h + Lt : a * e + Ln$1),
    (t[f] = Math.round(l(x2, w, u, true) * n)),
    (t[k2] = i ? ut$2 : r ? a - Ut - Un : a - Ut),
    t.type === 'milestone' &&
      ((t[p] = t[p] - t.$h / 2),
      (t[f] = t.$h),
      i && ((t[m] = t.$y + ut$2), (t[f] = t[k2] = t.$h))),
    t.unscheduled && !i ? (t.$skip = true) : (t[g] = Y$2(w, x2));
}
class Xn extends ce$3 {
  _sort;
  constructor(e) {
    super(), this.parse(e, 0);
  }
  parse(e, n) {
    if (!e || !e.length) return;
    const a = e.map((s) => this.normalizeTask(s, e));
    super.parse(a, n), this._sort && this.sortBranch(this._sort, n);
  }
  getBranch(e) {
    const n = this._pool.get(e);
    return this._pool.get(n.parent || 0).data;
  }
  contains(e, n) {
    const a = this._pool.get(e).data;
    let s = false;
    if (a)
      for (let r = 0; r < a.length; r++) {
        if (a[r].id === n) {
          s = true;
          break;
        }
        if (a[r].data && ((s = this.contains(a[r].id, n)), s)) break;
      }
    return s;
  }
  getIndexById(e) {
    return this.getBranch(e).findIndex((n) => n.id === e);
  }
  add(e, n) {
    const a = this.normalizeTask(e);
    return super.add(a, n), a;
  }
  copy(e, n, a) {
    const s = this.add({ ...e, id: null, data: null, parent: n }, a);
    let r = [[e.id, s.id]];
    return (
      e.data?.forEach((i, o) => {
        const c = this.copy(i, s.id, o);
        r = r.concat(c);
      }),
      r
    );
  }
  normalizeTask(e, n) {
    const a = e.id || wt$1(),
      s = e.parent || 0,
      r = e.text || '',
      i = e.type || 'task',
      o = e.progress || 0,
      c = e.details || '',
      u = { ...e, id: a, text: r, parent: s, progress: o, type: i, details: c };
    if (u.type === 'summary' && !(u.start && u.end)) {
      const { start: l, end: h } = lt({ ...u }, n);
      (u.start = l), (u.end = h);
    }
    return u;
  }
  getSummaryId(e) {
    const n = this._pool.get(e);
    if (!n.parent) return null;
    const a = this._pool.get(n.parent);
    return a.type === 'summary' ? a.id : this.getSummaryId(a.id);
  }
  sort(e) {
    (this._sort = e), e && this.sortBranch(e, 0);
  }
  sortBranch(e, n) {
    const a = this._pool.get(n || 0).data;
    a &&
      (ye$1(a, e),
      a.forEach((s) => {
        this.sortBranch(e, s.id);
      }));
  }
  serialize() {
    const e = [],
      n = this._pool.get(0).data;
    return n && Gt(n, e), e;
  }
}
function Gt(t, e) {
  t.forEach((n) => {
    e.push(n), n.data && Gt(n.data, e);
  });
}
const ht$1 = {
    year: Ee$1,
    quarter: Pe,
    month: Pt,
    week: st,
    day: nt,
    hour: Te$1,
    minute: Ce$1,
  },
  C$1 = {
    year: { quarter: 4, month: 12, week: zn$1, day: Qn, hour: Gn },
    quarter: { month: 3, week: Rn$1, day: Rt$1, hour: Jn$1 },
    month: { week: Vn$1, day: Kn$1, hour: Zn },
    week: { day: 7, hour: 24 * 7 },
    day: { hour: 24 },
    hour: { minute: 60 },
  };
function Qn(t) {
  return t ? Bt(t) : 365;
}
function Gn(t) {
  return Bt(t) * 24;
}
function Rn$1(t) {
  const e = H$3(t),
    n = U$3(I$1(ot(t)), 1);
  return st(n, e);
}
function Rt$1(t) {
  if (t) {
    const e = H$3(t),
      n = ot(t);
    return nt(n, e) + 1;
  }
  return 91;
}
function Jn$1(t) {
  return Rt$1(t) * 24;
}
function Vn$1(t) {
  if (t) {
    const e = Et(t),
      n = U$3(I$1(it(t)), 1);
    return st(n, e);
  }
  return 5;
}
function Kn$1(t) {
  return t ? qt(t) : 30;
}
function Zn(t) {
  return qt(t) * 24;
}
function R$1(t, e, n) {
  const a = C$1[t][e];
  return a ? (typeof a == 'number' ? a : a(n)) : 1;
}
function ta(t, e) {
  return t === e || !!(C$1[t] && C$1[t][e]);
}
const J$2 = {
  year: ve$1,
  quarter: _e$1,
  month: et,
  week: Tt,
  day: U$3,
  hour: we$1,
  minute: xe$1,
};
function V$2(t) {
  return (e, n, a, s) =>
    !C$1[t][a] || typeof C$1[t][a] == 'number' || Kt(t, e, n)
      ? q$3(t, e, n, a, s)
      : ea(e, n, t, a, s);
}
function q$3(t, e, n, a, s) {
  const r = a || t;
  let i = n,
    o = e;
  if (
    (s && ((i = D$1(r, n)), (o = D$1(r, e)), o < e && (o = M$1(r)(o, 1))),
    t !== r)
  ) {
    const c = ht$1[r](o, i),
      u = R$1(t, r, n);
    return c / u;
  } else return ht$1[r](o, i);
}
function ea(t, e, n, a, s) {
  let r = 0;
  const i = D$1(n, e);
  if (e > i) {
    const c = J$2[n](i, 1);
    (r = q$3(n, c, e, a)), (e = c);
  }
  let o = 0;
  return (
    Kt(n, e, t) || ((o = q$3(n, D$1(n, t), e)), (e = J$2[n](e, o))),
    (o += r + q$3(n, t, e, a)),
    !o && s && (o = q$3(n, t, e, a, s)),
    o
  );
}
function M$1(t) {
  return J$2[t];
}
const Jt = {
  year: Ot,
  quarter: H$3,
  month: Et,
  week: (t) => $$1(t, { weekStartsOn: 1 }),
  day: I$1,
  hour: Hn$1,
};
function D$1(t, e) {
  const n = Jt[t];
  return n ? n(e) : new Date(e);
}
const na = {
    year: Oe$1,
    quarter: ot,
    month: it,
    week: (t) => Ne(t, { weekStartsOn: 1 }),
    day: It,
    hour: Ye,
  },
  Vt = {
    year: Bn,
    quarter: qn,
    month: Fn,
    week: (t, e) => An$1(t, e, { weekStartsOn: 1 }),
    day: Se$1,
  };
function Kt(t, e, n) {
  const a = Vt[t];
  return a ? a(e, n) : false;
}
const aa = {
    start: Jt,
    end: na,
    add: J$2,
    isSame: Vt,
    diff: ht$1,
    smallerCount: C$1,
  },
  Zt = (t) => (typeof t == 'function' ? t(/* @__PURE__ */ new Date()) : t);
function sa(t, e) {
  for (const n in e) {
    if (n === 'smallerCount') {
      const a = Object.keys(e[n])
        .sort((o, c) => W$2.indexOf(o) - W$2.indexOf(c))
        .shift();
      let s = W$2.indexOf(a);
      const r = e[n][a],
        i = Zt(r);
      for (let o = s - 1; o >= 0; o--) {
        const c = W$2[o],
          u = Zt(C$1[c][a]);
        if (i <= u) break;
        s = o;
      }
      W$2.splice(s, 0, t);
    }
    if (n === 'biggerCount') for (const a in e[n]) C$1[a][t] = e[n][a];
    else aa[n][t] = e[n];
  }
}
function N$1(t) {
  const e = /* @__PURE__ */ new Date();
  return t
    .map((n) => ({ item: n, len: M$1(n.unit)(e, 1) }))
    .sort((n, a) => (n.len < a.len ? -1 : 1))[0].item;
}
const W$2 = ['year', 'quarter', 'month', 'week', 'day', 'hour'],
  K$4 = {
    year: 'yyyy',
    quarter: 'QQQ',
    month: 'MMM',
    week: 'w',
    day: 'MMM d',
    hour: 'HH:mm',
  },
  ft$1 = 50,
  mt = 300;
function ra(t, e, n, a, s) {
  let r = t,
    i = e,
    o = false,
    c = false;
  s &&
    s.forEach((l) => {
      (!t || n) && (!r || l.start <= r) && ((r = l.start), (o = true));
      const h = l.type === 'milestone' ? l.start : l.end;
      (!e || n) && (!i || h >= i) && ((i = h), (c = true));
    });
  const u = M$1(a || 'day');
  return (
    r
      ? o && (r = u(r, -1))
      : i
        ? (r = u(i, -30))
        : (r = /* @__PURE__ */ new Date()),
    i ? c && (i = u(i, 1)) : (i = u(r, 30)),
    { _start: r, _end: i }
  );
}
function ia(t, e, n, a, s, r) {
  const i = N$1(r).unit,
    o = V$2(i),
    c = o(e, t, '', true),
    u = D$1(i, e);
  (t = D$1(i, t)), (e = u < e ? M$1(i)(u, 1) : u);
  const l = c * a,
    h = s * r.length,
    d = r.map((m) => {
      const f = [],
        k2 = M$1(m.unit);
      let g = D$1(m.unit, t);
      for (; g < e; ) {
        let w = k2(g, m.step);
        g < t && (g = t), w > e && (w = e);
        const x2 = o(w, g, '', true) * a,
          v2 =
            typeof m.format == 'function'
              ? m.format(g, w)
              : G$2(g, m.format, { firstWeekContainsDate: 4, weekStartsOn: 1 });
        let _2 = '';
        m.css && (_2 += typeof m.css == 'function' ? m.css(g) : m.css),
          f.push({ width: x2, value: v2, date: g, css: _2, unit: m.unit }),
          (g = w);
      }
      return { cells: f, add: k2, height: s };
    });
  let p = a;
  return (
    i !== n && (p = Math.round(p / R$1(i, n)) || 1),
    {
      rows: d,
      width: l,
      height: h,
      diff: o,
      start: t,
      end: e,
      lengthUnit: n,
      minUnit: i,
      lengthUnitWidth: p,
    }
  );
}
function oa(t, e, n) {
  const a = typeof t == 'boolean' ? {} : t,
    s = W$2.indexOf(N$1(e).unit);
  if ((typeof a.level > 'u' && (a.level = s), a.levels))
    a.levels.forEach((o) => {
      o.minCellWidth || (o.minCellWidth = Z$3(a.minCellWidth, ft$1)),
        o.maxCellWidth || (o.maxCellWidth = Z$3(a.maxCellWidth, mt));
    });
  else {
    const o = [],
      c = e.length || 1,
      u = Z$3(a.minCellWidth, ft$1),
      l = Z$3(a.maxCellWidth, mt);
    e.forEach((h) => {
      h.format && !K$4[h.unit] && (K$4[h.unit] = h.format);
    }),
      W$2.forEach((h, d) => {
        if (d === s) o.push({ minCellWidth: u, maxCellWidth: l, scales: e });
        else {
          const p = [];
          if (d)
            for (let m = c - 1; m > 0; m--) {
              const f = W$2[d - m];
              f && p.push({ unit: f, step: 1, format: K$4[f] });
            }
          p.push({ unit: h, step: 1, format: K$4[h] }),
            o.push({ minCellWidth: u, maxCellWidth: l, scales: p });
        }
      }),
      (a.levels = o);
  }
  a.levels[a.level] || (a.level = 0);
  const r = a.levels[a.level],
    i = Math.min(Math.max(n, r.minCellWidth), r.maxCellWidth);
  return { _zoom: a, scales: r.scales, cellWidth: i };
}
function ca(t, e, n, a, s, r, i) {
  t.level = n;
  let o;
  const c = a.scales || a,
    u = N$1(c).unit,
    l = ua(u, s);
  if (e === -1) {
    const p = R$1(u, s);
    o = i * p;
  } else {
    const p = R$1(N$1(r).unit, u);
    o = Math.round(i / p);
  }
  const h = a.minCellWidth ?? ft$1,
    d = a.maxCellWidth ?? mt;
  return {
    scales: c,
    cellWidth: Math.min(d, Math.max(h, o)),
    lengthUnit: l,
    zoom: t,
  };
}
function ua(t, e) {
  const n = W$2.indexOf(t),
    a = W$2.indexOf(e);
  return a >= n ? (t === 'hour' ? 'hour' : 'day') : W$2[a];
}
function Z$3(t, e) {
  return t ?? e;
}
const gt = 20,
  da = function (t, e, n, a, s) {
    const r = Math.round(a / 2) - 3;
    if (!e || !n || !e.$y || !n.$y || e.$skip || n.$skip) return (t.$p = ''), t;
    let i = false,
      o = false;
    switch (t.type) {
      case 'e2s':
        o = true;
        break;
      case 's2s':
        (i = true), (o = true);
        break;
      case 's2e':
        i = true;
        break;
    }
    const c = i ? e.$x : e.$x + e.$w,
      u = s ? e.$y - 7 : e.$y,
      l = o ? n.$x : n.$x + n.$w,
      h = s ? n.$y - 7 : n.$y;
    if (c !== l || u !== h) {
      const d = la(c, u + r, l, h + r, i, o, a / 2, s),
        p = ha(l, h + r, o);
      t.$p = `${d},${p}`;
    }
    return t;
  };
function la(t, e, n, a, s, r, i, o) {
  const c = gt * (s ? -1 : 1),
    u = gt * (r ? -1 : 1),
    l = t + c,
    h = n + u,
    d = [t, e, l, e, 0, 0, 0, 0, h, a, n, a],
    p = h - l;
  let m = a - e;
  const f = r === s;
  return (
    f ||
      (((h <= t + gt - 2 && r) || (h > t && !r)) &&
        (m = o ? m - i + 6 : m - i)),
    (f && r && l > h) || (f && !r && l < h)
      ? ((d[4] = d[2] + p), (d[5] = d[3]), (d[6] = d[4]), (d[7] = d[5] + m))
      : ((d[4] = d[2]), (d[5] = d[3] + m), (d[6] = d[4] + p), (d[7] = d[5])),
    d.join(',')
  );
}
function ha(t, e, n) {
  return n
    ? `${t - 5},${e - 3},${t - 5},${e + 3},${t},${e}`
    : `${t + 5},${e + 3},${t + 5},${e - 3},${t},${e}`;
}
const te$3 = ['start', 'end', 'duration'];
function ma(t, e) {
  const { type: n, unscheduled: a } = t;
  return a || n === 'summary'
    ? !te$3.includes(e)
    : n === 'milestone'
      ? !['end', 'duration'].includes(e)
      : true;
}
function ga(t, e) {
  return typeof e == 'function'
    ? e
    : te$3.includes(t)
      ? (typeof e == 'string' && (e = { type: e, config: {} }),
        e.config || (e.config = {}),
        e.type === 'datepicker' && (e.config.buttons = ['today']),
        (n, a) => (ma(n, a.id) ? e : null))
      : e;
}
function pa(t) {
  return !t || !t.length
    ? []
    : t.map((e) => {
        const n = e.align || 'left',
          a = e.id === 'add-task',
          s = !a && e.flexgrow ? e.flexgrow : null,
          r = s ? 1 : e.width || (a ? 50 : 120);
        let i = e.template;
        if (!i)
          switch (e.id) {
            case 'start':
              i = (c) => G$2(c, 'dd-MM-yyyy');
              break;
            case 'end':
              i = (c) => (c ? G$2(c, 'dd-MM-yyyy') : '-');
              break;
          }
        const o = e.editor && ga(e.id, e.editor);
        return {
          width: r,
          align: n,
          header: e.header,
          id: e.id,
          template: i,
          ...(s && { flexgrow: s }),
          cell: e.cell,
          resize: e.resize ?? true,
          sort: e.sort ?? !a,
          ...(o && { editor: o }),
          ...(e.options && { options: e.options }),
        };
      });
}
const ya = [
  { id: 'text', header: 'Task name', flexgrow: 1, sort: true },
  { id: 'start', header: 'Start date', align: 'center', sort: true },
  {
    id: 'duration',
    header: 'Duration',
    width: 100,
    align: 'center',
    sort: true,
  },
  {
    id: 'add-task',
    header: 'Add task',
    width: 50,
    align: 'center',
    sort: false,
    resize: false,
  },
];
function ka() {
  let t = true;
  return (t = false), t;
}
function B$2(t, e, n, a) {
  const { selected: s, tasks: r } = t.getState(),
    i = s.length,
    o = !i && e === 'add-task',
    c = ['edit-task', 'paste-task'],
    u = ['copy-task', 'cut-task'],
    l = [
      'copy-task',
      'cut-task',
      'delete-task',
      'indent-task:remove',
      'move-task:down',
    ],
    h = ['indent-task:add', 'move-task:down', 'move-task:up'],
    d = { 'indent-task:remove': 2 },
    p = { parent: h.includes(e), level: d[e] };
  if (((n = n || (i ? s[s.length - 1] : null)), !(!n && !o))) {
    if (
      (e !== 'paste-task' && (t._temp = null),
      c.includes(e) || o || s.length === 1)
    )
      ee$2(t, e, n, a);
    else if (i) {
      const m = u.includes(e) ? s : wa(s, r, p);
      l.includes(e) && m.reverse(), m.forEach((f) => ee$2(t, e, f, a));
    }
  }
}
function wa(t, e, n) {
  let a = t.map((s) => {
    const r = e.byId(s);
    return {
      id: s,
      level: r.$level,
      parent: r.parent,
      index: e.getIndexById(s),
    };
  });
  return (
    (n.parent || n.level) &&
      (a = a.filter(
        (s) => (n.level && s.level <= n.level) || !t.includes(s.parent),
      )),
    a.sort((s, r) => s.level - r.level || s.index - r.index),
    a.map((s) => s.id)
  );
}
function ee$2(t, e, n, a) {
  const s = t.exec ? t.exec : t.in.exec;
  let r = e.split(':')[0],
    i = e.split(':')[1],
    o = { id: n },
    c = {};
  if (r == 'copy-task' || r == 'cut-task') {
    t._temp || (t._temp = []), t._temp.push({ id: n, cut: r == 'cut-task' });
    return;
  } else if (r == 'paste-task') {
    t._temp &&
      t._temp.length &&
      (t._temp.forEach((u) => {
        s(u.cut ? 'move-task' : 'copy-task', {
          id: u.id,
          target: n,
          mode: 'after',
        });
      }),
      (t._temp = null));
    return;
  } else
    r === 'add-task'
      ? ((c = { task: { type: 'task', text: a('New Task') }, target: n }),
        (o = {}))
      : r === 'edit-task'
        ? (r = 'show-editor')
        : r === 'convert-task'
          ? ((r = 'update-task'), (c = { task: { type: i } }), (i = void 0))
          : r === 'indent-task' && (i = i === 'add');
  typeof i < 'u' && (c = { mode: i, ...c }), (o = { ...o, ...c }), s(r, o);
}
function ne$2(t, e) {
  return t.some((n) => (n.data ? ne$2(n.data, e) : n.id === e));
}
const ba = (t) => M$1(t),
  xa = (t) => V$2(t);
function ae$1(t, e, n) {
  se$3(t, e), t.base_start && se$3(t, e, true), tt(e, n);
}
function tt(t, e, n, a) {
  t.unscheduled || (n && _a(t, a), re$3(t, e)),
    t.base_start && re$3(t, e, true);
}
function se$3(t, e, n = false) {
  e.type = e.type || t.type;
  const [a, s, r] = ie$1(n);
  e.type !== 'milestone'
    ? ((t[s] && e[a]) || (e[a] = t[a]),
      e[a] && !(e[r] || e[s])
        ? ((e[s] = t[s] > e[a] ? t[s] : null), e[s] || (e[r] = 1))
        : e[s] && !(e[r] || e[a])
          ? ((e[a] = t[a] < e[s] ? t[a] : e[s]),
            e[a] === e[s] && ((e[r] = 1), delete e[s]))
          : e[r] && !(e[a] || e[s]) && (e[a] = t[a]))
    : (e[s] && delete e[s], t[s] && delete t[s]);
}
function re$3(t, e = 'day', n) {
  const [a, s, r] = ie$1(n);
  t.type === 'milestone'
    ? (t[r] = 0)
    : t[a] &&
      (t[r]
        ? t[s] || (t[s] = ba(e)(t[a], t[r]))
        : t[s]
          ? (t[r] = xa(e)(t[s], t[a]))
          : ((t[s] = t[a]), (t[r] = 0)));
}
function ie$1(t) {
  return t
    ? ['base_start', 'base_end', 'base_duration']
    : ['start', 'end', 'duration'];
}
function _a(t, e) {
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
class va extends de$2 {
  in;
  _router;
  constructor(e) {
    super({ writable: e, async: false }),
      (this._router = new le$2(
        super.setState.bind(this),
        [
          {
            in: ['tasks', 'start', 'end', 'scales', 'autoScale'],
            out: ['_start', '_end'],
            exec: (s) => {
              const {
                _end: r,
                _start: i,
                start: o,
                end: c,
                tasks: u,
                scales: l,
                autoScale: h,
              } = this.getState();
              if (!o || !c || h) {
                const d = N$1(l).unit,
                  p = ra(o, c, h, d, u);
                (p._end != r || p._start != i) && this.setState(p, s);
              } else this.setState({ _start: o, _end: c }, s);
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
            exec: (s) => {
              const r = this.getState();
              let { lengthUnit: i } = r;
              const {
                  _start: o,
                  _end: c,
                  cellWidth: u,
                  scaleHeight: l,
                  scales: h,
                } = r,
                d = N$1(h).unit;
              ta(d, i) || (i = d);
              const p = ia(o, c, i, u, l, h);
              this.setState({ _scales: p }, s);
            },
          },
          {
            in: ['_scales', 'tasks', 'cellHeight', 'baselines'],
            out: ['_tasks'],
            exec: (s) => {
              const {
                  cellWidth: r,
                  cellHeight: i,
                  tasks: o,
                  _scales: c,
                  baselines: u,
                } = this.getState(),
                l = o.toArray().map((h, d) => jn(h, d, r, i, c, u));
              this.setState({ _tasks: l }, s);
            },
          },
          {
            in: ['_tasks', 'links', 'cellHeight'],
            out: ['_links'],
            exec: (s) => {
              const {
                  tasks: r,
                  links: i,
                  cellHeight: o,
                  baselines: c,
                } = this.getState(),
                u = i
                  .map((l) => {
                    const h = r.byId(l.source),
                      d = r.byId(l.target);
                    return da(l, h, d, o, c);
                  })
                  .filter((l) => l !== null);
              this.setState({ _links: u }, s);
            },
          },
          {
            in: ['tasks', 'activeTask'],
            out: ['_activeTask'],
            exec: (s) => {
              const { tasks: r, activeTask: i } = this.getState();
              this.setState({ _activeTask: r.byId(i) || null }, s);
            },
          },
          {
            in: ['tasks', 'selected'],
            out: ['_selected'],
            exec: (s) => {
              const { tasks: r, selected: i } = this.getState(),
                o = i.map((c) => r.byId(c)).filter((c) => !!c);
              this.setState({ _selected: o }, s);
            },
          },
          {
            in: ['start', 'end'],
            out: ['cellWidth'],
            exec: (s) => {
              const { _cellWidth: r, cellWidth: i } = this.getState();
              r != i && this.setState({ cellWidth: r }, s);
            },
          },
          {
            in: ['markers', '_scales', 'cellWidth'],
            out: ['_markers'],
            exec: (s) => {
              const { markers: r, _scales: i, cellWidth: o } = this.getState(),
                { start: c, diff: u } = i,
                l = r.map((h) => ((h.left = u(h.start, c) * o), h));
              this.setState({ _markers: l }, s);
            },
          },
        ],
        {
          tasks: (s) => new Xn(s),
          links: (s) => new bt(s),
          columns: (s) => pa(s),
        },
      ));
    const n = (this.in = new he$1());
    n.on('show-editor', ({ id: s }) => {
      this.setStateAsync({ activeTask: s });
    }),
      n.on('select-task', ({ id: s, toggle: r, range: i, show: o }) => {
        const { selected: c, _tasks: u, activeTask: l } = this.getState();
        let h = false,
          d;
        if (c.length && (r || i)) {
          const m = [...c];
          if (i) {
            const f = m[m.length - 1],
              k2 = u.findIndex((_2) => _2.id == f),
              g = u.findIndex((_2) => _2.id == s),
              w = Math.min(k2, g),
              x2 = Math.max(k2, g) + 1,
              v2 = u.slice(w, x2).map((_2) => _2.id);
            k2 > g && v2.reverse(),
              v2.forEach((_2) => {
                m.includes(_2) || m.push(_2);
              });
          } else if (r) {
            const f = m.findIndex((k2) => k2 == s);
            f === -1 ? m.push(s) : ((h = true), m.splice(f, 1));
          }
          d = m;
        } else d = [s];
        const p = { selected: d };
        o && d.length && (p._scrollTask = { id: d[0], mode: o }),
          this.setStateAsync(p),
          !h && l && l != s && n.exec('show-editor', { id: s });
      }),
      n.on('delete-link', ({ id: s }) => {
        const { links: r } = this.getState();
        r.remove(s), this.setStateAsync({ links: r });
      }),
      n.on('update-link', (s) => {
        const { links: r } = this.getState(),
          { id: i, link: o } = s;
        r.update(i, o), this.setStateAsync({ links: r }), (s.link = r.byId(i));
      }),
      n.on('add-link', (s) => {
        const { link: r } = s,
          { links: i } = this.getState();
        !r.source ||
          !r.target ||
          (r.type || (r.type = 'e2s'),
          (r.id = r.id || wt$1()),
          i.add(r),
          this.setStateAsync({ links: i }),
          (s.id = r.id),
          (s.link = i.byId(r.id)));
      });
    let a = null;
    n.on('move-task', (s) => {
      const { tasks: r } = this.getState();
      let { mode: i, target: o } = s;
      const { id: c, inProgress: u } = s,
        l = r.byId(c);
      if (
        (typeof u > 'u'
          ? (s.source = l.parent)
          : (s.source = a = a ?? l.parent),
        u === false)
      ) {
        r.update(l.id, { $reorder: false }),
          this.setState({ tasks: r }),
          (a = null);
        return;
      }
      if (o === c || r.contains(c, o)) {
        s.skipProvider = true;
        return;
      }
      if (i === 'up' || i === 'down') {
        const h = r.getBranch(c);
        let d = r.getIndexById(c);
        if (i === 'up') {
          const p = l.parent === 0;
          if (d === 0 && p) {
            s.skipProvider = true;
            return;
          }
          (d -= 1), (i = 'before');
        } else if (i === 'down') {
          const p = d === h.length - 1,
            m = l.parent === 0;
          if (p && m) {
            s.skipProvider = true;
            return;
          }
          (d += 1), (i = 'after');
        }
        if (((o = (h[d] && h[d].id) || l.parent), o)) {
          const p = r.getBranch(o);
          let m = r.getIndexById(o),
            f = p[m];
          if (f.data) {
            if (i === 'before') {
              if (f.parent === l.parent) {
                for (; f.data; )
                  f.open || n.exec('open-task', { id: f.id, mode: true }),
                    (f = f.data[f.data.length - 1]);
                o = f.id;
              }
            } else if (i === 'after') {
              let w;
              f.parent === l.parent
                ? ((w = f), (f = f.data[0]), (o = f.id), (i = 'before'))
                : p.length - 1 !== m &&
                  ((w = f),
                  (m += 1),
                  (f = p[m]),
                  l.$level > f.$level && f.data
                    ? ((w = f), (f = f.data[0]), (o = f.id), (i = 'before'))
                    : (o = f.id)),
                w && !w.open && n.exec('open-task', { id: w.id, mode: true });
            }
          }
          const k2 = r.getSummaryId(l.id);
          r.move(c, i, o);
          const g = r.getSummaryId(c);
          k2 != g &&
            (k2 && this.resetSummaryDates(k2, 'move-task'),
            g && this.resetSummaryDates(g, 'move-task'));
        }
      } else {
        const h = r.byId(o);
        let d = h,
          p = false;
        for (; d.$level > l.$level; )
          (d = r.byId(d.parent)), d.id === c && (p = true);
        if (p) return;
        const m = r.getSummaryId(l.id);
        if ((r.move(c, i, o), i == 'child')) {
          let k2 = h;
          for (; k2.id !== 0 && !k2.open; )
            n.exec('open-task', { id: k2.id, mode: true }),
              (k2 = r.byId(k2.parent));
        }
        const f = r.getSummaryId(c);
        m != f &&
          (m && this.resetSummaryDates(m, 'move-task'),
          f && this.resetSummaryDates(f, 'move-task'));
      }
      u ? this.setState({ tasks: r }) : this.setStateAsync({ tasks: r }),
        (s.target = o),
        (s.mode = i);
    }),
      n.on('drag-task', (s) => {
        const { id: r, width: i, left: o, top: c, inProgress: u } = s,
          l = this.getState(),
          { tasks: h, _tasks: d, _selected: p, _scales: m, cellWidth: f } = l,
          k2 = { _tasks: d, _selected: p },
          g = h.byId(r);
        typeof i < 'u' && ((g.$w = i), dt$1(h, g, m, f)),
          typeof o < 'u' &&
            (g.type === 'summary' && jt(g, o - g.$x),
            (g.$x = o),
            dt$1(h, g, m, f)),
          typeof c < 'u' && ((g.$y = c + 4), (g.$reorder = u)),
          typeof i < 'u' && (g.$w = i),
          typeof o < 'u' && (g.$x = o),
          typeof c < 'u' && ((g.$y = c + 4), (g.$reorder = u)),
          this.setState(k2);
      }),
      n.on('update-task', (s) => {
        const { id: r, task: i, eventSource: o } = s;
        let c = s.diff;
        const { tasks: u, _scales: l, durationUnit: h } = this.getState(),
          d = u.byId(r);
        if (
          o === 'add-task' ||
          o === 'copy-task' ||
          o === 'move-task' ||
          o === 'update-task' ||
          o === 'delete-task'
        ) {
          ae$1(d, i, h), u.update(r, i);
          return;
        }
        const p = l.lengthUnit,
          m = M$1(p),
          f = V$2(p);
        if (
          (c &&
            (i.start && (i.start = m(i.start, c)),
            i.end && (i.end = m(i.end, c))),
          i.start && i.end)
        ) {
          if (
            (!Y$2(i.start, d.start) || !Y$2(i.end, d.end)) &&
            d.type === 'summary' &&
            (!i.type || i.type === 'summary') &&
            d.data?.length
          ) {
            if (!c && ((c = f(i.start, d.start)), f(i.end, d.end) !== c))
              return;
            this.moveSummaryKids(d, (g) => m(g, c), 'update-task');
          }
        } else if (
          d.type == 'summary' &&
          ((i.start && !i.end) || (i.end && !i.start) || i.duration)
        )
          return;
        ae$1(d, i, h),
          u.update(r, i),
          i.type === 'summary' &&
            d.type !== 'summary' &&
            this.resetSummaryDates(r, 'update-task');
        const k2 = u.getSummaryId(r);
        k2 && this.resetSummaryDates(k2, 'update-task'),
          this.setStateAsync({ tasks: u }),
          (s.task = u.byId(r));
      }),
      n.on('add-task', (s) => {
        const {
            tasks: r,
            _scales: i,
            baselines: o,
            unscheduledTasks: c,
            durationUnit: u,
          } = this.getState(),
          { target: l, mode: h, task: d, show: p } = s;
        d.unscheduled = c;
        let m = -1,
          f,
          k2;
        if (
          (l
            ? ((k2 = r.byId(l)),
              h == 'child'
                ? ((f = k2), (d.parent = f.id))
                : (k2.parent !== null &&
                    ((f = r.byId(k2.parent)), (d.parent = f.id)),
                  (m = r.getIndexById(l)),
                  h == 'after' && (m += 1)))
            : d.parent && (f = r.byId(d.parent)),
          !d.start)
        ) {
          if (f?.start) d.start = new Date(f.start.valueOf());
          else if (k2) d.start = new Date(k2.start.valueOf());
          else {
            const x2 = r.getBranch(0);
            let v2;
            if (x2?.length) {
              const _2 = x2[x2.length - 1];
              if (!_2.$skip) {
                const yt2 = new Date(_2.start.valueOf());
                i.start <= yt2 && (v2 = yt2);
              }
            }
            d.start = v2 || M$1(u)(i.start, 1);
          }
          (d.duration = 1),
            o && ((d.base_start = d.start), (d.base_duration = d.duration));
        }
        tt(d, u);
        const g = r.add(d, m);
        if (f)
          for (; f && f.id; )
            n.exec('open-task', { id: f.id, mode: true }),
              (f = r.byId(f.parent));
        s.id = g.id;
        const w = r.getSummaryId(g.id);
        w && this.resetSummaryDates(w, 'add-task'),
          this.setStateAsync({ tasks: r }),
          n.exec('select-task', { id: g.id, show: p || false }),
          (s.id = g.id),
          (s.task = g);
      }),
      n.on('delete-task', (s) => {
        const { id: r } = s,
          { tasks: i, links: o, selected: c } = this.getState();
        s.source = i.byId(r).parent;
        const u = i.getSummaryId(r),
          l = [r];
        i.eachChild((d) => l.push(d.id), r),
          o.filter((d) => !(l.includes(d.source) || l.includes(d.target)));
        const h = { tasks: i, links: o };
        c.includes(r) && (h.selected = c.filter((d) => d !== r)),
          i.remove(r),
          u && this.resetSummaryDates(u, 'delete-task'),
          this.setStateAsync(h);
      }),
      n.on('indent-task', ({ id: s, mode: r }) => {
        const { tasks: i } = this.getState();
        if (r) {
          const o = i.getBranch(s)[i.getIndexById(s) - 1];
          o && n.exec('move-task', { id: s, mode: 'child', target: o.id });
        } else {
          const o = i.byId(s),
            c = i.byId(o.parent);
          c &&
            c.parent !== null &&
            n.exec('move-task', { id: s, mode: 'after', target: o.parent });
        }
      }),
      n.on('copy-task', (s) => {
        const { id: r, target: i, mode: o, eventSource: c } = s;
        if (c === 'copy-task') return;
        const { tasks: u, links: l } = this.getState();
        if (u.contains(r, i)) {
          s.skipProvider = true;
          return;
        }
        const h = u.getSummaryId(r),
          d = u.getSummaryId(i);
        let p = u.getIndexById(i);
        o == 'before' && (p -= 1);
        const m = u.byId(r),
          f = u.copy(m, u.byId(i).parent, p + 1);
        (s.source = s.id),
          (s.id = f[0][1]),
          m.lazy && (s.lazy = true),
          h != d && d && this.resetSummaryDates(d, 'copy-task');
        let k2 = [];
        for (let g = 1; g < f.length; g++) {
          const [w, x2] = f[g];
          l.forEach((v2) => {
            if (v2.source === w) {
              const _2 = { ...v2 };
              delete _2.target, k2.push({ ..._2, source: x2 });
            } else if (v2.target === w) {
              const _2 = { ...v2 };
              delete _2.source, k2.push({ ..._2, target: x2 });
            }
          });
        }
        k2 = k2.reduce((g, w) => {
          const x2 = g.findIndex((v2) => v2.id === w.id);
          return x2 > -1 ? (g[x2] = { ...g[x2], ...w }) : g.push(w), g;
        }, []);
        for (let g = 1; g < f.length; g++) {
          const [w, x2] = f[g],
            v2 = u.byId(x2);
          n.exec('copy-task', {
            source: w,
            id: x2,
            lazy: !!v2.lazy,
            eventSource: 'copy-task',
            target: v2.parent,
            mode: 'child',
          });
        }
        k2.forEach((g) => {
          n.exec('add-link', {
            link: { source: g.source, target: g.target, type: g.type },
          });
        }),
          this.setStateAsync({ tasks: u });
      }),
      n.on('open-task', ({ id: s, mode: r }) => {
        const { tasks: i } = this.getState(),
          o = i.byId(s);
        o.lazy
          ? n.exec('request-data', { id: o.id })
          : (i.toArray().forEach((c) => (c.$y = 0)),
            i.update(s, { open: r }),
            this.setState({ tasks: i }));
      }),
      n.on('scroll-chart', ({ left: s, top: r }) => {
        if (!isNaN(s)) {
          const i = this.calcScaleDate(s);
          this.setState({ scrollLeft: s, _scaleDate: i });
        }
        isNaN(r) || this.setState({ scrollTop: r });
      }),
      n.on('render-data', (s) => {
        this.setState({ area: s });
      }),
      n.on('provide-data', (s) => {
        const { tasks: r, links: i } = this.getState(),
          o = r.byId(s.id);
        o.lazy ? ((o.lazy = false), (o.open = true)) : (o.data = []),
          r.parse(s.data.tasks, s.id),
          this.setStateAsync({
            tasks: r,
            links: new bt(i.map((c) => c).concat(s.data.links)),
          });
      }),
      n.on('zoom-scale', ({ dir: s, offset: r }) => {
        const {
            zoom: i,
            cellWidth: o,
            _cellWidth: c,
            scrollLeft: u,
          } = this.getState(),
          l = r + u,
          h = this.calcScaleDate(l);
        let d = o;
        s < 0 && (d = c || o);
        const p = d + s * 50,
          m = i.levels[i.level],
          f = s < 0 && o > m.maxCellWidth;
        if (p < m.minCellWidth || p > m.maxCellWidth || f) {
          if (!this.changeScale(i, s)) return;
        } else this.setState({ cellWidth: p, _cellWidth: p });
        const { _scales: k2, _start: g, cellWidth: w } = this.getState(),
          x2 = D$1(k2.minUnit, g),
          v2 = k2.diff(h, x2, 'hour');
        typeof r > 'u' && (r = w);
        let _2 = Math.round(v2 * w) - r;
        _2 < 0 && (_2 = 0),
          this.setState({ scrollLeft: _2, _scaleDate: h, _zoomOffset: r });
      }),
      n.on('expand-scale', ({ minWidth: s }) => {
        const {
            _start: r,
            _scales: i,
            start: o,
            end: c,
            _end: u,
            cellWidth: l,
            _scaleDate: h,
            _zoomOffset: d,
          } = this.getState(),
          p = M$1(i.minUnit);
        let m = i.width;
        if (o && c) {
          if (m < s && m) {
            const x2 = s / m;
            this.setState({ cellWidth: l * x2 });
          }
          return true;
        }
        let f = 0;
        for (; m < s; ) (m += l), f++;
        const k2 = f ? (c ? -f : -1) : 0,
          g = o || p(r, k2);
        let w = 0;
        if (h) {
          const x2 = i.diff(h, g, 'hour');
          w = Math.max(0, Math.round(x2 * l) - (d || 0));
        }
        this.setState({ _start: g, _end: c || p(u, f), scrollLeft: w });
      }),
      n.on('sort-tasks', ({ key: s, order: r, add: i }) => {
        const o = this.getState(),
          { tasks: c } = o;
        let u = o._sort;
        const l = { key: s, order: r };
        let h = u?.length || 0;
        h && i
          ? (u.forEach((d, p) => {
              d.key === s && (h = p);
            }),
            (u[h] = l))
          : (u = [l]),
          c.sort(u),
          this.setState({ _sort: u, tasks: c });
      }),
      n.on('hotkey', ({ key: s, event: r, eventSource: i }) => {
        switch (s) {
          case 'arrowup':
          case 'arrowdown': {
            const { selected: o, _tasks: c } = this.getState();
            r.preventDefault();
            const u = o.length;
            let l;
            if (
              (s === 'arrowup'
                ? (l = u ? this.getPrevRow(o[u - 1])?.id : c[c.length - 1]?.id)
                : (l = u ? this.getNextRow(o[u - 1])?.id : c[0]?.id),
              l)
            ) {
              const h = i === 'chart' ? 'xy' : true;
              this.in.exec('select-task', { id: l, show: h });
            }
            break;
          }
          case 'ctrl+c': {
            B$2(this, 'copy-task', null, null);
            break;
          }
          case 'ctrl+x': {
            B$2(this, 'cut-task', null, null);
            break;
          }
          case 'ctrl+v': {
            B$2(this, 'paste-task', null, null);
            break;
          }
          case 'ctrl+d':
          case 'backspace': {
            r.preventDefault(), B$2(this, 'delete-task', null, null);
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
      ka() &&
        ((e.unscheduledTasks = false), (e.baselines = false), (e.markers = [])),
      Array.isArray(e.tasks) && e.tasks.forEach((a) => tt(a, e.durationUnit)),
      this._router.init({
        _scrollTask: null,
        selected: [],
        markers: [],
        autoScale: true,
        durationUnit: 'day',
        ...n,
        ...e,
      }),
      e.zoom)
    ) {
      const a = oa(e.zoom, e.scales, e.cellWidth);
      this.setState({
        zoom: a._zoom,
        cellWidth: a.cellWidth,
        _cellWidth: a.cellWidth,
        scales: a.scales,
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
    const a = e.level + n,
      s = e.levels[a];
    if (s) {
      const { cellWidth: r, scales: i, _scales: o } = this.getState(),
        c = ca(e, n, a, s, o.lengthUnit, i, r);
      return (c._cellWidth = c.cellWidth), this.setState(c), true;
    }
    return false;
  }
  isScheduled(e) {
    return this.getState().unscheduledTasks
      ? e.some((n) => !n.unscheduled || (n.data && this.isScheduled(n.data)))
      : true;
  }
  resetSummaryDates(e, n) {
    const { tasks: a } = this.getState(),
      s = a.byId(e),
      r = s.data;
    if (r?.length && this.isScheduled(r)) {
      const i = lt({ ...s, start: void 0, end: void 0, duration: void 0 });
      if (!Y$2(s.start, i.start) || !Y$2(s.end, i.end)) {
        this.in.exec('update-task', { id: e, task: i, eventSource: n });
        const o = a.getSummaryId(e);
        o && this.resetSummaryDates(o, n);
      }
    }
  }
  moveSummaryKids(e, n, a) {
    const { tasks: s } = this.getState();
    e.data.forEach((r) => {
      const i = { ...s.byId(r.id), start: n(r.start) };
      i.type !== 'milestone' && (i.end = n(r.end)),
        delete i.id,
        this.in.exec('update-task', { id: r.id, task: i, eventSource: a }),
        r.data?.length && this.moveSummaryKids(r, n, a);
    });
  }
  calcScaleDate(e) {
    const { _scales: n, _start: a } = this.getState(),
      s = n.lengthUnit === 'day' ? n.lengthUnitWidth / 24 : n.lengthUnitWidth;
    return M$1('hour')(D$1(n.minUnit, a), Math.floor(e / s));
  }
  getNextRow(e) {
    const n = this.getState()._tasks,
      a = n.findIndex((s) => s.id == e);
    return n[a + 1];
  }
  getPrevRow(e) {
    const n = this.getState()._tasks,
      a = n.findIndex((s) => s.id == e);
    return n[a - 1];
  }
}
function Sa(t, e, n, a) {
  if (typeof document > 'u') return '';
  const s = document.createElement('canvas');
  {
    const r = Ma(s, t, e, 1, n);
    Wa(r, a, 0, t, 0, e);
  }
  return s.toDataURL();
}
function Ma(t, e, n, a, s) {
  t.setAttribute('width', (e * a).toString()),
    t.setAttribute('height', (n * a).toString());
  const r = t.getContext('2d');
  return r.translate(-0.5, -0.5), (r.strokeStyle = s), r;
}
function Wa(t, e, n, a, s, r) {
  t.beginPath(),
    t.moveTo(a, s),
    t.lineTo(a, r),
    e === 'full' && t.lineTo(n, r),
    t.stroke();
}
function pt(t) {
  return t.map((e) => {
    switch ((e.data && pt(e.data), e.id)) {
      case 'add-task:before':
      case 'move-task:up':
        e.check = (n, a) => !$a(n, a);
        break;
      case 'move-task:down':
        e.check = (n, a) => !Ta(n, a);
        break;
      case 'indent-task:add':
        e.check = (n, a) => Ca(n, a) !== n.parent;
        break;
      case 'indent-task:remove':
        e.check = (n) => !Da(n);
        break;
    }
    return e;
  });
}
function Da(t) {
  return t.parent === 0;
}
function $a(t, e) {
  return e[0]?.id === t.id;
}
function Ta(t, e) {
  return e[e.length - 1]?.id === t.id;
}
function Ca(t, e) {
  const n = e.findIndex((a) => a.id === t.id);
  return e[n - 1]?.id ?? t.parent;
}
const Ia = (t) => (e) => e.type !== t,
  Pa = pt([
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
        check: Ia(t.id),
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
  Ea = pt([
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
  Oa = [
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
      config: { value: true, text: 'Unschedule', textActive: 'Schedule' },
    },
    {
      key: 'progress',
      comp: 'slider',
      label: 'Progress',
      config: { min: 1, max: 100 },
    },
    { key: 'links', comp: 'links', label: '' },
  ],
  Ya = [
    { id: 'task', label: 'Task' },
    { id: 'summary', label: 'Summary task' },
    { id: 'milestone', label: 'Milestone' },
  ];
const store = createContext(null);
/* @__PURE__ */ new Date().valueOf();
function V$1(o, e) {
  if (Object.keys(o).length !== Object.keys(e).length) return false;
  for (const n in e) {
    const t = o[n],
      s = e[n];
    if (!b(t, s)) return false;
  }
  return true;
}
function b(o, e) {
  if (
    typeof o == 'number' ||
    typeof o == 'string' ||
    typeof o == 'boolean' ||
    o === null
  )
    return o === e;
  if (
    typeof o != typeof e ||
    ((o === null || e === null) && o !== e) ||
    (o instanceof Date && e instanceof Date && o.getTime() !== e.getTime())
  )
    return false;
  if (typeof o == 'object')
    if (Array.isArray(o) && Array.isArray(e)) {
      if (o.length !== e.length) return false;
      for (let n = o.length - 1; n >= 0; n--) if (!b(o[n], e[n])) return false;
      return true;
    } else return V$1(o, e);
  return o === e;
}
function R(o) {
  if (typeof o != 'object' || o === null) return o;
  if (o instanceof Date) return new Date(o);
  if (o instanceof Array) return o.map(R);
  const e = {};
  for (const n in o) e[n] = R(o[n]);
  return e;
}
var I = 2,
  W$1 = class W {
    constructor(o) {
      o && ((this._writable = o.writable), (this._async = o.async)),
        (this._values = {}),
        (this._state = {});
    }
    setState(o, e = 0) {
      const n = {};
      return this._wrapProperties(o, this._state, this._values, '', n, e), n;
    }
    getState() {
      return this._values;
    }
    getReactive() {
      return this._state;
    }
    _wrapProperties(o, e, n, t, s, i) {
      for (const a in o) {
        const r = e[a],
          c = n[a],
          l = o[a];
        if (
          r &&
          ((c === l && typeof l != 'object') ||
            (l instanceof Date &&
              c instanceof Date &&
              c.getTime() === l.getTime()))
        )
          continue;
        const d = t + (t ? '.' : '') + a;
        r
          ? (r.__parse(l, d, s, i) && (n[a] = l),
            i & I ? (s[d] = r.__trigger) : r.__trigger())
          : (l && l.__reactive
              ? (e[a] = this._wrapNested(l, l, d, s))
              : (e[a] = this._wrapWritable(l)),
            (n[a] = l)),
          (s[d] = s[d] || null);
      }
    }
    _wrapNested(o, e, n, t) {
      const s = this._wrapWritable(o);
      return (
        this._wrapProperties(o, s, e, n, t, 0),
        (s.__parse = (i, a, r, c) => (
          this._wrapProperties(i, s, e, a, r, c), false
        )),
        s
      );
    }
    _wrapWritable(o) {
      const e = [],
        n = function () {
          for (let t = 0; t < e.length; t++) e[t](o);
        };
      return {
        subscribe: (t) => (
          e.push(t),
          this._async ? setTimeout(t, 1, o) : t(o),
          () => {
            const s = e.indexOf(t);
            s >= 0 && e.splice(s, 1);
          }
        ),
        __trigger: () => {
          e.length && (this._async ? setTimeout(n, 1) : n());
        },
        __parse: function (t) {
          return (o = t), true;
        },
      };
    }
  },
  F = class {
    constructor(o, e, n, t) {
      typeof o == 'function'
        ? (this._setter = o)
        : (this._setter = o.setState.bind(o)),
        (this._routes = e),
        (this._parsers = n),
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
              s.in.forEach((r) => (a[r] = true)), this._sources.set(i, a);
            });
        }),
        this._routes.forEach((s) => {
          s.length = Math.max(...s.in.map((i) => T(i, this._sources, 1)));
        }),
        (this._bus = t);
    }
    init(o) {
      const e = {};
      for (const n in o)
        if (this._prev[n] !== o[n]) {
          const t = this._parsers[n];
          e[n] = t ? t(o[n]) : o[n];
        }
      (this._prev = this._prev ? { ...this._prev, ...o } : { ...o }),
        this.setState(e),
        this._bus && this._bus.exec('init-state', e);
    }
    setStateAsync(o) {
      const e = this._setter(o, I);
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
      const o = this._async;
      if (o) {
        (this._async = null), this._triggerUpdates(o.signals, []);
        for (const e in o.signals) {
          const n = o.signals[e];
          n && n();
        }
      }
    }
    setState(o, e = []) {
      const n = this._setter(o);
      return this._triggerUpdates(n, e), n;
    }
    _triggerUpdates(o, e) {
      const n = Object.keys(o),
        t = !e.length;
      e = e || [];
      for (let s = 0; s < n.length; s++) {
        const i = n[s],
          a = this._triggers.get(i);
        a &&
          a.forEach((r) => {
            e.indexOf(r) == -1 && e.push(r);
          });
      }
      t && this._execNext(e);
    }
    _execNext(o) {
      for (; o.length; ) {
        o.sort((n, t) => (n.length < t.length ? 1 : -1));
        const e = o[o.length - 1];
        o.splice(o.length - 1), e.exec(o);
      }
    }
  };
function T(o, e, n) {
  const t = e.get(o);
  if (!t) return n;
  const s = Object.keys(t).map((i) => T(i, e, n + 1));
  return Math.max(...s);
}
var U$2 = class U {
  constructor() {
    (this._nextHandler = null),
      (this._handlers = {}),
      (this._tag = /* @__PURE__ */ new WeakMap()),
      (this.exec = this.exec.bind(this));
  }
  on(o, e, n) {
    let t = this._handlers[o];
    t
      ? n && n.intercept
        ? t.unshift(e)
        : t.push(e)
      : (t = this._handlers[o] = [e]),
      n && n.tag && this._tag.set(e, n.tag);
  }
  intercept(o, e, n) {
    this.on(o, e, { ...n, intercept: true });
  }
  detach(o) {
    for (const e in this._handlers) {
      const n = this._handlers[e];
      for (let t = n.length - 1; t >= 0; t--)
        this._tag.get(n[t]) === o && n.splice(t, 1);
    }
  }
  async exec(o, e) {
    const n = this._handlers[o];
    if (n)
      for (let t = 0; t < n.length; t++) {
        const s = n[t](e);
        if (s === false || (s && s.then && (await s) === false)) return;
      }
    return this._nextHandler && (await this._nextHandler.exec(o, e)), e;
  }
  setNext(o) {
    return (this._nextHandler = o);
  }
};
function B$1(o) {
  return (e) => e[o];
}
function K$3(o) {
  return (e, n) => (e[o] = n);
}
function S(o, e) {
  return (e.getter || B$1(e.id))(o);
}
function H$2(o, e, n) {
  return (e.setter || K$3(e.id))(o, n);
}
function D(o, e) {
  const n = document.createElement('a');
  (n.href = URL.createObjectURL(o)),
    (n.download = e),
    document.body.appendChild(n),
    n.click(),
    document.body.removeChild(n);
}
function v(o, e) {
  let n = S(o, e) ?? '';
  return (
    e.template && (n = e.template(n, o, e)),
    e.optionsMap &&
      (Array.isArray(n)
        ? (n = n.map((t) => e.optionsMap.get(t)))
        : (n = e.optionsMap.get(n))),
    typeof n > 'u' ? '' : n + ''
  );
}
function q$2(o, e) {
  const n = /\n|"|;|,/;
  let t = '';
  const s =
      e.rows ||
      `
`,
    i = e.cols || '	',
    a = o._columns,
    r = o.flatData;
  e.header !== false && a[0].header && (t = M('header', a, t, i, s));
  for (let c = 0; c < r.length; c++) {
    const l = [];
    for (let d = 0; d < a.length; d++) {
      let h = v(r[c], a[d]);
      n.test(h) && (h = '"' + h.replace(/"/g, '""') + '"'), l.push(h);
    }
    t += (t ? s : '') + l.join(i);
  }
  return e.footer !== false && a[0].footer && (t = M('footer', a, t, i, s)), t;
}
function M(o, e, n, t, s) {
  const i = /\n|"|;|,/;
  for (let a = 0; a < e[0][o].length; a++) {
    const r = [];
    for (let c = 0; c < e.length; c++) {
      let l = (e[c][o][a].text || '') + '';
      i.test(l) && (l = '"' + l.replace(/"/g, '""') + '"'), r.push(l);
    }
    n += (n ? s : '') + r.join(t);
  }
  return n;
}
function G$1(o, e, n) {
  const t = [],
    s = [],
    i = [];
  let a = [];
  const r = o._columns,
    c = o.flatData,
    l = o._sizes;
  for (const h of r) i.push({ width: h.flexgrow ? l.columnWidth : h.width });
  let d = 0;
  e.header !== false &&
    r[0].header &&
    (P$1('header', r, t, s, d, e, n),
    (a = a.concat(l.headerRowHeights.map((h) => ({ height: h })))),
    (d += r[0].header.length));
  for (let h = 0; h < c.length; h++) {
    const u = [];
    for (let f = 0; f < r.length; f++) {
      const g = c[h],
        p = r[f],
        w = S(g, p) ?? '';
      let m = v(g, p),
        x2;
      e.cellStyle && (x2 = e.cellStyle(w, g, p)),
        e.cellTemplate && (m = e.cellTemplate(w, g, p) ?? m);
      const _2 = z(m, 2, x2, n);
      u.push(_2);
    }
    t.push(u), a.push({ height: l.rowHeight });
  }
  return (
    (d += c.length),
    e.footer !== false &&
      r[0].footer &&
      (P$1('footer', r, t, s, d, e, n),
      (a = a.concat(l.footerRowHeights.map((h) => ({ height: h }))))),
    { cells: t, merged: s, rowSizes: a, colSizes: i, styles: n }
  );
}
function P$1(o, e, n, t, s, i, a) {
  for (let r = 0; r < e[0][o].length; r++) {
    const c = [];
    for (let l = 0; l < e.length; l++) {
      const d = e[l][o][r],
        h = d.colspan ? d.colspan - 1 : 0,
        u = d.rowspan ? d.rowspan - 1 : 0;
      (h || u) &&
        t.push({
          from: { row: r + s, column: l },
          to: { row: r + s + u, column: l + h },
        });
      let f = d.text ?? '',
        g;
      i.headerCellStyle && (g = i.headerCellStyle(f, d, e[l], o)),
        i.headerCellTemplate && (f = i.headerCellTemplate(f, d, e[l], o) ?? f);
      let p;
      o == 'header'
        ? r == e[0][o].length - 1
          ? (p = 1)
          : (p = 0)
        : r
          ? (p = 4)
          : (p = 3);
      const w = z(f, p, g, a);
      c.push(w);
    }
    n.push(c);
  }
}
function z(o, e, n, t) {
  let s = e;
  if (
    (o &&
      o instanceof Date &&
      ((o = Q$1(o)), (n = n || {}), (n.format = n.format || 'dd/mm/yyyy')),
    n)
  ) {
    n = { ...t[e], ...n };
    const i = t.findIndex((a) => b(a, n));
    i < 0 ? (t.push(n), (s = t.length - 1)) : (s = i);
  }
  return { v: o + '', s };
}
function J$1(o) {
  const e = {
      material: '#000000',
      willow: '#000000',
      'willow-dark': '#ffffff',
    },
    n = { material: 'none', willow: 'none', 'willow-dark': '#2a2b2d' },
    t = { material: '#fafafb', willow: '#f2f3f7', 'willow-dark': '#20262b' },
    s = {
      material: '0.5px solid #dfdfdf',
      willow: '0.5px solid #e6e6e6',
      'willow-dark': '0.5px solid #384047',
    },
    i = { material: '#dfdfdf', willow: '#e6e6e6', 'willow-dark': '#384047' },
    a = e[o],
    r = '0.5px solid ' + i[o],
    c = { verticalAlign: 'center', align: 'left' },
    l = {
      fontWeight: 'bold',
      color: a,
      background: t[o],
      ...c,
      borderBottom: r,
      borderRight: r,
    };
  return {
    cell: {
      color: a,
      background: n[o],
      borderBottom: s[o],
      borderRight: s[o],
      ...c,
    },
    header: { ...l },
    footer: { ...l },
  };
}
function Q$1(o) {
  return o
    ? 25569 + (o.getTime() - o.getTimezoneOffset() * 6e4) / (86400 * 1e3)
    : null;
}
const Y$1 = 'portrait',
  Z$2 = 100,
  ee$1 = 'a4',
  te$2 = {
    a3: { width: 11.7, height: 16.5 },
    a4: { width: 8.27, height: 11.7 },
    letter: { width: 8.5, height: 11 },
  };
function se$2(o, e) {
  const n = [];
  let t = [],
    s = 0;
  const i = o.filter((r) => !r.hidden),
    a = ie(e);
  return (
    i.forEach((r, c) => {
      s + r.width <= a
        ? ((s += r.width), t.push(r))
        : (t.length && n.push(t), (t = [r]), (s = r.width)),
        c === i.length - 1 && t.length && n.push(t);
    }),
    n
  );
}
function ne$1(o, e, n) {
  const t = [];
  return (
    o.forEach((s, i) => {
      const a = s[e];
      for (let r = 0; r < n.length; r++) {
        t[r] || (t[r] = []);
        const c = { ...a[r] };
        if (t[r][i] !== null) {
          if (!i && !c.rowspan && !c.colspan) {
            let l = 1,
              d = o[i + l][e][r],
              h = c.width;
            for (; !d.rowspan && !d.colspan; )
              l++, (d = o[i + l][e][r]), (h += d.width);
            (c.colspan = l), (c.width = h), (c.height = n[r]);
          }
          if ((t[r].push(c), !c.collapsed && c.colspan > 1)) {
            let l = c.colspan - 1;
            if (c.colspan + i > o.length) {
              const d = c.colspan - (c.colspan + i - o.length);
              (c.colspan = d),
                (c.width = o
                  .slice(i, i + l + 1)
                  .reduce((h, u) => h + u.width, 0)),
                d > 1 && (l = d - 1);
            }
            for (let d = 0; d < l; d++) t[r].push(null);
          }
          if (c.rowspan > 1) {
            const l = c.rowspan;
            for (let d = 1; d < l; d++)
              t[r + d] || (t[r + d] = []), t[r + d].push(null);
          }
        }
      }
      if (s.collapsed)
        for (let r = 0; r < t.length; r++) {
          const c = t[r],
            l = c[i];
          if (l && l.collapsed) {
            if (((c[i] = null), !r)) break;
          } else {
            const d = l || c.findLast((h) => h?.colspan >= 1);
            d && ((d.colspan = d.colspan - 1), (d.width = d.width - s.width));
          }
        }
    }),
    t.map((s) => s.filter((i) => i && i.colspan !== 0))
  );
}
function ie(o) {
  const { mode: e, ppi: n, paper: t } = o,
    { width: s, height: i } = te$2[t];
  return oe$1(e === 'portrait' ? s : i, n);
}
function oe$1(o, e) {
  return o * e;
}
function re$2(o = {}) {
  const { mode: e, ppi: n, paper: t } = o;
  return { mode: e || Y$1, ppi: n || Z$2, paper: t || ee$1 };
}
function ae(o, e) {
  return o.flexgrow
    ? `min-width:${e}px;width:auto`
    : `width:${o.width}px; max-width:${o.width}px; height:${o.height}px`;
}
function le$1(o, e, n) {
  let t = o[n.id];
  if (n.filter.type === 'richselect' && t) {
    const s =
      n.filter.config?.options || e.find(({ id: i }) => i == n.id).options;
    s && (t = s.find(({ id: i }) => i == t).label);
  }
  return t ?? '';
}
const $ = ['resize-column', 'hide-column', 'update-cell'],
  ce$2 = ['delete-row', 'update-row', 'update-cell'],
  de$1 = ['move-item'],
  he2 = ['resize-column', 'move-item'];
class ue {
  undo = [];
  redo = [];
  progress = {};
  in;
  getState;
  setState;
  _previousValues = {};
  constructor(e, n, t) {
    (this.in = e),
      (this.getState = n),
      (this.setState = t),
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
            { data: t } = this.getPrev(),
            s = t.findIndex((i) => i.id == n);
          return {
            action: 'add-row',
            data: {
              id: n,
              row: t[s],
              before: s < t.length - 1 ? t[s + 1].id : void 0,
            },
            source: { action: 'delete-row', data: e },
          };
        },
      },
      'update-cell': {
        handler: (e) => {
          const { id: n, column: t } = e,
            s = this.getRow(n),
            i = this.getColumn(t),
            a = S(s, i);
          return b(a, e.value)
            ? null
            : {
                action: 'update-cell',
                data: { id: n, column: t, value: a },
                source: { action: 'update-cell', data: e },
              };
        },
      },
      'update-row': {
        handler: (e) => {
          const { id: n } = e,
            t = this.getRow(n);
          return {
            action: 'update-row',
            data: { id: n, row: t },
            source: { action: 'update-row', data: e },
          };
        },
      },
      'resize-column': {
        handler: (e) => {
          const { id: n, width: t } = e,
            s = this.getColumn(n),
            { _sizes: i } = this.getState();
          return {
            action: 'resize-column',
            data: { id: n, width: s.width ?? i.columnWidth },
            source: { action: 'resize-column', data: { id: n, width: t } },
          };
        },
      },
      'hide-column': {
        handler: (e) => {
          const { id: n } = e,
            t = this.getColumn(n);
          return {
            action: 'hide-column',
            data: { id: n, mode: t.hidden },
            source: { action: 'hide-column', data: e },
          };
        },
      },
      'collapse-column': {
        handler: (e) => {
          const { id: n, row: t, mode: s } = e;
          return {
            action: 'collapse-column',
            data: { id: n, row: t, mode: typeof s == 'boolean' ? !s : s },
            source: { action: 'collapse-column', data: e },
          };
        },
      },
      'move-item': {
        handler: (e) => {
          const { id: n, target: t, mode: s } = e,
            { flatData: i } = this.getPrev(),
            a = i.findIndex((r) => r.id == n);
          return {
            action: 'move-item',
            data: {
              id: n,
              target: i[a + (a ? -1 : 1)].id,
              mode: a ? 'after' : 'before',
            },
            source: {
              action: 'move-item',
              data: { id: n, target: t, mode: s },
            },
          };
        },
      },
      'open-row': {
        handler: (e) => {
          const { id: n, nested: t } = e;
          return {
            action: 'close-row',
            data: { id: n, nested: t },
            source: { action: 'open-row', data: e },
          };
        },
      },
      'close-row': {
        handler: (e) => {
          const { id: n, nested: t } = e;
          return {
            action: 'open-row',
            data: { id: n, nested: t },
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
      this.in.intercept(n, (t) => {
        if (
          !(t.eventSource === 'undo' || t.eventSource === 'redo' || t.skipUndo)
        ) {
          if (he2.includes(n)) {
            ((t.inProgress && !this.progress[n]) ||
              typeof t.inProgress != 'boolean') &&
              (de$1.includes(n) && this.setPrev('flatData'),
              $.includes(n) && this.setPrev('columns')),
              (this.progress[n] = t.inProgress);
            return;
          }
          ce$2.includes(n) && this.setPrev('data'),
            $.includes(n) && this.setPrev('columns');
        }
      }),
        this.in.on(n, (t) => {
          if (
            t.eventSource === 'undo' ||
            t.eventSource === 'redo' ||
            t.skipUndo ||
            t.inProgress
          )
            return;
          const s = e[n].handler(t);
          s && this.addToHistory(s);
        });
  }
  setPrev(e) {
    this._previousValues[e] = R(this.getState()[e]);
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
      : n.find((t) => t.id == e);
  }
  getTreeRow(e, n) {
    for (let t = 0; t < e.length; t++) {
      if (e[t].id == n) return e[t];
      if (e[t].data) {
        const s = this.getTreeRow(e[t].data, n);
        if (s) return s;
      }
    }
    return null;
  }
  getColumn(e) {
    const { columns: n } = this.getPrev();
    return n.find((t) => t.id == e);
  }
}
function A() {
  let o = true;
  return (o = false), o;
}
function N(o, e) {
  return typeof o > 'u' || o === null
    ? -1
    : typeof e > 'u' || e === null
      ? 1
      : o === e
        ? 0
        : o > e
          ? 1
          : -1;
}
function ge(o, e) {
  return -N(o, e);
}
function pe$1(o, e) {
  const n = o === 'asc' ? N : ge;
  return function (t, s) {
    return n(S(t, e), S(s, e));
  };
}
function we(o, e) {
  if (!o || !o.length) return;
  const n = o.map((t) =>
    pe$1(
      t.order,
      e.find((s) => s.id == t.key),
    ),
  );
  return o.length === 1
    ? n[0]
    : function (t, s) {
        for (let i = 0; i < n.length; i++) {
          const a = n[i](t, s);
          if (a !== 0) return a;
        }
        return 0;
      };
}
const k$1 = 28,
  me$1 = 20;
function xe() {
  if (typeof document > 'u') return 'willow';
  const o = document.querySelector('[class^="wx"][class$="theme"]');
  return o ? o.className.substring(3, o.className.length - 6) : 'willow';
}
function C(o, e, n, t, s) {
  const i = document.createElement('div'),
    a = document.createElement('div'),
    r = document.body;
  s = s ? `${s}px` : 'auto';
  let c, l;
  (a.className = e),
    i.classList.add(`wx-${n}-theme`),
    (i.style.cssText = `height:auto;position:absolute;top:0px;left:100px;overflow:hidden;width=${s};white-space:nowrap;`),
    i.appendChild(a),
    r.appendChild(i),
    typeof o != 'object' && (o = [o]);
  for (let d = 0; d < o.length; d++) {
    a.innerText = o[d] + '';
    const h = i.getBoundingClientRect(),
      u = Math.ceil(h.width) + (t && t.length ? t[d] : 0),
      f = Math.ceil(h.height);
    (c = Math.max(c || 0, u)), (l = Math.max(l || 0, f));
  }
  return i.remove(), { width: c, height: l };
}
function L(o, e, n, t, s) {
  const i = [];
  for (let a = 0; a < o.length; a++) {
    const r = o[a][e],
      c = r.length;
    for (let l = 0; l < c; l++) {
      const { text: d, vertical: h, collapsed: u, rowspan: f, css: g } = r[l];
      if (!d) {
        i[l] = Math.max(i[l] || 0, t);
        continue;
      }
      let p = 0;
      if (h && !u) {
        let w = `wx-measure-cell-${e}`;
        if (
          ((w += g ? ` ${g}` : ''),
          (p = C(d, w, s).width),
          (f > 1 || !r[l + 1]) && n > l + 1)
        ) {
          const m = f || n - l,
            x2 = i.slice(l, l + m).reduce((_2, y2) => _2 + y2, 0);
          if (x2 < p) {
            const _2 = Math.ceil((p - x2) / m);
            for (let y2 = l; y2 < l + m; y2++) i[y2] = (i[y2] || t) + _2;
          }
          continue;
        }
      }
      i[l] = Math.max(i[l] || t, p);
    }
  }
  return i;
}
function ye(o, e, n) {
  const t = [],
    s = [];
  let i = 'wx-measure-cell-body';
  i += o.css ? ` ${o.css}` : '';
  for (let a = 0; a < e.length; a++) {
    const r = e[a],
      c = v(r, o);
    c &&
      (t.push(c),
      o.treetoggle
        ? s.push(
            e[a].$level * k$1 +
              (e[a].$count ? k$1 : 0) +
              (o.draggable ? k$1 : 0),
          )
        : o.draggable && s.push(k$1));
  }
  return C(t, i, n, s).width;
}
function _e(o, e) {
  const n = 'wx-measure-cell-header',
    t = o.sort ? me$1 : 0;
  let s = o.header;
  if (typeof s == 'string') return C(s, n, e).width + t;
  let i;
  Array.isArray(s) || (s = [s]);
  for (let a = 0; a < s.length; a++) {
    const r = s[a],
      c = typeof r == 'string' ? r : r.text,
      l = n + (typeof r == 'string' ? '' : ` ${r.css}`);
    let d = C(c, l, e).width;
    a === s.length - 1 && (d += t), (i = Math.max(i || 0, d));
  }
  return i;
}
const Se = {
  text: (o, e) => (o ? o.toLowerCase().indexOf(e.toLowerCase()) !== -1 : !e),
  richselect: (o, e) => (typeof e != 'number' && !e ? true : o == e),
};
function be(o) {
  return Se[o];
}
class ve extends W$1 {
  in;
  _router;
  _branches;
  _xlsxWorker;
  _historyManager;
  constructor(e) {
    super({ writable: e, async: false });
    const n = {
      rowHeight: 37,
      columnWidth: 160,
      headerHeight: 36,
      footerHeight: 36,
    };
    this._router = new F(
      super.setState.bind(this),
      [
        {
          in: ['columns', 'sizes', '_skin'],
          out: ['_columns', '_sizes'],
          exec: (s) => {
            const { columns: i, sizes: a, _skin: r } = this.getState(),
              c = this.copyColumns(i),
              l = c.reduce((u, f) => Math.max(f.header.length, u), 0),
              d = c.reduce((u, f) => Math.max(f.footer.length, u), 0);
            c.forEach(this.setCollapsibleColumns);
            const h = this.normalizeSizes(c, a, l, d, r);
            c.forEach((u, f) => {
              this.normalizeColumns(c, f, 'header', l, h),
                this.normalizeColumns(c, f, 'footer', d, h);
            }),
              this.setState({ _columns: c, _sizes: h }, s);
          },
        },
        {
          in: ['data', 'tree', '_filterIds'],
          out: ['flatData'],
          exec: (s) => {
            const { data: i, tree: a, _filterIds: r } = this.getState(),
              c = a
                ? this.flattenRows(i, [], r)
                : i.filter((l) => !r || r.includes(l.id));
            this.setState({ flatData: c }, s);
          },
        },
      ],
      { sizes: (s) => ({ ...n, ...s }) },
    );
    const t = (this.in = new U$2());
    t.on('close-editor', ({ ignore: s }) => {
      const { editor: i } = this.getState();
      i && (s || t.exec('update-cell', i), this.setState({ editor: null }));
    }),
      t.on('open-editor', ({ id: s, column: i }) => {
        let a = this.getState().editor;
        a && t.exec('close-editor', {});
        const r = this.getRow(s),
          c = i ? this.getColumn(i) : this.getNextEditor(r);
        if (c?.editor) {
          let l = c.editor;
          if ((typeof l == 'function' && (l = l(r, c)), !l)) return;
          (a = {
            column: c.id,
            id: s,
            value: S(r, c) ?? '',
            renderedValue: v(r, c),
          }),
            typeof l == 'object' &&
              l.config &&
              ((a.config = l.config),
              l.config.options && (a.options = l.config.options)),
            c.options && !a.options && (a.options = c.options),
            this.setState({ editor: a });
        }
      }),
      t.on('editor', ({ value: s }) => {
        const i = this.getState().editor;
        i && ((i.value = s), this.setState({ editor: i }));
      }),
      t.on('add-row', (s) => {
        const i = this.getState();
        let { data: a } = i;
        const { select: r, _filterIds: c } = i,
          { row: l, before: d, after: h, select: u } = s;
        if (((s.id = l.id = s.id || l.id || E()), d || h)) {
          const g = d || h,
            p = a.findIndex((w) => w.id === g);
          a.splice(p + (h ? 1 : 0), 0, s.row), (a = [...a]);
        } else a = [...a, s.row];
        const f = { data: a };
        c && (f._filterIds = [...c, s.id]),
          this.setState(f),
          !(typeof u == 'boolean' && !u) &&
            (u || r) &&
            t.exec('select-row', { id: l.id, show: true });
      }),
      t.on('delete-row', (s) => {
        const { data: i, selectedRows: a, focusCell: r } = this.getState(),
          { id: c } = s,
          l = { data: i.filter((d) => d.id !== c) };
        this.isSelected(c) && (l.selectedRows = a.filter((d) => d !== c)),
          this.setState(l),
          r?.row === c &&
            this.in.exec('focus-cell', { eventSource: 'delete-row' });
      }),
      t.on('update-cell', (s) => {
        const i = this.getState();
        let { data: a } = i;
        a = [...a];
        const { tree: r } = i,
          { id: c, column: l, value: d } = s,
          h = this.getColumn(l);
        if (r) {
          const u = { ...this._branches[c] };
          H$2(u, h, d);
          const f = this.updateTreeRow(u);
          u.$parent === 0 && (a = f);
        } else {
          const u = a.findIndex((g) => g.id == c),
            f = { ...a[u] };
          H$2(f, h, d), (a[u] = f);
        }
        this.setState({ data: a });
      }),
      t.on('update-row', (s) => {
        let { data: i } = this.getState();
        const { id: a, row: r } = s,
          c = i.findIndex((l) => l.id == a);
        (i = [...i]), (i[c] = { ...i[c], ...r }), this.setState({ data: i });
      }),
      t.on(
        'select-row',
        ({ id: s, toggle: i, range: a, mode: r, show: c, column: l }) => {
          const d = this.getState(),
            { focusCell: h } = d;
          let { selectedRows: u } = d;
          if ((u.length || (a = i = false), a)) {
            const { data: f } = this.getState();
            let g = f.findIndex((w) => w.id == u[u.length - 1]),
              p = f.findIndex((w) => w.id == s);
            g > p && ([g, p] = [p, g]),
              f.slice(g, p + 1).forEach((w) => {
                u.indexOf(w.id) === -1 && u.push(w.id);
              });
          } else if (i && this.isSelected(s)) {
            if (r === true) return;
            u = u.filter((f) => f !== s);
          } else if (i) {
            if (r === false) return;
            u.push(s);
          } else u = [s];
          this.setState({ selectedRows: u }),
            h?.row !== s &&
              this.in.exec('focus-cell', { eventSource: 'select-row' }),
            c && this.in.exec('scroll', { row: s, column: l });
        },
      ),
      this.in.on('focus-cell', (s) => {
        const { row: i, column: a, eventSource: r } = s,
          { _columns: c, split: l } = this.getState();
        i && a
          ? (this.setState({ focusCell: { row: i, column: a } }),
            r !== 'click' &&
              ((!l.left || c.findIndex((d) => d.id == s.column) >= l.left) &&
              (!l.right ||
                c.findIndex((d) => d.id == s.column) < c.length - l.right)
                ? this.in.exec('scroll', { row: i, column: a })
                : this.in.exec('scroll', { row: i })))
          : this.setState({ focusCell: null });
      }),
      t.on('resize-column', (s) => {
        const { id: i, auto: a, maxRows: r, inProgress: c } = s;
        if (c === false) return;
        let l = s.width || 0;
        const d = [...this.getState().columns],
          h = d.find((u) => u.id == i);
        if (a) {
          if (a == 'data' || a === true) {
            const { flatData: u, _skin: f } = this.getState();
            let g = u.length;
            r && (g = Math.min(r, g));
            const p = u.slice(0, g);
            l = ye(h, p, f);
          }
          if (a == 'header' || a === true) {
            const { _skin: u } = this.getState();
            l = Math.max(_e(h, u), l);
          }
        }
        (h.width = Math.max(17, l)),
          delete h.flexgrow,
          this.setState({ columns: d });
      }),
      t.on('hide-column', (s) => {
        const { id: i, mode: a } = s,
          r = [...this.getState().columns],
          c = r.find((d) => d.id == i),
          l = r.reduce((d, h) => d + (h.hidden ? 0 : 1), 0);
        !a || l > 1
          ? ((c.hidden = !c.hidden), this.setState({ columns: r }))
          : (s.skipUndo = true);
      }),
      t.on('sort-rows', (s) => {
        const { key: i, add: a } = s;
        let { order: r = 'asc' } = s;
        const c = this.getState();
        let l = c.sortMarks;
        const { columns: d, data: h, tree: u } = c,
          f = Object.keys(l),
          g = f.length;
        l[i] && (r = l[i].order === 'asc' ? 'desc' : 'asc'),
          !a || !g || (g === 1 && l[i])
            ? (l = { [i]: { order: r } })
            : (g === 1 && (l[f[0]] = { ...l[f[0]], index: 0 }),
              (l = { ...l, [i]: { order: r, index: l[i]?.index ?? g } }));
        const p = Object.keys(l)
          .sort((m, x2) => l[m].index - l[x2].index)
          .map((m) => ({ key: m, order: l[m].order }));
        this.setState({ sortMarks: l });
        const w = we(p, d);
        if (w) {
          const m = [...h];
          u ? this.sortTree(m, w) : m.sort(w), this.setState({ data: m });
        }
      }),
      t.on('filter-rows', (s) => {
        const { value: i, key: a, filter: r } = s;
        if (!Object.keys(s).length) {
          this.setState({ filterValues: {}, _filterIds: null });
          return;
        }
        const c = this.getState(),
          { data: l, tree: d } = c;
        let h = c.filterValues;
        const u = {};
        a && ((h = { ...h, [a]: i }), (u.filterValues = h));
        const f = r ?? this.createFilter(h);
        let g = [];
        d
          ? (g = this.filterTree(l, f, g))
          : l.forEach((p) => {
              f(p) && g.push(p.id);
            }),
          (u._filterIds = g),
          this.setState(u);
      }),
      t.on('collapse-column', (s) => {
        const { id: i, row: a, mode: r } = s,
          c = [...this.getState().columns],
          l = this.getColumn(i).header,
          d = Array.isArray(l) ? l[a] : l;
        typeof d == 'object' &&
          ((d.collapsed = r ?? !d.collapsed), this.setState({ columns: c }));
      }),
      t.on('move-item', (s) => {
        const { id: i, target: a, mode: r = 'after', inProgress: c } = s,
          { data: l, flatData: d, tree: h } = this.getState(),
          u = d.findIndex((p) => p.id == i),
          f = d.findIndex((p) => p.id == a);
        if (u === -1 || f === -1 || c === false) return;
        let g;
        h ? (g = this.moveItem(i, a, l, r)) : (g = this.moveItem(i, a, l, r)),
          this.setState({ data: h ? this.normalizeTreeRows(g) : g });
      }),
      t.on('open-row', (s) => {
        const { id: i, nested: a } = s;
        this.toggleBranch(i, true, a);
      }),
      t.on('close-row', (s) => {
        const { id: i, nested: a } = s;
        this.toggleBranch(i, false, a);
      }),
      t.on(
        'export',
        (s) =>
          new Promise((i, a) => {
            const r = s.options || {},
              c = `${r.fileName || 'data'}.${r.format}`;
            if (r.format == 'csv') {
              const l = q$2(this.getState(), r);
              r.download !== false
                ? D(new Blob(['\uFEFF' + l], { type: 'text/csv' }), c)
                : (s.result = l),
                i(true);
            } else if (r.format == 'xlsx') {
              let l = r.styles;
              !l && l !== false && (l = J$1(this.getState()._skin));
              const d = l,
                h = d
                  ? [
                      { ...d.header },
                      { ...(d.lastHeaderCell || d.header) },
                      { ...d.cell },
                      { ...(d.firstFooterCell || d.footer) },
                      { ...d.footer },
                    ]
                  : Array(5).fill({}),
                {
                  cells: u,
                  merged: f,
                  rowSizes: g,
                  colSizes: p,
                  styles: w,
                } = G$1(this.getState(), r, h),
                m =
                  r.cdn ||
                  'https://cdn.dhtmlx.com/libs/json2excel/1.3.2/worker.js';
              this.getXlsxWorker(m).then((x2) => {
                (x2.onmessage = (_2) => {
                  if (_2.data.type == 'ready') {
                    const y2 = _2.data.blob;
                    r.download !== false ? D(y2, c) : (s.result = y2), i(true);
                  }
                }),
                  x2.postMessage({
                    type: 'convert',
                    data: {
                      data: [
                        {
                          name: r.sheetName || 'data',
                          cells: u,
                          cols: p,
                          rows: g,
                          merged: f,
                        },
                      ],
                      styles: w,
                    },
                  });
              });
            } else a();
          }),
      ),
      t.on('hotkey', ({ key: s, event: i, isInput: a }) => {
        switch (s) {
          case 'arrowup': {
            const { flatData: r, focusCell: c, select: l } = this.getState();
            if ((i.preventDefault(), a)) return;
            const d = c ? c.column : this._getFirstVisibleColumn()?.id,
              h = c ? this.getPrevRow(c.row)?.id : r[r.length - 1]?.id;
            d &&
              h &&
              (this.in.exec('focus-cell', {
                row: h,
                column: d,
                eventSource: 'key',
              }),
              l && this.in.exec('select-row', { id: h }));
            break;
          }
          case 'arrowdown': {
            const { flatData: r, focusCell: c, select: l } = this.getState();
            if ((i.preventDefault(), a)) return;
            const d = c ? c.column : this._getFirstVisibleColumn()?.id,
              h = c ? this.getNextRow(c.row)?.id : r[0]?.id;
            d &&
              h &&
              (this.in.exec('focus-cell', {
                row: h,
                column: d,
                eventSource: 'key',
              }),
              l && this.in.exec('select-row', { id: h }));
            break;
          }
          case 'arrowright': {
            const { focusCell: r } = this.getState();
            if (a) return;
            if ((i.preventDefault(), r)) {
              const c = this.getNextColumn(r.column, true)?.id;
              c &&
                this.in.exec('focus-cell', {
                  row: r.row,
                  column: c,
                  eventSource: 'key',
                });
            }
            break;
          }
          case 'arrowleft': {
            const { focusCell: r } = this.getState();
            if (a) return;
            if ((i.preventDefault(), r)) {
              const c = this.getPrevColumn(r.column, true)?.id;
              c &&
                this.in.exec('focus-cell', {
                  row: r.row,
                  column: c,
                  eventSource: 'key',
                });
            }
            break;
          }
          case 'tab': {
            const { editor: r, focusCell: c, select: l } = this.getState();
            if (r) {
              i.preventDefault();
              const d = r.column;
              let h = r.id,
                u = this.getNextEditor(this.getRow(h), this.getColumn(d));
              if (!u) {
                const f = this.getNextRow(h);
                f && ((h = f.id), (u = this.getNextEditor(f)));
              }
              u &&
                (this.in.exec('open-editor', { id: h, column: u.id }),
                this.in.exec('focus-cell', {
                  row: h,
                  column: u.id,
                  eventSource: 'key',
                }),
                l &&
                  !this.isSelected(h) &&
                  this.in.exec('select-row', { id: h }));
            } else c && this.in.exec('focus-cell', { eventSource: 'key' });
            break;
          }
          case 'shift+tab': {
            const { editor: r, focusCell: c, select: l } = this.getState();
            if (r) {
              i.preventDefault();
              const d = r.column;
              let h = r.id,
                u = this.getPrevEditor(this.getRow(h), this.getColumn(d));
              if (!u) {
                const f = this.getPrevRow(h);
                f && ((h = f.id), (u = this.getPrevEditor(f)));
              }
              u &&
                (this.in.exec('open-editor', { id: h, column: u.id }),
                this.in.exec('focus-cell', {
                  row: h,
                  column: u.id,
                  eventSource: 'key',
                }),
                l &&
                  !this.isSelected(h) &&
                  this.in.exec('select-row', { id: h }));
            } else c && this.in.exec('focus-cell', { eventSource: 'key' });
            break;
          }
          case 'escape': {
            const { editor: r } = this.getState();
            r &&
              (this.in.exec('close-editor', { ignore: true }),
              this.in.exec('focus-cell', {
                row: r.id,
                column: r.column,
                eventSource: 'key',
              }));
            break;
          }
          case 'f2': {
            const { editor: r, focusCell: c } = this.getState();
            !r &&
              c &&
              this.in.exec('open-editor', { id: c.row, column: c.column });
            break;
          }
          case 'enter': {
            const { focusCell: r, tree: c } = this.getState();
            if (!a && c && r && this.getColumn(r.column).treetoggle) {
              const l = this.getRow(r.row);
              if (!l.data) return;
              this.in.exec(l.open ? 'close-row' : 'open-row', {
                id: r.row,
                nested: true,
              });
            }
            break;
          }
          case 'home': {
            const { editor: r, focusCell: c } = this.getState();
            if (!r && c) {
              i.preventDefault();
              const l = this._getFirstVisibleColumn()?.id;
              this.in.exec('focus-cell', {
                row: c.row,
                column: l,
                eventSource: 'key',
              });
            }
            break;
          }
          case 'ctrl+home': {
            const {
              editor: r,
              focusCell: c,
              flatData: l,
              select: d,
            } = this.getState();
            if (!r && c) {
              i.preventDefault();
              const h = l[0]?.id,
                u = this._getFirstVisibleColumn()?.id;
              h &&
                u &&
                (this.in.exec('focus-cell', {
                  row: h,
                  column: u,
                  eventSource: 'key',
                }),
                d &&
                  !this.isSelected(h) &&
                  this.in.exec('select-row', { id: h }));
            }
            break;
          }
          case 'end': {
            const { editor: r, focusCell: c } = this.getState();
            if (!r && c) {
              i.preventDefault();
              const l = this._getLastVisibleColumn()?.id,
                d = c.row;
              this.in.exec('focus-cell', {
                row: d,
                column: l,
                eventSource: 'key',
              });
            }
            break;
          }
          case 'ctrl+end': {
            const {
              editor: r,
              focusCell: c,
              flatData: l,
              select: d,
            } = this.getState();
            if (!r && c) {
              i.preventDefault();
              const h = l.at(-1).id,
                u = this._getLastVisibleColumn()?.id;
              h &&
                u &&
                (this.in.exec('focus-cell', {
                  row: h,
                  column: u,
                  eventSource: 'key',
                }),
                d &&
                  !this.isSelected(h) &&
                  this.in.exec('select-row', { id: h }));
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
      t.on('scroll', (s) => {
        const {
          _columns: i,
          split: a,
          _sizes: r,
          flatData: c,
          dynamic: l,
        } = this.getState();
        let d = -1,
          h = -1,
          u = 0;
        if (s.column) {
          d = 0;
          const f = i.findIndex((g) => g.id == s.column);
          u = i[f].width;
          for (let g = a.left ?? 0; g < f; g++) {
            const p = i[g];
            p.hidden || (d += p.width);
          }
        }
        if (s.row && !l) {
          const f = c.findIndex((g) => g.id === s.row);
          f >= 0 && (h = r.rowHeight * f);
        }
        this.setState({
          scroll: { top: h, left: d, width: u, height: r.rowHeight },
        });
      }),
      t.on('print', (s) => {
        const i = re$2(s);
        this.setState({ _print: i }), this.setStateAsync({ _print: null });
      }),
      t.on('undo', () => {
        this._historyManager?.handleUndo();
      }),
      t.on('redo', () => {
        this._historyManager?.handleRedo();
      }),
      this.initOnce();
  }
  getXlsxWorker(e) {
    if (!this._xlsxWorker) {
      const n = window.URL.createObjectURL(
        new Blob([`importScripts('${e}');`], { type: 'text/javascript' }),
      );
      this._xlsxWorker = new Promise((t) => {
        const s = new Worker(n);
        s.addEventListener('message', (i) => {
          i.data.type === 'init' && t(s);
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
    e.hasOwnProperty('_skin') && !e._skin && (e._skin = xe()),
      e.columns &&
        e.columns.forEach((n) => {
          n.options &&
            (n.optionsMap = new Map(n.options.map((t) => [t.id, t.label])));
        }),
      b(this.getState().data, e.data) ||
        (e.tree
          ? ((this._branches = { 0: { data: e.data } }),
            (e.data = this.normalizeTreeRows(e.data)))
          : (e.data = this.normalizeRows(e.data)),
        this.setState({ _filterIds: null, filterValues: {}, sortMarks: {} }),
        this._historyManager && this._historyManager.resetHistory()),
      A() &&
        (e.tree && (e.undo = false), e.split?.right && (e.split.right = 0)),
      e.undo &&
        !this._historyManager &&
        (this._historyManager = new ue(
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
    return n ? this._branches[e] : this.getState().data.find((t) => t.id == e);
  }
  getRowIndex(e, n) {
    return n || (n = this.getState().flatData), n.findIndex((t) => t.id == e);
  }
  getNextRow(e) {
    const n = this.getState().flatData,
      t = this.getRowIndex(e, n);
    return n[t + 1];
  }
  getPrevRow(e) {
    const n = this.getState().flatData,
      t = this.getRowIndex(e, n);
    return n[t - 1];
  }
  getColumn(e) {
    return this.getState().columns.find((n) => n.id == e);
  }
  getNextColumn(e, n) {
    const t = this.getState()._columns,
      s = t.findIndex((i) => i.id == e);
    return n ? this._getFirstVisibleColumn(s + 1) : t[s + 1];
  }
  getPrevColumn(e, n) {
    const t = this.getState()._columns,
      s = t.findIndex((i) => i.id == e);
    return n ? this._getLastVisibleColumn(s - 1) : t[s - 1];
  }
  _getFirstVisibleColumn(e) {
    const n = this.getState()._columns;
    let t = e ?? 0;
    for (; t < n.length && (n[t]?.hidden || n[t]?.collapsed); ) t++;
    return n[t];
  }
  _getLastVisibleColumn(e) {
    const n = this.getState()._columns;
    let t = e ?? n.length - 1;
    for (; t < n.length && (n[t]?.hidden || n[t]?.collapsed); ) t--;
    return n[t];
  }
  isCellEditable(e, n) {
    const { editor: t, hidden: s } = n;
    return !t || s ? false : typeof t == 'function' ? t(e, n) : true;
  }
  getNextEditor(e, n) {
    let t = this.getState().columns;
    if (n) {
      const s = t.findIndex((i) => i.id == n.id);
      t = t.slice(s + 1);
    }
    return t.find((s) => this.isCellEditable(e, s));
  }
  getPrevEditor(e, n) {
    let t = this.getState().columns;
    if (n) {
      const s = t.findLastIndex((i) => i.id == n.id);
      t = t.slice(0, s);
    }
    return t.findLast((s) => this.isCellEditable(e, s));
  }
  toggleBranch(e, n, t) {
    let s = this._branches[e],
      { data: i } = this.getState();
    if (((i = [...i]), e !== 0)) {
      s = { ...s, open: n };
      const a = this.updateTreeRow(s);
      s.$parent === 0 && (i = a);
    }
    t &&
      s.data?.length &&
      s.data.forEach((a) => {
        const r = this.toggleKids(a, n, t);
        e === 0 && (i = r);
      }),
      this.setState({ data: i });
  }
  toggleKids(e, n, t) {
    e = { ...e, open: n };
    const s = this.updateTreeRow(e);
    return (
      t &&
        e.data?.length &&
        e.data.forEach((i) => {
          this.toggleKids(i, n, t);
        }),
      s
    );
  }
  updateTreeRow(e) {
    const n = e.id;
    this._branches[n] = e;
    const t = this._branches[e.$parent],
      s = t.data.findIndex((i) => i.id == n);
    return (t.data = [...t.data]), (t.data[s] = e), t.data;
  }
  isSelected(e) {
    return this.getState().selectedRows.indexOf(e) !== -1;
  }
  findAndRemove(e, n) {
    for (let t = 0; t < e.length; t++) {
      if (e[t].id == n) return e.splice(t, 1)[0];
      if (e[t].data) {
        const s = [...e[t].data],
          i = this.findAndRemove(s, n);
        if (i) return (e[t] = { ...e[t], data: s }), i;
      }
    }
    return null;
  }
  insertItem(e, n, t, s) {
    for (let i = 0; i < e.length; i++) {
      if (e[i].id == n) {
        const a = e[i],
          r = s === 'before' ? i : i + 1;
        if (a.data) {
          if (s === 'before') {
            const c = i > 0 ? e[i - 1] : null;
            return (
              c?.data && c.open
                ? (e[i - 1] = { ...c, data: [...c.data, t] })
                : e.splice(r, 0, t),
              true
            );
          } else if (a.open)
            return (e[i] = { ...a, data: [t, ...a.data] }), true;
        }
        return e.splice(r, 0, t), true;
      }
      if (
        e[i].data &&
        ((e[i] = { ...e[i], data: [...e[i].data] }),
        this.insertItem(e[i].data, n, t, s))
      )
        return true;
    }
    return false;
  }
  moveItem(e, n, t, s) {
    const i = [...t],
      a = this.findAndRemove(i, e);
    return this.insertItem(i, n, a, s), i;
  }
  copyColumns(e) {
    const n = [];
    return (
      e.forEach((t) => {
        const s = { ...t };
        this.copyHeaderFooter(s, 'header'),
          this.copyHeaderFooter(s, 'footer'),
          n.push(s);
      }),
      n
    );
  }
  copyHeaderFooter(e, n) {
    let t = e[n];
    (t = Array.isArray(t) ? [...t] : [t]),
      t.forEach((s, i) => {
        t[i] = typeof s == 'string' ? { text: s } : { ...s };
      }),
      (e[n] = t);
  }
  setCollapsibleColumns(e, n, t) {
    let s = e.header;
    for (let i = 0; i < s.length; i++) {
      const a = s[i];
      if (a.collapsible && a.collapsed) {
        if (a.collapsible !== 'first') {
          (e.collapsed = true), (e.width = 36), (a.vertical = true);
          const c = s.length - i;
          (s = s.slice(0, i + 1)), (s[i].rowspan = c);
        }
        const r = a.colspan;
        if (r) {
          const c = s[i + 1];
          let l = 1;
          c && c.colspan && !c.collapsed && (l = c.colspan);
          for (let d = l; d < r; d++) {
            const h = t[n + d];
            h && (h.hidden = true);
          }
        }
      }
    }
  }
  normalizeColumns(e, n, t, s, i) {
    const a = e[n];
    a.width || (a.width = a.flexgrow ? 17 : i.columnWidth),
      (a._colindex = n + 1);
    const r = a[t],
      c = i[`${t}RowHeights`];
    for (let l = 0; l < s; l++) {
      const d = r[l];
      (d.id = a.id),
        l === r.length - 1 &&
          (d.rowspan = d.rowspan ? Math.min(d.rowspan, s - l) : s - l);
      for (let h = 1; h < d.rowspan; h++) {
        r.splice(l + h, 0, { _hidden: true });
        for (let u = 1; u < d.colspan; u++) e[n + u][t].splice(l + h, 0, {});
      }
      if (d.rowspan) {
        const h = (d.rowspan === s ? c : c.slice(l, d.rowspan + l)).reduce(
          (u, f) => u + f,
          0,
        );
        (d.height = h), l + d.rowspan != s && d.height--;
      }
      if (d.colspan) {
        let h = a.width,
          u = a.flexgrow || 0;
        const f = d.colspan;
        for (let g = 1; g < f; g++) {
          const p = e[n + g];
          p &&
            (p.hidden
              ? (d.colspan -= 1)
              : p.flexgrow
                ? (u += p.flexgrow)
                : (h += p.width || i.columnWidth)),
            u ? (d.flexgrow = u) : (d.width = h);
        }
      } else (d.width = a.width), (d.flexgrow = a.flexgrow);
      t === 'header' &&
        d.filter &&
        typeof d.filter == 'string' &&
        (d.filter = { type: d.filter });
    }
    r.length > s && (r.length = s), (a[t] = r);
  }
  normalizeRows(e) {
    return (
      e.forEach((n) => {
        n.id || (n.id = E());
      }),
      e
    );
  }
  normalizeTreeRows(e, n, t) {
    return (
      e.forEach((s) => {
        s.id || (s.id = E()),
          (s.$level = n || 0),
          (s.$parent = t || 0),
          (this._branches[s.id] = s),
          s.data &&
            (s.data.length
              ? ((s.$count = s.data.length),
                this.normalizeTreeRows(s.data, s.$level + 1, s.id))
              : (delete s.data, delete s.$count, delete s.open));
      }),
      e
    );
  }
  sortTree(e, n) {
    e.sort(n),
      e.forEach((t) => {
        t.data && this.sortTree(t.data, n);
      });
  }
  filterTree(e, n, t) {
    return (
      e.forEach((s) => {
        n(s) && t.push(s.id), s.data && this.filterTree(s.data, n, t);
      }),
      t
    );
  }
  flattenRows(e, n, t) {
    const s = n;
    return (
      e.forEach((i) => {
        (!t || t.includes(i.id)) && s.push(i),
          i.data?.length && i.open !== false && this.flattenRows(i.data, s, t);
      }),
      s
    );
  }
  createFilter(e) {
    const { _columns: n } = this.getState(),
      t = [];
    for (const s in e) {
      const { config: i, type: a } = n
          .find((c) => c.id == s)
          .header.find((c) => c.filter).filter,
        r = e[s];
      t.push((c) => (i?.handler ? i.handler(c[s], r) : be(a)(c[s], r)));
    }
    return (s) => {
      for (let i = 0; i < t.length; i++) if (!t[i](s)) return false;
      return true;
    };
  }
  normalizeSizes(e, n, t, s, i) {
    const a = L(e, 'header', t, n.headerHeight, i),
      r = L(e, 'footer', s, n.footerHeight, i),
      c = a.reduce((d, h) => d + h, 0),
      l = r.reduce((d, h) => d + h, 0);
    return {
      ...n,
      headerRowHeights: a,
      footerRowHeights: r,
      headerHeight: c,
      footerHeight: l,
    };
  }
}
let ke = /* @__PURE__ */ new Date().valueOf();
function E() {
  return 'temp://' + ke++;
}
function Ce(o, e = 'data-id') {
  let n = o;
  for (!n.tagName && o.target && (n = o.target); n; ) {
    if (n.getAttribute && n.getAttribute(e)) return n;
    n = n.parentNode;
  }
  return null;
}
/* @__PURE__ */ new Date().valueOf();
function Re(o, { keys: e, exec: n }) {
  for (const s in e) {
    const i = s.toLowerCase().replace(/ /g, '');
    i !== s && (e[i] = e[s]);
  }
  function t(s) {
    let i = s.code.replace('Key', '').toLowerCase();
    i === ' ' && (i = 'space');
    const a = `${s.ctrlKey || s.metaKey ? 'ctrl+' : ''}${s.shiftKey ? 'shift+' : ''}${s.altKey ? 'alt+' : ''}${i.replace(/^key/, '')}`,
      r = e[a];
    if (typeof r < 'u') {
      const c =
        s.target.tagName === 'INPUT' ||
        s.target.tagName === 'TEXTAREA' ||
        Ce(s.target, 'data-header-id')?.classList.contains('wx-filter') ||
        !!s.target.closest('.wx-cell.wx-editor');
      typeof r == 'function'
        ? r({ key: a, event: s, node: o, isInput: c })
        : r && n({ key: a, event: s, node: o, isInput: c });
    }
  }
  return (
    o.addEventListener('keydown', t),
    {
      destroy: () => {
        o.removeEventListener('keydown', t);
      },
    }
  );
}
function Ee(o, e) {
  let n = null;
  e.scroll.subscribe((t) => {
    if (!t || t === n) return;
    n = t;
    const { left: s, top: i, height: a, width: r } = t,
      c = e.getHeight(),
      l = e.getWidth(),
      d = e.getScrollMargin();
    if (i >= 0) {
      const h = o.scrollTop;
      i < h ? (o.scrollTop = i) : i + a > h + c && (o.scrollTop = i - c + a);
    }
    if (s >= 0) {
      const h = o.scrollLeft;
      s < h
        ? (o.scrollLeft = s)
        : s + r > h + l - d && (o.scrollLeft = s - l + r + d);
    }
  });
}
function getID(node) {
  const id3 = node.getAttribute('data-id');
  const numId = parseInt(id3);
  return isNaN(numId) || numId.toString() != id3 ? id3 : numId;
}
function getOffset(node, relative, ev) {
  const box = node.getBoundingClientRect();
  const base = relative.querySelector('.wx-body').getBoundingClientRect();
  return {
    top: box.top - base.top,
    left: box.left - base.left,
    dt: box.bottom - ev.clientY,
    db: ev.clientY - box.top,
  };
}
function checkSource(node) {
  return node && node.getAttribute('data-context-id');
}
const SHIFT = 5;
function reorder(node, config) {
  let source, clone, sid;
  let x2, y2, base, detail;
  let touched, touchTimer;
  function down(event) {
    x2 = event.clientX;
    y2 = event.clientY;
    base = {
      ...getOffset(source, node, event),
      y: config.getTask(sid).$y,
    };
    document.body.style.userSelect = 'none';
  }
  function handleTouchstart(event) {
    source = locate(event);
    if (!checkSource(source)) return;
    sid = getID(source);
    touchTimer = setTimeout(() => {
      touched = true;
      if (config && config.touchStart) config.touchStart();
      down(event.touches[0]);
    }, 500);
    node.addEventListener('touchmove', handleTouchmove);
    node.addEventListener('contextmenu', handleContext);
    window.addEventListener('touchend', handleTouchend);
  }
  function handleContext(event) {
    if (touched || touchTimer) {
      event.preventDefault();
      return false;
    }
  }
  function handleMousedown(event) {
    if (event.which !== 1) return;
    source = locate(event);
    if (!checkSource(source)) return;
    sid = getID(source);
    node.addEventListener('mousemove', handleMousemove);
    window.addEventListener('mouseup', handleMouseup);
    down(event);
  }
  function end(full) {
    node.removeEventListener('mousemove', handleMousemove);
    node.removeEventListener('touchmove', handleTouchmove);
    document.body.removeEventListener('mouseup', handleMouseup);
    document.body.removeEventListener('touchend', handleTouchend);
    document.body.style.userSelect = '';
    if (full) {
      node.removeEventListener('mousedown', handleMousedown);
      node.removeEventListener('touchstart', handleTouchstart);
    }
  }
  function move(event) {
    const dx = event.clientX - x2;
    const dy = event.clientY - y2;
    if (!clone) {
      if (Math.abs(dx) < SHIFT && Math.abs(dy) < SHIFT) return;
      if (config && config.start) {
        if (config.start({ id: sid, e: event }) === false) return;
      }
      clone = source.cloneNode(true);
      clone.style.pointerEvents = 'none';
      clone.classList.add('wx-reorder-task');
      clone.style.position = 'absolute';
      clone.style.left = base.left + 'px';
      clone.style.top = base.top + 'px';
      source.style.visibility = 'hidden';
      source.parentNode.insertBefore(clone, source);
    }
    if (clone) {
      const top = Math.round(Math.max(0, base.top + dy));
      if (config && config.move) {
        if (config.move({ id: sid, top, detail }) === false) return;
      }
      const task = config.getTask(sid);
      const y3 = task.$y;
      if (!base.start && base.y == y3) return up();
      base.start = true;
      base.y = task.$y - 4;
      clone.style.top = top + 'px';
      const targetNode = document.elementFromPoint(
        event.clientX,
        event.clientY,
      );
      const target = locate(targetNode);
      if (target && target !== source) {
        const tid = getID(target);
        const box = target.getBoundingClientRect();
        const line = box.top + box.height / 2;
        const after =
          event.clientY + base.db > line &&
          target.nextElementSibling !== source;
        const before =
          event.clientY - base.dt < line &&
          target.previousElementSibling !== source;
        if (detail?.after == tid || detail?.before == tid) {
          detail = null;
        } else if (after) {
          detail = { id: sid, after: tid };
        } else if (before) {
          detail = { id: sid, before: tid };
        }
      }
    }
  }
  function handleMousemove(event) {
    move(event);
  }
  function handleTouchmove(event) {
    if (touched) {
      event.preventDefault();
      move(event.touches[0]);
    } else if (touchTimer) {
      clearTimeout(touchTimer);
      touchTimer = null;
    }
  }
  function handleTouchend() {
    touched = null;
    if (touchTimer) {
      clearTimeout(touchTimer);
      touchTimer = null;
    }
    up();
  }
  function handleMouseup() {
    up();
  }
  function up() {
    if (source) {
      source.style.visibility = '';
    }
    if (clone) {
      clone.parentNode.removeChild(clone);
      if (config && config.end) config.end({ id: sid, top: base.top });
    }
    sid = source = clone = base = detail = null;
    end();
  }
  if (node.style.position !== 'absolute') node.style.position = 'relative';
  node.addEventListener('mousedown', handleMousedown);
  node.addEventListener('touchstart', handleTouchstart);
  return {
    destroy() {
      end(true);
    },
  };
}
const wt = {
  grid: {
    'Add before': 'Add before',
    'Add after': 'Add after',
    Copy: 'Copy',
    Delete: 'Delete',
  },
};
function K$2(s, e) {
  return s.map((t) => {
    const n = e(t);
    return t.data && t.data.length && (n.data = K$2(t.data, e)), n;
  });
}
function q$1(s, e) {
  const t = [];
  return (
    s.forEach((n) => {
      if (n.data) {
        const c = q$1(n.data, e);
        c.length && t.push({ ...n, data: c });
      } else e(n) && t.push(n);
    }),
    t
  );
}
let W2 = 1;
function G(s) {
  return K$2(s, (e) => {
    const t = { ...e, id: e.id || W2++ };
    return t.type && (t.comp = t.type), t;
  });
}
const U$1 = {};
function J(s) {
  return U$1[s] || s;
}
function rt(s, e) {
  U$1[s] = e;
}
function _$1({ onClick: s, onShow: e, option: t }) {
  const n = useRef(null),
    c = useCallback(() => {
      e(t.data ? t.id : false, n.current);
    }, [e, t]),
    f = useMemo(() => (t && t.comp ? J(t.comp) : null), [t]);
  return /* @__PURE__ */ jsxs('div', {
    ref: n,
    className: `wx-cDCz9rZQ wx-option ${t.css || ''}`,
    'data-id': t.id,
    onMouseEnter: c,
    onClick: s,
    children: [
      t.icon
        ? /* @__PURE__ */ jsx('i', {
            className: `wx-cDCz9rZQ wx-icon ${t.icon}`,
          })
        : null,
      t.comp
        ? f
          ? /* @__PURE__ */ jsx(f, { item: t, option: t })
          : null
        : /* @__PURE__ */ jsxs('span', {
            className: 'wx-cDCz9rZQ wx-value',
            children: [' ', t.text, ' '],
          }),
      t.subtext
        ? /* @__PURE__ */ jsx('span', {
            className: 'wx-cDCz9rZQ wx-subtext',
            children: t.subtext,
          })
        : null,
      t.data
        ? /* @__PURE__ */ jsx('i', {
            className: 'wx-cDCz9rZQ wx-sub-icon wxi-angle-right',
          })
        : null,
    ],
  });
}
function H$1({
  options: s,
  left: e = 0,
  top: t = 0,
  at: n = 'bottom',
  parent: c = null,
  mount: f = null,
  context: x2 = null,
  css: d = '',
  onClick: u,
}) {
  const [m, w] = useState(-1e4),
    [h, C2] = useState(-1e4),
    [g, r] = useState(20),
    [l, k2] = useState(),
    P2 = useRef(null),
    [Q2, z2] = useState(false),
    [R2, A2] = useState(null),
    b2 = useCallback(() => {
      const o = calculatePosition(P2.current, c, n, e, t);
      o && (w(o.x), C2(o.y), r(o.z), k2(o.width));
    }, [c, n, e, t]);
  useEffect(() => {
    f && f(b2);
  }, []);
  const a = useCallback(() => {
      z2(false);
    }, []),
    D2 = useCallback(() => {
      u && u({ action: null, option: null });
    }, [u]),
    M2 = useCallback((o, O2) => {
      z2(o), A2(O2);
    }, []),
    y2 = useMemo(() => G(s), [s]);
  return (
    useEffect(() => {
      b2();
    }, [c, b2]),
    useEffect(() => {
      if (P2.current)
        return clickOutside(P2.current, { callback: D2, modal: true }).destroy;
    }, [D2]),
    /* @__PURE__ */ jsx('div', {
      ref: P2,
      'data-wx-menu': 'true',
      className: `wx-XMmAGqVx wx-menu ${d}`,
      style: {
        position: 'absolute',
        top: h + 'px',
        left: m + 'px',
        width: l,
        zIndex: g,
      },
      onMouseLeave: a,
      children: y2.map((o) =>
        /* @__PURE__ */ jsxs(
          Fragment$1,
          {
            children: [
              o.comp === 'separator'
                ? /* @__PURE__ */ jsx('div', {
                    className: 'wx-XMmAGqVx wx-separator',
                  })
                : /* @__PURE__ */ jsx(_$1, {
                    option: o,
                    onShow: M2,
                    onClick: (O2) => {
                      if (!o.data && !O2.defaultPrevented) {
                        const X2 = {
                          context: x2,
                          action: o,
                          option: o,
                          event: O2,
                        };
                        o.handler && o.handler(X2),
                          u && u(X2),
                          O2.stopPropagation();
                      }
                    },
                  }),
              o.data && Q2 === o.id
                ? /* @__PURE__ */ jsx(H$1, {
                    css: d,
                    options: o.data,
                    at: 'right-overlap',
                    parent: R2,
                    context: x2,
                    onClick: u,
                  })
                : null,
            ],
          },
          o.id,
        ),
      ),
    })
  );
}
const V = forwardRef(function (e, t) {
  const {
      options: n,
      at: c = 'bottom',
      resolver: f = null,
      dataKey: x2 = 'contextId',
      filter: d = null,
      css: u = '',
      children: m,
      onClick: w,
    } = e,
    [h, C2] = useState(null),
    [g, r] = useState(null),
    [l, k2] = useState(0),
    [P2, Q2] = useState(0),
    z2 = useMemo(
      () => (h !== null && d ? q$1(n, (a) => d(a, h)) : n),
      [h, d, n],
    ),
    R2 = useCallback(
      (a) => {
        r(null), w && w(a);
      },
      [w],
    ),
    A2 = useCallback((a, D2) => {
      let M2 = null;
      for (; a && a.dataset && !M2; ) (M2 = a.dataset[D2]), (a = a.parentNode);
      return M2 ? id(M2) : null;
    }, []),
    b2 = useCallback(
      (a, D2) => {
        if (!a) {
          r(null);
          return;
        }
        if (a.defaultPrevented) return;
        const M2 = a.target;
        if (M2 && M2.dataset && M2.dataset.menuIgnore) return;
        k2(a.clientX + 1), Q2(a.clientY + 1);
        let y2 = typeof D2 < 'u' ? D2 : A2(M2, x2);
        (f && ((y2 = f(y2, a)), !y2)) || (C2(y2), r(M2), a.preventDefault());
      },
      [x2, A2, f],
    );
  return (
    useImperativeHandle(t, () => ({ show: b2 }), [b2]),
    /* @__PURE__ */ jsxs(Fragment, {
      children: [
        m
          ? /* @__PURE__ */ jsx('span', {
              onClick: b2,
              'data-menu-ignore': 'true',
              children: typeof m == 'function' ? m() : m,
            })
          : null,
        g
          ? /* @__PURE__ */ jsx(jt$1, {
              children: /* @__PURE__ */ jsx(
                H$1,
                {
                  css: u,
                  at: c,
                  top: P2,
                  left: l,
                  parent: g,
                  context: h,
                  onClick: R2,
                  options: z2,
                },
                g,
              ),
            })
          : null,
      ],
    })
  );
});
forwardRef(function (e, t) {
  const {
      options: n,
      at: c = 'bottom',
      css: f = '',
      children: x2,
      onClick: d,
    } = e,
    [u, m] = useState(null);
  function w(l) {
    m(null), d && d(l);
  }
  const h = useCallback((l) => {
    m(l.target), l.preventDefault();
  }, []);
  useImperativeHandle(t, () => ({ show: h }), [h]);
  function C2(l) {
    let k2 = l.target;
    for (; !k2.dataset.menuIgnore; ) m(k2), (k2 = k2.parentNode);
  }
  const g = useRef(0),
    r = useRef(u);
  return (
    useEffect(() => {
      r.current !== u && ((g.current += 1), (r.current = u));
    }, [u]),
    /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx('span', {
          onClick: C2,
          'data-menu-ignore': 'true',
          children: x2,
        }),
        u
          ? /* @__PURE__ */ jsx(jt$1, {
              children: /* @__PURE__ */ jsx(
                H$1,
                {
                  css: f,
                  at: c,
                  parent: u,
                  options: n,
                  onClick: w,
                },
                g.current,
              ),
            })
          : null,
      ],
    })
  );
});
const ut$1 = forwardRef(function (e, t) {
  const {
      options: n,
      at: c = 'bottom',
      resolver: f = null,
      dataKey: x2 = 'contextId',
      filter: d = null,
      css: u = '',
      children: m,
    } = e,
    w = e.onClick ?? e.onclick,
    h = useRef(null),
    C2 = useCallback((g, r) => {
      h.current.show(g, r);
    }, []);
  return (
    useImperativeHandle(
      t,
      () => ({
        show: C2,
      }),
      [C2],
    ),
    /* @__PURE__ */ jsxs(Fragment, {
      children: [
        m
          ? /* @__PURE__ */ jsx('span', {
              onContextMenu: C2,
              'data-menu-ignore': 'true',
              children: m,
            })
          : null,
        /* @__PURE__ */ jsx(V, {
          css: u,
          at: c,
          options: n,
          resolver: f,
          dataKey: x2,
          filter: d,
          ref: h,
          onClick: w,
        }),
      ],
    })
  );
});
var is_array = Array.isArray;
var define_property = Object.defineProperty;
function run_all(arr) {
  for (var i = 0; i < arr.length; i++) {
    arr[i]();
  }
}
var node_env = globalThis.process?.env?.NODE_ENV;
var dev_fallback_default =
  node_env && !node_env.toLowerCase().startsWith('prod');
function rune_outside_svelte(rune) {
  if (dev_fallback_default) {
    const error = new Error(`rune_outside_svelte
The \`${rune}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files
https://svelte.dev/e/rune_outside_svelte`);
    error.name = 'Svelte error';
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/rune_outside_svelte`);
  }
}
var micro_tasks = [];
function run_micro_tasks() {
  var tasks = micro_tasks;
  micro_tasks = [];
  run_all(tasks);
}
function queue_micro_task(fn2) {
  if (micro_tasks.length === 0 && true) {
    var tasks = micro_tasks;
    queueMicrotask(() => {
      if (tasks === micro_tasks) run_micro_tasks();
    });
  }
  micro_tasks.push(fn2);
}
function without_reactive_context(fn2) {
  try {
    return fn2();
  } finally {
  }
}
function create_event(event_name, dom, handler, options = {}) {
  function target_handler(event2) {
    if (!options.capture) {
      handle_event_propagation.call(dom, event2);
    }
    if (!event2.cancelBubble) {
      return without_reactive_context(() => {
        return handler?.call(this, event2);
      });
    }
  }
  if (
    event_name.startsWith('pointer') ||
    event_name.startsWith('touch') ||
    event_name === 'wheel'
  ) {
    queue_micro_task(() => {
      dom.addEventListener(event_name, target_handler, options);
    });
  } else {
    dom.addEventListener(event_name, target_handler, options);
  }
  return target_handler;
}
function on(element2, type, handler, options = {}) {
  var target_handler = create_event(type, element2, handler, options);
  return () => {
    element2.removeEventListener(type, target_handler, options);
  };
}
var last_propagated_event = null;
function handle_event_propagation(event2) {
  var handler_element = this;
  var owner_document =
    /** @type {Node} */
    handler_element.ownerDocument;
  var event_name = event2.type;
  var path = event2.composedPath?.() || [];
  var current_target =
    /** @type {null | Element} */
    path[0] || event2.target;
  last_propagated_event = event2;
  var path_idx = 0;
  var handled_at = last_propagated_event === event2 && event2.__root;
  if (handled_at) {
    var at_idx = path.indexOf(handled_at);
    if (
      at_idx !== -1 &&
      (handler_element === document ||
        handler_element === /** @type {any} */ window)
    ) {
      event2.__root = handler_element;
      return;
    }
    var handler_idx = path.indexOf(handler_element);
    if (handler_idx === -1) {
      return;
    }
    if (at_idx <= handler_idx) {
      path_idx = at_idx;
    }
  }
  current_target = /** @type {Element} */ path[path_idx] || event2.target;
  if (current_target === handler_element) return;
  define_property(event2, 'currentTarget', {
    configurable: true,
    get() {
      return current_target || owner_document;
    },
  });
  try {
    var throw_error;
    var other_errors = [];
    while (current_target !== null) {
      var parent_element =
        current_target.assignedSlot ||
        current_target.parentNode ||
        /** @type {any} */
        current_target.host ||
        null;
      try {
        var delegated = current_target['__' + event_name];
        if (
          delegated != null &&
          (!(/** @type {any} */ current_target.disabled) || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            event2.target === current_target)
        ) {
          if (is_array(delegated)) {
            var [fn2, ...data2] = delegated;
            fn2.apply(current_target, [event2, ...data2]);
          } else {
            delegated.call(current_target, event2);
          }
        }
      } catch (error) {
        if (throw_error) {
          other_errors.push(error);
        } else {
          throw_error = error;
        }
      }
      if (
        event2.cancelBubble ||
        parent_element === handler_element ||
        parent_element === null
      ) {
        break;
      }
      current_target = parent_element;
    }
    if (throw_error) {
      for (let error of other_errors) {
        queueMicrotask(() => {
          throw error;
        });
      }
      throw throw_error;
    }
  } finally {
    event2.__root = handler_element;
    delete event2.currentTarget;
  }
}
if (dev_fallback_default) {
  let throw_rune_error = function (rune) {
    if (!(rune in globalThis)) {
      let value;
      Object.defineProperty(globalThis, rune, {
        configurable: true,
        // eslint-disable-next-line getter-return
        get: () => {
          if (value !== void 0) {
            return value;
          }
          rune_outside_svelte(rune);
        },
        set: (v2) => {
          value = v2;
        },
      });
    }
  };
  throw_rune_error('$state');
  throw_rune_error('$effect');
  throw_rune_error('$derived');
  throw_rune_error('$inspect');
  throw_rune_error('$props');
  throw_rune_error('$bindable');
}
var env = {
  addEvent: on,
};
const te$1 = createContext(null);
function fn(n, e) {
  const t = new ResizeObserver((r) => {
    requestAnimationFrame(() => e(r[0].contentRect));
  });
  return (
    t.observe(n.parentNode),
    {
      destroy() {
        t.disconnect();
      },
    }
  );
}
const dt = 5,
  hn = 700;
function gn(n) {
  return id(n.getAttribute('data-id'));
}
function Ie(n) {
  const e = n.getBoundingClientRect(),
    t = document.body,
    r = e.top + t.scrollTop - t.clientTop || 0,
    c = e.left + t.scrollLeft - t.clientLeft || 0;
  return {
    y: Math.round(r),
    x: Math.round(c),
    width: n.offsetWidth,
    height: n.offsetHeight,
  };
}
function Ge(n, e) {
  const t = Ie(e);
  return { x: n.clientX - t.x, y: n.clientY - t.y };
}
function pn(n, e) {
  const t = e.current;
  let r = null,
    c,
    p,
    d = false,
    w = false;
  const a = document.createElement('DIV');
  (a.className = 'wx-drag-zone'), a.setAttribute('tabindex', -1);
  function g() {
    clearTimeout(c), (c = null);
  }
  function s(b2) {
    const W3 = locate(b2);
    W3 &&
      ((r = {
        container: a,
        sourceNode: b2.target,
        from: gn(W3),
        pos: Ge(b2, n),
      }),
      (p = r.pos),
      u(b2));
  }
  function u(b2) {
    if (!r) return;
    const W3 = (r.pos = Ge(b2, n));
    if (!d) {
      if (
        !w &&
        !b2?.target?.getAttribute('draggable-data') &&
        Math.abs(p.x - W3.x) < dt &&
        Math.abs(p.y - W3.y) < dt
      )
        return;
      if (L2(b2) === false) return A2();
    }
    if (w) {
      const Q2 =
          window.scrollX ||
          document.documentElement.scrollLeft ||
          document.body.scrollLeft,
        B2 =
          window.scrollY ||
          document.documentElement.scrollTop ||
          document.body.scrollTop;
      r.targetNode = document.elementFromPoint(b2.pageX - Q2, b2.pageY - B2);
    } else r.targetNode = b2.target;
    t.move && t.move(b2, r),
      (a.style.left = -(r.offset ? r.offset.x : 0) + 'px'),
      (a.style.top = r.pos.y + (r.offset ? r.offset.y : 0) + 'px');
  }
  function x2(b2) {
    a.parentNode && a.parentNode.removeChild(a),
      (a.innerHTML = ''),
      d && t.end && t.end(b2, r),
      (r = p = null),
      A2();
  }
  function N2(b2) {
    (t.getReorder && !t.getReorder()) ||
      (b2.button === 0 &&
        (D2(b2),
        window.addEventListener('mousemove', C2),
        window.addEventListener('mouseup', l),
        s(b2)));
  }
  function C2(b2) {
    u(b2);
  }
  function l(b2) {
    x2(b2);
  }
  function y2(b2) {
    if (t.getReorder && !t.getReorder()) return;
    (c = setTimeout(() => {
      (w = true), s(b2.touches[0]);
    }, hn)),
      D2(b2);
    function W3() {
      c && g(),
        b2.target.removeEventListener('touchmove', f),
        b2.target.removeEventListener('touchend', W3),
        x2(b2);
    }
    b2.target.addEventListener('touchmove', f),
      b2.target.addEventListener('touchend', W3),
      n.addEventListener('contextmenu', v2);
  }
  function f(b2) {
    d ? (b2.preventDefault(), u(b2.touches[0])) : c && g();
  }
  function v2(b2) {
    if (d || c) return b2.preventDefault(), false;
  }
  function m(b2) {
    b2.preventDefault();
  }
  function D2(b2) {
    if (!t.getDraggableInfo) return;
    const { hasDraggable: W3 } = t.getDraggableInfo();
    (!W3 || b2.target.getAttribute('draggable-data')) &&
      ((document.body.style.userSelect = 'none'),
      (document.body.style.webkitUserSelect = 'none'));
  }
  function L2(b2) {
    if (((d = true), t.start)) {
      if (t.start(b2, r) === false) return false;
      n.appendChild(a), (document.body.style.cursor = 'move');
    }
  }
  function A2(b2) {
    (d = w = false),
      (document.body.style.cursor = ''),
      (document.body.style.userSelect = ''),
      (document.body.style.webkitUserSelect = ''),
      window.removeEventListener('mousemove', C2),
      window.removeEventListener('mouseup', l),
      b2 &&
        (n.removeEventListener('mousedown', N2),
        n.removeEventListener('touchstart', y2),
        n.removeEventListener('dragstart', m));
  }
  return (
    n.addEventListener('mousedown', N2),
    n.addEventListener('touchstart', y2),
    n.addEventListener('dragstart', m),
    {
      destroy() {
        A2(true);
      },
    }
  );
}
const wn = 4e-3;
function xn() {
  return {
    dirX: 0,
    dirY: 0,
    scrollSpeedFactor: 1,
  };
}
function mn(n, e, t, r) {
  const {
      node: c,
      left: p,
      top: d,
      bottom: w,
      sense: a,
      xScroll: g,
      yScroll: s,
    } = r,
    u = Ge(n, c);
  t.scrollState || (t.scrollState = xn());
  let x2 = 0,
    N2 = 0;
  u.x < p + a ? (x2 = -1) : u.x > e.width - a && (x2 = 1),
    u.y < d + Math.round(a / 2)
      ? (N2 = -1)
      : u.y > e.height - w - Math.round(a / 2) && (N2 = 1),
    (t.scrollState.dirX !== x2 || t.scrollState.dirY !== N2) &&
      (St(t), (t.scrollState.dirX = x2), (t.scrollState.dirY = N2)),
    ((g && t.scrollState.dirX !== 0) || (s && t.scrollState.dirY !== 0)) &&
      yn(t, r, {
        x: t.scrollState.dirX,
        y: t.scrollState.dirY,
      });
}
function yn(n, e, t) {
  n.autoScrollTimer ||
    (n.autoScrollTimer = setTimeout(() => {
      n.activeAutoScroll = setInterval(vn, 15, n, e, t);
    }, 250));
}
function St(n) {
  (n.scrollSpeedFactor = 1),
    n.autoScrollTimer &&
      ((n.autoScrollTimer = clearTimeout(n.autoScrollTimer)),
      (n.activeAutoScroll = clearInterval(n.activeAutoScroll)));
}
function vn(n, e, t) {
  const { x: r, y: c } = t;
  (n.scrollSpeedFactor += wn), r !== 0 && Cn(n, e, r), c !== 0 && bn(n, e, c);
}
function bn(n, e, t) {
  const r = e.node.scrollTop;
  Rt(r + Math.round(e.sense / 3) * n.scrollSpeedFactor * t, 'scrollTop', e);
}
function Cn(n, e, t) {
  const r = e.node.scrollLeft;
  Rt(r + Math.round(e.sense / 3) * n.scrollSpeedFactor * t, 'scrollLeft', e);
}
function Rt(n, e, t) {
  t.node[e] = n;
}
function Sn(n) {
  return {
    tab: true,
    'shift+tab': true,
    arrowup: true,
    arrowdown: true,
    arrowright: true,
    arrowleft: true,
    enter: true,
    escape: true,
    f2: true,
    home: true,
    end: true,
    'ctrl+home': true,
    'ctrl+end': true,
    'ctrl+z': n.undo,
    'ctrl+y': n.undo,
  };
}
function Ve$1(n, e, t, r, c, p) {
  const d = {};
  return (
    n && ((d.width = `${n}px`), (d.minWidth = `${n}px`)),
    e && (d.flexGrow = e),
    p && (d.height = `${p}px`),
    t &&
      ((d.position = 'sticky'),
      t.left && (d.left = `${r}px`),
      t.right && (d.right = `${c}px`)),
    d
  );
}
function Nt(n, e, t) {
  let r = '';
  if (n.fixed)
    for (const c in n.fixed)
      r += n.fixed[c] === -1 ? 'wx-shadow ' : 'wx-fixed ';
  return (
    (r += e.rowspan > 1 ? 'wx-rowspan ' : ''),
    (r += e.colspan > 1 ? 'wx-colspan ' : ''),
    (r += e.vertical ? 'wx-vertical ' : ''),
    (r += t ? t(n) + ' ' : ''),
    r
  );
}
function Rn(n) {
  const {
      row: e,
      column: t,
      cellStyle: r = null,
      columnStyle: c = null,
      children: p,
      reorder: d,
    } = n,
    [w, a] = useWritableProp(n.focusable),
    g = useContext(te$1),
    s = useStore(g, 'focusCell'),
    u = useMemo(
      () => Ve$1(t.width, t.flexgrow, t.fixed, t.left, t.right),
      [t.width, t.flexgrow, t.fixed, t.left, t.right],
    );
  function x2(m, D2) {
    let L2 = 'wx-cell';
    return (
      (L2 += t.fixed ? ' ' + (t.fixed === -1 ? 'wx-shadow' : 'wx-fixed') : ''),
      (L2 += m ? ' ' + m(t) : ''),
      (L2 += D2 ? ' ' + D2(e, t) : ''),
      (L2 += t.treetoggle ? ' wx-tree-cell' : ''),
      L2
    );
  }
  const N2 = useMemo(() => x2(c, r), [c, r, t, e]),
    C2 = useMemo(
      () =>
        typeof t.draggable == 'function'
          ? t.draggable(e, t) !== false
          : t.draggable,
      [t, e],
    ),
    l = useRef(null);
  useEffect(() => {
    const m = s?.row === e.id && s?.column === t.id;
    l.current && w && m && l.current.focus();
  }, [s, w, e.id, t.id]);
  const y2 = useCallback(() => {
    w &&
      !s &&
      g.exec('focus-cell', {
        row: e.id,
        column: t.id,
        eventSource: 'focus',
      });
  }, [g, w, s, e.id, t.id]);
  useEffect(
    () => () => {
      w && s && (g.exec('focus-cell', { eventSource: 'destroy' }), a(false));
    },
    [g, a],
  );
  const f = useMemo(() => {
      const m = (t.fixed && t.fixed.left === -1) || t.fixed.right === -1,
        D2 = t.fixed && t.fixed.right;
      return [N2, m ? 'wx-shadow' : '', D2 ? 'wx-fixed-right' : '']
        .filter(Boolean)
        .join(' ');
    }, [N2, t]),
    v$1 = t.cell;
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-TSCaXsGV ' + f,
    ref: l,
    onFocus: y2,
    style: u,
    'data-row-id': e.id,
    'data-col-id': t.id,
    tabIndex: w ? '0' : '-1',
    role: 'gridcell',
    'aria-colindex': t._colindex,
    'aria-readonly': t.editor ? void 0 : true,
    children: [
      d && t.draggable
        ? C2
          ? /* @__PURE__ */ jsx('i', {
              'draggable-data': 'true',
              className: 'wx-TSCaXsGV wx-draggable wxi-drag',
            })
          : /* @__PURE__ */ jsx('i', {
              className: 'wx-TSCaXsGV wx-draggable-stub',
            })
        : null,
      t.treetoggle
        ? /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsx('span', {
                style: { marginLeft: `${e.$level * 28}px` },
              }),
              e.$count
                ? /* @__PURE__ */ jsx('i', {
                    'data-action': 'toggle-row',
                    className: `wx-TSCaXsGV wx-table-tree-toggle wxi-menu-${e.open !== false ? 'down' : 'right'}`,
                  })
                : null,
            ],
          })
        : null,
      v$1
        ? /* @__PURE__ */ jsx(v$1, {
            api: g,
            row: e,
            column: t,
            onAction: ({ action: m, data: D2 }) => g.exec(m, D2),
          })
        : p
          ? p()
          : v(e, t),
    ],
  });
}
function ut(n, e) {
  let t, r;
  function c(w) {
    (t = w.clientX),
      (n.style.opacity = 1),
      (document.body.style.cursor = 'ew-resize'),
      (document.body.style.userSelect = 'none'),
      window.addEventListener('mousemove', p),
      window.addEventListener('mouseup', d),
      e && e.down && e.down(n);
  }
  function p(w) {
    (r = w.clientX - t), e && e.move && e.move(r);
  }
  function d() {
    (n.style.opacity = ''),
      (document.body.style.cursor = ''),
      (document.body.style.userSelect = ''),
      e && e.up && e.up(r),
      window.removeEventListener('mousemove', p),
      window.removeEventListener('mouseup', d);
  }
  return (
    n.addEventListener('mousedown', c),
    {
      destroy() {
        n.removeEventListener('mousedown', c);
      },
    }
  );
}
function Nn({ filter: n, column: e, action: t, filterValue: r }) {
  function c({ value: p }) {
    t({ value: p, key: e.id });
  }
  return /* @__PURE__ */ jsx(de$3, {
    ...(n.config ?? {}),
    value: r,
    onChange: c,
  });
}
function Dn({ filter: n, column: e, action: t, filterValue: r }) {
  const c = useContext(te$1),
    p = useStore(c, 'flatData'),
    d = useMemo(() => n?.config?.options || e?.options || a(), [n, e, p]),
    w = useMemo(() => n?.config?.template, [n]);
  function a() {
    const u = [];
    return (
      p.forEach((x2) => {
        const N2 = S(x2, e);
        u.includes(N2) || u.push(N2);
      }),
      u.map((x2) => ({ id: x2, label: x2 }))
    );
  }
  function g({ value: u }) {
    t({ value: u, key: e.id });
  }
  function s(u) {
    u.key !== 'Tab' && u.preventDefault();
  }
  return /* @__PURE__ */ jsx('div', {
    style: { width: '100%' },
    onKeyDown: s,
    children: /* @__PURE__ */ jsx(Pt$1, {
      placeholder: '',
      clear: true,
      ...(n?.config ?? {}),
      options: d,
      value: r,
      onChange: g,
      children: (u) => (w ? w(u) : u.label),
    }),
  });
}
const Ln = {
  text: Nn,
  richselect: Dn,
};
function En({ filter: n, column: e }) {
  const t = useContext(te$1),
    r = useStore(t, 'filterValues');
  function c(d) {
    t.exec('filter-rows', d);
  }
  const p = useMemo(() => Ln[n.type], [n.type]);
  return /* @__PURE__ */ jsx(p, {
    filter: n,
    column: e,
    action: c,
    filterValue: r[e.id],
  });
}
function Tn(n) {
  const {
      cell: e,
      column: t,
      row: r,
      lastRow: c,
      sortRow: p,
      columnStyle: d,
      bodyHeight: w,
      hasSplit: a,
    } = n,
    g = useContext(te$1),
    s = useStore(g, 'sortMarks'),
    u = useMemo(() => (s ? s[t.id] : void 0), [s, t.id]),
    x2 = useRef(),
    N2 = useCallback(
      (T2) => {
        x2.current = e.flexgrow ? T2.parentNode.clientWidth : e.width;
      },
      [e.flexgrow, e.width],
    ),
    C2 = useCallback(
      (T2, ee2) => {
        g.exec('resize-column', {
          id: e.id,
          width: Math.max(1, (x2.current || 0) + T2),
          inProgress: ee2,
        });
      },
      [g, e.id],
    ),
    l = useCallback((T2) => C2(T2, true), [C2]),
    y2 = useCallback((T2) => C2(T2, false), [C2]),
    f = useCallback(
      (T2) => {
        !t.sort ||
          e.filter ||
          g.exec('sort-rows', { key: e.id, add: T2.ctrlKey });
      },
      [g, e.id, e.filter, t.sort],
    ),
    v2 = useCallback(
      (T2) => {
        T2 && T2.stopPropagation(),
          g.exec('collapse-column', { id: e.id, row: r });
      },
      [g, e.id, r],
    ),
    m = useCallback(
      (T2) => {
        T2.key === 'Enter' && v2();
      },
      [v2],
    ),
    D2 = useCallback(
      (T2) => {
        T2.key === 'Enter' && !e.filter && f(T2);
      },
      [f, e.filter],
    ),
    L2 = useMemo(() => e.collapsed && t.collapsed, [e.collapsed, t.collapsed]),
    A2 = useMemo(
      () => L2 && !a && e.collapsible !== 'header',
      [L2, a, e.collapsible],
    ),
    b2 = useMemo(
      () => (A2 ? { top: -w / 2, position: 'absolute' } : {}),
      [A2, w],
    ),
    W3 = useMemo(
      () =>
        Ve$1(
          e.width,
          e.flexgrow,
          t.fixed,
          t.left,
          e.right ?? t.right,
          e.height + (L2 && A2 ? w : 0),
        ),
      [
        e.width,
        e.flexgrow,
        t.fixed,
        t.left,
        e.right,
        t.right,
        e.height,
        L2,
        A2,
        w,
      ],
    ),
    Q2 = useMemo(() => Nt(t, e, d), [t, e, d]),
    B2 = useCallback(
      () =>
        Object.fromEntries(Object.entries(e).filter(([T2]) => T2 !== 'cell')),
      [e],
    ),
    M2 = `wx-cell ${Q2} ${e.css || ''} wx-collapsed`,
    G2 = [
      'wx-cell',
      Q2,
      e.css || '',
      e.filter ? 'wx-filter' : '',
      t.fixed && t.fixed.right ? 'wx-fixed-right' : '',
    ]
      .filter(Boolean)
      .join(' '),
    z2 = useRef(null);
  return (
    useEffect(() => {
      const T2 = z2.current;
      if (!T2) return;
      const ee2 = ut(T2, { down: N2, move: l, up: y2 });
      return () => {
        typeof ee2 == 'function' && ee2();
      };
    }, [N2, l, y2, ut]),
    L2
      ? /* @__PURE__ */ jsx('div', {
          className: 'wx-RsQD74qC ' + M2,
          style: W3,
          role: 'button',
          'aria-label': `Expand column ${e.text || ''}`,
          'aria-expanded': !e.collapsed,
          tabIndex: 0,
          onKeyDown: m,
          onClick: v2,
          'data-header-id': t.id,
          children: /* @__PURE__ */ jsx('div', {
            className: 'wx-RsQD74qC wx-text',
            style: b2,
            children: e.text || '',
          }),
        })
      : /* @__PURE__ */ jsxs('div', {
          className: 'wx-RsQD74qC ' + G2,
          style: W3,
          onClick: f,
          'data-header-id': t.id,
          tabIndex: !e._hidden && t.sort && !e.filter ? 0 : void 0,
          role: 'columnheader',
          'aria-colindex': e._colindex,
          'aria-colspan': e.colspan > 1 ? e.colspan : void 0,
          'aria-rowspan': e.rowspan > 1 ? e.rowspan : void 0,
          'aria-sort':
            !u?.order || e.filter
              ? 'none'
              : u?.order === 'asc'
                ? 'ascending'
                : 'descending',
          onKeyDown: D2,
          children: [
            e.collapsible
              ? /* @__PURE__ */ jsx('div', {
                  className: 'wx-RsQD74qC wx-collapse',
                  role: 'button',
                  'aria-label': e.collapsed
                    ? 'Expand column'
                    : 'Collapse column',
                  'aria-expanded': !e.collapsed,
                  tabIndex: 0,
                  onKeyDown: m,
                  onClick: v2,
                  children: /* @__PURE__ */ jsx('i', {
                    className: `wx-RsQD74qC wxi-angle-${e.collapsed ? 'down' : 'right'}`,
                  }),
                })
              : null,
            e.cell
              ? (() => {
                  const T2 = e.cell;
                  return /* @__PURE__ */ jsx(T2, {
                    api: g,
                    cell: B2(),
                    column: t,
                    row: r,
                    onAction: ({ action: ee2, data: Re2 }) => g.exec(ee2, Re2),
                  });
                })()
              : e.filter
                ? /* @__PURE__ */ jsx(En, { filter: e.filter, column: t })
                : /* @__PURE__ */ jsx('div', {
                    className: 'wx-RsQD74qC wx-text',
                    children: e.text || '',
                  }),
            t.resize && c && !e._hidden
              ? /* @__PURE__ */ jsx('div', {
                  className: 'wx-RsQD74qC wx-grip',
                  role: 'presentation',
                  'aria-label': 'Resize column',
                  ref: z2,
                  onClick: (T2) => T2.stopPropagation(),
                  children: /* @__PURE__ */ jsx('div', {}),
                })
              : null,
            p
              ? /* @__PURE__ */ jsx('div', {
                  className: 'wx-RsQD74qC wx-sort',
                  children: u
                    ? /* @__PURE__ */ jsxs(Fragment, {
                        children: [
                          typeof u.index < 'u'
                            ? /* @__PURE__ */ jsx('div', {
                                className: 'wx-RsQD74qC wx-order',
                                children: u.index + 1,
                              })
                            : null,
                          /* @__PURE__ */ jsx('i', {
                            className: `wx-RsQD74qC wxi-arrow-${u.order === 'asc' ? 'up' : 'down'}`,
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
function $n({ cell: n, column: e, row: t, columnStyle: r }) {
  const c = useContext(te$1),
    p = useMemo(
      () =>
        Ve$1(
          n?.width,
          n?.flexgrow,
          e?.fixed,
          e?.left,
          n?.right ?? e?.right,
          n?.height,
        ),
      [n?.width, n?.flexgrow, e?.fixed, e?.left, n?.right, e?.right, n?.height],
    ),
    d = useMemo(() => Nt(e, n, r), [e, n, r]),
    w = useCallback(
      () =>
        Object.fromEntries(
          Object.entries(n || {}).filter(([g]) => g !== 'cell'),
        ),
      [n],
    ),
    a =
      `wx-6Sdi3Dfd wx-cell ${d || ''} ${n?.css || ''}` +
      (e?.fixed && e?.fixed.right ? ' wx-fixed-right' : '');
  return /* @__PURE__ */ jsx('div', {
    className: a,
    style: p,
    children:
      !e?.collapsed && !n?.collapsed
        ? n?.cell
          ? Pt$2.createElement(n.cell, {
              api: c,
              cell: w(),
              column: e,
              row: t,
              onAction: ({ action: g, data: s }) => c.exec(g, s),
            })
          : /* @__PURE__ */ jsx('div', {
              className: 'wx-6Sdi3Dfd wx-text',
              children: n?.text || '',
            })
        : null,
  });
}
function ft({
  deltaLeft: n,
  contentWidth: e,
  columns: t,
  type: r = 'header',
  columnStyle: c,
  bodyHeight: p,
}) {
  const d = useContext(te$1),
    w = useStore(d, '_sizes'),
    a = useStore(d, 'split'),
    g = useMemo(() => w?.[`${r}RowHeights`], [w, r]),
    s = useMemo(() => {
      let l = [];
      if (t && t.length) {
        const y2 = t[0][r].length;
        for (let f = 0; f < y2; f++) {
          let v2 = 0;
          l.push([]),
            t.forEach((m, D2) => {
              const L2 = { ...m[r][f] };
              if ((v2 || l[f].push(L2), L2.colspan > 1)) {
                if (((v2 = L2.colspan - 1), !A() && m.right)) {
                  let A2 = m.right;
                  for (let b2 = 1; b2 < L2.colspan; b2++)
                    A2 -= t[D2 + b2].width;
                  L2.right = A2;
                }
              } else v2 && v2--;
            });
        }
      }
      return l;
    }, [t, r]),
    u = useMemo(() => a?.left || a?.right, [a]);
  function x2(l) {
    return t.find((y2) => y2.id === l);
  }
  function N2(l, y2) {
    let f = y2;
    return l.rowspan && (f += l.rowspan - 1), f === s.length - 1;
  }
  function C2(l, y2, f) {
    if (!f.sort) return false;
    for (let v2 = s.length - 1; v2 >= 0; v2--) {
      const m = f.header[v2];
      if (!m.filter && !m._hidden) return y2 === v2;
    }
    return N2(l, y2);
  }
  return /* @__PURE__ */ jsx('div', {
    className: `wx-sAsPVaUK wx-${r}`,
    style: { paddingLeft: `${n}px`, width: `${e}px` },
    role: 'rowgroup',
    children: s.map((l, y2) =>
      /* @__PURE__ */ jsx(
        'div',
        {
          className:
            r === 'header' ? 'wx-sAsPVaUK wx-h-row' : 'wx-sAsPVaUK wx-f-row',
          style: { height: `${g?.[y2]}px`, display: 'flex' },
          role: 'row',
          children: l.map((f) => {
            const v2 = x2(f.id);
            return r === 'header'
              ? /* @__PURE__ */ jsx(
                  Tn,
                  {
                    cell: f,
                    columnStyle: c,
                    column: v2,
                    row: y2,
                    lastRow: N2(f, y2),
                    bodyHeight: p,
                    sortRow: C2(f, y2, v2),
                    hasSplit: u,
                  },
                  f.id,
                )
              : /* @__PURE__ */ jsx(
                  $n,
                  {
                    cell: f,
                    columnStyle: c,
                    column: x2(f.id),
                    row: y2,
                  },
                  f.id,
                );
          }),
        },
        y2,
      ),
    ),
  });
}
function kn({ overlay: n }) {
  const e = useContext(te$1);
  function t(c) {
    return typeof c == 'function';
  }
  const r = n;
  return /* @__PURE__ */ jsx('div', {
    className: 'wx-1ty666CQ wx-overlay',
    children: t(n)
      ? /* @__PURE__ */ jsx(r, {
          onAction: ({ action: c, data: p }) => e.exec(c, p),
        })
      : n,
  });
}
function Hn(n) {
  const { actions: e, editor: t } = n,
    [r, c] = useState(t?.value || ''),
    p = useRef(null);
  useEffect(() => {
    p.current && p.current.focus();
  }, []);
  function d() {
    p.current && (c(p.current.value), e.updateValue(p.current.value));
  }
  function w({ key: a }) {
    a === 'Enter' && e.save();
  }
  return /* @__PURE__ */ jsx('input', {
    className: 'wx-e7Ao5ejY wx-text',
    onInput: d,
    onKeyDown: w,
    ref: p,
    type: 'text',
    value: r,
  });
}
function Mn({ actions: n, editor: e, onAction: t }) {
  const [r, c] = useState(e?.value),
    [p, d] = useState(e?.renderedValue),
    [w, a] = useState(e?.options || []),
    g = useMemo(() => e?.config?.template, [e]),
    s = useMemo(() => e?.config?.cell, [e]),
    u = useMemo(() => (w || []).findIndex((v2) => v2.id === r), [w, r]),
    x2 = useRef(null),
    N2 = useRef(null),
    C2 = useCallback(
      (v2) => {
        (x2.current = v2.navigate), (N2.current = v2.keydown), x2.current(u);
      },
      [u, x2],
    ),
    l = useCallback(
      (v2) => {
        const m = v2?.target?.value ?? '';
        d(m);
        const D2 = m
          ? (e?.options || []).filter((L2) =>
              (L2.label || '').toLowerCase().includes(m.toLowerCase()),
            )
          : e?.options || [];
        a(D2), D2.length ? x2.current(-1 / 0) : x2.current(null);
      },
      [e],
    ),
    y2 = useRef(null);
  useEffect(() => {
    y2.current && y2.current.focus();
  }, []),
    useEffect(() => {
      c(e?.value), d(e?.renderedValue), a(e?.options || []);
    }, [e]);
  const f = useCallback(
    ({ id: v2 }) => {
      n.updateValue(v2), n.save();
    },
    [n],
  );
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx('input', {
        className: 'wx-0UYfSd1x wx-input',
        ref: y2,
        value: p ?? '',
        onChange: l,
        onKeyDown: (v2) => (N2.current ? N2.current(v2, u) : void 0),
      }),
      /* @__PURE__ */ jsx(ue$2, {
        items: w,
        onReady: C2,
        onSelect: f,
        children: ({ option: v2 }) =>
          g
            ? g(v2)
            : s
              ? /* @__PURE__ */ jsx(s, { data: v2, onAction: t })
              : v2.label,
      }),
    ],
  });
}
function An({ actions: n, editor: e, onAction: t }) {
  const [r] = useState(() => e.value || /* @__PURE__ */ new Date()),
    [c] = useState(() => e.config?.template),
    [p] = useState(() => e.config?.cell);
  function d({ value: a }) {
    n.updateValue(a), n.save();
  }
  const w = useRef(null);
  return (
    useEffect(() => {
      w.current && w.current.focus(),
        typeof window < 'u' &&
          window.getSelection &&
          window.getSelection().removeAllRanges();
    }, []),
    /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx('div', {
          className: 'wx-lNWNYUb6 wx-value',
          ref: w,
          tabIndex: 0,
          onClick: () => n.cancel(),
          onKeyDown: (a) => a.preventDefault(),
          children: c
            ? c(r)
            : p
              ? /* @__PURE__ */ jsx(p, { data: e.value, onAction: t })
              : /* @__PURE__ */ jsx('span', {
                  className: 'wx-lNWNYUb6 wx-text',
                  children: e.renderedValue,
                }),
        }),
        /* @__PURE__ */ jsx(te$4, {
          width: 'auto',
          children: /* @__PURE__ */ jsx(Xe$1, {
            value: r,
            onChange: d,
            buttons: e.config?.buttons,
          }),
        }),
      ],
    })
  );
}
function In(n) {
  const { actions: e, editor: t } = n,
    r = n.onAction ?? n.onaction,
    c = t.config || {},
    [p] = useState(t.options.find((l) => l.id === t.value)),
    [d] = useState(t.value),
    [w] = useState(t.options),
    a = useMemo(() => w.findIndex((l) => l.id === d), [w, d]);
  function g({ id: l }) {
    e.updateValue(l), e.save();
  }
  let s;
  const [u, x2] = useState();
  function N2(l) {
    (s = l.navigate), x2(() => l.keydown), s(a);
  }
  const C2 = useRef(null);
  return (
    useEffect(() => {
      C2.current && C2.current.focus(),
        typeof window < 'u' &&
          window.getSelection &&
          window.getSelection().removeAllRanges();
    }, []),
    /* @__PURE__ */ jsxs(Fragment, {
      children: [
        /* @__PURE__ */ jsx('div', {
          ref: C2,
          className: 'wx-ywGRk611 wx-value',
          tabIndex: 0,
          onClick: () => e.cancel(),
          onKeyDown: (l) => {
            u(l, a), l.preventDefault();
          },
          children: c.template
            ? c.template(p)
            : c.cell
              ? (() => {
                  const l = c.cell;
                  return /* @__PURE__ */ jsx(l, { data: p, onAction: r });
                })()
              : /* @__PURE__ */ jsx('span', {
                  className: 'wx-ywGRk611 wx-text',
                  children: t.renderedValue,
                }),
        }),
        /* @__PURE__ */ jsx(ue$2, {
          items: w,
          onReady: N2,
          onSelect: g,
          children: ({ option: l }) =>
            c.template
              ? c.template(l)
              : c.cell
                ? (() => {
                    const y2 = c.cell;
                    return /* @__PURE__ */ jsx(y2, { data: l, onAction: r });
                  })()
                : l.label,
        }),
      ],
    })
  );
}
const Vn = {
  text: Hn,
  combo: Mn,
  datepicker: An,
  richselect: In,
};
function zn({ column: n, row: e }) {
  const t = useContext(te$1),
    r = useStore(t, 'editor'),
    c = useCallback(
      (C2, l) => {
        t.exec('close-editor', { ignore: C2 }),
          l &&
            t.exec('focus-cell', {
              ...l,
              eventSource: 'click',
            });
      },
      [t],
    ),
    p = useCallback(
      (C2) => {
        const l = C2 ? null : { row: r?.id, column: r?.column };
        c(false, l);
      },
      [r, c],
    ),
    d = useCallback(() => {
      c(true, { row: r?.id, column: r?.column });
    }, [r, c]),
    w = useCallback(
      (C2) => {
        t.exec('editor', { value: C2 });
      },
      [t],
    ),
    a = useCallback(
      (C2) => {
        C2.key === 'Enter' && r && d();
      },
      [r, d],
    ),
    g = useMemo(
      () => Ve$1(n.width, n.flexgrow, n.fixed, n.left, n.right),
      [n.width, n.flexgrow, n.fixed, n.left, n.right],
    ),
    s = useMemo(() => {
      let C2 = n.editor;
      typeof C2 == 'function' && (C2 = C2(e, n));
      let l = typeof C2 == 'string' ? C2 : C2.type;
      return Vn[l];
    }, [n, e]),
    u = useRef(null);
  useEffect(() => {
    if (!u.current) return;
    const C2 = clickOutside(u.current, () => p(true));
    return () => {
      typeof C2 == 'function' && C2();
    };
  }, [p]),
    useEffect(() => {
      u.current && typeof g == 'string' && u.current.setAttribute('style', g);
    }, [g]);
  const x2 = typeof e.$parent < 'u' ? 'gridcell' : 'cell',
    N2 = typeof e.$parent < 'u' ? !n.editor : void 0;
  return /* @__PURE__ */ jsx('div', {
    className: 'wx-8l724t2g wx-cell wx-editor',
    ref: u,
    style: typeof g == 'object' && g !== null ? g : void 0,
    role: x2,
    'aria-readonly': N2,
    tabIndex: -1,
    onClick: (C2) => C2.stopPropagation(),
    onDoubleClick: (C2) => C2.stopPropagation(),
    onKeyDown: a,
    children: s
      ? /* @__PURE__ */ jsx(s, {
          editor: r,
          actions: { save: p, cancel: d, updateValue: w },
          onAction: ({ action: C2, data: l }) => t.exec(C2, l),
        })
      : null,
  });
}
function ht(n) {
  const { columns: e, type: t, columnStyle: r } = n,
    c = useContext(te$1),
    { filterValues: p, _columns: d, _sizes: w } = c.getState();
  function a(g) {
    return r ? ' ' + r(g) : '';
  }
  return /* @__PURE__ */ jsx(Fragment, {
    children: e.map((g, s) =>
      /* @__PURE__ */ jsx(
        'tr',
        {
          children: g.map((u) => {
            const x2 = d.find((l) => l.id == u.id),
              N2 = `wx-print-cell-${t}${a(x2)}${u.filter ? ' wx-print-cell-filter' : ''}${u.vertical ? ' wx-vertical' : ''}`,
              C2 = u.cell;
            return /* @__PURE__ */ jsx(
              'th',
              {
                style: styleObject(ae(u, w.columnWidth)),
                className: 'wx-Gy81xq2u ' + N2,
                rowSpan: u.rowspan,
                colSpan: u.colspan,
                children: C2
                  ? /* @__PURE__ */ jsx(C2, {
                      api: c,
                      cell: Object.fromEntries(
                        Object.entries(u).filter(([l]) => l !== 'cell'),
                      ),
                      column: x2,
                      row: s,
                    })
                  : u.filter
                    ? /* @__PURE__ */ jsx('div', {
                        className: 'wx-Gy81xq2u wx-print-filter',
                        children: le$1(p, d, u),
                      })
                    : /* @__PURE__ */ jsx('div', {
                        className: 'wx-Gy81xq2u wx-text',
                        children: u.text ?? '',
                      }),
              },
              u.id,
            );
          }),
        },
        s,
      ),
    ),
  });
}
function Kn(n) {
  const {
      columns: e,
      rowStyle: t,
      columnStyle: r,
      cellStyle: c,
      header: p,
      footer: d,
      reorder: w,
    } = n,
    a = useContext(te$1),
    { flatData: g, _sizes: s } = a.getState(),
    u = p && ne$1(e, 'header', s.headerRowHeights),
    x2 = d && ne$1(e, 'footer', s.footerRowHeights);
  function N2(l, y2) {
    let f = '';
    return (f += r ? ' ' + r(y2) : ''), (f += c ? ' ' + c(l, y2) : ''), f;
  }
  function C2(l, y2) {
    return typeof y2.draggable == 'function'
      ? y2.draggable(l, y2) !== false
      : y2.draggable;
  }
  return /* @__PURE__ */ jsxs('table', {
    className: `wx-8NTMLH0z wx-print-grid ${e.some((l) => l.flexgrow) ? 'wx-flex-columns' : ''}`,
    children: [
      p
        ? /* @__PURE__ */ jsx('thead', {
            children: /* @__PURE__ */ jsx(ht, {
              columns: u,
              type: 'header',
              columnStyle: r,
            }),
          })
        : null,
      /* @__PURE__ */ jsx('tbody', {
        children: g.map((l, y2) =>
          /* @__PURE__ */ jsx(
            'tr',
            {
              className: 'wx-8NTMLH0z wx-row' + (t ? ' ' + t(l) : ''),
              children: e.map((f) =>
                f.collapsed
                  ? null
                  : /* @__PURE__ */ jsxs(
                      'td',
                      {
                        className: `wx-8NTMLH0z wx-print-cell wx-cell ${N2(l, f)}`,
                        style: styleObject(ae(f, s.columnWidth)),
                        children: [
                          w && f.draggable
                            ? /* @__PURE__ */ jsx('span', {
                                className: 'wx-8NTMLH0z wx-print-draggable',
                                children: C2(l, f)
                                  ? /* @__PURE__ */ jsx('i', {
                                      className: 'wx-8NTMLH0z wxi-drag',
                                    })
                                  : null,
                              })
                            : null,
                          f.treetoggle
                            ? /* @__PURE__ */ jsxs(Fragment, {
                                children: [
                                  /* @__PURE__ */ jsx('span', {
                                    style: { marginLeft: l.$level * 28 + 'px' },
                                  }),
                                  l.$count
                                    ? /* @__PURE__ */ jsx('i', {
                                        className: `wx-8NTMLH0z wx-print-grid-tree-toggle wxi-menu-${l.open !== false ? 'down' : 'right'}`,
                                      })
                                    : null,
                                ],
                              })
                            : null,
                          f.cell
                            ? (() => {
                                const v2 = f.cell;
                                return /* @__PURE__ */ jsx(v2, {
                                  api: a,
                                  row: l,
                                  column: f,
                                });
                              })()
                            : /* @__PURE__ */ jsx('span', {
                                children: v(l, f),
                              }),
                        ],
                      },
                      f.id,
                    ),
              ),
            },
            y2,
          ),
        ),
      }),
      d
        ? /* @__PURE__ */ jsx('tfoot', {
            children: /* @__PURE__ */ jsx(ht, {
              columns: x2,
              type: 'footer',
              columnStyle: r,
            }),
          })
        : null,
    ],
  });
}
function Pn(n) {
  const { config: e, ...t } = n,
    r = useContext(te$1),
    { _skin: c, _columns: p } = r.getState(),
    d = useMemo(() => se$2(p, e), []),
    w = useRef(null);
  return (
    useEffect(() => {
      const a = document.body;
      a.classList.add('wx-print');
      const g = w.current;
      if (!g) return;
      const s = g.cloneNode(true);
      a.appendChild(s);
      const u = `@media print { @page { size: ${e.paper} ${e.mode}; }`,
        x2 = document.createElement('style');
      x2.setAttribute('type', 'text/css'),
        x2.setAttribute('media', 'print'),
        document.getElementsByTagName('head')[0].appendChild(x2),
        x2.appendChild(document.createTextNode(u)),
        window.print(),
        x2.remove(),
        a.classList.remove('wx-print'),
        s.remove();
    }, []),
    /* @__PURE__ */ jsx('div', {
      className: `wx-4zwCKA7C wx-${c}-theme wx-print-container`,
      ref: w,
      children: d.map((a, g) =>
        /* @__PURE__ */ jsx(
          'div',
          {
            className: 'wx-4zwCKA7C wx-print-grid-wrapper',
            children: /* @__PURE__ */ jsx(Kn, { columns: a, ...t }),
          },
          g,
        ),
      ),
    })
  );
}
function On(n) {
  const {
      header: e,
      footer: t,
      overlay: r,
      multiselect: c,
      reorder: p,
      onreorder: d,
      rowStyle: w,
      columnStyle: a,
      cellStyle: g,
      autoRowHeight: s,
      resize: u,
      clientWidth: x2,
      clientHeight: N2,
      responsiveLevel: C2,
    } = n,
    l = useContext(te$1),
    y2 = useStore(l, 'dynamic'),
    f = useStore(l, '_columns'),
    v2 = useStore(l, 'flatData'),
    m = useStore(l, 'split'),
    D2 = useStore(l, '_sizes'),
    [L2, A2] = useStoreWithCounter(l, 'selectedRows'),
    b2 = useStore(l, 'select'),
    W3 = useStore(l, 'editor'),
    Q2 = useStore(l, 'tree'),
    B2 = useStore(l, 'focusCell'),
    M2 = useStore(l, '_print'),
    G2 = useStore(l, 'undo'),
    [z2, T2] = useState(0);
  useEffect(() => {
    T2(At2());
  }, []);
  const [ee2, Re$12] = useState(0),
    [pe2, ze2] = useState(0),
    re2 = useMemo(() => (f || []).some((o) => !o.hidden && o.flexgrow), [f]),
    Z2 = useMemo(() => D2?.rowHeight || 0, [D2]),
    _2 = useRef(null),
    [Ke2, ye2] = useState(null),
    [se2, Ee$12] = useState(null),
    le3 = useMemo(() => {
      let o = [],
        h = 0;
      return (
        m &&
          m.left &&
          ((o = (f || [])
            .slice(0, m.left)
            .filter((R2) => !R2.hidden)
            .map((R2) => ({ ...R2 }))),
          o.forEach((R2) => {
            (R2.fixed = { left: 1 }), (R2.left = h), (h += R2.width);
          }),
          o.length && (o[o.length - 1].fixed = { left: -1 })),
        { columns: o, width: h }
      );
    }, [m, f]),
    ie2 = useMemo(() => {
      let o = [],
        h = 0;
      if (m && m.right) {
        o = (f || [])
          .slice(m.right * -1)
          .filter((R2) => !R2.hidden)
          .map((R2) => ({ ...R2 }));
        for (let R2 = o.length - 1; R2 >= 0; R2--) {
          const k2 = o[R2];
          (k2.fixed = { right: 1 }), (k2.right = h), (h += k2.width);
        }
        o.length && (o[0].fixed = { right: -1 });
      }
      return { columns: o, width: h };
    }, [m, f]),
    X2 = useMemo(() => {
      const o = (f || [])
        .slice(m?.left || 0, (f || []).length - (m?.right ?? 0))
        .filter((h) => !h.hidden);
      return (
        o.forEach((h) => {
          h.fixed = 0;
        }),
        o
      );
    }, [f, m]),
    $2 = useMemo(
      () => (f || []).reduce((o, h) => (h.hidden || (o += h.width), o), 0),
      [f],
    ),
    we2 = 1;
  function U3(o, h, R2) {
    let k2 = h,
      O2 = o;
    if (X2.length) {
      let V2 = X2.length;
      for (let E2 = o; E2 >= 0; E2--)
        X2[E2][R2].forEach((oe2) => {
          oe2.colspan > 1 && E2 > o - oe2.colspan && E2 < V2 && (V2 = E2);
        });
      if (V2 !== X2.length && V2 < o) {
        for (let E2 = V2; E2 < o; E2++) k2 -= X2[E2].width;
        O2 = V2;
      }
    }
    return { index: O2, delta: k2 };
  }
  const Y2 = useMemo(() => {
      let o, h, R2;
      const k2 = ee2,
        O2 = ee2 + (x2 || 0);
      let V2 = 0,
        E2 = 0,
        j2 = 0,
        oe2 = 0;
      X2.forEach((fe2, Se2) => {
        k2 > j2 && ((V2 = Se2), (oe2 = j2)),
          (j2 = j2 + fe2.width),
          O2 > j2 && (E2 = Se2 + we2);
      });
      const ue2 = { header: 0, footer: 0 };
      for (let fe2 = E2; fe2 >= V2; fe2--)
        ['header', 'footer'].forEach((Se2) => {
          X2[fe2] &&
            X2[fe2][Se2].forEach((Kt2) => {
              const je2 = Kt2.colspan;
              if (je2 && je2 > 1) {
                const rt2 = je2 - (E2 - fe2 + 1);
                rt2 > 0 && (ue2[Se2] = Math.max(ue2[Se2], rt2));
              }
            });
        });
      const De2 = U3(V2, oe2, 'header'),
        Ce2 = U3(V2, oe2, 'footer'),
        Xe2 = De2.delta,
        Le2 = De2.index,
        Me2 = Ce2.delta,
        Ae2 = Ce2.index;
      return (
        re2 && $2 > (x2 || 0)
          ? (o = h = R2 = [...le3.columns, ...X2, ...ie2.columns])
          : ((o = [...le3.columns, ...X2.slice(V2, E2 + 1), ...ie2.columns]),
            (h = [
              ...le3.columns,
              ...X2.slice(Le2, E2 + ue2.header + 1),
              ...ie2.columns,
            ]),
            (R2 = [
              ...le3.columns,
              ...X2.slice(Ae2, E2 + ue2.footer + 1),
              ...ie2.columns,
            ])),
        {
          data: o || [],
          header: h || [],
          footer: R2 || [],
          d: oe2,
          df: Me2,
          dh: Xe2,
        }
      );
    }, [X2, le3, ie2, ee2, x2, re2, $2]),
    ce3 = useMemo(() => (e && D2?.headerHeight) || 0, [e, D2]),
    xe2 = useMemo(() => (t && D2?.footerHeight) || 0, [t, D2]),
    he3 = useMemo(() => (x2 && N2 ? $2 >= x2 : false), [x2, N2, $2]),
    Te2 = useMemo(
      () => (N2 || 0) - ce3 - xe2 - (he3 ? z2 : 0),
      [N2, ce3, xe2, he3, z2],
    ),
    qe2 = useMemo(() => Math.ceil((Te2 || 0) / (Z2 || 1)) + 1, [Te2, Z2]),
    Pe2 = useRef([]),
    [Qe2, Dt2] = useState(0),
    [Ze2, Lt2] = useState(void 0),
    ne2 = useMemo(() => {
      let o = 0,
        h = 0;
      if (s) {
        let O2 = pe2;
        for (; O2 > 0; ) (O2 -= Pe2.current[o] || Z2), o++;
        h = pe2 - O2;
        for (let V2 = Math.max(0, o - 2 - 1); V2 < o; V2++)
          h -= Pe2.current[o - V2] || Z2;
        o = Math.max(0, o - 2);
      } else
        (o = Math.floor(pe2 / (Z2 || 1))),
          (o = Math.max(0, o - 2)),
          (h = o * (Z2 || 0));
      const R2 = y2 ? y2.rowCount : (v2 || []).length,
        k2 = Math.min(R2, o + (qe2 || 0) + 2);
      return { d: h, start: o, end: k2 };
    }, [s, pe2, Z2, y2, v2, qe2]),
    Oe2 = useMemo(() => {
      const o = y2 ? y2.rowCount : (v2 || []).length,
        h = o * (Z2 || 0);
      return s ? Qe2 + ne2.d + (o - (Ze2 || 0)) * (Z2 || 0) : h;
    }, [y2, v2, Z2, s, Qe2, ne2.d, Ze2]),
    ae2 = useMemo(
      () =>
        x2 && N2 ? Oe2 + ce3 + xe2 >= N2 - ($2 >= (x2 || 0) ? z2 : 0) : false,
      [x2, N2, Oe2, ce3, xe2, $2, z2],
    ),
    me2 = useMemo(
      () => (re2 && $2 <= (x2 || 0) ? (x2 || 0) - 0 - (ae2 ? z2 : 0) : $2),
      [re2, $2, x2, ae2, z2, he3],
    ),
    We2 = useMemo(
      () =>
        re2 && $2 <= (x2 || 0)
          ? x2 || 0
          : me2 < (x2 || 0)
            ? $2 + (ae2 ? z2 : 0)
            : -1,
      [re2, $2, x2, me2, ae2, z2],
    ),
    Ye2 = useRef({});
  useEffect(() => {
    if (
      y2 &&
      (Ye2.current.start !== ne2.start || Ye2.current.end !== ne2.end)
    ) {
      const { start: o, end: h } = ne2;
      (Ye2.current = { start: o, end: h }),
        l && l.exec && l.exec('request-data', { row: { start: o, end: h } });
    }
  }, [y2, ne2, l]);
  const de3 = useMemo(
      () => (y2 ? v2 || [] : (v2 || []).slice(ne2.start, ne2.end)),
      [y2, v2, ne2],
    ),
    Ne2 = useMemo(
      () => (L2 || []).filter((o) => (de3 || []).some((h) => h.id === o)),
      [A2, de3],
    ),
    _e2 = useMemo(() => ne2.start, [ne2.start]),
    Et2 = useCallback((o) => {
      ze2(o.target.scrollTop), Re$12(o.target.scrollLeft);
    }, []),
    Tt2 = useCallback((o) => {
      o.shiftKey && o.preventDefault(),
        _2.current && _2.current.focus && _2.current.focus();
    }, []),
    Je2 = useCallback(() => !!(f || []).find((o) => !!o.draggable), [f]),
    Fe2 = useRef(null),
    ve2 = useRef(null),
    $t2 = useRef({
      dblclick: (o, h) => {
        const R2 = { id: o, column: locateAttr(h, 'data-col-id') };
        l.exec('open-editor', R2);
      },
      click: (o, h) => {
        if (Fe2.current) return;
        const R2 = locateAttr(h, 'data-col-id'),
          k2 = l.getState().focusCell;
        if (
          ((!k2 || k2.row !== o || k2.column !== R2) &&
            l.exec('focus-cell', { row: o, column: R2, eventSource: 'click' }),
          b2 === false)
        )
          return;
        const O2 = c && h.ctrlKey,
          V2 = c && h.shiftKey,
          E2 = l.getState().selectedRows;
        (E2.length !== 1 || E2[0] !== o) &&
          b2 &&
          l.exec('select-row', { id: o, toggle: O2, range: V2 });
      },
      'toggle-row': (o) => {
        const h = l.getRow(o);
        l.exec(h.open !== false ? 'close-row' : 'open-row', { id: o });
      },
      'ignore-click': () => false,
    }),
    $e2 = useMemo(
      () => ({
        top: ce3,
        bottom: xe2,
        left: le3.width,
        xScroll: he3,
        yScroll: ae2,
        sense: s && se2 ? se2.offsetHeight : Math.max(D2?.rowHeight || 0, 40),
        node: _2.current && _2.current.firstElementChild,
      }),
      [ce3, xe2, le3.width, he3, ae2, s, se2, D2],
    );
  function kt2(o, h) {
    const { container: R2, sourceNode: k2, from: O2 } = h;
    if (Je2() && !k2.getAttribute('draggable-data')) return false;
    ye2(O2), l.getRow(O2).open && l.exec('close-row', { id: O2, nested: true });
    const E2 = locate(k2, 'data-id'),
      j2 = E2.cloneNode(true);
    j2.classList.remove('wx-selected'),
      j2
        .querySelectorAll('[tabindex]')
        .forEach((Ce2) => Ce2.setAttribute('tabindex', '-1')),
      R2.appendChild(j2),
      Ee$12(j2);
    const oe2 = ee2 - Y2.d,
      ue2 = ae2 ? z2 : 0;
    R2.style.width =
      Math.min((x2 || 0) - ue2, re2 && $2 <= (x2 || 0) ? me2 : me2 - ue2) +
      oe2 +
      'px';
    const De2 = Ie(E2);
    (h.offset = {
      x: oe2,
      y: -Math.round(De2.height / 2),
    }),
      ve2.current || (ve2.current = o.clientY);
  }
  function Ht2(o, h) {
    const { from: R2 } = h,
      k2 = h.pos,
      O2 = Ie(_2.current);
    k2.x = O2.x;
    const V2 = $e2.top;
    if (k2.y < V2) k2.y = V2;
    else {
      const E2 =
        O2.height -
        (he3 && z2 > 0 ? z2 : Math.round($e2.sense / 2)) -
        $e2.bottom;
      k2.y > E2 && (k2.y = E2);
    }
    if (_2.current.contains(h.targetNode)) {
      const E2 = locate(h.targetNode, 'data-id'),
        j2 = id(E2?.getAttribute('data-id'));
      if (j2 && j2 !== R2) {
        h.to = j2;
        const oe2 = s ? se2?.offsetHeight : D2?.rowHeight;
        if (pe2 === 0 || k2.y > V2 + oe2 - 1) {
          const ue2 = E2.getBoundingClientRect(),
            Ce2 = Ie(se2).y,
            Xe2 = ue2.y,
            Le2 = Ce2 > Xe2 ? -1 : 1,
            Me2 = Le2 === 1 ? 'after' : 'before',
            Ae2 = Math.abs(l.getRowIndex(R2) - l.getRowIndex(j2)),
            fe2 = Ae2 !== 1 ? (Me2 === 'before' ? 'after' : 'before') : Me2;
          if (
            Ae2 === 1 &&
            ((Le2 === -1 && o.clientY > ve2.current) ||
              (Le2 === 1 && o.clientY < ve2.current))
          )
            return;
          (ve2.current = o.clientY),
            l.exec('move-item', {
              id: R2,
              target: j2,
              mode: fe2,
              inProgress: true,
            });
        }
      }
      d && d({ event: o, context: h });
    }
    mn(o, O2, h, $e2);
  }
  function Mt2(o, h) {
    const { from: R2, to: k2 } = h;
    l.exec('move-item', {
      id: R2,
      target: k2,
      inProgress: false,
    }),
      (Fe2.current = setTimeout(() => {
        Fe2.current = 0;
      }, 1)),
      ye2(null),
      Ee$12(null),
      (ve2.current = null),
      St(h);
  }
  function At2() {
    const o = document.createElement('div');
    (o.style.cssText =
      'position:absolute;left:-1000px;width:100px;padding:0px;margin:0px;min-height:100px;overflow-y:scroll;'),
      document.body.appendChild(o);
    const h = o.offsetWidth - o.clientWidth;
    return document.body.removeChild(o), h;
  }
  const It2 = useMemo(() => (We2 > 0 ? { width: `${We2}px` } : void 0), [We2]),
    et2 = useRef(null);
  function Vt2() {
    Promise.resolve().then(() => {
      let o = 0,
        h = _e2;
      const R2 = et2.current;
      R2 &&
        (Array.from(R2.children).forEach((k2, O2) => {
          (Pe2.current[_e2 + O2] = k2.offsetHeight),
            (o += k2.offsetHeight),
            h++;
        }),
        Dt2(o),
        Lt2(h));
    });
  }
  useEffect(() => {
    de3 && s && Vt2();
  }, [de3, s, _e2]);
  let [be2, ke2] = useState();
  useEffect(() => {
    if (B2 && (!b2 || !Ne2.length || Ne2.includes(B2.row))) ke2({ ...B2 });
    else if (de3.length && Y2.data.length) {
      if (
        !be2 ||
        (Ne2.length && !Ne2.includes(be2.row)) ||
        de3.findIndex((o) => o.id == be2.row) === -1 ||
        Y2.data.findIndex((o) => o.id == be2.column && !o.collapsed) === -1
      ) {
        const o = Ne2[0] || de3[0].id,
          h = Y2.data.findIndex((R2) => !R2.collapsed);
        ke2(h !== -1 ? { row: o, column: Y2.data[h].id } : null);
      }
    } else ke2(null);
  }, [B2]);
  const tt2 = useRef(null);
  useEffect(() => {
    const o = _2.current;
    if (!o) return;
    const h = fn(o, u);
    return () => {
      typeof h == 'function' && h();
    };
  }, [u]);
  const nt2 = useRef({});
  Object.assign(nt2.current, {
    start: kt2,
    move: Ht2,
    end: Mt2,
    getReorder: () => p,
    getDraggableInfo: () => ({ hasDraggable: Je2() }),
  }),
    useEffect(() => {
      const o = _2.current;
      return o ? pn(o, nt2).destroy : void 0;
    }, [p, _2.current]),
    useEffect(() => {
      const o = _2.current;
      return o
        ? Re(o, {
            keys: Sn({ undo: G2 }),
            exec: (R2) => l.exec('hotkey', R2),
          }).destroy
        : void 0;
    }, [l, G2]);
  const He2 = useRef({
    scroll: l.getReactiveState().scroll,
  });
  (He2.current.getWidth = () => (x2 || 0) - (ae2 ? z2 : 0)),
    (He2.current.getHeight = () => Te2),
    (He2.current.getScrollMargin = () => le3.width + ie2.width),
    useEffect(() => {
      Ee(tt2.current, He2.current);
    }, []);
  const ot2 = useRef(null);
  useEffect(() => {
    const o = ot2.current;
    if (!o) return;
    const h = [];
    return (
      h.push(
        clickOutside(o, () => l.exec('focus-cell', { eventSource: 'click' }))
          .destroy,
      ),
      h.push(delegateClick(o, $t2.current)),
      () => h.forEach((R2) => R2())
    );
  }, []);
  const zt2 = `wx-grid ${C2 ? `wx-responsive-${C2}` : ''}`;
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx('div', {
        className: 'wx-4VuBwK2D ' + zt2,
        style: {
          '--header-height': `${ce3}px`,
          '--footer-height': `${xe2}px`,
          '--split-left-width': `${le3.width}px`,
          '--split-right-width': `${ie2.width}px`,
        },
        children: /* @__PURE__ */ jsx('div', {
          ref: _2,
          className: 'wx-4VuBwK2D wx-table-box',
          style: It2,
          role: Q2 ? 'treegrid' : 'grid',
          'aria-colcount': Y2.data.length,
          'aria-rowcount': de3.length,
          'aria-multiselectable': Q2 && c ? true : void 0,
          tabIndex: -1,
          children: /* @__PURE__ */ jsxs('div', {
            ref: tt2,
            className: 'wx-4VuBwK2D wx-scroll',
            style: {
              overflowX: he3 ? 'scroll' : 'hidden',
              overflowY: ae2 ? 'scroll' : 'hidden',
            },
            onScroll: Et2,
            children: [
              e
                ? /* @__PURE__ */ jsx('div', {
                    className: 'wx-4VuBwK2D wx-header-wrapper',
                    children: /* @__PURE__ */ jsx(ft, {
                      contentWidth: me2,
                      deltaLeft: Y2.dh,
                      columns: Y2.header,
                      columnStyle: a,
                      bodyHeight: Te2 - +t,
                    }),
                  })
                : null,
              /* @__PURE__ */ jsxs('div', {
                ref: ot2,
                className: 'wx-4VuBwK2D wx-body',
                style: { width: `${me2}px`, height: `${Oe2}px` },
                onMouseDown: (o) => Tt2(o),
                children: [
                  r ? /* @__PURE__ */ jsx(kn, { overlay: r }) : null,
                  /* @__PURE__ */ jsx('div', {
                    ref: et2,
                    className: 'wx-4VuBwK2D wx-data',
                    style: {
                      paddingTop: `${ne2.d}px`,
                      paddingLeft: `${Y2.d}px`,
                    },
                    children: de3.map((o, h) => {
                      const R2 = L2.indexOf(o.id) !== -1,
                        k2 = Ke2 === o.id,
                        O2 =
                          'wx-row' +
                          (s ? ' wx-autoheight' : '') +
                          (w ? ' ' + w(o) : '') +
                          (R2 ? ' wx-selected' : '') +
                          (k2 ? ' wx-inactive' : ''),
                        V2 = s
                          ? { minHeight: `${Z2}px` }
                          : { height: `${Z2}px` };
                      return /* @__PURE__ */ jsx(
                        'div',
                        {
                          className: 'wx-4VuBwK2D ' + O2,
                          'data-id': o.id,
                          'data-context-id': o.id,
                          style: V2,
                          role: 'row',
                          'aria-rowindex': h,
                          'aria-expanded': o.open,
                          'aria-level': Q2 ? o.$level + 1 : void 0,
                          'aria-selected': Q2 ? R2 : void 0,
                          tabIndex: -1,
                          children: Y2.data.map((E2) =>
                            E2.collapsed
                              ? /* @__PURE__ */ jsx(
                                  'div',
                                  {
                                    className:
                                      'wx-4VuBwK2D wx-cell wx-collapsed',
                                  },
                                  E2.id,
                                )
                              : W3?.id === o.id && W3.column == E2.id
                                ? /* @__PURE__ */ jsx(
                                    zn,
                                    { row: o, column: E2 },
                                    E2.id,
                                  )
                                : /* @__PURE__ */ jsx(
                                    Rn,
                                    {
                                      row: o,
                                      column: E2,
                                      columnStyle: a,
                                      cellStyle: g,
                                      reorder: p,
                                      focusable:
                                        be2?.row === o.id &&
                                        be2?.column == E2.id,
                                    },
                                    E2.id,
                                  ),
                          ),
                        },
                        o.id,
                      );
                    }),
                  }),
                ],
              }),
              t && (v2 || []).length
                ? /* @__PURE__ */ jsx(ft, {
                    type: 'footer',
                    contentWidth: me2,
                    deltaLeft: Y2.df,
                    columns: Y2.footer,
                    columnStyle: a,
                  })
                : null,
            ],
          }),
        }),
      }),
      M2
        ? /* @__PURE__ */ jsx(Pn, {
            config: M2,
            rowStyle: w,
            columnStyle: a,
            cellStyle: g,
            header: e,
            footer: t,
            reorder: p,
          })
        : null,
    ],
  });
}
const Wn = (n) =>
    n
      .split('-')
      .map((e) => (e ? e.charAt(0).toUpperCase() + e.slice(1) : ''))
      .join(''),
  Jn = forwardRef(function (
    {
      data: e = [],
      columns: t = [],
      rowStyle: r = null,
      columnStyle: c = null,
      cellStyle: p = null,
      selectedRows: d,
      select: w = true,
      multiselect: a = false,
      header: g = true,
      footer: s = false,
      dynamic: u = null,
      overlay: x2 = null,
      reorder: N2 = false,
      onReorder: C2 = null,
      autoRowHeight: l = false,
      sizes: y2,
      split: f,
      tree: v2 = false,
      autoConfig: m = false,
      init: D2 = null,
      responsive: L2 = null,
      sortMarks: A$12,
      undo: b2 = false,
      ...W3
    },
    Q2,
  ) {
    const B2 = useRef();
    B2.current = W3;
    const M2 = useMemo(() => new ve(writable), []),
      G2 = useMemo(() => M2.in, [M2]),
      z2 = useRef(null);
    z2.current === null &&
      ((z2.current = new EventBusRouter(($2, we2) => {
        const U3 = 'on' + Wn($2);
        B2.current && B2.current[U3] && B2.current[U3](we2);
      })),
      G2.setNext(z2.current));
    const T2 = useMemo(
        () => ({
          getState: M2.getState.bind(M2),
          getReactiveState: M2.getReactive.bind(M2),
          getStores: () => ({ data: M2 }),
          exec: G2.exec,
          setNext: ($2) => ((z2.current = z2.current.setNext($2)), z2.current),
          intercept: G2.intercept.bind(G2),
          on: G2.on.bind(G2),
          detach: G2.detach.bind(G2),
          getRow: M2.getRow.bind(M2),
          getRowIndex: M2.getRowIndex.bind(M2),
          getColumn: M2.getColumn.bind(M2),
        }),
        [M2, G2],
      ),
      [ee2, Re2] = useState(0),
      [pe2, ze2] = useState(0),
      [re2, Z2] = useState(null),
      [_2, Ke2] = useState(null),
      ye2 = useMemo(() => {
        if (m && !t.length && e.length) {
          const $2 = e[0],
            we2 = [];
          for (let U3 in $2)
            if (U3 !== 'id' && U3[0] !== '$') {
              let Y2 = {
                id: U3,
                header: U3[0].toUpperCase() + U3.slice(1),
              };
              typeof m == 'object' && (Y2 = { ...Y2, ...m }), we2.push(Y2);
            }
          return we2;
        }
        return (_2 && _2.columns) ?? t;
      }, [m, t, e, _2]),
      se2 = useMemo(() => (_2 && _2.sizes) ?? y2, [_2, y2]),
      Ee2 = useCallback(
        ($2) => {
          if ((Re2($2.width), ze2($2.height), L2)) {
            const U3 =
              Object.keys(L2)
                .map(Number)
                .sort((Y2, ce3) => Y2 - ce3)
                .find((Y2) => $2.width <= Y2) ?? null;
            U3 !== re2 && (Ke2(L2[U3]), Z2(U3));
          }
        },
        [L2, re2],
      ),
      le3 = useMemo(() => {
        let $2 = !v2;
        return A() || ($2 = true), $2 ? N2 : false;
      }, [v2, N2]),
      ie2 = useContext(yt.theme),
      X2 = useRef(0);
    return (
      useEffect(() => {
        if (!X2.current) D2 && D2(T2);
        else {
          const $2 = M2.getState();
          M2.init({
            data: e,
            columns: ye2,
            split: f || $2.split,
            sizes: se2 || $2.sizes,
            selectedRows: d || $2.selectedRows,
            dynamic: u,
            tree: v2,
            sortMarks: A$12 || $2.sortMarks,
            undo: b2,
            _skin: ie2,
            _select: w,
          });
        }
        X2.current++;
      }, [M2, e, ye2, f, se2, d, u, v2, A$12, b2, ie2, w, D2, T2]),
      X2.current === 0 &&
        M2.init({
          data: e,
          columns: ye2,
          split: f || { left: 0 },
          sizes: se2 || {},
          selectedRows: d || [],
          dynamic: u,
          tree: v2,
          sortMarks: A$12 || {},
          undo: b2,
          _skin: ie2,
          select: w,
        }),
      useImperativeHandle(
        Q2,
        () => ({
          ...T2,
        }),
        [T2],
      ),
      /* @__PURE__ */ jsx(te$1.Provider, {
        value: T2,
        children: /* @__PURE__ */ jsx(ce$4, {
          words: wt,
          optional: true,
          children: /* @__PURE__ */ jsx(On, {
            header: g,
            footer: s,
            overlay: x2,
            rowStyle: r,
            columnStyle: c,
            cellStyle: p,
            reorder: le3,
            onReorder: C2,
            multiselect: a,
            autoRowHeight: l,
            clientWidth: ee2,
            clientHeight: pe2,
            responsiveLevel: re2,
            resize: Ee2,
          }),
        }),
      })
    );
  });
function Yn({ item: n }) {
  return /* @__PURE__ */ jsxs('div', {
    tabIndex: -1,
    role: 'menuitem',
    'aria-label': n.hidden ? `Show ${n.text} column` : `Hide ${n.text} column`,
    children: [
      /* @__PURE__ */ jsx('div', {
        className: 'wx-v13lZxja wx-icon' + (n.hidden ? ' wx-hidden' : ''),
        children: /* @__PURE__ */ jsx('i', {
          className: 'wx-v13lZxja wxi-eye',
        }),
      }),
      /* @__PURE__ */ jsx('span', { children: n.text }),
    ],
  });
}
function eo({ columns: n = null, api: e, children: t }) {
  useEffect(() => {
    rt('table-header', Yn);
  }, []);
  function r(a) {
    for (let g = a.header.length - 1; g >= 0; g--) {
      const s = a.header[g].text;
      if (s) return s;
    }
    return a.id;
  }
  function c(a) {
    const g = a.action;
    g && e.exec('hide-column', { id: g.id, mode: !g.hidden });
  }
  function p(a) {
    return a;
  }
  const d = useStoreLater(e, '_columns'),
    w = useMemo(() => {
      if (e) {
        const a = Array.isArray(d) ? d : [];
        return (n ? a.filter((s) => n[s.id]) : a).map((s) => {
          const u = r(s);
          return {
            id: s.id,
            text: u,
            type: 'table-header',
            hidden: s.hidden,
          };
        });
      } else return [];
    }, [e, n, d]);
  return /* @__PURE__ */ jsx(ut$1, {
    dataKey: 'headerId',
    options: w,
    onClick: c,
    at: 'point',
    resolver: p,
    children: typeof t == 'function' ? t() : t,
  });
}
setEnv(env);
function TextCell({ row, column }) {
  function getStyle(row2, col) {
    return {
      justifyContent: col.align,
      paddingLeft: `${(row2.$level - 1) * 20}px`,
    };
  }
  const CellComponent = column && column._cell;
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-pqc08MHU wx-content',
    style: getStyle(row, column),
    children: [
      row.data || row.lazy
        ? /* @__PURE__ */ jsx('i', {
            className: `wx-pqc08MHU wx-toggle-icon wxi-menu-${row.open ? 'down' : 'right'}`,
            'data-action': 'open-task',
          })
        : /* @__PURE__ */ jsx('i', {
            className: 'wx-pqc08MHU wx-toggle-placeholder',
          }),
      /* @__PURE__ */ jsx('div', {
        className: 'wx-pqc08MHU wx-text',
        children: CellComponent
          ? /* @__PURE__ */ jsx(CellComponent, { row, column })
          : row.text,
      }),
    ],
  });
}
function ActionCell({ column, cell }) {
  const action = useMemo(() => column.id, [column?.id]);
  return cell || column.id == 'add-task'
    ? /* @__PURE__ */ jsx('div', {
        style: { textAlign: column.align },
        children: /* @__PURE__ */ jsx('i', {
          className: 'wx-9DAESAHW wx-action-icon wxi-plus',
          'data-action': action,
        }),
      })
    : null;
}
function Grid(props) {
  const {
    readonly,
    compactMode,
    width: width2 = 0,
    display = 'all',
    columnWidth: columnWidthProp = 0,
    onTableAPIChange,
  } = props;
  const [columnWidth, setColumnWidthProp] = useWritableProp(columnWidthProp);
  const [tableAPI, setTableAPI] = useState();
  const i18n = useContext(yt.i18n);
  const _2 = useMemo(() => i18n.getGroup('gantt'), [i18n]);
  const api = useContext(store);
  const scrollTopVal = useStore(api, 'scrollTop');
  const cellHeightVal = useStore(api, 'cellHeight');
  const scrollTask = useStore(api, '_scrollTask');
  const selectedVal = useStore(api, '_selected');
  const areaVal = useStore(api, 'area');
  const rTasksVal = useStore(api, '_tasks');
  const scalesVal = useStore(api, '_scales');
  const columnsVal = useStore(api, 'columns');
  const sortVal = useStore(api, '_sort');
  const durationUnitVal = useStore(api, 'durationUnit');
  const touchYRef = useRef(null);
  const scrollRef = useRef(true);
  const [dragTask, setDragTask] = useState(null);
  const tasks = useMemo(() => {
    if (!rTasksVal || !areaVal) return [];
    return rTasksVal.slice(areaVal.start, areaVal.end);
  }, [rTasksVal, areaVal]);
  const execAction = useCallback(
    (id3, action) => {
      if (action === 'add-task') {
        api.exec(action, {
          target: id3,
          task: { text: _2('New Task') },
          mode: 'child',
          show: true,
        });
      } else if (action === 'open-task') {
        const task = tasks.find((a) => a.id === id3);
        if (task?.data || task?.lazy)
          api.exec(action, { id: id3, mode: !task.open });
      }
    },
    [tasks],
  );
  const onClick = useCallback(
    (e) => {
      const id3 = locateID(e);
      const action = e.target.dataset.action;
      if (action) e.preventDefault();
      if (id3) {
        if (action === 'add-task' || action === 'open-task') {
          execAction(id3, action);
        } else {
          api.exec('select-task', {
            id: id3,
            toggle: e.ctrlKey || e.metaKey,
            range: e.shiftKey,
            show: true,
          });
        }
      } else if (action === 'add-task') {
        execAction(null, action);
      }
    },
    [api, execAction],
  );
  const tableRef = useRef(null);
  const tableContainerRef = useRef(null);
  const [gridWidth, setGridWidth] = useState(0);
  const [updateFlex, setUpdateFlex] = useState(false);
  useEffect(() => {
    const node = tableContainerRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const update = () => setGridWidth(node.clientWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);
  const lastDetailRef = useRef(null);
  const reorderTasks = useCallback(
    (detail) => {
      const id3 = detail.id;
      const { before, after } = detail;
      const inProgress = detail.onMove;
      let target = before || after;
      let mode = before ? 'before' : 'after';
      if (inProgress) {
        if (mode === 'after') {
          const task = api.getTask(target);
          if (task.data?.length && task.open) {
            mode = 'before';
            target = task.data[0].id;
          }
        }
        lastDetailRef.current = { id: id3, [mode]: target };
      } else lastDetailRef.current = null;
      api.exec('move-task', {
        id: id3,
        mode,
        target,
        inProgress,
      });
    },
    [api],
  );
  const scrollDelta = useMemo(() => areaVal?.from ?? 0, [areaVal]);
  const headerHeight = useMemo(() => scalesVal?.height ?? 0, [scalesVal]);
  const scrollX = useMemo(() => {
    if (!compactMode && display !== 'grid') {
      return (columnWidth ?? 0) > (width2 ?? 0);
    } else {
      return (columnWidth ?? 0) > (gridWidth ?? 0);
    }
  }, [compactMode, display, columnWidth, width2, gridWidth]);
  const tableStyle = useMemo(() => {
    const style = {};
    if ((scrollX && display === 'all') || (display === 'grid' && scrollX)) {
      style.width = columnWidth;
    } else if (display === 'grid') {
      style.width = '100%';
    }
    return style;
  }, [scrollX, display, columnWidth]);
  const allTasks = useMemo(() => {
    if (dragTask && !tasks.find((t) => t.id === dragTask.id)) {
      return [...tasks, dragTask];
    }
    return tasks;
  }, [tasks, dragTask]);
  const cols = useMemo(() => {
    let cols2 = (columnsVal || []).map((col) => {
      col = { ...col };
      const header = col.header;
      if (typeof header === 'object') {
        const text = header.text && _2(header.text);
        col.header = { ...header, text };
      } else col.header = _2(header);
      return col;
    });
    const ti = cols2.findIndex((c) => c.id === 'text');
    const ai = cols2.findIndex((c) => c.id === 'add-task');
    if (ti !== -1) {
      if (cols2[ti].cell) cols2[ti]._cell = cols2[ti].cell;
      cols2[ti].cell = TextCell;
    }
    if (ai !== -1) {
      cols2[ai].cell = cols2[ai].cell || ActionCell;
      const header = cols2[ai].header;
      if (typeof header !== 'object') cols2[ai].header = { text: header };
      cols2[ai].header.cell = header.cell || ActionCell;
      if (readonly) {
        cols2.splice(ai, 1);
      } else {
        if (compactMode) {
          const [actionCol] = cols2.splice(ai, 1);
          cols2.unshift(actionCol);
        }
      }
    }
    if (cols2.length > 0) cols2[cols2.length - 1].resize = false;
    return cols2;
  }, [columnsVal, _2, readonly, compactMode]);
  const basis = useMemo(() => {
    if (display === 'all') return `${width2}px`;
    if (display === 'grid') return 'calc(100% - 4px)';
    return cols.find((c) => c.id === 'add-task') ? '50px' : '0';
  }, [display, width2, cols]);
  const sortMarks = useMemo(() => {
    if (allTasks && sortVal?.length) {
      const marks = {};
      sortVal.forEach(({ key, order }, index) => {
        marks[key] = {
          order,
          ...(sortVal.length > 1 && { index }),
        };
      });
      return marks;
    }
    return {};
  }, [allTasks, sortVal]);
  const checkFlex = useCallback(() => {
    return cols.some((c) => c.flexgrow && !c.hidden);
  }, []);
  const hasFlexCol = useMemo(() => {
    return checkFlex();
  }, [checkFlex, updateFlex]);
  const fitColumns = useMemo(() => {
    let filteredColumns =
      display === 'chart' ? cols.filter((c) => c.id === 'add-task') : cols;
    const containerWidth = display === 'all' ? width2 : gridWidth;
    if (!hasFlexCol) {
      let baseColumnWidth = columnWidth;
      let forceReset = false;
      if (cols.some((c) => c.$width)) {
        let actualWidth = 0;
        baseColumnWidth = cols.reduce((acc, col) => {
          if (!col.hidden) {
            actualWidth += col.width;
            acc += col.$width || col.width;
          }
          return acc;
        }, 0);
        if (actualWidth > baseColumnWidth && baseColumnWidth > containerWidth)
          forceReset = true;
      }
      if (forceReset || baseColumnWidth < containerWidth) {
        let k2 = 1;
        if (!forceReset)
          k2 = (containerWidth - 50) / (baseColumnWidth - 50 || 1);
        return filteredColumns.map((c) => {
          if (c.id !== 'add-task' && !c.hidden) {
            if (!c.$width) c.$width = c.width;
            c.width = c.$width * k2;
          }
          return c;
        });
      }
    }
    return filteredColumns;
  }, [display, cols, hasFlexCol, columnWidth, width2, gridWidth]);
  const setColumnWidth = useCallback(
    (resized) => {
      if (!checkFlex()) {
        const newColumnWidth = fitColumns.reduce((acc, col) => {
          if (resized && col.$width) col.$width = col.width;
          return acc + (col.hidden ? 0 : col.width);
        }, 0);
        if (newColumnWidth !== columnWidth) setColumnWidthProp(newColumnWidth);
      }
      setUpdateFlex(true);
      setUpdateFlex(false);
    },
    [checkFlex, fitColumns, columnWidth, setColumnWidthProp],
  );
  const adjustColumns = useCallback(() => {
    const flexCols = cols.filter((c) => c.flexgrow && !c.hidden);
    if (flexCols.length === 1)
      cols.forEach((c) => {
        if (c.$width && !c.flexgrow && !c.hidden) c.width = c.$width;
      });
  }, []);
  const onDblClick = useCallback(
    (e) => {
      if (!readonly) {
        const id3 = locateID(e);
        const column = locateAttr(e, 'data-col-id');
        const columnObj = column && cols.find((c) => c.id == column);
        if (!columnObj?.editor && id3) api.exec('show-editor', { id: id3 });
      }
    },
    [api, readonly],
    // cols is defined later; relies on latest value at call time
  );
  const endScroll = useCallback(() => {
    scrollRef.current = false;
  }, []);
  const onTouchstart = useCallback(
    (e) => {
      scrollRef.current = true;
      touchYRef.current = e.touches[0].clientY + (scrollTopVal ?? 0);
    },
    [scrollTopVal],
  );
  const onTouchmove = useCallback(
    (e) => {
      if (scrollRef.current) {
        const delta = (touchYRef.current ?? 0) - e.touches[0].clientY;
        api.exec('scroll-chart', { top: delta });
        e.preventDefault();
        return false;
      }
    },
    [api],
  );
  const sel = useMemo(
    () => (Array.isArray(selectedVal) ? selectedVal.map((o) => o.id) : []),
    [selectedVal],
  );
  useEffect(() => {
    const handler = () => endScroll();
    window.addEventListener('touchend', handler);
    return () => window.removeEventListener('touchend', handler);
  }, [endScroll]);
  const setScrollOffset = useCallback(() => {
    if (tableRef.current && allTasks !== null) {
      const body = tableRef.current.querySelector('.wx-body');
      if (body)
        body.style.top = -((scrollTopVal ?? 0) - (scrollDelta ?? 0)) + 'px';
    }
    if (tableContainerRef.current) tableContainerRef.current.scrollTop = 0;
  }, [allTasks, scrollTopVal, scrollDelta]);
  useEffect(() => {
    if (tableRef.current) {
      setScrollOffset();
    }
  }, [scrollTopVal, scrollDelta, setScrollOffset]);
  useEffect(() => {
    const tableEl = tableRef.current;
    if (!tableEl) return;
    const bodyEl = tableEl.querySelector('.wx-table-box .wx-body');
    if (!bodyEl || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      setScrollOffset();
    });
    ro.observe(bodyEl);
    return () => {
      ro.disconnect();
    };
  }, [fitColumns, tableStyle, display, basis, allTasks, setScrollOffset]);
  useEffect(() => {
    if (!scrollTask || !tableAPI) return;
    const { id: id3 } = scrollTask;
    const focusCell = tableAPI.getState().focusCell;
    if (
      focusCell &&
      focusCell.row !== id3 &&
      tableRef.current &&
      tableRef.current.contains(document.activeElement)
    ) {
      tableAPI.exec('focus-cell', {
        row: id3,
        column: focusCell.column,
      });
    }
  }, [scrollTask, tableAPI]);
  const startReorder = useCallback(
    ({ id: id3 }) => {
      if (readonly) return false;
      if (api.getTask(id3).open)
        api.exec('open-task', { id: id3, mode: false });
      const t = api.getState()._tasks.find((t2) => t2.id === id3);
      setDragTask(t || null);
      if (!t) return false;
    },
    [api, readonly],
  );
  const endReorder = useCallback(
    ({ id: id3, top }) => {
      if (lastDetailRef.current) {
        reorderTasks({ ...lastDetailRef.current, onMove: false });
      } else {
        api.exec('drag-task', {
          id: id3,
          top: top + (scrollDelta ?? 0),
          inProgress: false,
        });
      }
      setDragTask(null);
    },
    [api, reorderTasks, scrollDelta],
  );
  const moveReorder = useCallback(
    ({ id: id3, top, detail }) => {
      if (detail) {
        reorderTasks({ ...detail, onMove: true });
      }
      api.exec('drag-task', {
        id: id3,
        top: top + (scrollDelta ?? 0),
        inProgress: true,
      });
    },
    [api, reorderTasks, scrollDelta],
  );
  useEffect(() => {
    const node = tableRef.current;
    if (!node) return;
    const action = reorder(node, {
      start: startReorder,
      touchStart: endScroll,
      end: endReorder,
      move: moveReorder,
      getTask: api.getTask,
    });
    return action.destroy;
  }, [api, startReorder, endScroll, endReorder, moveReorder]);
  const handleHotkey = useCallback(
    (ev) => {
      const { key, isInput } = ev;
      if (!isInput && (key === 'arrowup' || key === 'arrowdown')) {
        ev.eventSource = 'grid';
        api.exec('hotkey', ev);
        return false;
      } else if (key === 'enter') {
        const focusCell = tableAPI?.getState().focusCell;
        if (focusCell) {
          const { row, column } = focusCell;
          if (column === 'add-task') {
            execAction(row, 'add-task');
          } else if (column === 'text') {
            execAction(row, 'open-task');
          }
        }
      }
    },
    [api, execAction, tableAPI],
  );
  const handlersStateRef = useRef(null);
  const setHandlersState = () => {
    handlersStateRef.current = {
      setTableAPI,
      handleHotkey,
      sortVal,
      api,
      adjustColumns,
      setColumnWidth,
      tasks,
      durationUnitVal,
      onTableAPIChange,
    };
  };
  setHandlersState();
  useEffect(() => {
    setHandlersState();
  }, [
    setTableAPI,
    handleHotkey,
    sortVal,
    api,
    adjustColumns,
    setColumnWidth,
    tasks,
    durationUnitVal,
    onTableAPIChange,
  ]);
  const init = useCallback((tapi) => {
    setTableAPI(tapi);
    tapi.intercept('hotkey', (ev) => handlersStateRef.current.handleHotkey(ev));
    tapi.intercept('scroll', () => false);
    tapi.intercept('select-row', () => false);
    tapi.intercept('sort-rows', (e) => {
      const sortVal2 = handlersStateRef.current.sortVal;
      const { key, add } = e;
      const keySort = sortVal2 ? sortVal2.find((s) => s.key === key) : null;
      let order = 'asc';
      if (keySort) order = !keySort || keySort.order === 'asc' ? 'desc' : 'asc';
      api.exec('sort-tasks', {
        key,
        order,
        add,
      });
      return false;
    });
    tapi.on('resize-column', () => {
      handlersStateRef.current.setColumnWidth(true);
    });
    tapi.on('hide-column', (ev) => {
      if (!ev.mode) handlersStateRef.current.adjustColumns();
      handlersStateRef.current.setColumnWidth();
    });
    tapi.intercept('update-cell', (e) => {
      const { id: id3, column, value } = e;
      const task = handlersStateRef.current.tasks.find((t) => t.id === id3);
      if (task) {
        const update = { ...task };
        let v2 = value;
        if (v2 && !isNaN(v2) && !(v2 instanceof Date)) v2 *= 1;
        update[column] = v2;
        tt(update, handlersStateRef.current.durationUnitVal, true, column);
        api.exec('update-task', {
          id: id3,
          task: update,
        });
      }
      return false;
    });
    onTableAPIChange && onTableAPIChange(tapi);
  }, []);
  return /* @__PURE__ */ jsx('div', {
    className: 'wx-rHj6070p wx-table-container',
    style: { flex: `0 0 ${basis}` },
    ref: tableContainerRef,
    children: /* @__PURE__ */ jsx('div', {
      ref: tableRef,
      style: tableStyle,
      className: 'wx-rHj6070p wx-table',
      onTouchStart: onTouchstart,
      onTouchMove: onTouchmove,
      onClick,
      onDoubleClick: onDblClick,
      children: /* @__PURE__ */ jsx(Jn, {
        init,
        sizes: {
          rowHeight: cellHeightVal,
          headerHeight: (headerHeight ?? 0) - 1,
        },
        rowStyle: (row) =>
          row.$reorder ? 'wx-rHj6070p wx-reorder-task' : 'wx-rHj6070p',
        columnStyle: (col) =>
          `wx-rHj6070p wx-text-${col.align}${col.id === 'add-task' ? ' wx-action' : ''}`,
        data: allTasks,
        columns: fitColumns,
        selectedRows: [...sel],
        sortMarks,
      }),
    }),
  });
}
function CellGrid({ borders = '' }) {
  const api = useContext(store);
  const cellWidth = useStore(api, 'cellWidth');
  const cellHeight = useStore(api, 'cellHeight');
  const nodeRef = useRef(null);
  const [color, setColor] = useState('#e4e4e4');
  useEffect(() => {
    if (typeof getComputedStyle !== 'undefined' && nodeRef.current) {
      const border = getComputedStyle(nodeRef.current).getPropertyValue(
        '--wx-gantt-border',
      );
      setColor(border ? border.substring(border.indexOf('#')) : '#1d1e261a');
    }
  }, []);
  const style = {
    width: '100%',
    height: '100%',
    background:
      cellWidth != null && cellHeight != null
        ? `url(${Sa(cellWidth, cellHeight, color, borders)})`
        : void 0,
    position: 'absolute',
  };
  return /* @__PURE__ */ jsx('div', { ref: nodeRef, style });
}
function Bars(props) {
  const {
    readonly,
    taskTemplate: TaskTemplate,
    useLink,
    useDrag,
    useProgress,
    barOnClick,
    barOnDoubleClick,
  } = props;
  const api = useContext(store);
  const [rTasksValue, rTasksCounter] = useStoreWithCounter(api, '_tasks');
  const [rLinksValue, rLinksCounter] = useStoreWithCounter(api, '_links');
  const areaValue = useStore(api, 'area');
  const scalesValue = useStore(api, '_scales');
  const taskTypesValue = useStore(api, 'taskTypes');
  const baselinesValue = useStore(api, 'baselines');
  const selectedValue = useStore(api, '_selected');
  const scrollTaskStore = useStore(api, '_scrollTask');
  const tasks = useMemo(() => {
    if (!areaValue || !Array.isArray(rTasksValue)) return [];
    const start = areaValue.start ?? 0;
    const end = areaValue.end ?? 0;
    return rTasksValue.slice(start, end).map((a) => ({ ...a }));
  }, [rTasksCounter, areaValue]);
  const lengthUnitWidth = useMemo(
    () => scalesValue.lengthUnitWidth,
    [scalesValue],
  );
  const ignoreNextClickRef = useRef(false);
  const [linkFrom, setLinkFrom] = useState(void 0);
  const [taskMove, setTaskMove] = useState(null);
  const progressFromRef = useRef(null);
  const [touched, setTouched] = useState(void 0);
  const touchTimerRef = useRef(null);
  const [totalWidth, setTotalWidth] = useState(0);
  const containerRef = useRef(null);
  const hasFocus = useMemo(() => {
    const el = containerRef.current;
    return !!(
      selectedValue.length &&
      el &&
      el.contains(document.activeElement)
    );
  }, [selectedValue, containerRef.current]);
  const focused = useMemo(() => {
    return hasFocus && selectedValue[selectedValue.length - 1]?.id;
  }, [hasFocus, selectedValue]);
  useEffect(() => {
    if (!scrollTaskStore) return;
    if (hasFocus && scrollTaskStore) {
      const { id: id3 } = scrollTaskStore;
      const node = containerRef.current?.querySelector(
        `.wx-bar[data-id='${id3}']`,
      );
      if (node) node.focus({ preventScroll: true });
    }
  }, [scrollTaskStore]);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setTotalWidth(el.offsetWidth || 0);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver((entries) => {
        if (entries[0]) {
          setTotalWidth(entries[0].contentRect.width);
        }
      });
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [containerRef.current]);
  const startDrag = useCallback(() => {
    document.body.style.userSelect = 'none';
  }, []);
  const endDrag = useCallback(() => {
    document.body.style.userSelect = '';
  }, []);
  const getMoveMode = useCallback(
    (node, e, task) => {
      if (!task) task = api.getTask(getID(node));
      if (task.type === 'milestone' || task.type == 'summary') return '';
      const rect = node.getBoundingClientRect();
      const p = (e.clientX - rect.left) / rect.width;
      let delta = 0.2 / (rect.width > 200 ? rect.width / 200 : 1);
      if (p < delta) return 'start';
      if (p > 1 - delta) return 'end';
      return '';
    },
    [api],
  );
  const down = useCallback(
    (node, point) => {
      const { clientX } = point;
      const id3 = getID(node);
      const task = api.getTask(id3);
      const css = point.target.classList;
      if (!readonly) {
        if (css.contains('wx-progress-marker')) {
          const { progress } = api.getTask(id3);
          progressFromRef.current = {
            id: id3,
            x: clientX,
            progress,
            dx: 0,
            node,
            marker: point.target,
          };
          point.target.classList.add('wx-progress-in-drag');
        } else {
          const mode = getMoveMode(node, point, task) || 'move';
          setTaskMove({
            id: id3,
            mode,
            x: clientX,
            dx: 0,
            l: task.$x,
            w: task.$w,
          });
        }
        startDrag();
      }
    },
    [api, readonly, getMoveMode, startDrag],
  );
  const mousedown = useCallback(
    (e) => {
      if (e.button !== 0) return;
      const node = locate(e);
      if (!node) return;
      down(node, e);
    },
    [readonly, lengthUnitWidth, totalWidth, taskMove, linkFrom],
  );
  const touchstart = useCallback(
    (e) => {
      const node = locate(e);
      if (node) {
        touchTimerRef.current = setTimeout(() => {
          setTouched(true);
          down(node, e.touches[0]);
        }, 300);
      }
    },
    [readonly],
  );
  const up = useCallback(() => {
    if (progressFromRef.current) {
      const { dx, id: id3, marker, value } = progressFromRef.current;
      progressFromRef.current = null;
      if (typeof value != 'undefined' && dx)
        api.exec('update-task', { id: id3, task: { progress: value } });
      marker.classList.remove('wx-progress-in-drag');
      ignoreNextClickRef.current = true;
      endDrag();
    } else if (taskMove) {
      const { id: id3, mode, dx, l, w, start } = taskMove;
      setTaskMove(null);
      if (start) {
        const diff = Math.round(dx / lengthUnitWidth);
        if (!diff) {
          api.exec('drag-task', {
            id: id3,
            width: w,
            left: l,
            inProgress: false,
          });
        } else {
          let update = {};
          let task = api.getTask(id3);
          if (mode == 'move') {
            update.start = task.start;
            update.end = task.end;
          } else update[mode] = task[mode];
          api.exec('update-task', {
            id: id3,
            task: update,
            diff,
          });
        }
        ignoreNextClickRef.current = true;
      }
      endDrag();
    }
  }, [api, endDrag, taskMove, lengthUnitWidth]);
  const move = useCallback(
    (e, point) => {
      const { clientX } = point;
      if (!readonly) {
        if (progressFromRef.current) {
          const { node, x: x2, id: id3 } = progressFromRef.current;
          const dx = (progressFromRef.current.dx = clientX - x2);
          const diff = Math.round((dx / node.offsetWidth) * 100);
          let progress = progressFromRef.current.progress + diff;
          progressFromRef.current.value = progress = Math.min(
            Math.max(0, progress),
            100,
          );
          api.exec('update-task', {
            id: id3,
            task: { progress },
            inProgress: true,
          });
        } else if (taskMove) {
          const { mode, l, w, x: x2, id: id3, start } = taskMove;
          const dx = clientX - x2;
          if (
            (!start && Math.abs(dx) < 20) ||
            (mode === 'start' && w - dx < lengthUnitWidth) ||
            (mode === 'end' && w + dx < lengthUnitWidth) ||
            (mode == 'move' &&
              ((dx < 0 && l + dx < 0) || (dx > 0 && l + w + dx > totalWidth)))
          )
            return;
          const nextTaskMove = { ...taskMove, dx };
          let left, width2;
          if (mode === 'start') {
            left = l + dx;
            width2 = w - dx;
          } else if (mode === 'end') {
            left = l;
            width2 = w + dx;
          } else if (mode === 'move') {
            left = l + dx;
            width2 = w;
          }
          let ev = {
            id: id3,
            width: width2,
            left,
            inProgress: true,
          };
          api.exec('drag-task', ev);
          const task = api.getTask(id3);
          if (
            !nextTaskMove.start &&
            ((mode == 'move' && task.$x == l) ||
              (mode != 'move' && task.$w == w))
          ) {
            ignoreNextClickRef.current = true;
            up();
            return;
          }
          nextTaskMove.start = true;
          setTaskMove(nextTaskMove);
        } else {
          const mnode = locate(e);
          if (mnode) {
            const mode = getMoveMode(mnode, point);
            mnode.style.cursor = mode && !readonly ? 'col-resize' : 'pointer';
          }
        }
      }
    },
    [api, readonly, taskMove, lengthUnitWidth, totalWidth, getMoveMode],
  );
  const mousemove = useCallback(
    (e) => {
      move(e, e);
    },
    [move],
  );
  const touchmove = useCallback(
    (e) => {
      if (touched) {
        e.preventDefault();
        move(e, e.touches[0]);
      } else if (touchTimerRef.current) {
        clearTimeout(touchTimerRef.current);
        touchTimerRef.current = null;
      }
    },
    [touched, move],
  );
  const mouseup = useCallback(() => {
    up();
  }, [up]);
  const touchend = useCallback(() => {
    setTouched(null);
    if (touchTimerRef.current) {
      clearTimeout(touchTimerRef.current);
      touchTimerRef.current = null;
    }
    up();
  }, [up]);
  useEffect(() => {
    window.addEventListener('mouseup', mouseup);
    return () => {
      window.removeEventListener('mouseup', mouseup);
    };
  }, [mouseup]);
  const onDblClick = useCallback(
    (e) => {
      if (!readonly) {
        const id3 = locateID(e.target);
        if (id3 && !e.target.classList.contains('wx-link'))
          api.exec('show-editor', { id: id3 });
      }
    },
    [api, readonly],
  );
  const types = ['e2s', 's2s', 'e2e', 's2e'];
  const getLinkType = useCallback((fromStart, toStart) => {
    return types[(fromStart ? 1 : 0) + (toStart ? 0 : 2)];
  }, []);
  const alreadyLinked = useCallback(
    (target, toStart) => {
      const source = linkFrom.id;
      const fromStart = linkFrom.start;
      if (target === source) return true;
      return !!rLinksValue.find((l) => {
        return (
          l.target == target &&
          l.source == source &&
          l.type === getLinkType(fromStart, toStart)
        );
      });
    },
    [linkFrom, rLinksCounter, getLinkType],
  );
  const removeLinkMarker = useCallback(() => {
    if (linkFrom) {
      setLinkFrom(null);
    }
  }, [linkFrom]);
  const onClick = useCallback(
    (e) => {
      if (ignoreNextClickRef.current) {
        ignoreNextClickRef.current = false;
        return;
      }
      const id3 = locateID(e.target);
      if (id3) {
        const css = e.target.classList;
        if (css.contains('wx-link')) {
          const toStart = css.contains('wx-left');
          if (!linkFrom) {
            setLinkFrom({ id: id3, start: toStart });
            return;
          }
          if (linkFrom.id !== id3 && !alreadyLinked(id3, toStart)) {
            api.exec('add-link', {
              link: {
                source: linkFrom.id,
                target: id3,
                type: getLinkType(linkFrom.start, toStart),
              },
            });
          }
        } else {
          api.exec('select-task', {
            id: id3,
            toggle: e.ctrlKey || e.metaKey,
            range: e.shiftKey,
          });
        }
      }
      removeLinkMarker();
    },
    [api, linkFrom, rLinksCounter],
  );
  const taskStyle = useCallback((task) => {
    return {
      left: `${task.$x}px`,
      top: `${task.$y}px`,
      width: `${task.$w}px`,
      height: `${task.$h}px`,
    };
  }, []);
  const baselineStyle = useCallback((task) => {
    return {
      left: `${task.$x_base}px`,
      top: `${task.$y_base}px`,
      width: `${task.$w_base}px`,
      height: `${task.$h_base}px`,
    };
  }, []);
  const contextmenu = useCallback(
    (ev) => {
      if (touched || touchTimerRef.current) {
        ev.preventDefault();
        return false;
      }
    },
    [touched],
  );
  const taskTypeCss = useCallback(
    (type) => {
      let css = taskTypesValue.some((t) => type === t.id) ? type : 'task';
      if (css !== 'task' && css !== 'milestone' && css !== 'summary')
        css = `task ${css}`;
      return css;
    },
    [taskTypesValue],
  );
  const forward = useCallback(
    (ev) => {
      api.exec(ev.action, ev.data);
    },
    [api],
  );
  return /* @__PURE__ */ jsx('div', {
    className: 'wx-GKbcLEGA wx-bars',
    style: { lineHeight: `${tasks.length ? tasks[0].$h : 0}px` },
    ref: containerRef,
    onContextMenu: contextmenu,
    onMouseDown: mousedown,
    onMouseMove: mousemove,
    onTouchStart: touchstart,
    onTouchMove: touchmove,
    onTouchEnd: touchend,
    onClick,
    onDoubleClick: onDblClick,
    onDragStart: (e) => {
      e.preventDefault();
      return false;
    },
    children: tasks.map((task) => {
      if (task.$skip && task.$skip_baseline) return null;
      const barClass =
        `wx-bar wx-${taskTypeCss(task.type)}` +
        (touched && taskMove && task.id === taskMove.id ? ' wx-touch' : '') +
        (linkFrom && linkFrom.id === task.id ? ' wx-selected' : '') +
        (task.$reorder ? ' wx-reorder-task' : '');
      const leftLinkClass =
        'wx-link wx-left' +
        (linkFrom ? ' wx-visible' : '') +
        (!linkFrom || !alreadyLinked(task.id, true) ? ' wx-target' : '') +
        (linkFrom && linkFrom.id === task.id && linkFrom.start
          ? ' wx-selected'
          : '');
      const rightLinkClass =
        'wx-link wx-right' +
        (linkFrom ? ' wx-visible' : '') +
        (!linkFrom || !alreadyLinked(task.id, false) ? ' wx-target' : '') +
        (linkFrom && linkFrom.id === task.id && !linkFrom.start
          ? ' wx-selected'
          : '');
      return /* @__PURE__ */ jsxs(
        Fragment$1,
        {
          children: [
            !task.$skip &&
              /* @__PURE__ */ jsxs('div', {
                className: 'wx-GKbcLEGA ' + barClass,
                style: taskStyle(task),
                'data-tooltip-id': task.id,
                'data-id': task.id,
                tabIndex: focused === task.id ? 0 : -1,
                onClick: (e) => barOnClick?.(e, task),
                onDoubleClick: (e) => barOnDoubleClick?.(e, task),
                children: [
                  !readonly && useLink
                    ? /* @__PURE__ */ jsx('div', {
                        className: 'wx-GKbcLEGA ' + leftLinkClass,
                        children: /* @__PURE__ */ jsx('div', {
                          className: 'wx-GKbcLEGA wx-inner',
                        }),
                      })
                    : null,
                  task.type !== 'milestone'
                    ? /* @__PURE__ */ jsxs(Fragment, {
                        children: [
                          task.progress && useProgress
                            ? /* @__PURE__ */ jsx('div', {
                                className: 'wx-GKbcLEGA wx-progress-wrapper',
                                children: /* @__PURE__ */ jsx('div', {
                                  className: 'wx-GKbcLEGA wx-progress-percent',
                                  style: { width: `${task.progress}%` },
                                }),
                              })
                            : null,
                          !readonly && useProgress
                            ? /* @__PURE__ */ jsx('div', {
                                className: 'wx-GKbcLEGA wx-progress-marker',
                                style: {
                                  left: `calc(${task.progress}% - 10px)`,
                                },
                                children: task.progress,
                              })
                            : null,
                          TaskTemplate
                            ? /* @__PURE__ */ jsx(TaskTemplate, {
                                data: task,
                                api,
                                onAction: forward,
                              })
                            : /* @__PURE__ */ jsx('div', {
                                className: 'wx-GKbcLEGA wx-content',
                                children: task.text || '',
                              }),
                        ],
                      })
                    : /* @__PURE__ */ jsxs(Fragment, {
                        children: [
                          /* @__PURE__ */ jsx('div', {
                            className: 'wx-GKbcLEGA wx-content',
                          }),
                          TaskTemplate
                            ? /* @__PURE__ */ jsx(TaskTemplate, {
                                data: task,
                                api,
                                onAction: forward,
                              })
                            : /* @__PURE__ */ jsx('div', {
                                className: 'wx-GKbcLEGA wx-text-out',
                                children: task.text,
                              }),
                        ],
                      }),
                  !readonly && useLink
                    ? /* @__PURE__ */ jsx('div', {
                        className: 'wx-GKbcLEGA ' + rightLinkClass,
                        children: /* @__PURE__ */ jsx('div', {
                          className: 'wx-GKbcLEGA wx-inner',
                        }),
                      })
                    : null,
                ],
              }),
            baselinesValue && !task.$skip_baseline
              ? /* @__PURE__ */ jsx('div', {
                  className:
                    'wx-GKbcLEGA wx-baseline' +
                    (task.type === 'milestone' ? ' wx-milestone' : ''),
                  style: baselineStyle(task),
                })
              : null,
          ],
        },
        task.id,
      );
    }),
  });
}
function Links$1() {
  const api = useContext(store);
  const links = useStore(api, '_links');
  return /* @__PURE__ */ jsx('svg', {
    className: 'wx-dkx3NwEn wx-links',
    children: (links || []).map((link) =>
      /* @__PURE__ */ jsx(
        'polyline',
        {
          className: 'wx-dkx3NwEn wx-line',
          points: link.$p,
        },
        link.id,
      ),
    ),
  });
}
function TimeScale(props) {
  const { highlightTime } = props;
  const api = useContext(store);
  const scales = useStore(api, '_scales');
  const containerStyle = {
    width: `${(scales && scales.width) != null ? scales.width : 0}px`,
  };
  return /* @__PURE__ */ jsx('div', {
    className: 'wx-ZkvhDKir wx-scale',
    style: containerStyle,
    children: (scales?.rows || []).map((row, rowIdx) =>
      /* @__PURE__ */ jsx(
        'div',
        {
          className: 'wx-ZkvhDKir wx-row',
          style: { height: `${row.height}px` },
          children: (row.cells || []).map((cell, cellIdx) => {
            const extraClass = highlightTime
              ? highlightTime(cell.date, cell.unit)
              : '';
            const className = ['wx-cell', cell.css, extraClass]
              .filter(Boolean)
              .join(' ');
            return /* @__PURE__ */ jsx(
              'div',
              {
                className: 'wx-ZkvhDKir ' + className,
                style: { width: `${cell.width}px` },
                children: cell.value,
              },
              cellIdx,
            );
          }),
        },
        rowIdx,
      ),
    ),
  });
}
function Chart(props) {
  const {
    readonly,
    useLink,
    useDrag,
    useProgress,
    barOnClick,
    barOnDoubleClick,
    fullWidth,
    fullHeight,
    taskTemplate,
    cellBorders,
    highlightTime,
  } = props;
  const api = useContext(store);
  const [selected, selectedCounter] = useStoreWithCounter(api, '_selected');
  const rScrollLeft = useStore(api, 'scrollLeft');
  const rScrollTop = useStore(api, 'scrollTop');
  const cellHeight = useStore(api, 'cellHeight');
  const cellWidth = useStore(api, 'cellWidth');
  const scales = useStore(api, '_scales');
  const markers = useStore(api, '_markers');
  const rScrollTask = useStore(api, '_scrollTask');
  const zoom = useStore(api, 'zoom');
  const [chartHeight, setChartHeight] = useState();
  const chartRef = useRef(null);
  const extraRows = 1 + (scales?.rows?.length || 0);
  const selectStyle = useMemo(() => {
    const t = [];
    if (selected && selected.length && cellHeight) {
      selected.forEach((obj) => {
        t.push({ height: `${cellHeight}px`, top: `${obj.$y - 3}px` });
      });
    }
    return t;
  }, [selectedCounter, cellHeight]);
  const chartGridHeight = useMemo(
    () => Math.max(chartHeight || 0, fullHeight),
    [chartHeight, fullHeight],
  );
  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    if (typeof rScrollTop === 'number') {
      el.scrollTop = rScrollTop;
    }
  }, [rScrollTop]);
  const onScroll = () => {
    setScroll();
  };
  function setScroll(scroll) {
    const el = chartRef.current;
    if (!el) return;
    const pos2 = {};
    pos2.left = el.scrollLeft;
    api.exec('scroll-chart', pos2);
  }
  function dataRequest() {
    const el = chartRef.current;
    const clientHeightLocal = chartHeight || 0;
    const num = Math.ceil(clientHeightLocal / (cellHeight || 1)) + 1;
    const pos2 = Math.floor(((el && el.scrollTop) || 0) / (cellHeight || 1));
    const start = Math.max(0, pos2 - extraRows);
    const end = pos2 + num + extraRows;
    const from = start * (cellHeight || 0);
    api.exec('render-data', {
      start,
      end,
      from,
    });
  }
  useEffect(() => {
    dataRequest();
  }, [chartHeight, rScrollTop, rScrollLeft]);
  const showTask = useCallback(
    (value) => {
      if (!value) return;
      const { id: id3, mode } = value;
      if (mode.toString().indexOf('x') < 0) return;
      const el = chartRef.current;
      if (!el) return;
      const { clientWidth } = el;
      const task = api.getTask(id3);
      if (task.$x + task.$w < el.scrollLeft) {
        api.exec('scroll-chart', { left: task.$x - (cellWidth || 0) });
        el.scrollLeft = task.$x - (cellWidth || 0);
      } else if (task.$x >= clientWidth + el.scrollLeft) {
        const width2 = clientWidth < task.$w ? cellWidth || 0 : task.$w;
        api.exec('scroll-chart', { left: task.$x - clientWidth + width2 });
        el.scrollLeft = task.$x - clientWidth + width2;
      }
    },
    [api, cellWidth, rScrollLeft],
  );
  useEffect(() => {
    showTask(rScrollTask);
  }, [rScrollTask]);
  function onWheel(e) {
    if (zoom && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      const el = chartRef.current;
      const dir = -Math.sign(e.deltaY);
      const offset = e.clientX - (el ? el.getBoundingClientRect().left : 0);
      api.exec('zoom-scale', {
        dir,
        offset,
      });
    }
  }
  function getHoliday(cell) {
    const style = highlightTime(cell.date, cell.unit);
    if (style)
      return {
        css: style,
        width: cell.width,
      };
    return null;
  }
  const holidays = useMemo(() => {
    return scales &&
      (scales.minUnit === 'hour' || scales.minUnit === 'day') &&
      highlightTime
      ? scales.rows[scales.rows.length - 1].cells.map(getHoliday)
      : null;
  }, [scales, highlightTime]);
  const handleHotkey = useCallback(
    (ev) => {
      ev.eventSource = 'chart';
      api.exec('hotkey', ev);
    },
    [api],
  );
  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const update = () => setChartHeight(el.clientHeight);
    update();
    const ro = new ResizeObserver(() => update());
    ro.observe(el);
    return () => {
      ro.disconnect();
    };
  }, [chartRef.current]);
  const cleanupRef = useRef(null);
  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    if (cleanupRef.current) return;
    cleanupRef.current = Re(el, {
      keys: {
        arrowup: true,
        arrowdown: true,
      },
      exec: (v2) => handleHotkey(v2),
    });
    return () => {
      cleanupRef.current?.destroy();
      cleanupRef.current = null;
    };
  }, []);
  useEffect(() => {
    const node = chartRef.current;
    if (!node) return;
    const handler = onWheel;
    node.addEventListener('wheel', handler);
    return () => {
      node.removeEventListener('wheel', handler);
    };
  }, [onWheel]);
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-mR7v2Xag wx-chart',
    tabIndex: -1,
    ref: chartRef,
    onScroll,
    children: [
      /* @__PURE__ */ jsx(TimeScale, { highlightTime, scales }),
      markers && markers.length
        ? /* @__PURE__ */ jsx('div', {
            className: 'wx-mR7v2Xag wx-markers',
            style: { height: `${chartGridHeight}px` },
            children: markers.map((marker, i) =>
              /* @__PURE__ */ jsx(
                'div',
                {
                  className: `wx-mR7v2Xag wx-marker ${marker.css || 'wx-default'}`,
                  style: { left: `${marker.left}px` },
                  children: /* @__PURE__ */ jsx('div', {
                    className: 'wx-mR7v2Xag wx-content',
                    children: marker.text,
                  }),
                },
                i,
              ),
            ),
          })
        : null,
      /* @__PURE__ */ jsxs('div', {
        className: 'wx-mR7v2Xag wx-area',
        style: { width: `${fullWidth}px`, height: `${chartGridHeight}px` },
        children: [
          holidays
            ? /* @__PURE__ */ jsx('div', {
                className: 'wx-mR7v2Xag wx-gantt-holidays',
                style: { height: '100%' },
                children: holidays.map((holiday, i) =>
                  holiday
                    ? /* @__PURE__ */ jsx(
                        'div',
                        {
                          className: 'wx-mR7v2Xag ' + holiday.css,
                          style: {
                            width: `${holiday.width}px`,
                            left: `${i * holiday.width}px`,
                          },
                        },
                        i,
                      )
                    : null,
                ),
              })
            : null,
          /* @__PURE__ */ jsx(CellGrid, { borders: cellBorders }),
          selected && selected.length
            ? selected.map((obj, index) =>
                obj.$y
                  ? /* @__PURE__ */ jsx(
                      'div',
                      {
                        className: 'wx-mR7v2Xag wx-selected',
                        'data-id': obj.id,
                        style: selectStyle[index],
                      },
                      obj.id,
                    )
                  : null,
              )
            : null,
          /* @__PURE__ */ jsx(Links$1, {}),
          /* @__PURE__ */ jsx(Bars, {
            readonly,
            taskTemplate,
            useLink,
            useDrag,
            useProgress,
            barOnClick,
            barOnDoubleClick,
          }),
        ],
      }),
    ],
  });
}
function Resizer(props) {
  const {
    position = 'after',
    size = 4,
    dir = 'x',
    minValue = 0,
    maxValue = 0,
    onMove,
    onDisplayChange,
    compactMode,
  } = props;
  const [value, setValue] = useWritableProp(props.value ?? 0);
  const [display, setDisplay] = useWritableProp(props.display ?? 'all');
  function getBox(val) {
    let offset = 0;
    if (position == 'center') offset = size / 2;
    else if (position == 'before') offset = size;
    const box = {
      size: [size + 'px', 'auto'],
      p: [val - offset + 'px', '0px'],
      p2: ['auto', '0px'],
    };
    if (dir != 'x') {
      for (let name in box) box[name] = box[name].reverse();
    }
    return box;
  }
  const [active, setActive] = useState(false);
  const startRef = useRef(0);
  const posRef = useRef();
  function getEventPos(ev) {
    return dir == 'x' ? ev.clientX : ev.clientY;
  }
  const move = useCallback((ev) => {
    const newPos = posRef.current + getEventPos(ev) - startRef.current;
    if (
      (!minValue || minValue <= newPos) &&
      (!maxValue || maxValue >= newPos)
    ) {
      setValue(newPos);
      onMove(newPos);
    }
  }, []);
  const up = useCallback(() => {
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    setActive(false);
    window.removeEventListener('mousemove', move);
    window.removeEventListener('mouseup', up);
  }, [move]);
  const cursor = useMemo(
    () => (display !== 'all' ? 'auto' : dir == 'x' ? 'ew-resize' : 'ns-resize'),
    [display, dir],
  );
  const down = useCallback(
    (ev) => {
      startRef.current = getEventPos(ev);
      posRef.current = value;
      setActive(true);
      document.body.style.cursor = cursor;
      document.body.style.userSelect = 'none';
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseup', up);
    },
    [cursor, move, up, value],
  );
  function handleExpandLeft() {
    let newDisplay;
    if (compactMode) {
      newDisplay = display === 'chart' ? 'grid' : 'chart';
    } else {
      newDisplay = display === 'all' ? 'chart' : 'all';
    }
    setDisplay(newDisplay);
    onDisplayChange(newDisplay);
  }
  function handleExpandRight() {
    let newDisplay;
    if (compactMode) {
      newDisplay = display === 'grid' ? 'chart' : 'grid';
    } else {
      newDisplay = display === 'all' ? 'grid' : 'all';
    }
    setDisplay(newDisplay);
    onDisplayChange(newDisplay);
  }
  const b2 = useMemo(() => getBox(value), [value, position, size, dir]);
  const rootClassName = [
    'wx-resizer',
    `wx-resizer-${dir}`,
    `wx-resizer-display-${display}`,
    active ? 'wx-resizer-active' : '',
  ]
    .filter(Boolean)
    .join(' ');
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-pFykzMlT ' + rootClassName,
    onMouseDown: down,
    style: { width: b2.size[0], height: b2.size[1], cursor },
    children: [
      /* @__PURE__ */ jsxs('div', {
        className: 'wx-pFykzMlT wx-button-expand-box',
        children: [
          /* @__PURE__ */ jsx('div', {
            className:
              'wx-pFykzMlT wx-button-expand-content wx-button-expand-left',
            children: /* @__PURE__ */ jsx('i', {
              className: 'wx-pFykzMlT wxi-menu-left',
              onClick: handleExpandLeft,
            }),
          }),
          /* @__PURE__ */ jsx('div', {
            className:
              'wx-pFykzMlT wx-button-expand-content wx-button-expand-right',
            children: /* @__PURE__ */ jsx('i', {
              className: 'wx-pFykzMlT wxi-menu-right',
              onClick: handleExpandRight,
            }),
          }),
        ],
      }),
      /* @__PURE__ */ jsx('div', { className: 'wx-pFykzMlT wx-resizer-line' }),
    ],
  });
}
const COMPACT_WIDTH = 650;
function modeObserver(callback) {
  let observer;
  function observe() {
    observer = new ResizeObserver((entries) => {
      for (let obj of entries) {
        if (obj.target === document.body) {
          let mode = obj.contentRect.width <= COMPACT_WIDTH;
          callback(mode);
        }
      }
    });
    observer.observe(document.body);
  }
  function disconnect() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }
  return {
    observe,
    disconnect,
  };
}
function Layout(props) {
  const {
    taskTemplate,
    readonly,
    useLink,
    useDrag,
    useProgress,
    barOnClick,
    barOnDoubleClick,
    cellBorders,
    highlightTime,
    onTableAPIChange,
  } = props;
  const api = useContext(store);
  const rTasks = useStore(api, '_tasks');
  const rScales = useStore(api, '_scales');
  const rCellHeight = useStore(api, 'cellHeight');
  const rColumns = useStore(api, 'columns');
  const rScrollTask = useStore(api, '_scrollTask');
  const [compactMode, setCompactMode] = useState(false);
  let [gridWidth, setGridWidth] = useState(0);
  const [ganttWidth, setGanttWidth] = useState(void 0);
  const [ganttHeight, setGanttHeight] = useState(void 0);
  const [innerWidth, setInnerWidth] = useState(void 0);
  const [display, setDisplay] = useState('all');
  const lastDisplay = useRef(null);
  const handleResize = useCallback(
    (mode) => {
      setCompactMode((prev) => {
        if (mode !== prev) {
          if (mode) {
            lastDisplay.current = display;
            if (display === 'all') setDisplay('grid');
          } else if (!lastDisplay.current || lastDisplay.current === 'all') {
            setDisplay('all');
          }
        }
        return mode;
      });
    },
    [display],
  );
  useEffect(() => {
    const ro = modeObserver(handleResize);
    ro.observe();
    return () => {
      ro.disconnect();
    };
  }, [handleResize]);
  const gridColumnWidth = useMemo(() => {
    let w;
    if (rColumns.every((c) => c.width && !c.flexgrow)) {
      w = rColumns.reduce((acc, c) => acc + parseInt(c.width), 0);
    } else {
      if (compactMode && display === 'chart') {
        w = parseInt(rColumns.find((c) => c.id === 'action')?.width) || 50;
      } else {
        w = 440;
      }
    }
    gridWidth = w;
    return w;
  }, [rColumns, compactMode, display]);
  useEffect(() => {
    setGridWidth(gridColumnWidth);
  }, [gridColumnWidth]);
  const scrollSize = useMemo(
    () => (ganttWidth ?? 0) - (innerWidth ?? 0),
    [ganttWidth, innerWidth],
  );
  const fullWidth = useMemo(() => rScales.width, [rScales]);
  const fullHeight = useMemo(
    () => rTasks.length * rCellHeight,
    [rTasks, rCellHeight],
  );
  const scrollHeight = useMemo(
    () => rScales.height + fullHeight + scrollSize,
    [rScales, fullHeight, scrollSize],
  );
  const totalWidth = useMemo(
    () => gridWidth + fullWidth,
    [gridWidth, fullWidth],
  );
  const chartRef = useRef(null);
  const expandScale = useCallback(() => {
    Promise.resolve().then(() => {
      if ((ganttWidth ?? 0) > (totalWidth ?? 0)) {
        const minWidth = (ganttWidth ?? 0) - gridWidth;
        api.exec('expand-scale', { minWidth });
      }
    });
  }, [ganttWidth, totalWidth, gridWidth, api]);
  useEffect(() => {
    let ro;
    if (chartRef.current) {
      ro = new ResizeObserver(expandScale);
      ro.observe(chartRef.current);
    }
    return () => {
      if (ro) ro.disconnect();
    };
  }, [chartRef.current, expandScale]);
  const ganttDivRef = useRef(null);
  const pseudoRowsRef = useRef(null);
  const onScroll = useCallback(() => {
    const el = ganttDivRef.current;
    if (el) {
      api.exec('scroll-chart', {
        top: el.scrollTop,
      });
    }
  }, [api]);
  const latest = useRef({
    rTasks: [],
    rScales: { height: 0 },
    rCellHeight: 0,
    scrollSize: 0,
    ganttDiv: null,
    ganttHeight: 0,
  });
  useEffect(() => {
    latest.current = {
      rTasks,
      rScales,
      rCellHeight,
      scrollSize,
      ganttDiv: ganttDivRef.current,
      ganttHeight: ganttHeight ?? 0,
    };
  }, [rTasks, rScales, rCellHeight, scrollSize, ganttHeight]);
  const scrollToTask = useCallback(
    (value) => {
      if (!value) return;
      const {
        rTasks: t,
        rScales: sc,
        rCellHeight: ch,
        scrollSize: ss,
        ganttDiv: el,
        ganttHeight: gh,
      } = latest.current;
      if (!el) return;
      const { id: id3 } = value;
      const index = t.findIndex((tt2) => tt2.id === id3);
      if (index > -1) {
        const height = gh - sc.height;
        const scrollY = index * ch;
        const now = el.scrollTop;
        let top = null;
        if (scrollY < now) {
          top = scrollY;
        } else if (scrollY + ch > now + height) {
          top = scrollY - height + ch + ss;
        }
        if (top !== null) {
          api.exec('scroll-chart', { top: Math.max(top, 0) });
          ganttDivRef.current.scrollTop = Math.max(top, 0);
        }
      }
    },
    [api],
  );
  useEffect(() => {
    scrollToTask(rScrollTask);
  }, [rScrollTask]);
  useEffect(() => {
    const el = ganttDivRef.current;
    if (!el) return;
    const update = () => {
      setGanttHeight(el.offsetHeight);
      setGanttWidth(el.offsetWidth);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ganttDivRef.current]);
  useEffect(() => {
    const el = pseudoRowsRef.current;
    if (!el) return;
    const update = () => {
      setInnerWidth(el.offsetWidth);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pseudoRowsRef.current]);
  const layoutRef = useRef(null);
  const cleanupRef = useRef(null);
  useEffect(() => {
    if (cleanupRef.current) return;
    const node = layoutRef.current;
    if (!node) return;
    cleanupRef.current = Re(node, {
      keys: {
        'ctrl+c': true,
        'ctrl+v': true,
        'ctrl+x': true,
        'ctrl+d': true,
        backspace: true,
      },
      exec: (ev) => {
        if (!ev.isInput) api.exec('hotkey', ev);
      },
    });
    return () => {
      cleanupRef.current?.destroy();
      cleanupRef.current = null;
    };
  }, []);
  return /* @__PURE__ */ jsx('div', {
    className: 'wx-jlbQoHOz wx-gantt',
    ref: ganttDivRef,
    onScroll,
    children: /* @__PURE__ */ jsx('div', {
      className: 'wx-jlbQoHOz wx-pseudo-rows',
      style: { height: scrollHeight, width: '100%' },
      ref: pseudoRowsRef,
      children: /* @__PURE__ */ jsx('div', {
        className: 'wx-jlbQoHOz wx-stuck',
        style: {
          height: ganttHeight,
          width: innerWidth,
        },
        children: /* @__PURE__ */ jsxs('div', {
          tabIndex: 0,
          className: 'wx-jlbQoHOz wx-layout',
          ref: layoutRef,
          children: [
            rColumns.length
              ? /* @__PURE__ */ jsxs(Fragment, {
                  children: [
                    /* @__PURE__ */ jsx(Grid, {
                      display,
                      compactMode,
                      columnWidth: gridColumnWidth,
                      width: gridWidth,
                      readonly,
                      fullHeight,
                      onTableAPIChange,
                    }),
                    /* @__PURE__ */ jsx(Resizer, {
                      value: gridWidth,
                      display,
                      compactMode,
                      minValue: '50',
                      maxValue: '800',
                      onMove: (value) => setGridWidth(value),
                      onDisplayChange: (display2) => setDisplay(display2),
                    }),
                  ],
                })
              : null,
            /* @__PURE__ */ jsx('div', {
              className: 'wx-jlbQoHOz wx-content',
              ref: chartRef,
              children: /* @__PURE__ */ jsx(Chart, {
                readonly,
                useDrag,
                useLink,
                useProgress,
                barOnClick,
                barOnDoubleClick,
                fullWidth,
                fullHeight,
                taskTemplate,
                cellBorders,
                highlightTime,
              }),
            }),
          ],
        }),
      }),
    }),
  });
}
const camelize = (s) =>
  s
    .split('-')
    .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : ''))
    .join('');
const defaultScales = [
  { unit: 'month', step: 1, format: 'MMMM yyy' },
  { unit: 'day', step: 1, format: 'd' },
];
const Gantt = forwardRef(function Gantt2(
  {
    taskTemplate = null,
    markers = [],
    taskTypes = Ya,
    tasks = [],
    selected = [],
    activeTask = null,
    links = [],
    scales = defaultScales,
    columns = ya,
    start = null,
    end = null,
    lengthUnit = 'day',
    durationUnit = 'day',
    cellWidth = 100,
    cellHeight = 38,
    scaleHeight = 36,
    readonly = false,
    cellBorders = 'full',
    zoom = false,
    baselines = false,
    highlightTime = null,
    init = null,
    autoScale = true,
    unscheduledTasks = false,
    useLink = true,
    // 添加的控制参数
    useDrag = true,
    // 添加是否支持拖动参数
    useProgress = true,
    barOnClick = null,
    barOnDoubleClick = null,
    ...restProps
  },
  ref,
) {
  const restPropsRef = useRef();
  restPropsRef.current = restProps;
  const dataStore = useMemo(() => new va(writable), []);
  const firstInRoute = useMemo(() => dataStore.in, [dataStore]);
  const lastInRouteRef = useRef(null);
  if (lastInRouteRef.current === null) {
    lastInRouteRef.current = new EventBusRouter((a, b2) => {
      const name = 'on' + camelize(a);
      if (restPropsRef.current && restPropsRef.current[name]) {
        restPropsRef.current[name](b2);
      }
    });
    firstInRoute.setNext(lastInRouteRef.current);
  }
  const [tableAPI, setTableAPI] = useState(null);
  const tableAPIRef = useRef(null);
  tableAPIRef.current = tableAPI;
  const api = useMemo(
    () => ({
      getState: dataStore.getState.bind(dataStore),
      getReactiveState: dataStore.getReactive.bind(dataStore),
      getStores: () => ({ data: dataStore }),
      exec: firstInRoute.exec,
      setNext: (ev) => {
        lastInRouteRef.current = lastInRouteRef.current.setNext(ev);
        return lastInRouteRef.current;
      },
      intercept: firstInRoute.intercept.bind(firstInRoute),
      on: firstInRoute.on.bind(firstInRoute),
      detach: firstInRoute.detach.bind(firstInRoute),
      getTask: dataStore.getTask.bind(dataStore),
      serialize: dataStore.serialize.bind(dataStore),
      getTable: (waitRender) =>
        waitRender
          ? new Promise((res) => setTimeout(() => res(tableAPIRef.current), 1))
          : tableAPIRef.current,
    }),
    [dataStore, firstInRoute],
  );
  useImperativeHandle(
    ref,
    () => ({
      ...api,
    }),
    [api],
  );
  const initOnceRef = useRef(0);
  useEffect(() => {
    if (!initOnceRef.current) {
      if (init) init(api);
    } else {
      dataStore.init({
        tasks,
        links,
        start,
        columns,
        end,
        lengthUnit,
        cellWidth,
        cellHeight,
        scaleHeight,
        scales,
        taskTypes,
        zoom,
        selected,
        activeTask,
        baselines,
        autoScale,
        unscheduledTasks,
        markers,
        durationUnit,
      });
    }
    initOnceRef.current++;
  }, [
    tasks,
    links,
    start,
    columns,
    end,
    lengthUnit,
    cellWidth,
    cellHeight,
    scaleHeight,
    scales,
    taskTypes,
    zoom,
    selected,
    activeTask,
    baselines,
    autoScale,
    unscheduledTasks,
    markers,
    durationUnit,
  ]);
  if (initOnceRef.current === 0) {
    dataStore.init({
      tasks,
      links,
      start,
      columns,
      end,
      lengthUnit,
      cellWidth,
      cellHeight,
      scaleHeight,
      scales,
      taskTypes,
      zoom,
      selected,
      activeTask,
      baselines,
      autoScale,
      unscheduledTasks,
      markers,
      durationUnit,
    });
  }
  return /* @__PURE__ */ jsx(ce$4, {
    words: en$1,
    optional: true,
    children: /* @__PURE__ */ jsx(store.Provider, {
      value: api,
      children: /* @__PURE__ */ jsx(Layout, {
        taskTemplate,
        readonly,
        useDrag,
        useLink,
        useProgress,
        barOnClick,
        barOnDoubleClick,
        cellBorders,
        highlightTime,
        onTableAPIChange: setTableAPI,
      }),
    }),
  });
});
function IconButton({ appearance = 'primary', icon = '', onClick }) {
  return /* @__PURE__ */ jsx('button', {
    className: `wx-TyZ1fHBj wx-button ${appearance}`,
    onClick,
    children: icon
      ? /* @__PURE__ */ jsx('i', {
          className: `wx-TyZ1fHBj wx-button-icon ${icon}`,
        })
      : null,
  });
}
class ScreenKeys {
  constructor() {
    this.store = /* @__PURE__ */ new Map();
  }
  limit(check) {
    this._scope = check;
  }
  isActive() {
    return !this._scope || this._scope();
  }
  add(key, handler) {
    this.store.set(key.toLowerCase().replace(/[ ]/g, ''), handler);
  }
}
const chain = [];
const hotkeys = {
  subscribe: (v2) => {
    init_once();
    const t = new ScreenKeys();
    chain.push(t);
    v2(t);
    return () => {
      const ind = chain.findIndex((a) => a === t);
      if (ind >= 0) chain.splice(ind, 1);
    };
  },
};
var ready = false;
function init_once() {
  if (ready) return;
  ready = true;
  document.addEventListener('keydown', (ev) => {
    if (
      chain.length &&
      (ev.ctrlKey ||
        ev.altKey ||
        ev.metaKey ||
        ev.shiftKey ||
        ev.key.length > 1 ||
        ev.key === ' ')
    ) {
      const code = [];
      if (ev.ctrlKey) code.push('ctrl');
      if (ev.altKey) code.push('alt');
      if (ev.metaKey) code.push('meta');
      if (ev.shiftKey) code.push('shift');
      let evKey = ev.key.toLocaleLowerCase();
      if (ev.key === ' ') {
        evKey = 'space';
      }
      code.push(evKey);
      const key = code.join('+');
      for (let i = chain.length - 1; i >= 0; i--) {
        const t = chain[i];
        const h = t.store.get(key) || t.store.get(evKey);
        const tagName = ev.target.tagName;
        if (h && tagName !== 'INPUT' && tagName !== 'TEXTAREA') {
          if (t.isActive()) {
            h(ev);
            ev.preventDefault();
            return;
          }
        }
      }
    }
  });
}
function Fullscreen({ hotkey = null, children }) {
  const nodeRef = useRef(null);
  const [inFullscreen, setInFullscreen] = useState(false);
  const inFullscreenRef = useRef(inFullscreen);
  useEffect(() => {
    inFullscreenRef.current = inFullscreen;
  }, [inFullscreen]);
  const toggleFullscreen = useRef(() => {
    const node = nodeRef.current;
    const mode = !inFullscreenRef.current;
    if (mode && node) {
      node.requestFullscreen();
    } else if (inFullscreenRef.current) {
      document.exitFullscreen();
    }
    setInFullscreen(mode);
  });
  useEffect(() => {
    if (hotkey)
      hotkeys.subscribe((v2) => v2.add(hotkey, toggleFullscreen.current));
  }, []);
  useEffect(() => {
    const setFullscreenState = () => {
      setInFullscreen(document.fullscreenElement === nodeRef.current);
    };
    document.addEventListener('fullscreenchange', setFullscreenState);
    return () => {
      document.removeEventListener('fullscreenchange', setFullscreenState);
    };
  }, []);
  return /* @__PURE__ */ jsxs('div', {
    tabIndex: 0,
    className: 'wx-KG2RkQhB wx-fullscreen',
    ref: nodeRef,
    children: [
      children,
      /* @__PURE__ */ jsx('div', {
        className: 'wx-KG2RkQhB wx-fullscreen-icon',
        children: /* @__PURE__ */ jsx(IconButton, {
          appearance: 'transparent',
          icon: `wxi-${inFullscreen ? 'collapse' : 'expand'}`,
          onClick: () => toggleFullscreen.current(),
        }),
      }),
    ],
  });
}
const K$1 = {};
function ee(n) {
  return K$1[n] || n;
}
function k(n, e) {
  K$1[n] = e;
}
function U2({ menu: n = false }) {
  return /* @__PURE__ */ jsx('div', {
    className: `wx-z1qpqrvg wx-separator${n ? '-menu' : ''}`,
    children: ' ',
  });
}
function Z$1() {
  return /* @__PURE__ */ jsx('div', { className: 'wx-1IhFzpJV wx-spacer' });
}
const ne = ({ key: n, text: e, ...r }) => r;
function P(n) {
  const {
      item: e = {},
      menu: r = false,
      values: c,
      onClick: i,
      onChange: s,
    } = n,
    w = useMemo(() => ee(e.comp || 'label'), [e]),
    d = useCallback(() => {
      e && e.handler && e.handler(e), i && i({ item: e });
    }, [e, i]),
    v2 = useMemo(() => (e && e.key && c ? c[e.key] : void 0), [e, c]),
    x2 = useCallback(
      ({ value: u }) => {
        e && e.handler && e.handler(e, u), s && s({ value: u, item: e });
      },
      [e, s],
    ),
    h = useMemo(
      () => (r ? (e ? e.menuText || e.text : void 0) : e ? e.text : void 0),
      [r, e],
    );
  if (e && e.comp == 'spacer') return /* @__PURE__ */ jsx(Z$1, {});
  if (e && e.comp == 'separator') return /* @__PURE__ */ jsx(U2, { menu: r });
  {
    const u = w,
      f = [
        'wx-tb-element',
        e && e.css ? e.css : '',
        e && e.spacer ? 'wx-spacer' : '',
        r ? 'wx-menu' : '',
      ]
        .filter(Boolean)
        .join(' ');
    return /* @__PURE__ */ jsx('div', {
      className: 'wx-KVAsgMam ' + f,
      'data-id': e ? e.id : void 0,
      children: /* @__PURE__ */ jsx(u, {
        value: v2,
        onChange: x2,
        onClick: d,
        text: h,
        menu: r,
        ...ne(e),
      }),
    });
  }
}
function B({
  item: n,
  values: e = null,
  menu: r = false,
  onChange: c,
  onClick: i,
}) {
  const [s, w] = useState(true),
    d = () => w(true),
    v2 = () => w(false),
    x2 = (u) => {
      d(), i && i(u);
    },
    h = [
      'wx-wSVFAGym',
      'wx-tb-group',
      n.css || '',
      n.layout == 'column' ? 'wx-column' : '',
      n.collapsed && !r ? 'wx-group-collapsed' : '',
    ]
      .filter(Boolean)
      .join(' ');
  return /* @__PURE__ */ jsx('div', {
    className: h,
    children:
      n.collapsed && !r
        ? /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsxs('div', {
                className: 'wx-wSVFAGym wx-collapsed',
                onClick: v2,
                children: [
                  n.icon
                    ? /* @__PURE__ */ jsx('i', {
                        className: `wx-wSVFAGym icon ${n.icon}`,
                      })
                    : null,
                  n.text
                    ? /* @__PURE__ */ jsx('div', {
                        className: 'wx-wSVFAGym wx-label-text',
                        children: n.text,
                      })
                    : null,
                  n.text && !n.icon
                    ? /* @__PURE__ */ jsx('i', {
                        className: 'wx-wSVFAGym wx-label-arrow wxi-angle-down',
                      })
                    : null,
                ],
              }),
              s
                ? null
                : /* @__PURE__ */ jsx(te$4, {
                    width: '',
                    oncancel: d,
                    children: /* @__PURE__ */ jsx('div', {
                      className: 'wx-wSVFAGym wx-drop-group',
                      children: /* @__PURE__ */ jsx(B, {
                        item: { ...n, text: '', collapsed: false },
                        values: e,
                        menu: r,
                        onChange: c,
                        onClick: x2,
                      }),
                    }),
                  }),
            ],
          })
        : /* @__PURE__ */ jsxs(Fragment, {
            children: [
              /* @__PURE__ */ jsx('div', {
                className: 'wx-wSVFAGym wx-tb-body',
                children: n.items.map((u, f) =>
                  u.items
                    ? /* @__PURE__ */ jsx(
                        B,
                        {
                          item: u,
                          values: e,
                          onClick: x2,
                          onChange: c,
                        },
                        u.id || f,
                      )
                    : /* @__PURE__ */ jsx(
                        P,
                        {
                          item: u,
                          values: e,
                          onClick: x2,
                          onChange: c,
                        },
                        u.id || f,
                      ),
                ),
              }),
              n.text
                ? /* @__PURE__ */ jsx('div', {
                    className: 'wx-wSVFAGym wx-label',
                    children: n.text,
                  })
                : null,
            ],
          }),
  });
}
function te({
  items: n = [],
  css: e,
  values: r,
  width: c,
  onClick: i,
  onChange: s,
}) {
  const [w, d] = useState(void 0),
    v2 = useRef(null);
  function x2() {
    d(null);
  }
  function h() {
    d(true);
  }
  function u(f) {
    x2(), i && i(f);
  }
  return /* @__PURE__ */ jsxs('div', {
    className: `wx-Yo6BuX0p wx-menu ${e || ''}`,
    ref: v2,
    'data-id': '$menu',
    children: [
      /* @__PURE__ */ jsx(ne$3, { icon: 'wxi-dots-h', onClick: h }),
      w
        ? /* @__PURE__ */ jsx(te$4, {
            width: `${c}px`,
            onCancel: x2,
            children: /* @__PURE__ */ jsx('div', {
              className: 'wx-Yo6BuX0p wx-drop-menu',
              children: n.map((f, C2) =>
                f.items
                  ? /* @__PURE__ */ jsx(
                      B,
                      {
                        item: f,
                        values: r,
                        menu: true,
                        onClick: u,
                        onChange: s,
                      },
                      f.id || C2,
                    )
                  : /* @__PURE__ */ jsx(
                      P,
                      {
                        item: f,
                        values: r,
                        menu: true,
                        onClick: u,
                        onChange: s,
                      },
                      f.id || C2,
                    ),
              ),
            }),
          })
        : null,
    ],
  });
}
function re$1(n) {
  return (
    n.forEach((e) => {
      e.id || (e.id = uid$1());
    }),
    n
  );
}
function pe(n) {
  const {
      items: e,
      menuCss: r = '',
      css: c = '',
      values: i,
      overflow: s = 'menu',
      onClick: w,
      onChange: d,
    } = n,
    [v2, x2] = useWritableProp(e || []),
    [h, u] = useWritableProp(i || null),
    f = useMemo(() => re$1(v2), [v2]),
    C2 = useRef(null),
    F2 = useRef(-1),
    [S2, T2] = useState([]),
    $2 = useRef(f);
  useEffect(() => {
    $2.current = f;
  }, [v2]);
  const O2 = useRef(s);
  useEffect(() => {
    O2.current = s;
  }, [s]);
  const q2 = useRef(S2);
  useEffect(() => {
    q2.current = S2;
  }, [S2]);
  const V2 = useRef(false);
  function A2(l) {
    h && ((h[l.item.key] = l.value), u({ ...h })), d && d(l);
  }
  function D2() {
    const l = C2.current;
    if (!l) return 0;
    const a = l.children,
      o = $2.current || [];
    let m = 0;
    for (let g = 0; g < o.length; g++)
      o[g].comp !== 'spacer' &&
        ((m += a[g].clientWidth), o[g].comp === 'separator' && (m += 8));
    return m;
  }
  function L2() {
    const l = C2.current,
      a = $2.current || [];
    if (l) {
      for (let o = a.length - 1; o >= 0; o--)
        if (a[o].items && !a[o].collapsed) {
          (a[o].collapsed = true),
            (a[o].$width = l.children[o].offsetWidth),
            (V2.current = true),
            x2([...a]);
          return;
        }
    }
  }
  function Q2(l) {
    const a = C2.current,
      o = $2.current || [];
    if (a) {
      for (let m = 0; m < o.length; m++)
        if (o[m].collapsed && o[m].$width) {
          o[m].$width - a.children[m].offsetWidth < l + 10 &&
            ((o[m].collapsed = false), (V2.current = true)),
            x2([...o]);
          return;
        }
    }
  }
  function z2() {
    const l = C2.current;
    if (!l) return;
    const a = $2.current || [],
      o = O2.current;
    if (o === 'wrap') return;
    const m = l.clientWidth;
    if (l.scrollWidth > m) {
      if (o === 'collapse') return L2();
      const y2 = l.children;
      let G2 = 0;
      for (let p = 0; p < a.length; p++) {
        if (
          ((G2 += y2[p].clientWidth),
          a[p].comp === 'separator' && (G2 += 8),
          G2 > m - 40)
        ) {
          if (F2.current === p) return;
          F2.current = p;
          const E2 = [];
          for (let W3 = p; W3 < a.length; W3++)
            E2.push(a[W3]), (y2[W3].style.visibility = 'hidden');
          p > 0 &&
            a[p - 1].comp === 'separator' &&
            (y2[p - 1].style.visibility = 'hidden'),
            T2(E2);
          break;
        }
        y2[p].style.visibility = '';
      }
    } else {
      const y2 = m - D2();
      if (y2 <= 0) return;
      if (o === 'collapse') return Q2(y2);
      if ((q2.current || []).length) {
        F2.current = null;
        const G2 = l.children;
        for (let p = 0; p < a.length; p++) G2[p].style.visibility = '';
        T2([]);
      }
    }
  }
  return (
    useEffect(() => {
      V2.current && ((V2.current = false), z2());
    }, [v2]),
    useEffect(() => {
      const l = new ResizeObserver(() => z2());
      return (
        C2.current && l.observe(C2.current),
        () => {
          l.disconnect();
        }
      );
    }, []),
    /* @__PURE__ */ jsxs('div', {
      className: `wx-VdPSJj8y wx-toolbar ${c || ''} ${s === 'wrap' ? 'wx-wrap' : ''}`,
      ref: C2,
      children: [
        f.map((l) =>
          l.items
            ? /* @__PURE__ */ jsx(
                B,
                {
                  item: l,
                  values: h,
                  onClick: w,
                  onChange: A2,
                },
                l.id,
              )
            : /* @__PURE__ */ jsx(
                P,
                {
                  item: l,
                  values: h,
                  onClick: w,
                  onChange: A2,
                },
                l.id,
              ),
        ),
        !!S2.length &&
          /* @__PURE__ */ jsx(te, {
            items: S2,
            css: r,
            values: h,
            onClick: w,
            onChange: A2,
          }),
      ],
    })
  );
}
function le2(n) {
  const {
    icon: e,
    text: r = '',
    css: c,
    type: i,
    disabled: s,
    menu: w,
    onClick: d,
  } = n;
  return w
    ? /* @__PURE__ */ jsxs('div', {
        className: 'wx-HXpG4gnx wx-item',
        onClick: d,
        children: [
          /* @__PURE__ */ jsx('i', {
            className: `wx-HXpG4gnx ${e || 'wxi-empty'} ${c || ''}`,
          }),
          r,
        ],
      })
    : /* @__PURE__ */ jsx(ne$3, {
        icon: e,
        type: i,
        css: c,
        text: r,
        disabled: s,
        onClick: d,
      });
}
function ce$1(n) {
  const { text: e, value: r, children: c } = n;
  return c
    ? /* @__PURE__ */ jsx('div', {
        className: 'wx-PTEZGYcj wx-label',
        children: c(),
      })
    : /* @__PURE__ */ jsx('div', {
        className: 'wx-PTEZGYcj wx-label',
        children: r || e,
      });
}
function oe(n) {
  const {
    icon: e,
    text: r,
    css: c,
    type: i,
    disabled: s,
    menu: w,
    onClick: d,
  } = n;
  return w
    ? /* @__PURE__ */ jsxs('div', {
        className: 'wx-3cuSqONJ wx-item',
        onClick: d,
        children: [
          e
            ? /* @__PURE__ */ jsx('i', {
                className: `wx-3cuSqONJ ${e || ''} ${c || ''}`,
              })
            : null,
          r,
        ],
      })
    : /* @__PURE__ */ jsx(ne$3, {
        icon: e,
        type: i,
        css: c,
        title: r,
        disabled: s,
        onClick: d,
      });
}
function se$1({
  id: n = '',
  text: e = '',
  css: r = '',
  icon: c = '',
  onClick: i,
}) {
  function s() {
    i && i({ id: n });
  }
  return /* @__PURE__ */ jsxs('div', {
    className: `wx-U0Bx7pIR wx-label ${r}`,
    onClick: s,
    children: [
      c ? /* @__PURE__ */ jsx('i', { className: 'wx-U0Bx7pIR ' + c }) : null,
      e,
    ],
  });
}
k('button', le2);
k('separator', U2);
k('spacer', Z$1);
k('label', ce$1);
k('item', se$1);
k('icon', oe);
function Toolbar({ api = null, items = [...Ea] }) {
  const i18nCtx = useContext(yt.i18n);
  const i18nLocal = useMemo(
    () => (i18nCtx ? i18nCtx : locale(en$1)),
    [i18nCtx],
  );
  const _2 = useMemo(() => i18nLocal.getGroup('gantt'), [i18nLocal]);
  const rSelected = useStoreLater(api, '_selected');
  const rTasks = useStoreLater(api, '_tasks');
  const finalItems = useMemo(() => {
    return items.map((b2) => {
      let item = { ...b2, disabled: false };
      item.handler = ne$2(Ea, item.id)
        ? (it2) => B$2(api, it2.id, null, _2)
        : item.handler;
      if (item.text) item.text = _2(item.text);
      if (item.menuText) item.menuText = _2(item.menuText);
      return item;
    });
  }, [items, api, _2]);
  const buttons = useMemo(() => {
    if (api) {
      if (rSelected?.length) {
        return finalItems.map((item) => {
          if (!item.check) return item;
          const isDisabled = rSelected.some(
            (task) => !item.check(task, rTasks),
          );
          return { ...item, disabled: isDisabled };
        });
      }
    }
    return [{ ...finalItems[0], disabled: false }];
  }, [api, rSelected, rTasks, finalItems]);
  if (!i18nCtx) {
    return /* @__PURE__ */ jsx(yt.i18n.Provider, {
      value: i18nLocal,
      children: /* @__PURE__ */ jsx(pe, { items: buttons }),
    });
  }
  return /* @__PURE__ */ jsx(pe, { items: buttons });
}
const lang = 'en-US';
const calendar = {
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
};
const core = {
  ok: 'OK',
  cancel: 'Cancel',
  select: 'Select',
  'No data': 'No data',
  'Rows per page': 'Rows per page',
  'Total pages': 'Total pages',
};
const formats = {
  timeFormat: '%H:%i',
  dateFormat: '%m/%d/%Y',
  monthYearFormat: '%F %Y',
  yearFormat: '%Y',
};
const data = {
  core,
  calendar,
  formats,
  lang,
};
const ContextMenu = forwardRef(function ContextMenu2(
  {
    options: optionsInit,
    api = null,
    resolver = null,
    filter = null,
    at: at2 = 'point',
    children,
    onClick,
    css,
  },
  ref,
) {
  const ownMenu = useMemo(() => optionsInit ?? [...Pa], [optionsInit]);
  const [optionsProp] = useWritableProp(ownMenu);
  const menuRef = useRef(null);
  const activeIdRef = useRef(null);
  const i18nCtx = useContext(yt.i18n);
  const l = useMemo(() => i18nCtx || locale({ ...en$1, ...data }), [i18nCtx]);
  const _2 = useMemo(() => l.getGroup('gantt'), [l]);
  const rTaskTypesVal = useStoreLater(api, 'taskTypes');
  const rTasksVal = useStoreLater(api, '_tasks');
  const rSelectedVal = useStoreLater(api, 'selected');
  const rSelectedTasksVal = useStoreLater(api, '_selected');
  useEffect(() => {
    if (!api) return;
    api.on('scroll-chart', () => {
      if (menuRef.current && menuRef.current.show) menuRef.current.show();
    });
    api.on('drag-task', () => {
      if (menuRef.current && menuRef.current.show) menuRef.current.show();
    });
  }, [api]);
  function applyLocaleFn(opts) {
    return opts.map((op) => {
      op = { ...op };
      if (op.text) op.text = _2(op.text);
      if (op.subtext) op.subtext = _2(op.subtext);
      if (op.data) op.data = applyLocaleFn(op.data);
      return op;
    });
  }
  function getOptions() {
    const convertOption = optionsProp.find((o) => o.id === 'convert-task');
    if (convertOption) {
      convertOption.data = [];
      (rTaskTypesVal || []).forEach((t) => {
        convertOption.data.push(convertOption.dataFactory(t));
      });
    }
    return applyLocaleFn(optionsProp);
  }
  const cOptions = useMemo(() => {
    if (api) {
      return getOptions();
    }
    return null;
  }, [api, optionsProp, rTaskTypesVal, _2]);
  const selectedTasks = useMemo(
    () =>
      rSelectedTasksVal && rSelectedTasksVal.length ? rSelectedTasksVal : [],
    [rSelectedTasksVal],
  );
  const itemResolver = useCallback(
    (id3, ev) => {
      let task = id3 ? api?.getTask(id3) : null;
      if (resolver) {
        const result = resolver(id3, ev);
        task = result === true ? task : result;
      }
      if (task) {
        activeIdRef.current = task.id;
        if (!Array.isArray(rSelectedVal) || !rSelectedVal.includes(task.id)) {
          api && api.exec && api.exec('select-task', { id: task.id });
        }
      }
      return task;
    },
    [api, resolver, rSelectedVal],
  );
  const menuAction = useCallback(
    (ev) => {
      const action = ev.action;
      if (action) {
        const isAction = ne$2(Pa, action.id);
        if (isAction) B$2(api, action.id, activeIdRef.current, _2);
        onClick && onClick(ev);
      }
    },
    [api, _2, onClick],
  );
  const filterMenu = useCallback(
    (item, task) => {
      const tasks = selectedTasks.length ? selectedTasks : task ? [task] : [];
      let result = filter ? filter(item, task) : true;
      if (item.check && result) {
        const isDisabled = tasks.some((t) => !item.check(t, rTasksVal));
        item.css = isDisabled ? 'wx-disabled' : '';
      }
      return result;
    },
    [filter, selectedTasks, rTasksVal],
  );
  useImperativeHandle(ref, () => ({
    show: (ev, obj) => {
      if (menuRef.current && menuRef.current.show) {
        menuRef.current.show(ev, obj);
      }
    },
  }));
  const onContextMenu = useCallback((e) => {
    if (menuRef.current && menuRef.current.show) {
      menuRef.current.show(e);
    }
  }, []);
  const content = /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx(ut$1, {
        filter: filterMenu,
        options: cOptions,
        dataKey: 'id',
        resolver: itemResolver,
        onClick: menuAction,
        at: at2,
        ref: menuRef,
        css,
      }),
      /* @__PURE__ */ jsx('span', {
        onContextMenu,
        'data-menu-ignore': 'true',
        children: typeof children === 'function' ? children() : children,
      }),
    ],
  });
  if (!i18nCtx && yt.i18n?.Provider) {
    const Provider = yt.i18n.Provider;
    return /* @__PURE__ */ jsx(Provider, { value: l, children: content });
  }
  return content;
});
const Y = {};
function se(t) {
  return typeof t < 'u' ? Y[t] || t : Y.text;
}
function K(t, e) {
  Y[t] = e;
}
const de2 = {
  editor: {},
};
function H(t) {
  const {
      editors: e,
      data: i,
      css: l = '',
      errors: o,
      focus: a = false,
      onClick: n,
      children: s,
      onChange: c,
    } = t,
    d = useRef(null);
  useEffect(() => {
    if (a) {
      const f = document.activeElement;
      if (f && d.current && d.current.contains(f)) return;
      const p = d.current
        ? d.current.querySelector(
            'input:not([disabled]), textarea:not([disabled]), select:not([disabled])',
          )
        : null;
      p &&
        setTimeout(() => {
          typeof p.select == 'function' && p.select(),
            typeof p.focus == 'function' && p.focus();
        }, 300);
    }
  }, []);
  const r = useContext(yt.i18n),
    w = useMemo(() => r.getGroup('editor'), [r]),
    g = useMemo(
      () =>
        e.config[0].comp === 'readonly' &&
        e.config.every((f) => !Object.keys(i).includes(f.key)),
      [e, i],
    );
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-s2aE1xdZ wx-sections ' + l,
    ref: d,
    children: [
      s,
      g
        ? /* @__PURE__ */ jsx('div', {
            className: 'wx-s2aE1xdZ wx-overlay',
            children: w('No data'),
          })
        : null,
      e.config.map((f) => {
        if (!f.hidden) {
          const { key: p, onChange: k2, ...v2 } = f;
          if (f.comp === 'readonly' || f.comp === 'section') {
            const x2 = se(f.comp);
            return /* @__PURE__ */ jsx(
              x2,
              {
                fieldKey: p,
                label: f.label,
                value: i[p],
                ...v2,
                onClick: n,
              },
              p,
            );
          } else {
            const x2 = se(f.comp);
            return /* @__PURE__ */ jsxs(
              'div',
              {
                children: [
                  /* @__PURE__ */ jsx(ge$2, {
                    label: f.labelTemplate
                      ? f.labelTemplate(i[p])
                      : (f.label ?? ''),
                    required: f.required,
                    children: ({ id: D2 }) =>
                      /* @__PURE__ */ jsx(
                        x2,
                        {
                          fieldKey: p,
                          ...v2,
                          onChange:
                            k2 ||
                            ((y2) => {
                              c &&
                                c({
                                  value: y2.value,
                                  key: p,
                                  input: y2.input,
                                });
                            }),
                          id: D2,
                          label: void 0,
                          error: o && o[p],
                          value: i[p],
                        },
                        p,
                      ),
                  }),
                  o && o[p] && f.validationMessage
                    ? /* @__PURE__ */ jsx('div', {
                        className: 'wx-s2aE1xdZ wx-message',
                        children: f.validationMessage,
                      })
                    : null,
                ],
              },
              p,
            );
          }
        }
        return null;
      }),
    ],
  });
}
function De(t) {
  if (typeof t == 'string' && t.includes('.')) {
    const e = t.split('.');
    return (i) => {
      let l = i;
      return (
        e.forEach((o) => {
          l = l[o];
        }),
        l
      );
    };
  }
  return (e) => e[t];
}
function Me(t) {
  if (typeof t == 'string' && t.includes('.')) {
    const e = t.split('.');
    return (i, l) => {
      let o = i;
      e.forEach((a, n) => {
        n === e.length - 1 ? (o[a] = l) : (o = o[a]);
      });
    };
  }
  return (e, i) => (e[t] = i);
}
function Te(t) {
  const e = t.map((n) => {
      const s = { ...n };
      return (
        n.config && Object.assign(s, n.config),
        (s.key = n.key || uid()),
        (s.setter = n.setter || Me(n.key)),
        (s.getter = n.getter || De(n.key)),
        s
      );
    }),
    i = (n) => {
      const s = {};
      return (
        e.forEach((c) => {
          c.comp !== 'section' &&
            (c.getter ? (s[c.key] = c.getter(n)) : (s[c.key] = n[c.key]));
        }),
        s
      );
    },
    l = (n, s, c) => (
      (c.length ? c.map((r) => e.find((w) => w.key === r)) : e).forEach((r) => {
        r.setter ? r.setter(n, s[r.key]) : (n[r.key] = s[r.key]);
      }),
      n
    ),
    o = (n, s) => {
      const c = i(n),
        d = [];
      return (
        e.forEach((r) => {
          const w = c[r.key],
            g = s[r.key];
          !isSame(w, g) && (w !== void 0 || g) && d.push(r.key);
        }),
        d
      );
    },
    a = (n, s, c) => {
      let d = 0;
      const r = {};
      return (
        (s?.length ? s.map((g) => e.find((f) => f.key === g)) : e).forEach(
          (g) => {
            g.required && !n[g.key]
              ? ((r[g.key] = {
                  errorType: 'required',
                }),
                (g.validationMessage =
                  g.validationMessage ?? c('This field is required')),
                d++)
              : g.validation &&
                !g.validation(n[g.key]) &&
                ((r[g.key] = {
                  errorType: 'validation',
                }),
                (g.validationMessage =
                  g.validationMessage ?? c('Invalid value')),
                d++);
          },
        ),
        d > 0 ? r : null
      );
    };
  return {
    config: e.filter((n) => n.comp !== 'hidden'),
    getValues: i,
    setValues: l,
    diff: o,
    validateValues: a,
  };
}
function me({
  values: t,
  items: e,
  css: i,
  activeBatch: l,
  autoSave: o,
  focus: a,
  readonly: n,
  topBar: s = true,
  bottomBar: c = true,
  layout: d = 'default',
  placement: r = 'inline',
  view: w,
  children: g,
  onChange: f,
  onSave: p,
  onAction: k2,
  onValidation: v2,
}) {
  const D2 = useContext(yt.i18n).getGroup('editor'),
    [y2, T2] = useWritableProp(t),
    [M2, O2] = useState(null),
    b2 = useMemo(() => {
      const h = Te(e);
      M2 &&
        h.config.forEach((m) => {
          m.comp === 'section' &&
            m.key === M2 &&
            (m.sectionMode === 'accordion'
              ? m.activeSection ||
                (h.config.forEach((V2) => {
                  V2.comp === 'section' &&
                    V2.key !== m.key &&
                    (V2.activeSection = false);
                }),
                (m.activeSection = true))
              : (m.activeSection = !m.activeSection));
        });
      let E2 = /* @__PURE__ */ new Set(),
        S2 = null;
      return (
        h.config.forEach((m) => {
          m.sectionMode === 'exclusive' && m.activeSection && (S2 = m.key),
            m.activeSection && E2.add(m.key);
        }),
        h.config.forEach((m) => {
          m.hidden =
            m.hidden ||
            (l && l !== m.batch) ||
            (S2 && m.key != S2 && m.section !== S2) ||
            (m.section && !E2.has(m.section));
        }),
        n
          ? {
              ...h,
              config: h.config.map((m) => ({ ...m, comp: 'readonly' })),
              diff: () => [],
            }
          : h
      );
    }, [e, M2, l, n]),
    [C2, N2] = useState({}),
    [W3, J2] = useState({});
  useEffect(() => {
    y2 !== void 0 && (N2(deepCopy(y2)), J2(deepCopy(y2)));
  }, [y2]);
  const A2 = y2,
    [z2, B2] = useState([]);
  useEffect(() => {
    y2 && B2([]);
  }, [y2]);
  function X2(h) {
    return [...new Set(h)];
  }
  function U3(h) {
    const E2 = b2.validateValues(C2, h, D2);
    return isSame(E2, A2.errors) || (v2 && v2({ errors: E2, values: C2 })), E2;
  }
  function pe2(h, E2) {
    if (o && !A2.errors) {
      const S2 = b2.setValues(y2, E2 ?? W3, h);
      T2(S2), p && p({ changes: h, values: S2 });
    } else B2(h);
  }
  function he3({ value: h, key: E2, input: S2 }) {
    let m = { ...(W3 || {}), [E2]: h };
    const V2 = {
      key: E2,
      value: h,
      update: m,
    };
    if ((S2 && (V2.input = S2), f && f(V2), !y2)) return;
    (m = V2.update), J2(m);
    const I2 = b2.diff(y2, m),
      we2 = b2.setValues({ ...(C2 || {}) }, m, X2([...I2, E2]));
    if ((N2(we2), I2.length)) {
      const R2 = o ? [] : X2([...I2, ...Object.keys(A2.errors ?? {}), E2]);
      (A2.errors = U3(R2)), pe2(I2, m);
    } else {
      const R2 = Object.keys(A2.errors ?? {});
      R2.length && (A2.errors = U3(R2)), B2([]);
    }
  }
  function ge2() {
    if (z2.length && (o || (A2.errors = U3()), !A2.errors)) {
      p &&
        p({
          changes: z2,
          values: C2,
        });
      const h = b2.setValues(y2, W3, z2);
      T2(h), B2([]), T2({ ...C2 });
    }
  }
  function ee2({ item: h }) {
    h.id === 'save' ? ge2() : h.id === 'toggle-section' && O2(h.key),
      k2 && k2({ item: h, values: C2, changes: z2 });
  }
  return /* @__PURE__ */ jsx(w, {
    topBar: s,
    bottomBar: c,
    placement: r,
    layout: d,
    readonly: n,
    autoSave: o,
    css: i,
    data: W3,
    editors: b2,
    focus: a,
    errors: A2.errors,
    onClick: ee2,
    onKeyDown: ee2,
    onChange: he3,
    children: g,
  });
}
function Ve(t, { keys: e, action: i }) {
  function l(o) {
    let a = o.code.replace('Key', '').toLowerCase();
    const n = `${o.ctrlKey || o.metaKey ? 'ctrl+' : ''}${a}`,
      s = e[n];
    if (!s) return;
    const c =
      o.target.closest('.wx-combo') ||
      o.target.closest('.wx-multicombo') ||
      o.target.closest('.wx-richselect');
    (c && c.querySelector('.wx-list')) || (o.preventDefault(), i(s));
  }
  return (
    t.addEventListener('keydown', l),
    {
      destroy: () => {
        t.removeEventListener('keydown', l);
      },
    }
  );
}
function $e(t) {
  const {
      editors: e,
      data: i,
      layout: l,
      errors: o,
      focus: a,
      onClick: n,
      onChange: s,
    } = t,
    c = useMemo(() => {
      let d = [];
      if (
        l === 'columns' &&
        ((d = [
          { ...e, config: [] },
          { ...e, config: [] },
        ]),
        e.config.forEach((r) => {
          const w = r.column === 'left' ? 0 : 1;
          d[w].config.push(r);
        }),
        d[0].config.length)
      ) {
        const r = d[0].config[0];
        r.comp === 'text' &&
          (d[0][0] = {
            ...r,
            css: 'title',
            label: '',
          });
      }
      return d;
    }, [l, e]);
  return l === 'columns'
    ? /* @__PURE__ */ jsxs('div', {
        className: 'wx-bNrSbszs wx-cols',
        children: [
          /* @__PURE__ */ jsx('div', {
            className: 'wx-bNrSbszs wx-left',
            children: /* @__PURE__ */ jsx(H, {
              editors: c[0],
              data: i,
              errors: o,
              onClick: n,
              onChange: s,
            }),
          }),
          /* @__PURE__ */ jsx('div', {
            className: 'wx-bNrSbszs wx-right',
            children: /* @__PURE__ */ jsx(H, {
              editors: c[1],
              data: i,
              focus: a,
              errors: o,
              onClick: n,
              onChange: s,
            }),
          }),
        ],
      })
    : /* @__PURE__ */ jsx(H, {
        editors: e,
        data: i,
        focus: a,
        errors: o,
        onClick: n,
        onChange: s,
      });
}
function re({
  items: t,
  values: e = null,
  top: i = true,
  onClick: l,
  onChange: o,
}) {
  const a = useCallback(
    ({ item: n, value: s }) => {
      o && o({ key: n.key, value: s });
    },
    [o],
  );
  return t.length
    ? /* @__PURE__ */ jsx('div', {
        className: `wx-66OW1j0R wx-editor-toolbar ${i ? 'wx-topbar' : 'wx-bottom'}`,
        children: /* @__PURE__ */ jsx(pe, {
          items: t,
          values: e,
          onClick: l,
          onChange: a,
        }),
      })
    : null;
}
const q = () => ({ comp: 'spacer' }),
  Z = (t) => ({
    comp: 'button',
    text: t('Cancel'),
    id: 'cancel',
  }),
  _ = (t) => ({
    type: 'primary',
    comp: 'button',
    text: t('Save'),
    id: 'save',
  }),
  ce2 = () => ({
    comp: 'icon',
    icon: 'wxi-close',
    id: 'close',
  });
function Q(t) {
  const {
      data: e,
      editors: i,
      focus: l,
      css: o,
      topBar: a,
      bottomBar: n,
      layout: s,
      placement: c,
      errors: d,
      readonly: r,
      autoSave: w,
      children: g,
      onClick: f,
      onKeyDown: p,
      onChange: k2,
    } = t,
    v2 = useContext(yt.i18n),
    x2 = useMemo(() => v2.getGroup('editor'), [v2]),
    D2 = useMemo(() => a === true && n === true, [a, n]),
    y2 = useMemo(() => {
      let b2 = a && a.items ? a.items.map((C2) => ({ ...C2 })) : [];
      return (
        D2 &&
          (r
            ? (b2 = [q(), ce2()])
            : (w
                ? (b2 = [q(), ce2()])
                : c !== 'modal' && (b2 = [q(), Z(x2), _(x2)]),
              s === 'columns' && !b2.length && (b2 = [q(), _(x2), Z(x2)]))),
        b2
      );
    }, [a, D2, r, w, c, s, x2]),
    T2 = useMemo(() => {
      let b2 = n && n.items ? n.items.map((C2) => ({ ...C2 })) : [];
      return (
        D2 &&
          (r ||
            (c === 'modal' && !w && (b2 = [q(), _(x2), Z(x2)]),
            s === 'columns' && y2.length && (b2 = []))),
        b2
      );
    }, [n, D2, r, c, w, s, y2, x2]),
    M2 = useMemo(() => [...y2, ...T2], [y2, T2]),
    O2 = useRef(null);
  return (
    useEffect(() => {
      const b2 = O2.current;
      if (!b2) return;
      const C2 = Ve(b2, {
        keys: {
          'ctrl+s': M2.find((N2) => N2.id === 'save'),
          escape: M2.find((N2) => N2.id === 'cancel' || N2.id === 'close'),
          'ctrl+d': M2.find((N2) => N2.id === 'delete'),
        },
        action: (N2) => {
          p && p({ item: N2 });
        },
      });
      return () => {
        typeof C2 == 'function' && C2();
      };
    }, [M2, p]),
    /* @__PURE__ */ jsxs('div', {
      className: o ? 'wx-85HDaNoA ' + o : 'wx-85HDaNoA',
      ref: O2,
      children: [
        /* @__PURE__ */ jsx(re, {
          ...(a && typeof a == 'object' ? a : {}),
          items: y2,
          values: e,
          onClick: f,
          onChange: k2,
        }),
        /* @__PURE__ */ jsxs('div', {
          className: `wx-85HDaNoA wx-content${s === 'columns' ? ' wx-layout-columns' : ''}`,
          children: [
            g,
            /* @__PURE__ */ jsx($e, {
              editors: i,
              layout: s,
              data: e,
              focus: l,
              errors: d,
              onClick: f,
              onChange: k2,
            }),
            /* @__PURE__ */ jsx(re, {
              ...(n && typeof n == 'object' ? n : {}),
              items: T2,
              values: e,
              top: false,
              onClick: f,
              onChange: k2,
            }),
          ],
        }),
      ],
    })
  );
}
function qe(t) {
  const { css: e, onClick: i, placement: l, ...o } = t;
  function a() {
    i && i({ item: { id: 'close' } });
  }
  return l === 'modal'
    ? /* @__PURE__ */ jsx(Yt$1, {
        children: /* @__PURE__ */ jsx(Q, {
          css: `wx-panel ${e}`,
          onClick: i,
          placement: l,
          ...o,
        }),
      })
    : l === 'sidebar'
      ? /* @__PURE__ */ jsx(Wt$1, {
          onCancel: a,
          children: /* @__PURE__ */ jsx(Q, {
            css: `wx-panel ${e}`,
            onClick: i,
            placement: l,
            ...o,
          }),
        })
      : /* @__PURE__ */ jsx(Q, {
          css: `wx-inline-form ${e}`,
          onClick: i,
          placement: l,
          ...o,
        });
}
function Fe(t) {
  const {
      values: e = {},
      items: i = [],
      css: l = '',
      activeBatch: o = null,
      topBar: a = true,
      bottomBar: n = true,
      focus: s = false,
      autoSave: c = false,
      layout: d = 'default',
      readonly: r = false,
      placement: w = 'inline',
      children: g,
      ...f
    } = t,
    p = Object.keys(f).reduce((k2, v2) => {
      if (/^on[a-z]/.test(v2)) {
        const x2 = 'on' + v2.charAt(2).toUpperCase() + v2.slice(3);
        x2 in f ? (k2[v2] = f[v2]) : (k2[x2] = f[v2]);
      } else k2[v2] = f[v2];
      return k2;
    }, {});
  return /* @__PURE__ */ jsx(ce$4, {
    words: de2,
    optional: true,
    children: /* @__PURE__ */ jsx(me, {
      view: qe,
      values: e,
      items: i,
      css: l,
      activeBatch: o,
      topBar: a,
      bottomBar: n,
      focus: s,
      autoSave: c,
      layout: d,
      readonly: r,
      placement: w,
      ...p,
      children: g,
    }),
  });
}
function Ke({ value: t, options: e, label: i }) {
  const o = useContext(yt.i18n).getGroup('editor'),
    a = useMemo(() => {
      let n = t;
      if ((typeof t == 'boolean' && (n = o(t ? 'Yes' : 'No')), e)) {
        const s = e.find((c) => c.id === t);
        s && (n = s.label);
      }
      return n;
    }, [t, e, o]);
  return a || a === 0
    ? /* @__PURE__ */ jsx(ge$2, { label: i, children: a })
    : null;
}
function Oe({ fieldKey: t, label: e, activeSection: i, onClick: l }) {
  return /* @__PURE__ */ jsxs('div', {
    className: `wx-OmgQq65I wx-section${i ? ' wx-section-active' : ''}`,
    onClick: () =>
      l &&
      l({
        item: { id: 'toggle-section', key: i ? null : t },
      }),
    children: [
      /* @__PURE__ */ jsx('h3', { children: e }),
      /* @__PURE__ */ jsx('i', {
        className: `wx-OmgQq65I wxi-angle-${i ? 'down' : 'right'} wx-icon`,
      }),
    ],
  });
}
K('text', de$3);
K('textarea', gt$1);
K('checkbox', $e$2);
K('readonly', Ke);
K('section', Oe);
setEnv(env$1);
function Links({ api, autoSave, onLinksChange }) {
  const i18n = useContext(yt.i18n);
  const _2 = i18n.getGroup('gantt');
  const activeTask = useStore(api, 'activeTask');
  const links = useStore(api, '_links');
  const [linksData, setLinksData] = useState();
  function getLinksData() {
    if (activeTask) {
      const inLinks = links
        .filter((a) => a.target == activeTask)
        .map((link) => ({ link, task: api.getTask(link.source) }));
      const outLinks = links
        .filter((a) => a.source == activeTask)
        .map((link) => ({ link, task: api.getTask(link.target) }));
      return [
        { title: _2('Predecessors'), data: inLinks },
        { title: _2('Successors'), data: outLinks },
      ];
    }
  }
  useEffect(() => {
    setLinksData(getLinksData());
  }, [activeTask, links]);
  const list = useMemo(
    () => [
      { id: 'e2s', label: _2('End-to-start') },
      { id: 's2s', label: _2('Start-to-start') },
      { id: 'e2e', label: _2('End-to-end') },
      { id: 's2e', label: _2('Start-to-end') },
    ],
    [_2],
  );
  function deleteLink(id3) {
    if (autoSave) {
      api.exec('delete-link', { id: id3 });
    } else {
      setLinksData((prev) =>
        (prev || []).map((group) => ({
          ...group,
          data: group.data.filter((item) => item.link.id !== id3),
        })),
      );
      onLinksChange &&
        onLinksChange({
          id: id3,
          action: 'delete-link',
          data: { id: id3 },
        });
    }
  }
  function handleChange(ev, id3) {
    const value = ev.value;
    if (autoSave) {
      api.exec('update-link', {
        id: id3,
        link: { type: value },
      });
    } else {
      setLinksData((prev) =>
        (prev || []).map((group) => ({
          ...group,
          data: group.data.map((item) =>
            item.link.id === id3
              ? { ...item, link: { ...item.link, type: value } }
              : item,
          ),
        })),
      );
      onLinksChange &&
        onLinksChange({
          id: id3,
          action: 'update-link',
          data: {
            id: id3,
            link: { type: value },
          },
        });
    }
  }
  return /* @__PURE__ */ jsx(Fragment, {
    children: (linksData || []).map((group, idx) =>
      group.data.length
        ? /* @__PURE__ */ jsx(
            'div',
            {
              className: 'wx-j93aYGQf wx-links',
              children: /* @__PURE__ */ jsx(ge$2, {
                label: group.title,
                position: 'top',
                children: /* @__PURE__ */ jsx('table', {
                  children: /* @__PURE__ */ jsx('tbody', {
                    children: group.data.map((obj) =>
                      /* @__PURE__ */ jsxs(
                        'tr',
                        {
                          children: [
                            /* @__PURE__ */ jsx('td', {
                              className: 'wx-j93aYGQf wx-cell',
                              children: /* @__PURE__ */ jsx('div', {
                                className: 'wx-j93aYGQf wx-task-name',
                                children: obj.task.text || '',
                              }),
                            }),
                            /* @__PURE__ */ jsx('td', {
                              className: 'wx-j93aYGQf wx-cell',
                              children: /* @__PURE__ */ jsx('div', {
                                className: 'wx-j93aYGQf wx-wrapper',
                                children: /* @__PURE__ */ jsx(Vt$1, {
                                  value: obj.link.type,
                                  placeholder: _2('Select link type'),
                                  options: list,
                                  onChange: (e) => handleChange(e, obj.link.id),
                                  children: ({ option }) => option.label,
                                }),
                              }),
                            }),
                            /* @__PURE__ */ jsx('td', {
                              className: 'wx-j93aYGQf wx-cell',
                              children: /* @__PURE__ */ jsx('i', {
                                className:
                                  'wx-j93aYGQf wxi-delete wx-delete-icon',
                                onClick: () => deleteLink(obj.link.id),
                                role: 'button',
                              }),
                            }),
                          ],
                        },
                        obj.link.id,
                      ),
                    ),
                  }),
                }),
              }),
            },
            idx,
          )
        : null,
    ),
  });
}
function DateTimePicker(props) {
  const { value, time, format, onchange, onChange, ...restProps } = props;
  const onChangeHandler = onChange ?? onchange;
  function handleDateChange(ev) {
    const current = new Date(ev.value);
    current.setHours(value.getHours());
    current.setMinutes(value.getMinutes());
    onChangeHandler && onChangeHandler({ value: current });
  }
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-hFsbgDln date-time-controll',
    children: [
      /* @__PURE__ */ jsx($t$1, {
        ...restProps,
        value,
        onChange: handleDateChange,
        format,
        buttons: ['today'],
        clear: false,
      }),
      time
        ? /* @__PURE__ */ jsx(Ot$1, {
            value,
            onChange: onChangeHandler,
            format,
          })
        : null,
    ],
  });
}
K('select', Pt$1);
K('date', DateTimePicker);
K('twostate', dt$2);
K('slider', Ne$1);
K('counter', Et$1);
K('links', Links);
function Editor({
  api,
  items = Oa,
  css = '',
  layout = 'default',
  readonly = false,
  placement = 'sidebar',
  bottomBar = true,
  topBar = true,
  autoSave = true,
  focus = false,
}) {
  const lFromCtx = useContext(yt.i18n);
  const l = useMemo(() => lFromCtx || locale({ ...en$1, ...data }), [lFromCtx]);
  const _2 = useMemo(() => l.getGroup('gantt'), [l]);
  const i18nData = l.getRaw();
  const dateFormat = useMemo(() => {
    const f = i18nData.gantt?.dateFormat || i18nData.formats?.dateFormat;
    return dateToString(f, i18nData.calendar);
  }, [i18nData]);
  const normalizedTopBar = useMemo(() => {
    if (topBar === true && !readonly) {
      const buttons = [
        { comp: 'icon', icon: 'wxi-close', id: 'close' },
        { comp: 'spacer' },
        {
          comp: 'button',
          type: 'danger',
          text: _2('Delete'),
          id: 'delete',
        },
      ];
      if (autoSave) return { items: buttons };
      return {
        items: [
          ...buttons,
          {
            comp: 'button',
            type: 'primary',
            text: _2('Save'),
            id: 'save',
          },
        ],
      };
    }
    return topBar;
  }, [topBar, readonly, autoSave, _2]);
  const [compactMode, setCompactMode] = useState(false);
  const styleCss = useMemo(
    () => (compactMode ? 'wx-full-screen' : ''),
    [compactMode],
  );
  const handleResize = useCallback((mode) => {
    setCompactMode(mode);
  }, []);
  useEffect(() => {
    const ro = modeObserver(handleResize);
    ro.observe();
    return () => {
      ro.disconnect();
    };
  }, [handleResize]);
  const activeTask = useStore(api, '_activeTask');
  const taskId = useMemo(() => activeTask?.id, [activeTask]);
  const unit = useStore(api, 'durationUnit');
  const unscheduledTasks = useStore(api, 'unscheduledTasks');
  const taskTypes = useStore(api, 'taskTypes');
  const [taskType, setTaskType] = useWritableProp(activeTask?.type);
  const taskUnscheduled = useMemo(() => activeTask?.unscheduled, [activeTask]);
  const [linksActionsMap, setLinksActionsMap] = useState({});
  useEffect(() => {
    setLinksActionsMap({});
  }, [taskId]);
  const milestone = useMemo(() => taskType === 'milestone', [taskType]);
  const summary = useMemo(() => taskType === 'summary', [taskType]);
  function prepareEditorItems(localItems, isUnscheduled) {
    const dates = { start: 1, end: 1, duration: 1 };
    return localItems.map((a) => {
      const item = { ...a };
      if (a.config) item.config = { ...item.config };
      if (item.comp === 'links' && api) {
        item.api = api;
        item.autoSave = autoSave;
        item.onLinksChange = handleLinksChange;
      }
      if (item.comp === 'select' && item.key === 'type') {
        let options = item.options ?? (taskTypes ? taskTypes : []);
        item.options = options.map((t) => ({
          ...t,
          label: _2(t.label),
        }));
      }
      if (item.comp === 'slider' && item.key === 'progress') {
        item.labelTemplate = (value) => `${_2(item.label)} ${value}%`;
      }
      if (item.label) item.label = _2(item.label);
      if (item.config?.placeholder)
        item.config.placeholder = _2(item.config.placeholder);
      if (unscheduledTasks && dates[item.key]) {
        if (isUnscheduled) {
          item.disabled = true;
        } else {
          delete item.disabled;
        }
      }
      return item;
    });
  }
  function filterEditorItems(localItems) {
    return localItems.filter(({ comp, key, options }) => {
      switch (comp) {
        case 'date': {
          return (
            (!milestone || (key !== 'end' && key !== 'base_end')) && !summary
          );
        }
        case 'select': {
          return options.length > 1;
        }
        case 'twostate': {
          return unscheduledTasks && !summary;
        }
        case 'counter': {
          return !summary && !milestone;
        }
        case 'slider': {
          return !milestone;
        }
        default:
          return true;
      }
    });
  }
  const editorItems = useMemo(() => {
    const eItems = prepareEditorItems(items, taskUnscheduled);
    return filterEditorItems(eItems);
  }, [
    items,
    taskUnscheduled,
    milestone,
    summary,
    unscheduledTasks,
    taskTypes,
    _2,
    api,
    autoSave,
  ]);
  const task = useMemo(() => {
    if (readonly && activeTask) {
      let values = {};
      editorItems.forEach(({ key, comp }) => {
        if (comp !== 'links') {
          const value = activeTask[key];
          if (comp === 'date' && value instanceof Date) {
            values[key] = dateFormat(value);
          } else if (comp === 'slider' && key === 'progress') {
            values[key] = `${value}%`;
          } else {
            values[key] = value;
          }
        }
      });
      return values;
    }
    return activeTask ? { ...activeTask } : null;
  }, [readonly, activeTask, editorItems, dateFormat]);
  function handleLinksChange({ id: id3, action, data: data2 }) {
    setLinksActionsMap((prev) => ({
      ...prev,
      [id3]: { action, data: data2 },
    }));
  }
  const saveLinks = useCallback(() => {
    for (let link in linksActionsMap) {
      const { action, data: data2 } = linksActionsMap[link];
      api.exec(action, data2);
    }
  }, [api, linksActionsMap]);
  const deleteTask = useCallback(() => {
    api.exec('delete-task', { id: taskId });
  }, [api, taskId]);
  const hide = useCallback(() => {
    api.exec('show-editor', { id: null });
  }, [api]);
  const handleAction = useCallback(
    (ev) => {
      const { item, changes } = ev;
      if (item.id === 'delete') {
        deleteTask();
      }
      if (item.id === 'save') {
        if (!changes.length) saveLinks();
        else hide();
      }
      if (item.comp) hide();
    },
    [api, taskId, autoSave, saveLinks, deleteTask, hide],
  );
  const normalizeTask = useCallback(
    (t, key) => {
      if (unscheduledTasks && t.type === 'summary') t.unscheduled = false;
      tt(t, unit, true, key);
      return t;
    },
    [unscheduledTasks, unit],
  );
  const handleChange = useCallback(
    (ev) => {
      let { update, key, value } = ev;
      ev.update = normalizeTask({ ...update }, key);
      if (!autoSave) {
        if (key === 'type') setTaskType(value);
      }
    },
    [api, autoSave],
  );
  const handleSave = useCallback(
    (ev) => {
      let { values } = ev;
      values = {
        ...values,
        unscheduled:
          unscheduledTasks && values.unscheduled && values.type !== 'summary',
      };
      delete values.links;
      delete values.data;
      api.exec('update-task', {
        id: taskId,
        task: values,
      });
      if (!autoSave) saveLinks();
    },
    [api, taskId, unscheduledTasks, autoSave, saveLinks],
  );
  return task
    ? /* @__PURE__ */ jsx(ce$4, {
        children: /* @__PURE__ */ jsx(Fe, {
          css: `wx-XkvqDXuw wx-gantt-editor ${styleCss} ${css}`,
          items: editorItems,
          values: task,
          topBar: normalizedTopBar,
          bottomBar,
          placement,
          layout,
          readonly,
          autoSave,
          focus,
          onAction: handleAction,
          onSave: handleSave,
          onChange: handleChange,
        }),
      })
    : null;
}
const HeaderMenu = ({ children, columns = null, api }) => {
  const [tableAPI, setTableAPI] = useState(null);
  useEffect(() => {
    if (!api) return;
    api.getTable(true).then(setTableAPI);
  }, [api]);
  return /* @__PURE__ */ jsx(eo, { api: tableAPI, columns, children });
};
function Tooltip(props) {
  const { api, content: Content, children } = props;
  const areaRef = useRef(null);
  const tooltipNodeRef = useRef(null);
  const [areaCoords, setAreaCoords] = useState({});
  const [tooltipData, setTooltipData] = useState(null);
  const [pos2, setPos] = useState({});
  function findAttribute(node) {
    while (node) {
      if (node.getAttribute) {
        const id3 = node.getAttribute('data-tooltip-id');
        const at2 = node.getAttribute('data-tooltip-at');
        const tooltip = node.getAttribute('data-tooltip');
        if (id3 || tooltip) return { id: id3, tooltip, target: node, at: at2 };
      }
      node = node.parentNode;
    }
    return { id: null, tooltip: null, target: null, at: null };
  }
  useEffect(() => {
    const tooltipNode = tooltipNodeRef.current;
    if (tooltipNode && pos2 && (pos2.text || Content)) {
      const tooltipCoords = tooltipNode.getBoundingClientRect();
      let updated = false;
      let newLeft = pos2.left;
      let newTop = pos2.top;
      if (tooltipCoords.right >= areaCoords.right) {
        newLeft = areaCoords.width - tooltipCoords.width - 5;
        updated = true;
      }
      if (tooltipCoords.bottom >= areaCoords.bottom) {
        newTop = pos2.top - (tooltipCoords.bottom - areaCoords.bottom + 2);
        updated = true;
      }
      if (updated) {
        setPos((prev) => {
          if (!prev) return prev;
          return { ...prev, left: newLeft, top: newTop };
        });
      }
    }
  }, [pos2, areaCoords, Content]);
  const timerRef = useRef(null);
  const TIMEOUT = 300;
  const debounce = (code) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      code();
    }, TIMEOUT);
  };
  function move(e) {
    let { id: id3, tooltip, target, at: at2 } = findAttribute(e.target);
    setPos(null);
    setTooltipData(null);
    if (!tooltip) {
      if (!id3) {
        clearTimeout(timerRef.current);
        return;
      } else {
        tooltip = getTaskText(id3);
      }
    }
    const clientX = e.clientX;
    debounce(() => {
      if (id3) {
        setTooltipData(getTaskObj(prepareId(id3)));
      }
      const targetCoords = target.getBoundingClientRect();
      const areaEl = areaRef.current;
      const areaRect = areaEl
        ? areaEl.getBoundingClientRect()
        : { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };
      let top, left;
      if (at2 === 'left') {
        top = targetCoords.top + 5 - areaRect.top;
        left = targetCoords.right + 5 - areaRect.left;
      } else {
        top = targetCoords.top + targetCoords.height - areaRect.top;
        left = clientX - areaRect.left;
      }
      setAreaCoords(areaRect);
      setPos({ top, left, text: tooltip });
    });
  }
  function getTaskObj(id3) {
    return api?.getTask(prepareId(id3)) || null;
  }
  function getTaskText(id3) {
    return getTaskObj(id3)?.text || '';
  }
  function prepareId(id3) {
    const numId = parseInt(id3);
    return isNaN(numId) ? id3 : numId;
  }
  return /* @__PURE__ */ jsxs('div', {
    className: 'wx-KG0Lwsqo wx-tooltip-area',
    ref: areaRef,
    onMouseMove: move,
    children: [
      pos2 && (pos2.text || Content)
        ? /* @__PURE__ */ jsx('div', {
            className: 'wx-KG0Lwsqo wx-gantt-tooltip',
            ref: tooltipNodeRef,
            style: { top: `${pos2.top}px`, left: `${pos2.left}px` },
            children: Content
              ? /* @__PURE__ */ jsx(Content, { data: tooltipData })
              : pos2.text
                ? /* @__PURE__ */ jsx('div', {
                    className: 'wx-KG0Lwsqo wx-gantt-tooltip-text',
                    children: pos2.text,
                  })
                : null,
          })
        : null,
      children,
    ],
  });
}
function Material({ fonts = true, children }) {
  if (children) {
    return /* @__PURE__ */ jsx(Jt$1, { fonts, children: children() });
  } else {
    return /* @__PURE__ */ jsx(Jt$1, { fonts });
  }
}
function Willow({ fonts = true, children }) {
  return children
    ? /* @__PURE__ */ jsx(Gt$1, { fonts, children })
    : /* @__PURE__ */ jsx(Gt$1, { fonts });
}
function WillowDark({ fonts = true, children }) {
  if (children) {
    return /* @__PURE__ */ jsx(Qt$1, { fonts, children });
  } else {
    return /* @__PURE__ */ jsx(Qt$1, { fonts });
  }
}
export {
  ContextMenu,
  Editor,
  Fullscreen,
  Gantt,
  HeaderMenu,
  Material,
  Toolbar,
  Tooltip,
  Willow,
  WillowDark,
  ya as defaultColumns,
  Oa as defaultEditorItems,
  Pa as defaultMenuOptions,
  Ya as defaultTaskTypes,
  Ea as defaultToolbarButtons,
  K as registerEditorItem,
  sa as registerScaleUnit,
};
//# sourceMappingURL=index.es.js.map
