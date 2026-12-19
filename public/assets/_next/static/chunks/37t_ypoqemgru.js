(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  47279,
  (e) => {
    "use strict";
    var t = e.i(43476),
      a = e.i(71645),
      l = e.i(85149),
      r = e.i(75668);
    e.s([
      "f",
      0,
      function ({ isOpen: e, onClose: i }) {
        let [n, s] = (0, a.useState)(""),
          [o, d] = (0, a.useState)(""),
          [c, h] = (0, a.useState)(""),
          [u, m] = (0, a.useState)(""),
          [p, x] = (0, a.useState)({}),
          [f, y] = (0, a.useState)(!1),
          [v, b] = (0, a.useState)(!1),
          [j, g] = (0, a.useState)(!1),
          [_, w] = (0, a.useState)(!1),
          [k, N] = (0, a.useState)(""),
          [C, M] = (0, a.useState)(""),
          [S, L] = (0, a.useState)(!1),
          $ = (0, r.f)(e, i),
          T = (0, a.useRef)(null),
          E = (0, a.useRef)(null),
          W = (0, a.useRef)(null),
          B = (0, a.useRef)(null);
        (0, a.useEffect)(() => {
          if (e && !f) {
            let e = setTimeout(() => {
              T.current?.focus();
            }, 120);
            return () => clearTimeout(e);
          }
          e || (y(!1), b(!1), w(!1), L(!1), x({}));
        }, [e, f]);
        let P = (e) => {
            let t, a, r;
            if ((e.preventDefault(), v)) return;
            if (
              ((t = {}),
              (!n.trim() || n.trim().length < 2) && (t.name = "Please enter your name."),
              (o.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(o.trim())) ||
                (t.email = "Please enter a valid email address."),
              (a = c.replace(/\D/g, "")),
              (!c.trim() || a.length < 8 || a.length > 15) &&
                (t.phone = "Please enter a valid phone number (min 8 digits)."),
              (!u.trim() || u.trim().length < 5) &&
                (t.project = "Please share a brief note about what you need."),
              x(t),
              0 !== Object.keys(t).length)
            ) {
              (g(!0),
                setTimeout(() => g(!1), 520),
                n.trim()
                  ? o.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(o)
                    ? !c.trim() || c.replace(/\D/g, "").length < 8
                      ? W.current?.focus()
                      : B.current?.focus()
                    : E.current?.focus()
                  : T.current?.focus());
              return;
            }
            b(!0);
            let i = l.x.replace(/\D/g, ""),
              s = [
                "Hi Praveen 👋\n\nI'm interested in working with you.\n\nName:",
                n.trim(),
                "\nEmail:",
                o.trim(),
                "\nPhone:",
                c.trim(),
                "\nProject Details:",
                u.trim(),
                "\nLooking forward to hearing from you.",
              ].join("\n");
            M(s);
            let d =
                ((r = encodeURIComponent(s)),
                "u" > typeof navigator &&
                /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
                  ? `https://wa.me/${i}?text=${r}`
                  : `https://web.whatsapp.com/send?phone=${i}&text=${r}`),
              h = `https://wa.me/${i}?text=${encodeURIComponent(s)}`;
            N(d || h);
            let m = !1;
            try {
              let e = window.open(d || h, "_blank", "noopener,noreferrer");
              (!e || e.closed || void 0 === e.closed) && (m = !0);
            } catch {
              m = !0;
            }
            (w(m), b(!1), y(!0));
          },
          A = async () => {
            try {
              navigator?.clipboard?.writeText &&
                (await navigator.clipboard.writeText(C), L(!0), setTimeout(() => L(!1), 2500));
            } catch {
              L(!1);
            }
          };
        return e
          ? (0, t.jsx)("div", {
              ref: $,
              className: "modal open on",
              id: "modal",
              role: "dialog",
              "aria-modal": "true",
              "aria-labelledby": f ? "mOkT" : "mTitle",
              onClick: (e) => {
                e.target === e.currentTarget && i();
              },
              children: (0, t.jsxs)("div", {
                className: `modal__panel ${j ? "shake" : ""}`,
                id: "mPanel",
                onMouseMove: (e) => {
                  let t = e.currentTarget.getBoundingClientRect(),
                    a = e.clientX - t.left,
                    l = e.clientY - t.top;
                  (e.currentTarget.style.setProperty("--mouse-x", `${a}px`),
                    e.currentTarget.style.setProperty("--mouse-y", `${l}px`));
                },
                onClick: (e) => e.stopPropagation(),
                children: [
                  (0, t.jsx)("button", {
                    type: "button",
                    className: "x-btn",
                    id: "mClose",
                    onClick: i,
                    "aria-label": "Close contact dialog",
                    children: (0, t.jsx)("svg", {
                      "aria-hidden": "true",
                      focusable: "false",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      children: (0, t.jsx)("path", { d: "M18 6 6 18M6 6l12 12" }),
                    }),
                  }),
                  f
                    ? (0, t.jsxs)("div", {
                        className: "msuccess",
                        id: "mSuccess",
                        role: "status",
                        "aria-live": "polite",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "msuccess__top",
                            children: [
                              (0, t.jsx)("div", {
                                className: "msuccess__badge msuccess__badge--wa",
                                children: (0, t.jsx)("svg", {
                                  "aria-hidden": "true",
                                  focusable: "false",
                                  viewBox: "0 0 24 24",
                                  fill: "currentColor",
                                  className: "msuccess__wa-icon",
                                  children: (0, t.jsx)("path", {
                                    d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
                                  }),
                                }),
                              }),
                              (0, t.jsxs)("div", {
                                className: "msuccess__head",
                                children: [
                                  _
                                    ? (0, t.jsxs)("div", {
                                        className: "mblocked-alert",
                                        role: "alert",
                                        children: [
                                          (0, t.jsx)("span", {
                                            className: "mblocked-alert__icon",
                                            "aria-hidden": "true",
                                            children: (0, t.jsxs)("svg", {
                                              viewBox: "0 0 24 24",
                                              fill: "none",
                                              stroke: "currentColor",
                                              strokeWidth: "2",
                                              width: "13",
                                              height: "13",
                                              children: [
                                                (0, t.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
                                                (0, t.jsx)("line", { x1: "12", y1: "8", x2: "12", y2: "12" }),
                                                (0, t.jsx)("line", {
                                                  x1: "12",
                                                  y1: "16",
                                                  x2: "12.01",
                                                  y2: "16",
                                                }),
                                              ],
                                            }),
                                          }),
                                          (0, t.jsx)("span", { children: "Popup blocked — tap below" }),
                                        ],
                                      })
                                    : (0, t.jsxs)("div", {
                                        className: "mtoast",
                                        role: "status",
                                        children: [
                                          (0, t.jsx)("span", {
                                            className: "mtoast__dot",
                                            "aria-hidden": "true",
                                          }),
                                          (0, t.jsx)("span", { children: "WhatsApp opened" }),
                                        ],
                                      }),
                                  (0, t.jsx)("h2", {
                                    id: "mOkT",
                                    className: "msuccess__title",
                                    children: _ ? "Continue in WhatsApp" : "Inquiry Ready",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, t.jsx)("p", {
                            id: "mOkP",
                            className: "msuccess__desc",
                            children:
                              "Your project details are pre-filled for WhatsApp (+91 6374507701). Tap send in the chat window to start.",
                          }),
                          (0, t.jsx)("a", {
                            href: k,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "pill pill--wa msuccess__wa-btn",
                            id: "mOpenWa",
                            "aria-label": "Continue on WhatsApp in new window",
                            children: (0, t.jsxs)("span", {
                              className: "pill__in",
                              children: [
                                (0, t.jsx)("span", { children: "Continue on WhatsApp" }),
                                (0, t.jsx)("span", {
                                  className: "pill__badge pill__badge--wa",
                                  children: (0, t.jsx)("svg", {
                                    "aria-hidden": "true",
                                    focusable: "false",
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    width: "16",
                                    height: "16",
                                    children: (0, t.jsx)("path", {
                                      d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          }),
                          (0, t.jsxs)("div", {
                            className: "msuccess__actions",
                            children: [
                              (0, t.jsx)("button", {
                                type: "button",
                                className: "pill pill--outline msuccess__action-btn",
                                onClick: A,
                                "aria-label": "Copy formatted inquiry message to clipboard",
                                children: (0, t.jsx)("span", {
                                  className: "pill__in",
                                  children: S
                                    ? (0, t.jsxs)(t.Fragment, {
                                        children: [
                                          (0, t.jsx)("svg", {
                                            "aria-hidden": "true",
                                            focusable: "false",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2.5",
                                            width: "14",
                                            height: "14",
                                            children: (0, t.jsx)("path", {
                                              d: "M20 6 9 17l-5-5",
                                              strokeLinecap: "round",
                                              strokeLinejoin: "round",
                                            }),
                                          }),
                                          (0, t.jsx)("span", { children: "Copied!" }),
                                        ],
                                      })
                                    : (0, t.jsxs)(t.Fragment, {
                                        children: [
                                          (0, t.jsxs)("svg", {
                                            "aria-hidden": "true",
                                            focusable: "false",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            width: "14",
                                            height: "14",
                                            children: [
                                              (0, t.jsx)("rect", {
                                                width: "14",
                                                height: "14",
                                                x: "8",
                                                y: "8",
                                                rx: "2",
                                                ry: "2",
                                              }),
                                              (0, t.jsx)("path", {
                                                d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
                                              }),
                                            ],
                                          }),
                                          (0, t.jsx)("span", { children: "Copy message" }),
                                        ],
                                      }),
                                }),
                              }),
                              (0, t.jsx)("button", {
                                type: "button",
                                className: "pill pill--outline msuccess__action-btn",
                                onClick: () => {
                                  (y(!1),
                                    w(!1),
                                    setTimeout(() => {
                                      T.current?.focus();
                                    }, 100));
                                },
                                "aria-label": "Edit project details",
                                children: (0, t.jsxs)("span", {
                                  className: "pill__in",
                                  children: [
                                    (0, t.jsx)("svg", {
                                      "aria-hidden": "true",
                                      focusable: "false",
                                      viewBox: "0 0 24 24",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "2",
                                      width: "14",
                                      height: "14",
                                      children: (0, t.jsx)("path", {
                                        d: "M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z",
                                      }),
                                    }),
                                    (0, t.jsx)("span", { children: "Edit details" }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "msuccess__preview",
                            children: [
                              (0, t.jsx)("div", {
                                className: "msuccess__preview-head",
                                children: "Message preview",
                              }),
                              (0, t.jsx)("pre", { className: "msuccess__preview-body", children: C }),
                            ],
                          }),
                          (0, t.jsxs)("div", {
                            className: "msuccess__footer",
                            children: [
                              (0, t.jsxs)("p", {
                                className: "msuccess__alt",
                                children: [
                                  "Email:",
                                  " ",
                                  (0, t.jsx)("a", {
                                    href: `mailto:${l.V}`,
                                    "aria-label": `Send email to ${l.V}`,
                                    children: l.V,
                                  }),
                                ],
                              }),
                              (0, t.jsx)("button", {
                                type: "button",
                                className: "pill pill--dark msuccess__close-btn",
                                id: "mDone",
                                onClick: i,
                                children: (0, t.jsx)("span", { className: "pill__in", children: "Done" }),
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, t.jsxs)("div", {
                        id: "mForm",
                        className: "mform-wrap",
                        children: [
                          (0, t.jsxs)("div", {
                            className: "mhead",
                            children: [
                              (0, t.jsxs)("div", {
                                className: "mhead__tag",
                                children: [
                                  (0, t.jsx)("span", { className: "mhead__dot", "aria-hidden": "true" }),
                                  (0, t.jsx)("span", { className: "mhead__eyebrow", children: "Hire me" }),
                                ],
                              }),
                              (0, t.jsx)("h2", {
                                id: "mTitle",
                                className: "mhead__title",
                                children: "Tell me what you need built.",
                              }),
                            ],
                          }),
                          (0, t.jsxs)("form", {
                            className: "mform",
                            id: "reqForm",
                            onSubmit: P,
                            noValidate: !0,
                            children: [
                              (0, t.jsxs)("div", {
                                className: `mfield ${p.name ? "mfield--err" : ""}`,
                                children: [
                                  (0, t.jsxs)("label", {
                                    htmlFor: "f-name",
                                    className: "mfield__lbl",
                                    children: [
                                      (0, t.jsx)("span", { children: "Name" }),
                                      p.name &&
                                        (0, t.jsx)("span", {
                                          id: "f-name-error",
                                          className: "mfield__msg",
                                          role: "alert",
                                          children: p.name,
                                        }),
                                    ],
                                  }),
                                  (0, t.jsx)("div", {
                                    className: "mfield__box",
                                    children: (0, t.jsx)("input", {
                                      ref: T,
                                      id: "f-name",
                                      name: "name",
                                      type: "text",
                                      required: !0,
                                      "aria-required": "true",
                                      "aria-invalid": !!p.name,
                                      "aria-describedby": p.name ? "f-name-error" : void 0,
                                      maxLength: 80,
                                      placeholder: "Your name",
                                      value: n,
                                      onChange: (e) => {
                                        (s(e.target.value), p.name && x((e) => ({ ...e, name: void 0 })));
                                      },
                                      autoComplete: "name",
                                      className: "mfield__input",
                                    }),
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className: `mfield ${p.email ? "mfield--err" : ""}`,
                                children: [
                                  (0, t.jsxs)("label", {
                                    htmlFor: "f-email",
                                    className: "mfield__lbl",
                                    children: [
                                      (0, t.jsx)("span", { children: "Email" }),
                                      p.email &&
                                        (0, t.jsx)("span", {
                                          id: "f-email-error",
                                          className: "mfield__msg",
                                          role: "alert",
                                          children: p.email,
                                        }),
                                    ],
                                  }),
                                  (0, t.jsx)("div", {
                                    className: "mfield__box",
                                    children: (0, t.jsx)("input", {
                                      ref: E,
                                      id: "f-email",
                                      name: "email",
                                      type: "email",
                                      required: !0,
                                      "aria-required": "true",
                                      "aria-invalid": !!p.email,
                                      "aria-describedby": p.email ? "f-email-error" : void 0,
                                      maxLength: 120,
                                      placeholder: "you@company.com",
                                      value: o,
                                      onChange: (e) => {
                                        (d(e.target.value), p.email && x((e) => ({ ...e, email: void 0 })));
                                      },
                                      autoComplete: "email",
                                      className: "mfield__input",
                                    }),
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className: `mfield ${p.phone ? "mfield--err" : ""}`,
                                children: [
                                  (0, t.jsxs)("label", {
                                    htmlFor: "f-phone",
                                    className: "mfield__lbl",
                                    children: [
                                      (0, t.jsx)("span", { children: "Phone / WhatsApp" }),
                                      p.phone &&
                                        (0, t.jsx)("span", {
                                          id: "f-phone-error",
                                          className: "mfield__msg",
                                          role: "alert",
                                          children: p.phone,
                                        }),
                                    ],
                                  }),
                                  (0, t.jsx)("div", {
                                    className: "mfield__box",
                                    children: (0, t.jsx)("input", {
                                      ref: W,
                                      id: "f-phone",
                                      name: "phone",
                                      type: "tel",
                                      required: !0,
                                      "aria-required": "true",
                                      "aria-invalid": !!p.phone,
                                      "aria-describedby": p.phone ? "f-phone-error" : void 0,
                                      maxLength: 25,
                                      placeholder: "+91 98765 43210",
                                      value: c,
                                      onChange: (e) => {
                                        let t = e.target.value,
                                          a = t.startsWith("+"),
                                          l = t.replace(/\D/g, "");
                                        if (!l) {
                                          (h(a ? "+" : ""), p.phone && x((e) => ({ ...e, phone: void 0 })));
                                          return;
                                        }
                                        (a
                                          ? l.length <= 2
                                            ? h(`+${l}`)
                                            : l.length <= 7
                                              ? h(`+${l.slice(0, 2)} ${l.slice(2)}`)
                                              : h(`+${l.slice(0, 2)} ${l.slice(2, 7)} ${l.slice(7, 12)}`)
                                          : l.length <= 3
                                            ? h(l)
                                            : l.length <= 6
                                              ? h(`(${l.slice(0, 3)}) ${l.slice(3)}`)
                                              : h(`(${l.slice(0, 3)}) ${l.slice(3, 6)}-${l.slice(6, 10)}`),
                                          p.phone && x((e) => ({ ...e, phone: void 0 })));
                                      },
                                      autoComplete: "tel",
                                      className: "mfield__input",
                                    }),
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className: `mfield ${p.project ? "mfield--err" : ""}`,
                                children: [
                                  (0, t.jsxs)("div", {
                                    className: "mfield__lbl-row",
                                    children: [
                                      (0, t.jsxs)("label", {
                                        htmlFor: "f-project",
                                        className: "mfield__lbl",
                                        children: [
                                          (0, t.jsx)("span", { children: "What do you need?" }),
                                          p.project &&
                                            (0, t.jsx)("span", {
                                              id: "f-project-error",
                                              className: "mfield__msg",
                                              role: "alert",
                                              children: p.project,
                                            }),
                                        ],
                                      }),
                                      (0, t.jsxs)("span", {
                                        className: "mfield__counter",
                                        "aria-hidden": "true",
                                        children: [u.length, "/1500"],
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("div", {
                                    className: "mfield__box mfield__box--area",
                                    children: (0, t.jsx)("textarea", {
                                      ref: B,
                                      id: "f-project",
                                      name: "project",
                                      rows: 4,
                                      required: !0,
                                      "aria-required": "true",
                                      "aria-invalid": !!p.project,
                                      "aria-describedby": p.project ? "f-project-error" : void 0,
                                      maxLength: 1500,
                                      placeholder:
                                        "Describe the work you'd like done — scope, timeline and budget.",
                                      value: u,
                                      onChange: (e) => {
                                        (m(e.target.value),
                                          p.project && x((e) => ({ ...e, project: void 0 })));
                                      },
                                      onKeyDown: (e) => {
                                        (e.ctrlKey || e.metaKey) &&
                                          "Enter" === e.key &&
                                          (e.preventDefault(), P(e));
                                      },
                                      className: "mfield__input mfield__textarea",
                                    }),
                                  }),
                                ],
                              }),
                              (0, t.jsxs)("div", {
                                className: "mform__bot",
                                children: [
                                  (0, t.jsxs)("div", {
                                    className: "mform__reply-note",
                                    children: [
                                      (0, t.jsx)("span", {
                                        className: "mform__reply-dot",
                                        "aria-hidden": "true",
                                      }),
                                      (0, t.jsx)("span", { children: "I reply within one business day." }),
                                    ],
                                  }),
                                  (0, t.jsx)("button", {
                                    type: "submit",
                                    disabled: v,
                                    className: "pill pill--dark pill--arrow mform__submit-btn",
                                    id: "mSend",
                                    "aria-label": "Continue on WhatsApp",
                                    children: (0, t.jsxs)("span", {
                                      className: "pill__in",
                                      children: [
                                        (0, t.jsx)("span", {
                                          id: "mSendLbl",
                                          children: v ? "Connecting..." : "Continue on WhatsApp",
                                        }),
                                        (0, t.jsx)("span", {
                                          className: "pill__badge pill__badge--wa",
                                          children: v
                                            ? (0, t.jsxs)("svg", {
                                                "aria-hidden": "true",
                                                focusable: "false",
                                                width: "14",
                                                height: "14",
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "2.5",
                                                className: "m-spinner",
                                                children: [
                                                  (0, t.jsx)("circle", {
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "10",
                                                    strokeOpacity: "0.25",
                                                  }),
                                                  (0, t.jsx)("path", { d: "M12 2a10 10 0 0 1 10 10" }),
                                                ],
                                              })
                                            : (0, t.jsx)("svg", {
                                                "aria-hidden": "true",
                                                focusable: "false",
                                                viewBox: "0 0 24 24",
                                                fill: "currentColor",
                                                width: "16",
                                                height: "16",
                                                children: (0, t.jsx)("path", {
                                                  d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
                                                }),
                                              }),
                                        }),
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                ],
              }),
            })
          : null;
      },
    ]);
  },
  9214,
  75157,
  (e) => {
    "use strict";
    var t = e.i(43476),
      a = e.i(71645),
      l = e.i(22016),
      r = e.i(18566);
    function i(e = new Date()) {
      let t = e.getHours(),
        a = String(e.getMinutes()).padStart(2, "0");
      return `${t % 12 || 12}:${a}${t < 12 ? "am" : "pm"}`;
    }
    let n = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      s = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
    function o(e = new Date()) {
      return `${e.getDate()} ${s[e.getMonth()]}, ${e.getFullYear()}`;
    }
    function d(e = new Date()) {
      return `${e.getDate()} ${n[e.getMonth()]}`;
    }
    function c(e) {
      let t = document.getElementById(e.replace(/^#/, ""));
      if(!t && e==="about") return window.localGo("/#about");
      if (t) {
        t.scrollIntoView({ behavior: "smooth" });
        try {
          window.history.pushState(null, "", `#${e.replace(/^#/, "")}`);
        } catch (e) {}
      }
    }
    function h({ className: e }) {
      let [l, r] = (0, a.useState)(null);
      return (
        (0, a.useEffect)(() => {
          r(new Date());
          let e = setInterval(() => {
            r(new Date());
          }, 1e3);
          return () => clearInterval(e);
        }, []),
        (0, t.jsxs)("div", {
          className: `chip clock ${e || ""}`,
          "aria-label": "Status or Local time",
          children: [
            (0, t.jsxs)("div", {
              className: "clock__desktop-view",
              children: [
                (0, t.jsxs)("svg", {
                  "aria-hidden": "true",
                  focusable: "false",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  style: { width: "13px", height: "13px", opacity: 0.75 },
                  children: [
                    (0, t.jsx)("circle", { cx: "12", cy: "12", r: "10" }),
                    (0, t.jsx)("polyline", { points: "12 6 12 12 16 14" }),
                  ],
                }),
                (0, t.jsx)("span", { className: "clock__lbl", children: "Local time" }),
                (0, t.jsx)("span", { className: "clock__time tnum", children: l ? i(l) : "9:41am" }),
                (0, t.jsx)("span", {
                  className: "clock__sep",
                  "aria-hidden": "true",
                  style: { opacity: 0.4 },
                  children: "•",
                }),
                (0, t.jsxs)("svg", {
                  "aria-hidden": "true",
                  focusable: "false",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  style: { width: "13px", height: "13px", opacity: 0.75 },
                  children: [
                    (0, t.jsx)("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
                    (0, t.jsx)("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
                    (0, t.jsx)("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
                    (0, t.jsx)("line", { x1: "3", y1: "10", x2: "21", y2: "10" }),
                  ],
                }),
                (0, t.jsx)("span", { className: "clock__date", children: l ? o(l) : "12 March, 2026" }),
                (0, t.jsx)("span", { className: "clock__ds", children: l ? d(l) : "12 Mar" }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "clock__mobile-status",
              children: [
                (0, t.jsx)("span", { className: "status-sparkle", "aria-hidden": "true", children: "✦" }),
                (0, t.jsx)("span", { className: "status-label", children: "Building Digital Products" }),
                (0, t.jsx)("svg", {
                  className: "status-chevron",
                  width: "12",
                  height: "12",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round",
                  "aria-hidden": "true",
                  focusable: "false",
                  children: (0, t.jsx)("polyline", { points: "6 9 12 15 18 9" }),
                }),
              ],
            }),
          ],
        })
      );
    }
    e.s(
      [
        "c",
        0,
        function (...e) {
          return e.filter(Boolean).join(" ");
        },
        "C",
        0,
        o,
        "g",
        0,
        d,
        "P",
        0,
        i,
        "Q",
        0,
        c,
      ],
      75157,
    );
    var u = e.i(65150);
    function m() {
      let e = (0, a.useRef)(null),
        l = (0, a.useRef)(null),
        r = (0, a.useRef)(null),
        i = (0, a.useRef)(() => {}),
        { isDark: n, toggleTheme: s } = (0, u.useAppTheme)(),
        o = (0, a.useRef)(s);
      return (
        (0, a.useEffect)(() => {
          o.current = s;
        }, [s]),
        (0, a.useEffect)(() => {
          let t = e.current,
            a = l.current,
            n = r.current;
          if (!t || !a || !n) return;
          let s = a.getContext("2d");
          if (!s) return;
          let d = document.documentElement,
            c = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            h = 1 / 120,
            u = 1,
            m = 300,
            p = 500,
            x = 220,
            f = 46,
            y = 70,
            v = 10,
            b = 200,
            j = 3.2,
            g = 1,
            _ = [],
            w = 0,
            k = 0,
            N = !0,
            C = -1,
            M = { x: 0, y: 0 },
            S = null,
            L = null,
            $ = null,
            T = 0,
            E = null,
            W = 0,
            B = 0,
            P = 0,
            A = 0;
          function D() {
            let e,
              l = parseFloat(getComputedStyle(d).fontSize) || 16,
              r = window.innerWidth,
              i = window.innerHeight;
            (r >= 1024
              ? ((e = 4.25 * l), (x = Math.min(270, Math.max(190, 0.3 * i))), (f = 72), (j = 3.7), (g = 1.3))
              : r >= 640
                ? ((e = 5.9 * l), (x = Math.min(220, Math.max(160, 0.2 * i))), (f = 62), (j = 3.4), (g = 1.2))
                : ((e = 5.7 * l), (x = 70), (f = 54), (j = 3.1), (g = 1.1)),
              (y = f + 18),
              (m = Math.min(r, 340)),
              (p = Math.round(x + f + 170)),
              (t.style.height = `${p}px`),
              (u = Math.min(window.devicePixelRatio || 1, 2)),
              (a.width = Math.round(m * u)),
              (a.height = Math.round(p * u)));
            let n = document.querySelector(".hdr .clock");
            n &&
              n.offsetWidth &&
              (e = r >= 1200 ? Math.max(1.2 * l, r - n.getBoundingClientRect().right - 1.4 * l) : 2.4 * l);
            let s = m - e;
            if (((v = (x + y) / 26), _.length)) {
              let e = s - b;
              for (let t of _) ((t.x += e), (t.px += e));
            } else
              for (let e = 0; e <= 26; e++) {
                let t = -y + e * v;
                _.push({ x: s, y: t, px: s, py: t, w: 0 === e ? 0 : 26 === e ? 0.28 : 1 });
              }
            b = s;
          }
          let R = (e) => {
            let a = t.getBoundingClientRect();
            return { x: e.clientX - a.left, y: e.clientY - a.top };
          };
          function q(e, a) {
            (ee(), (C = a));
            let l = R(e),
              r = _[a];
            ((M = { x: l.x - r.x, y: l.y - r.y }),
              (L = $ = l),
              (S = { x: r.x, y: r.y }),
              (T = performance.now()),
              (E = l),
              (W = 0),
              t.classList.add("dragging"),
              window.addEventListener("pointermove", I, { passive: !1 }),
              window.addEventListener("pointerup", F),
              window.addEventListener("pointercancel", F));
          }
          function I(e) {
            !(C < 0) &&
              (e.preventDefault(),
              ($ = L),
              (L = R(e)),
              E && (W = Math.max(W, Math.hypot(L.x - E.x, L.y - E.y))));
          }
          function F() {
            if (C < 0) return;
            let e = _[C];
            if (L && $ && e) {
              let t = L.x - $.x,
                a = L.y - $.y;
              ((e.px = e.x - 0.5 * t), (e.py = e.y - 0.5 * a));
            }
            let a = W < 6 && performance.now() - T < 300;
            ((C = -1),
              (S = null),
              (L = $ = null),
              t.classList.remove("dragging"),
              window.removeEventListener("pointermove", I),
              window.removeEventListener("pointerup", F),
              window.removeEventListener("pointercancel", F),
              a && O());
          }
          function O() {
            (ee(), (k = 44 * f), _[26] && (_[26].px = _[26].x + 1.5));
          }
          i.current = O;
          let H = (e) => {
              e.preventDefault();
              try {
                n.setPointerCapture(e.pointerId);
              } catch (e) {}
              q(e, 26);
            },
            z = (e) => {
              ("Enter" === e.key || " " === e.key) && (e.preventDefault(), O());
            };
          (n.addEventListener("pointerdown", H), n.addEventListener("keydown", z));
          let V = (e) => {
              if ("mouse" !== e.pointerType || 0 !== e.button || C >= 0 || e.target === n) return;
              let t = R(e);
              if (t.x < 0 || t.y < 0 || t.x > m || t.y > p) return;
              let a = -1,
                l = 11;
              for (let e = 2; e <= 26; e++) {
                if (!_[e] || _[e].y < 0) continue;
                let r = Math.hypot(_[e].x - t.x, _[e].y - t.y);
                r < l && ((l = r), (a = e));
              }
              a > 0 && (e.preventDefault(), q(e, a));
            },
            J = { last: null },
            K = (e) => {
              if (C >= 0 || "mouse" !== e.pointerType) return;
              let t = R(e);
              if (t.x < -20 || t.y < -20 || t.x > m + 20 || t.y > p + 20) {
                J.last = null;
                return;
              }
              if (J.last) {
                ee();
                let e = t.x - J.last.x,
                  a = t.y - J.last.y;
                for (let l = 2; l <= 26; l++) {
                  let r = _[l];
                  if (!r) continue;
                  let i = Math.hypot(r.x - t.x, r.y - t.y);
                  if (i < 16) {
                    let t = (1 - i / 16) * 0.35;
                    ((r.x += e * t), (r.y += a * t * 0.5));
                  }
                }
              }
              J.last = t;
            };
          function Y(e, t) {
            (e.beginPath(), e.moveTo(t[0].x, t[0].y));
            for (let a = 1; a < t.length - 1; a++) {
              let l = (t[a].x + t[a + 1].x) / 2,
                r = (t[a].y + t[a + 1].y) / 2;
              e.quadraticCurveTo(t[a].x, t[a].y, l, r);
            }
            let a = t[t.length - 1];
            e.lineTo(a.x, a.y);
          }
          function G(e) {
            (e.beginPath(),
              e.moveTo(-3.1, 6.2),
              e.bezierCurveTo(-3.6, 10.5, -9.6, 13.5, -9.6, 22.5),
              e.bezierCurveTo(-9.6, 30.5, -5.4, 35, 0, 35),
              e.bezierCurveTo(5.4, 35, 9.6, 30.5, 9.6, 22.5),
              e.bezierCurveTo(9.6, 13.5, 3.6, 10.5, 3.1, 6.2),
              e.closePath());
          }
          function Z(e, t, a, l, r) {
            if ((e.save(), e.translate(t, a), e.rotate(l - Math.PI / 2), e.scale(g, g), r)) {
              (G(e), e.fill(), e.fillRect(-3.4, -0.5, 6.8, 7.5), e.restore());
              return;
            }
            let i = e.createLinearGradient(-3.6, 0, 3.6, 0);
            (i.addColorStop(0, "#5b4a2c"),
              i.addColorStop(0.3, "#e8d59e"),
              i.addColorStop(0.55, "#b0924f"),
              i.addColorStop(1, "#4a3a1f"),
              (e.fillStyle = i),
              e.beginPath(),
              "function" == typeof e.roundRect
                ? e.roundRect(-3.5, -0.6, 7, 7.6, 1.2)
                : e.rect(-3.5, -0.6, 7, 7.6),
              e.fill(),
              (e.fillStyle = "rgba(0,0,0,.25)"),
              e.fillRect(-3.5, 2.6, 7, 0.7),
              e.fillRect(-3.5, 4.4, 7, 0.6),
              G(e));
            let n = e.createLinearGradient(-9.6, 0, 9.6, 0);
            (n.addColorStop(0, "#24150c"),
              n.addColorStop(0.22, "#6b3f22"),
              n.addColorStop(0.4, "#a8693d"),
              n.addColorStop(0.58, "#7c4828"),
              n.addColorStop(0.85, "#3b2213"),
              n.addColorStop(1, "#1d110a"),
              (e.fillStyle = n),
              e.fill(),
              e.save(),
              G(e),
              e.clip(),
              (e.strokeStyle = "rgba(30,14,6,.28)"),
              (e.lineWidth = 0.55));
            for (let t = -3; t <= 3; t++)
              (e.beginPath(),
                e.moveTo(2.4 * t - 0.6, 8),
                e.bezierCurveTo(2.9 * t + 1, 16, 2.2 * t - 1, 26, 1.6 * t, 35),
                e.stroke());
            let s = e.createRadialGradient(-3.6, 17, 0.5, -3.6, 17, 9);
            (s.addColorStop(0, "rgba(255,226,190,.42)"),
              s.addColorStop(1, "rgba(255,226,190,0)"),
              (e.fillStyle = s),
              e.fillRect(-10, 6, 20, 30));
            let o = e.createLinearGradient(0, 24, 0, 35.5);
            (o.addColorStop(0, "rgba(0,0,0,0)"),
              o.addColorStop(1, "rgba(0,0,0,.35)"),
              (e.fillStyle = o),
              e.fillRect(-10, 6, 20, 30),
              e.restore(),
              (e.fillStyle = "rgba(255,240,220,.38)"),
              e.beginPath(),
              e.ellipse(-4.4, 20.5, 1.1, 5.2, -0.08, 0, 2 * Math.PI),
              e.fill(),
              e.restore());
          }
          (window.addEventListener("pointerdown", V),
            window.addEventListener("pointermove", K, { passive: !0 }));
          let U = !1,
            X = 0,
            Q = 0;
          function ee() {
            ((X = 0), (Q = performance.now()), U && ((U = !1), (P = 0), (B = 0), requestAnimationFrame(et)));
          }
          function et(e) {
            P || (P = e);
            let t = Math.min((e - P) / 1e3, 0.05);
            for (
              P = e,
                !(function () {
                  if (C < 0 || !L) return;
                  let e = L.x - M.x,
                    t = L.y - M.y,
                    a = b,
                    l = -y,
                    r = C * v,
                    i = e - a,
                    n = t - l,
                    s = Math.hypot(i, n) || 1e-6,
                    o = s - r;
                  if (o > f) {
                    let d = o - f,
                      c = r + f + (0.14 * d) / (1 + d / 160);
                    ((e = a + (i / s) * c), (t = l + (n / s) * c), (o = f));
                  }
                  let d = Math.max(0, o),
                    c = w;
                  ((w += (d - w) * 0.55),
                    (k = (w - c) * 60),
                    (S = { x: Math.max(14, Math.min(m - 14, e)), y: Math.min(p - 46, t) }));
                })(),
                B += t;
              B >= h;
            )
              (!(function (e) {
                if (
                  ((A += e), C < 0 && ((k += (-760 * w - 21 * k) * e), (w += k * e)), w > 0.8 * f && N && 1)
                ) {
                  ((N = !1), o.current());
                  try {
                    navigator.vibrate?.(12);
                  } catch (e) {}
                }
                w < 0.22 * f && (N = !0);
                let t = _[0];
                t && ((t.x = t.px = b), (t.y = t.py = -y + w));
                let a = c ? 0 : 16 * Math.sin(0.63 * A) + 7 * Math.sin(1.71 * A + 1.3),
                  l = C >= 0 ? 0.992 : 0.9875;
                for (let t = 1; t <= 26; t++) {
                  if (t === C) continue;
                  let r = _[t];
                  if (!r) continue;
                  let i = (r.x - r.px) * l,
                    n = (r.y - r.py) * l;
                  ((r.px = r.x), (r.py = r.y), (r.x += i + a * e * e * (t / 26)), (r.y += n + 4600 * e * e));
                }
                if (C >= 0 && S) {
                  let e = _[C];
                  e && ((e.px = e.x), (e.py = e.y), (e.x = S.x), (e.y = S.y));
                }
                for (let e = 0; e < 16; e++)
                  for (let e = 0; e < 26; e++) {
                    let t = _[e],
                      a = _[e + 1];
                    if (!t || !a) continue;
                    let l = e === C ? 0 : t.w,
                      r = e + 1 === C ? 0 : a.w,
                      i = l + r;
                    if (!i) continue;
                    let n = a.x - t.x,
                      s = a.y - t.y,
                      o = Math.hypot(n, s) || 1e-6,
                      d = (o - v) / o / i;
                    ((t.x += n * d * l), (t.y += s * d * l), (a.x -= n * d * r), (a.y -= s * d * r));
                  }
                for (let e = 1; e <= 26; e++) {
                  let t = _[e];
                  t &&
                    (t.x < 14 ? (t.x = 14) : t.x > m - 14 && (t.x = m - 14), t.y > p - 46 && (t.y = p - 46));
                }
              })(h),
                (B -= h));
            if (C < 0 && e - Q > 2500)
              for (let e of _) ((e.px += (e.x - e.px) * 0.06), (e.py += (e.y - e.py) * 0.06));
            !(function () {
              if ((s.setTransform(u, 0, 0, u, 0, 0), s.clearRect(0, 0, m, p), _.length < 2)) return;
              let e = _[26],
                t = _[25];
              if (!e || !t) return;
              let a = Math.atan2(e.y - t.y, e.x - t.x),
                l = parseFloat(getComputedStyle(d).getPropertyValue("--cord-shadow")) || 0.2;
              (s.save(),
                s.translate(7, 11),
                "filter" in s && (s.filter = "blur(3px)"),
                (s.strokeStyle = `rgba(0,0,0,${0.8 * l})`),
                (s.lineWidth = j + 1),
                (s.lineCap = "round"),
                Y(s, _),
                s.stroke(),
                (s.fillStyle = `rgba(0,0,0,${l})`),
                Z(s, e.x, e.y, a, !0),
                s.restore(),
                "filter" in s && (s.filter = "none"),
                (s.lineCap = "round"),
                (s.lineJoin = "round"),
                Y(s, _),
                (s.strokeStyle = "#6f6455"),
                (s.lineWidth = j + 1.3),
                s.stroke(),
                (s.strokeStyle = "#d6ccba"),
                (s.lineWidth = j),
                s.stroke());
              let r = (function (e, t) {
                let a = [],
                  l = 0;
                for (let r = 0; r < e.length - 1; r++) {
                  let i = e[r],
                    n = e[r + 1],
                    s = n.x - i.x,
                    o = n.y - i.y,
                    d = Math.hypot(s, o) || 1e-6,
                    c = l;
                  for (; c < d;)
                    (a.push({ x: i.x + (s * c) / d, y: i.y + (o * c) / d, tx: s / d, ty: o / d }), (c += t));
                  l = c - d;
                }
                return a;
              })(_, 1.05 * j);
              for (let e of ((s.lineWidth = Math.max(0.6, 0.24 * j)),
              (s.strokeStyle = "rgba(96,82,64,.55)"),
              s.beginPath(),
              r)) {
                if (e.y < -2) continue;
                let t = -e.ty,
                  a = e.tx,
                  l = 0.5 * j;
                (s.moveTo(e.x - t * l - e.tx * l * 0.7, e.y - a * l - e.ty * l * 0.7),
                  s.lineTo(e.x + t * l + e.tx * l * 0.7, e.y + a * l + e.ty * l * 0.7));
              }
              (s.stroke(),
                s.save(),
                s.translate(-(0.2 * j), -(0.05 * j)),
                Y(s, _),
                (s.strokeStyle = "rgba(255,252,244,.55)"),
                (s.lineWidth = 0.28 * j),
                s.stroke(),
                s.restore(),
                Z(s, e.x, e.y, a, !1));
              let i = e.x + 20 * Math.cos(a) * g,
                o = e.y + 20 * Math.sin(a) * g;
              n.style.transform = `translate(${i}px, ${o}px)`;
            })();
            let a = Math.abs(k) + Math.abs(w);
            for (let e of _) a = Math.max(a, Math.abs(e.x - e.px) + Math.abs(e.y - e.py));
            if (C < 0 && a < 0.06) {
              if (++X > 30) {
                for (let e of _) ((e.px = e.x), (e.py = e.y));
                U = !0;
                return;
              }
            } else X = 0;
            requestAnimationFrame(et);
          }
          for (let e of (D(),
          _.forEach((e, t) => {
            ((e.y = e.py = -y - t * v * 0.98), (e.x = e.px = b + 1.5 * Math.sin(0.5 * t)));
          }),
          _))
            e.px = e.x - 0.45;
          ee();
          let ea = () => {
            (ee(),
              clearTimeout(D._t),
              (D._t = setTimeout(() => {
                (D(), ee());
              }, 100)));
          };
          window.addEventListener("resize", ea);
          let el = new MutationObserver(ee);
          return (
            el.observe(d, { attributes: !0, attributeFilter: ["data-mode"] }),
            requestAnimationFrame(et),
            () => {
              (window.removeEventListener("resize", ea),
                window.removeEventListener("pointerdown", V),
                window.removeEventListener("pointermove", K),
                n.removeEventListener("pointerdown", H),
                n.removeEventListener("keydown", z),
                el.disconnect());
            }
          );
        }, []),
        (0, t.jsxs)("div", {
          className: "cord",
          id: "cord",
          ref: e,
          children: [
            (0, t.jsx)("canvas", { className: "cord__cv", ref: l, "aria-hidden": "true" }),
            (0, t.jsx)("button", {
              type: "button",
              className: "cord__hit",
              id: "cordHit",
              ref: r,
              role: "switch",
              "aria-checked": n,
              "aria-label": "Toggle dark mode (pull the cord)",
              onClick: (e) => {
                (e.preventDefault(), i.current());
              },
            }),
          ],
        })
      );
    }
    function p() {
      return (0, t.jsxs)(l.default, {
        href: "/",
        className: "brand",
        "aria-label": "Praveen Kumar E Home",
        children: [
          (0, t.jsx)("svg", {
            "aria-hidden": "true",
            focusable: "false",
            viewBox: "0 0 48 48",
            fill: "currentColor",
            width: "24",
            height: "24",
            children: (0, t.jsx)("path", {
              d: "M24 2c2.2 13.8 7.9 19.6 22 22-14.1 2.4-19.8 8.2-22 22-2.2-13.8-7.9-19.6-22-22 14.1-2.4 19.8-8.2 22-22Z",
            }),
          }),
          (0, t.jsx)("span", { children: "Praveen." }),
        ],
      });
    }
    var x = e.i(75668);
    let f = [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/web-development" },
      { label: "Applications", href: "/app-development" },
      { label: "AI Solutions", href: "/ai-solutions" },
      { label: "Certificates", href: "/tools" },
      { label: "Skills", href: window.currentRoute === "/" ? "#skills" : "index.html#skills" },
      { label: "My story", href: "/#about" },
    ];
    function y({ isOpen: e, onClose: a, onOpenContact: i }) {
      let n = (0, x.f)(e, a),
        s = (0, r.usePathname)();
      return e
        ? (0, t.jsxs)("div", {
            ref: n,
            className: "navm open",
            id: "navm",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Mobile Navigation",
            style: { opacity: 1, pointerEvents: "auto" },
            children: [
              (0, t.jsxs)("div", {
                className: "shell navm__top",
                children: [
                  (0, t.jsx)(p, {}),
                  (0, t.jsxs)("button", {
                    type: "button",
                    className: "close-btn",
                    id: "navClose",
                    onClick: a,
                    "aria-label": "Close menu",
                    style: { minHeight: "44px", minWidth: "44px" },
                    children: [
                      (0, t.jsx)("svg", {
                        "aria-hidden": "true",
                        focusable: "false",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        strokeLinecap: "round",
                        children: (0, t.jsx)("path", { d: "M4 4l16 16M20 4 4 20" }),
                      }),
                      "Close",
                    ],
                  }),
                ],
              }),
              (0, t.jsx)("nav", {
                className: "shell navm__nav",
                "aria-label": "Mobile Navigation Links",
                children: (0, t.jsxs)("ul", {
                  id: "navList",
                  children: [
                    f.map((e, r) =>
                      (0, t.jsx)(
                        "li",
                        {
                          children: (0, t.jsxs)(e.label === "Skills" ? "a" : l.default, {
                            href: e.href,
                            className: "navm__item",
                            "aria-current": s === e.href ? "page" : void 0,
                            style: { "--d": `${45 * r + 80}ms`, opacity: 1, transform: "none" },
                            onClick: a,
                            children: [
                              (0, t.jsx)("small", { children: `0${r + 1}` }),
                              (0, t.jsx)("span", { children: e.label }),
                            ],
                          }),
                        },
                        e.label,
                      ),
                    ),
                    (0, t.jsx)("li", {
                      children: (0, t.jsxs)("button", {
                        type: "button",
                        className: "navm__item",
                        style: { "--d": "350ms", opacity: 1, transform: "none" },
                        onClick: () => {
                          (a(), i());
                        },
                        children: [
                          (0, t.jsx)("small", { children: String(f.length + 1).padStart(2, "0") }),
                          (0, t.jsx)("span", { children: "Contact" }),
                        ],
                      }),
                    }),
                  ],
                }),
              }),
              (0, t.jsxs)("div", {
                className: "shell navm__bot",
                children: [
                  (0, t.jsx)(h, {}),
                  (0, t.jsx)("button", {
                    type: "button",
                    id: "navStart",
                    style: { minHeight: "44px" },
                    onClick: () => {
                      (a(), i());
                    },
                    children: "Start a project →",
                  }),
                ],
              }),
            ],
          })
        : null;
    }
    var v = e.i(85149);
    function b({ onOpenMenu: e, isMenuOpen: a }) {
      return (0, t.jsx)("header", {
        className: "mob-hdr",
        "aria-label": "Mobile Navigation",
        children: (0, t.jsxs)("div", {
          className: "mob-hdr__in",
          children: [
            (0, t.jsxs)(l.default, {
              href: "/",
              className: "mob-hdr__brand",
              "aria-label": "Praveen Kumar E Home",
              children: [
                (0, t.jsxs)("span", {
                  className: "mob-hdr__badge",
                  children: [
                    (0, t.jsx)("span", { className: "mob-hdr__monogram", children: "P" }),
                    (0, t.jsx)("span", { className: "mob-hdr__dot", children: "." }),
                  ],
                }),
                (0, t.jsxs)("span", {
                  className: "mob-hdr__name",
                  children: ["PRAVEEN", (0, t.jsx)("span", { className: "mob-hdr__dot", children: "." })],
                }),
              ],
            }),
            (0, t.jsxs)("div", {
              className: "mob-hdr__actions",
              children: [
                (0, t.jsx)("a", {
                  href: v.y.github,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "mob-hdr__btn",
                  "aria-label": "Visit Praveen Kumar E's GitHub profile",
                  children: (0, t.jsxs)("svg", {
                    "aria-hidden": "true",
                    focusable: "false",
                    width: "15",
                    height: "15",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      (0, t.jsx)("path", {
                        d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
                      }),
                      (0, t.jsx)("path", { d: "M9 18c-4.51 2-5-2-7-2" }),
                    ],
                  }),
                }),
                (0, t.jsx)("a", {
                  href: v.y.linkedin,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "mob-hdr__btn",
                  "aria-label": "Visit Praveen Kumar E's LinkedIn profile",
                  children: (0, t.jsxs)("svg", {
                    "aria-hidden": "true",
                    focusable: "false",
                    width: "15",
                    height: "15",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      (0, t.jsx)("path", {
                        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
                      }),
                      (0, t.jsx)("rect", { x: "2", y: "9", width: "4", height: "12" }),
                      (0, t.jsx)("circle", { cx: "4", cy: "4", r: "2" }),
                    ],
                  }),
                }),
                (0, t.jsx)("a", {
                  href: v.y.instagram,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "mob-hdr__btn",
                  "aria-label": "Visit Praveen Kumar E's WhatsApp profile",
                  children: (0, t.jsxs)("svg", {
                    "aria-hidden": "true",
                    focusable: "false",
                    width: "15",
                    height: "15",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [
                      (0, t.jsx)("rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5" }),
                      (0, t.jsx)("path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }),
                      (0, t.jsx)("line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5" }),
                    ],
                  }),
                }),
                (0, t.jsx)("button", {
                  type: "button",
                  className: "mob-hdr__btn mob-hdr__btn--menu",
                  "aria-label": a ? "Close navigation menu" : "Open navigation menu",
                  "aria-expanded": a,
                  "aria-controls": "navm",
                  "aria-haspopup": "dialog",
                  onClick: e,
                  children: (0, t.jsxs)("svg", {
                    "aria-hidden": "true",
                    focusable: "false",
                    width: "15",
                    height: "15",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.2",
                    strokeLinecap: "round",
                    children: [
                      (0, t.jsx)("line", { x1: "4", x2: "20", y1: "6", y2: "6" }),
                      (0, t.jsx)("line", { x1: "4", x2: "20", y1: "12", y2: "12" }),
                      (0, t.jsx)("line", { x1: "4", x2: "20", y1: "18", y2: "18" }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
      });
    }
    e.s(
      [
        "f",
        0,
        function ({ onOpenContact: e }) {
          let [i, n] = (0, a.useState)(!1),
            [s, o] = (0, a.useState)(!1),
            d = window.currentRoute.replace(/\/$/,"") || "/",
            u = "/" === d;
          return (
            (0, a.useEffect)(() => {
              let e = document.querySelector(".hdr");
              e && e.classList.remove("away");
              let t = document.querySelector(".mob-hdr");
              t && t.classList.remove("away");
              let a = document.getElementById("cord");
              (a && a.classList.remove("away"), d && "/" !== d && document.body.classList.add("ready"));
            }, [d]),
            (0, a.useEffect)(() => {
              let e = () => {
                n(window.scrollY > 30);
              };
              return (
                window.addEventListener("scroll", e, { passive: !0 }),
                () => window.removeEventListener("scroll", e)
              );
            }, []),
            (0, t.jsxs)(t.Fragment, {
              children: [
                (0, t.jsx)("header", {
                  className: `hdr ${u ? "rv" : ""} ${i ? "stuck" : ""}`,
                  children: (0, t.jsxs)("div", {
                    className: "shell hdr__in",
                    children: [
                      (0, t.jsx)("nav", {
                        "aria-label": "Primary",
                        children: (0, t.jsxs)("ul", {
                          className: "nav",
                          children: [
                            (0, t.jsx)("li", {
                              children: (0, t.jsx)(l.default, {
                                href: "/",
                                "aria-current": "/" === d ? "page" : void 0,
                                children: (0, t.jsx)("span", { children: "Home" }),
                              }),
                            }),
                            (0, t.jsx)("li", {
                              children: (0, t.jsx)(l.default, {
                                href: "/web-development",
                                "aria-current": d?.startsWith("/web-develop") ? "page" : void 0,
                                children: (0, t.jsx)("span", { children: "Projects" }),
                              }),
                            }),
                            (0, t.jsx)("li", {
                              children: (0, t.jsx)(l.default, {
                                href: "/app-development",
                                "aria-current":
                                  "/app-development" === d || "/developer" === d ? "page" : void 0,
                                children: (0, t.jsx)("span", { children: "Applications" }),
                              }),
                            }),
                            (0, t.jsx)("li", {
                              children: (0, t.jsx)(l.default, {
                                href: "/ai-solutions",
                                "aria-current": "/ai-solutions" === d ? "page" : void 0,
                                children: (0, t.jsx)("span", { children: "AI Solutions" }),
                              }),
                            }),
                            (0, t.jsx)("li", {
                              children: (0, t.jsx)(l.default, {
                                href: "/tools",
                                "aria-current": d?.startsWith("/tools") ? "page" : void 0,
                                children: (0, t.jsx)("span", { children: "Certificates" }),
                              }),
                            }),
                            (0, t.jsx)("li", {
                              children: (0, t.jsx)("a", {
                                href: u ? "#skills" : "index.html#skills",
                                children: (0, t.jsx)("span", { children: "Skills" }),
                              }),
                            }),
                            (0, t.jsx)("li", {
                              children: (0, t.jsx)("button", {
                                type: "button",
                                onClick: () => c("about"),
                                children: (0, t.jsx)("span", { children: "My story" }),
                              }),
                            }),
                            (0, t.jsx)("li", {
                              children: (0, t.jsx)("button", {
                                type: "button",
                                onClick: e,
                                children: (0, t.jsx)("span", { children: "Contact" }),
                              }),
                            }),
                          ],
                        }),
                      }),
                      (0, t.jsxs)("div", {
                        className: "hdr__right",
                        children: [
                          (0, t.jsx)(h, {}),
                          (0, t.jsx)("button", {
                            type: "button",
                            className: "chip menu-btn",
                            id: "menuBtn",
                            style: { minHeight: "44px", minWidth: "44px" },
                            "aria-haspopup": "dialog",
                            "aria-controls": "navm",
                            "aria-expanded": s,
                            "aria-label": s ? "Close menu" : "Open menu",
                            onClick: () => o(!0),
                            children: (0, t.jsxs)("span", {
                              children: [
                                (0, t.jsx)("svg", {
                                  "aria-hidden": "true",
                                  focusable: "false",
                                  viewBox: "0 0 24 24",
                                  fill: "none",
                                  stroke: "currentColor",
                                  strokeWidth: "2",
                                  strokeLinecap: "round",
                                  children: (0, t.jsx)("path", { d: "M4 6h16M4 12h16M4 18h16" }),
                                }),
                                (0, t.jsx)("span", { className: "word", children: "Menu" }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, t.jsx)(b, { isMenuOpen: s, onOpenMenu: () => o(!0) }),
                (0, t.jsx)(m, {}),
                (0, t.jsx)(y, { isOpen: s, onClose: () => o(!1), onOpenContact: e }),
              ],
            })
          );
        },
      ],
      9214,
    );
  },
  75668,
  (e) => {
    "use strict";
    var t = e.i(71645);
    e.s([
      "f",
      0,
      function (e, a) {
        let l = (0, t.useRef)(null),
          r = (0, t.useRef)(null);
        return (
          (0, t.useEffect)(() => {
            if (!e) return;
            r.current = document.activeElement;
            let t = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            let i = l.current;
            if (i) {
              let e = () =>
                  Array.from(
                    i.querySelectorAll(
                      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
                    ),
                  ).filter((e) => null !== e.offsetParent || e.offsetWidth > 0 || e.offsetHeight > 0),
                l = e();
              l.length > 0 &&
                setTimeout(() => {
                  l[0]?.focus();
                }, 50);
              let n = (t) => {
                if ("Escape" === t.key && a) {
                  (t.preventDefault(), a());
                  return;
                }
                if ("Tab" === t.key) {
                  let a = e();
                  if (0 === a.length) return void t.preventDefault();
                  let l = a[0],
                    r = a[a.length - 1];
                  t.shiftKey
                    ? document.activeElement === l && (t.preventDefault(), r.focus())
                    : document.activeElement === r && (t.preventDefault(), l.focus());
                }
              };
              return (
                window.addEventListener("keydown", n),
                () => {
                  (window.removeEventListener("keydown", n),
                    (document.body.style.overflow = t),
                    r.current && "function" == typeof r.current.focus && r.current.focus());
                }
              );
            }
            return () => {
              document.body.style.overflow = t;
            };
          }, [e, a]),
          l
        );
      },
    ]);
  },
]);
