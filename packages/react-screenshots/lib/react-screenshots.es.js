import v, { useContext as pe, useCallback as g, memo as F, useState as $, useRef as M, useLayoutEffect as G, useEffect as T, forwardRef as Me, useImperativeHandle as Be, cloneElement as $e } from "react";
import { createPortal as xe } from "react-dom";
var _ = /* @__PURE__ */ ((e) => (e[e.Edit = 0] = "Edit", e[e.Source = 1] = "Source", e))(_ || {});
function fe({ image: e, width: t, height: s, history: i, bounds: o }) {
  return new Promise((r, n) => {
    const c = document.createElement("canvas"), f = o.width * window.devicePixelRatio, h = o.height * window.devicePixelRatio;
    c.width = f, c.height = h;
    const a = c.getContext("2d");
    if (!a)
      return n(new Error("convert image to blob fail"));
    const l = e.naturalWidth / t, u = e.naturalHeight / s;
    a.imageSmoothingEnabled = !0, a.imageSmoothingQuality = "low", a.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0), a.clearRect(0, 0, o.width, o.height), a.drawImage(
      e,
      o.x * l,
      o.y * u,
      o.width * l,
      o.height * u,
      0,
      0,
      o.width,
      o.height
    ), i.stack.slice(0, i.index + 1).forEach((d) => {
      d.type === _.Source && d.draw(a, d);
    }), c.toBlob((d) => {
      if (!d)
        return n(new Error("canvas toBlob fail"));
      r(d);
    }, "image/png");
  });
}
const we = {
  magnifier_position_label: "坐标",
  operation_ok_title: "确定",
  operation_cancel_title: "取消",
  operation_save_title: "保存",
  operation_redo_title: "重做",
  operation_undo_title: "撤销",
  operation_mosaic_title: "马赛克",
  operation_text_title: "文本",
  operation_brush_title: "画笔",
  operation_arrow_title: "箭头",
  operation_ellipse_title: "椭圆",
  operation_rectangle_title: "矩形"
}, ye = v.createContext({
  store: {
    url: void 0,
    image: null,
    width: 0,
    height: 0,
    lang: we,
    emiterRef: { current: {} },
    canvasContextRef: { current: null },
    history: {
      index: -1,
      stack: []
    },
    bounds: null,
    cursor: "move",
    operation: void 0
  },
  dispatcher: {
    call: void 0,
    setHistory: void 0,
    setBounds: void 0,
    setCursor: void 0,
    setOperation: void 0
  }
});
function ce() {
  const { dispatcher: e } = pe(ye);
  return e;
}
function Y() {
  const { store: e } = pe(ye);
  return e;
}
function Z() {
  const { bounds: e } = Y(), { setBounds: t } = ce(), s = g(
    (o) => {
      t == null || t(o);
    },
    [t]
  ), i = g(() => {
    t == null || t(null);
  }, [t]);
  return [
    e,
    {
      set: s,
      reset: i
    }
  ];
}
function O() {
  const { lang: e } = Y();
  return e;
}
const Q = 100, K = 80, De = F(function({ x: t, y: s }) {
  const { width: i, height: o, image: r } = Y(), n = O(), [c, f] = $(null), h = M(null), a = M(null), l = M(null), [u, d] = $("000000");
  return G(() => {
    if (!h.current)
      return;
    const p = h.current.getBoundingClientRect();
    let w = t + 20, C = s + 20;
    w + p.width > i && (w = t - p.width - 20), C + p.height > o && (C = s - p.height - 20), w < 0 && (w = 0), C < 0 && (C = 0), f({
      x: w,
      y: C
    });
  }, [i, o, t, s]), T(() => {
    if (!r || !a.current) {
      l.current = null;
      return;
    }
    if (l.current || (l.current = a.current.getContext("2d")), !l.current)
      return;
    const p = l.current;
    p.clearRect(0, 0, Q, K);
    const w = r.naturalWidth / i, C = r.naturalHeight / o;
    p.drawImage(
      r,
      t * w - Q / 2,
      s * C - K / 2,
      Q,
      K,
      0,
      0,
      Q,
      K
    );
    const { data: R } = p.getImageData(Math.floor(Q / 2), Math.floor(K / 2), 1, 1), b = Array.from(R.slice(0, 3)).map((E) => E >= 16 ? E.toString(16) : `0${E.toString(16)}`).join("").toUpperCase();
    d(b);
  }, [i, o, r, t, s]), /* @__PURE__ */ v.createElement(
    "div",
    {
      ref: h,
      className: "screenshots-magnifier",
      style: {
        transform: `translate(${c == null ? void 0 : c.x}px, ${c == null ? void 0 : c.y}px)`
      }
    },
    /* @__PURE__ */ v.createElement("div", { className: "screenshots-magnifier-body" }, /* @__PURE__ */ v.createElement(
      "canvas",
      {
        ref: a,
        className: "screenshots-magnifier-body-canvas",
        width: Q,
        height: K
      }
    )),
    /* @__PURE__ */ v.createElement("div", { className: "screenshots-magnifier-footer" }, /* @__PURE__ */ v.createElement("div", { className: "screenshots-magnifier-footer-item" }, n.magnifier_position_label, ": (", t, ",", s, ")"), /* @__PURE__ */ v.createElement("div", { className: "screenshots-magnifier-footer-item" }, "RGB: #", u))
  );
});
function _e({ x: e, y: t }, { x: s, y: i }, o, r) {
  return e > s && ([e, s] = [s, e]), t > i && ([t, i] = [i, t]), e < 0 && (e = 0), s > o && (s = o), t < 0 && (t = 0), i > r && (i = r), {
    x: e,
    y: t,
    width: s - e,
    height: i - t
  };
}
const Pe = F(function() {
  const { url: t, image: s, width: i, height: o } = Y(), [r, n] = Z(), c = M(null), f = M(null), h = M(!1), [a, l] = $(null), u = g(
    (p, w) => {
      if (!c.current)
        return;
      const { x: C, y: R } = c.current.getBoundingClientRect();
      n.set(
        _e(
          {
            x: p.x - C,
            y: p.y - R
          },
          {
            x: w.x - C,
            y: w.y - R
          },
          i,
          o
        )
      );
    },
    [i, o, n]
  ), d = g(
    (p) => {
      f.current || r || p.button !== 0 || (f.current = {
        x: p.clientX,
        y: p.clientY
      }, h.current = !1);
    },
    [r]
  );
  return T(() => {
    const p = (C) => {
      if (c.current) {
        const R = c.current.getBoundingClientRect();
        C.clientX < R.left || C.clientY < R.top || C.clientX > R.right || C.clientY > R.bottom ? l(null) : l({
          x: C.clientX - R.x,
          y: C.clientY - R.y
        });
      }
      f.current && (u(f.current, {
        x: C.clientX,
        y: C.clientY
      }), h.current = !0);
    }, w = (C) => {
      f.current && (h.current && u(f.current, {
        x: C.clientX,
        y: C.clientY
      }), f.current = null, h.current = !1);
    };
    return window.addEventListener("mousemove", p), window.addEventListener("mouseup", w), () => {
      window.removeEventListener("mousemove", p), window.removeEventListener("mouseup", w);
    };
  }, [u]), G(() => {
    (!s || r) && l(null);
  }, [s, r]), !t || !s ? null : /* @__PURE__ */ v.createElement("div", { ref: c, className: "screenshots-background", onMouseDown: d }, /* @__PURE__ */ v.createElement("img", { className: "screenshots-background-image", src: t }), /* @__PURE__ */ v.createElement("div", { className: "screenshots-background-mask" }), a && !r && /* @__PURE__ */ v.createElement(De, { x: a == null ? void 0 : a.x, y: a == null ? void 0 : a.y }));
});
function J() {
  const { cursor: e } = Y(), { setCursor: t } = ce(), s = g(
    (o) => {
      t == null || t(o);
    },
    [t]
  ), i = g(() => {
    t == null || t("move");
  }, [t]);
  return [
    e,
    {
      set: s,
      reset: i
    }
  ];
}
function ee() {
  const { emiterRef: e } = Y(), t = g(
    (r, n) => {
      const c = e.current;
      Array.isArray(c[r]) ? c[r].push(n) : c[r] = [n];
    },
    [e]
  ), s = g(
    (r, n) => {
      const c = e.current;
      if (Array.isArray(c[r])) {
        const f = c[r].findIndex((h) => h === n);
        f !== -1 && c[r].splice(f, 1);
      }
    },
    [e]
  ), i = g(
    (r, ...n) => {
      const c = e.current;
      Array.isArray(c[r]) && c[r].forEach((f) => f(...n));
    },
    [e]
  ), o = g(() => {
    e.current = {};
  }, [e]);
  return {
    on: t,
    off: s,
    emit: i,
    reset: o
  };
}
function H() {
  const { history: e } = Y(), { setHistory: t } = ce(), s = g(
    (a) => {
      const { index: l, stack: u } = e;
      u.forEach((d) => {
        d.type === _.Source && (d.isSelected = !1);
      }), a.type === _.Source ? a.isSelected = !0 : a.type === _.Edit && (a.source.isSelected = !0), u.splice(l + 1), u.push(a), t == null || t({
        index: u.length - 1,
        stack: u
      });
    },
    [e, t]
  ), i = g(() => {
    const { stack: a } = e;
    a.pop(), t == null || t({
      index: a.length - 1,
      stack: a
    });
  }, [e, t]), o = g(() => {
    const { index: a, stack: l } = e, u = l[a];
    u && (u.type === _.Source ? u.isSelected = !1 : u.type === _.Edit && u.source.editHistory.pop()), t == null || t({
      index: a <= 0 ? -1 : a - 1,
      stack: l
    });
  }, [e, t]), r = g(() => {
    const { index: a, stack: l } = e, u = l[a + 1];
    u && (u.type === _.Source ? u.isSelected = !1 : u.type === _.Edit && u.source.editHistory.push(u)), t == null || t({
      index: a >= l.length - 1 ? l.length - 1 : a + 1,
      stack: l
    });
  }, [e, t]), n = g(
    (a) => {
      t == null || t({ ...a });
    },
    [t]
  ), c = g(
    (a) => {
      e.stack.forEach((l) => {
        l.type === _.Source && (l === a ? l.isSelected = !0 : l.isSelected = !1);
      }), t == null || t({ ...e });
    },
    [e, t]
  ), f = g(() => {
    e.stack.forEach((a) => {
      a.type === _.Source && (a.isSelected = !1);
    }), t == null || t({ ...e });
  }, [e, t]), h = g(() => {
    t == null || t({
      index: -1,
      stack: []
    });
  }, [t]);
  return [
    {
      index: e.index,
      stack: e.stack,
      top: e.stack.slice(e.index, e.index + 1)[0]
    },
    {
      push: s,
      pop: i,
      undo: o,
      redo: r,
      set: n,
      select: c,
      clearSelect: f,
      reset: h
    }
  ];
}
function U() {
  const { operation: e } = Y(), { setOperation: t } = ce(), s = g(
    (o) => {
      t == null || t(o);
    },
    [t]
  ), i = g(() => {
    t == null || t(void 0);
  }, [t]);
  return [
    e,
    {
      set: s,
      reset: i
    }
  ];
}
function Xe({ x: e, y: t }, { x: s, y: i }, o, r, n, c) {
  return e > s && ([e, s] = [s, e]), t > i && ([t, i] = [i, t]), e < 0 && (e = 0, c === "move" && (s = o.width)), s > r && (s = r, c === "move" && (e = s - o.width)), t < 0 && (t = 0, c === "move" && (i = o.height)), i > n && (i = n, c === "move" && (t = i - o.height)), {
    x: e,
    y: t,
    width: Math.max(s - e, 1),
    height: Math.max(i - t, 1)
  };
}
function Ne(e, t, s, i) {
  const o = e.clientX - s.x, r = e.clientY - s.y;
  let n = i.x, c = i.y, f = i.x + i.width, h = i.y + i.height;
  switch (t) {
    case "top":
      c += r;
      break;
    case "top-right":
      f += o, c += r;
      break;
    case "right":
      f += o;
      break;
    case "right-bottom":
      f += o, h += r;
      break;
    case "bottom":
      h += r;
      break;
    case "bottom-left":
      n += o, h += r;
      break;
    case "left":
      n += o;
      break;
    case "left-top":
      n += o, c += r;
      break;
    case "move":
      n += o, c += r, f += o, h += r;
      break;
  }
  return [
    {
      x: n,
      y: c
    },
    {
      x: f,
      y: h
    }
  ];
}
function Ye(e, t, s, i) {
  if (!t)
    return !1;
  const o = document.createElement("canvas");
  o.width = e.width, o.height = e.height;
  const r = o.getContext("2d");
  if (!r)
    return !1;
  const { left: n, top: c } = t.getBoundingClientRect(), f = i.clientX - n, h = i.clientY - c;
  return [...s.stack.slice(0, s.index + 1)].reverse().find((l) => {
    var u;
    return l.type !== _.Source ? !1 : (r.clearRect(0, 0, e.width, e.height), (u = l.isHit) == null ? void 0 : u.call(l, r, l, { x: f, y: h }));
  });
}
const Le = ["top", "right", "bottom", "left"], Te = [
  "top",
  "top-right",
  "right",
  "right-bottom",
  "bottom",
  "bottom-left",
  "left",
  "left-top"
  /* ResizeLeftTop */
], He = F(
  Me(function(t, s) {
    const { url: i, image: o, width: r, height: n } = Y(), c = ee(), [f] = H(), [h] = J(), [a, l] = Z(), [u] = U(), d = M(), p = M(null), w = M(null), C = M(null), R = M(null), b = a && !f.stack.length && !u, E = g(() => {
      if (!a || !R.current)
        return;
      const y = R.current;
      y.imageSmoothingEnabled = !0, y.imageSmoothingQuality = "low", y.clearRect(0, 0, a.width, a.height), f.stack.slice(0, f.index + 1).forEach((S) => {
        S.type === _.Source && S.draw(y, S);
      });
    }, [a, R, f]), x = g(
      (y, S) => {
        if (!(y.button !== 0 || !a))
          if (!u)
            d.current = S, p.current = {
              x: y.clientX,
              y: y.clientY
            }, w.current = {
              x: a.x,
              y: a.y,
              width: a.width,
              height: a.height
            };
          else {
            const z = Ye(
              a,
              C.current,
              f,
              y.nativeEvent
            );
            z ? c.emit("drawselect", z, y.nativeEvent) : c.emit("mousedown", y.nativeEvent);
          }
      },
      [a, u, c, f]
    ), m = g(
      (y) => {
        if (!d.current || !p.current || !w.current || !a)
          return;
        const S = Ne(
          y,
          d.current,
          p.current,
          w.current
        );
        l.set(
          Xe(
            S[0],
            S[1],
            a,
            r,
            n,
            d.current
          )
        );
      },
      [r, n, a, l]
    );
    return G(() => {
      if (!o || !a || !C.current) {
        R.current = null;
        return;
      }
      R.current || (R.current = C.current.getContext("2d")), E();
    }, [o, a, E]), T(() => {
      const y = (z) => {
        if (u)
          c.emit("mousemove", z);
        else {
          if (!d.current || !p.current || !w.current)
            return;
          m(z);
        }
      }, S = (z) => {
        if (u)
          c.emit("mouseup", z);
        else {
          if (!d.current || !p.current || !w.current)
            return;
          m(z), d.current = void 0, p.current = null, w.current = null;
        }
      };
      return window.addEventListener("mousemove", y), window.addEventListener("mouseup", S), () => {
        window.removeEventListener("mousemove", y), window.removeEventListener("mouseup", S);
      };
    }, [m, u, c]), Be(s, () => R.current), /* @__PURE__ */ v.createElement(
      "div",
      {
        className: "screenshots-canvas",
        style: {
          width: (a == null ? void 0 : a.width) || 0,
          height: (a == null ? void 0 : a.height) || 0,
          transform: a ? `translate(${a.x}px, ${a.y}px)` : "none"
        }
      },
      /* @__PURE__ */ v.createElement("div", { className: "screenshots-canvas-body" }, /* @__PURE__ */ v.createElement(
        "img",
        {
          className: "screenshots-canvas-image",
          src: i,
          style: {
            width: r,
            height: n,
            transform: a ? `translate(${-a.x}px, ${-a.y}px)` : "none"
          }
        }
      ), /* @__PURE__ */ v.createElement(
        "canvas",
        {
          ref: C,
          className: "screenshots-canvas-panel",
          width: (a == null ? void 0 : a.width) || 0,
          height: (a == null ? void 0 : a.height) || 0
        }
      )),
      /* @__PURE__ */ v.createElement(
        "div",
        {
          className: "screenshots-canvas-mask",
          style: {
            cursor: h
          },
          onMouseDown: (y) => x(y, "move")
        },
        b && /* @__PURE__ */ v.createElement("div", { className: "screenshots-canvas-size" }, a.width, " × ", a.height)
      ),
      Le.map((y) => /* @__PURE__ */ v.createElement(
        "div",
        {
          key: y,
          className: `screenshots-canvas-border-${y}`
        }
      )),
      b && Te.map((y) => /* @__PURE__ */ v.createElement(
        "div",
        {
          key: y,
          className: `screenshots-canvas-point-${y}`,
          onMouseDown: (S) => x(S, y)
        }
      ))
    );
  })
);
function ve() {
  const e = ce();
  return g(
    (s, ...i) => {
      var o;
      (o = e.call) == null || o.call(e, s, ...i);
    },
    [e]
  );
}
function q() {
  const { canvasContextRef: e } = Y();
  return e;
}
function Re() {
  const e = ee(), [, t] = Z(), [, s] = J(), [, i] = H(), [, o] = U();
  return g(() => {
    e.reset(), i.reset(), t.reset(), s.reset(), o.reset();
  }, [e, i, t, s, o]);
}
const Ae = F(function({ open: t, content: s, children: i }) {
  const o = M(null), r = M(null), n = M(null), c = pe(Ee), [f, h] = $(
    "bottom"
    /* Bottom */
  ), [a, l] = $(null), [u, d] = $(0), p = () => (r.current || (r.current = document.createElement("div")), r.current);
  return T(() => {
    const w = p();
    return t && document.body.appendChild(w), () => {
      w.remove();
    };
  }, [t]), T(() => {
    if (!t || !c || !o.current || !n.current)
      return;
    const w = o.current.getBoundingClientRect(), C = n.current.getBoundingClientRect();
    let R = f, b = w.left + w.width / 2, E = w.top + w.height, x = u;
    if (b + C.width / 2 > c.x + c.width) {
      const m = b;
      b = c.x + c.width - C.width / 2, x = m - b;
    }
    if (b < c.x + C.width / 2) {
      const m = b;
      b = c.x + C.width / 2, x = m - b;
    }
    E > window.innerHeight - C.height && (R === "bottom" && (R = "top"), E = w.top - C.height), E < 0 && (R === "top" && (R = "bottom"), E = w.top + w.height), R !== f && h(R), ((a == null ? void 0 : a.x) !== b || a.y !== E) && l({
      x: b,
      y: E
    }), x !== u && d(x);
  }), /* @__PURE__ */ v.createElement(v.Fragment, null, $e(i, {
    ref: o
  }), t && s && xe(
    /* @__PURE__ */ v.createElement(
      "div",
      {
        ref: n,
        className: "screenshots-option",
        style: {
          visibility: a ? "visible" : "hidden",
          transform: `translate(${(a == null ? void 0 : a.x) ?? 0}px, ${(a == null ? void 0 : a.y) ?? 0}px)`
        },
        "data-placement": f
      },
      /* @__PURE__ */ v.createElement("div", { className: "screenshots-option-container" }, s),
      /* @__PURE__ */ v.createElement("div", { className: "screenshots-option-arrow", style: { marginLeft: u } })
    ),
    p()
  ));
});
const A = F(function({
  title: t,
  icon: s,
  checked: i,
  disabled: o,
  option: r,
  onClick: n
}) {
  const c = ["screenshots-button"], f = g(
    (h) => {
      o || !n || n(h);
    },
    [o, n]
  );
  return i && c.push("screenshots-button-checked"), o && c.push("screenshots-button-disabled"), /* @__PURE__ */ v.createElement(Ae, { open: i, content: r }, /* @__PURE__ */ v.createElement(
    "div",
    {
      className: c.join(" "),
      title: t,
      onClick: f
    },
    /* @__PURE__ */ v.createElement("span", { className: s })
  ));
});
function Ie() {
  const { image: e, width: t, height: s, history: i, bounds: o, lang: r } = Y(), n = q(), [, c] = H(), f = ve(), h = Re(), a = g(() => {
    c.clearSelect(), setTimeout(() => {
      !n.current || !e || !o || fe({
        image: e,
        width: t,
        height: s,
        history: i,
        bounds: o
      }).then((l) => {
        f("onOk", l, o), h();
      });
    });
  }, [n, c, e, t, s, i, o, f, h]);
  return /* @__PURE__ */ v.createElement(A, { title: r.operation_ok_title, icon: "icon-ok", onClick: a });
}
function We() {
  const e = ve(), t = Re(), s = O(), i = g(() => {
    e("onCancel"), t();
  }, [e, t]);
  return /* @__PURE__ */ v.createElement(A, { title: s.operation_cancel_title, icon: "icon-cancel", onClick: i });
}
function Fe() {
  const { image: e, width: t, height: s, history: i, bounds: o, lang: r } = Y(), n = q(), [, c] = H(), f = ve(), h = g(() => {
    c.clearSelect(), setTimeout(() => {
      !n.current || !e || !o || fe({
        image: e,
        width: t,
        height: s,
        history: i,
        bounds: o
      }).then((a) => {
        f("onSave", a, o);
      });
    });
  }, [n, c, e, t, s, i, o, f]);
  return /* @__PURE__ */ v.createElement(A, { title: r.operation_save_title, icon: "icon-save", onClick: h });
}
function Oe() {
  const e = O(), [t, s] = H(), i = g(() => {
    s.redo();
  }, [s]);
  return /* @__PURE__ */ v.createElement(
    A,
    {
      title: e.operation_redo_title,
      icon: "icon-redo",
      disabled: !t.stack.length || t.stack.length - 1 === t.index,
      onClick: i
    }
  );
}
function Ve() {
  const e = O(), [t, s] = H(), i = g(() => {
    s.undo();
  }, [s]);
  return /* @__PURE__ */ v.createElement(
    A,
    {
      title: e.operation_undo_title,
      icon: "icon-undo",
      disabled: t.index === -1,
      onClick: i
    }
  );
}
const Se = F(function({ value: t, onChange: s }) {
  const i = [3, 6, 9];
  return /* @__PURE__ */ v.createElement("div", { className: "screenshots-size" }, i.map((o) => {
    const r = ["screenshots-size-item"];
    return o === t && r.push("screenshots-size-active"), /* @__PURE__ */ v.createElement("div", { key: o, className: r.join(" "), onClick: () => s && s(o) }, /* @__PURE__ */ v.createElement(
      "div",
      {
        className: "screenshots-size-pointer",
        style: {
          width: o * 1.8,
          height: o * 1.8
        }
      }
    ));
  }));
});
function te(e) {
  const t = ee();
  T(() => (t.on("mousedown", e), () => {
    t.off("mousedown", e);
  }), [e, t]);
}
function ne(e) {
  const t = ee();
  T(() => (t.on("mousemove", e), () => {
    t.off("mousemove", e);
  }), [e, t]);
}
function re(e) {
  const t = ee();
  T(() => (t.on("mouseup", e), () => {
    t.off("mouseup", e);
  }), [e, t]);
}
function le(e, t, s) {
  if (!s)
    return [0, 0, 0, 0];
  const { data: i, width: o } = s, r = t * o * 4 + e * 4;
  return Array.from(i.slice(r, r + 4));
}
function je(e, t) {
  const { tiles: s, size: i } = t.data;
  s.forEach((o) => {
    const r = Math.round(o.color[0]), n = Math.round(o.color[1]), c = Math.round(o.color[2]), f = o.color[3] / 255;
    e.fillStyle = `rgba(${r}, ${n}, ${c}, ${f})`, e.fillRect(o.x - i / 2, o.y - i / 2, i, i);
  });
}
function Je() {
  const e = O(), { image: t, width: s, height: i } = Y(), [o, r] = U(), n = q(), [c, f] = H(), [h] = Z(), [, a] = J(), [l, u] = $(3), d = M(null), p = M(null), w = o === "Mosaic", C = g(() => {
    r.set("Mosaic"), a.set("crosshair");
  }, [r, a]), R = g(() => {
    w || (C(), f.clearSelect());
  }, [w, C, f]), b = g(
    (m) => {
      if (!w || p.current || !d.current || !n.current)
        return;
      const y = n.current.canvas.getBoundingClientRect(), S = m.clientX - y.x, z = m.clientY - y.y, D = l * 2;
      p.current = {
        name: "Mosaic",
        type: _.Source,
        data: {
          size: D,
          tiles: [
            {
              x: S,
              y: z,
              color: le(S, z, d.current)
            }
          ]
        },
        editHistory: [],
        draw: je
      }, f.push(p.current);
    },
    [w, l, n, f]
  ), E = g(
    (m) => {
      if (!w || !p.current || !n.current || !d.current)
        return;
      const y = n.current.canvas.getBoundingClientRect(), S = m.clientX - y.x, z = m.clientY - y.y, D = p.current.data.size, B = p.current.data.tiles;
      let k = B[B.length - 1];
      if (!k)
        B.push({
          x: S,
          y: z,
          color: le(S, z, d.current)
        });
      else {
        const V = k.x - S, P = k.y - z;
        let L = Math.sqrt(V ** 2 + P ** 2);
        const de = -P / L, me = -V / L;
        for (; L > D; ) {
          const oe = Math.floor(k.x + D * me), se = Math.floor(k.y + D * de);
          k = {
            x: oe,
            y: se,
            color: le(oe, se, d.current)
          }, B.push(k), L -= D;
        }
        L > D / 2 && B.push({
          x: S,
          y: z,
          color: le(S, z, d.current)
        });
      }
      c.top !== p.current ? f.push(p.current) : f.set(c);
    },
    [w, n, c, f]
  ), x = g(() => {
    w && (p.current = null);
  }, [w]);
  return te(b), ne(E), re(x), T(() => {
    if (!h || !t || !w)
      return;
    const m = document.createElement("canvas"), y = m.getContext("2d");
    if (!y)
      return;
    m.width = h.width, m.height = h.height;
    const S = t.naturalWidth / s, z = t.naturalHeight / i;
    y.drawImage(
      t,
      h.x * S,
      h.y * z,
      h.width * S,
      h.height * z,
      0,
      0,
      h.width,
      h.height
    ), d.current = y.getImageData(0, 0, h.width, h.height);
  }, [s, i, h, t, w]), /* @__PURE__ */ v.createElement(
    A,
    {
      title: e.operation_mosaic_title,
      icon: "icon-mosaic",
      checked: w,
      onClick: R,
      option: /* @__PURE__ */ v.createElement(Se, { value: l, onChange: u })
    }
  );
}
const Ue = F(function({ value: t, onChange: s }) {
  const i = ["#ee5126", "#fceb4d", "#90e746", "#51c0fa", "#7a7a7a", "#ffffff"];
  return /* @__PURE__ */ v.createElement("div", { className: "screenshots-color" }, i.map((o) => {
    const r = ["screenshots-color-item"];
    return o === t && r.push("screenshots-color-active"), /* @__PURE__ */ v.createElement(
      "div",
      {
        key: o,
        className: r.join(" "),
        style: { backgroundColor: o },
        onClick: () => s && s(o)
      }
    );
  }));
});
const ie = F(function({
  size: t,
  color: s,
  onSizeChange: i,
  onColorChange: o
}) {
  return /* @__PURE__ */ v.createElement("div", { className: "screenshots-sizecolor" }, /* @__PURE__ */ v.createElement(Se, { value: t, onChange: i }), /* @__PURE__ */ v.createElement(Ue, { value: s, onChange: o }));
}), qe = `
min-width: 0 !important;
width: 0 !important;
min-height: 0 !important;
height:0 !important;
visibility: hidden !important;
overflow: hidden !important;
position: absolute !important;
z-index: -1000 !important;
top:0 !important;
right:0 !important;
`, Ge = [
  "letter-spacing",
  "line-height",
  "padding-top",
  "padding-bottom",
  "font-family",
  "font-weight",
  "font-size",
  "font-variant",
  "text-rendering",
  "text-transform",
  "text-indent",
  "padding-left",
  "padding-right",
  "border-width",
  "box-sizing",
  "white-space",
  "word-break"
];
let j;
function Qe(e) {
  const t = window.getComputedStyle(e), s = t.getPropertyValue("box-sizing") || t.getPropertyValue("-moz-box-sizing") || t.getPropertyValue("-webkit-box-sizing"), i = parseFloat(t.getPropertyValue("padding-bottom")) + parseFloat(t.getPropertyValue("padding-top")), o = parseFloat(t.getPropertyValue("border-bottom-width")) + parseFloat(t.getPropertyValue("border-top-width"));
  return {
    sizingStyle: Ge.map((n) => `${n}:${t.getPropertyValue(n)}`).join(";"),
    paddingSize: i,
    borderSize: o,
    boxSizing: s
  };
}
function Ke(e, t, s, i) {
  j || (j = document.createElement("textarea"), j.setAttribute("tab-index", "-1"), document.body.appendChild(j));
  const { paddingSize: o, borderSize: r, boxSizing: n, sizingStyle: c } = Qe(e);
  j.setAttribute(
    "style",
    `${c};${qe};max-width:${s}px;max-height:${i}px`
  ), j.value = t || " ";
  let f = j.scrollWidth, h = j.scrollHeight;
  return n === "border-box" ? (f += r, h += r) : n === "content-box" && (f -= o, h -= o), {
    width: Math.min(f, s),
    height: Math.min(h, i)
  };
}
const Ze = F(function({
  x: t,
  y: s,
  maxWidth: i,
  maxHeight: o,
  size: r,
  color: n,
  value: c,
  onChange: f,
  onBlur: h
}) {
  const a = M(null), l = M(null), [u, d] = $(0), [p, w] = $(0), C = () => (a.current || (a.current = document.createElement("div")), a.current);
  return G(() => (a.current && (document.body.appendChild(a.current), requestAnimationFrame(() => {
    var R;
    (R = l.current) == null || R.focus();
  })), () => {
    var R;
    (R = a.current) == null || R.remove();
  }), []), G(() => {
    if (!l.current)
      return;
    const { width: R, height: b } = Ke(l.current, c, i, o);
    d(R), w(b);
  }, [c, i, o]), xe(
    /* @__PURE__ */ v.createElement(
      "textarea",
      {
        ref: l,
        className: "screenshots-textarea",
        style: {
          color: n,
          width: u,
          height: p,
          maxWidth: i,
          maxHeight: o,
          fontSize: r,
          lineHeight: `${r}px`,
          transform: `translate(${t}px, ${s}px)`
        },
        value: c,
        onChange: (R) => f && f(R.target.value),
        onBlur: (R) => h && h(R)
      }
    ),
    C()
  );
});
function ae(e) {
  const t = ee();
  T(() => (t.on("drawselect", e), () => {
    t.off("drawselect", e);
  }), [e, t]);
}
const ge = {
  3: 18,
  6: 32,
  9: 46
};
function et(e, t) {
  const { size: s, color: i, fontFamily: o, x: r, y: n, text: c } = t.data;
  e.fillStyle = i, e.textAlign = "left", e.textBaseline = "top", e.font = `${s}px ${o}`;
  const f = t.editHistory.reduce(
    (h, { data: a }) => ({
      x: h.x + a.x2 - a.x1,
      y: h.y + a.y2 - a.y1
    }),
    { x: 0, y: 0 }
  );
  c.split(`
`).forEach((h, a) => {
    e.fillText(h, r + f.x, n + f.y + a * s);
  });
}
function tt(e, t, s) {
  e.textAlign = "left", e.textBaseline = "top", e.font = `${t.data.size}px ${t.data.fontFamily}`;
  let i = 0, o = 0;
  t.data.text.split(`
`).forEach((l) => {
    const u = e.measureText(l);
    i < u.width && (i = u.width), o += t.data.size;
  });
  const { x: r, y: n } = t.editHistory.reduce(
    (l, { data: u }) => ({
      x: l.x + u.x2 - u.x1,
      y: l.y + u.y2 - u.y1
    }),
    { x: 0, y: 0 }
  ), c = t.data.x + r, f = t.data.y + n, h = c + i, a = f + o;
  return s.x >= c && s.x <= h && s.y >= f && s.y <= a;
}
function nt() {
  const e = O(), [t, s] = H(), [i] = Z(), [o, r] = U(), [, n] = J(), c = q(), [f, h] = $(3), [a, l] = $("#ee5126"), u = M(
    null
  ), d = M(
    null
  ), [p, w] = $(
    null
  ), [C, R] = $(""), b = o === "Text", E = g(() => {
    r.set("Text"), n.set("default");
  }, [r, n]), x = g(() => {
    b || (E(), s.clearSelect());
  }, [b, E, s]), m = g((P) => {
    u.current && (u.current.data.size = ge[P]), h(P);
  }, []), y = g((P) => {
    u.current && (u.current.data.color = P), l(P);
  }, []), S = g(
    (P) => {
      R(P), b && u.current && (u.current.data.text = P);
    },
    [b]
  ), z = g(() => {
    u.current && u.current.data.text && s.push(u.current), u.current = null, R(""), w(null);
  }, [s]), D = g(
    (P, L) => {
      P.name === "Text" && (E(), d.current = {
        type: _.Edit,
        data: {
          x1: L.clientX,
          y1: L.clientY,
          x2: L.clientX,
          y2: L.clientY
        },
        source: P
      }, s.select(P));
    },
    [E, s]
  ), B = g(
    (P) => {
      if (!b || !c.current || u.current || !i)
        return;
      const { left: L, top: de } = c.current.canvas.getBoundingClientRect(), me = window.getComputedStyle(
        c.current.canvas
      ).fontFamily, oe = P.clientX - L, se = P.clientY - de;
      u.current = {
        name: "Text",
        type: _.Source,
        data: {
          size: ge[f],
          color: a,
          fontFamily: me,
          x: oe,
          y: se,
          text: ""
        },
        editHistory: [],
        draw: et,
        isHit: tt
      }, w({
        x: P.clientX,
        y: P.clientY,
        maxWidth: i.width - oe,
        maxHeight: i.height - se
      });
    },
    [b, f, a, i, c]
  ), k = g(
    (P) => {
      b && d.current && (d.current.data.x2 = P.clientX, d.current.data.y2 = P.clientY, t.top !== d.current ? (d.current.source.editHistory.push(d.current), s.push(d.current)) : s.set(t));
    },
    [b, t, s]
  ), V = g(() => {
    b && (d.current = null);
  }, [b]);
  return ae(D), te(B), ne(k), re(V), /* @__PURE__ */ v.createElement(v.Fragment, null, /* @__PURE__ */ v.createElement(
    A,
    {
      title: e.operation_text_title,
      icon: "icon-text",
      checked: b,
      onClick: x,
      option: /* @__PURE__ */ v.createElement(
        ie,
        {
          size: f,
          color: a,
          onSizeChange: m,
          onColorChange: y
        }
      )
    }
  ), b && p && /* @__PURE__ */ v.createElement(
    Ze,
    {
      x: p.x,
      y: p.y,
      maxWidth: p.maxWidth,
      maxHeight: p.maxHeight,
      size: ge[f],
      color: a,
      value: C,
      onChange: S,
      onBlur: z
    }
  ));
}
const Ce = 4;
function X(e, t, s) {
  e.lineWidth = 1, e.strokeStyle = "#000000", e.fillStyle = "#ffffff", e.beginPath(), e.arc(t, s, Ce, 0, 2 * Math.PI), e.fill(), e.stroke();
}
function he(e, t, s) {
  t.draw(e, t);
  const { data: i } = e.getImageData(s.x, s.y, 1, 1);
  return i.some((o) => o !== 0);
}
function N(e, t, s) {
  if (!e)
    return !1;
  const { left: i, top: o } = e.getBoundingClientRect(), r = t.clientX - i, n = t.clientY - o;
  return (s.x - r) ** 2 + (s.y - n) ** 2 < Ce ** 2;
}
function rt(e, t) {
  const { size: s, color: i, points: o } = t.data;
  e.lineCap = "round", e.lineJoin = "round", e.lineWidth = s, e.strokeStyle = i;
  const r = t.editHistory.reduce(
    (n, { data: c }) => ({
      x: n.x + c.x2 - c.x1,
      y: n.y + c.y2 - c.y1
    }),
    { x: 0, y: 0 }
  );
  e.beginPath(), o.forEach((n, c) => {
    c === 0 ? e.moveTo(n.x + r.x, n.y + r.y) : e.lineTo(n.x + r.x, n.y + r.y);
  }), e.stroke(), t.isSelected && (e.lineWidth = 1, e.strokeStyle = "#000000", e.beginPath(), o.forEach((n, c) => {
    c === 0 ? e.moveTo(n.x + r.x, n.y + r.y) : e.lineTo(n.x + r.x, n.y + r.y);
  }), e.stroke());
}
function ot() {
  const e = O(), [, t] = J(), [s, i] = U(), o = q(), [r, n] = H(), [c, f] = $(3), [h, a] = $("#ee5126"), l = M(null), u = M(null), d = s === "Brush", p = g(() => {
    i.set("Brush"), t.set("default");
  }, [i, t]), w = g(() => {
    d || (p(), n.clearSelect());
  }, [d, p, n]), C = g(
    (x, m) => {
      x.name === "Brush" && (p(), u.current = {
        type: _.Edit,
        data: {
          x1: m.clientX,
          y1: m.clientY,
          x2: m.clientX,
          y2: m.clientY
        },
        source: x
      }, n.select(x));
    },
    [p, n]
  ), R = g(
    (x) => {
      if (!d || l.current || !o.current)
        return;
      const { left: m, top: y } = o.current.canvas.getBoundingClientRect();
      l.current = {
        name: "Brush",
        type: _.Source,
        data: {
          size: c,
          color: h,
          points: [
            {
              x: x.clientX - m,
              y: x.clientY - y
            }
          ]
        },
        editHistory: [],
        draw: rt,
        isHit: he
      };
    },
    [d, o, c, h]
  ), b = g(
    (x) => {
      if (!(!d || !o.current)) {
        if (u.current)
          u.current.data.x2 = x.clientX, u.current.data.y2 = x.clientY, r.top !== u.current ? (u.current.source.editHistory.push(u.current), n.push(u.current)) : n.set(r);
        else if (l.current) {
          const { left: m, top: y } = o.current.canvas.getBoundingClientRect();
          l.current.data.points.push({
            x: x.clientX - m,
            y: x.clientY - y
          }), r.top !== l.current ? n.push(l.current) : n.set(r);
        }
      }
    },
    [d, r, o, n]
  ), E = g(() => {
    d && (l.current && n.clearSelect(), l.current = null, u.current = null);
  }, [d, n]);
  return ae(C), te(R), ne(b), re(E), /* @__PURE__ */ v.createElement(
    A,
    {
      title: e.operation_brush_title,
      icon: "icon-brush",
      checked: d,
      onClick: w,
      option: /* @__PURE__ */ v.createElement(ie, { size: c, color: h, onSizeChange: f, onColorChange: a })
    }
  );
}
function ze(e) {
  let { x1: t, y1: s, x2: i, y2: o } = e.data;
  return e.editHistory.forEach(({ data: r }) => {
    const n = r.x2 - r.x1, c = r.y2 - r.y1;
    r.type === ue.Move ? (t += n, s += c, i += n, o += c) : r.type === ue.MoveStart ? (t += n, s += c) : r.type === ue.MoveEnd && (i += n, o += c);
  }), {
    ...e.data,
    x1: t,
    x2: i,
    y1: s,
    y2: o
  };
}
function st(e, t) {
  const { size: s, color: i, x1: o, x2: r, y1: n, y2: c } = ze(t);
  e.lineCap = "round", e.lineJoin = "bevel", e.lineWidth = s, e.strokeStyle = i;
  const f = r - o, h = c - n, a = s * 3, l = Math.atan2(h, f);
  e.beginPath(), e.moveTo(o, n), e.lineTo(r, c), e.lineTo(r - a * Math.cos(l - Math.PI / 6), c - a * Math.sin(l - Math.PI / 6)), e.moveTo(r, c), e.lineTo(r - a * Math.cos(l + Math.PI / 6), c - a * Math.sin(l + Math.PI / 6)), e.stroke(), t.isSelected && (X(e, o, n), X(e, r, c));
}
var ue = /* @__PURE__ */ ((e) => (e[e.Move = 0] = "Move", e[e.MoveStart = 1] = "MoveStart", e[e.MoveEnd = 2] = "MoveEnd", e))(ue || {});
function ct() {
  const e = O(), [, t] = J(), [s, i] = U(), [o, r] = H(), n = q(), [c, f] = $(3), [h, a] = $("#ee5126"), l = M(null), u = M(null), d = s === "Arrow", p = g(() => {
    i.set("Arrow"), t.set("default");
  }, [i, t]), w = g(() => {
    d || (p(), r.clearSelect());
  }, [d, p, r]), C = g(
    (x, m) => {
      if (x.name !== "Arrow" || !n.current)
        return;
      const y = x;
      p();
      const { x1: S, y1: z, x2: D, y2: B } = ze(y);
      let k = 0;
      N(n.current.canvas, m, {
        x: S,
        y: z
      }) ? k = 1 : N(n.current.canvas, m, {
        x: D,
        y: B
      }) && (k = 2), u.current = {
        type: _.Edit,
        data: {
          type: k,
          x1: m.clientX,
          y1: m.clientY,
          x2: m.clientX,
          y2: m.clientY
        },
        source: y
      }, r.select(x);
    },
    [n, p, r]
  ), R = g(
    (x) => {
      if (!d || l.current || !n.current)
        return;
      const { left: m, top: y } = n.current.canvas.getBoundingClientRect();
      l.current = {
        name: "Arrow",
        type: _.Source,
        data: {
          size: c,
          color: h,
          x1: x.clientX - m,
          y1: x.clientY - y,
          x2: x.clientX - m,
          y2: x.clientY - y
        },
        editHistory: [],
        draw: st,
        isHit: he
      };
    },
    [d, h, c, n]
  ), b = g(
    (x) => {
      if (!(!d || !n.current)) {
        if (u.current)
          u.current.data.x2 = x.clientX, u.current.data.y2 = x.clientY, o.top !== u.current ? (u.current.source.editHistory.push(u.current), r.push(u.current)) : r.set(o);
        else if (l.current) {
          const { left: m, top: y } = n.current.canvas.getBoundingClientRect();
          l.current.data.x2 = x.clientX - m, l.current.data.y2 = x.clientY - y, o.top !== l.current ? r.push(l.current) : r.set(o);
        }
      }
    },
    [d, o, n, r]
  ), E = g(() => {
    d && (l.current && r.clearSelect(), l.current = null, u.current = null);
  }, [d, r]);
  return ae(C), te(R), ne(b), re(E), /* @__PURE__ */ v.createElement(
    A,
    {
      title: e.operation_arrow_title,
      icon: "icon-arrow",
      checked: d,
      onClick: w,
      option: /* @__PURE__ */ v.createElement(ie, { size: c, color: h, onSizeChange: f, onColorChange: a })
    }
  );
}
function be(e) {
  let { x1: t, y1: s, x2: i, y2: o } = e.data;
  return e.editHistory.forEach(({ data: r }) => {
    const n = r.x2 - r.x1, c = r.y2 - r.y1;
    r.type === I.Move ? (t += n, s += c, i += n, o += c) : r.type === I.ResizeTop ? s += c : r.type === I.ResizeRightTop ? (i += n, s += c) : r.type === I.ResizeRight ? i += n : r.type === I.ResizeRightBottom ? (i += n, o += c) : r.type === I.ResizeBottom ? o += c : r.type === I.ResizeLeftBottom ? (t += n, o += c) : r.type === I.ResizeLeft ? t += n : r.type === I.ResizeLeftTop && (t += n, s += c);
  }), {
    ...e.data,
    x1: t,
    x2: i,
    y1: s,
    y2: o
  };
}
function it(e, t) {
  const { size: s, color: i, x1: o, y1: r, x2: n, y2: c } = be(t);
  e.lineCap = "butt", e.lineJoin = "miter", e.lineWidth = s, e.strokeStyle = i;
  const f = (o + n) / 2, h = (r + c) / 2, a = Math.abs(n - o) / 2, l = Math.abs(c - r) / 2, u = 0.5522848, d = a * u, p = l * u;
  e.beginPath(), e.moveTo(f - a, h), e.bezierCurveTo(f - a, h - p, f - d, h - l, f, h - l), e.bezierCurveTo(f + d, h - l, f + a, h - p, f + a, h), e.bezierCurveTo(f + a, h + p, f + d, h + l, f, h + l), e.bezierCurveTo(f - d, h + l, f - a, h + p, f - a, h), e.closePath(), e.stroke(), t.isSelected && (e.lineWidth = 1, e.strokeStyle = "#000000", e.fillStyle = "#ffffff", e.beginPath(), e.moveTo(o, r), e.lineTo(n, r), e.lineTo(n, c), e.lineTo(o, c), e.closePath(), e.stroke(), X(e, (o + n) / 2, r), X(e, n, r), X(e, n, (r + c) / 2), X(e, n, c), X(e, (o + n) / 2, c), X(e, o, c), X(e, o, (r + c) / 2), X(e, o, r));
}
var I = /* @__PURE__ */ ((e) => (e[e.Move = 0] = "Move", e[e.ResizeTop = 1] = "ResizeTop", e[e.ResizeRightTop = 2] = "ResizeRightTop", e[e.ResizeRight = 3] = "ResizeRight", e[e.ResizeRightBottom = 4] = "ResizeRightBottom", e[e.ResizeBottom = 5] = "ResizeBottom", e[e.ResizeLeftBottom = 6] = "ResizeLeftBottom", e[e.ResizeLeft = 7] = "ResizeLeft", e[e.ResizeLeftTop = 8] = "ResizeLeftTop", e))(I || {});
function at() {
  const e = O(), [t, s] = H(), [i, o] = U(), [, r] = J(), n = q(), [c, f] = $(3), [h, a] = $("#ee5126"), l = M(null), u = M(null), d = i === "Ellipse", p = g(() => {
    o.set("Ellipse"), r.set("crosshair");
  }, [o, r]), w = g(() => {
    d || (p(), s.clearSelect());
  }, [d, p, s]), C = g(
    (x, m) => {
      if (x.name !== "Ellipse" || !n.current)
        return;
      const y = x;
      p();
      const { x1: S, y1: z, x2: D, y2: B } = be(y);
      let k = 0;
      N(n.current.canvas, m, {
        x: (S + D) / 2,
        y: z
      }) ? k = 1 : N(n.current.canvas, m, {
        x: D,
        y: z
      }) ? k = 2 : N(n.current.canvas, m, {
        x: D,
        y: (z + B) / 2
      }) ? k = 3 : N(n.current.canvas, m, {
        x: D,
        y: B
      }) ? k = 4 : N(n.current.canvas, m, {
        x: (S + D) / 2,
        y: B
      }) ? k = 5 : N(n.current.canvas, m, {
        x: S,
        y: B
      }) ? k = 6 : N(n.current.canvas, m, {
        x: S,
        y: (z + B) / 2
      }) ? k = 7 : N(n.current.canvas, m, {
        x: S,
        y: z
      }) && (k = 8), u.current = {
        type: _.Edit,
        data: {
          type: k,
          x1: m.clientX,
          y1: m.clientY,
          x2: m.clientX,
          y2: m.clientY
        },
        source: y
      }, s.select(x);
    },
    [n, p, s]
  ), R = g(
    (x) => {
      if (!d || !n.current || l.current)
        return;
      const { left: m, top: y } = n.current.canvas.getBoundingClientRect(), S = x.clientX - m, z = x.clientY - y;
      l.current = {
        name: "Ellipse",
        type: _.Source,
        data: {
          size: c,
          color: h,
          x1: S,
          y1: z,
          x2: S,
          y2: z
        },
        editHistory: [],
        draw: it,
        isHit: he
      };
    },
    [d, c, h, n]
  ), b = g(
    (x) => {
      if (!(!d || !n.current)) {
        if (u.current)
          u.current.data.x2 = x.clientX, u.current.data.y2 = x.clientY, t.top !== u.current ? (u.current.source.editHistory.push(u.current), s.push(u.current)) : s.set(t);
        else if (l.current) {
          const { left: m, top: y } = n.current.canvas.getBoundingClientRect();
          l.current.data.x2 = x.clientX - m, l.current.data.y2 = x.clientY - y, t.top !== l.current ? s.push(l.current) : s.set(t);
        }
      }
    },
    [d, n, t, s]
  ), E = g(() => {
    d && (l.current && s.clearSelect(), l.current = null, u.current = null);
  }, [d, s]);
  return ae(C), te(R), ne(b), re(E), /* @__PURE__ */ v.createElement(
    A,
    {
      title: e.operation_ellipse_title,
      icon: "icon-ellipse",
      checked: d,
      onClick: w,
      option: /* @__PURE__ */ v.createElement(ie, { size: c, color: h, onSizeChange: f, onColorChange: a })
    }
  );
}
function ke(e) {
  let { x1: t, y1: s, x2: i, y2: o } = e.data;
  return e.editHistory.forEach(({ data: r }) => {
    const n = r.x2 - r.x1, c = r.y2 - r.y1;
    r.type === W.Move ? (t += n, s += c, i += n, o += c) : r.type === W.ResizeTop ? s += c : r.type === W.ResizeRightTop ? (i += n, s += c) : r.type === W.ResizeRight ? i += n : r.type === W.ResizeRightBottom ? (i += n, o += c) : r.type === W.ResizeBottom ? o += c : r.type === W.ResizeLeftBottom ? (t += n, o += c) : r.type === W.ResizeLeft ? t += n : r.type === W.ResizeLeftTop && (t += n, s += c);
  }), {
    ...e.data,
    x1: t,
    x2: i,
    y1: s,
    y2: o
  };
}
function lt(e, t) {
  const { size: s, color: i, x1: o, y1: r, x2: n, y2: c } = ke(t);
  e.lineCap = "butt", e.lineJoin = "miter", e.lineWidth = s, e.strokeStyle = i, e.beginPath(), e.moveTo(o, r), e.lineTo(n, r), e.lineTo(n, c), e.lineTo(o, c), e.closePath(), e.stroke(), t.isSelected && (e.lineWidth = 1, e.strokeStyle = "#000000", e.fillStyle = "#ffffff", X(e, (o + n) / 2, r), X(e, n, r), X(e, n, (r + c) / 2), X(e, n, c), X(e, (o + n) / 2, c), X(e, o, c), X(e, o, (r + c) / 2), X(e, o, r));
}
var W = /* @__PURE__ */ ((e) => (e[e.Move = 0] = "Move", e[e.ResizeTop = 1] = "ResizeTop", e[e.ResizeRightTop = 2] = "ResizeRightTop", e[e.ResizeRight = 3] = "ResizeRight", e[e.ResizeRightBottom = 4] = "ResizeRightBottom", e[e.ResizeBottom = 5] = "ResizeBottom", e[e.ResizeLeftBottom = 6] = "ResizeLeftBottom", e[e.ResizeLeft = 7] = "ResizeLeft", e[e.ResizeLeftTop = 8] = "ResizeLeftTop", e))(W || {});
function ut() {
  const e = O(), [t, s] = H(), [i, o] = U(), [, r] = J(), n = q(), [c, f] = $(3), [h, a] = $("#ee5126"), l = M(null), u = M(null), d = i === "Rectangle", p = g(() => {
    o.set("Rectangle"), r.set("crosshair");
  }, [o, r]), w = g(() => {
    d || (p(), s.clearSelect());
  }, [d, p, s]), C = g(
    (x, m) => {
      if (x.name !== "Rectangle" || !n.current)
        return;
      const y = x;
      p();
      const { x1: S, y1: z, x2: D, y2: B } = ke(y);
      let k = 0;
      N(n.current.canvas, m, {
        x: (S + D) / 2,
        y: z
      }) ? k = 1 : N(n.current.canvas, m, {
        x: D,
        y: z
      }) ? k = 2 : N(n.current.canvas, m, {
        x: D,
        y: (z + B) / 2
      }) ? k = 3 : N(n.current.canvas, m, {
        x: D,
        y: B
      }) ? k = 4 : N(n.current.canvas, m, {
        x: (S + D) / 2,
        y: B
      }) ? k = 5 : N(n.current.canvas, m, {
        x: S,
        y: B
      }) ? k = 6 : N(n.current.canvas, m, {
        x: S,
        y: (z + B) / 2
      }) ? k = 7 : N(n.current.canvas, m, {
        x: S,
        y: z
      }) && (k = 8), u.current = {
        type: _.Edit,
        data: {
          type: k,
          x1: m.clientX,
          y1: m.clientY,
          x2: m.clientX,
          y2: m.clientY
        },
        source: x
      }, s.select(x);
    },
    [n, p, s]
  ), R = g(
    (x) => {
      if (!d || !n.current || l.current)
        return;
      const { left: m, top: y } = n.current.canvas.getBoundingClientRect(), S = x.clientX - m, z = x.clientY - y;
      l.current = {
        name: "Rectangle",
        type: _.Source,
        data: {
          size: c,
          color: h,
          x1: S,
          y1: z,
          x2: S,
          y2: z
        },
        editHistory: [],
        draw: lt,
        isHit: he
      };
    },
    [d, c, h, n]
  ), b = g(
    (x) => {
      if (!(!d || !n.current)) {
        if (u.current)
          u.current.data.x2 = x.clientX, u.current.data.y2 = x.clientY, t.top !== u.current ? (u.current.source.editHistory.push(u.current), s.push(u.current)) : s.set(t);
        else if (l.current) {
          const { left: m, top: y } = n.current.canvas.getBoundingClientRect(), S = l.current.data;
          S.x2 = x.clientX - m, S.y2 = x.clientY - y, t.top !== l.current ? s.push(l.current) : s.set(t);
        }
      }
    },
    [d, n, t, s]
  ), E = g(() => {
    d && (l.current && s.clearSelect(), l.current = null, u.current = null);
  }, [d, s]);
  return ae(C), te(R), ne(b), re(E), /* @__PURE__ */ v.createElement(
    A,
    {
      title: e.operation_rectangle_title,
      icon: "icon-rectangle",
      checked: d,
      onClick: w,
      option: /* @__PURE__ */ v.createElement(ie, { size: c, color: h, onSizeChange: f, onColorChange: a })
    }
  );
}
const ft = [ut, at, ct, ot, nt, Je, "|", Ve, Oe, "|", Fe, We, Ie];
const Ee = v.createContext(null), ht = F(function() {
  const { width: t, height: s } = Y(), [i] = Z(), [o, r] = $(null), [n, c] = $(null), f = M(null), h = g((l) => {
    l.stopPropagation();
  }, []), a = g((l) => {
    l.preventDefault(), l.stopPropagation();
  }, []);
  return T(() => {
    if (!i || !f.current)
      return;
    const l = f.current.getBoundingClientRect();
    let u = i.x + i.width - l.width, d = i.y + i.height + 10;
    u < 0 && (u = 0), u > t - l.width && (u = t - l.width), d > s - l.height && (d = s - l.height - 10), (!n || Math.abs(n.x - u) > 1 || Math.abs(n.y - d) > 1) && c({
      x: u,
      y: d
    }), (!o || Math.abs(o.x - l.x) > 1 || Math.abs(o.y - l.y) > 1 || Math.abs(o.width - l.width) > 1 || Math.abs(o.height - l.height) > 1) && r({
      x: l.x,
      y: l.y,
      width: l.width,
      height: l.height
    });
  }), i ? /* @__PURE__ */ v.createElement(Ee.Provider, { value: o }, /* @__PURE__ */ v.createElement(
    "div",
    {
      ref: f,
      className: "screenshots-operations",
      style: {
        visibility: n ? "visible" : "hidden",
        transform: `translate(${(n == null ? void 0 : n.x) ?? 0}px, ${(n == null ? void 0 : n.y) ?? 0}px)`
      },
      onDoubleClick: h,
      onContextMenu: a
    },
    /* @__PURE__ */ v.createElement("div", { className: "screenshots-operations-buttons" }, ft.map((l, u) => l === "|" ? /* @__PURE__ */ v.createElement("div", { key: u, className: "screenshots-operations-divider" }) : /* @__PURE__ */ v.createElement(l, { key: u })))
  )) : null;
});
function dt(e) {
  const [t, s] = $(null);
  return T(() => {
    if (s(null), e == null)
      return;
    const i = document.createElement("img"), o = () => s(i), r = () => s(null);
    return i.addEventListener("load", o), i.addEventListener("error", r), i.src = e, () => {
      i.removeEventListener("load", o), i.removeEventListener("error", r);
    };
  }, [e]), t;
}
function pt({ url: e, width: t, height: s, lang: i, className: o, saveResult: r, ...n }) {
  const c = dt(e), f = M(null), h = M({}), [a, l] = $({
    index: -1,
    stack: []
  }), [u, d] = $(null), [p, w] = $("move"), [C, R] = $(void 0), b = {
    url: e,
    width: t,
    height: s,
    image: c,
    lang: {
      ...we,
      ...i
    },
    emiterRef: h,
    canvasContextRef: f,
    history: a,
    bounds: u,
    cursor: p,
    operation: C
  }, E = g(
    (B, ...k) => {
      const V = n[B];
      typeof V == "function" && V(...k);
    },
    [n]
  ), x = {
    call: E,
    setHistory: l,
    setBounds: d,
    setCursor: w,
    setOperation: R
  }, m = ["screenshots"];
  o && m.push(o);
  const y = () => {
    h.current = {}, l({
      index: -1,
      stack: []
    }), d(null), w("move"), R(void 0);
  }, S = g(
    async (B) => {
      if (!(B.button !== 0 || !c))
        if (u && f.current)
          fe({
            image: c,
            width: t,
            height: s,
            history: a,
            bounds: u
          }).then((k) => {
            E("onOk", k, u), y();
          });
        else {
          const k = {
            x: 0,
            y: 0,
            width: t,
            height: s
          };
          fe({
            image: c,
            width: t,
            height: s,
            history: a,
            bounds: k
          }).then((V) => {
            E("onOk", V, k), y();
          });
        }
    },
    [c, a, u, t, s, E]
  ), z = g(
    (B) => {
      B.button === 2 && (B.preventDefault(), E("onCancel"), y());
    },
    [E]
  );
  G(() => {
    y();
  }, [e]);
  const D = M(null);
  return G(() => {
    !r || D.current === r.token || (D.current = r.token, r.isSaved && y());
  }, [r]), /* @__PURE__ */ v.createElement(ye.Provider, { value: { store: b, dispatcher: x } }, /* @__PURE__ */ v.createElement(
    "div",
    {
      className: m.join(" "),
      style: { width: t, height: s },
      onDoubleClick: S,
      onContextMenu: z
    },
    /* @__PURE__ */ v.createElement(Pe, null),
    /* @__PURE__ */ v.createElement(He, { ref: f }),
    /* @__PURE__ */ v.createElement(ht, null)
  ));
}
export {
  pt as default
};
