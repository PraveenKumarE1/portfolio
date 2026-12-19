(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  24415,
  (e) => {
    "use strict";
    var l = e.i(43476),
      i = e.i(71645),
      s = e.i(22016),
      a = e.i(75157);
    e.s([
      "f",
      0,
      function ({ onOpenContact: e }) {
        let [r, n] = (0, i.useState)("2026");
        return (
          (0, i.useEffect)(() => {
            n(String(new Date().getFullYear()));
          }, []),
          (0, l.jsx)("div", {
            className: "sfw",
            children: (0, l.jsx)("footer", {
              className: "sf",
              id: "contact-footer",
              "aria-labelledby": "sfTitle",
              children: (0, l.jsxs)("div", {
                className: "sf__in",
                children: [
                  (0, l.jsxs)("p", {
                    className: "sf__eye",
                    children: [(0, l.jsx)("i", {}), "Open to internships and collaborations"],
                  }),
                  (0, l.jsxs)("h2", {
                    className: "sf__h",
                    id: "sfTitle",
                    children: ["Have an idea?", (0, l.jsx)("span", { children: "Let's build it." })],
                  }),
                  (0, l.jsx)("p", {
                    className: "sf__p",
                    children:
                      "I'm looking for an AI or machine learning internship. If you're building a web app, a computer vision system or a tool for students, I'd love to hear about it.",
                  }),
                  (0, l.jsxs)("div", {
                    className: "sf__cta",
                    children: [
                      (0, l.jsxs)("button", {
                        className: "sf__btn",
                        type: "button",
                        onClick: e,
                        children: [
                          "Say Hello",
                          " ",
                          (0, l.jsx)("b", {
                            children: (0, l.jsx)("svg", {
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              strokeWidth: "2",
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              "aria-hidden": "true",
                              children: (0, l.jsx)("path", { d: "M5 12h14M13 6l6 6-6 6" }),
                            }),
                          }),
                        ],
                      }),
                      (0, l.jsx)("button", {
                        className: "sf__ghost",
                        type: "button",
                        onClick: () => (0, a.Q)("works"),
                        children: "View My Work",
                      }),
                    ],
                  }),
                  window.portfolioContact.links(l),
                  (0, l.jsxs)("div", {
                    className: "sf__cols",
                    children: [
                      (0, l.jsxs)("div", {
                        children: [
                          (0, l.jsx)("h3", { children: "Categories" }),
                          (0, l.jsxs)("ul", {
                            className: "work",
                            children: [
                              (0, l.jsx)("li", {
                                children: (0, l.jsx)(s.default, {
                                  href: "/web-development",
                                  children: "🌐 Projects",
                                }),
                              }),
                              (0, l.jsx)("li", {
                                children: (0, l.jsx)(s.default, {
                                  href: "/app-development",
                                  children: "📱 Application Development",
                                }),
                              }),
                              (0, l.jsx)("li", {
                                children: (0, l.jsx)(s.default, {
                                  href: "/ai-solutions",
                                  children: "🤖 AI Solutions",
                                }),
                              }),
                              (0, l.jsx)("li", {
                                children: (0, l.jsx)(s.default, {
                                  href: "/tools",
                                  children: "🎓 Certificates",
                                }),
                              }),
                              (0, l.jsx)("li", {
                                children: (0, l.jsx)(s.default, {
                                  href: "/credentials",
                                  children: "Technical skills",
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, l.jsxs)("div", {
                        children: [
                          (0, l.jsx)("h3", { children: "Status" }),
                          (0, l.jsxs)("ul", {
                            children: [
                              (0, l.jsx)("li", { className: "st", children: "Available for internships" }),
                              (0, l.jsx)("li", {
                                className: "st",
                                children: "B.Tech (2028) · 18+ GitHub Projects",
                              }),
                              (0, l.jsx)("li", {
                                className: "st",
                                children: "Tamil Nadu, India · IST (UTC+5:30)",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, l.jsxs)("div", {
                    className: "sf__bot",
                    children: [
                      (0, l.jsxs)("span", {
                        children: [
                          "© ",
                          (0, l.jsx)("span", { "data-fyear": !0, children: r }),
                          " · Praveen Kumar E · All rights reserved",
                        ],
                      }),
                      (0, l.jsx)("button", {
                        type: "button",
                        onClick: () => (0, a.Q)("home"),
                        "aria-label": "Scroll back to top of page",
                        children: "Back to top ↑",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          })
        );
      },
    ]);
  },
]);
