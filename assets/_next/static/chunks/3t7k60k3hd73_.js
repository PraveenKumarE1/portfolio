(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  5500,
  (e, t, i) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "Image", {
        enumerable: !0,
        get: function () {
          return y;
        },
      }));
    let s = e.r(55682),
      r = e.r(90809),
      n = e.r(43476),
      o = r._(e.r(71645)),
      a = s._(e.r(74080)),
      l = s._(e.r(25633)),
      c = e.r(8927),
      d = e.r(65856),
      h = e.r(49381),
      u = s._(e.r(1948)),
      p = e.r(18581);
    function m(e, t, i, s, r, n, o) {
      let a = e?.src;
      e &&
        e["data-loaded-src"] !== a &&
        ((e["data-loaded-src"] = a),
        ("decode" in e ? e.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => {
            if (e.parentElement && e.isConnected) {
              if (("empty" !== t && r(!0), i?.current)) {
                let t = new Event("load");
                Object.defineProperty(t, "target", { writable: !1, value: e });
                let s = !1,
                  r = !1;
                i.current({
                  ...t,
                  nativeEvent: t,
                  currentTarget: e,
                  target: e,
                  isDefaultPrevented: () => s,
                  isPropagationStopped: () => r,
                  persist: () => {},
                  preventDefault: () => {
                    ((s = !0), t.preventDefault());
                  },
                  stopPropagation: () => {
                    ((r = !0), t.stopPropagation());
                  },
                });
              }
              s?.current && s.current(e);
            }
          }));
    }
    function f(e) {
      return o.use ? { fetchPriority: e } : { fetchpriority: e };
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let g = "u" < typeof window ? o.useEffect : o.useLayoutEffect,
      v = (0, o.forwardRef)(
        (
          {
            src: e,
            srcSet: t,
            sizes: i,
            height: s,
            width: r,
            decoding: a,
            className: l,
            style: c,
            fetchPriority: d,
            placeholder: h,
            loading: u,
            unoptimized: v,
            fill: w,
            onLoadRef: y,
            onLoadingCompleteRef: x,
            setBlurComplete: b,
            setShowAltText: S,
            sizesInput: _,
            onLoad: j,
            onError: M,
            ...N
          },
          C,
        ) => {
          let E = (0, o.useRef)(!1),
            R = (0, o.useRef)(null);
          g(() => {
            let { current: e } = E,
              { current: t } = R;
            e || null === t || (M && (t.src = t.src), t.complete && m(t, h, y, x, b, v, _), (E.current = !0));
          }, [e, h, y, x, M, v, _]);
          let T = (0, p.useMergedRef)(C, R);
          return (0, n.jsx)("img", {
            ...N,
            ...f(d),
            loading: u,
            width: r,
            height: s,
            decoding: a,
            "data-nimg": w ? "fill" : "1",
            className: l,
            style: c,
            sizes: i,
            srcSet: t,
            src: e,
            ref: T,
            onLoad: (e) => {
              m(e.currentTarget, h, y, x, b, v, _);
            },
            onError: (e) => {
              (S(!0), "empty" !== h && b(!0), M && M(e));
            },
          });
        },
      );
    function w({ isAppRouter: e, imgAttributes: t }) {
      let i = {
        as: "image",
        imageSrcSet: t.srcSet,
        imageSizes: t.sizes,
        crossOrigin: t.crossOrigin,
        referrerPolicy: t.referrerPolicy,
        ...f(t.fetchPriority),
      };
      return e && a.default.preload
        ? (a.default.preload(t.src, i), null)
        : (0, n.jsx)(l.default, {
            children: (0, n.jsx)(
              "link",
              { rel: "preload", href: t.srcSet ? void 0 : t.src, ...i },
              "__nimg-" + t.src + t.srcSet + t.sizes,
            ),
          });
    }
    let y = (0, o.forwardRef)((e, t) => {
      let i = (0, o.useContext)(d.RouterContext),
        s = (0, h.useImageConfig)(),
        { onLoad: r, onLoadingComplete: a } = e,
        l = (0, o.useRef)(r);
      (0, o.useEffect)(() => {
        l.current = r;
      }, [r]);
      let p = (0, o.useRef)(a);
      (0, o.useEffect)(() => {
        p.current = a;
      }, [a]);
      let [m, f] = (0, o.useState)(!1),
        [g, y] = (0, o.useState)(!1),
        { props: x, meta: b } = (0, c.getImgProps)(e, {
          defaultLoader: u.default,
          imgConf: s,
          blurComplete: m,
          showAltText: g,
        });
      return (0, n.jsxs)(n.Fragment, {
        children: [
          (0, n.jsx)(v, {
            ...x,
            unoptimized: b.unoptimized,
            placeholder: b.placeholder,
            fill: b.fill,
            onLoadRef: l,
            onLoadingCompleteRef: p,
            setBlurComplete: f,
            setShowAltText: y,
            sizesInput: e.sizes,
            ref: t,
          }),
          b.preload ? (0, n.jsx)(w, { isAppRouter: !i, imgAttributes: x }) : null,
        ],
      });
    });
    ("function" == typeof i.default || ("object" == typeof i.default && null !== i.default)) &&
      void 0 === i.default.__esModule &&
      (Object.defineProperty(i.default, "__esModule", { value: !0 }),
      Object.assign(i.default, i),
      (t.exports = i.default));
  },
  49381,
  (e, t, i) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "useImageConfig", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let s = e.r(71645),
      r = e.r(87690),
      n = e.r(18556),
      o = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75],
        path: "/_next/image/",
        loader: "default",
        dangerouslyAllowSVG: !1,
        unoptimized: !0,
      };
    function a() {
      let e = (0, s.useContext)(n.ImageConfigContext);
      return (0, r.prepareImageConfig)(o, e);
    }
    ("function" == typeof i.default || ("object" == typeof i.default && null !== i.default)) &&
      void 0 === i.default.__esModule &&
      (Object.defineProperty(i.default, "__esModule", { value: !0 }),
      Object.assign(i.default, i),
      (t.exports = i.default));
  },
  70965,
  (e, t, i) => {
    "use strict";
    function s(e, t) {
      let i = e || 75;
      return t?.qualities?.length
        ? t.qualities.reduce((e, t) => (Math.abs(t - i) < Math.abs(e - i) ? t : e), t.qualities[0])
        : i;
    }
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "findClosestQuality", {
        enumerable: !0,
        get: function () {
          return s;
        },
      }));
  },
  8927,
  (e, t, i) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "getImgProps", {
        enumerable: !0,
        get: function () {
          return l;
        },
      }));
    let s = e.r(43369),
      r = e.r(88143),
      n = ["-moz-initial", "fill", "none", "scale-down", void 0];
    function o(e) {
      return void 0 !== e.default;
    }
    function a(e) {
      return void 0 === e
        ? e
        : "number" == typeof e
          ? Number.isFinite(e)
            ? e
            : 0 / 0
          : "string" == typeof e && /^[0-9]+$/.test(e)
            ? parseInt(e, 10)
            : 0 / 0;
    }
    function l(
      {
        src: e,
        sizes: t,
        unoptimized: i = !1,
        priority: c = !1,
        preload: d = !1,
        loading: h,
        className: u,
        quality: p,
        width: m,
        height: f,
        fill: g = !1,
        style: v,
        overrideSrc: w,
        onLoad: y,
        onLoadingComplete: x,
        placeholder: b = "empty",
        blurDataURL: S,
        fetchPriority: _,
        decoding: j = "async",
        layout: M,
        objectFit: N,
        objectPosition: C,
        lazyBoundary: E,
        lazyRoot: R,
        ...T
      },
      L,
    ) {
      var O;
      let z,
        P,
        { imgConf: k, showAltText: W, blurComplete: I, defaultLoader: $ } = L;
      if (void 0 === $)
        throw Error(
          "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config",
        );
      let A = T.loader || $;
      (delete T.loader, delete T.srcSet);
      let F = "__next_img_default" in A;
      if (F) {
        if ("custom" === k.loader)
          throw Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`);
      } else {
        let e = A;
        A = (t) => {
          let { config: i, ...s } = t;
          return e(s);
        };
      }
      if (M) {
        "fill" === M && (g = !0);
        let e = {
          intrinsic: { maxWidth: "100%", height: "auto" },
          responsive: { width: "100%", height: "auto" },
        }[M];
        e && (v = { ...v, ...e });
        let i = { responsive: "100vw", fill: "100vw" }[M];
        i && !t && (t = i);
      }
      let H = "",
        B = a(m),
        q = a(f);
      if ((O = e) && "object" == typeof O && (o(O) || void 0 !== O.src)) {
        let t = o(e) ? e.default : e;
        if (!t.src)
          throw Error(
            `An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`,
          );
        if (!t.height || !t.width)
          throw Error(
            `An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`,
          );
        if (((z = t.blurWidth), (P = t.blurHeight), (S = S || t.blurDataURL), (H = t.src), !g))
          if (B || q) {
            if (B && !q) {
              let e = B / t.width;
              q = Math.round(t.height * e);
            } else if (!B && q) {
              let e = q / t.height;
              B = Math.round(t.width * e);
            }
          } else ((B = t.width), (q = t.height));
      }
      let D = !c && !d && ("lazy" === h || void 0 === h);
      ((!(e = "string" == typeof e ? e : H) || e.startsWith("data:") || e.startsWith("blob:")) &&
        ((i = !0), (D = !1)),
        k.unoptimized && (i = !0),
        F && !k.dangerouslyAllowSVG && e.split("?", 1)[0].endsWith(".svg") && (i = !0));
      let U = a(p),
        X = Object.assign(
          g
            ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: N,
                objectPosition: C,
              }
            : {},
          W ? {} : { color: "transparent" },
          v,
        ),
        Y =
          I || "empty" === b
            ? null
            : "blur" === b
              ? `url("data:image/svg+xml;charset=utf-8,${(0, r.getImageBlurSvg)({ widthInt: B, heightInt: q, blurWidth: z, blurHeight: P, blurDataURL: S || "", objectFit: X.objectFit })}")`
              : `url("${b}")`,
        V = n.includes(X.objectFit) ? ("fill" === X.objectFit ? "100% 100%" : "cover") : X.objectFit,
        G = Y
          ? {
              backgroundSize: V,
              backgroundPosition: X.objectPosition || "50% 50%",
              backgroundRepeat: "no-repeat",
              backgroundImage: Y,
            }
          : {},
        K = (function ({ config: e, src: t, unoptimized: i, width: r, quality: n, sizes: o, loader: a }) {
          if (i) {
            if (t.startsWith("/") && !t.startsWith("//")) {
              let e = (0, s.getDeploymentId)();
              if (t.includes("assets/_next/static/immutable") && !(0, s.getAssetToken)()) e = void 0;
              else if (e) {
                let i = t.indexOf("?");
                if (-1 !== i) {
                  let s = new URLSearchParams(t.slice(i + 1));
                  s.get("dpl") || (s.append("dpl", e), (t = t.slice(0, i) + "?" + s.toString()));
                } else t += `?dpl=${e}`;
              }
            }
            return { src: t, srcSet: void 0, sizes: void 0 };
          }
          let { widths: l, kind: c } = (function ({ deviceSizes: e, allSizes: t }, i, s) {
              if (s) {
                let i = /(^|\s)(1?\d?\d)vw/g,
                  r = [];
                for (let e; (e = i.exec(s));) r.push(parseInt(e[2]));
                if (r.length) {
                  let i = 0.01 * Math.min(...r);
                  return { widths: t.filter((t) => t >= e[0] * i), kind: "w" };
                }
                return { widths: t, kind: "w" };
              }
              return "number" != typeof i
                ? { widths: e, kind: "w" }
                : {
                    widths: [...new Set([i, 2 * i].map((e) => t.find((t) => t >= e) || t[t.length - 1]))],
                    kind: "x",
                  };
            })(e, r, o),
            d = l.length - 1;
          return {
            sizes: o || "w" !== c ? o : "100vw",
            srcSet: l
              .map((i, s) => `${a({ config: e, src: t, quality: n, width: i })} ${"w" === c ? i : s + 1}${c}`)
              .join(", "),
            src: a({ config: e, src: t, quality: n, width: l[d] }),
          };
        })({ config: k, src: e, unoptimized: i, width: B, quality: U, sizes: t, loader: A }),
        Q = D ? "lazy" : h;
      return {
        props: {
          ...T,
          loading: Q,
          fetchPriority: _,
          width: B,
          height: q,
          decoding: j,
          className: u,
          style: { ...X, ...G },
          sizes: K.sizes,
          srcSet: K.srcSet,
          src: w || K.src,
        },
        meta: { unoptimized: i, preload: d || c, placeholder: b, fill: g },
      };
    }
  },
  25633,
  (e, t, i) => {
    "use strict";
    (e.i(47167), Object.defineProperty(i, "__esModule", { value: !0 }));
    var s = {
      default: function () {
        return f;
      },
      defaultHead: function () {
        return h;
      },
    };
    for (var r in s) Object.defineProperty(i, r, { enumerable: !0, get: s[r] });
    let n = e.r(55682),
      o = e.r(90809),
      a = e.r(43476),
      l = o._(e.r(71645)),
      c = n._(e.r(98879)),
      d = e.r(42732);
    function h() {
      return [
        (0, a.jsx)("meta", { charSet: "utf-8" }, "charset"),
        (0, a.jsx)("meta", { name: "viewport", content: "width=device-width" }, "viewport"),
      ];
    }
    function u(e, t) {
      return "string" == typeof t || "number" == typeof t
        ? e
        : t.type === l.default.Fragment
          ? e.concat(
              l.default.Children.toArray(t.props.children).reduce(
                (e, t) => ("string" == typeof t || "number" == typeof t ? e : e.concat(t)),
                [],
              ),
            )
          : e.concat(t);
    }
    let p = ["name", "httpEquiv", "charSet", "itemProp"];
    function m(e) {
      let t, i, s, r;
      return e
        .reduce(u, [])
        .reverse()
        .concat(h().reverse())
        .filter(
          ((t = new Set()),
          (i = new Set()),
          (s = new Set()),
          (r = {}),
          (e) => {
            let n = !0,
              o = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
              o = !0;
              let i = e.key.slice(e.key.indexOf("$") + 1);
              t.has(i) ? (n = !1) : t.add(i);
            }
            switch (e.type) {
              case "title":
              case "base":
                i.has(e.type) ? (n = !1) : i.add(e.type);
                break;
              case "meta":
                for (let t = 0, i = p.length; t < i; t++) {
                  let i = p[t];
                  if (e.props.hasOwnProperty(i))
                    if ("charSet" === i) s.has(i) ? (n = !1) : s.add(i);
                    else {
                      let t = e.props[i],
                        s = r[i] || new Set();
                      ("name" !== i || !o) && s.has(t) ? (n = !1) : (s.add(t), (r[i] = s));
                    }
                }
            }
            return n;
          }),
        )
        .reverse()
        .map((e, t) => {
          let i = e.key || t;
          return l.default.cloneElement(e, { key: i });
        });
    }
    let f = function ({ children: e }) {
      let t = (0, l.useContext)(d.HeadManagerContext);
      return (0, a.jsx)(c.default, { reduceComponentsToState: m, headManager: t, children: e });
    };
    ("function" == typeof i.default || ("object" == typeof i.default && null !== i.default)) &&
      void 0 === i.default.__esModule &&
      (Object.defineProperty(i.default, "__esModule", { value: !0 }),
      Object.assign(i.default, i),
      (t.exports = i.default));
  },
  88143,
  (e, t, i) => {
    "use strict";
    function s({ widthInt: e, heightInt: t, blurWidth: i, blurHeight: r, blurDataURL: n, objectFit: o }) {
      let a = i ? 40 * i : e,
        l = r ? 40 * r : t,
        c = a && l ? `viewBox='0 0 ${a} ${l}'` : "";
      return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${c}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${c ? "none" : "contain" === o ? "xMidYMid" : "cover" === o ? "xMidYMid slice" : "none"}' style='filter: url(%23b);' href='${n}'/%3E%3C/svg%3E`;
    }
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "getImageBlurSvg", {
        enumerable: !0,
        get: function () {
          return s;
        },
      }));
  },
  18556,
  (e, t, i) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "ImageConfigContext", {
        enumerable: !0,
        get: function () {
          return n;
        },
      }));
    let s = e.r(55682)._(e.r(71645)),
      r = e.r(87690),
      n = s.default.createContext(r.imageConfigDefault);
  },
  87690,
  (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", { value: !0 });
    var s = {
      VALID_LOADERS: function () {
        return n;
      },
      imageConfigDefault: function () {
        return c;
      },
      prepareImageConfig: function () {
        return l;
      },
    };
    for (var r in s) Object.defineProperty(i, r, { enumerable: !0, get: s[r] });
    let n = ["default", "imgix", "cloudinary", "akamai", "custom"],
      o = {},
      a = new WeakMap();
    function l(e, t) {
      let i = e ?? o,
        s = t ?? o,
        r = a.get(i);
      if (r) {
        let e = r.get(s);
        if (e) return e;
      }
      let n = e || t || c,
        l = [...n.deviceSizes].sort((e, t) => e - t),
        d = [...n.imageSizes],
        h = {
          deviceSizes: l,
          imageSizes: d,
          allSizes: [...l, ...d].sort((e, t) => e - t),
          qualities: void 0 === n.qualities ? void 0 : [...n.qualities].sort((e, t) => e - t),
          path: n.path,
          loader: n.loader,
          dangerouslyAllowSVG: n.dangerouslyAllowSVG,
          unoptimized: n.unoptimized,
          domains: n.domains,
          remotePatterns: n.remotePatterns,
          localPatterns: "u" < typeof window && void 0 !== t ? t.localPatterns : n.localPatterns,
          output: n.output,
        };
      return (r || ((r = new WeakMap()), a.set(i, r)), r.set(s, h), h);
    }
    let c = {
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
      imageSizes: [32, 48, 64, 96, 128, 256, 384],
      path: "/_next/image",
      loader: "default",
      loaderFile: "",
      domains: [],
      disableStaticImages: !1,
      minimumCacheTTL: 14400,
      formats: ["image/webp"],
      maximumDiskCacheSize: void 0,
      maximumRedirects: 3,
      maximumResponseBody: 5e7,
      dangerouslyAllowLocalIP: !1,
      dangerouslyAllowSVG: !1,
      contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
      contentDispositionType: "attachment",
      localPatterns: void 0,
      remotePatterns: [],
      qualities: [75],
      unoptimized: !1,
      customCacheHandler: !1,
    };
  },
  1948,
  (e, t, i) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "default", {
        enumerable: !0,
        get: function () {
          return o;
        },
      }));
    let s = e.r(70965),
      r = e.r(43369);
    function n({ config: e, src: t, width: i, quality: o }) {
      let a = (0, r.getDeploymentId)();
      if (t.startsWith("/") && !t.startsWith("//"))
        if (t.includes("assets/_next/static/immutable") && !(0, r.getAssetToken)()) a = void 0;
        else {
          let e = t.indexOf("?");
          if (-1 !== e) {
            let i = new URLSearchParams(t.slice(e + 1)),
              s = i.get("dpl");
            if (s) {
              ((a = s), i.delete("dpl"));
              let r = i.toString();
              t = t.slice(0, e) + (r ? "?" + r : "");
            }
          }
        }
      if (
        t.startsWith("/") &&
        t.includes("?") &&
        e.localPatterns?.length === 1 &&
        "**" === e.localPatterns[0].pathname &&
        "" === e.localPatterns[0].search
      )
        throw Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`);
      let l = (0, s.findClosestQuality)(o, e);
      return `${e.path}?url=${encodeURIComponent(t)}&w=${i}&q=${l}${t.startsWith("/") && a ? `&dpl=${a}` : ""}`;
    }
    n.__next_img_default = !0;
    let o = n;
  },
  65856,
  (e, t, i) => {
    "use strict";
    (e.i(47167),
      Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "RouterContext", {
        enumerable: !0,
        get: function () {
          return s;
        },
      }));
    let s = e.r(55682)._(e.r(71645)).default.createContext(null);
  },
  98879,
  (e, t, i) => {
    "use strict";
    (Object.defineProperty(i, "__esModule", { value: !0 }),
      Object.defineProperty(i, "default", {
        enumerable: !0,
        get: function () {
          return a;
        },
      }));
    let s = e.r(71645),
      r = "u" < typeof window,
      n = r ? () => {} : s.useLayoutEffect,
      o = r ? () => {} : s.useEffect;
    function a(e) {
      let { headManager: t, reduceComponentsToState: i } = e;
      function a() {
        if (t && t.mountedInstances) {
          let e = s.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
          t.updateHead(i(e));
        }
      }
      return (
        r && (t?.mountedInstances?.add(e.children), a()),
        n(
          () => (
            t?.mountedInstances?.add(e.children),
            () => {
              t?.mountedInstances?.delete(e.children);
            }
          ),
        ),
        n(
          () => (
            t && (t._pendingUpdate = a),
            () => {
              t && (t._pendingUpdate = a);
            }
          ),
        ),
        o(
          () => (
            t && t._pendingUpdate && (t._pendingUpdate(), (t._pendingUpdate = null)),
            () => {
              t && t._pendingUpdate && (t._pendingUpdate(), (t._pendingUpdate = null));
            }
          ),
        ),
        null
      );
    }
  },
  41555,
  (e) => {
    "use strict";
    var t = e.i(43476),
      i = e.i(71645),
      s = "1.3.27";
    function r(e, t, i) {
      return Math.max(e, Math.min(t, i));
    }
    var n = class {
        isRunning = !1;
        value = 0;
        from = 0;
        to = 0;
        currentTime = 0;
        lerp;
        duration;
        easing;
        onUpdate;
        advance(e) {
          if (!this.isRunning) return;
          let t = !1;
          if (this.duration && this.easing) {
            this.currentTime += e;
            let i = r(0, this.currentTime / this.duration, 1),
              s = (t = i >= 1) ? 1 : this.easing(i);
            this.value = this.from + (this.to - this.from) * s;
          } else if (this.lerp) {
            var i, s, n, o;
            ((this.value =
              ((i = this.value),
              (s = this.to),
              (n = 60 * this.lerp),
              (1 - (o = 1 - Math.exp(-n * e))) * i + o * s)),
              Math.round(this.value) === Math.round(this.to) && ((this.value = this.to), (t = !0)));
          } else ((this.value = this.to), (t = !0));
          (t && this.stop(), this.onUpdate?.(this.value, t));
        }
        stop() {
          this.isRunning = !1;
        }
        fromTo(e, t, { lerp: i, duration: s, easing: r, onStart: n, onUpdate: o }) {
          ((this.from = this.value = e),
            (this.to = t),
            (this.lerp = i),
            (this.duration = s),
            (this.easing = r),
            (this.currentTime = 0),
            (this.isRunning = !0),
            n?.(),
            (this.onUpdate = o));
        }
      },
      o = class {
        width = 0;
        height = 0;
        scrollHeight = 0;
        scrollWidth = 0;
        debouncedResize;
        wrapperResizeObserver;
        contentResizeObserver;
        constructor(e, t, { autoResize: i = !0, debounce: s = 250 } = {}) {
          if (((this.wrapper = e), (this.content = t), i)) {
            var r;
            let e;
            ((this.debouncedResize =
              ((r = this.resize),
              function (...t) {
                (clearTimeout(e),
                  (e = setTimeout(() => {
                    ((e = void 0), r.apply(this, t));
                  }, s)));
              })),
              this.wrapper instanceof Window
                ? window.addEventListener("resize", this.debouncedResize)
                : ((this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize)),
                  this.wrapperResizeObserver.observe(this.wrapper)),
              (this.contentResizeObserver = new ResizeObserver(this.debouncedResize)),
              this.contentResizeObserver.observe(this.content));
          }
          this.resize();
        }
        destroy() {
          (this.wrapperResizeObserver?.disconnect(),
            this.contentResizeObserver?.disconnect(),
            this.wrapper === window &&
              this.debouncedResize &&
              window.removeEventListener("resize", this.debouncedResize));
        }
        resize = () => {
          (this.onWrapperResize(), this.onContentResize());
        };
        onWrapperResize = () => {
          this.wrapper instanceof Window
            ? ((this.width = window.innerWidth), (this.height = window.innerHeight))
            : ((this.width = this.wrapper.clientWidth), (this.height = this.wrapper.clientHeight));
        };
        onContentResize = () => {
          this.wrapper instanceof Window
            ? ((this.scrollHeight = this.content.scrollHeight), (this.scrollWidth = this.content.scrollWidth))
            : ((this.scrollHeight = this.wrapper.scrollHeight),
              (this.scrollWidth = this.wrapper.scrollWidth));
        };
        get limit() {
          return { x: this.scrollWidth - this.width, y: this.scrollHeight - this.height };
        }
      },
      a = class {
        events = {};
        emit(e, ...t) {
          let i = this.events[e] || [];
          for (let e = 0, s = i.length; e < s; e++) i[e]?.(...t);
        }
        on(e, t) {
          return (
            this.events[e] ? this.events[e].push(t) : (this.events[e] = [t]),
            () => {
              this.events[e] = this.events[e]?.filter((e) => t !== e);
            }
          );
        }
        off(e, t) {
          this.events[e] = this.events[e]?.filter((e) => t !== e);
        }
        destroy() {
          this.events = {};
        }
      };
    let l = 100 / 6,
      c = { passive: !1 };
    function d(e, t) {
      return 1 === e ? l : 2 === e ? t : 1;
    }
    var h = class {
      touchStart = { x: 0, y: 0 };
      lastDelta = { x: 0, y: 0 };
      window = { width: 0, height: 0 };
      emitter = new a();
      constructor(e, t = { wheelMultiplier: 1, touchMultiplier: 1 }) {
        ((this.element = e),
          (this.options = t),
          window.addEventListener("resize", this.onWindowResize),
          this.onWindowResize(),
          this.element.addEventListener("wheel", this.onWheel, c),
          this.element.addEventListener("touchstart", this.onTouchStart, c),
          this.element.addEventListener("touchmove", this.onTouchMove, c),
          this.element.addEventListener("touchend", this.onTouchEnd, c));
      }
      on(e, t) {
        return this.emitter.on(e, t);
      }
      destroy() {
        (this.emitter.destroy(),
          window.removeEventListener("resize", this.onWindowResize),
          this.element.removeEventListener("wheel", this.onWheel, c),
          this.element.removeEventListener("touchstart", this.onTouchStart, c),
          this.element.removeEventListener("touchmove", this.onTouchMove, c),
          this.element.removeEventListener("touchend", this.onTouchEnd, c));
      }
      onTouchStart = (e) => {
        let { clientX: t, clientY: i } = e.targetTouches ? e.targetTouches[0] : e;
        ((this.touchStart.x = t),
          (this.touchStart.y = i),
          (this.lastDelta = { x: 0, y: 0 }),
          this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: e }));
      };
      onTouchMove = (e) => {
        let { clientX: t, clientY: i } = e.targetTouches ? e.targetTouches[0] : e,
          s = -(t - this.touchStart.x) * this.options.touchMultiplier,
          r = -(i - this.touchStart.y) * this.options.touchMultiplier;
        ((this.touchStart.x = t),
          (this.touchStart.y = i),
          (this.lastDelta = { x: s, y: r }),
          this.emitter.emit("scroll", { deltaX: s, deltaY: r, event: e }));
      };
      onTouchEnd = (e) => {
        this.emitter.emit("scroll", { deltaX: this.lastDelta.x, deltaY: this.lastDelta.y, event: e });
      };
      onWheel = (e) => {
        let { deltaX: t, deltaY: i, deltaMode: s } = e,
          r = d(s, this.window.width),
          n = d(s, this.window.height);
        ((t *= r),
          (i *= n),
          (t *= this.options.wheelMultiplier),
          (i *= this.options.wheelMultiplier),
          this.emitter.emit("scroll", { deltaX: t, deltaY: i, event: e }));
      };
      onWindowResize = () => {
        this.window = { width: window.innerWidth, height: window.innerHeight };
      };
    };
    let u = (e) => Math.min(1, 1.001 - 2 ** (-10 * e));
    var p = class {
        _isScrolling = !1;
        _isStopped = !1;
        _isLocked = !1;
        _preventNextNativeScrollEvent = !1;
        _resetVelocityTimeout = null;
        _rafId = null;
        _isDraggingSelection = !1;
        reducedMotionMediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        isTouching;
        isIos;
        time = 0;
        userData = {};
        lastVelocity = 0;
        velocity = 0;
        direction = 0;
        options;
        targetScroll;
        animatedScroll;
        animate = new n();
        emitter = new a();
        dimensions;
        virtualScroll;
        constructor({
          wrapper: e = window,
          content: t = document.documentElement,
          eventsTarget: i = e,
          smoothWheel: r = !0,
          syncTouch: n = !1,
          syncTouchLerp: a = 0.075,
          touchInertiaExponent: l = 1.7,
          duration: c,
          easing: d,
          lerp: p = 0.1,
          infinite: m = !1,
          orientation: f = "vertical",
          gestureOrientation: g = "horizontal" === f ? "both" : "vertical",
          touchMultiplier: v = 1,
          wheelMultiplier: w = 1,
          autoResize: y = !0,
          prevent: x,
          virtualScroll: b,
          overscroll: S = !0,
          autoRaf: _ = !1,
          anchors: j = !1,
          autoToggle: M = !1,
          allowNestedScroll: N = !1,
          __experimental__naiveDimensions: C = !1,
          naiveDimensions: E = C,
          stopInertiaOnNavigate: R = !1,
          respectReducedMotion: T = !0,
        } = {}) {
          ((window.lenisVersion = s),
            window.lenis || (window.lenis = {}),
            (window.lenis.version = s),
            "horizontal" === f && (window.lenis.horizontal = !0),
            !0 === n && (window.lenis.touch = !0),
            (this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent)),
            (e && e !== document.documentElement) || (e = window),
            "number" == typeof c && "function" != typeof d
              ? (d = u)
              : "function" == typeof d && "number" != typeof c && (c = 1),
            (this.options = {
              wrapper: e,
              content: t,
              eventsTarget: i,
              smoothWheel: r,
              syncTouch: n,
              syncTouchLerp: a,
              touchInertiaExponent: l,
              duration: c,
              easing: d,
              lerp: p,
              infinite: m,
              gestureOrientation: g,
              orientation: f,
              touchMultiplier: v,
              wheelMultiplier: w,
              autoResize: y,
              prevent: x,
              virtualScroll: b,
              overscroll: S,
              autoRaf: _,
              anchors: j,
              autoToggle: M,
              allowNestedScroll: N,
              naiveDimensions: E,
              stopInertiaOnNavigate: R,
              respectReducedMotion: T,
            }),
            (this.dimensions = new o(e, t, { autoResize: y })),
            this.updateClassName(),
            (this.targetScroll = this.animatedScroll = this.actualScroll),
            this.options.wrapper.addEventListener("scroll", this.onNativeScroll),
            this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, { capture: !0 }),
            (this.options.anchors || this.options.stopInertiaOnNavigate) &&
              this.options.wrapper.addEventListener("click", this.onClick),
            this.options.wrapper.addEventListener("pointerdown", this.onPointerDown),
            (this.virtualScroll = new h(i, { touchMultiplier: v, wheelMultiplier: w })),
            this.virtualScroll.on("scroll", this.onVirtualScroll),
            this.options.autoToggle &&
              (this.checkOverflow(),
              this.rootElement.addEventListener("transitionend", this.onTransitionEnd)),
            this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf)));
        }
        destroy() {
          (this.emitter.destroy(),
            null !== this._resetVelocityTimeout &&
              (clearTimeout(this._resetVelocityTimeout), (this._resetVelocityTimeout = null)),
            this.options.wrapper.removeEventListener("scroll", this.onNativeScroll),
            this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, { capture: !0 }),
            this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown),
            (this.options.anchors || this.options.stopInertiaOnNavigate) &&
              this.options.wrapper.removeEventListener("click", this.onClick),
            this.virtualScroll.destroy(),
            this.dimensions.destroy(),
            this.cleanUpClassName(),
            this._rafId && cancelAnimationFrame(this._rafId));
        }
        on(e, t) {
          return this.emitter.on(e, t);
        }
        off(e, t) {
          return this.emitter.off(e, t);
        }
        onScrollEnd = (e) => {
          e instanceof CustomEvent ||
            ("smooth" !== this.isScrolling && !1 !== this.isScrolling) ||
            e.stopPropagation();
        };
        dispatchScrollendEvent = () => {
          this.options.wrapper.dispatchEvent(
            new CustomEvent("scrollend", {
              bubbles: this.options.wrapper === window,
              detail: { lenisScrollEnd: !0 },
            }),
          );
        };
        get overflow() {
          let e = this.isHorizontal ? "overflow-x" : "overflow-y";
          return getComputedStyle(this.rootElement)[e];
        }
        checkOverflow() {
          ["hidden", "clip"].includes(this.overflow) ? this.internalStop() : this.internalStart();
        }
        onTransitionEnd = (e) => {
          e.propertyName?.includes("overflow") && e.target === this.rootElement && this.checkOverflow();
        };
        setScroll(e) {
          this.isHorizontal
            ? this.options.wrapper.scrollTo({ left: e, behavior: "instant" })
            : this.options.wrapper.scrollTo({ top: e, behavior: "instant" });
        }
        onClick = (e) => {
          let t = e
              .composedPath()
              .filter((e) => e instanceof HTMLAnchorElement && e.href)
              .map((e) => new URL(e.href)),
            i = new URL(window.location.href);
          if (this.options.anchors) {
            let e = t.find((e) => i.host === e.host && i.pathname === e.pathname && e.hash);
            if (e) {
              let t =
                  "object" == typeof this.options.anchors && this.options.anchors
                    ? this.options.anchors
                    : void 0,
                i = decodeURIComponent(e.hash);
              this.scrollTo(i, t);
              return;
            }
          }
          if (
            this.options.stopInertiaOnNavigate &&
            t.some((e) => i.host === e.host && i.pathname !== e.pathname)
          )
            return void this.reset();
        };
        onPointerDown = (e) => {
          1 === e.button && this.reset();
        };
        isTouchOnSelectionHandle(e) {
          let t = window.getSelection();
          if (!t || t.isCollapsed || 0 === t.rangeCount) return !1;
          let i = e.targetTouches[0] ?? e.changedTouches[0];
          if (!i) return !1;
          let s = t.getRangeAt(0).getClientRects();
          if (0 === s.length) return !1;
          let r = s[0],
            n = s[s.length - 1],
            o = 40 >= Math.hypot(i.clientX - r.left, i.clientY - r.top),
            a = 40 >= Math.hypot(i.clientX - n.right, i.clientY - n.bottom);
          return o || a;
        }
        onVirtualScroll = (e) => {
          if ("function" == typeof this.options.virtualScroll && !1 === this.options.virtualScroll(e)) return;
          let { deltaX: t, deltaY: i, event: s } = e;
          if (
            (this.emitter.emit("virtual-scroll", { deltaX: t, deltaY: i, event: s }),
            s.ctrlKey || s.lenisStopPropagation)
          )
            return;
          let r = s.type.includes("touch"),
            n = s.type.includes("wheel");
          if (
            r &&
            this.isIos &&
            ("touchstart" === s.type && (this._isDraggingSelection = this.isTouchOnSelectionHandle(s)),
            this._isDraggingSelection)
          ) {
            "touchend" === s.type && (this._isDraggingSelection = !1);
            return;
          }
          this.isTouching = "touchstart" === s.type || "touchmove" === s.type;
          let o = 0 === t && 0 === i;
          if (
            this.options.syncTouch &&
            r &&
            "touchstart" === s.type &&
            o &&
            !this.isStopped &&
            !this.isLocked
          )
            return void this.reset();
          let a =
            ("vertical" === this.options.gestureOrientation && 0 === i) ||
            ("horizontal" === this.options.gestureOrientation && 0 === t);
          if (o || a) return;
          let l = s.composedPath();
          l = l.slice(0, l.indexOf(this.rootElement));
          let c = this.options.prevent,
            d = Math.abs(t) >= Math.abs(i) ? "horizontal" : "vertical";
          if (
            l.find(
              (e) =>
                e instanceof HTMLElement &&
                (("function" == typeof c && c?.(e)) ||
                  e.hasAttribute?.("data-lenis-prevent") ||
                  ("vertical" === d && e.hasAttribute?.("data-lenis-prevent-vertical")) ||
                  ("horizontal" === d && e.hasAttribute?.("data-lenis-prevent-horizontal")) ||
                  (r && e.hasAttribute?.("data-lenis-prevent-touch")) ||
                  (n && e.hasAttribute?.("data-lenis-prevent-wheel")) ||
                  (this.options.allowNestedScroll && this.hasNestedScroll(e, { deltaX: t, deltaY: i }))),
            )
          )
            return;
          if (this.isStopped || this.isLocked) {
            s.cancelable && s.preventDefault();
            return;
          }
          if (!((this.options.syncTouch && r) || (this.options.smoothWheel && n))) {
            ((this.isScrolling = "native"), this.animate.stop(), (s.lenisStopPropagation = !0));
            return;
          }
          let h = i;
          ("both" === this.options.gestureOrientation
            ? (h = Math.abs(i) > Math.abs(t) ? i : t)
            : "horizontal" === this.options.gestureOrientation && (h = t),
            (!this.options.overscroll ||
              this.options.infinite ||
              (this.options.wrapper !== window &&
                this.limit > 0 &&
                ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
                  (0 === this.animatedScroll && i > 0) ||
                  (this.animatedScroll === this.limit && i < 0)))) &&
              (s.lenisStopPropagation = !0),
            s.cancelable && s.preventDefault());
          let u = r && this.options.syncTouch,
            p = r && "touchend" === s.type;
          (p && (h = Math.sign(h) * Math.abs(this.velocity) ** this.options.touchInertiaExponent),
            this.scrollTo(this.targetScroll + h, {
              programmatic: !1,
              ...(u
                ? { lerp: p ? this.options.syncTouchLerp : 1 }
                : { lerp: this.options.lerp, duration: this.options.duration, easing: this.options.easing }),
            }));
        };
        resize() {
          (this.dimensions.resize(),
            (this.animatedScroll = this.targetScroll = this.actualScroll),
            this.emit());
        }
        emit() {
          this.emitter.emit("scroll", this);
        }
        onNativeScroll = () => {
          if (
            (null !== this._resetVelocityTimeout &&
              (clearTimeout(this._resetVelocityTimeout), (this._resetVelocityTimeout = null)),
            this._preventNextNativeScrollEvent)
          ) {
            this._preventNextNativeScrollEvent = !1;
            return;
          }
          if (!1 === this.isScrolling || "native" === this.isScrolling) {
            let e = this.animatedScroll;
            ((this.animatedScroll = this.targetScroll = this.actualScroll),
              (this.lastVelocity = this.velocity),
              (this.velocity = this.animatedScroll - e),
              (this.direction = Math.sign(this.animatedScroll - e)),
              this.isStopped || (this.isScrolling = "native"),
              this.emit(),
              0 !== this.velocity &&
                (this._resetVelocityTimeout = setTimeout(() => {
                  ((this.lastVelocity = this.velocity),
                    (this.velocity = 0),
                    (this.isScrolling = !1),
                    this.emit());
                }, 400)));
          }
        };
        reset() {
          ((this.isLocked = !1),
            (this.isScrolling = !1),
            (this.animatedScroll = this.targetScroll = this.actualScroll),
            (this.lastVelocity = this.velocity = 0),
            this.animate.stop());
        }
        start() {
          if (this.isStopped) {
            if (this.options.autoToggle) return void this.rootElement.style.removeProperty("overflow");
            this.internalStart();
          }
        }
        internalStart() {
          this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
        }
        stop() {
          if (!this.isStopped) {
            if (this.options.autoToggle) return void this.rootElement.style.setProperty("overflow", "clip");
            this.internalStop();
          }
        }
        internalStop() {
          this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
        }
        raf = (e) => {
          let t = e - (this.time || e);
          ((this.time = e),
            this.animate.advance(0.001 * t),
            this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf)));
        };
        scrollTo(
          e,
          {
            offset: t = 0,
            immediate: i = !1,
            lock: s = !1,
            programmatic: n = !0,
            lerp: o = n ? this.options.lerp : void 0,
            duration: a = n ? this.options.duration : void 0,
            easing: l = n ? this.options.easing : void 0,
            onStart: c,
            onComplete: d,
            force: h = !1,
            userData: p,
          } = {},
        ) {
          if (
            (this.prefersReducedMotion && (n ? (i = !0) : ((o = 1), (a = void 0), (l = void 0))),
            (this.isStopped || this.isLocked) && !h)
          )
            return;
          let m = e,
            f = t;
          if ("string" == typeof m && ["top", "left", "start", "#"].includes(m)) m = 0;
          else if ("string" == typeof m && ["bottom", "right", "end"].includes(m)) m = this.limit;
          else {
            let e = null;
            if (
              ("string" == typeof m
                ? (e = m.startsWith("#") ? document.getElementById(m.slice(1)) : document.querySelector(m)) ||
                  ("#top" === m ? (m = 0) : console.warn("Lenis: Target not found", m))
                : m instanceof Element && (e = m),
              e)
            ) {
              if (this.options.wrapper !== window) {
                let e = this.rootElement.getBoundingClientRect();
                f -= this.isHorizontal ? e.left : e.top;
              }
              let t = e.getBoundingClientRect(),
                i = getComputedStyle(e),
                s = this.isHorizontal
                  ? Number.parseFloat(i.scrollMarginLeft)
                  : Number.parseFloat(i.scrollMarginTop),
                r = getComputedStyle(this.rootElement),
                n = this.isHorizontal
                  ? Number.parseFloat(r.scrollPaddingLeft)
                  : Number.parseFloat(r.scrollPaddingTop);
              m =
                (this.isHorizontal ? t.left : t.top) +
                this.animatedScroll -
                (Number.isNaN(s) ? 0 : s) -
                (Number.isNaN(n) ? 0 : n);
            }
          }
          if ("number" == typeof m) {
            if (((m += f), this.options.infinite)) {
              if (n) {
                this.targetScroll = this.animatedScroll = this.scroll;
                let e = m - this.animatedScroll;
                e > this.limit / 2 ? (m -= this.limit) : e < -this.limit / 2 && (m += this.limit);
              }
            } else m = r(0, m, this.limit);
            if (m === this.targetScroll) {
              (c?.(this), d?.(this));
              return;
            }
            if (((this.userData = p ?? {}), i)) {
              ((this.animatedScroll = this.targetScroll = m),
                this.setScroll(this.scroll),
                this.reset(),
                this.preventNextNativeScrollEvent(),
                this.emit(),
                d?.(this),
                (this.userData = {}),
                requestAnimationFrame(() => {
                  this.dispatchScrollendEvent();
                }));
              return;
            }
            (n || (this.targetScroll = m),
              "number" == typeof a && "function" != typeof l
                ? (l = u)
                : "function" == typeof l && "number" != typeof a && (a = 1),
              this.animate.fromTo(this.animatedScroll, m, {
                duration: a,
                easing: l,
                lerp: o,
                onStart: () => {
                  (s && (this.isLocked = !0), (this.isScrolling = "smooth"), c?.(this));
                },
                onUpdate: (e, t) => {
                  ((this.isScrolling = "smooth"),
                    (this.lastVelocity = this.velocity),
                    (this.velocity = e - this.animatedScroll),
                    (this.direction = Math.sign(this.velocity)),
                    (this.animatedScroll = e),
                    this.setScroll(this.scroll),
                    n && (this.targetScroll = e),
                    t || this.emit(),
                    t &&
                      (this.reset(),
                      this.emit(),
                      d?.(this),
                      (this.userData = {}),
                      requestAnimationFrame(() => {
                        this.dispatchScrollendEvent();
                      }),
                      this.preventNextNativeScrollEvent()));
                },
              }));
          }
        }
        preventNextNativeScrollEvent() {
          ((this._preventNextNativeScrollEvent = !0),
            requestAnimationFrame(() => {
              this._preventNextNativeScrollEvent = !1;
            }));
        }
        hasNestedScroll(e, { deltaX: t, deltaY: i }) {
          let s,
            r,
            n,
            o,
            a,
            l,
            c,
            d,
            h,
            u,
            p,
            m,
            f,
            g,
            v,
            w,
            y = Date.now();
          e._lenis || (e._lenis = {});
          let x = e._lenis;
          if (y - (x.time ?? 0) > 2e3) {
            x.time = Date.now();
            let t = window.getComputedStyle(e);
            if (
              ((x.computedStyle = t),
              (s = ["auto", "overlay", "scroll"].includes(t.overflowX)),
              (r = ["auto", "overlay", "scroll"].includes(t.overflowY)),
              (a = ["auto"].includes(t.overscrollBehaviorX)),
              (l = ["auto"].includes(t.overscrollBehaviorY)),
              (x.hasOverflowX = s),
              (x.hasOverflowY = r),
              !(s || r))
            )
              return !1;
            ((c = e.scrollWidth),
              (d = e.scrollHeight),
              (h = e.clientWidth),
              (u = e.clientHeight),
              (n = c > h),
              (o = d > u),
              (x.isScrollableX = n),
              (x.isScrollableY = o),
              (x.scrollWidth = c),
              (x.scrollHeight = d),
              (x.clientWidth = h),
              (x.clientHeight = u),
              (x.hasOverscrollBehaviorX = a),
              (x.hasOverscrollBehaviorY = l));
          } else
            ((n = x.isScrollableX),
              (o = x.isScrollableY),
              (s = x.hasOverflowX),
              (r = x.hasOverflowY),
              (c = x.scrollWidth),
              (d = x.scrollHeight),
              (h = x.clientWidth),
              (u = x.clientHeight),
              (a = x.hasOverscrollBehaviorX),
              (l = x.hasOverscrollBehaviorY));
          if (!((s && n) || (r && o))) return !1;
          let b = Math.abs(t) >= Math.abs(i) ? "horizontal" : "vertical";
          if ("horizontal" === b)
            ((p = Math.round(e.scrollLeft)), (m = c - h), (f = t), (g = s), (v = n), (w = a));
          else {
            if ("vertical" !== b) return !1;
            ((p = Math.round(e.scrollTop)), (m = d - u), (f = i), (g = r), (v = o), (w = l));
          }
          return (!w && (p >= m || p <= 0)) || ((f > 0 ? p < m : p > 0) && g && v);
        }
        get rootElement() {
          return this.options.wrapper === window ? document.documentElement : this.options.wrapper;
        }
        get limit() {
          return this.options.naiveDimensions
            ? this.isHorizontal
              ? this.rootElement.scrollWidth - this.rootElement.clientWidth
              : this.rootElement.scrollHeight - this.rootElement.clientHeight
            : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
        }
        get isHorizontal() {
          return "horizontal" === this.options.orientation;
        }
        get actualScroll() {
          let e = this.options.wrapper;
          return this.isHorizontal ? (e.scrollX ?? e.scrollLeft) : (e.scrollY ?? e.scrollTop);
        }
        get scroll() {
          var e;
          return this.options.infinite
            ? ((this.animatedScroll % (e = this.limit)) + e) % e
            : this.animatedScroll;
        }
        get progress() {
          return 0 === this.limit ? 1 : this.scroll / this.limit;
        }
        get isScrolling() {
          return this._isScrolling;
        }
        set isScrolling(e) {
          this._isScrolling !== e && ((this._isScrolling = e), this.updateClassName());
        }
        get isStopped() {
          return this._isStopped;
        }
        set isStopped(e) {
          this._isStopped !== e && ((this._isStopped = e), this.updateClassName());
        }
        get isLocked() {
          return this._isLocked;
        }
        set isLocked(e) {
          this._isLocked !== e && ((this._isLocked = e), this.updateClassName());
        }
        get isSmooth() {
          return "smooth" === this.isScrolling;
        }
        get prefersReducedMotion() {
          return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches;
        }
        get className() {
          let e = "lenis";
          return (
            this.options.autoToggle && (e += " lenis-autoToggle"),
            this.isStopped && (e += " lenis-stopped"),
            this.isLocked && (e += " lenis-locked"),
            this.isScrolling && (e += " lenis-scrolling"),
            "smooth" === this.isScrolling && (e += " lenis-smooth"),
            e
          );
        }
        updateClassName() {
          (this.cleanUpClassName(),
            this.className.split(" ").forEach((e) => {
              this.rootElement.classList.add(e);
            }));
        }
        cleanUpClassName() {
          for (let e of Array.from(this.rootElement.classList))
            ("lenis" === e || e.startsWith("lenis-")) && this.rootElement.classList.remove(e);
        }
      },
      m = e.i(9214),
      f = e.i(5500),
      f = f;
    function g({ stageRef: e, canvasRef: t, colourSrc: s }) {
      return (
        (0, i.useEffect)(() => {
          let i = e.current,
            r = t.current;
          if (!i || !r) return;
          let n = r.getContext("2d");
          if (!n) return;
          let o = i.querySelector("img");
          if (!o) return;
          let a = Math.min(window.devicePixelRatio || 1, 2),
            l = () => {
              let e = document.createElement("canvas");
              return [e, e.getContext("2d")];
            },
            [c, d] = l(),
            [h, u] = l(),
            [p, m] = l(),
            [f, g] = l(),
            v = new Image(),
            w = new Image();
          ((v.src = o.currentSrc || o.src), (w.src = s));
          let y = 1,
            x = 1,
            b = 135 * a,
            S = [],
            _ = null,
            j = 999,
            M = !1,
            N = !1;
          function C(e, t) {
            if ((e.clearRect(0, 0, y, x), !t.naturalWidth)) return;
            let i = Math.min(y / t.naturalWidth, x / t.naturalHeight),
              s = t.naturalWidth * i,
              r = t.naturalHeight * i;
            e.save(); if(t===v)e.filter="grayscale(1)"; e.drawImage(t, (y - s) / 2, x - r, s, r); e.restore();
          }
          function E() {
            if (!i || !r) return;
            let e = i.getBoundingClientRect();
            for (let t of ((y = Math.max(1, Math.round(e.width * a))),
            (x = Math.max(1, Math.round(e.height * a))),
            [r, c, h, p, f]))
              ((t.width = y), (t.height = x));
            ((b = 135 * a), C(d, v), C(u, w), T());
          }
          function R() {
            n &&
              ((n.globalCompositeOperation = "source-over"),
              n.clearRect(0, 0, y, x),
              n.drawImage(c, 0, 0),
              (n.globalCompositeOperation = "destination-out"),
              n.drawImage(p, 0, 0),
              (g.globalCompositeOperation = "source-over"),
              g.clearRect(0, 0, y, x),
              g.drawImage(h, 0, 0),
              (g.globalCompositeOperation = "destination-in"),
              g.drawImage(p, 0, 0),
              (n.globalCompositeOperation = "lighter"),
              n.drawImage(f, 0, 0),
              (n.globalCompositeOperation = "source-over"));
          }
          function T() {
            ((N = !1), o && (o.style.visibility = ""), n && n.clearRect(0, 0, y, x), m.clearRect(0, 0, y, x));
          }
          function L() {
            let e = S.length > 0;
            if ((e ? (j = 0) : j++, j >= 140)) {
              (T(), (M = !1));
              return;
            }
            let t = e ? 0.016 : Math.min(0.016 + 0.0035 * j, 0.45);
            if (
              ((m.globalCompositeOperation = "destination-out"),
              (m.fillStyle = `rgba(0,0,0,${t})`),
              m.fillRect(0, 0, y, x),
              e)
            ) {
              for (let e of S)
                !(function (e, t) {
                  let i = m.createRadialGradient(e, t, 0, e, t, b);
                  (i.addColorStop(0, "rgba(255,255,255,1)"),
                    i.addColorStop(0.55, "rgba(255,255,255,.82)"),
                    i.addColorStop(1, "rgba(255,255,255,0)"),
                    (m.globalCompositeOperation = "source-over"),
                    (m.fillStyle = i),
                    m.fillRect(e - b, t - b, 2 * b, 2 * b));
                })(e.x, e.y);
              S.length = 0;
            }
            (R(), !N && o && ((N = !0), R(), (o.style.visibility = "hidden")), requestAnimationFrame(L));
          }
          ((v.onload = () => C(d, v)), (w.onload = () => C(u, w)));
          let O = (e, t) => {
              if (!w.naturalWidth || !v.naturalWidth) return;
              let s = i.getBoundingClientRect(),
                r = (e - s.left) * a,
                n = (t - s.top) * a;
              if (r < -b || n < -b || r > y + b || n > x + b) {
                _ = null;
                return;
              }
              if (_) {
                let e = r - _.x,
                  t = n - _.y,
                  i = Math.min(Math.ceil(Math.hypot(e, t) / Math.max(0.3 * b, 1)), 60);
                for (let s = 1; s <= i; s++) S.push({ x: _.x + (e * s) / i, y: _.y + (t * s) / i });
              } else S.push({ x: r, y: n });
              ((_ = { x: r, y: n }), M || ((M = !0), (j = 0), requestAnimationFrame(L)));
            },
            z = (e) => {
              O(e.clientX, e.clientY);
            },
            P = (e) => {
              O(e.clientX, e.clientY);
            },
            k = (e) => {
              e.touches && e.touches[0] && O(e.touches[0].clientX, e.touches[0].clientY);
            },
            W = (e) => {
              e.touches && e.touches[0] && O(e.touches[0].clientX, e.touches[0].clientY);
            },
            I = () => {
              _ = null;
            };
          (window.addEventListener("pointermove", z, { passive: !0 }),
            window.addEventListener("pointerdown", P, { passive: !0 }),
            i.addEventListener("touchmove", k, { passive: !0 }),
            i.addEventListener("touchstart", W, { passive: !0 }),
            window.addEventListener("touchend", I, { passive: !0 }),
            window.addEventListener("pointerup", I, { passive: !0 }),
            window.matchMedia("(max-width: 1023.98px)").matches &&
              setTimeout(() => {
                let e = i.getBoundingClientRect();
                e.width > 0 && e.height > 0 && O(e.left + 0.5 * e.width, e.top + 0.42 * e.height);
              }, 900));
          let $ = new ResizeObserver(E);
          return (
            $.observe(i),
            E(),
            () => {
              (window.removeEventListener("pointermove", z),
                window.removeEventListener("pointerdown", P),
                i.removeEventListener("touchmove", k),
                i.removeEventListener("touchstart", W),
                window.removeEventListener("touchend", I),
                window.removeEventListener("pointerup", I),
                $.disconnect());
            }
          );
        }, [e, t, s]),
        null
      );
    }
    function v() {
      let e = (0, i.useRef)(null),
        s = (0, i.useRef)(null);
      return (0, t.jsxs)("div", {
        className: "fig",
        id: "fig",
        ref: e,
        children: [
          (0, t.jsx)(f.Image, {
            id: "figBase",
            src: "praveen-portrait.webp",
            alt: "Portrait of Praveen Kumar E, AI and Data Science student",
            width: 1122,
            height: 1159,
            priority: !0,
            sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 768px",
            unoptimized: !0,
            draggable: !1,
            className: "fig__img",
          }),
          (0, t.jsx)("canvas", { id: "figCanvas", ref: s, "aria-hidden": "true" }),
          (0, t.jsx)(g, {
            stageRef: e,
            canvasRef: s,
            colourSrc: "praveen-portrait.webp",
          }),
        ],
      });
    }
    var w = e.i(85149);
    function y() {
      let e = (0, i.useRef)(null),
        s = (0, i.useRef)(null),
        r = (0, i.useRef)(null),
        n = (0, i.useRef)(null),
        o = (0, i.useRef)(null),
        a = (0, i.useRef)(null),
        l = (0, i.useRef)(null),
        c = (0, i.useRef)(null),
        d = w.U.length;
      (0, i.useEffect)(() => {
        let t,
          i,
          h = o.current,
          u = a.current,
          p = l.current,
          m = c.current,
          f = e.current,
          g = s.current,
          v = n.current,
          y = r.current;
        if (!h || !u || !p || !m || !f || !g || !v || !y) return;
        let x = 0,
          b = (e, t) => {
            let i = e.querySelector(".cal__word"),
              s = e.querySelector(".cal__no");
            (i && (i.textContent = w.U[t]),
              s && (s.textContent = `${String(t + 1).padStart(2, "0")} / ${String(d).padStart(2, "0")}`));
          };
        function S() {
          h.style.fontSize = "";
          let e = parseFloat(getComputedStyle(h).fontSize) || 16,
            t = 0;
          for (let e of w.U) ((m.textContent = e), (t = Math.max(t, m.getBoundingClientRect().width)));
          let i = t / e + 0.8 + 0.06;
          (u.style.setProperty("--cal-w", i.toFixed(3) + "em"),
            h.style.setProperty("--cal-w", i.toFixed(3) + "em"));
          let s = h.closest(".h1") || h.parentElement;
          if (s) {
            let t = s.getBoundingClientRect().width - 0.25 * e,
              r = i * e;
            r > t && t > 0 && (h.style.fontSize = ((e * t) / r).toFixed(2) + "px");
          }
          let r = Math.max(5, Math.round((i - 0.64) / 0.7) + 1);
          ((p.innerHTML = "<i></i>".repeat(r)),
            h.querySelectorAll(".cal__holes").forEach((e) => {
              e.innerHTML = "<i></i>".repeat(r);
            }));
        }
        (b(g, 0), b(y, 1), S(), document.fonts?.ready && document.fonts.ready.then(S));
        let _ = () => {
          (clearTimeout(i), (i = setTimeout(S, 120)));
        };
        window.addEventListener("resize", _);
        let j = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        return (
          (t = setTimeout(function e() {
            if (document.hidden) {
              t = setTimeout(e, 600);
              return;
            }
            let i = (x + 1) % d;
            if (j) {
              (b(g, (x = i)), b(y, (x + 1) % d), (t = setTimeout(e, 2400)));
              return;
            }
            (g.animate(
              [{ opacity: 1 }, { opacity: 1, offset: 0.285 }, { opacity: 0, offset: 0.295 }, { opacity: 0 }],
              { duration: 1250, easing: "linear", fill: "forwards" },
            ),
              v.animate(
                [
                  { filter: "brightness(1)" },
                  { filter: "brightness(1.02)", offset: 0.29 },
                  { filter: "brightness(.96)", offset: 0.45 },
                  { filter: "brightness(.9)" },
                ],
                { duration: 1250, easing: "linear", fill: "forwards" },
              ));
            let s = f.animate(
                [
                  { transform: "translateZ(.004em) rotateX(0deg)" },
                  { transform: "translateZ(.004em) rotateX(352deg)" },
                ],
                { duration: 1250, easing: "cubic-bezier(.5,.05,.2,1)", fill: "forwards" },
              ),
              r = g.querySelector(".cal__shade"),
              n = y.querySelector(".cal__shade");
            (r &&
              r.animate(
                [
                  { opacity: 0 },
                  { opacity: 0.45, offset: 0.2 },
                  { opacity: 0, offset: 0.275 },
                  { opacity: 0 },
                ],
                { duration: 1250, easing: "linear", fill: "forwards" },
              ),
              n &&
                n.animate([{ opacity: 0.7 }, { opacity: 0 }], {
                  duration: 1125,
                  easing: "cubic-bezier(.3,.6,.4,1)",
                  fill: "forwards",
                }),
              (s.onfinish = () => {
                (b(g, (x = i)),
                  f.getAnimations({ subtree: !0 }).forEach((e) => e.cancel()),
                  h.querySelectorAll(".cal__shade").forEach((e) => {
                    e.getAnimations().forEach((e) => e.cancel());
                  }),
                  b(y, (x + 1) % d),
                  (t = setTimeout(e, 1700)));
              }));
          }, 1300)),
          () => {
            (clearTimeout(t), clearTimeout(i), window.removeEventListener("resize", _));
          }
        );
      }, [d]);
      let h = Array.from({ length: 10 }).map((e, i) => (0, t.jsx)("i", {}, i));
      return (0, t.jsxs)("span", {
        className: "cal rv",
        id: "cal",
        ref: o,
        style: { "--d": "520ms" },
        children: [
          (0, t.jsxs)("span", {
            className: "cal__body",
            ref: a,
            children: [
              (0, t.jsx)("span", { className: "cal__stand" }),
              (0, t.jsxs)("span", {
                className: "cal__stack",
                children: [
                  (0, t.jsx)("span", {
                    className: "cal__back",
                    children: (0, t.jsx)("span", { className: "cal__holes", children: h }),
                  }),
                  (0, t.jsxs)("span", {
                    className: "cal__page",
                    "data-under": !0,
                    ref: r,
                    children: [
                      (0, t.jsx)("span", { className: "cal__holes", children: h }),
                      (0, t.jsx)("span", { className: "cal__word", children: w.U[1] }),
                      (0, t.jsxs)("span", {
                        className: "cal__no",
                        children: ["02 / ", String(d).padStart(2, "0")],
                      }),
                      (0, t.jsx)("span", { className: "cal__shade" }),
                    ],
                  }),
                  (0, t.jsxs)("span", {
                    className: "cal__leaf",
                    ref: e,
                    children: [
                      (0, t.jsxs)("span", {
                        className: "cal__face",
                        ref: s,
                        children: [
                          (0, t.jsx)("span", { className: "cal__holes", children: h }),
                          (0, t.jsx)("span", { className: "cal__word", children: w.U[0] }),
                          (0, t.jsxs)("span", {
                            className: "cal__no",
                            children: ["01 / ", String(d).padStart(2, "0")],
                          }),
                          (0, t.jsx)("span", { className: "cal__shade" }),
                        ],
                      }),
                      (0, t.jsx)("span", {
                        className: "cal__rear",
                        ref: n,
                        children: (0, t.jsx)("span", { className: "cal__holes", children: h }),
                      }),
                    ],
                  }),
                ],
              }),
              (0, t.jsx)("span", { className: "cal__rings", ref: l, children: h }),
            ],
          }),
          (0, t.jsx)("span", { className: "cal__measure", ref: c }),
        ],
      });
    }
    var x = e.i(75157);
    function b({
      variant: e = "dark",
      arrow: s = !1,
      icon: r,
      children: n,
      className: o,
      type: a = "button",
      ...l
    }) {
      let c = (0, i.useRef)(null);
      return (0, t.jsx)("button", {
        ref: c,
        type: a,
        className: (0, x.c)(
          "pill",
          "dark" === e && "pill--dark",
          "outline" === e && "pill--outline",
          s && "pill--arrow",
          o,
        ),
        ...l,
        children: (0, t.jsxs)("span", {
          className: "pill__in",
          children: [
            n,
            (s || r) &&
              (0, t.jsx)("span", {
                className: "pill__badge",
                children:
                  r ||
                  (0, t.jsx)("svg", {
                    "aria-hidden": "true",
                    focusable: "false",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: (0, t.jsx)("path", { d: "M5 12h14M13 6l6 6-6 6" }),
                  }),
              }),
          ],
        }),
      });
    }
    function S({ onOpenContact: e }) {
      return (0, t.jsxs)("div", {
        className: "ctas rv",
        style: { "--d": "750ms" },
        children: [
          (0, t.jsxs)(b, {
            variant: "dark",
            arrow: !0,
            onClick: e,
            className: "cta-talk-btn",
            children: [
              (0, t.jsx)("span", { className: "cta-label-desktop", children: "Get In Touch" }),
              (0, t.jsxs)("span", {
                className: "cta-label-mobile",
                children: [
                  (0, t.jsxs)("svg", {
                    className: "cta-mail-icon",
                    width: "16",
                    height: "16",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    focusable: "false",
                    children: [
                      (0, t.jsx)("rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }),
                      (0, t.jsx)("path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }),
                    ],
                  }),
                  "Say Hello",
                ],
              }),
            ],
          }),
          (0, t.jsxs)(b, {
            variant: "outline",
            onClick: () => (0, x.Q)("works"),
            className: "cta-explore-btn",
            children: [
              (0, t.jsx)("span", { className: "cta-label-desktop", children: "View My Work" }),
              (0, t.jsxs)("span", {
                className: "cta-label-mobile",
                children: [
                  (0, t.jsxs)("svg", {
                    className: "cta-grid-icon",
                    width: "15",
                    height: "15",
                    viewBox: "0 0 24 24",
                    fill: "currentColor",
                    "aria-hidden": "true",
                    focusable: "false",
                    children: [
                      (0, t.jsx)("rect", { x: "3", y: "3", width: "7", height: "7", rx: "1.5" }),
                      (0, t.jsx)("rect", { x: "14", y: "3", width: "7", height: "7", rx: "1.5" }),
                      (0, t.jsx)("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1.5" }),
                      (0, t.jsx)("rect", { x: "14", y: "14", width: "7", height: "7", rx: "1.5" }),
                    ],
                  }),
                  "View My Work",
                ],
              }),
            ],
          }),
        ],
      });
    }
    let _ = [
      {
        id: "glass-primary",
        basePoints: [
          { x: -0.15, y: 0.82 },
          { x: 0.22, y: 0.7 },
          { x: 0.52, y: 0.52 },
          { x: 0.78, y: 0.38 },
          { x: 1.15, y: 0.26 },
        ],
        amplitudes: [12, 16, 20, 15, 10],
        freqs: [25e-5, 32e-5, 24e-5, 3e-4, 22e-5],
        phases: [0, 1.4, 2.8, 4.2, 5.5],
        baseWidth: 50,
        depth: 0.65,
        rimOpacity: 0.5,
        bodyOpacity: 0.12,
        counterRimOpacity: 0.18,
      },
      {
        id: "glass-hairline",
        basePoints: [
          { x: -0.12, y: 0.77 },
          { x: 0.26, y: 0.66 },
          { x: 0.55, y: 0.48 },
          { x: 0.8, y: 0.34 },
          { x: 1.16, y: 0.22 },
        ],
        amplitudes: [10, 14, 18, 12, 8],
        freqs: [28e-5, 35e-5, 26e-5, 32e-5, 24e-5],
        phases: [0.6, 2, 3.4, 4.8, 6],
        baseWidth: 1.25,
        depth: 0.8,
        rimOpacity: 0.55,
        bodyOpacity: 0,
        counterRimOpacity: 0,
        isHairline: !0,
      },
    ];
    function j() {
      let e = (0, i.useRef)(null);
      return (
        (0, i.useEffect)(() => {
          let t,
            i = e.current;
          if (!i) return;
          let s = i.getContext("2d");
          if (!s) return;
          let r = !0,
            n = 0,
            o = 0,
            a = 1,
            l = 0,
            c = 0,
            d = 0,
            h = 0,
            u = (e) => {
              let t = window.innerWidth / 2,
                i = window.innerHeight / 2;
              ((l = (e.clientX - t) / t), (c = (e.clientY - i) / i));
            };
          window.addEventListener("mousemove", u, { passive: !0 });
          let p = () => {
            if (!i) return;
            let e = i.getBoundingClientRect();
            ((n = e.width),
              (o = e.height),
              (a = Math.min(window.devicePixelRatio || 1, 2)),
              (i.width = Math.round(n * a)),
              (i.height = Math.round(o * a)));
          };
          p();
          let m = new ResizeObserver(() => p());
          m.observe(i);
          let f = new IntersectionObserver(
            (e) => {
              e.forEach((e) => {
                r = e.isIntersecting;
              });
            },
            { threshold: 0.05 },
          );
          f.observe(i);
          let g = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            v = (e) => {
              if (!r || n <= 0 || o <= 0) {
                t = requestAnimationFrame(v);
                return;
              }
              ((d += (l - d) * 0.035), (h += (c - h) * 0.035));
              let i = "dark" === document.documentElement.dataset.mode;
              (s.save(),
                s.scale(a, a),
                s.clearRect(0, 0, n, o),
                _.forEach((t) => {
                  let r = t.basePoints.map((i, s) => {
                      let r = t.amplitudes[s] || 12,
                        a = t.freqs[s] || 25e-5,
                        l = t.phases[s] || 0,
                        c = Math.sin(e * a + l) * r + 0.25 * r * Math.cos(0.7 * a * e + 1.2 * l),
                        u = 0.25 * r * Math.cos(0.5 * a * e + l),
                        p = d * t.depth * 24,
                        m = h * t.depth * 16;
                      return { x: i.x * n + u + p, y: i.y * o + c + m };
                    }),
                    a = [];
                  for (let e = 0; e <= 64; e++)
                    a.push(
                      (function (e, t) {
                        let i = e.length;
                        if (0 === i) return { x: 0, y: 0 };
                        if (1 === i) return e[0];
                        let s = (i - 1) * t,
                          r = Math.floor(s),
                          n = s - r,
                          o = e[Math.max(0, r - 1)],
                          a = e[r],
                          l = e[Math.min(i - 1, r + 1)],
                          c = e[Math.min(i - 1, r + 2)],
                          d = n * n,
                          h = d * n;
                        return {
                          x:
                            0.5 *
                            (2 * a.x +
                              (-o.x + l.x) * n +
                              (2 * o.x - 5 * a.x + 4 * l.x - c.x) * d +
                              (-o.x + 3 * a.x - 3 * l.x + c.x) * h),
                          y:
                            0.5 *
                            (2 * a.y +
                              (-o.y + l.y) * n +
                              (2 * o.y - 5 * a.y + 4 * l.y - c.y) * d +
                              (-o.y + 3 * a.y - 3 * l.y + c.y) * h),
                        };
                      })(r, e / 64),
                    );
                  if (t.isHairline) {
                    (s.beginPath(), s.moveTo(a[0].x, a[0].y));
                    for (let e = 1; e <= 64; e++) s.lineTo(a[e].x, a[e].y);
                    let e = s.createLinearGradient(0, 0, n, 0.7 * o);
                    (i
                      ? (e.addColorStop(0, "rgba(255, 255, 255, 0.02)"),
                        e.addColorStop(0.3, `rgba(255, 255, 255, ${0.5 * t.rimOpacity})`),
                        e.addColorStop(0.7, `rgba(255, 255, 255, ${0.7 * t.rimOpacity})`),
                        e.addColorStop(1, "rgba(255, 255, 255, 0.02)"))
                      : (e.addColorStop(0, "rgba(30, 26, 22, 0.04)"),
                        e.addColorStop(0.3, `rgba(20, 18, 16, ${0.75 * t.rimOpacity})`),
                        e.addColorStop(0.7, `rgba(38, 34, 30, ${0.85 * t.rimOpacity})`),
                        e.addColorStop(1, "rgba(30, 26, 22, 0.04)")),
                      (s.lineWidth = t.baseWidth),
                      (s.strokeStyle = e),
                      s.stroke());
                    return;
                  }
                  let l = [],
                    c = [];
                  for (let e = 0; e <= 64; e++) {
                    let i = a[e],
                      s = a[Math.max(0, e - 1)],
                      r = a[Math.min(64, e + 1)],
                      n = r.x - s.x,
                      o = r.y - s.y,
                      d = Math.hypot(n, o) || 1,
                      h = -o / d,
                      u = n / d,
                      p = Math.sin((e / 64) * Math.PI),
                      m = (t.baseWidth * (0.3 + 0.7 * Math.pow(p, 0.65))) / 2;
                    (l.push({ x: i.x + h * m, y: i.y + u * m }), c.push({ x: i.x - h * m, y: i.y - u * m }));
                  }
                  (s.save(), s.beginPath(), s.moveTo(l[0].x, l[0].y));
                  for (let e = 1; e <= 64; e++) s.lineTo(l[e].x, l[e].y);
                  for (let e = 64; e >= 0; e--) s.lineTo(c[e].x, c[e].y);
                  s.closePath();
                  let u = l[32],
                    p = c[32],
                    m = s.createLinearGradient(u.x, u.y, p.x, p.y);
                  (i
                    ? (m.addColorStop(0, `rgba(255, 255, 255, ${0.4 * t.bodyOpacity})`),
                      m.addColorStop(0.5, `rgba(255, 255, 255, ${0.12 * t.bodyOpacity})`),
                      m.addColorStop(1, "rgba(20, 18, 18, 0)"))
                    : (m.addColorStop(0, `rgba(32, 28, 24, ${0.5 * t.bodyOpacity})`),
                      m.addColorStop(0.35, `rgba(45, 40, 35, ${0.35 * t.bodyOpacity})`),
                      m.addColorStop(0.75, `rgba(60, 54, 48, ${0.2 * t.bodyOpacity})`),
                      m.addColorStop(1, `rgba(32, 28, 24, ${0.45 * t.bodyOpacity})`)),
                    (s.fillStyle = m),
                    s.fill(),
                    s.restore(),
                    s.beginPath(),
                    s.moveTo(l[0].x, l[0].y));
                  for (let e = 1; e <= 64; e++) s.lineTo(l[e].x, l[e].y);
                  let f = s.createLinearGradient(l[0].x, l[0].y, l[64].x, l[64].y);
                  (i
                    ? (f.addColorStop(0, "rgba(255, 255, 255, 0.03)"),
                      f.addColorStop(0.25, `rgba(255, 255, 255, ${0.6 * t.rimOpacity})`),
                      f.addColorStop(0.65, `rgba(255, 255, 255, ${0.85 * t.rimOpacity})`),
                      f.addColorStop(1, "rgba(255, 255, 255, 0.03)"))
                    : (f.addColorStop(0, "rgba(30, 26, 22, 0.06)"),
                      f.addColorStop(0.25, `rgba(22, 20, 18, ${0.85 * t.rimOpacity})`),
                      f.addColorStop(0.65, `rgba(15, 13, 12, ${0.95 * t.rimOpacity})`),
                      f.addColorStop(0.9, `rgba(35, 30, 26, ${0.6 * t.rimOpacity})`),
                      f.addColorStop(1, "rgba(30, 26, 22, 0.05)")),
                    (s.lineWidth = 1.25),
                    (s.strokeStyle = f),
                    s.stroke(),
                    s.beginPath(),
                    s.moveTo(c[0].x, c[0].y));
                  for (let e = 1; e <= 64; e++) s.lineTo(c[e].x, c[e].y);
                  let g = s.createLinearGradient(c[0].x, c[0].y, c[64].x, c[64].y);
                  (i
                    ? (g.addColorStop(0, "rgba(255, 255, 255, 0.01)"),
                      g.addColorStop(0.5, `rgba(255, 255, 255, ${0.5 * t.counterRimOpacity})`),
                      g.addColorStop(1, "rgba(255, 255, 255, 0.01)"))
                    : (g.addColorStop(0, "rgba(35, 30, 26, 0.03)"),
                      g.addColorStop(0.4, `rgba(30, 26, 22, ${1.2 * t.counterRimOpacity})`),
                      g.addColorStop(0.8, `rgba(45, 40, 36, ${0.8 * t.counterRimOpacity})`),
                      g.addColorStop(1, "rgba(35, 30, 26, 0.03)")),
                    (s.lineWidth = 1),
                    (s.strokeStyle = g),
                    s.stroke());
                }),
                s.restore(),
                g || (t = requestAnimationFrame(v)));
            };
          return (
            (t = requestAnimationFrame(v)),
            () => {
              (cancelAnimationFrame(t),
                window.removeEventListener("mousemove", u),
                m.disconnect(),
                f.disconnect());
            }
          );
        }, []),
        (0, t.jsx)("canvas", { ref: e, className: "hero__glass", "aria-hidden": "true" })
      );
    }
    function M({ onOpenContact: e }) {
      return (0, t.jsxs)("section", {
        id: "home",
        className: "hero",
        "aria-label": "Introduction",
        children: [
          (0, t.jsx)("div", { className: "hero__vig", "aria-hidden": "true" }),
          (0, t.jsx)(j, {}),
          (0, t.jsx)("div", { className: "hero__stage", children: (0, t.jsx)(v, {}) }),
          (0, t.jsx)("div", {
            className: "shell hero__content",
            children: (0, t.jsxs)("div", {
              className: "hero__left",
              children: [
                (0, t.jsx)("h1", {
                  className: "h1",
                  children: (0, t.jsxs)("span", {
                    children: [
                      (0, t.jsx)("span", {
                        className: "line",
                        children: (0, t.jsxs)("span", {
                          style: { "--d": "250ms" },
                          children: [
                            "Hi, I'm ",
                            (0, t.jsx)("span", { className: "hero-cursive-name", children: "Praveen" }),
                            ".",
                          ],
                        }),
                      }),
                      (0, t.jsx)("span", {
                        className: "line",
                        children: (0, t.jsx)("span", {
                          className: "soft hero-cursive-sub",
                          style: { "--d": "370ms" },
                          children: "I design and build",
                        }),
                      }),
                      (0, t.jsxs)("span", {
                        className: "cal-line",
                        children: [
                          (0, t.jsx)(y, {}),
                          (0, t.jsx)("span", {
                            className: "sr-only",
                            children:
                              "Full-Stack Software Engineering, UI/UX Experiences, Web Applications, and AI Products",
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, t.jsx)("p", {
                  className: "hero__desc rv",
                  style: {
                    "--d": "480ms",
                    maxWidth: "560px",
                    margin: "18px 0 28px",
                    fontSize: "1.05rem",
                    lineHeight: 1.6,
                    opacity: 0.88,
                    letterSpacing: "-0.01em",
                  },
                  children:
                    "I’m a third-year AI and Data Science student. I build web apps and AI tools that spot driver fatigue, analyse retinal images and help students compare engineering colleges.",
                }),
                (0, t.jsx)(S, { onOpenContact: e }),
              ],
            }),
          }),
          (0, t.jsxs)("div", {
            className: "shell hero__bar rv",
            children: [
              (0, t.jsx)("span", { children: "B.Tech AI & DS (2028)" }),
              (0, t.jsx)("span", { className: "mid", children: "18+ GitHub Projects · 7 Certificates" }),
              (0, t.jsxs)("span", {
                className: "scroll",
                children: ["Scroll to explore ", (0, t.jsx)("i", { "aria-hidden": "true", children: "↓" })],
              }),
            ],
          }),
        ],
      });
    }
    var N = e.i(22016),
      C = e.i(18566);
    function E() {
      let e = (0, C.useRouter)(),
        [s, r] = (0, i.useState)(null),
        [n, o] = (0, i.useState)(!1),
        [a, l] = (0, i.useState)(null),
        c = (0, i.useRef)(null),
        d = (0, i.useRef)(null),
        h = (0, i.useRef)(null),
        u = (0, i.useRef)(new Map()),
        p = (0, i.useRef)(new Map()),
        m = (0, i.useRef)(new Map()),
        f = (0, i.useRef)(!1),
        g = (0, i.useRef)({
          active: !1,
          startX: 0,
          startY: 0,
          dx: 0,
          dy: 0,
          baseCur: 0,
          step: 0,
          pointerId: null,
        }),
        v = (0, i.useRef)(!1);
      ((0, i.useEffect)(() => {
        let e = () => {
          window.location.hash.includes("photo") && o(!0);
        };
        return (
          e(),
          window.addEventListener("hashchange", e),
          () => {
            (window.removeEventListener("hashchange", e),
              document.querySelector(".hdr")?.classList.remove("away"),
              document.querySelector(".mob-hdr")?.classList.remove("away"),
              document.getElementById("cord")?.classList.remove("away"));
          }
        );
      }, []),
        (0, i.useEffect)(
          () => (
            w.z.forEach((e) => {
              let t = (function (e, t) {
                let i = e.tension,
                  s = e.friction,
                  r = e.mass ?? 1,
                  n = 0,
                  o = 0,
                  a = 0,
                  l = !1,
                  c = 0;
                function d(e) {
                  if (!l) return;
                  c || (c = e);
                  let h = Math.min((e - c) / 1e3, 0.064);
                  c = e;
                  let u = -s * a;
                  if (
                    ((a += ((-i * (n - o) + u) / r) * h),
                    t((n += a * h)),
                    0.001 > Math.abs(a) && 0.001 > Math.abs(n - o))
                  ) {
                    ((a = 0), (l = !1), t((n = o)));
                    return;
                  }
                  requestAnimationFrame(d);
                }
                return {
                  set(e) {
                    ((o = e), l || ((l = !0), (c = 0), requestAnimationFrame(d)));
                  },
                  snap(e) {
                    ((o = e), (a = 0), (l = !1), t((n = e)));
                  },
                  get: () => n,
                  stop() {
                    l = !1;
                  },
                };
              })({ tension: 120, friction: 14 }, (t) => {
                let i = p.current.get(e.id),
                  s = m.current.get(e.id),
                  r = Math.max(0, t);
                (i && (i.style.transform = `rotateY(${72 * r}deg)`),
                  s && s.style.setProperty("--o", r.toFixed(4)));
              });
              u.current.set(e.id, t);
            }),
            () => {
              u.current.forEach((e) => e.stop());
            }
          ),
          [],
        ));
      let y = (0, i.useCallback)(() => {
          if (window.innerWidth >= 640 || f.current) return;
          let e = c.current,
            t = h.current;
          if (!e || !t) return;
          let i = e.getBoundingClientRect(),
            s = e.offsetHeight - window.innerHeight;
          if (s <= 0) return;
          let n = Math.min(1, Math.max(0, -i.top / s));
          if (
            (r(Math.min(w.z.length - 1, Math.round(3 * n))), g.current.active && Math.abs(g.current.dx) > 10)
          )
            return;
          let o = Array.from(t.children);
          if (o.length > 1) {
            let e = o[1].offsetLeft - o[0].offsetLeft;
            t.style.transform = `translate3d(${(-(3 * n) * e).toFixed(2)}px, 0, 0)`;
          }
        }, []),
        x = (0, i.useCallback)((e) => {
          let t = c.current;
          if (!t) return;
          let i = Math.max(0, Math.min(w.z.length - 1, e)),
            s = t.offsetHeight - window.innerHeight;
          if (s <= 0) return;
          let r = t.getBoundingClientRect().top + window.scrollY + (i / Math.max(1, w.z.length - 1)) * s,
            n = window.__lenis;
          n ? n.scrollTo(r) : window.scrollTo({ top: r, behavior: "smooth" });
        }, []),
        b = (e, t, i = null) => {
          if (window.innerWidth >= 640 || f.current) return;
          let { baseCur: s, step: r } = (() => {
            let e = c.current,
              t = h.current;
            if (!e || !t) return { baseCur: 0, step: 0 };
            let i = e.getBoundingClientRect(),
              s = e.offsetHeight - window.innerHeight,
              r = s > 0 ? Math.min(1, Math.max(0, -i.top / s)) : 0,
              n = Array.from(t.children);
            return { baseCur: 3 * r, step: n.length > 1 ? n[1].offsetLeft - n[0].offsetLeft : 0 };
          })();
          ((g.current = {
            active: !0,
            startX: e,
            startY: t,
            dx: 0,
            dy: 0,
            baseCur: s,
            step: r,
            pointerId: i,
          }),
            (v.current = !1));
        },
        S = (e, t) => {
          let i = g.current;
          if (
            i.active &&
            !(window.innerWidth >= 640) &&
            ((i.dx = e - i.startX),
            (i.dy = t - i.startY),
            Math.abs(i.dx) > 12 && Math.abs(i.dx) > Math.abs(i.dy))
          ) {
            v.current = !0;
            let e = h.current;
            if (e && i.step > 0) {
              e.style.transition = "none";
              let t = -i.baseCur * i.step + 0.55 * i.dx;
              e.style.transform = `translate3d(${t.toFixed(2)}px, 0, 0)`;
            }
          }
        },
        _ = () => {
          let e = g.current;
          if (!e.active) return;
          let { dx: t, dy: i, baseCur: s } = e;
          ((e.active = !1), (e.pointerId = null));
          let r = h.current;
          if ((r && (r.style.transition = ""), window.innerWidth < 640)) {
            let e = Math.round(s);
            Math.abs(t) > 35 && Math.abs(t) > Math.abs(i) ? x(t < 0 ? e + 1 : e - 1) : y();
          }
          v.current &&
            setTimeout(() => {
              v.current = !1;
            }, 120);
        };
      (0, i.useEffect)(
        () => (
          window.addEventListener("scroll", y, { passive: !0 }),
          window.addEventListener("resize", y, { passive: !0 }),
          () => {
            (window.removeEventListener("scroll", y), window.removeEventListener("resize", y));
          }
        ),
        [y],
      );
      let j = (e) => {
          if (window.innerWidth < 640 || f.current) return;
          r(e);
          let t = u.current.get(e);
          t?.set(0.14);
          let i = d.current,
            s = m.current.get(e);
          if (!i || !s) return;
          let n = i.getBoundingClientRect(),
            o = s.getBoundingClientRect();
          l({
            left: Math.max(16, e < 2 ? o.right - n.left + 24 : o.left - n.left - 320),
            top: Math.max(10, o.top - n.top + 0.2 * o.height),
            width: Math.min(300, 0.35 * n.width),
          });
        },
        M = (e) => {
          if (window.innerWidth < 640 || f.current) return;
          r(null);
          let t = u.current.get(e);
          (t?.set(0), l(null));
        },
        E = null !== s ? s : 0;
      return (0, t.jsxs)("section", {
        id: "works",
        ref: c,
        className: `doors in ${null !== s ? "focus" : ""} ${n ? "reveal" : ""}`,
        "aria-labelledby": "doorsTitle",
        children: [
          (0, t.jsx)("span", {
            id: "doors",
            "aria-hidden": "true",
            style: { position: "absolute", top: 0, pointerEvents: "none" },
          }),
          (0, t.jsx)("div", { className: "doors__tex", "aria-hidden": "true" }),
          (0, t.jsxs)("div", {
            className: "doors__pin",
            children: [
              (0, t.jsxs)("div", {
                className: "shell doors__wall",
                ref: d,
                children: [
                  (0, t.jsx)("h2", {
                    className: "sr-only",
                    id: "doorsTitle",
                    children: "My work, one door per skill",
                  }),
                  (0, t.jsxs)("p", {
                    className: "paint",
                    "aria-hidden": "true",
                    children: ["Magic happens ", (0, t.jsx)("br", { className: "mbr" }), "behind the doors"],
                  }),
                  (0, t.jsx)("p", {
                    className: "doors__hint",
                    "aria-hidden": "true",
                    children: "Swipe along the wall",
                  }),
                  (0, t.jsxs)("div", {
                    className: `dinfo ${null !== s ? "on" : ""}`,
                    id: "dinfo",
                    "aria-live": "polite",
                    style: a ? { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px` } : void 0,
                    children: [
                      (0, t.jsx)("h3", { className: "dinfo__h", children: w.z[E].title }),
                      (0, t.jsx)("p", { className: "dinfo__t", children: w.z[E].subtitle }),
                      (0, t.jsx)("ul", {
                        className: "dinfo__p",
                        children: w.z[E].details.map((e, i) => (0, t.jsx)("li", { children: e }, i)),
                      }),
                    ],
                  }),
                  (0, t.jsx)("div", {
                    className: "doors__dots",
                    "aria-label": "Select discipline door",
                    children: w.z
                      .slice(0, 4)
                      .map((e) =>
                        (0, t.jsx)(
                          "button",
                          {
                            type: "button",
                            className: E === e.id ? "on" : "",
                            "aria-label": `View ${e.title}`,
                            onClick: () => x(e.id),
                          },
                          e.id,
                        ),
                      ),
                  }),
                  (0, t.jsx)("ul", {
                    className: "doors__row",
                    ref: h,
                    onTouchStart: (e) => {
                      1 === e.touches.length && b(e.touches[0].clientX, e.touches[0].clientY);
                    },
                    onTouchMove: (e) => {
                      1 === e.touches.length && S(e.touches[0].clientX, e.touches[0].clientY);
                    },
                    onTouchEnd: () => _(),
                    onTouchCancel: () => _(),
                    onPointerDown: (e) => {
                      "touch" !== e.pointerType && b(e.clientX, e.clientY, e.pointerId);
                    },
                    onPointerMove: (e) => {
                      "touch" !== e.pointerType &&
                        g.current.pointerId === e.pointerId &&
                        S(e.clientX, e.clientY);
                    },
                    onPointerUp: (e) => {
                      "touch" !== e.pointerType && _();
                    },
                    children: w.z.map((i) =>
                      (0, t.jsx)(
                        "li",
                        {
                          ref: (e) => {
                            e && m.current.set(i.id, e);
                          },
                          className: `unit ${i.isSecret ? "unit--secret" : ""} ${s === i.id ? "on" : ""}`,
                          style: { "--i": i.id, "--door": i.color, "--door-dk": i.colorDark },
                          children: (0, t.jsxs)(N.default, {
                            href: i.route,
                            className: "doorway",
                            "aria-label": `Open ${i.title} — ${i.subtitle}`,
                            onClick: (t) => {
                              v.current
                                ? t.preventDefault()
                                : t.metaKey ||
                                  t.ctrlKey ||
                                  t.shiftKey ||
                                  t.altKey ||
                                  0 !== t.button ||
                                  (t.preventDefault(),
                                  ((t, i) => {
                                    if (f.current) return;
                                    f.current = !0;
                                    let s = c.current,
                                      n = m.current.get(t);
                                    if (!s || !n) return window.localGo(i);
                                    let o = document.getElementById("doorCursor");
                                    (o && o.classList.remove("on"),
                                      document.querySelector(".hdr")?.classList.add("away"),
                                      document.querySelector(".mob-hdr")?.classList.add("away"),
                                      document.getElementById("cord")?.classList.add("away"),
                                      n.classList.add("press"),
                                      r(t),
                                      w.z.forEach((e) => {
                                        let i = u.current.get(e.id);
                                        e.id === t ? i?.set(1.48) : i?.set(0);
                                      }));
                                    let a = n.querySelector(".opening"),
                                      l = p.current.get(t),
                                      d = a ? a.getBoundingClientRect() : n.getBoundingClientRect(),
                                      h = Math.min(
                                        Math.max((l ? l.getBoundingClientRect() : d).right, d.left),
                                        d.right - 6,
                                      ),
                                      g = Math.max(d.right - h, 12),
                                      v = d.height || 300,
                                      y = (h + d.right) / 2,
                                      x = d.top + 0.5 * v,
                                      b = s.getBoundingClientRect();
                                    ((s.style.transformOrigin = `${y - b.left}px ${x - b.top}px`),
                                      s.classList.add("lift"),
                                      s.classList.add("through"));
                                    let S = window.innerWidth / 2 - y,
                                      _ = window.innerHeight / 2 - x,
                                      j = 1.35 * Math.max(window.innerWidth / g, window.innerHeight / v),
                                      M = !1;
                                    setTimeout(() => {
                                      let t = performance.now(),
                                        r = (n) => {
                                          let o = Math.min(1, (n - t) / 1200),
                                            a = o < 0.5 ? 4 * o * o * o : 1 - Math.pow(-2 * o + 2, 3) / 2,
                                            l = Math.exp(Math.log(j) * a),
                                            c = Math.min(1, 1.6 * a);
                                          ((s.style.transform = `translate(${S * c}px, ${_ * c}px) scale(${l})`),
                                            !M &&
                                              (l >= j / 1.18 || o >= 0.86) &&
                                              ((M = !0), window.localGo(i)),
                                            o < 1 && requestAnimationFrame(r));
                                        };
                                      requestAnimationFrame(r);
                                    }, 200);
                                  })(i.id, i.route));
                            },
                            onMouseEnter: () => j(i.id),
                            onMouseLeave: () => M(i.id),
                            onFocus: () => j(i.id),
                            onBlur: () => M(i.id),
                            children: [
                              (0, t.jsx)("span", { className: "casing" }),
                              (0, t.jsxs)("span", {
                                className: "opening",
                                children: [
                                  (0, t.jsx)("span", { className: "room" }),
                                  (0, t.jsx)("span", { className: "spill" }),
                                  (0, t.jsxs)("span", {
                                    className: "door",
                                    ref: (e) => {
                                      e && p.current.set(i.id, e);
                                    },
                                    children: [
                                      (0, t.jsx)("span", { className: "door__flute" }),
                                      (0, t.jsx)("span", { className: "plate", children: i.title }),
                                      (0, t.jsxs)("span", {
                                        className: "handle",
                                        children: [
                                          (0, t.jsx)("span", { className: "handle__lever" }),
                                          (0, t.jsx)("span", { className: "handle__lock" }),
                                        ],
                                      }),
                                      (0, t.jsx)("span", { className: "door__shade" }),
                                      (0, t.jsx)("span", { className: "leak" }),
                                    ],
                                  }),
                                  (0, t.jsx)("span", { className: "sill" }),
                                ],
                              }),
                              (0, t.jsx)("span", { className: "pool" }),
                            ],
                          }),
                        },
                        i.id,
                      ),
                    ),
                  }),
                ],
              }),
              (0, t.jsx)("div", { className: "doors__floor", "aria-hidden": "true" }),
            ],
          }),
        ],
      });
    }
    function R({ progress: e }) {
      let s = (0, i.useRef)(null),
        r = (0, i.useRef)(e);
      return (
        (0, i.useEffect)(() => {
          r.current = e;
        }, [e]),
        (0, i.useEffect)(() => {
          let e,
            t = s.current;
          if (!t) return;
          let i = t.getContext("2d");
          if (!i) return;
          let n = 0,
            o = 0,
            a = 1,
            l = "26,24,24",
            c = () => {
              ((a = Math.min(2, window.devicePixelRatio || 1)),
                (n = t.clientWidth),
                (o = t.clientHeight),
                (t.width = n * a),
                (t.height = o * a));
            },
            d = () => {
              l = (
                getComputedStyle(document.documentElement).getPropertyValue("--fg-rgb") || "26,24,24"
              ).trim();
            };
          (c(), d());
          let h = Array.from({ length: 70 }, () => ({
              a: Math.random() * Math.PI * 2,
              r: 120 + 760 * Math.random(),
              z: 16 * Math.random() * 340,
              s: 0.6 + 1.4 * Math.random(),
            })),
            u = 0,
            p = () => {
              u += 0.016;
              let s = r.current,
                c = document.documentElement,
                d = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              if (window.innerWidth < 768 || d || c.classList.contains("lite")) {
                (i.clearRect(0, 0, t.width, t.height), (e = requestAnimationFrame(p)));
                return;
              }
              (i.setTransform(a, 0, 0, a, 0, 0), i.clearRect(0, 0, n, o));
              let m = 0.5 * n,
                f = 0.55 * o,
                g = Math.min(n, o) / 900,
                v = 4 * s * 544 + 18 * u,
                w = -s * Math.PI * 1.5 - 0.02 * u;
              i.lineCap = "round";
              for (let e = 0; e < 16; e++) {
                let t = ((((340 * e - v) % 5440) + 5440) % 5440) + 60,
                  s = (520 / t) * g,
                  r = Math.min(1, Math.max(0, (t - 260) / 1100)) * Math.max(0, 1 - t / 5440);
                if (r <= 0.01) continue;
                let a = 620 * s,
                  c = w + 0.21 * e;
                ((i.strokeStyle = `rgba(${l},${(0.12 * r).toFixed(3)})`),
                  (i.lineWidth = Math.max(0.5, 1.2 * s)),
                  i.beginPath(),
                  i.arc(m, f, a, 0, 2 * Math.PI),
                  i.stroke());
                let d = n < 768 ? 36 : 60,
                  h = d / 12;
                for (let e of [!1, !0]) {
                  let t = (e ? 46 : 18) * s;
                  i.beginPath();
                  for (let s = 0; s < d; s++) {
                    if ((s % h == 0) !== e) continue;
                    let r = c + (s / d) * Math.PI * 2,
                      n = Math.cos(r),
                      o = Math.sin(r);
                    (i.moveTo(m + n * (a - t), f + o * (a - t)), i.lineTo(m + n * a, f + o * a));
                  }
                  ((i.strokeStyle = `rgba(${l},${(r * (e ? 0.3 : 0.14)).toFixed(3)})`),
                    (i.lineWidth = Math.max(0.5, (e ? 3 : 1.4) * s)),
                    i.stroke());
                }
                let u = 3 * c + e;
                ((i.strokeStyle = `rgba(${l},${(0.16 * r).toFixed(3)})`),
                  (i.lineWidth = Math.max(0.5, 2 * s)),
                  a < 0.45 * Math.min(n, o) &&
                    (i.beginPath(),
                    i.moveTo(m, f),
                    i.lineTo(m + Math.cos(u) * a * 0.55, f + Math.sin(u) * a * 0.55),
                    i.stroke()));
              }
              for (let e of h) {
                let t = ((((e.z - 1.1 * v) % 5440) + 5440) % 5440) + 40,
                  s = (520 / t) * g,
                  r = Math.min(1, Math.max(0, (t - 300) / 900)) * Math.max(0, 1 - t / 5440),
                  n = e.a + 0.3 * w;
                ((i.fillStyle = `rgba(${l},${(0.35 * r).toFixed(3)})`),
                  i.beginPath(),
                  i.arc(
                    m + Math.cos(n) * e.r * s,
                    f + Math.sin(n) * e.r * s,
                    Math.max(0.4, e.s * s * 2.2),
                    0,
                    2 * Math.PI,
                  ),
                  i.fill());
              }
              e = requestAnimationFrame(p);
            };
          e = requestAnimationFrame(p);
          let m = () => {
            c();
          };
          window.addEventListener("resize", m);
          let f = new MutationObserver(() => {
            d();
          });
          return (
            f.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-mode"] }),
            () => {
              (cancelAnimationFrame(e), window.removeEventListener("resize", m), f.disconnect());
            }
          );
        }, []),
        (0, t.jsx)("canvas", { className: "story__bg", ref: s, "aria-hidden": "true" })
      );
    }
    function T() {
      let [e, s] = (0, i.useState)(0),
        [r, n] = (0, i.useState)(0),
        o = (0, i.useRef)(null),
        a = (0, i.useRef)(null),
        l = (0, i.useRef)(null);
      (0, i.useEffect)(() => {
        let e = o.current,
          t = a.current,
          i = l.current;
        if (!e || !t || !i) return;
        let r = Array.from(i.querySelectorAll(".ch")),
          c = r.length,
          d = () => {
            let i = t.getBoundingClientRect(),
              o = 0.5 * window.innerHeight,
              a = r[0]?.offsetTop || 0,
              l = r[c - 1]?.offsetTop || 0,
              d = (Math.min(l, Math.max(a, o - i.top)) - a) / Math.max(1, l - a);
            (n(d), e.style.setProperty("--p", d.toFixed(4)), e.style.setProperty("--warm", d.toFixed(3)));
            let h = 0;
            for (let e = 0; e < c; e++) i.top + r[e].offsetTop < o + 40 && (h = e);
            s(h);
          };
        return (
          window.addEventListener("scroll", d, { passive: !0 }),
          d(),
          () => window.removeEventListener("scroll", d)
        );
      }, []);
      let c = w.M[e] || w.M[0],
        d = c.year.split("");
      return (0, t.jsxs)("section", {
        id: "about",
        className: `story ${0 === e ? "is-now" : ""}`,
        ref: o,
        "aria-labelledby": "storyTitle",
        "data-ch": e,
        style: { "--n": w.M.length },
        children: [
          (0, t.jsxs)("div", {
            className: "story__amb",
            "aria-hidden": "true",
            children: [
              (0, t.jsx)("i", {}),
              (0, t.jsx)("i", {}),
              (0, t.jsx)("i", {}),
              (0, t.jsx)("i", {}),
              (0, t.jsx)("i", {}),
            ],
          }),
          (0, t.jsx)("div", {
            className: "story__track",
            children: (0, t.jsx)("div", {
              className: "story__pin",
              children: (0, t.jsxs)("div", {
                className: "shell story__stage",
                children: [
                  (0, t.jsxs)("div", {
                    className: "story__clock",
                    children: [
                      (0, t.jsx)(R, { progress: r }),
                      (0, t.jsx)("p", { className: "eyebrow", children: "01 · The story so far" }),
                      (0, t.jsx)("h2", {
                        className: "story__h",
                        id: "storyTitle",
                        children: "A curious mind, always building.",
                      }),
                      (0, t.jsx)("div", {
                        className: "story__yr",
                        "aria-hidden": "true",
                        children: d.map((e, i) =>
                          (0, t.jsx)(
                            "span",
                            {
                              className: "dg",
                              children: (0, t.jsxs)("span", {
                                className: "dg__c",
                                style: { "--d": e },
                                children: [
                                  (0, t.jsx)("i", { children: "0" }),
                                  (0, t.jsx)("i", { children: "1" }),
                                  (0, t.jsx)("i", { children: "2" }),
                                  (0, t.jsx)("i", { children: "3" }),
                                  (0, t.jsx)("i", { children: "4" }),
                                  (0, t.jsx)("i", { children: "5" }),
                                  (0, t.jsx)("i", { children: "6" }),
                                  (0, t.jsx)("i", { children: "7" }),
                                  (0, t.jsx)("i", { children: "8" }),
                                  (0, t.jsx)("i", { children: "9" }),
                                ],
                              }),
                            },
                            i,
                          ),
                        ),
                      }),
                      (0, t.jsx)("p", { className: "story__when", "aria-hidden": "true", children: c.when }),
                      (0, t.jsxs)("div", {
                        className: "story__meter",
                        "aria-hidden": "true",
                        children: [
                          (0, t.jsxs)("svg", {
                            "aria-hidden": "true",
                            focusable: "false",
                            className: "story__rw",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.8",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: [
                              (0, t.jsx)("path", { d: "M3 12a9 9 0 1 0 3-6.7" }),
                              (0, t.jsx)("path", { d: "M3 4v5h5" }),
                              (0, t.jsx)("path", { d: "M12 7v5l3 2" }),
                            ],
                          }),
                          (0, t.jsx)("span", {
                            className: "story__count",
                            children: String(e + 1).padStart(2, "0"),
                          }),
                          (0, t.jsxs)("span", {
                            className: "story__of",
                            children: ["/ ", String(w.M.length).padStart(2, "0")],
                          }),
                          (0, t.jsx)("i", {
                            className: "story__bar",
                            children: (0, t.jsx)("b", {
                              style: { transform: `scaleX(${((e + 1) / w.M.length).toFixed(2)})` },
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "story__line",
                    ref: a,
                    children: [
                      (0, t.jsx)("span", { className: "story__rail", "aria-hidden": "true" }),
                      (0, t.jsx)("span", {
                        className: "story__ttrack",
                        "aria-hidden": "true",
                        children: (0, t.jsx)("span", { className: "story__tail" }),
                      }),
                      (0, t.jsx)("span", {
                        className: "story__dtrack",
                        "aria-hidden": "true",
                        style: { top: `${(100 * r).toFixed(2)}%` },
                        children: (0, t.jsx)("span", { className: "story__dot" }),
                      }),
                      (0, t.jsx)("ol", {
                        className: "story__list",
                        ref: l,
                        children: w.M.map((i, s) =>
                          (0, t.jsxs)(
                            "li",
                            {
                              className: `ch ${s === e ? "on" : ""} ${i.isNow ? "ch--now" : ""}`,
                              "data-y": i.year,
                              "data-when": i.when,
                              children: [
                                (0, t.jsx)("p", { className: "ch__date", children: i.when }),
                                (0, t.jsx)("h3", { className: "ch__t", children: i.title }),
                                (0, t.jsx)("p", { className: "ch__org", children: i.org }),
                                (0, t.jsx)("ul", {
                                  className: "ch__b",
                                  children: i.bullets.map((e, i) => (0, t.jsx)("li", { children: e }, i)),
                                }),
                              ],
                            },
                            s,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        ],
      });
    }
    var L = e.i(24415);
    function O() {
      let [e, s] = (0, i.useState)(!1),
        [r, n] = (0, i.useState)(0);
      (0, i.useEffect)(() => {
        let e = () => {
          let e = window.scrollY,
            t = document.documentElement.scrollHeight - window.innerHeight;
          (n(t > 0 ? Math.min(1, e / t) : 0), s(e > 0.7 * window.innerHeight));
        };
        return (
          window.addEventListener("scroll", e, { passive: !0 }),
          e(),
          () => window.removeEventListener("scroll", e)
        );
      }, []);
      let o = 2 * Math.PI * 24;
      return (0, t.jsxs)("button", {
        type: "button",
        className: `totop ${e ? "show" : ""}`,
        onClick: () => (0, x.Q)("home"),
        "aria-label": "Back to top",
        children: [
          (0, t.jsx)("svg", {
            className: "ring",
            viewBox: "0 0 52 52",
            "aria-hidden": "true",
            children: (0, t.jsx)("circle", {
              cx: "26",
              cy: "26",
              r: "24",
              fill: "none",
              strokeWidth: "2.5",
              strokeDasharray: o,
              strokeDashoffset: o - r * o,
            }),
          }),
          (0, t.jsx)("svg", {
            className: "arrow",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            children: (0, t.jsx)("path", { d: "M12 19V5M5 12l7-7 7 7" }),
          }),
        ],
      });
    }
    var z = e.i(47279);
    e.s(
      [
        "HomeClientShell",
        0,
        function ({ children: e }) {
          let s;
          ((s = (0, i.useRef)(null)),
            (0, i.useEffect)(() => {
              let e,
                t = window.matchMedia("(hover: none), (pointer: coarse)").matches,
                i = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              if (t || i) return;
              let r = new p({
                smoothWheel: !0,
                duration: 1.2,
                easing: (e) => Math.min(1, 1.001 - Math.pow(2, -10 * e)),
              });
              ((s.current = r), (window.__lenis = r));
              let n = (t) => {
                (r.raf(t), (e = requestAnimationFrame(n)));
              };
              return (
                (e = requestAnimationFrame(n)),
                () => {
                  (cancelAnimationFrame(e), r.destroy(), (s.current = null));
                }
              );
            }, []));
          let [r, n] = (0, i.useState)(!1);
          return (0, t.jsxs)(t.Fragment, {
            children: [
              (0, t.jsx)(m.f, { onOpenContact: () => n(!0) }),
              (0, t.jsxs)("main", {
                id: "main",
                children: [
                  (0, t.jsx)(M, { onOpenContact: () => n(!0) }),
                  (0, t.jsx)(E, {}),
                  (0, t.jsx)(T, {}),
                  e,
                ],
              }),
              (0, t.jsx)(L.f, { onOpenContact: () => n(!0) }),
              (0, t.jsx)(O, {}),
              (0, t.jsx)(z.f, { isOpen: r, onClose: () => n(!1) }),
            ],
          });
        },
      ],
      41555,
    );
  },
]);
