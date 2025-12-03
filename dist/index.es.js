import { jsxs as xe, jsx as o, Fragment as Ge } from 'react/jsx-runtime';
import {
  createContext as lt,
  useMemo as M,
  useState as ie,
  useContext as ye,
  useRef as ee,
  useCallback as y,
  useEffect as J,
  Fragment as ct,
  forwardRef as Ue,
  useImperativeHandle as Ze,
} from 'react';
import {
  context as $e,
  Locale as Je,
  Field as it,
  Combo as at,
  DatePicker as ut,
  TimePicker as dt,
  RichSelect as ft,
  TwoState as ht,
  Slider as mt,
  Counter as xt,
  Material as Ke,
  Willow as Oe,
  WillowDark as Fe,
} from '@svar-ui/react-core';
import { en as We } from '@svar-ui/gantt-locales';
import { EventBusRouter as pt } from '@svar-ui/lib-state';
import {
  normalizeDates as et,
  grid as wt,
  DataStore as gt,
  defaultTaskTypes as yt,
  defaultColumns as kt,
  defaultToolbarButtons as Ve,
  handleAction as tt,
  isHandledAction as nt,
  defaultMenuOptions as je,
  defaultEditorItems as bt,
} from '@svar-ui/gantt-store';
import {
  defaultColumns as vn,
  defaultEditorItems as Tn,
  defaultMenuOptions as Cn,
  defaultTaskTypes as $n,
  defaultToolbarButtons as Ln,
  registerScaleUnit as Rn,
} from '@svar-ui/gantt-store';
import {
  useWritableProp as ze,
  useStore as q,
  useStoreWithCounter as _e,
  writable as vt,
  useStoreLater as Me,
} from '@svar-ui/lib-react';
import { hotkeys as st } from '@svar-ui/grid-store';
import {
  locate as Se,
  locateID as Ie,
  locateAttr as Tt,
  locale as Pe,
  dateToString as Ct,
} from '@svar-ui/lib-dom';
import { Grid as $t, HeaderMenu as Lt } from '@svar-ui/react-grid';
import { Toolbar as Be } from '@svar-ui/react-toolbar';
import { ContextMenu as Rt } from '@svar-ui/react-menu';
import { en as rt } from '@svar-ui/core-locales';
import { Editor as Nt, registerEditorItem as De } from '@svar-ui/react-editor';
import { registerEditorItem as Mn } from '@svar-ui/react-editor';
const Le = lt(null);
function He(e) {
  const t = e.getAttribute('data-id'),
    n = parseInt(t);
  return isNaN(n) || n.toString() != t ? t : n;
}
function Mt(e, t, n) {
  const a = e.getBoundingClientRect(),
    c = t.querySelector('.wx-body').getBoundingClientRect();
  return {
    top: a.top - c.top,
    left: a.left - c.left,
    dt: a.bottom - n.clientY,
    db: n.clientY - a.top,
  };
}
function Xe(e) {
  return e && e.getAttribute('data-context-id');
}
const Ye = 5;
function St(e, t) {
  let n, a, c, C, S, f, i, D, w;
  function T(u) {
    (C = u.clientX),
      (S = u.clientY),
      (f = {
        ...Mt(n, e, u),
        y: t.getTask(c).$y,
      }),
      (document.body.style.userSelect = 'none');
  }
  function m(u) {
    (n = Se(u)),
      Xe(n) &&
        ((c = He(n)),
        (w = setTimeout(() => {
          (D = !0), t && t.touchStart && t.touchStart(), T(u.touches[0]);
        }, 500)),
        e.addEventListener('touchmove', Q),
        e.addEventListener('contextmenu', l),
        window.addEventListener('touchend', A));
  }
  function l(u) {
    if (D || w) return u.preventDefault(), !1;
  }
  function G(u) {
    u.which === 1 &&
      ((n = Se(u)),
      Xe(n) &&
        ((c = He(n)),
        e.addEventListener('mousemove', K),
        window.addEventListener('mouseup', x),
        T(u)));
  }
  function $(u) {
    e.removeEventListener('mousemove', K),
      e.removeEventListener('touchmove', Q),
      document.body.removeEventListener('mouseup', x),
      document.body.removeEventListener('touchend', A),
      (document.body.style.userSelect = ''),
      u &&
        (e.removeEventListener('mousedown', G),
        e.removeEventListener('touchstart', m));
  }
  function _(u) {
    const O = u.clientX - C,
      B = u.clientY - S;
    if (!a) {
      if (
        (Math.abs(O) < Ye && Math.abs(B) < Ye) ||
        (t && t.start && t.start({ id: c, e: u }) === !1)
      )
        return;
      (a = n.cloneNode(!0)),
        (a.style.pointerEvents = 'none'),
        a.classList.add('wx-reorder-task'),
        (a.style.position = 'absolute'),
        (a.style.left = f.left + 'px'),
        (a.style.top = f.top + 'px'),
        (n.style.visibility = 'hidden'),
        n.parentNode.insertBefore(a, n);
    }
    if (a) {
      const I = Math.round(Math.max(0, f.top + B));
      if (t && t.move && t.move({ id: c, top: I, detail: i }) === !1) return;
      const Z = t.getTask(c),
        E = Z.$y;
      if (!f.start && f.y == E) return N();
      (f.start = !0), (f.y = Z.$y - 4), (a.style.top = I + 'px');
      const W = document.elementFromPoint(u.clientX, u.clientY),
        H = Se(W);
      if (H && H !== n) {
        const L = He(H),
          b = H.getBoundingClientRect(),
          X = b.top + b.height / 2,
          F = u.clientY + f.db > X && H.nextElementSibling !== n,
          oe = u.clientY - f.dt < X && H.previousElementSibling !== n;
        i?.after == L || i?.before == L
          ? (i = null)
          : F
            ? (i = { id: c, after: L })
            : oe && (i = { id: c, before: L });
      }
    }
  }
  function K(u) {
    _(u);
  }
  function Q(u) {
    D
      ? (u.preventDefault(), _(u.touches[0]))
      : w && (clearTimeout(w), (w = null));
  }
  function A() {
    (D = null), w && (clearTimeout(w), (w = null)), N();
  }
  function x() {
    N();
  }
  function N() {
    n && (n.style.visibility = ''),
      a &&
        (a.parentNode.removeChild(a),
        t && t.end && t.end({ id: c, top: f.top })),
      (c = n = a = f = i = null),
      $();
  }
  return (
    e.style.position !== 'absolute' && (e.style.position = 'relative'),
    e.addEventListener('mousedown', G),
    e.addEventListener('touchstart', m),
    {
      destroy() {
        $(!0);
      },
    }
  );
}
function Et({ row: e, column: t }) {
  function n(c, C) {
    return {
      justifyContent: C.align,
      paddingLeft: `${(c.$level - 1) * 20}px`,
    };
  }
  const a = t && t._cell;
  return /* @__PURE__ */ xe('div', {
    className: 'wx-pqc08MHU wx-content',
    style: n(e, t),
    children: [
      e.data || e.lazy
        ? /* @__PURE__ */ o('i', {
            className: `wx-pqc08MHU wx-toggle-icon wxi-menu-${e.open ? 'down' : 'right'}`,
            'data-action': 'open-task',
          })
        : /* @__PURE__ */ o('i', {
            className: 'wx-pqc08MHU wx-toggle-placeholder',
          }),
      /* @__PURE__ */ o('div', {
        className: 'wx-pqc08MHU wx-text',
        children: a ? /* @__PURE__ */ o(a, { row: e, column: t }) : e.text,
      }),
    ],
  });
}
function qe({ column: e, cell: t }) {
  const n = M(() => e.id, [e?.id]);
  return t || e.id == 'add-task'
    ? /* @__PURE__ */ o('div', {
        style: { textAlign: e.align },
        children: /* @__PURE__ */ o('i', {
          className: 'wx-9DAESAHW wx-action-icon wxi-plus',
          'data-action': n,
        }),
      })
    : null;
}
function Dt(e) {
  const {
      readonly: t,
      compactMode: n,
      width: a = 0,
      display: c = 'all',
      columnWidth: C = 0,
      onTableAPIChange: S,
    } = e,
    [f, i] = ze(C),
    [D, w] = ie(),
    T = ye($e.i18n),
    m = M(() => T.getGroup('gantt'), [T]),
    l = ye(Le),
    G = q(l, 'scrollTop'),
    $ = q(l, 'cellHeight'),
    _ = q(l, '_scrollTask'),
    K = q(l, '_selected'),
    Q = q(l, 'area'),
    A = q(l, '_tasks'),
    x = q(l, '_scales'),
    N = q(l, 'columns'),
    u = q(l, '_sort'),
    O = q(l, 'durationUnit'),
    B = ee(null),
    I = ee(!0),
    [Z, E] = ie(null),
    W = M(() => (!A || !Q ? [] : A.slice(Q.start, Q.end)), [A, Q]),
    H = y(
      (s, d) => {
        if (d === 'add-task')
          l.exec(d, {
            target: s,
            task: { text: m('New Task') },
            mode: 'child',
            show: !0,
          });
        else if (d === 'open-task') {
          const h = W.find((z) => z.id === s);
          (h?.data || h?.lazy) && l.exec(d, { id: s, mode: !h.open });
        }
      },
      [W],
    ),
    L = y(
      (s) => {
        const d = Ie(s),
          h = s.target.dataset.action;
        h && s.preventDefault(),
          d
            ? h === 'add-task' || h === 'open-task'
              ? H(d, h)
              : l.exec('select-task', {
                  id: d,
                  toggle: s.ctrlKey || s.metaKey,
                  range: s.shiftKey,
                  show: !0,
                })
            : h === 'add-task' && H(null, h);
      },
      [l, H],
    ),
    b = ee(null),
    X = ee(null),
    [F, oe] = ie(0),
    [de, pe] = ie(!1);
  J(() => {
    const s = X.current;
    if (!s || typeof ResizeObserver > 'u') return;
    const d = () => oe(s.clientWidth);
    d();
    const h = new ResizeObserver(d);
    return h.observe(s), () => h.disconnect();
  }, []);
  const ce = ee(null),
    p = y(
      (s) => {
        const d = s.id,
          { before: h, after: z } = s,
          se = s.onMove;
        let te = h || z,
          fe = h ? 'before' : 'after';
        if (se) {
          if (fe === 'after') {
            const we = l.getTask(te);
            we.data?.length &&
              we.open &&
              ((fe = 'before'), (te = we.data[0].id));
          }
          ce.current = { id: d, [fe]: te };
        } else ce.current = null;
        l.exec('move-task', {
          id: d,
          mode: fe,
          target: te,
          inProgress: se,
        });
      },
      [l],
    ),
    R = M(() => Q?.from ?? 0, [Q]),
    ae = M(() => x?.height ?? 0, [x]),
    re = M(
      () => (!n && c !== 'grid' ? (f ?? 0) > (a ?? 0) : (f ?? 0) > (F ?? 0)),
      [n, c, f, a, F],
    ),
    ue = M(() => {
      const s = {};
      return (
        (re && c === 'all') || (c === 'grid' && re)
          ? (s.width = f)
          : c === 'grid' && (s.width = '100%'),
        s
      );
    }, [re, c, f]),
    le = M(() => (Z && !W.find((s) => s.id === Z.id) ? [...W, Z] : W), [W, Z]),
    k = M(() => {
      let s = (N || []).map((z) => {
        z = { ...z };
        const se = z.header;
        if (typeof se == 'object') {
          const te = se.text && m(se.text);
          z.header = { ...se, text: te };
        } else z.header = m(se);
        return z;
      });
      const d = s.findIndex((z) => z.id === 'text'),
        h = s.findIndex((z) => z.id === 'add-task');
      if (
        (d !== -1 && (s[d].cell && (s[d]._cell = s[d].cell), (s[d].cell = Et)),
        h !== -1)
      ) {
        s[h].cell = s[h].cell || qe;
        const z = s[h].header;
        if (
          (typeof z != 'object' && (s[h].header = { text: z }),
          (s[h].header.cell = z.cell || qe),
          t)
        )
          s.splice(h, 1);
        else if (n) {
          const [se] = s.splice(h, 1);
          s.unshift(se);
        }
      }
      return s.length > 0 && (s[s.length - 1].resize = !1), s;
    }, [N, m, t, n]),
    P = M(
      () =>
        c === 'all'
          ? `${a}px`
          : c === 'grid'
            ? 'calc(100% - 4px)'
            : k.find((s) => s.id === 'add-task')
              ? '50px'
              : '0',
      [c, a, k],
    ),
    g = M(() => {
      if (le && u?.length) {
        const s = {};
        return (
          u.forEach(({ key: d, order: h }, z) => {
            s[d] = {
              order: h,
              ...(u.length > 1 && { index: z }),
            };
          }),
          s
        );
      }
      return {};
    }, [le, u]),
    V = y(() => k.some((s) => s.flexgrow && !s.hidden), []),
    Y = M(() => V(), [V, de]),
    me = M(() => {
      let s = c === 'chart' ? k.filter((h) => h.id === 'add-task') : k;
      const d = c === 'all' ? a : F;
      if (!Y) {
        let h = f,
          z = !1;
        if (k.some((se) => se.$width)) {
          let se = 0;
          (h = k.reduce(
            (te, fe) => (
              fe.hidden || ((se += fe.width), (te += fe.$width || fe.width)), te
            ),
            0,
          )),
            se > h && h > d && (z = !0);
        }
        if (z || h < d) {
          let se = 1;
          return (
            z || (se = (d - 50) / (h - 50 || 1)),
            s.map(
              (te) => (
                te.id !== 'add-task' &&
                  !te.hidden &&
                  (te.$width || (te.$width = te.width),
                  (te.width = te.$width * se)),
                te
              ),
            )
          );
        }
      }
      return s;
    }, [c, k, Y, f, a, F]),
    ke = y(
      (s) => {
        if (!V()) {
          const d = me.reduce(
            (h, z) => (
              s && z.$width && (z.$width = z.width),
              h + (z.hidden ? 0 : z.width)
            ),
            0,
          );
          d !== f && i(d);
        }
        pe(!0), pe(!1);
      },
      [V, me, f, i],
    ),
    Re = y(() => {
      k.filter((d) => d.flexgrow && !d.hidden).length === 1 &&
        k.forEach((d) => {
          d.$width && !d.flexgrow && !d.hidden && (d.width = d.$width);
        });
    }, []),
    Ae = y(
      (s) => {
        if (!t) {
          const d = Ie(s),
            h = Tt(s, 'data-col-id');
          !(h && k.find((se) => se.id == h))?.editor &&
            d &&
            l.exec('show-editor', { id: d });
        }
      },
      [l, t],
      // cols is defined later; relies on latest value at call time
    ),
    ve = y(() => {
      I.current = !1;
    }, []),
    Ne = y(
      (s) => {
        (I.current = !0), (B.current = s.touches[0].clientY + (G ?? 0));
      },
      [G],
    ),
    Te = y(
      (s) => {
        if (I.current) {
          const d = (B.current ?? 0) - s.touches[0].clientY;
          return l.exec('scroll-chart', { top: d }), s.preventDefault(), !1;
        }
      },
      [l],
    ),
    Ce = M(() => (Array.isArray(K) ? K.map((s) => s.id) : []), [K]);
  J(() => {
    const s = () => ve();
    return (
      window.addEventListener('touchend', s),
      () => window.removeEventListener('touchend', s)
    );
  }, [ve]);
  const be = y(() => {
    if (b.current && le !== null) {
      const s = b.current.querySelector('.wx-body');
      s && (s.style.top = -((G ?? 0) - (R ?? 0)) + 'px');
    }
    X.current && (X.current.scrollTop = 0);
  }, [le, G, R]);
  J(() => {
    b.current && be();
  }, [G, R, be]),
    J(() => {
      const s = b.current;
      if (!s) return;
      const d = s.querySelector('.wx-table-box .wx-body');
      if (!d || typeof ResizeObserver > 'u') return;
      const h = new ResizeObserver(() => {
        be();
      });
      return (
        h.observe(d),
        () => {
          h.disconnect();
        }
      );
    }, [me, ue, c, P, le, be]),
    J(() => {
      if (!_ || !D) return;
      const { id: s } = _,
        d = D.getState().focusCell;
      d &&
        d.row !== s &&
        b.current &&
        b.current.contains(document.activeElement) &&
        D.exec('focus-cell', {
          row: s,
          column: d.column,
        });
    }, [_, D]);
  const r = y(
      ({ id: s }) => {
        if (t) return !1;
        l.getTask(s).open && l.exec('open-task', { id: s, mode: !1 });
        const d = l.getState()._tasks.find((h) => h.id === s);
        if ((E(d || null), !d)) return !1;
      },
      [l, t],
    ),
    v = y(
      ({ id: s, top: d }) => {
        ce.current
          ? p({ ...ce.current, onMove: !1 })
          : l.exec('drag-task', {
              id: s,
              top: d + (R ?? 0),
              inProgress: !1,
            }),
          E(null);
      },
      [l, p, R],
    ),
    ne = y(
      ({ id: s, top: d, detail: h }) => {
        h && p({ ...h, onMove: !0 }),
          l.exec('drag-task', {
            id: s,
            top: d + (R ?? 0),
            inProgress: !0,
          });
      },
      [l, p, R],
    );
  J(() => {
    const s = b.current;
    return s
      ? St(s, {
          start: r,
          touchStart: ve,
          end: v,
          move: ne,
          getTask: l.getTask,
        }).destroy
      : void 0;
  }, [l, r, ve, v, ne]);
  const j = y(
      (s) => {
        const { key: d, isInput: h } = s;
        if (!h && (d === 'arrowup' || d === 'arrowdown'))
          return (s.eventSource = 'grid'), l.exec('hotkey', s), !1;
        if (d === 'enter') {
          const z = D?.getState().focusCell;
          if (z) {
            const { row: se, column: te } = z;
            te === 'add-task'
              ? H(se, 'add-task')
              : te === 'text' && H(se, 'open-task');
          }
        }
      },
      [l, H, D],
    ),
    U = ee(null),
    he = () => {
      U.current = {
        setTableAPI: w,
        handleHotkey: j,
        sortVal: u,
        api: l,
        adjustColumns: Re,
        setColumnWidth: ke,
        tasks: W,
        durationUnitVal: O,
        onTableAPIChange: S,
      };
    };
  he(),
    J(() => {
      he();
    }, [w, j, u, l, Re, ke, W, O, S]);
  const ge = y((s) => {
    w(s),
      s.intercept('hotkey', (d) => U.current.handleHotkey(d)),
      s.intercept('scroll', () => !1),
      s.intercept('select-row', () => !1),
      s.intercept('sort-rows', (d) => {
        const h = U.current.sortVal,
          { key: z, add: se } = d,
          te = h ? h.find((we) => we.key === z) : null;
        let fe = 'asc';
        return (
          te && (fe = !te || te.order === 'asc' ? 'desc' : 'asc'),
          l.exec('sort-tasks', {
            key: z,
            order: fe,
            add: se,
          }),
          !1
        );
      }),
      s.on('resize-column', () => {
        U.current.setColumnWidth(!0);
      }),
      s.on('hide-column', (d) => {
        d.mode || U.current.adjustColumns(), U.current.setColumnWidth();
      }),
      s.intercept('update-cell', (d) => {
        const { id: h, column: z, value: se } = d,
          te = U.current.tasks.find((fe) => fe.id === h);
        if (te) {
          const fe = { ...te };
          let we = se;
          we && !isNaN(we) && !(we instanceof Date) && (we *= 1),
            (fe[z] = we),
            et(fe, U.current.durationUnitVal, !0, z),
            l.exec('update-task', {
              id: h,
              task: fe,
            });
        }
        return !1;
      }),
      S && S(s);
  }, []);
  return /* @__PURE__ */ o('div', {
    className: 'wx-rHj6070p wx-table-container',
    style: { flex: `0 0 ${P}` },
    ref: X,
    children: /* @__PURE__ */ o('div', {
      ref: b,
      style: ue,
      className: 'wx-rHj6070p wx-table',
      onTouchStart: Ne,
      onTouchMove: Te,
      onClick: L,
      onDoubleClick: Ae,
      children: /* @__PURE__ */ o($t, {
        init: ge,
        sizes: {
          rowHeight: $,
          headerHeight: (ae ?? 0) - 1,
        },
        rowStyle: (s) =>
          s.$reorder ? 'wx-rHj6070p wx-reorder-task' : 'wx-rHj6070p',
        columnStyle: (s) =>
          `wx-rHj6070p wx-text-${s.align}${s.id === 'add-task' ? ' wx-action' : ''}`,
        data: le,
        columns: me,
        selectedRows: [...Ce],
        sortMarks: g,
      }),
    }),
  });
}
function At({ borders: e = '' }) {
  const t = ye(Le),
    n = q(t, 'cellWidth'),
    a = q(t, 'cellHeight'),
    c = ee(null),
    [C, S] = ie('#e4e4e4');
  J(() => {
    if (typeof getComputedStyle < 'u' && c.current) {
      const i = getComputedStyle(c.current).getPropertyValue(
        '--wx-gantt-border',
      );
      S(i ? i.substring(i.indexOf('#')) : '#1d1e261a');
    }
  }, []);
  const f = {
    width: '100%',
    height: '100%',
    background: n != null && a != null ? `url(${wt(n, a, C, e)})` : void 0,
    position: 'absolute',
  };
  return /* @__PURE__ */ o('div', { ref: c, style: f });
}
function Ht(e) {
  const {
      readonly: t,
      taskTemplate: n,
      useLink: a,
      useDrag: c,
      useProgress: C,
      barOnClick: S,
      barOnDoubleClick: f,
    } = e,
    i = ye(Le),
    [D, w] = _e(i, '_tasks'),
    [T, m] = _e(i, '_links'),
    l = q(i, 'area'),
    G = q(i, '_scales'),
    $ = q(i, 'taskTypes'),
    _ = q(i, 'baselines'),
    K = q(i, '_selected'),
    Q = q(i, '_scrollTask'),
    A = M(() => {
      if (!l || !Array.isArray(D)) return [];
      const r = l.start ?? 0,
        v = l.end ?? 0;
      return D.slice(r, v).map((ne) => ({ ...ne }));
    }, [w, l]),
    x = M(() => G.lengthUnitWidth, [G]),
    N = ee(!1),
    [u, O] = ie(void 0),
    [B, I] = ie(null),
    Z = ee(null),
    [E, W] = ie(void 0),
    H = ee(null),
    [L, b] = ie(0),
    X = ee(null),
    F = M(() => {
      const r = X.current;
      return !!(K.length && r && r.contains(document.activeElement));
    }, [K, X.current]),
    oe = M(() => F && K[K.length - 1]?.id, [F, K]);
  J(() => {
    if (Q && F && Q) {
      const { id: r } = Q,
        v = X.current?.querySelector(`.wx-bar[data-id='${r}']`);
      v && v.focus({ preventScroll: !0 });
    }
  }, [Q]),
    J(() => {
      const r = X.current;
      if (r && (b(r.offsetWidth || 0), typeof ResizeObserver < 'u')) {
        const v = new ResizeObserver((ne) => {
          ne[0] && b(ne[0].contentRect.width);
        });
        return v.observe(r), () => v.disconnect();
      }
    }, [X.current]);
  const de = y(() => {
      document.body.style.userSelect = 'none';
    }, []),
    pe = y(() => {
      document.body.style.userSelect = '';
    }, []),
    ce = y(
      (r, v, ne) => {
        if (
          (ne || (ne = i.getTask(He(r))),
          ne.type === 'milestone' || ne.type == 'summary')
        )
          return '';
        const j = r.getBoundingClientRect(),
          U = (v.clientX - j.left) / j.width;
        let he = 0.2 / (j.width > 200 ? j.width / 200 : 1);
        return U < he ? 'start' : U > 1 - he ? 'end' : '';
      },
      [i],
    ),
    p = y(
      (r, v) => {
        const { clientX: ne } = v,
          j = He(r),
          U = i.getTask(j),
          he = v.target.classList;
        if (!t) {
          if (he.contains('wx-progress-marker')) {
            const { progress: ge } = i.getTask(j);
            (Z.current = {
              id: j,
              x: ne,
              progress: ge,
              dx: 0,
              node: r,
              marker: v.target,
            }),
              v.target.classList.add('wx-progress-in-drag');
          } else {
            const ge = ce(r, v, U) || 'move';
            I({
              id: j,
              mode: ge,
              x: ne,
              dx: 0,
              l: U.$x,
              w: U.$w,
            });
          }
          de();
        }
      },
      [i, t, ce, de],
    ),
    R = y(
      (r) => {
        if (r.button !== 0) return;
        const v = Se(r);
        v && p(v, r);
      },
      [t, x, L, B, u],
    ),
    ae = y(
      (r) => {
        const v = Se(r);
        v &&
          (H.current = setTimeout(() => {
            W(!0), p(v, r.touches[0]);
          }, 300));
      },
      [t],
    ),
    re = y(() => {
      if (Z.current) {
        const { dx: r, id: v, marker: ne, value: j } = Z.current;
        (Z.current = null),
          typeof j < 'u' &&
            r &&
            i.exec('update-task', { id: v, task: { progress: j } }),
          ne.classList.remove('wx-progress-in-drag'),
          (N.current = !0),
          pe();
      } else if (B) {
        const { id: r, mode: v, dx: ne, l: j, w: U, start: he } = B;
        if ((I(null), he)) {
          const ge = Math.round(ne / x);
          if (!ge)
            i.exec('drag-task', {
              id: r,
              width: U,
              left: j,
              inProgress: !1,
            });
          else {
            let s = {},
              d = i.getTask(r);
            v == 'move'
              ? ((s.start = d.start), (s.end = d.end))
              : (s[v] = d[v]),
              i.exec('update-task', {
                id: r,
                task: s,
                diff: ge,
              });
          }
          N.current = !0;
        }
        pe();
      }
    }, [i, pe, B, x]),
    ue = y(
      (r, v) => {
        const { clientX: ne } = v;
        if (!t)
          if (Z.current) {
            const { node: j, x: U, id: he } = Z.current,
              ge = (Z.current.dx = ne - U),
              s = Math.round((ge / j.offsetWidth) * 100);
            let d = Z.current.progress + s;
            (Z.current.value = d = Math.min(Math.max(0, d), 100)),
              i.exec('update-task', {
                id: he,
                task: { progress: d },
                inProgress: !0,
              });
          } else if (B) {
            const { mode: j, l: U, w: he, x: ge, id: s, start: d } = B,
              h = ne - ge;
            if (
              (!d && Math.abs(h) < 20) ||
              (j === 'start' && he - h < x) ||
              (j === 'end' && he + h < x) ||
              (j == 'move' &&
                ((h < 0 && U + h < 0) || (h > 0 && U + he + h > L)))
            )
              return;
            const z = { ...B, dx: h };
            let se, te;
            j === 'start'
              ? ((se = U + h), (te = he - h))
              : j === 'end'
                ? ((se = U), (te = he + h))
                : j === 'move' && ((se = U + h), (te = he));
            let fe = {
              id: s,
              width: te,
              left: se,
              inProgress: !0,
            };
            i.exec('drag-task', fe);
            const we = i.getTask(s);
            if (
              !z.start &&
              ((j == 'move' && we.$x == U) || (j != 'move' && we.$w == he))
            ) {
              (N.current = !0), re();
              return;
            }
            (z.start = !0), I(z);
          } else {
            const j = Se(r);
            if (j) {
              const U = ce(j, v);
              j.style.cursor = U && !t ? 'col-resize' : 'pointer';
            }
          }
      },
      [i, t, B, x, L, ce],
    ),
    le = y(
      (r) => {
        ue(r, r);
      },
      [ue],
    ),
    k = y(
      (r) => {
        E
          ? (r.preventDefault(), ue(r, r.touches[0]))
          : H.current && (clearTimeout(H.current), (H.current = null));
      },
      [E, ue],
    ),
    P = y(() => {
      re();
    }, [re]),
    g = y(() => {
      W(null), H.current && (clearTimeout(H.current), (H.current = null)), re();
    }, [re]);
  J(
    () => (
      window.addEventListener('mouseup', P),
      () => {
        window.removeEventListener('mouseup', P);
      }
    ),
    [P],
  );
  const V = y(
      (r) => {
        if (!t) {
          const v = Ie(r.target);
          v &&
            !r.target.classList.contains('wx-link') &&
            i.exec('show-editor', { id: v });
        }
      },
      [i, t],
    ),
    Y = ['e2s', 's2s', 'e2e', 's2e'],
    me = y((r, v) => Y[(r ? 1 : 0) + (v ? 0 : 2)], []),
    ke = y(
      (r, v) => {
        const ne = u.id,
          j = u.start;
        return r === ne
          ? !0
          : !!T.find(
              (U) => U.target == r && U.source == ne && U.type === me(j, v),
            );
      },
      [u, m, me],
    ),
    Re = y(() => {
      u && O(null);
    }, [u]),
    Ae = y(
      (r) => {
        if (N.current) {
          N.current = !1;
          return;
        }
        const v = Ie(r.target);
        if (v) {
          const ne = r.target.classList;
          if (ne.contains('wx-link')) {
            const j = ne.contains('wx-left');
            if (!u) {
              O({ id: v, start: j });
              return;
            }
            u.id !== v &&
              !ke(v, j) &&
              i.exec('add-link', {
                link: {
                  source: u.id,
                  target: v,
                  type: me(u.start, j),
                },
              });
          } else
            i.exec('select-task', {
              id: v,
              toggle: r.ctrlKey || r.metaKey,
              range: r.shiftKey,
            });
        }
        Re();
      },
      [i, u, m],
    ),
    ve = y(
      (r) => ({
        left: `${r.$x}px`,
        top: `${r.$y}px`,
        width: `${r.$w}px`,
        height: `${r.$h}px`,
      }),
      [],
    ),
    Ne = y(
      (r) => ({
        left: `${r.$x_base}px`,
        top: `${r.$y_base}px`,
        width: `${r.$w_base}px`,
        height: `${r.$h_base}px`,
      }),
      [],
    ),
    Te = y(
      (r) => {
        if (E || H.current) return r.preventDefault(), !1;
      },
      [E],
    ),
    Ce = y(
      (r) => {
        let v = $.some((ne) => r === ne.id) ? r : 'task';
        return (
          v !== 'task' &&
            v !== 'milestone' &&
            v !== 'summary' &&
            (v = `task ${v}`),
          v
        );
      },
      [$],
    ),
    be = y(
      (r) => {
        i.exec(r.action, r.data);
      },
      [i],
    );
  return /* @__PURE__ */ o('div', {
    className: 'wx-GKbcLEGA wx-bars',
    style: { lineHeight: `${A.length ? A[0].$h : 0}px` },
    ref: X,
    onContextMenu: Te,
    onMouseDown: R,
    onMouseMove: le,
    onTouchStart: ae,
    onTouchMove: k,
    onTouchEnd: g,
    onClick: Ae,
    onDoubleClick: V,
    onDragStart: (r) => (r.preventDefault(), !1),
    children: A.map((r) => {
      if (r.$skip && r.$skip_baseline) return null;
      const v =
          `wx-bar wx-${Ce(r.type)}` +
          (E && B && r.id === B.id ? ' wx-touch' : '') +
          (u && u.id === r.id ? ' wx-selected' : '') +
          (r.$reorder ? ' wx-reorder-task' : ''),
        ne =
          'wx-link wx-left' +
          (u ? ' wx-visible' : '') +
          (!u || !ke(r.id, !0) ? ' wx-target' : '') +
          (u && u.id === r.id && u.start ? ' wx-selected' : ''),
        j =
          'wx-link wx-right' +
          (u ? ' wx-visible' : '') +
          (!u || !ke(r.id, !1) ? ' wx-target' : '') +
          (u && u.id === r.id && !u.start ? ' wx-selected' : '');
      return /* @__PURE__ */ xe(
        ct,
        {
          children: [
            !r.$skip &&
              /* @__PURE__ */ xe('div', {
                className: 'wx-GKbcLEGA ' + v,
                style: ve(r),
                'data-tooltip-id': r.id,
                'data-id': r.id,
                tabIndex: oe === r.id ? 0 : -1,
                onClick: (U) => S?.(U, r),
                onDoubleClick: (U) => f?.(U, r),
                children: [
                  !t && a
                    ? /* @__PURE__ */ o('div', {
                        className: 'wx-GKbcLEGA ' + ne,
                        children: /* @__PURE__ */ o('div', {
                          className: 'wx-GKbcLEGA wx-inner',
                        }),
                      })
                    : null,
                  r.type !== 'milestone'
                    ? /* @__PURE__ */ xe(Ge, {
                        children: [
                          r.progress && C
                            ? /* @__PURE__ */ o('div', {
                                className: 'wx-GKbcLEGA wx-progress-wrapper',
                                children: /* @__PURE__ */ o('div', {
                                  className: 'wx-GKbcLEGA wx-progress-percent',
                                  style: { width: `${r.progress}%` },
                                }),
                              })
                            : null,
                          !t && C
                            ? /* @__PURE__ */ o('div', {
                                className: 'wx-GKbcLEGA wx-progress-marker',
                                style: { left: `calc(${r.progress}% - 10px)` },
                                children: r.progress,
                              })
                            : null,
                          n
                            ? /* @__PURE__ */ o(n, {
                                data: r,
                                api: i,
                                onAction: be,
                              })
                            : /* @__PURE__ */ o('div', {
                                className: 'wx-GKbcLEGA wx-content',
                                children: r.text || '',
                              }),
                        ],
                      })
                    : /* @__PURE__ */ xe(Ge, {
                        children: [
                          /* @__PURE__ */ o('div', {
                            className: 'wx-GKbcLEGA wx-content',
                          }),
                          n
                            ? /* @__PURE__ */ o(n, {
                                data: r,
                                api: i,
                                onAction: be,
                              })
                            : /* @__PURE__ */ o('div', {
                                className: 'wx-GKbcLEGA wx-text-out',
                                children: r.text,
                              }),
                        ],
                      }),
                  !t && a
                    ? /* @__PURE__ */ o('div', {
                        className: 'wx-GKbcLEGA ' + j,
                        children: /* @__PURE__ */ o('div', {
                          className: 'wx-GKbcLEGA wx-inner',
                        }),
                      })
                    : null,
                ],
              }),
            _ && !r.$skip_baseline
              ? /* @__PURE__ */ o('div', {
                  className:
                    'wx-GKbcLEGA wx-baseline' +
                    (r.type === 'milestone' ? ' wx-milestone' : ''),
                  style: Ne(r),
                })
              : null,
          ],
        },
        r.id,
      );
    }),
  });
}
function Gt() {
  const e = ye(Le),
    t = q(e, '_links');
  return /* @__PURE__ */ o('svg', {
    className: 'wx-dkx3NwEn wx-links',
    children: (t || []).map((n) =>
      /* @__PURE__ */ o(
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
function zt(e) {
  const { highlightTime: t } = e,
    n = ye(Le),
    a = q(n, '_scales'),
    c = {
      width: `${(a && a.width) != null ? a.width : 0}px`,
    };
  return /* @__PURE__ */ o('div', {
    className: 'wx-ZkvhDKir wx-scale',
    style: c,
    children: (a?.rows || []).map((C, S) =>
      /* @__PURE__ */ o(
        'div',
        {
          className: 'wx-ZkvhDKir wx-row',
          style: { height: `${C.height}px` },
          children: (C.cells || []).map((f, i) => {
            const D = t ? t(f.date, f.unit) : '',
              w = ['wx-cell', f.css, D].filter(Boolean).join(' ');
            return /* @__PURE__ */ o(
              'div',
              {
                className: 'wx-ZkvhDKir ' + w,
                style: { width: `${f.width}px` },
                children: f.value,
              },
              i,
            );
          }),
        },
        S,
      ),
    ),
  });
}
function It(e) {
  const {
      readonly: t,
      useLink: n,
      useDrag: a,
      useProgress: c,
      barOnClick: C,
      barOnDoubleClick: S,
      fullWidth: f,
      fullHeight: i,
      taskTemplate: D,
      cellBorders: w,
      highlightTime: T,
    } = e,
    m = ye(Le),
    [l, G] = _e(m, '_selected'),
    $ = q(m, 'scrollLeft'),
    _ = q(m, 'scrollTop'),
    K = q(m, 'cellHeight'),
    Q = q(m, 'cellWidth'),
    A = q(m, '_scales'),
    x = q(m, '_markers'),
    N = q(m, '_scrollTask'),
    u = q(m, 'zoom'),
    [O, B] = ie(),
    I = ee(null),
    Z = 1 + (A?.rows?.length || 0),
    E = M(() => {
      const p = [];
      return (
        l &&
          l.length &&
          K &&
          l.forEach((R) => {
            p.push({ height: `${K}px`, top: `${R.$y - 3}px` });
          }),
        p
      );
    }, [G, K]),
    W = M(() => Math.max(O || 0, i), [O, i]);
  J(() => {
    const p = I.current;
    p && typeof _ == 'number' && (p.scrollTop = _);
  }, [_]);
  const H = () => {
    L();
  };
  function L(p) {
    const R = I.current;
    if (!R) return;
    const ae = {};
    (ae.left = R.scrollLeft), m.exec('scroll-chart', ae);
  }
  function b() {
    const p = I.current,
      ae = Math.ceil((O || 0) / (K || 1)) + 1,
      re = Math.floor(((p && p.scrollTop) || 0) / (K || 1)),
      ue = Math.max(0, re - Z),
      le = re + ae + Z,
      k = ue * (K || 0);
    m.exec('render-data', {
      start: ue,
      end: le,
      from: k,
    });
  }
  J(() => {
    b();
  }, [O, _, $]);
  const X = y(
    (p) => {
      if (!p) return;
      const { id: R, mode: ae } = p;
      if (ae.toString().indexOf('x') < 0) return;
      const re = I.current;
      if (!re) return;
      const { clientWidth: ue } = re,
        le = m.getTask(R);
      if (le.$x + le.$w < re.scrollLeft)
        m.exec('scroll-chart', { left: le.$x - (Q || 0) }),
          (re.scrollLeft = le.$x - (Q || 0));
      else if (le.$x >= ue + re.scrollLeft) {
        const k = ue < le.$w ? Q || 0 : le.$w;
        m.exec('scroll-chart', { left: le.$x - ue + k }),
          (re.scrollLeft = le.$x - ue + k);
      }
    },
    [m, Q, $],
  );
  J(() => {
    X(N);
  }, [N]);
  function F(p) {
    if (u && (p.ctrlKey || p.metaKey)) {
      p.preventDefault();
      const R = I.current,
        ae = -Math.sign(p.deltaY),
        re = p.clientX - (R ? R.getBoundingClientRect().left : 0);
      m.exec('zoom-scale', {
        dir: ae,
        offset: re,
      });
    }
  }
  function oe(p) {
    const R = T(p.date, p.unit);
    return R
      ? {
          css: R,
          width: p.width,
        }
      : null;
  }
  const de = M(
      () =>
        A && (A.minUnit === 'hour' || A.minUnit === 'day') && T
          ? A.rows[A.rows.length - 1].cells.map(oe)
          : null,
      [A, T],
    ),
    pe = y(
      (p) => {
        (p.eventSource = 'chart'), m.exec('hotkey', p);
      },
      [m],
    );
  J(() => {
    const p = I.current;
    if (!p) return;
    const R = () => B(p.clientHeight);
    R();
    const ae = new ResizeObserver(() => R());
    return (
      ae.observe(p),
      () => {
        ae.disconnect();
      }
    );
  }, [I.current]);
  const ce = ee(null);
  return (
    J(() => {
      const p = I.current;
      if (p && !ce.current)
        return (
          (ce.current = st(p, {
            keys: {
              arrowup: !0,
              arrowdown: !0,
            },
            exec: (R) => pe(R),
          })),
          () => {
            ce.current?.destroy(), (ce.current = null);
          }
        );
    }, []),
    J(() => {
      const p = I.current;
      if (!p) return;
      const R = F;
      return (
        p.addEventListener('wheel', R),
        () => {
          p.removeEventListener('wheel', R);
        }
      );
    }, [F]),
    /* @__PURE__ */ xe('div', {
      className: 'wx-mR7v2Xag wx-chart',
      tabIndex: -1,
      ref: I,
      onScroll: H,
      children: [
        /* @__PURE__ */ o(zt, { highlightTime: T, scales: A }),
        x && x.length
          ? /* @__PURE__ */ o('div', {
              className: 'wx-mR7v2Xag wx-markers',
              style: { height: `${W}px` },
              children: x.map((p, R) =>
                /* @__PURE__ */ o(
                  'div',
                  {
                    className: `wx-mR7v2Xag wx-marker ${p.css || 'wx-default'}`,
                    style: { left: `${p.left}px` },
                    children: /* @__PURE__ */ o('div', {
                      className: 'wx-mR7v2Xag wx-content',
                      children: p.text,
                    }),
                  },
                  R,
                ),
              ),
            })
          : null,
        /* @__PURE__ */ xe('div', {
          className: 'wx-mR7v2Xag wx-area',
          style: { width: `${f}px`, height: `${W}px` },
          children: [
            de
              ? /* @__PURE__ */ o('div', {
                  className: 'wx-mR7v2Xag wx-gantt-holidays',
                  style: { height: '100%' },
                  children: de.map((p, R) =>
                    p
                      ? /* @__PURE__ */ o(
                          'div',
                          {
                            className: 'wx-mR7v2Xag ' + p.css,
                            style: {
                              width: `${p.width}px`,
                              left: `${R * p.width}px`,
                            },
                          },
                          R,
                        )
                      : null,
                  ),
                })
              : null,
            /* @__PURE__ */ o(At, { borders: w }),
            l && l.length
              ? l.map((p, R) =>
                  p.$y
                    ? /* @__PURE__ */ o(
                        'div',
                        {
                          className: 'wx-mR7v2Xag wx-selected',
                          'data-id': p.id,
                          style: E[R],
                        },
                        p.id,
                      )
                    : null,
                )
              : null,
            /* @__PURE__ */ o(Gt, {}),
            /* @__PURE__ */ o(Ht, {
              readonly: t,
              taskTemplate: D,
              useLink: n,
              useDrag: a,
              useProgress: c,
              barOnClick: C,
              barOnDoubleClick: S,
            }),
          ],
        }),
      ],
    })
  );
}
function Wt(e) {
  const {
      position: t = 'after',
      size: n = 4,
      dir: a = 'x',
      minValue: c = 0,
      maxValue: C = 0,
      onMove: S,
      onDisplayChange: f,
      compactMode: i,
    } = e,
    [D, w] = ze(e.value ?? 0),
    [T, m] = ze(e.display ?? 'all');
  function l(E) {
    let W = 0;
    t == 'center' ? (W = n / 2) : t == 'before' && (W = n);
    const H = {
      size: [n + 'px', 'auto'],
      p: [E - W + 'px', '0px'],
      p2: ['auto', '0px'],
    };
    if (a != 'x') for (let L in H) H[L] = H[L].reverse();
    return H;
  }
  const [G, $] = ie(!1),
    _ = ee(0),
    K = ee();
  function Q(E) {
    return a == 'x' ? E.clientX : E.clientY;
  }
  const A = y((E) => {
      const W = K.current + Q(E) - _.current;
      (!c || c <= W) && (!C || C >= W) && (w(W), S(W));
    }, []),
    x = y(() => {
      (document.body.style.cursor = ''),
        (document.body.style.userSelect = ''),
        $(!1),
        window.removeEventListener('mousemove', A),
        window.removeEventListener('mouseup', x);
    }, [A]),
    N = M(
      () => (T !== 'all' ? 'auto' : a == 'x' ? 'ew-resize' : 'ns-resize'),
      [T, a],
    ),
    u = y(
      (E) => {
        (_.current = Q(E)),
          (K.current = D),
          $(!0),
          (document.body.style.cursor = N),
          (document.body.style.userSelect = 'none'),
          window.addEventListener('mousemove', A),
          window.addEventListener('mouseup', x);
      },
      [N, A, x, D],
    );
  function O() {
    let E;
    i
      ? (E = T === 'chart' ? 'grid' : 'chart')
      : (E = T === 'all' ? 'chart' : 'all'),
      m(E),
      f(E);
  }
  function B() {
    let E;
    i
      ? (E = T === 'grid' ? 'chart' : 'grid')
      : (E = T === 'all' ? 'grid' : 'all'),
      m(E),
      f(E);
  }
  const I = M(() => l(D), [D, t, n, a]),
    Z = [
      'wx-resizer',
      `wx-resizer-${a}`,
      `wx-resizer-display-${T}`,
      G ? 'wx-resizer-active' : '',
    ]
      .filter(Boolean)
      .join(' ');
  return /* @__PURE__ */ xe('div', {
    className: 'wx-pFykzMlT ' + Z,
    onMouseDown: u,
    style: { width: I.size[0], height: I.size[1], cursor: N },
    children: [
      /* @__PURE__ */ xe('div', {
        className: 'wx-pFykzMlT wx-button-expand-box',
        children: [
          /* @__PURE__ */ o('div', {
            className:
              'wx-pFykzMlT wx-button-expand-content wx-button-expand-left',
            children: /* @__PURE__ */ o('i', {
              className: 'wx-pFykzMlT wxi-menu-left',
              onClick: O,
            }),
          }),
          /* @__PURE__ */ o('div', {
            className:
              'wx-pFykzMlT wx-button-expand-content wx-button-expand-right',
            children: /* @__PURE__ */ o('i', {
              className: 'wx-pFykzMlT wxi-menu-right',
              onClick: B,
            }),
          }),
        ],
      }),
      /* @__PURE__ */ o('div', { className: 'wx-pFykzMlT wx-resizer-line' }),
    ],
  });
}
const _t = 650;
function ot(e) {
  let t;
  function n() {
    (t = new ResizeObserver((c) => {
      for (let C of c)
        if (C.target === document.body) {
          let S = C.contentRect.width <= _t;
          e(S);
        }
    })),
      t.observe(document.body);
  }
  function a() {
    t && (t.disconnect(), (t = null));
  }
  return {
    observe: n,
    disconnect: a,
  };
}
function Pt(e) {
  const {
      taskTemplate: t,
      readonly: n,
      useLink: a,
      useDrag: c,
      useProgress: C,
      barOnClick: S,
      barOnDoubleClick: f,
      cellBorders: i,
      highlightTime: D,
      onTableAPIChange: w,
    } = e,
    T = ye(Le),
    m = q(T, '_tasks'),
    l = q(T, '_scales'),
    G = q(T, 'cellHeight'),
    $ = q(T, 'columns'),
    _ = q(T, '_scrollTask'),
    [K, Q] = ie(!1);
  let [A, x] = ie(0);
  const [N, u] = ie(void 0),
    [O, B] = ie(void 0),
    [I, Z] = ie(void 0),
    [E, W] = ie('all'),
    H = ee(null),
    L = y(
      (g) => {
        Q(
          (V) => (
            g !== V &&
              (g
                ? ((H.current = E), E === 'all' && W('grid'))
                : (!H.current || H.current === 'all') && W('all')),
            g
          ),
        );
      },
      [E],
    );
  J(() => {
    const g = ot(L);
    return (
      g.observe(),
      () => {
        g.disconnect();
      }
    );
  }, [L]);
  const b = M(() => {
    let g;
    return (
      $.every((V) => V.width && !V.flexgrow)
        ? (g = $.reduce((V, Y) => V + parseInt(Y.width), 0))
        : K && E === 'chart'
          ? (g = parseInt($.find((V) => V.id === 'action')?.width) || 50)
          : (g = 440),
      (A = g),
      g
    );
  }, [$, K, E]);
  J(() => {
    x(b);
  }, [b]);
  const X = M(() => (N ?? 0) - (I ?? 0), [N, I]),
    F = M(() => l.width, [l]),
    oe = M(() => m.length * G, [m, G]),
    de = M(() => l.height + oe + X, [l, oe, X]),
    pe = M(() => A + F, [A, F]),
    ce = ee(null),
    p = y(() => {
      Promise.resolve().then(() => {
        if ((N ?? 0) > (pe ?? 0)) {
          const g = (N ?? 0) - A;
          T.exec('expand-scale', { minWidth: g });
        }
      });
    }, [N, pe, A, T]);
  J(() => {
    let g;
    return (
      ce.current && ((g = new ResizeObserver(p)), g.observe(ce.current)),
      () => {
        g && g.disconnect();
      }
    );
  }, [ce.current, p]);
  const R = ee(null),
    ae = ee(null),
    re = y(() => {
      const g = R.current;
      g &&
        T.exec('scroll-chart', {
          top: g.scrollTop,
        });
    }, [T]),
    ue = ee({
      rTasks: [],
      rScales: { height: 0 },
      rCellHeight: 0,
      scrollSize: 0,
      ganttDiv: null,
      ganttHeight: 0,
    });
  J(() => {
    ue.current = {
      rTasks: m,
      rScales: l,
      rCellHeight: G,
      scrollSize: X,
      ganttDiv: R.current,
      ganttHeight: O ?? 0,
    };
  }, [m, l, G, X, O]);
  const le = y(
    (g) => {
      if (!g) return;
      const {
        rTasks: V,
        rScales: Y,
        rCellHeight: me,
        scrollSize: ke,
        ganttDiv: Re,
        ganttHeight: Ae,
      } = ue.current;
      if (!Re) return;
      const { id: ve } = g,
        Ne = V.findIndex((Te) => Te.id === ve);
      if (Ne > -1) {
        const Te = Ae - Y.height,
          Ce = Ne * me,
          be = Re.scrollTop;
        let r = null;
        Ce < be ? (r = Ce) : Ce + me > be + Te && (r = Ce - Te + me + ke),
          r !== null &&
            (T.exec('scroll-chart', { top: Math.max(r, 0) }),
            (R.current.scrollTop = Math.max(r, 0)));
      }
    },
    [T],
  );
  J(() => {
    le(_);
  }, [_]),
    J(() => {
      const g = R.current;
      if (!g) return;
      const V = () => {
        B(g.offsetHeight), u(g.offsetWidth);
      };
      V();
      const Y = new ResizeObserver(V);
      return Y.observe(g), () => Y.disconnect();
    }, [R.current]),
    J(() => {
      const g = ae.current;
      if (!g) return;
      const V = () => {
        Z(g.offsetWidth);
      };
      V();
      const Y = new ResizeObserver(V);
      return Y.observe(g), () => Y.disconnect();
    }, [ae.current]);
  const k = ee(null),
    P = ee(null);
  return (
    J(() => {
      if (P.current) return;
      const g = k.current;
      if (g)
        return (
          (P.current = st(g, {
            keys: {
              'ctrl+c': !0,
              'ctrl+v': !0,
              'ctrl+x': !0,
              'ctrl+d': !0,
              backspace: !0,
            },
            exec: (V) => {
              V.isInput || T.exec('hotkey', V);
            },
          })),
          () => {
            P.current?.destroy(), (P.current = null);
          }
        );
    }, []),
    /* @__PURE__ */ o('div', {
      className: 'wx-jlbQoHOz wx-gantt',
      ref: R,
      onScroll: re,
      children: /* @__PURE__ */ o('div', {
        className: 'wx-jlbQoHOz wx-pseudo-rows',
        style: { height: de, width: '100%' },
        ref: ae,
        children: /* @__PURE__ */ o('div', {
          className: 'wx-jlbQoHOz wx-stuck',
          style: {
            height: O,
            width: I,
          },
          children: /* @__PURE__ */ xe('div', {
            tabIndex: 0,
            className: 'wx-jlbQoHOz wx-layout',
            ref: k,
            children: [
              $.length
                ? /* @__PURE__ */ xe(Ge, {
                    children: [
                      /* @__PURE__ */ o(Dt, {
                        display: E,
                        compactMode: K,
                        columnWidth: b,
                        width: A,
                        readonly: n,
                        fullHeight: oe,
                        onTableAPIChange: w,
                      }),
                      /* @__PURE__ */ o(Wt, {
                        value: A,
                        display: E,
                        compactMode: K,
                        minValue: '50',
                        maxValue: '800',
                        onMove: (g) => x(g),
                        onDisplayChange: (g) => W(g),
                      }),
                    ],
                  })
                : null,
              /* @__PURE__ */ o('div', {
                className: 'wx-jlbQoHOz wx-content',
                ref: ce,
                children: /* @__PURE__ */ o(It, {
                  readonly: n,
                  useDrag: c,
                  useLink: a,
                  useProgress: C,
                  barOnClick: S,
                  barOnDoubleClick: f,
                  fullWidth: F,
                  fullHeight: oe,
                  taskTemplate: t,
                  cellBorders: i,
                  highlightTime: D,
                }),
              }),
            ],
          }),
        }),
      }),
    })
  );
}
const Kt = (e) =>
    e
      .split('-')
      .map((t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : ''))
      .join(''),
  Ot = [
    { unit: 'month', step: 1, format: 'MMMM yyy' },
    { unit: 'day', step: 1, format: 'd' },
  ],
  un = Ue(function (
    {
      taskTemplate: t = null,
      markers: n = [],
      taskTypes: a = yt,
      tasks: c = [],
      selected: C = [],
      activeTask: S = null,
      links: f = [],
      scales: i = Ot,
      columns: D = kt,
      start: w = null,
      end: T = null,
      lengthUnit: m = 'day',
      durationUnit: l = 'day',
      cellWidth: G = 100,
      cellHeight: $ = 38,
      scaleHeight: _ = 36,
      readonly: K = !1,
      cellBorders: Q = 'full',
      zoom: A = !1,
      baselines: x = !1,
      highlightTime: N = null,
      init: u = null,
      autoScale: O = !0,
      unscheduledTasks: B = !1,
      useLink: I = !0,
      // 添加的控制参数
      useDrag: Z = !0,
      // 添加是否支持拖动参数
      useProgress: E = !0,
      barOnClick: W = null,
      barOnDoubleClick: H = null,
      ...L
    },
    b,
  ) {
    const X = ee();
    X.current = L;
    const F = M(() => new gt(vt), []),
      oe = M(() => F.in, [F]),
      de = ee(null);
    de.current === null &&
      ((de.current = new pt((re, ue) => {
        const le = 'on' + Kt(re);
        X.current && X.current[le] && X.current[le](ue);
      })),
      oe.setNext(de.current));
    const [pe, ce] = ie(null),
      p = ee(null);
    p.current = pe;
    const R = M(
      () => ({
        getState: F.getState.bind(F),
        getReactiveState: F.getReactive.bind(F),
        getStores: () => ({ data: F }),
        exec: oe.exec,
        setNext: (re) => ((de.current = de.current.setNext(re)), de.current),
        intercept: oe.intercept.bind(oe),
        on: oe.on.bind(oe),
        detach: oe.detach.bind(oe),
        getTask: F.getTask.bind(F),
        serialize: F.serialize.bind(F),
        getTable: (re) =>
          re
            ? new Promise((ue) => setTimeout(() => ue(p.current), 1))
            : p.current,
      }),
      [F, oe],
    );
    Ze(
      b,
      () => ({
        ...R,
      }),
      [R],
    );
    const ae = ee(0);
    return (
      J(() => {
        ae.current
          ? F.init({
              tasks: c,
              links: f,
              start: w,
              columns: D,
              end: T,
              lengthUnit: m,
              cellWidth: G,
              cellHeight: $,
              scaleHeight: _,
              scales: i,
              taskTypes: a,
              zoom: A,
              selected: C,
              activeTask: S,
              baselines: x,
              autoScale: O,
              unscheduledTasks: B,
              markers: n,
              durationUnit: l,
            })
          : u && u(R),
          ae.current++;
      }, [c, f, w, D, T, m, G, $, _, i, a, A, C, S, x, O, B, n, l]),
      ae.current === 0 &&
        F.init({
          tasks: c,
          links: f,
          start: w,
          columns: D,
          end: T,
          lengthUnit: m,
          cellWidth: G,
          cellHeight: $,
          scaleHeight: _,
          scales: i,
          taskTypes: a,
          zoom: A,
          selected: C,
          activeTask: S,
          baselines: x,
          autoScale: O,
          unscheduledTasks: B,
          markers: n,
          durationUnit: l,
        }),
      /* @__PURE__ */ o(Je, {
        words: We,
        optional: !0,
        children: /* @__PURE__ */ o(Le.Provider, {
          value: R,
          children: /* @__PURE__ */ o(Pt, {
            taskTemplate: t,
            readonly: K,
            useDrag: Z,
            useLink: I,
            useProgress: E,
            barOnClick: W,
            barOnDoubleClick: H,
            cellBorders: Q,
            highlightTime: N,
            onTableAPIChange: ce,
          }),
        }),
      })
    );
  });
function Ft({ appearance: e = 'primary', icon: t = '', onClick: n }) {
  return /* @__PURE__ */ o('button', {
    className: `wx-TyZ1fHBj wx-button ${e}`,
    onClick: n,
    children: t
      ? /* @__PURE__ */ o('i', { className: `wx-TyZ1fHBj wx-button-icon ${t}` })
      : null,
  });
}
class Vt {
  constructor() {
    this.store = /* @__PURE__ */ new Map();
  }
  limit(t) {
    this._scope = t;
  }
  isActive() {
    return !this._scope || this._scope();
  }
  add(t, n) {
    this.store.set(t.toLowerCase().replace(/[ ]/g, ''), n);
  }
}
const Ee = [],
  jt = {
    subscribe: (e) => {
      Bt();
      const t = new Vt();
      return (
        Ee.push(t),
        e(t),
        () => {
          const n = Ee.findIndex((a) => a === t);
          n >= 0 && Ee.splice(n, 1);
        }
      );
    },
  };
var Qe = !1;
function Bt() {
  Qe ||
    ((Qe = !0),
    document.addEventListener('keydown', (e) => {
      if (
        Ee.length &&
        (e.ctrlKey ||
          e.altKey ||
          e.metaKey ||
          e.shiftKey ||
          e.key.length > 1 ||
          e.key === ' ')
      ) {
        const t = [];
        e.ctrlKey && t.push('ctrl'),
          e.altKey && t.push('alt'),
          e.metaKey && t.push('meta'),
          e.shiftKey && t.push('shift');
        let n = e.key.toLocaleLowerCase();
        e.key === ' ' && (n = 'space'), t.push(n);
        const a = t.join('+');
        for (let c = Ee.length - 1; c >= 0; c--) {
          const C = Ee[c],
            S = C.store.get(a) || C.store.get(n),
            f = e.target.tagName;
          if (S && f !== 'INPUT' && f !== 'TEXTAREA' && C.isActive()) {
            S(e), e.preventDefault();
            return;
          }
        }
      }
    }));
}
function dn({ hotkey: e = null, children: t }) {
  const n = ee(null),
    [a, c] = ie(!1),
    C = ee(a);
  J(() => {
    C.current = a;
  }, [a]);
  const S = ee(() => {
    const f = n.current,
      i = !C.current;
    i && f ? f.requestFullscreen() : C.current && document.exitFullscreen(),
      c(i);
  });
  return (
    J(() => {
      e && jt.subscribe((f) => f.add(e, S.current));
    }, []),
    J(() => {
      const f = () => {
        c(document.fullscreenElement === n.current);
      };
      return (
        document.addEventListener('fullscreenchange', f),
        () => {
          document.removeEventListener('fullscreenchange', f);
        }
      );
    }, []),
    /* @__PURE__ */ xe('div', {
      tabIndex: 0,
      className: 'wx-KG2RkQhB wx-fullscreen',
      ref: n,
      children: [
        t,
        /* @__PURE__ */ o('div', {
          className: 'wx-KG2RkQhB wx-fullscreen-icon',
          children: /* @__PURE__ */ o(Ft, {
            appearance: 'transparent',
            icon: `wxi-${a ? 'collapse' : 'expand'}`,
            onClick: () => S.current(),
          }),
        }),
      ],
    })
  );
}
function fn({ api: e = null, items: t = [...Ve] }) {
  const n = ye($e.i18n),
    a = M(() => n || Pe(We), [n]),
    c = M(() => a.getGroup('gantt'), [a]),
    C = Me(e, '_selected'),
    S = Me(e, '_tasks'),
    f = M(
      () =>
        t.map((D) => {
          let w = { ...D, disabled: !1 };
          return (
            (w.handler = nt(Ve, w.id)
              ? (T) => tt(e, T.id, null, c)
              : w.handler),
            w.text && (w.text = c(w.text)),
            w.menuText && (w.menuText = c(w.menuText)),
            w
          );
        }),
      [t, e, c],
    ),
    i = M(
      () =>
        e && C?.length
          ? f.map((D) => {
              if (!D.check) return D;
              const w = C.some((T) => !D.check(T, S));
              return { ...D, disabled: w };
            })
          : [{ ...f[0], disabled: !1 }],
      [e, C, S, f],
    );
  return n
    ? /* @__PURE__ */ o(Be, { items: i })
    : /* @__PURE__ */ o($e.i18n.Provider, {
        value: a,
        children: /* @__PURE__ */ o(Be, { items: i }),
      });
}
const hn = Ue(function (
  {
    options: t,
    api: n = null,
    resolver: a = null,
    filter: c = null,
    at: C = 'point',
    children: S,
    onClick: f,
    css: i,
  },
  D,
) {
  const w = M(() => t ?? [...je], [t]),
    [T] = ze(w),
    m = ee(null),
    l = ee(null),
    G = ye($e.i18n),
    $ = M(() => G || Pe({ ...We, ...rt }), [G]),
    _ = M(() => $.getGroup('gantt'), [$]),
    K = Me(n, 'taskTypes'),
    Q = Me(n, '_tasks'),
    A = Me(n, 'selected'),
    x = Me(n, '_selected');
  J(() => {
    n &&
      (n.on('scroll-chart', () => {
        m.current && m.current.show && m.current.show();
      }),
      n.on('drag-task', () => {
        m.current && m.current.show && m.current.show();
      }));
  }, [n]);
  function N(L) {
    return L.map(
      (b) => (
        (b = { ...b }),
        b.text && (b.text = _(b.text)),
        b.subtext && (b.subtext = _(b.subtext)),
        b.data && (b.data = N(b.data)),
        b
      ),
    );
  }
  function u() {
    const L = T.find((b) => b.id === 'convert-task');
    return (
      L &&
        ((L.data = []),
        (K || []).forEach((b) => {
          L.data.push(L.dataFactory(b));
        })),
      N(T)
    );
  }
  const O = M(() => (n ? u() : null), [n, T, K, _]),
    B = M(() => (x && x.length ? x : []), [x]),
    I = y(
      (L, b) => {
        let X = L ? n?.getTask(L) : null;
        if (a) {
          const F = a(L, b);
          X = F === !0 ? X : F;
        }
        return (
          X &&
            ((l.current = X.id),
            (!Array.isArray(A) || !A.includes(X.id)) &&
              n &&
              n.exec &&
              n.exec('select-task', { id: X.id })),
          X
        );
      },
      [n, a, A],
    ),
    Z = y(
      (L) => {
        const b = L.action;
        b && (nt(je, b.id) && tt(n, b.id, l.current, _), f && f(L));
      },
      [n, _, f],
    ),
    E = y(
      (L, b) => {
        const X = B.length ? B : b ? [b] : [];
        let F = c ? c(L, b) : !0;
        if (L.check && F) {
          const oe = X.some((de) => !L.check(de, Q));
          L.css = oe ? 'wx-disabled' : '';
        }
        return F;
      },
      [c, B, Q],
    );
  Ze(D, () => ({
    show: (L, b) => {
      m.current && m.current.show && m.current.show(L, b);
    },
  }));
  const W = y((L) => {
      m.current && m.current.show && m.current.show(L);
    }, []),
    H = /* @__PURE__ */ xe(Ge, {
      children: [
        /* @__PURE__ */ o(Rt, {
          filter: E,
          options: O,
          dataKey: 'id',
          resolver: I,
          onClick: Z,
          at: C,
          ref: m,
          css: i,
        }),
        /* @__PURE__ */ o('span', {
          onContextMenu: W,
          'data-menu-ignore': 'true',
          children: typeof S == 'function' ? S() : S,
        }),
      ],
    });
  if (!G && $e.i18n?.Provider) {
    const L = $e.i18n.Provider;
    return /* @__PURE__ */ o(L, { value: $, children: H });
  }
  return H;
});
function Xt({ api: e, autoSave: t, onLinksChange: n }) {
  const c = ye($e.i18n).getGroup('gantt'),
    C = q(e, 'activeTask'),
    S = q(e, '_links'),
    [f, i] = ie();
  function D() {
    if (C) {
      const l = S.filter(($) => $.target == C).map(($) => ({
          link: $,
          task: e.getTask($.source),
        })),
        G = S.filter(($) => $.source == C).map(($) => ({
          link: $,
          task: e.getTask($.target),
        }));
      return [
        { title: c('Predecessors'), data: l },
        { title: c('Successors'), data: G },
      ];
    }
  }
  J(() => {
    i(D());
  }, [C, S]);
  const w = M(
    () => [
      { id: 'e2s', label: c('End-to-start') },
      { id: 's2s', label: c('Start-to-start') },
      { id: 'e2e', label: c('End-to-end') },
      { id: 's2e', label: c('Start-to-end') },
    ],
    [c],
  );
  function T(l) {
    t
      ? e.exec('delete-link', { id: l })
      : (i((G) =>
          (G || []).map(($) => ({
            ...$,
            data: $.data.filter((_) => _.link.id !== l),
          })),
        ),
        n &&
          n({
            id: l,
            action: 'delete-link',
            data: { id: l },
          }));
  }
  function m(l, G) {
    const $ = l.value;
    t
      ? e.exec('update-link', {
          id: G,
          link: { type: $ },
        })
      : (i((_) =>
          (_ || []).map((K) => ({
            ...K,
            data: K.data.map((Q) =>
              Q.link.id === G ? { ...Q, link: { ...Q.link, type: $ } } : Q,
            ),
          })),
        ),
        n &&
          n({
            id: G,
            action: 'update-link',
            data: {
              id: G,
              link: { type: $ },
            },
          }));
  }
  return /* @__PURE__ */ o(Ge, {
    children: (f || []).map((l, G) =>
      l.data.length
        ? /* @__PURE__ */ o(
            'div',
            {
              className: 'wx-j93aYGQf wx-links',
              children: /* @__PURE__ */ o(it, {
                label: l.title,
                position: 'top',
                children: /* @__PURE__ */ o('table', {
                  children: /* @__PURE__ */ o('tbody', {
                    children: l.data.map(($) =>
                      /* @__PURE__ */ xe(
                        'tr',
                        {
                          children: [
                            /* @__PURE__ */ o('td', {
                              className: 'wx-j93aYGQf wx-cell',
                              children: /* @__PURE__ */ o('div', {
                                className: 'wx-j93aYGQf wx-task-name',
                                children: $.task.text || '',
                              }),
                            }),
                            /* @__PURE__ */ o('td', {
                              className: 'wx-j93aYGQf wx-cell',
                              children: /* @__PURE__ */ o('div', {
                                className: 'wx-j93aYGQf wx-wrapper',
                                children: /* @__PURE__ */ o(at, {
                                  value: $.link.type,
                                  placeholder: c('Select link type'),
                                  options: w,
                                  onChange: (_) => m(_, $.link.id),
                                  children: ({ option: _ }) => _.label,
                                }),
                              }),
                            }),
                            /* @__PURE__ */ o('td', {
                              className: 'wx-j93aYGQf wx-cell',
                              children: /* @__PURE__ */ o('i', {
                                className:
                                  'wx-j93aYGQf wxi-delete wx-delete-icon',
                                onClick: () => T($.link.id),
                                role: 'button',
                              }),
                            }),
                          ],
                        },
                        $.link.id,
                      ),
                    ),
                  }),
                }),
              }),
            },
            G,
          )
        : null,
    ),
  });
}
function Yt(e) {
  const { value: t, time: n, format: a, onchange: c, onChange: C, ...S } = e,
    f = C ?? c;
  function i(D) {
    const w = new Date(D.value);
    w.setHours(t.getHours()),
      w.setMinutes(t.getMinutes()),
      f && f({ value: w });
  }
  return /* @__PURE__ */ xe('div', {
    className: 'wx-hFsbgDln date-time-controll',
    children: [
      /* @__PURE__ */ o(ut, {
        ...S,
        value: t,
        onChange: i,
        format: a,
        buttons: ['today'],
        clear: !1,
      }),
      n ? /* @__PURE__ */ o(dt, { value: t, onChange: f, format: a }) : null,
    ],
  });
}
De('select', ft);
De('date', Yt);
De('twostate', ht);
De('slider', mt);
De('counter', xt);
De('links', Xt);
function mn({
  api: e,
  items: t = bt,
  css: n = '',
  layout: a = 'default',
  readonly: c = !1,
  placement: C = 'sidebar',
  bottomBar: S = !0,
  topBar: f = !0,
  autoSave: i = !0,
  focus: D = !1,
}) {
  const w = ye($e.i18n),
    T = M(() => w || Pe({ ...We, ...rt }), [w]),
    m = M(() => T.getGroup('gantt'), [T]),
    l = T.getRaw(),
    G = M(() => {
      const k = l.gantt?.dateFormat || l.formats?.dateFormat;
      return Ct(k, l.calendar);
    }, [l]),
    $ = M(() => {
      if (f === !0 && !c) {
        const k = [
          { comp: 'icon', icon: 'wxi-close', id: 'close' },
          { comp: 'spacer' },
          {
            comp: 'button',
            type: 'danger',
            text: m('Delete'),
            id: 'delete',
          },
        ];
        return i
          ? { items: k }
          : {
              items: [
                ...k,
                {
                  comp: 'button',
                  type: 'primary',
                  text: m('Save'),
                  id: 'save',
                },
              ],
            };
      }
      return f;
    }, [f, c, i, m]),
    [_, K] = ie(!1),
    Q = M(() => (_ ? 'wx-full-screen' : ''), [_]),
    A = y((k) => {
      K(k);
    }, []);
  J(() => {
    const k = ot(A);
    return (
      k.observe(),
      () => {
        k.disconnect();
      }
    );
  }, [A]);
  const x = q(e, '_activeTask'),
    N = M(() => x?.id, [x]),
    u = q(e, 'durationUnit'),
    O = q(e, 'unscheduledTasks'),
    B = q(e, 'taskTypes'),
    [I, Z] = ze(x?.type),
    E = M(() => x?.unscheduled, [x]),
    [W, H] = ie({});
  J(() => {
    H({});
  }, [N]);
  const L = M(() => I === 'milestone', [I]),
    b = M(() => I === 'summary', [I]);
  function X(k, P) {
    const g = { start: 1, end: 1, duration: 1 };
    return k.map((V) => {
      const Y = { ...V };
      if (
        (V.config && (Y.config = { ...Y.config }),
        Y.comp === 'links' &&
          e &&
          ((Y.api = e), (Y.autoSave = i), (Y.onLinksChange = pe)),
        Y.comp === 'select' && Y.key === 'type')
      ) {
        let me = Y.options ?? (B || []);
        Y.options = me.map((ke) => ({
          ...ke,
          label: m(ke.label),
        }));
      }
      return (
        Y.comp === 'slider' &&
          Y.key === 'progress' &&
          (Y.labelTemplate = (me) => `${m(Y.label)} ${me}%`),
        Y.label && (Y.label = m(Y.label)),
        Y.config?.placeholder &&
          (Y.config.placeholder = m(Y.config.placeholder)),
        O && g[Y.key] && (P ? (Y.disabled = !0) : delete Y.disabled),
        Y
      );
    });
  }
  function F(k) {
    return k.filter(({ comp: P, key: g, options: V }) => {
      switch (P) {
        case 'date':
          return (!L || (g !== 'end' && g !== 'base_end')) && !b;
        case 'select':
          return V.length > 1;
        case 'twostate':
          return O && !b;
        case 'counter':
          return !b && !L;
        case 'slider':
          return !L;
        default:
          return !0;
      }
    });
  }
  const oe = M(() => {
      const k = X(t, E);
      return F(k);
    }, [t, E, L, b, O, B, m, e, i]),
    de = M(() => {
      if (c && x) {
        let k = {};
        return (
          oe.forEach(({ key: P, comp: g }) => {
            if (g !== 'links') {
              const V = x[P];
              g === 'date' && V instanceof Date
                ? (k[P] = G(V))
                : g === 'slider' && P === 'progress'
                  ? (k[P] = `${V}%`)
                  : (k[P] = V);
            }
          }),
          k
        );
      }
      return x ? { ...x } : null;
    }, [c, x, oe, G]);
  function pe({ id: k, action: P, data: g }) {
    H((V) => ({
      ...V,
      [k]: { action: P, data: g },
    }));
  }
  const ce = y(() => {
      for (let k in W) {
        const { action: P, data: g } = W[k];
        e.exec(P, g);
      }
    }, [e, W]),
    p = y(() => {
      e.exec('delete-task', { id: N });
    }, [e, N]),
    R = y(() => {
      e.exec('show-editor', { id: null });
    }, [e]),
    ae = y(
      (k) => {
        const { item: P, changes: g } = k;
        P.id === 'delete' && p(),
          P.id === 'save' && (g.length ? R() : ce()),
          P.comp && R();
      },
      [e, N, i, ce, p, R],
    ),
    re = y(
      (k, P) => (
        O && k.type === 'summary' && (k.unscheduled = !1), et(k, u, !0, P), k
      ),
      [O, u],
    ),
    ue = y(
      (k) => {
        let { update: P, key: g, value: V } = k;
        (k.update = re({ ...P }, g)), i || (g === 'type' && Z(V));
      },
      [e, i],
    ),
    le = y(
      (k) => {
        let { values: P } = k;
        (P = {
          ...P,
          unscheduled: O && P.unscheduled && P.type !== 'summary',
        }),
          delete P.links,
          delete P.data,
          e.exec('update-task', {
            id: N,
            task: P,
          }),
          i || ce();
      },
      [e, N, O, i, ce],
    );
  return de
    ? /* @__PURE__ */ o(Je, {
        children: /* @__PURE__ */ o(Nt, {
          css: `wx-XkvqDXuw wx-gantt-editor ${Q} ${n}`,
          items: oe,
          values: de,
          topBar: $,
          bottomBar: S,
          placement: C,
          layout: a,
          readonly: c,
          autoSave: i,
          focus: D,
          onAction: ae,
          onSave: le,
          onChange: ue,
        }),
      })
    : null;
}
const xn = ({ children: e, columns: t = null, api: n }) => {
  const [a, c] = ie(null);
  return (
    J(() => {
      n && n.getTable(!0).then(c);
    }, [n]),
    /* @__PURE__ */ o(Lt, { api: a, columns: t, children: e })
  );
};
function pn(e) {
  const { api: t, content: n, children: a } = e,
    c = ee(null),
    C = ee(null),
    [S, f] = ie({}),
    [i, D] = ie(null),
    [w, T] = ie({});
  function m(x) {
    for (; x; ) {
      if (x.getAttribute) {
        const N = x.getAttribute('data-tooltip-id'),
          u = x.getAttribute('data-tooltip-at'),
          O = x.getAttribute('data-tooltip');
        if (N || O) return { id: N, tooltip: O, target: x, at: u };
      }
      x = x.parentNode;
    }
    return { id: null, tooltip: null, target: null, at: null };
  }
  J(() => {
    const x = C.current;
    if (x && w && (w.text || n)) {
      const N = x.getBoundingClientRect();
      let u = !1,
        O = w.left,
        B = w.top;
      N.right >= S.right && ((O = S.width - N.width - 5), (u = !0)),
        N.bottom >= S.bottom &&
          ((B = w.top - (N.bottom - S.bottom + 2)), (u = !0)),
        u && T((I) => I && { ...I, left: O, top: B });
    }
  }, [w, S, n]);
  const l = ee(null),
    G = 300,
    $ = (x) => {
      clearTimeout(l.current),
        (l.current = setTimeout(() => {
          x();
        }, G));
    };
  function _(x) {
    let { id: N, tooltip: u, target: O, at: B } = m(x.target);
    if ((T(null), D(null), !u))
      if (N) u = Q(N);
      else {
        clearTimeout(l.current);
        return;
      }
    const I = x.clientX;
    $(() => {
      N && D(K(A(N)));
      const Z = O.getBoundingClientRect(),
        E = c.current,
        W = E
          ? E.getBoundingClientRect()
          : { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 };
      let H, L;
      B === 'left'
        ? ((H = Z.top + 5 - W.top), (L = Z.right + 5 - W.left))
        : ((H = Z.top + Z.height - W.top), (L = I - W.left)),
        f(W),
        T({ top: H, left: L, text: u });
    });
  }
  function K(x) {
    return t?.getTask(A(x)) || null;
  }
  function Q(x) {
    return K(x)?.text || '';
  }
  function A(x) {
    const N = parseInt(x);
    return isNaN(N) ? x : N;
  }
  return /* @__PURE__ */ xe('div', {
    className: 'wx-KG0Lwsqo wx-tooltip-area',
    ref: c,
    onMouseMove: _,
    children: [
      w && (w.text || n)
        ? /* @__PURE__ */ o('div', {
            className: 'wx-KG0Lwsqo wx-gantt-tooltip',
            ref: C,
            style: { top: `${w.top}px`, left: `${w.left}px` },
            children: n
              ? /* @__PURE__ */ o(n, { data: i })
              : w.text
                ? /* @__PURE__ */ o('div', {
                    className: 'wx-KG0Lwsqo wx-gantt-tooltip-text',
                    children: w.text,
                  })
                : null,
          })
        : null,
      a,
    ],
  });
}
function wn({ fonts: e = !0, children: t }) {
  return t
    ? /* @__PURE__ */ o(Ke, { fonts: e, children: t() })
    : /* @__PURE__ */ o(Ke, { fonts: e });
}
function gn({ fonts: e = !0, children: t }) {
  return t
    ? /* @__PURE__ */ o(Oe, { fonts: e, children: t })
    : /* @__PURE__ */ o(Oe, { fonts: e });
}
function yn({ fonts: e = !0, children: t }) {
  return t
    ? /* @__PURE__ */ o(Fe, { fonts: e, children: t })
    : /* @__PURE__ */ o(Fe, { fonts: e });
}
export {
  hn as ContextMenu,
  mn as Editor,
  dn as Fullscreen,
  un as Gantt,
  xn as HeaderMenu,
  wn as Material,
  fn as Toolbar,
  pn as Tooltip,
  gn as Willow,
  yn as WillowDark,
  vn as defaultColumns,
  Tn as defaultEditorItems,
  Cn as defaultMenuOptions,
  $n as defaultTaskTypes,
  Ln as defaultToolbarButtons,
  Mn as registerEditorItem,
  Rn as registerScaleUnit,
};
