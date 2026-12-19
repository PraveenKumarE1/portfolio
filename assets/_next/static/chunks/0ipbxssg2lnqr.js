(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  22016,
  (e, t, r) => {
    "use strict";
    (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
    var n = {
      default: function () {
        return y;
      },
      useLinkStatus: function () {
        return b;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = e.r(90809),
      l = e.r(43476),
      u = o._(e.r(71645)),
      i = e.r(95057),
      s = e.r(8372),
      c = e.r(18581),
      d = e.r(18967),
      f = e.r(5550),
      p = e.r(88540),
      m = e.r(91949),
      h = e.r(73668),
      v = e.r(9396);
    function y(t) {
      var r;
      let n,
        a,
        o,
        [y, b] = (0, u.useOptimistic)(m.IDLE_LINK_STATUS),
        P = (0, u.useRef)(null),
        {
          href: j,
          as: _,
          children: x,
          prefetch: E = null,
          passHref: C,
          replace: w,
          shallow: S,
          scroll: T,
          onClick: O,
          onMouseEnter: k,
          onTouchStart: A,
          legacyBehavior: L = !1,
          onNavigate: M,
          transitionTypes: R,
          ref: F,
          unstable_dynamicOnHover: N,
          ...D
        } = t;
      ((n = x),
        L && ("string" == typeof n || "number" == typeof n) && (n = (0, l.jsx)("a", { children: n })));
      let I = u.default.useContext(s.AppRouterContext),
        B = !1 !== E,
        U = !1 === E ? "none" : !0 === E ? "full" : "auto",
        H = "none" !== U ? ("auto" === U ? v.FetchStrategy.PPR : v.FetchStrategy.Full) : v.FetchStrategy.PPR,
        $ = "string" == typeof (r = _ || j) ? r : (0, i.formatUrl)(r);
      if (L) {
        if (n?.$$typeof === Symbol.for("react.lazy"))
          throw Error(
            "`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.",
          );
        a = u.default.Children.only(n);
      }
      let K = L ? a && "object" == typeof a && a.ref : F,
        V,
        W = u.default.useCallback(
          (e) => (
            null !== I && (P.current = (0, m.mountLinkInstance)(e, $, I, H, B, b, V)),
            () => {
              (P.current && ((0, m.unmountLinkForCurrentNavigation)(P.current), (P.current = null)),
                (0, m.unmountPrefetchableInstance)(e));
            }
          ),
          [B, $, I, H, b, V],
        ),
        G = {
          ref: (0, c.useMergedRef)(W, K),
          onClick(t) {
            (L || "function" != typeof O || O(t),
              L && a.props && "function" == typeof a.props.onClick && a.props.onClick(t),
              !I ||
                t.defaultPrevented ||
                (function (t, r, n, a, o, l, u, i = "none") {
                  if ("u" > typeof window) {
                    let s,
                      { nodeName: c } = t.currentTarget;
                    if (
                      ("A" === c.toUpperCase() &&
                        (((s = t.currentTarget.getAttribute("target")) && "_self" !== s) ||
                          t.metaKey ||
                          t.ctrlKey ||
                          t.shiftKey ||
                          t.altKey ||
                          (t.nativeEvent && 2 === t.nativeEvent.which))) ||
                      t.currentTarget.hasAttribute("download")
                    )
                      return;
                    if (!(0, h.isLocalURL)(r)) {
                      a && (t.preventDefault(), location.replace(r));
                      return;
                    }
                    if ((t.preventDefault(), l)) {
                      let e = !1;
                      if (
                        (l({
                          preventDefault: () => {
                            e = !0;
                          },
                        }),
                        e)
                      )
                        return;
                    }
                    let { navigate: d } = e.r(32916);
                    d(
                      r,
                      a ? "replace" : "push",
                      !1 === o ? p.ScrollBehavior.NoScroll : p.ScrollBehavior.Default,
                      n.current,
                      u,
                      i,
                    );
                  }
                })(t, $, P, w, T, M, R, U));
          },
          onMouseEnter(e) {
            (L || "function" != typeof k || k(e),
              L && a.props && "function" == typeof a.props.onMouseEnter && a.props.onMouseEnter(e),
              I && B && (0, m.onNavigationIntent)(e.currentTarget, !0 === N));
          },
          onTouchStart: function (e) {
            (L || "function" != typeof A || A(e),
              L && a.props && "function" == typeof a.props.onTouchStart && a.props.onTouchStart(e),
              I && B && (0, m.onNavigationIntent)(e.currentTarget, !0 === N));
          },
        };
      return (
        (0, d.isAbsoluteUrl)($)
          ? (G.href = $)
          : (L && !C && ("a" !== a.type || "href" in a.props)) || (G.href = (0, f.addBasePath)($)),
        (o = L ? u.default.cloneElement(a, G) : (0, l.jsx)("a", { ...D, ...G, children: n })),
        (0, l.jsx)(g.Provider, { value: y, children: o })
      );
    }
    let g = (0, u.createContext)(m.IDLE_LINK_STATUS),
      b = () => (0, u.useContext)(g);
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  28298,
  (e, t, r) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "useRouterBFCache", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let n = e.r(71645);
    function a(e, t, r) {
      let [a, o] = (0, n.useState)(() => ({ tree: e, renderTree: t, stateKey: r, next: null }));
      if (a.tree === e) return a;
      let l = { tree: e, renderTree: t, stateKey: r, next: null },
        u = 1,
        i = a,
        s = l;
      for (; null !== i && u < 1;) {
        if (i.stateKey === r) {
          s.next = i.next;
          break;
        }
        {
          u++;
          let e = { tree: i.tree, renderTree: i.renderTree, stateKey: i.stateKey, next: null };
          ((s.next = e), (s = e));
        }
        i = i.next;
      }
      return (o(l), l);
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  15783,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      createClientParams: function () {
        return o.createRenderParamsFromClient;
      },
      createClientSearchParams: function () {
        return l.createRenderSearchParamsFromClient;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = e.r(97689),
      l = e.r(66996);
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  47257,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "ClientPageRoot", {
        enumerable: !0,
        get: function () {
          return s;
        },
      }));
    let n = e.r(43476),
      a = e.r(8372),
      o = e.r(71645),
      l = e.r(33906),
      u = e.r(61994),
      i = e.r(15783);
    function s({ Component: e, serverProvidedParams: t }) {
      let r, c;
      if (null !== t) ((r = t.searchParams), (c = t.params));
      else {
        let e = (0, o.use)(a.LayoutRouterContext);
        ((c = null !== e ? e.parentParams : {}),
          (r = (0, l.urlSearchParamsToParsedUrlQuery)((0, o.use)(u.SearchParamsContext))));
      }
      let d = (0, i.createClientSearchParams)(r),
        f = (0, i.createClientParams)(c);
      return (0, n.jsx)(e, { params: f, searchParams: d });
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  92825,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "ClientSegmentRoot", {
        enumerable: !0,
        get: function () {
          return u;
        },
      }));
    let n = e.r(43476),
      a = e.r(8372),
      o = e.r(71645),
      l = e.r(15783);
    function u({ Component: e, slots: t, serverProvidedParams: r }) {
      let i;
      if (null !== r) i = r.params;
      else {
        let e = (0, o.use)(a.LayoutRouterContext);
        i = null !== e ? e.parentParams : {};
      }
      let s = (0, l.createClientParams)(i);
      return (0, n.jsx)(e, { ...t, params: s });
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  68017,
  (e, t, r) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "HTTPAccessFallbackBoundary", {
        enumerable: !0,
        get: function () {
          return c;
        },
      }));
    let n = e.r(90809),
      a = e.r(43476),
      o = n._(e.r(71645)),
      l = e.r(90373),
      u = e.r(54394),
      i = e.r(8372);
    class s extends o.default.Component {
      constructor(e) {
        (super(e), (this.state = { triggeredStatus: void 0, previousPathname: e.pathname }));
      }
      componentDidCatch() {}
      static getDerivedStateFromError(e) {
        if ((0, u.isHTTPAccessFallbackError)(e))
          return { triggeredStatus: (0, u.getAccessFallbackHTTPStatus)(e) };
        throw e;
      }
      static getDerivedStateFromProps(e, t) {
        return e.pathname !== t.previousPathname && t.triggeredStatus
          ? { triggeredStatus: void 0, previousPathname: e.pathname }
          : { triggeredStatus: t.triggeredStatus, previousPathname: e.pathname };
      }
      render() {
        let { notFound: e, forbidden: t, unauthorized: r, children: n } = this.props,
          { triggeredStatus: o } = this.state,
          l = {
            [u.HTTPAccessErrorStatus.NOT_FOUND]: e,
            [u.HTTPAccessErrorStatus.FORBIDDEN]: t,
            [u.HTTPAccessErrorStatus.UNAUTHORIZED]: r,
          };
        if (o) {
          let i = o === u.HTTPAccessErrorStatus.NOT_FOUND && e,
            s = o === u.HTTPAccessErrorStatus.FORBIDDEN && t,
            c = o === u.HTTPAccessErrorStatus.UNAUTHORIZED && r;
          return i || s || c
            ? (0, a.jsxs)(a.Fragment, {
                children: [(0, a.jsx)("meta", { name: "robots", content: "noindex" }), !1, l[o]],
              })
            : n;
        }
        return n;
      }
    }
    function c({ notFound: e, forbidden: t, unauthorized: r, children: n }) {
      let u = (0, l.useUntrackedPathname)(),
        d = (0, o.useContext)(i.MissingSlotContext);
      return e || t || r
        ? (0, a.jsx)(s, {
            pathname: u,
            notFound: e,
            forbidden: t,
            unauthorized: r,
            missingSlots: d,
            children: n,
          })
        : (0, a.jsx)(a.Fragment, { children: n });
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  77694,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      InstantValidationBoundaryContext: function () {
        return o.InstantValidationBoundaryContext;
      },
      PlaceValidationBoundaryBelowThisLevel: function () {
        return o.PlaceValidationBoundaryBelowThisLevel;
      },
      RenderValidationBoundaryAtThisLevel: function () {
        return o.RenderValidationBoundaryAtThisLevel;
      },
      SlotMarker: function () {
        return o.SlotMarker;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = e.r(22976);
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  22976,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      InstantValidationBoundaryContext: function () {
        return o;
      },
      PlaceValidationBoundaryBelowThisLevel: function () {
        return l;
      },
      RenderValidationBoundaryAtThisLevel: function () {
        return u;
      },
      SlotMarker: function () {
        return i;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = null,
      l = null,
      u = null,
      i = null;
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  39756,
  (e, t, r) => {
    "use strict";
    (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
    var n = {
      LoadingBoundaryProvider: function () {
        return x;
      },
      default: function () {
        return C;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = e.r(90809),
      l = e.r(43476),
      u = o._(e.r(71645)),
      i = e.r(8372),
      s = e.r(1244),
      c = e.r(72383),
      d = e.r(91915),
      f = e.r(58442),
      p = e.r(68017);
    e.r(77694);
    let m = e.r(27828),
      h = e.r(28298);
    e.r(74180);
    let v = e.r(61994),
      y = e.r(33906),
      g = e.r(24988);
    function b(e, t, r) {
      let n = e.getClientRects();
      if (0 === n.length) return 0;
      let a = 1 / 0;
      for (let e = 0; e < n.length; e++) {
        let t = n[e];
        t.top < a && (a = t.top);
      }
      return a >= r() && a <= t ? 1 : 2;
    }
    function P(e) {
      let t = u.default.useRef(null);
      return (
        (0, u.useLayoutEffect)(
          () => {
            let { scrollRef: r, renderTree: n } = e,
              a = r.forceScroll ? r.scrollRef : n.data.scrollRef;
            if (null === a || !a.current) return;
            let o = null,
              l = r.hashFragment;
            if (l) {
              if (
                null ===
                (o =
                  "top" === l
                    ? document.body
                    : (document.getElementById(l) ?? document.getElementsByName(l)[0] ?? null))
              ) {
                ((a.current = !1), (r.onlyHashChange = !1), (r.hashFragment = null));
                return;
              }
            } else o = t.current;
            if (null === o) return;
            let u = !1;
            ((0, d.disableSmoothScrollDuringRouteTransition)(
              () => {
                let e = document.documentElement,
                  t = null,
                  r = null,
                  n = null,
                  i = () => {
                    var r;
                    let a, o;
                    return (
                      null === n &&
                        ((r = t),
                        (n =
                          !Number.isFinite(
                            (o = Number.parseFloat((a = getComputedStyle(e).scrollPaddingTop))),
                          ) || o < 0
                            ? 0
                            : a.endsWith("px")
                              ? o
                              : a.endsWith("%")
                                ? (o / 100) * r
                                : 0)),
                      n
                    );
                  };
                (l || ((t = e.clientHeight), 0 !== (r = b(o, t, i)))) &&
                  (((u = !0), (a.current = !1), l)
                    ? o.scrollIntoView()
                    : 1 !== r && ((e.scrollTop = 0), 2 === b(o, t, i) && o.scrollIntoView()));
              },
              { dontForceLayout: !0, onlyHashChange: r.onlyHashChange },
            ),
              u && ((r.onlyHashChange = !1), (r.hashFragment = null)));
          },
          void 0,
        ),
        (0, l.jsx)(u.Fragment, { ref: t, children: e.children })
      );
    }
    function j({ children: e, renderTree: t }) {
      let r = (0, u.useContext)(i.GlobalLayoutRouterContext);
      if (!r) throw Error("invariant global layout router not mounted");
      return (0, l.jsx)(P, { scrollRef: r.scrollRef, renderTree: t, children: e });
    }
    function _({
      tree: e,
      segmentPath: t,
      debugNameContext: r,
      renderTree: n,
      params: a,
      url: o,
      isActive: c,
    }) {
      let d,
        f = (0, u.useContext)(i.GlobalLayoutRouterContext);
      if (((0, u.useContext)(v.NavigationPromisesContext), !f))
        throw Error("invariant global layout router not mounted");
      let p = null !== n.data.prefetchRsc ? n.data.prefetchRsc : n.data.rsc,
        m = (0, u.useDeferredValue)(n.data.rsc, p);
      if ((0, g.isDeferredRsc)(m)) {
        let e = (0, u.use)(m);
        (null === e && (0, u.use)(s.unresolvedThenable), (d = e));
      } else (null === m && (0, u.use)(s.unresolvedThenable), (d = m));
      let h = d;
      return (0, l.jsx)(i.LayoutRouterContext.Provider, {
        value: {
          parentTree: e,
          parentRenderTree: n,
          parentSegmentPath: t,
          parentParams: a,
          parentLoadingData: null,
          debugNameContext: r,
          url: o,
          isActive: c,
        },
        children: h,
      });
    }
    function x({ loading: e, children: t }) {
      let r = (0, u.use)(i.LayoutRouterContext);
      return null === r
        ? t
        : (0, l.jsx)(i.LayoutRouterContext.Provider, {
            value: {
              parentTree: r.parentTree,
              parentRenderTree: r.parentRenderTree,
              parentSegmentPath: r.parentSegmentPath,
              parentParams: r.parentParams,
              parentLoadingData: e,
              debugNameContext: r.debugNameContext,
              url: r.url,
              isActive: r.isActive,
            },
            children: t,
          });
    }
    function E({ name: e, loading: t, children: r }) {
      if (null !== t) {
        let n = t[0],
          a = t[1],
          o = t[2];
        return (0, l.jsx)(u.Suspense, {
          name: e,
          fallback: (0, l.jsxs)(l.Fragment, { children: [a, o, n] }),
          children: r,
        });
      }
      return (0, l.jsx)(l.Fragment, { children: r });
    }
    function C({
      parallelRouterKey: e,
      error: t,
      errorStyles: r,
      errorScripts: n,
      templateStyles: a,
      templateScripts: o,
      template: d,
      notFound: v,
      forbidden: g,
      unauthorized: b,
      segmentViewBoundaries: P,
    }) {
      let x = (0, u.useContext)(i.LayoutRouterContext);
      if (!x) throw Error("invariant expected layout router to be mounted");
      let {
          parentTree: w,
          parentRenderTree: S,
          parentSegmentPath: T,
          parentParams: O,
          parentLoadingData: k,
          url: A,
          isActive: L,
          debugNameContext: M,
        } = x,
        R = w[0],
        F = null === T ? [e] : T.concat([R, e]),
        N = w[1][e],
        D = S.slots?.get(e);
      (void 0 === N || void 0 === D) && (0, u.use)(s.unresolvedThenable);
      let I = N[0],
        B = (0, m.createSegmentKey)(I),
        U = (0, h.useRouterBFCache)(N, D, B),
        H = [];
      do {
        let e = U.tree,
          u = U.renderTree,
          s = U.stateKey,
          m = e[0],
          h = O;
        if (Array.isArray(m)) {
          let e = m[0],
            t = m[1],
            r = m[2],
            n = (0, y.getParamValueFromCacheKey)(t, r);
          null !== n && (h = { ...O, [e]: n });
        }
        let P = (function (e) {
            if ("/" === e) return "/";
            if ("string" == typeof e)
              if ("(__SLOT__)" === e) return;
              else return e + "/";
            return e[1] + "/";
          })(m),
          x = P ?? M,
          C = void 0 === P ? void 0 : M,
          w = (0, l.jsxs)(j, {
            renderTree: u,
            children: [
              (0, l.jsx)(c.ErrorBoundary, {
                errorComponent: t,
                errorStyles: r,
                errorScripts: n,
                children: (0, l.jsx)(E, {
                  name: C,
                  loading: k,
                  children: (0, l.jsx)(p.HTTPAccessFallbackBoundary, {
                    notFound: v,
                    forbidden: g,
                    unauthorized: b,
                    children: (0, l.jsxs)(f.RedirectBoundary, {
                      children: [
                        (0, l.jsx)(_, {
                          url: A,
                          tree: e,
                          params: h,
                          renderTree: u,
                          segmentPath: F,
                          debugNameContext: x,
                          isActive: L && s === B,
                        }),
                        null,
                      ],
                    }),
                  }),
                }),
              }),
              null,
            ],
          }),
          S = (0, l.jsxs)(i.TemplateContext.Provider, { value: w, children: [a, o, d] }, s);
        (H.push(S), (U = U.next));
      } while (null !== U);
      return H;
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  37457,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return u;
        },
      }));
    let n = e.r(90809),
      a = e.r(43476),
      o = n._(e.r(71645)),
      l = e.r(8372);
    function u() {
      let e = (0, o.useContext)(l.TemplateContext);
      return (0, a.jsx)(a.Fragment, { children: e });
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  97689,
  (e, t, r) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "createRenderParamsFromClient", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
    let n = e.r(6831).createRenderParamsFromClient;
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  6831,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "createRenderParamsFromClient", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let n = new WeakMap();
    function a(e) {
      let t = n.get(e);
      if (t) return t;
      let r = Promise.resolve(e);
      return ((r.status = "fulfilled"), (r.value = e), n.set(e, r), r);
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  66996,
  (e, t, r) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "createRenderSearchParamsFromClient", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
    let n = e.r(93504).createRenderSearchParamsFromClient;
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  93504,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "createRenderSearchParamsFromClient", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let n = new WeakMap();
    function a(e) {
      let t = n.get(e);
      if (t) return t;
      let r = Promise.resolve(e);
      return ((r.status = "fulfilled"), (r.value = e), n.set(e, r), r);
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  18581,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let n = e.r(71645);
    function a(e, t) {
      let r = (0, n.useRef)(null),
        a = (0, n.useRef)(null);
      return (0, n.useCallback)(
        (n) => {
          if (null === n) {
            let e = r.current;
            e && ((r.current = null), e());
            let t = a.current;
            t && ((a.current = null), t());
          } else (e && (r.current = o(e, n)), t && (a.current = o(t, n)));
        },
        [e, t],
      );
    }
    function o(e, t) {
      if ("function" != typeof e)
        return (
          (e.current = t),
          () => {
            e.current = null;
          }
        );
      {
        let r = e(t);
        return "function" == typeof r ? r : () => e(null);
      }
    }
    ("function" == typeof r.default || ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  27201,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "IconMark", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let n = e.r(43476),
      a = () => ("u" > typeof window ? null : (0, n.jsx)("meta", { name: "«nxt-icon»" }));
  },
  91915,
  (e, t, r) => {
    "use strict";
    function n(e, t = {}) {
      if (t.onlyHashChange) return void e();
      let r = document.documentElement;
      if ("smooth" !== r.dataset.scrollBehavior) return void e();
      let a = r.style.scrollBehavior;
      ((r.style.scrollBehavior = "auto"),
        t.dontForceLayout || r.getClientRects(),
        e(),
        (r.style.scrollBehavior = a));
    }
    (e.i(47167),
      Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "disableSmoothScrollDuringRouteTransition", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
  },
  95057,
  (e, t, r) => {
    "use strict";
    (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
    var n = {
      formatUrl: function () {
        return u;
      },
      formatWithValidation: function () {
        return s;
      },
      urlObjectKeys: function () {
        return i;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = e.r(90809)._(e.r(98183)),
      l = /https?|ftp|gopher|file/;
    function u(e) {
      let { auth: t, hostname: r } = e,
        n = e.protocol || "",
        a = e.pathname || "",
        u = e.hash || "",
        i = e.query || "",
        s = !1;
      ((t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : ""),
        e.host
          ? (s = t + e.host)
          : r && ((s = t + (~r.indexOf(":") ? `[${r}]` : r)), e.port && (s += ":" + e.port)),
        i && "object" == typeof i && (i = String(o.urlQueryToSearchParams(i))));
      let c = e.search || (i && `?${i}`) || "";
      return (
        n && !n.endsWith(":") && (n += ":"),
        e.slashes || ((!n || l.test(n)) && !1 !== s)
          ? ((s = "//" + (s || "")), a && "/" !== a[0] && (a = "/" + a))
          : s || (s = ""),
        u && "#" !== u[0] && (u = "#" + u),
        c && "?" !== c[0] && (c = "?" + c),
        (a = a.replace(/[?#]/g, encodeURIComponent)),
        (c = c.replace("#", "%23")),
        `${n}${s}${a}${c}${u}`
      );
    }
    let i = [
      "auth",
      "hash",
      "host",
      "hostname",
      "href",
      "path",
      "pathname",
      "port",
      "protocol",
      "query",
      "search",
      "slashes",
    ];
    function s(e) {
      return u(e);
    }
  },
  73668,
  (e, t, r) => {
    "use strict";
    (Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function () {
          return o;
        },
      }));
    let n = e.r(18967),
      a = e.r(52817);
    function o(e) {
      if (!(0, n.isAbsoluteUrl)(e)) return !0;
      try {
        let t = (0, n.getLocationOrigin)(),
          r = new URL(e, t);
        return r.origin === t && (0, a.hasBasePath)(r.pathname);
      } catch (e) {
        return !1;
      }
    }
  },
  18967,
  (e, t, r) => {
    "use strict";
    (e.i(47167), Object.defineProperty(r, "__esModule", { value: !0 }));
    var n = {
      DecodeError: function () {
        return y;
      },
      MiddlewareNotFoundError: function () {
        return j;
      },
      MissingStaticPage: function () {
        return P;
      },
      NormalizeError: function () {
        return g;
      },
      PageNotFoundError: function () {
        return b;
      },
      SP: function () {
        return h;
      },
      ST: function () {
        return v;
      },
      WEB_VITALS: function () {
        return o;
      },
      execOnce: function () {
        return l;
      },
      getDisplayName: function () {
        return d;
      },
      getLocationOrigin: function () {
        return s;
      },
      getURL: function () {
        return c;
      },
      isAbsoluteUrl: function () {
        return i;
      },
      isResSent: function () {
        return f;
      },
      loadGetInitialProps: function () {
        return m;
      },
      normalizeRepeatedSlashes: function () {
        return p;
      },
      stringifyError: function () {
        return _;
      },
    };
    for (var a in n) Object.defineProperty(r, a, { enumerable: !0, get: n[a] });
    let o = ["CLS", "FCP", "INP", "LCP", "TTFB"];
    function l(e) {
      let t,
        r = !1;
      return (...n) => (r || ((r = !0), (t = e(...n))), t);
    }
    let u = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
      i = (e) => {
        let t = e.charCodeAt(0);
        return !!((t >= 65 && t <= 90) || (t >= 97 && t <= 122)) && u.test(e);
      };
    function s() {
      let { protocol: e, hostname: t, port: r } = window.location;
      return `${e}//${t}${r ? ":" + r : ""}`;
    }
    function c() {
      let { href: e } = window.location,
        t = s();
      return e.substring(t.length);
    }
    function d(e) {
      return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
    }
    function f(e) {
      return e.finished || e.headersSent;
    }
    function p(e) {
      let t = e.split("?");
      return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "");
    }
    async function m(e, t) {
      let r = t.res || (t.ctx && t.ctx.res);
      if (!e.getInitialProps) return t.ctx && t.Component ? { pageProps: await m(t.Component, t.ctx) } : {};
      let n = await e.getInitialProps(t);
      if (r && f(r)) return n;
      if (!n)
        throw Error(`"${d(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`);
      return n;
    }
    let h = "u" > typeof performance,
      v = h && ["mark", "measure", "getEntriesByName"].every((e) => "function" == typeof performance[e]);
    class y extends Error {}
    class g extends Error {}
    class b extends Error {
      constructor(e) {
        (super(),
          (this.code = "ENOENT"),
          (this.name = "PageNotFoundError"),
          (this.message = `Cannot find module for page: ${e}`));
      }
    }
    class P extends Error {
      constructor(e, t) {
        (super(), (this.message = `Failed to load static file for page: ${e} ${t}`));
      }
    }
    class j extends Error {
      constructor() {
        (super(), (this.code = "ENOENT"), (this.message = "Cannot find the middleware module"));
      }
    }
    function _(e) {
      return JSON.stringify({ message: e.message, stack: e.stack });
    }
  },
  18566,
  (e, t, r) => {
    t.exports = e.r(76562);
  },
  5829,
  (e) => {
    "use strict";
    var t = e.i(43476),
      r = e.i(71645),
      n = e.i(18566),
      a = e.i(85149);
    e.s([
      "PageLoader",
      0,
      function () {
        let e = (0, n.usePathname)(),
          [o, l] = (0, r.useState)(0),
          [u, i] = (0, r.useState)([]),
          [s, c] = (0, r.useState)(!1),
          [d, f] = (0, r.useState)(!1);
        if (
          ((0, r.useEffect)(() => {
            let t,
              r =
                "u" > typeof navigator &&
                (navigator.webdriver ||
                  /bot|crawl|spider|slurp|googlebot|bingbot|oai-searchbot|chatgpt|claude|perplexity|lighthouse|headless|facebookexternalhit|twitterbot|linkedinbot/i.test(
                    navigator.userAgent,
                  ));
            if (
              (e && "/" !== e) ||
              r ||
              !document.documentElement.classList.contains("anim-init") ||
              window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ) {
              (document.documentElement.classList.remove("anim-init"),
                document.body.classList.add("ready"),
                f(!0));
              return;
            }
            let n = performance.now(),
              o = (e) => {
                let r = Math.min(1, Math.max(0, e - n) / 1400);
                l(r < 0.5 ? 4 * r * r * r : 1 - Math.pow(-2 * r + 2, 3) / 2);
                let u = a.u.length;
                (i(a.u.filter((e, t) => r >= t / u + 0.02 || r >= 1).map((e) => e.k)),
                  r < 1
                    ? (t = requestAnimationFrame(o))
                    : setTimeout(() => {
                        (c(!0),
                          setTimeout(() => {
                            (document.body.classList.add("ready"),
                              window.dispatchEvent(new Event("intro:ready")));
                          }, 260),
                          setTimeout(() => {
                            f(!0);
                          }, 950));
                      }, 220));
              };
            return (
              (t = requestAnimationFrame(o)),
              () => {
                t && cancelAnimationFrame(t);
              }
            );
          }, [e]),
          d)
        )
          return null;
        let p = Math.min(100, Math.round(100 * o));
        return (0, t.jsxs)("div", {
          className: `loader ${s ? "out" : ""}`,
          id: "loader",
          "aria-hidden": "true",
          style: { "--p": o.toFixed(3) },
          children: [
            (0, t.jsx)("div", { className: "ld__bg" }),
            (0, t.jsx)("div", {
              className: "ld__stack",
              children: a.u.map((e) =>
                (0, t.jsx)(
                  "div",
                  {
                    className: `ld__pill ${u.includes(e.k) ? "on" : ""}`,
                    style: { "--k": e.k, "--c": e.c, "--t": e.t, "--dir": e.dir },
                    children: (0, t.jsx)("span", { children: e.label }),
                  },
                  e.k,
                ),
              ),
            }),
            (0, t.jsxs)("div", {
              className: "ld__hud",
              children: [
                (0, t.jsxs)("div", {
                  className: "ld__top",
                  children: [
                    (0, t.jsx)("b", { children: "Praveen Kumar E" }),
                    (0, t.jsx)("span", { children: "AI & Data Science" }),
                  ],
                }),
                (0, t.jsxs)("div", {
                  className: "ld__bot",
                  children: [
                    (0, t.jsxs)("div", {
                      className: "ld__num",
                      children: [
                        (0, t.jsx)("small", { children: "INITIALIZING" }),
                        String(p).padStart(3, "0"),
                        "%",
                      ],
                    }),
                    (0, t.jsx)("div", {
                      className: "ld__bar",
                      children: (0, t.jsx)("i", { style: { transform: `scaleX(${o})` } }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      },
    ]);
  },
  4555,
  (e) => {
    "use strict";
    var t = e.i(43476),
      r = e.i(71645),
      n = e.i(18566);
    e.s([
      "DoorCursor",
      0,
      function () {
        let e = (0, r.useRef)(null),
          a = (0, n.usePathname)();
        return (
          (0, r.useEffect)(() => {
            let t = e.current;
            t && t.classList.remove("on");
          }, [a]),
          (0, r.useEffect)(() => {
            let t = e.current;
            if (!t || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
            let r = !1,
              n = () => {
                (r || t.classList.contains("on")) && ((r = !1), t.classList.remove("on"));
              },
              a = (e) => {
                var a, o;
                let l = e.target;
                l && l.closest(".unit .doorway")
                  ? ((r = !0),
                    t.classList.add("on"),
                    (a = e.clientX),
                    (o = e.clientY),
                    (t.style.transform = `translate3d(${a}px, ${o}px, 0) translate(-50%, -50%)`))
                  : n();
              },
              o = () => {
                n();
              },
              l = () => {
                n();
              };
            return (
              window.addEventListener("pointermove", a, { passive: !0 }),
              window.addEventListener("pointerdown", o, { passive: !0 }),
              window.addEventListener("click", o, { passive: !0 }),
              window.addEventListener("scroll", l, { passive: !0 }),
              () => {
                (window.removeEventListener("pointermove", a),
                  window.removeEventListener("pointerdown", o),
                  window.removeEventListener("click", o),
                  window.removeEventListener("scroll", l));
              }
            );
          }, []),
          (0, t.jsx)("div", {
            className: "door-cursor",
            id: "doorCursor",
            ref: e,
            "aria-hidden": "true",
            children: (0, t.jsx)("span", { children: "Open door" }),
          })
        );
      },
    ]);
  },
  7982, e => e.s(["CookieBanner",0,()=>null]),
  19244, e => e.s(["ContentProtection",0,()=>null]),
  65150,
  (e) => {
    "use strict";
    var t = e.i(43476),
      r = e.i(71645);
    let n = "praveen-mode",
      a = (0, r.createContext)({ theme: "light", setTheme: () => {}, toggleTheme: () => {}, isDark: !1 });
    e.s(
      [
        "ThemeProvider",
        0,
        function ({ children: e }) {
          let o = (function () {
            let [e, t] = (0, r.useState)("light");
            (0, r.useEffect)(() => {
              let e = null;
              try {
                e = localStorage.getItem(n);
              } catch (e) {}
              let r = "dark" === e || "dark" === document.documentElement.dataset.mode ? "dark" : "light";
              (t(r),
                "dark" === r
                  ? (document.documentElement.dataset.mode = "dark")
                  : delete document.documentElement.dataset.mode);
              let a = document.querySelector('meta[name="theme-color"]');
              a?.setAttribute("content", "dark" === r ? "#1A1818" : "#EEEAE6");
              let o = new MutationObserver(() => {
                t("dark" === document.documentElement.dataset.mode ? "dark" : "light");
              });
              return (
                o.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-mode"] }),
                () => o.disconnect()
              );
            }, []);
            let a = (0, r.useCallback)((e, r = !0) => {
                let a = () => {
                  "dark" === e
                    ? (document.documentElement.dataset.mode = "dark")
                    : delete document.documentElement.dataset.mode;
                  let r = document.querySelector('meta[name="theme-color"]');
                  r?.setAttribute("content", "dark" === e ? "#1A1818" : "#EEEAE6");
                  let a = document.getElementById("cordHit");
                  a?.setAttribute("aria-checked", String("dark" === e));
                  try {
                    localStorage.setItem(n, e);
                  } catch (e) {}
                  t(e);
                };
                r &&
                "u" > typeof document &&
                "startViewTransition" in document &&
                !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? document.startViewTransition(a)
                  : a();
              }, []),
              o = (0, r.useCallback)(() => {
                a(
                  "dark" ==
                    ("u" > typeof document && "dark" === document.documentElement.dataset.mode
                      ? "dark"
                      : "light")
                    ? "light"
                    : "dark",
                );
              }, [a]);
            return { theme: e, setTheme: a, toggleTheme: o, isDark: "dark" === e };
          })();
          return (0, t.jsx)(a.Provider, { value: o, children: e });
        },
        "useAppTheme",
        0,
        function () {
          return (0, r.useContext)(a);
        },
      ],
      65150,
    );
  },
  85149,
  (e) => {
    "use strict";
    var t = e.i(47167);
    let r = t.default.env.NEXT_PUBLIC_WHATSAPP_PHONE || "+916374507701",
      n = {
        website: "https://praveenkumare1.github.io/portfolio/",
        github: "https://github.com/PraveenKumarE1",
        linkedin: "https://www.linkedin.com/in/praveen-kumar-e-952444358",
        instagram: "https://wa.me/916374507701",
        email: "mailto:praveen1922007@gmail.com",
        whatsapp: `https://wa.me/${(t.default.env.NEXT_PUBLIC_WHATSAPP_PHONE || "916374507701").replace(/\D/g, "")}`,
      };
    e.s([
      "V",
      0,
      "praveen1922007@gmail.com",
      "z",
      0,
      [
        {
          id: 0,
          slug: "web-developer",
          route: "/web-development/",
          title: "Projects",
          subtitle: "Campus AI, Nexus AI & GSK Bot",
          color: "#22304a",
          colorDark: "#1c2840",
          details: ["Campus AI","Nexus AI","Driver Drowsiness Detection","Rentina Care","GSK Bot"],
        },
        {
          id: 1,
          slug: "app-developer",
          route: "/app-development/",
          title: "Application Development",
          subtitle: "Driver alerts, Rentina Care & Nexus AI",
          color: "#4a3540",
          colorDark: "#3f2d37",
          details: ["Driver Drowsiness Detection","Rentina Care","Nexus AI"],
        },
        {
          id: 2,
          slug: "ai-solutions",
          route: "/ai-solutions/",
          title: "AI Solutions",
          subtitle: "Computer Vision & Generative AI",
          color: "#7a8670",
          colorDark: "#66705d",
          details: ["Rentina Care","Driver Drowsiness Detection","GSK Bot","Nexus AI"],
        },
        {
          id: 3,
          slug: "tools",
          route: "/tools/",
          title: "Certificates",
          subtitle: "Hackathons, training & technical presentations",
          color: "#a4552c",
          colorDark: "#8c4826",
          details: ["Hackathons","AI training","Programming","Technical presentations","Soft skills"],
        },
      ],
      "w",
      0,
      "G-N1STQJXR1J",
      "u",
      0,
      [
        { k: 0, c: "#1F1C1C", t: "#E8E4E0", dir: 1, label: "Full-Stack Web" },
        { k: 1, c: "#22304a", t: "#E8E4E0", dir: -1, label: "Cloud Infrastructure" },
        { k: 2, c: "#4a3540", t: "#E8E4E0", dir: 1, label: "Backend Engineering" },
        { k: 3, c: "#7a8670", t: "#F3EEEC", dir: -1, label: "Machine Learning" },
        { k: 4, c: "#a4552c", t: "#F3EEEC", dir: 1, label: "AI Integration" },
        { k: 5, c: "#C4B0B0", t: "#1A1818", dir: -1, label: "Database Systems" },
      ],
      "U",
      0,
      ["Projects", "Application Development", "AI Solutions", "Certificates", "AI & Data Science"],
      "y",
      0,
      n,
      "M",
      0,
[{"year":"2026","when":"2025 — Present","title":"AI & full-stack developer","org":"Independent projects · Tamil Nadu, India","bullets":["Build web applications that help students compare engineering colleges.","Develop computer vision tools for driver alerts and retinal image analysis.","Connect language models to a coding workspace and a conversational assistant."],"isNow":true},{"year":"2026","when":"Training & hackathons","title":"Generative AI training","org":"Fantasy Solution, Trichy","bullets":["Worked with prompts and language model integration during in-plant training.","Took part in the AI Autonomous Smart City Hackathon.","Participated in the national hackathon at K.L.N. College of Engineering."]},{"year":"2025","when":"Internship","title":"Data Science Intern","org":"CodeAlpha · December 2025 – January 2026","bullets":["Worked remotely with real datasets during a one-month internship.","Used Python to prepare and analyse data.","Explored patterns and relationships through exploratory data analysis."]},{"year":"2024","when":"2024 – 2028","title":"B.Tech in Artificial Intelligence & Data Science","org":"Shree Venkateshwara Hi-Tech Engineering College, Erode","bullets":["Third-year student with a CGPA of 7.42 out of 10.","My coursework and projects cover machine learning, data science and full-stack development."]}],
      "x",
      0,
      r,
    ]);
  },
]);
