/* @ds-bundle: {"format":3,"namespace":"DesignSystem_c55586","components":[{"name":"ApproachCard","sourcePath":"components/content/ApproachCard.jsx"},{"name":"Avatar","sourcePath":"components/content/Avatar.jsx"},{"name":"ProjectCard","sourcePath":"components/content/ProjectCard.jsx"},{"name":"PublicationItem","sourcePath":"components/content/PublicationItem.jsx"},{"name":"SectionHeader","sourcePath":"components/content/SectionHeader.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"LangSwitch","sourcePath":"components/forms/LangSwitch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"MarqueeText","sourcePath":"components/whimsy/MarqueeText.jsx"},{"name":"Sparkle","sourcePath":"components/whimsy/Sparkle.jsx"}],"sourceHashes":{"components/content/ApproachCard.jsx":"8207a99d91e7","components/content/Avatar.jsx":"36137a38d539","components/content/ProjectCard.jsx":"3f441bb035f7","components/content/PublicationItem.jsx":"2da2940a4c6c","components/content/SectionHeader.jsx":"f745851fd5bf","components/core/Badge.jsx":"8fb67dffba93","components/core/Button.jsx":"6fbc55d18231","components/core/Eyebrow.jsx":"43a79f089638","components/core/IconButton.jsx":"6d82b6016b6e","components/core/Tag.jsx":"1d39860b4db0","components/forms/Field.jsx":"753a674c4cd0","components/forms/Input.jsx":"288831b54e5e","components/forms/LangSwitch.jsx":"5d940ee3fb87","components/forms/Textarea.jsx":"5c81cde0dddc","components/navigation/NavBar.jsx":"dcc9bb3713cc","components/whimsy/MarqueeText.jsx":"06ffb656b7ad","components/whimsy/Sparkle.jsx":"a635f3791817","ui_kits/case-study-marty/Marty.jsx":"a25123f1136e","ui_kits/case-study/CaseStudy.jsx":"b5fa71097100","ui_kits/website/Portfolio.jsx":"980a1d6944ae","ui_kits/website/data.js":"2d0e3d3a27b0","ui_kits/website/icons.jsx":"7aeb809bda46","ui_kits/website/illustrations.jsx":"a9c1d93c4172"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_c55586 = window.DesignSystem_c55586 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/ApproachCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ApproachCard — the pastel, numbered method card (Research /
 * Strategy / Interface) from the "How I work" section. Big index
 * number, a heading and a short description. Pass `illustration` for
 * a framed, gently-animated scene that grows livelier on hover; the
 * smaller `icon` slot still works for a compact line glyph.
 */
function ApproachCard({
  index,
  icon = null,
  illustration = null,
  title,
  description,
  surface = "var(--pastel-sky)",
  style = {},
  ...rest
}) {
  const ref = React.useRef(null);
  const [hover, setHover] = React.useState(false);
  const card = {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    padding: "28px 26px 30px",
    background: surface,
    borderRadius: "var(--radius-xl)",
    minHeight: "260px",
    transition: "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)",
    ...style
  };
  const onEnter = () => {
    setHover(true);
    const e = ref.current;
    if (e) {
      e.style.transform = "translateY(-4px)";
      e.style.boxShadow = "var(--shadow-lg)";
    }
  };
  const onLeave = () => {
    setHover(false);
    const e = ref.current;
    if (e) {
      e.style.transform = "translateY(0)";
      e.style.boxShadow = "none";
    }
  };
  const illoZone = {
    position: "relative",
    display: "grid",
    placeItems: "center",
    height: "118px",
    borderRadius: "var(--radius-lg)",
    background: "rgba(255,255,255,0.45)",
    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.6)",
    overflow: "hidden",
    transition: "transform var(--dur-base) var(--ease-spring, ease)",
    transform: hover ? "scale(1.04)" : "scale(1)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    style: card,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "13px",
      fontWeight: 700,
      color: "var(--ink-800)",
      opacity: 0.55
    }
  }, String(index).padStart(2, "0")), icon && !illustration ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: 30,
      height: 30,
      color: "var(--ink-900)"
    }
  }, icon) : null), illustration ? /*#__PURE__*/React.createElement("div", {
    className: "appr-illo",
    "data-hover": hover ? "true" : "false",
    style: illoZone
  }, illustration) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      flexDirection: "column",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 500,
      fontSize: "var(--text-2xl)",
      lineHeight: 1.1,
      letterSpacing: "-0.015em",
      color: "var(--ink-900)",
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-base)",
      lineHeight: 1.5,
      color: "var(--ink-800)",
      margin: 0
    }
  }, description)));
}
Object.assign(__ds_scope, { ApproachCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ApproachCard.jsx", error: String((e && e.message) || e) }); }

// components/content/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — circular portrait with an optional brand ring. Used for
 * the hero portrait and the "about me" photo.
 */
function Avatar({
  src,
  alt = "",
  size = 96,
  ring = true,
  ringColor = "var(--color-primary)",
  style = {},
  ...rest
}) {
  const wrap = {
    width: size,
    height: size,
    borderRadius: "var(--radius-pill)",
    padding: ring ? "4px" : 0,
    background: ring ? "var(--color-surface)" : "transparent",
    boxShadow: ring ? `0 0 0 2px ${ringColor}, var(--shadow-md)` : "var(--shadow-sm)",
    display: "inline-flex",
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: wrap
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "var(--radius-pill)",
      display: "block"
    }
  }));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small status/label marker. Use for publication venues,
 * "New", counts, or category flags. Tighter and more semantic than Tag.
 */
function Badge({
  children,
  tone = "neutral",
  variant = "soft",
  dot = false,
  style = {},
  ...rest
}) {
  const palette = {
    neutral: {
      fg: "var(--text-body)",
      wash: "var(--color-surface-2)",
      solid: "var(--ink-700)"
    },
    primary: {
      fg: "var(--color-primary-hover)",
      wash: "var(--color-primary-wash)",
      solid: "var(--color-primary)"
    },
    accent: {
      fg: "var(--coral-700)",
      wash: "var(--color-accent-wash)",
      solid: "var(--color-accent)"
    },
    success: {
      fg: "var(--color-success)",
      wash: "var(--color-success-wash)",
      solid: "var(--color-success)"
    },
    warning: {
      fg: "var(--color-warning)",
      wash: "var(--color-warning-wash)",
      solid: "var(--color-warning)"
    },
    danger: {
      fg: "var(--color-danger)",
      wash: "var(--color-danger-wash)",
      solid: "var(--color-danger)"
    }
  };
  const p = palette[tone] || palette.neutral;
  const variants = {
    soft: {
      background: p.wash,
      color: p.fg,
      border: "1px solid transparent"
    },
    solid: {
      background: p.solid,
      color: "#fff",
      border: "1px solid transparent"
    },
    outline: {
      background: "transparent",
      color: p.fg,
      border: `1px solid ${p.fg}`
    }
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "3px 9px",
    fontFamily: "var(--font-sans)",
    fontSize: "11.5px",
    fontWeight: 600,
    lineHeight: 1.3,
    letterSpacing: "0.01em",
    borderRadius: "var(--radius-sm)",
    ...(variants[variant] || variants.soft),
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 999,
      background: variant === "solid" ? "#fff" : p.solid
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/content/PublicationItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PublicationItem — a row in the publications list: venue badge,
 * serif title, abstract and a "Read publication" link. Quiet,
 * editorial, divided by a hairline.
 */
function PublicationItem({
  venue,
  title,
  abstract,
  href = "#",
  cta = "Read publication",
  style = {},
  ...rest
}) {
  const ref = React.useRef(null);
  const row = {
    display: "grid",
    gridTemplateColumns: "200px 1fr",
    gap: "clamp(16px, 3vw, 48px)",
    padding: "28px 8px",
    borderTop: "1px solid var(--border)",
    transition: "background var(--dur-base) var(--ease-out)",
    ...style
  };
  const onEnter = () => {
    if (ref.current) ref.current.style.background = "var(--color-surface-2)";
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.background = "transparent";
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    style: row,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave
  }, rest), /*#__PURE__*/React.createElement("div", null, venue ? /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "primary"
  }, venue) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 500,
      fontSize: "var(--text-xl)",
      lineHeight: 1.2,
      letterSpacing: "-0.015em",
      color: "var(--text-strong)",
      margin: 0
    }
  }, title), abstract ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-base)",
      lineHeight: 1.55,
      color: "var(--text-muted)",
      margin: 0,
      maxWidth: "62ch"
    }
  }, abstract) : null, /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "7px",
      marginTop: "2px",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-base)",
      fontWeight: 600,
      color: "var(--color-primary)",
      textDecoration: "none"
    }
  }, cta, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 17 17 7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 7h10v10"
  })))));
}
Object.assign(__ds_scope, { PublicationItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PublicationItem.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the brand's primary pill-shaped action.
 * Variants: primary (cobalt fill), accent (coral fill), secondary
 * (outline), ghost (text), soft (tinted). Sizes sm / md / lg.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  href = null,
  type = "button",
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "8px 16px",
      fontSize: "13px",
      gap: "7px",
      icon: 15
    },
    md: {
      padding: "12px 22px",
      fontSize: "15px",
      gap: "9px",
      icon: 17
    },
    lg: {
      padding: "15px 30px",
      fontSize: "16px",
      gap: "10px",
      icon: 19
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    width: fullWidth ? "100%" : "auto",
    padding: s.padding,
    fontFamily: "var(--font-sans)",
    fontSize: s.fontSize,
    fontWeight: 600,
    lineHeight: 1,
    letterSpacing: "0.005em",
    borderRadius: "var(--radius-pill)",
    border: "1.5px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "background var(--dur-base) var(--ease-out), color var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)",
    ...style
  };
  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      boxShadow: "var(--shadow-sm)"
    },
    accent: {
      background: "var(--color-accent)",
      color: "var(--color-on-accent)",
      boxShadow: "var(--shadow-sm)"
    },
    secondary: {
      background: "var(--color-surface)",
      color: "var(--text-strong)",
      borderColor: "var(--border-strong)"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-strong)"
    },
    soft: {
      background: "var(--color-primary-wash)",
      color: "var(--color-primary-hover)"
    }
  };
  const styles = {
    ...base,
    ...(variants[variant] || variants.primary)
  };
  const hoverIn = e => {
    if (disabled) return;
    const el = e.currentTarget;
    el.style.transform = "translateY(-1px)";
    if (variant === "primary") {
      el.style.background = "var(--color-primary-hover)";
      el.style.boxShadow = "var(--shadow-md)";
    }
    if (variant === "accent") {
      el.style.background = "var(--color-accent-hover)";
      el.style.boxShadow = "var(--shadow-md)";
    }
    if (variant === "secondary") {
      el.style.borderColor = "var(--color-primary)";
      el.style.color = "var(--color-primary)";
    }
    if (variant === "ghost") {
      el.style.background = "var(--color-surface-2)";
    }
    if (variant === "soft") {
      el.style.background = "var(--color-primary-tint)";
    }
  };
  const hoverOut = e => {
    const el = e.currentTarget;
    el.style.transform = "translateY(0)";
    Object.assign(el.style, variants[variant] || variants.primary);
  };
  const pressIn = e => {
    if (!disabled) e.currentTarget.style.transform = "translateY(0.5px) scale(0.985)";
  };
  const pressUp = e => {
    if (!disabled) e.currentTarget.style.transform = "translateY(-1px)";
  };
  const content = /*#__PURE__*/React.createElement(React.Fragment, null, iconLeft ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: s.icon,
      height: s.icon
    }
  }, iconLeft) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: s.icon,
      height: s.icon
    }
  }, iconRight) : null);
  const handlers = {
    onMouseEnter: hoverIn,
    onMouseLeave: hoverOut,
    onMouseDown: pressIn,
    onMouseUp: pressUp
  };
  if (href && !disabled) {
    return /*#__PURE__*/React.createElement("a", _extends({
      href: href,
      style: styles,
      onClick: onClick
    }, handlers, rest), content);
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    style: styles,
    disabled: disabled,
    onClick: onClick
  }, handlers, rest), content);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Eyebrow — the small mono-uppercase overline that sits above every
 * section title ("how I work", "a small sample", "contact").
 * Signature brand device.
 */
function Eyebrow({
  children,
  tone = "accent",
  marker = true,
  align = "start",
  style = {},
  ...rest
}) {
  const colors = {
    accent: "var(--color-accent)",
    primary: "var(--color-primary)",
    muted: "var(--text-muted)"
  };
  const c = colors[tone] || colors.accent;
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: align === "center" ? "center" : "flex-start",
    gap: "9px",
    fontFamily: "var(--font-mono)",
    fontSize: "var(--text-xs)",
    fontWeight: 400,
    letterSpacing: "var(--tracking-label)",
    textTransform: "uppercase",
    color: c,
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base
  }, rest), marker ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 1.5,
      background: c,
      borderRadius: 2,
      display: "inline-block"
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SectionHeader — the eyebrow + serif title (+ optional intro) unit
 * that opens every page section. Centered or left-aligned.
 */
function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "center",
  eyebrowTone = "accent",
  titleSize = "var(--text-3xl)",
  maxWidth = "min(720px, 100%)",
  style = {},
  ...rest
}) {
  const wrap = {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    alignItems: align === "center" ? "center" : "flex-start",
    textAlign: align === "center" ? "center" : "left",
    ...style
  };
  return /*#__PURE__*/React.createElement("header", _extends({
    style: wrap
  }, rest), eyebrow ? /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    tone: eyebrowTone,
    align: align === "center" ? "center" : "start"
  }, eyebrow) : null, title ? /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 500,
      fontSize: titleSize,
      lineHeight: 1.08,
      letterSpacing: "-0.02em",
      color: "var(--text-strong)",
      maxWidth,
      margin: 0
    }
  }, title) : null, intro ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-lg)",
      lineHeight: 1.55,
      color: "var(--text-muted)",
      maxWidth: "min(560px, 100%)",
      margin: 0
    }
  }, intro) : null);
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — circular icon-only control. Used for the scroll-down
 * cue, social links, and compact toolbar actions.
 */
function IconButton({
  children,
  variant = "outline",
  size = "md",
  label,
  href = null,
  disabled = false,
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: 36,
    md: 44,
    lg: 56
  };
  const dim = sizes[size] || sizes.md;
  const variants = {
    outline: {
      background: "var(--color-surface)",
      color: "var(--text-strong)",
      border: "1.5px solid var(--border-strong)"
    },
    solid: {
      background: "var(--color-primary)",
      color: "var(--color-on-primary)",
      border: "1.5px solid transparent"
    },
    accent: {
      background: "var(--color-accent)",
      color: "var(--color-on-accent)",
      border: "1.5px solid transparent"
    },
    soft: {
      background: "var(--color-primary-wash)",
      color: "var(--color-primary-hover)",
      border: "1.5px solid transparent"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-body)",
      border: "1.5px solid transparent"
    }
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: dim,
    height: dim,
    borderRadius: "var(--radius-pill)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    textDecoration: "none",
    transition: "all var(--dur-base) var(--ease-out)",
    ...(variants[variant] || variants.outline),
    ...style
  };
  const hoverIn = e => {
    if (disabled) return;
    const el = e.currentTarget;
    el.style.transform = "translateY(-1px)";
    if (variant === "outline") {
      el.style.borderColor = "var(--color-primary)";
      el.style.color = "var(--color-primary)";
    } else if (variant === "ghost") {
      el.style.background = "var(--color-surface-2)";
    } else {
      el.style.boxShadow = "var(--shadow-md)";
    }
  };
  const hoverOut = e => {
    const el = e.currentTarget;
    el.style.transform = "translateY(0)";
    el.style.boxShadow = "none";
    Object.assign(el.style, variants[variant] || variants.outline);
  };
  const Tag = href && !disabled ? "a" : "button";
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href || undefined,
    "aria-label": label,
    title: label,
    disabled: Tag === "button" ? disabled : undefined,
    onClick: onClick,
    style: base,
    onMouseEnter: hoverIn,
    onMouseLeave: hoverOut
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: Math.round(dim * 0.42),
      height: Math.round(dim * 0.42)
    }
  }, children));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — pill chip for skills, categories and filters. The legacy
 * site shows a row of these ("PRODUCT DESIGN", "RESEARCH"...).
 * Mono uppercase by default for that designer-index feel.
 */
function Tag({
  children,
  tone = "neutral",
  size = "md",
  mono = true,
  interactive = false,
  onClick,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "4px 10px",
      fontSize: "10.5px"
    },
    md: {
      padding: "6px 14px",
      fontSize: "11.5px"
    }
  };
  const s = sizes[size] || sizes.md;
  const tones = {
    neutral: {
      background: "var(--color-surface-2)",
      color: "var(--text-body)",
      border: "1px solid var(--border)"
    },
    primary: {
      background: "var(--color-primary-wash)",
      color: "var(--color-primary-hover)",
      border: "1px solid transparent"
    },
    accent: {
      background: "var(--color-accent-wash)",
      color: "var(--coral-700)",
      border: "1px solid transparent"
    },
    solid: {
      background: "var(--text-strong)",
      color: "var(--color-bg)",
      border: "1px solid transparent"
    },
    outline: {
      background: "transparent",
      color: "var(--text-body)",
      border: "1px solid var(--border-strong)"
    }
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    ...s,
    fontFamily: mono ? "var(--font-mono)" : "var(--font-sans)",
    fontWeight: mono ? 400 : 600,
    letterSpacing: mono ? "0.08em" : "0.01em",
    textTransform: mono ? "uppercase" : "none",
    lineHeight: 1,
    borderRadius: "var(--radius-pill)",
    cursor: interactive ? "pointer" : "default",
    transition: "all var(--dur-base) var(--ease-out)",
    ...(tones[tone] || tones.neutral),
    ...style
  };
  const hoverIn = e => {
    if (!interactive) return;
    e.currentTarget.style.background = "var(--color-primary)";
    e.currentTarget.style.color = "var(--color-on-primary)";
    e.currentTarget.style.borderColor = "transparent";
  };
  const hoverOut = e => {
    if (!interactive) return;
    Object.assign(e.currentTarget.style, tones[tone] || tones.neutral);
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: base,
    onClick: onClick,
    onMouseEnter: hoverIn,
    onMouseLeave: hoverOut
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/ProjectCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProjectCard — horizontal case-study teaser: text on one side,
 * a preview image/media on the other. Mirrors the home "Projects
 * worth showing" cards. Whole card is a hover-lift link.
 */
function ProjectCard({
  category,
  title,
  description,
  href = "#",
  media = null,
  cta = "View project",
  reverse = false,
  accent = "primary",
  style = {},
  ...rest
}) {
  const ref = React.useRef(null);
  const card = {
    display: "grid",
    gridTemplateColumns: "1.05fr 1fr",
    gridAutoFlow: "dense",
    gap: "clamp(20px, 3vw, 48px)",
    alignItems: "center",
    padding: "clamp(20px, 2.4vw, 36px)",
    background: "var(--color-surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-xl)",
    boxShadow: "var(--shadow-sm)",
    textDecoration: "none",
    transition: "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
    ...style
  };
  const textCol = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "16px",
    gridColumn: reverse ? 2 : 1
  };
  const mediaCol = {
    gridColumn: reverse ? 1 : 2,
    aspectRatio: "4 / 3",
    borderRadius: "var(--radius-lg)",
    overflow: "hidden",
    background: "var(--gradient-cool)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  };
  const onEnter = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translateY(-4px)";
    el.style.boxShadow = "var(--shadow-lg)";
    el.style.borderColor = "var(--color-primary-tint)";
    const c = el.querySelector("[data-cta]");
    if (c) c.style.gap = "12px";
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translateY(0)";
    el.style.boxShadow = "var(--shadow-sm)";
    el.style.borderColor = "var(--border)";
    const c = el.querySelector("[data-cta]");
    if (c) c.style.gap = "8px";
  };
  return /*#__PURE__*/React.createElement("a", _extends({
    ref: ref,
    href: href,
    style: card,
    onMouseEnter: onEnter,
    onMouseLeave: onLeave
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: textCol
  }, category ? /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    tone: accent
  }, category) : null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 500,
      fontSize: "var(--text-2xl)",
      lineHeight: 1.12,
      letterSpacing: "-0.02em",
      color: "var(--text-strong)",
      margin: 0
    }
  }, title), description ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-md)",
      lineHeight: 1.55,
      color: "var(--text-muted)",
      margin: 0
    }
  }, description) : null, /*#__PURE__*/React.createElement("span", {
    "data-cta": true,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      marginTop: "4px",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-base)",
      fontWeight: 600,
      color: "var(--color-primary)",
      transition: "gap var(--dur-base) var(--ease-out)"
    }
  }, cta, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m13 6 6 6-6 6"
  })))), /*#__PURE__*/React.createElement("div", {
    style: mediaCol
  }, media));
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Field — label + control wrapper with optional hint and error.
 * Composes any form control as children.
 */
function Field({
  label,
  htmlFor,
  hint,
  error,
  required = false,
  children,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "7px",
      ...style
    }
  }, rest), label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "13.5px",
      fontWeight: 600,
      color: "var(--text-strong)",
      display: "inline-flex",
      gap: "4px"
    }
  }, label, required ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--color-accent)"
    }
  }, "*") : null) : null, children, error ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "12.5px",
      color: "var(--color-danger)"
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "12.5px",
      color: "var(--text-muted)"
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — text field with soft surface, hairline border and a cobalt
 * focus ring. Optional leading icon.
 */
function Input({
  type = "text",
  value,
  defaultValue,
  placeholder,
  icon = null,
  invalid = false,
  disabled = false,
  size = "md",
  onChange,
  style = {},
  ...rest
}) {
  const sizes = {
    md: {
      padding: icon ? "12px 14px 12px 42px" : "12px 14px",
      fontSize: "15px"
    },
    lg: {
      padding: icon ? "15px 16px 15px 46px" : "15px 16px",
      fontSize: "16px"
    }
  };
  const s = sizes[size] || sizes.md;
  const field = {
    width: "100%",
    fontFamily: "var(--font-sans)",
    ...s,
    color: "var(--text-strong)",
    background: disabled ? "var(--color-surface-2)" : "var(--color-surface)",
    border: `1.5px solid ${invalid ? "var(--color-danger)" : "var(--border)"}`,
    borderRadius: "var(--radius-md)",
    outline: "none",
    transition: "border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)",
    boxShadow: "none"
  };
  const onFocus = e => {
    e.currentTarget.style.borderColor = invalid ? "var(--color-danger)" : "var(--color-primary)";
    e.currentTarget.style.boxShadow = "var(--shadow-focus)";
  };
  const onBlur = e => {
    e.currentTarget.style.borderColor = invalid ? "var(--color-danger)" : "var(--border)";
    e.currentTarget.style.boxShadow = "none";
  };
  const input = /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    value: value,
    defaultValue: defaultValue,
    placeholder: placeholder,
    disabled: disabled,
    onChange: onChange,
    onFocus: onFocus,
    onBlur: onBlur,
    style: icon ? field : {
      ...field,
      ...style
    }
  }, rest));
  if (!icon) return input;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      display: "block",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 14,
      top: "50%",
      transform: "translateY(-50%)",
      width: 18,
      height: 18,
      color: "var(--text-muted)",
      display: "inline-flex",
      pointerEvents: "none"
    }
  }, icon), input);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/LangSwitch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * LangSwitch — the PT/EN segmented pill from the site footer. A
 * compact two-option language toggle.
 */
function LangSwitch({
  value = "pt",
  options = [{
    id: "pt",
    label: "PT",
    flag: "🇧🇷"
  }, {
    id: "en",
    label: "EN",
    flag: "🇺🇸"
  }],
  onChange,
  style = {},
  ...rest
}) {
  const [active, setActive] = React.useState(value);
  React.useEffect(() => setActive(value), [value]);
  const pick = id => {
    setActive(id);
    onChange && onChange(id);
  };
  const wrap = {
    display: "inline-flex",
    gap: "3px",
    padding: "4px",
    background: "var(--color-surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-pill)",
    boxShadow: "var(--shadow-sm)",
    ...style
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "group",
    "aria-label": "Language",
    style: wrap
  }, rest), options.map(o => {
    const on = o.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: o.id,
      onClick: () => pick(o.id),
      "aria-pressed": on,
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "6px 13px",
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
        fontWeight: 700,
        letterSpacing: "0.04em",
        color: on ? "var(--color-on-primary)" : "var(--text-muted)",
        background: on ? "var(--color-primary)" : "transparent",
        border: "none",
        borderRadius: "var(--radius-pill)",
        cursor: "pointer",
        transition: "all var(--dur-base) var(--ease-out)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        fontFamily: "var(--font-sans)"
      }
    }, o.flag), o.label);
  }));
}
Object.assign(__ds_scope, { LangSwitch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/LangSwitch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Textarea — multi-line field matching Input's styling. */
function Textarea({
  value,
  defaultValue,
  placeholder,
  rows = 4,
  invalid = false,
  disabled = false,
  onChange,
  style = {},
  ...rest
}) {
  const field = {
    width: "100%",
    fontFamily: "var(--font-sans)",
    fontSize: "15px",
    lineHeight: 1.5,
    padding: "12px 14px",
    color: "var(--text-strong)",
    background: disabled ? "var(--color-surface-2)" : "var(--color-surface)",
    border: `1.5px solid ${invalid ? "var(--color-danger)" : "var(--border)"}`,
    borderRadius: "var(--radius-md)",
    outline: "none",
    resize: "vertical",
    transition: "border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)",
    ...style
  };
  const onFocus = e => {
    e.currentTarget.style.borderColor = invalid ? "var(--color-danger)" : "var(--color-primary)";
    e.currentTarget.style.boxShadow = "var(--shadow-focus)";
  };
  const onBlur = e => {
    e.currentTarget.style.borderColor = invalid ? "var(--color-danger)" : "var(--border)";
    e.currentTarget.style.boxShadow = "none";
  };
  return /*#__PURE__*/React.createElement("textarea", _extends({
    value: value,
    defaultValue: defaultValue,
    placeholder: placeholder,
    rows: rows,
    disabled: disabled,
    onChange: onChange,
    onFocus: onFocus,
    onBlur: onBlur,
    style: field
  }, rest));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * NavBar — floating navigation. A single "pill" indicator glides (with
 * a soft spring) to whichever link is hovered, and parks on the active
 * link when idle.
 *
 * Modes:
 *  - default: glass pill, wordmark left + links/CTA right.
 *  - centered: compact pill centered on the page (set showBrand=false
 *    to drop the wordmark).
 *  - floating: transparent at the top of the page (merges with the
 *    background), then fades in a translucent glass background once the
 *    page is scrolled.
 */
function NavBar({
  brand = "Amanda Gomes",
  showBrand = true,
  centered = false,
  floating = false,
  links = [{
    label: "home",
    href: "#"
  }, {
    label: "projetos",
    href: "#"
  }, {
    label: "publicações",
    href: "#"
  }, {
    label: "sobre",
    href: "#"
  }],
  activeHref = null,
  cta = null,
  style = {},
  ...rest
}) {
  const rowRef = React.useRef(null);
  const [ind, setInd] = React.useState({
    left: 0,
    width: 0,
    opacity: 0
  });
  const [scrolled, setScrolled] = React.useState(false);
  const moveTo = el => {
    if (!el || !rowRef.current) return;
    const pr = rowRef.current.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    setInd({
      left: r.left - pr.left,
      width: r.width,
      opacity: 1
    });
  };
  const settle = React.useCallback(() => {
    if (!rowRef.current) return;
    const el = rowRef.current.querySelector('[data-active="true"]');
    if (el) moveTo(el);else setInd(s => ({
      ...s,
      opacity: 0
    }));
  }, []);
  React.useLayoutEffect(() => {
    settle();
    const onR = () => settle();
    window.addEventListener("resize", onR);
    const t = setTimeout(settle, 350);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
    return () => {
      window.removeEventListener("resize", onR);
      clearTimeout(t);
    };
  }, [activeHref, links.length, settle]);
  React.useEffect(() => {
    if (!floating) return;
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, [floating]);
  const showGlass = floating ? scrolled : true;
  const glass = {
    background: "color-mix(in srgb, var(--color-surface) 80%, transparent)",
    backdropFilter: "blur(16px) saturate(1.4)",
    WebkitBackdropFilter: "blur(16px) saturate(1.4)",
    boxShadow: "var(--shadow-md), inset 0 1px 0 rgba(255,255,255,0.5)"
  };
  const bare = {
    background: "transparent",
    backdropFilter: "none",
    WebkitBackdropFilter: "none",
    boxShadow: "none"
  };
  const bar = {
    display: "flex",
    alignItems: "center",
    gap: showBrand && !centered ? "24px" : "10px",
    justifyContent: centered ? "center" : showBrand ? "space-between" : "center",
    width: centered ? "max-content" : "100%",
    maxWidth: "100%",
    margin: centered ? "0 auto" : undefined,
    padding: showBrand ? "10px 12px 10px 22px" : "8px 10px",
    borderRadius: "var(--radius-pill)",
    border: floating ? "1px solid transparent" : "1px solid var(--border)",
    transition: "background 0.35s var(--ease-out), box-shadow 0.35s var(--ease-out), backdrop-filter 0.35s var(--ease-out), border-color 0.35s var(--ease-out)",
    ...(showGlass ? glass : bare),
    ...style
  };
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: bar
  }, rest), showBrand ? /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "17px",
      letterSpacing: "-0.01em",
      color: "var(--text-strong)",
      textDecoration: "none",
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "var(--color-accent)",
    "aria-hidden": "true",
    className: "ds-anim-twinkle",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 0c.9 6.4 4.6 10.1 12 12-7.4 1.9-11.1 5.6-12 12-.9-6.4-4.6-10.1-12-12C7.4 10.1 11.1 6.4 12 0Z"
  })), brand) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: rowRef,
    onMouseLeave: settle,
    style: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      gap: "2px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      top: "50%",
      left: ind.left,
      width: ind.width,
      height: "36px",
      transform: "translateY(-50%)",
      background: "var(--color-primary-wash)",
      borderRadius: "var(--radius-pill)",
      opacity: ind.opacity,
      pointerEvents: "none",
      transition: "left 0.34s var(--ease-spring), width 0.34s var(--ease-spring), opacity 0.2s var(--ease-out)"
    }
  }), links.map(l => {
    const on = l.href === activeHref;
    return /*#__PURE__*/React.createElement("a", {
      key: l.label,
      href: l.href,
      "data-active": on ? "true" : undefined,
      onMouseEnter: e => moveTo(e.currentTarget),
      style: {
        position: "relative",
        zIndex: 1,
        padding: "8px 16px",
        fontFamily: "var(--font-sans)",
        fontSize: "14.5px",
        fontWeight: on ? 600 : 500,
        color: on ? "var(--color-primary)" : "var(--text-body)",
        textDecoration: "none",
        borderRadius: "var(--radius-pill)",
        whiteSpace: "nowrap",
        transition: "color var(--dur-base) var(--ease-out)"
      },
      onMouseOver: e => {
        e.currentTarget.style.color = "var(--color-primary)";
      },
      onMouseOut: e => {
        e.currentTarget.style.color = on ? "var(--color-primary)" : "var(--text-body)";
      }
    }, l.label);
  })), cta ? /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "2px"
    }
  }, cta) : null));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/whimsy/Sparkle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Sparkle — the brand's signature 4-point twinkle star. Scatter them
 * around heroes, headings and hover states for whimsy. Twinkles by
 * default; pass twinkle={false} for a static accent.
 */
function Sparkle({
  size = 24,
  color = "var(--color-accent)",
  twinkle = true,
  delay = 0,
  duration = 3.2,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    "aria-hidden": "true",
    className: twinkle ? "ds-anim-twinkle" : undefined,
    style: {
      display: "inline-block",
      animationDelay: twinkle ? `${delay}s` : undefined,
      animationDuration: twinkle ? `${duration}s` : undefined,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: "M12 0c.9 6.4 4.6 10.1 12 12-7.4 1.9-11.1 5.6-12 12-.9-6.4-4.6-10.1-12-12C7.4 10.1 11.1 6.4 12 0Z"
  }));
}
Object.assign(__ds_scope, { Sparkle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/whimsy/Sparkle.jsx", error: String((e && e.message) || e) }); }

// components/whimsy/MarqueeText.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * MarqueeText — an infinitely scrolling band of text, separated by
 * sparkles. Use as a kinetic skills strip or a big "echo" headline
 * band. Outline mode draws hollow letters (the retro echo look).
 */
function MarqueeText({
  items = [],
  text = "",
  speed = 26,
  reverse = false,
  outline = false,
  fontFamily = "var(--font-display)",
  fontSize = "clamp(28px, 5vw, 64px)",
  color = "var(--text-strong)",
  weight = 500,
  uppercase = false,
  sparkleColor = "var(--color-accent)",
  sparkleSize = 22,
  gap = 48,
  pauseOnHover = true,
  style = {},
  ...rest
}) {
  const list = items.length ? items : String(text).split("|").map(s => s.trim()).filter(Boolean);
  const itemStyle = {
    fontFamily,
    fontSize,
    fontWeight: weight,
    lineHeight: 1,
    letterSpacing: "-0.01em",
    textTransform: uppercase ? "uppercase" : "none",
    color: outline ? "transparent" : color,
    WebkitTextStroke: outline ? `1.5px ${color}` : undefined,
    whiteSpace: "nowrap"
  };
  const Track = () => /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: `${gap}px`,
      paddingRight: `${gap}px`,
      flexShrink: 0,
      animation: `${reverse ? "ds-marquee-rev" : "ds-marquee"} ${speed}s linear infinite`
    },
    className: "ds-marquee-track"
  }, list.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    style: itemStyle
  }, it), /*#__PURE__*/React.createElement(__ds_scope.Sparkle, {
    size: sparkleSize,
    color: sparkleColor,
    delay: i % 4 * 0.4
  }))));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      overflow: "hidden",
      width: "100%",
      ...style
    },
    onMouseEnter: e => {
      if (pauseOnHover) e.currentTarget.querySelectorAll(".ds-marquee-track").forEach(t => t.style.animationPlayState = "paused");
    },
    onMouseLeave: e => {
      if (pauseOnHover) e.currentTarget.querySelectorAll(".ds-marquee-track").forEach(t => t.style.animationPlayState = "running");
    }
  }, rest), /*#__PURE__*/React.createElement(Track, null), /*#__PURE__*/React.createElement(Track, null));
}
Object.assign(__ds_scope, { MarqueeText });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/whimsy/MarqueeText.jsx", error: String((e && e.message) || e) }); }

// ui_kits/case-study-marty/Marty.jsx
try { (() => {
/* Case-study / project detail page for Marty — AI WhatsApp chatbot.
   Composed from DS components. Guarded IIFE: inert when bundled into
   _ds_bundle.js; mounts only on its own page after window.__MOUNT_MARTY. */
(function () {
  if (!window.__MOUNT_MARTY || window.__martyMounted) return;
  window.__martyMounted = true;
  const DS = window.DesignSystem_c55586;
  const {
    NavBar,
    Button,
    IconButton,
    Tag,
    Badge,
    Eyebrow,
    SectionHeader,
    ProjectCard
  } = DS;
  const Icons = window.Icons;
  const wrap = {
    maxWidth: "var(--container)",
    margin: "0 auto",
    padding: "0 var(--gutter)"
  };
  const narrow = {
    maxWidth: 760,
    margin: "0 auto",
    padding: "0 var(--gutter)"
  };
  function MetaItem({
    k,
    v
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 10.5,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "var(--text-muted)"
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: 15,
        fontWeight: 600,
        color: "var(--text-strong)"
      }
    }, v));
  }
  function Block({
    eyebrow,
    title,
    children
  }) {
    return /*#__PURE__*/React.createElement("section", {
      style: {
        ...narrow,
        marginBottom: 64
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 18
      }
    }, eyebrow ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      tone: "primary"
    }, eyebrow)) : null, title ? /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: "var(--text-2xl)",
        lineHeight: 1.12,
        letterSpacing: "-0.02em",
        color: "var(--text-strong)",
        margin: 0
      }
    }, title) : null), children);
  }
  const para = {
    fontFamily: "var(--font-sans)",
    fontSize: "var(--text-lg)",
    lineHeight: 1.65,
    color: "var(--text-body)",
    margin: "0 0 18px"
  };
  function MartyPage() {
    const nav = [{
      label: "home",
      href: "../website/index.html"
    }, {
      label: "projetos",
      href: "../website/index.html#projetos"
    }, {
      label: "publicações",
      href: "../website/index.html#publicacoes"
    }, {
      label: "sobre",
      href: "../website/index.html#sobre"
    }];
    return /*#__PURE__*/React.createElement("div", {
      "data-accent": "coral",
      style: {
        background: "var(--color-bg)",
        overflowX: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "sticky",
        top: 14,
        zIndex: 50,
        ...wrap,
        paddingTop: 14
      }
    }, /*#__PURE__*/React.createElement(NavBar, {
      showBrand: false,
      centered: true,
      floating: true,
      links: [...nav, {
        label: "contato",
        href: "#contato"
      }]
    })), /*#__PURE__*/React.createElement("header", {
      style: {
        background: "var(--gradient-warm, linear-gradient(135deg, var(--coral-50), var(--pastel-lilac)))",
        padding: "clamp(48px,7vw,96px) 0 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("a", {
      href: "../website/index.html#projetos",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 600,
        color: "var(--color-primary)",
        textDecoration: "none",
        marginBottom: 28
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        transform: "rotate(180deg)",
        display: "inline-flex"
      }
    }, /*#__PURE__*/React.createElement(Icons.ArrowRight, {
      size: 16
    })), " voltar aos projetos"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        marginBottom: 18
      }
    }, /*#__PURE__*/React.createElement(Tag, {
      tone: "primary"
    }, "Conversational design"), /*#__PURE__*/React.createElement(Tag, {
      tone: "neutral"
    }, "IA & UX Writing")), /*#__PURE__*/React.createElement("h1", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: "clamp(36px,6vw,72px)",
        lineHeight: 1.04,
        letterSpacing: "-0.025em",
        color: "var(--text-strong)",
        margin: "0 0 20px",
        maxWidth: "16ch"
      }
    }, /*#__PURE__*/React.createElement("em", {
      style: {
        fontStyle: "italic",
        color: "var(--color-primary)"
      }
    }, "Marty"), ", o chatbot de atendimento com IA"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: "clamp(16px,1.6vw,20px)",
        lineHeight: 1.55,
        color: "var(--text-muted)",
        maxWidth: "60ch",
        margin: 0
      }
    }, "Um chatbot para WhatsApp que combina IA, estrat\xE9gia conversacional e UX Writing para resolver d\xFAvidas de atendimento com rapidez \u2014 sem soar rob\xF3tico."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: "28px 56px",
        padding: "32px 0",
        marginTop: 36,
        borderTop: "1px solid var(--border)"
      }
    }, /*#__PURE__*/React.createElement(MetaItem, {
      k: "Fun\xE7\xE3o",
      v: "Product & Conversational Designer"
    }), /*#__PURE__*/React.createElement(MetaItem, {
      k: "Equipe",
      v: "CESAR"
    }), /*#__PURE__*/React.createElement(MetaItem, {
      k: "Ano",
      v: "2024"
    }), /*#__PURE__*/React.createElement(MetaItem, {
      k: "Plataforma",
      v: "WhatsApp \xB7 IA"
    }))), /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: "clamp(240px,34vw,440px)",
        borderRadius: "var(--radius-2xl) var(--radius-2xl) 0 0",
        overflow: "hidden",
        background: "linear-gradient(135deg, var(--pastel-coral), var(--pastel-lilac))",
        boxShadow: "var(--shadow-xl)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 16,
        padding: 24
      }
    }, ["Oi! Sou o Marty 🤖 Como posso ajudar?", "Quero a 2ª via do meu boleto", "Achei aqui! Te envio em PDF 📄", "Resolvido, valeu! 🙌"].map((m, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        alignSelf: i % 2 ? "flex-end" : "flex-start",
        maxWidth: 200,
        padding: "12px 16px",
        borderRadius: 16,
        background: i % 2 ? "var(--color-primary)" : "#fff",
        color: i % 2 ? "#fff" : "var(--ink-800)",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        boxShadow: "var(--shadow-sm)"
      }
    }, m)))))), /*#__PURE__*/React.createElement("main", {
      style: {
        padding: "clamp(48px,7vw,96px) 0 0"
      }
    }, /*#__PURE__*/React.createElement(Block, {
      eyebrow: "o desafio",
      title: "Atendimento r\xE1pido, sem perder o tom humano."
    }, /*#__PURE__*/React.createElement("p", {
      style: para
    }, "Filas de atendimento longas e respostas gen\xE9ricas frustravam os usu\xE1rios. O desafio era usar IA para resolver as d\xFAvidas mais comuns instantaneamente \u2014 mantendo uma conversa que soasse pr\xF3xima e confi\xE1vel."), /*#__PURE__*/React.createElement("p", {
      style: para
    }, "Meu papel foi desenhar a personalidade do Marty, a \xE1rvore de inten\xE7\xF5es e a escrita de cada microc\xF3pia \u2014 definindo quando a IA responde e quando o atendimento passa para uma pessoa.")), /*#__PURE__*/React.createElement("section", {
      style: {
        ...narrow,
        marginBottom: 64
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 16
      }
    }, [["68%", "dúvidas resolvidas pela IA"], ["~30s", "tempo médio de resposta"], ["4.6/5", "satisfação no atendimento"]].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
      key: l,
      style: {
        background: "var(--color-surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "22px 20px",
        boxShadow: "var(--shadow-xs)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: 38,
        color: "var(--color-primary)",
        lineHeight: 1
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: 13.5,
        color: "var(--text-muted)",
        marginTop: 8
      }
    }, l))))), /*#__PURE__*/React.createElement(Block, {
      eyebrow: "processo",
      title: "Da inten\xE7\xE3o \xE0 resposta certa."
    }, /*#__PURE__*/React.createElement("p", {
      style: para
    }, "Analisei os tickets de atendimento para mapear as inten\xE7\xF5es mais frequentes, desenhei a \xE1rvore conversacional e defini os pontos de handoff para o time humano. Cada resposta da IA foi calibrada com UX Writing para ser clara, breve e emp\xE1tica.")), /*#__PURE__*/React.createElement("section", {
      style: {
        ...wrap,
        marginBottom: 72
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
        gap: 16
      }
    }, [["var(--pastel-coral)", "Intenções"], ["var(--pastel-peri)", "Fluxo de IA"], ["var(--pastel-butter)", "Handoff humano"]].map(([bg, label], i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        aspectRatio: "3/4",
        borderRadius: "var(--radius-xl)",
        background: bg,
        boxShadow: "var(--shadow-sm)",
        display: "flex",
        alignItems: "flex-end",
        padding: 18
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "var(--ink-800)"
      }
    }, String(i + 1).padStart(2, "0"), " \xB7 ", label)))))), /*#__PURE__*/React.createElement("section", {
      style: {
        padding: "0 0 var(--section-y)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        marginBottom: 28
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      align: "center"
    }, "pr\xF3ximo projeto")), /*#__PURE__*/React.createElement(ProjectCard, {
      category: "Conversational design",
      title: "Mai, do AprendiZAP Encceja",
      reverse: true,
      href: "../case-study/index.html",
      description: "Assistente virtual no WhatsApp para apoiar estudantes na prepara\xE7\xE3o para a prova do Encceja.",
      cta: "Ver projeto",
      accent: "primary",
      media: /*#__PURE__*/React.createElement("div", {
        style: {
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg,var(--pastel-mint),var(--pastel-sky))",
          borderRadius: "inherit"
        }
      })
    }))));
  }
  ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(MartyPage, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/case-study-marty/Marty.jsx", error: String((e && e.message) || e) }); }

// ui_kits/case-study/CaseStudy.jsx
try { (() => {
/* Case-study / project detail page — composed from DS components.
   Guarded IIFE: inert when bundled into _ds_bundle.js; mounts only on
   its own page after window.__MOUNT_CASESTUDY is set. */
(function () {
  if (!window.__MOUNT_CASESTUDY || window.__caseStudyMounted) return;
  window.__caseStudyMounted = true;
  const DS = window.DesignSystem_c55586;
  const {
    NavBar,
    Button,
    IconButton,
    Tag,
    Badge,
    Eyebrow,
    SectionHeader,
    ProjectCard
  } = DS;
  const Icons = window.Icons;
  const wrap = {
    maxWidth: "var(--container)",
    margin: "0 auto",
    padding: "0 var(--gutter)"
  };
  const narrow = {
    maxWidth: 760,
    margin: "0 auto",
    padding: "0 var(--gutter)"
  };
  function MetaItem({
    k,
    v
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 10.5,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "var(--text-muted)"
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: 15,
        fontWeight: 600,
        color: "var(--text-strong)"
      }
    }, v));
  }
  function Block({
    eyebrow,
    title,
    children
  }) {
    return /*#__PURE__*/React.createElement("section", {
      style: {
        ...narrow,
        marginBottom: 64
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 18
      }
    }, eyebrow ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      tone: "primary"
    }, eyebrow)) : null, title ? /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: "var(--text-2xl)",
        lineHeight: 1.12,
        letterSpacing: "-0.02em",
        color: "var(--text-strong)",
        margin: 0
      }
    }, title) : null), children);
  }
  const para = {
    fontFamily: "var(--font-sans)",
    fontSize: "var(--text-lg)",
    lineHeight: 1.65,
    color: "var(--text-body)",
    margin: "0 0 18px"
  };
  function CaseStudyPage() {
    const nav = [{
      label: "home",
      href: "../website/index.html"
    }, {
      label: "projetos",
      href: "#"
    }, {
      label: "publicações",
      href: "#"
    }, {
      label: "sobre",
      href: "#"
    }];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: "var(--color-bg)",
        overflowX: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "sticky",
        top: 14,
        zIndex: 50,
        ...wrap,
        paddingTop: 14
      }
    }, /*#__PURE__*/React.createElement(NavBar, {
      showBrand: false,
      centered: true,
      floating: true,
      links: [...nav, {
        label: "contato",
        href: "#contato"
      }]
    })), /*#__PURE__*/React.createElement("header", {
      style: {
        background: "var(--gradient-cool)",
        padding: "clamp(48px,7vw,96px) 0 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("a", {
      href: "../website/index.html",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 600,
        color: "var(--color-primary)",
        textDecoration: "none",
        marginBottom: 28
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        transform: "rotate(180deg)",
        display: "inline-flex"
      }
    }, /*#__PURE__*/React.createElement(Icons.ArrowRight, {
      size: 16
    })), " voltar aos projetos"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        marginBottom: 18
      }
    }, /*#__PURE__*/React.createElement(Tag, {
      tone: "primary"
    }, "Conversational design"), /*#__PURE__*/React.createElement(Tag, {
      tone: "neutral"
    }, "UX Writing")), /*#__PURE__*/React.createElement("h1", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: "clamp(36px,6vw,72px)",
        lineHeight: 1.04,
        letterSpacing: "-0.025em",
        color: "var(--text-strong)",
        margin: "0 0 20px",
        maxWidth: "16ch"
      }
    }, "Mai, o assistente do ", /*#__PURE__*/React.createElement("em", {
      style: {
        fontStyle: "italic",
        color: "var(--color-primary)"
      }
    }, "AprendiZAP"), " Encceja"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: "clamp(16px,1.6vw,20px)",
        lineHeight: 1.55,
        color: "var(--text-muted)",
        maxWidth: "60ch",
        margin: 0
      }
    }, "Um assistente virtual no WhatsApp que apoia milhares de estudantes na prepara\xE7\xE3o para a prova do Encceja \u2014 com linguagem acolhedora e fluxos que reduzem a ansiedade."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: "28px 56px",
        padding: "32px 0",
        marginTop: 36,
        borderTop: "1px solid var(--border)"
      }
    }, /*#__PURE__*/React.createElement(MetaItem, {
      k: "Fun\xE7\xE3o",
      v: "Product & Conversational Designer"
    }), /*#__PURE__*/React.createElement(MetaItem, {
      k: "Equipe",
      v: "CESAR School"
    }), /*#__PURE__*/React.createElement(MetaItem, {
      k: "Ano",
      v: "2024"
    }), /*#__PURE__*/React.createElement(MetaItem, {
      k: "Plataforma",
      v: "WhatsApp"
    }))), /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: "clamp(240px,34vw,440px)",
        borderRadius: "var(--radius-2xl) var(--radius-2xl) 0 0",
        overflow: "hidden",
        background: "linear-gradient(135deg, var(--pastel-mint), var(--pastel-sky))",
        boxShadow: "var(--shadow-xl)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 16,
        padding: 24
      }
    }, ["Olá! 👋 Bora estudar para o Encceja?", "Quero treinar redação ✍️", "Boa! Te mando um tema agora.", "Pronta quando você estiver 💚"].map((m, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        alignSelf: i % 2 ? "flex-end" : "flex-start",
        maxWidth: 200,
        padding: "12px 16px",
        borderRadius: 16,
        background: i % 2 ? "var(--color-primary)" : "#fff",
        color: i % 2 ? "#fff" : "var(--ink-800)",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        boxShadow: "var(--shadow-sm)"
      }
    }, m)))))), /*#__PURE__*/React.createElement("main", {
      style: {
        padding: "clamp(48px,7vw,96px) 0 0"
      }
    }, /*#__PURE__*/React.createElement(Block, {
      eyebrow: "o desafio",
      title: "Estudar sozinho \xE9 solit\xE1rio \u2014 e ansioso."
    }, /*#__PURE__*/React.createElement("p", {
      style: para
    }, "Estudantes do Encceja muitas vezes retomam os estudos depois de anos fora da escola. Faltava um espa\xE7o de apoio cont\xEDnuo, na ferramenta que eles j\xE1 usam todos os dias: o WhatsApp."), /*#__PURE__*/React.createElement("p", {
      style: para
    }, "Meu papel foi desenhar a personalidade, os fluxos conversacionais e a escrita do Mai \u2014 equilibrando acolhimento e objetividade.")), /*#__PURE__*/React.createElement("section", {
      style: {
        ...narrow,
        marginBottom: 64
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 16
      }
    }, [["+12k", "estudantes alcançados"], ["3", "fluxos conversacionais"], ["92%", "mensagens compreendidas"]].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
      key: l,
      style: {
        background: "var(--color-surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "22px 20px",
        boxShadow: "var(--shadow-xs)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: 38,
        color: "var(--color-primary)",
        lineHeight: 1
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: 13.5,
        color: "var(--text-muted)",
        marginTop: 8
      }
    }, l))))), /*#__PURE__*/React.createElement(Block, {
      eyebrow: "processo",
      title: "Da pesquisa \xE0 conversa."
    }, /*#__PURE__*/React.createElement("p", {
      style: para
    }, "Mapeei d\xFAvidas reais em entrevistas, organizei a \xE1rvore de decis\xE3o e prototipei os di\xE1logos em alta fidelidade antes de implementar \u2014 testando cada microc\xF3pia com usu\xE1rios.")), /*#__PURE__*/React.createElement("section", {
      style: {
        ...wrap,
        marginBottom: 72
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
        gap: 16
      }
    }, ["var(--pastel-peri)", "var(--pastel-coral)", "var(--pastel-butter)"].map((bg, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        aspectRatio: "3/4",
        borderRadius: "var(--radius-xl)",
        background: bg,
        boxShadow: "var(--shadow-sm)",
        display: "flex",
        alignItems: "flex-end",
        padding: 18
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "var(--ink-800)"
      }
    }, "Fluxo ", String(i + 1).padStart(2, "0"))))))), /*#__PURE__*/React.createElement("section", {
      style: {
        padding: "0 0 var(--section-y)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        marginBottom: 28
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      align: "center"
    }, "pr\xF3ximo projeto")), /*#__PURE__*/React.createElement(ProjectCard, {
      category: "Conversational design",
      title: "Marty",
      reverse: true,
      href: "../case-study-marty/index.html",
      description: "Chatbot para WhatsApp com IA, estrat\xE9gia conversacional e UX Writing para fluxos de atendimento.",
      cta: "Ver projeto",
      accent: "accent",
      media: /*#__PURE__*/React.createElement("div", {
        style: {
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg,var(--pastel-coral),var(--pastel-lilac))",
          borderRadius: "inherit"
        }
      })
    }))));
  }
  ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(CaseStudyPage, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/case-study/CaseStudy.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Portfolio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Portfolio website — calm, editorial build (close to amandagomes.design)
   with restrained motion: a few twinkling sparkles, gentle float and
   soft scroll-reveals. Guarded IIFE so it stays inert inside
   _ds_bundle.js and mounts only on its own page. */
(function () {
  if (!window.__MOUNT_PORTFOLIO || window.__portfolioMounted) return;
  window.__portfolioMounted = true;
  const DS = window.DesignSystem_c55586;
  const {
    NavBar,
    Button,
    IconButton,
    Tag,
    Badge,
    Eyebrow,
    SectionHeader,
    ProjectCard,
    PublicationItem,
    ApproachCard,
    Avatar,
    LangSwitch,
    Sparkle
  } = DS;
  const Icons = window.Icons;
  const PORTRAIT = "https://amandagomes.design/assets/amanda-gomes.jpg";
  const PORTRAIT2 = "https://amandagomes.design/assets/amandaprofile2.webp";
  const APPROACH_SURF = ["var(--pastel-sky)", "var(--pastel-peri)", "var(--pastel-coral)"];
  const APPROACH_ILLO = ["Research", "Strategy", "Interface"];
  const wrap = {
    maxWidth: "var(--container)",
    margin: "0 auto",
    padding: "0 var(--gutter)"
  };

  /* ---- soft scroll reveal (robust: rAF/scroll based, no IO dependency) ---- */
  function useReveal() {
    React.useEffect(() => {
      const els = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
      const check = () => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        for (let i = els.length - 1; i >= 0; i--) {
          const el = els[i];
          if (el.getBoundingClientRect().top < vh * 0.92) {
            el.classList.add("is-in");
            els.splice(i, 1);
          }
        }
      };
      check();
      window.addEventListener("scroll", check, {
        passive: true
      });
      window.addEventListener("resize", check);
      const id = setInterval(check, 250);
      setTimeout(() => clearInterval(id), 4000);
      return () => {
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
        clearInterval(id);
      };
    }, []);
  }
  const reveal = (delay = 0, scale = false) => ({
    className: scale ? "ds-reveal-scale" : "ds-reveal",
    "data-reveal": true,
    style: {
      transitionDelay: `${delay}s`
    }
  });

  /* ---- decorative sparkle, absolutely placed (used sparingly) ---- */
  function Star({
    x,
    y,
    size,
    color,
    delay
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 1
      }
    }, /*#__PURE__*/React.createElement(Sparkle, {
      size: size,
      color: color || "var(--color-accent)",
      delay: delay || 0
    }));
  }

  /* ---- soft WhatsApp chat mock used as project media ---- */
  function ChatMock({
    accent
  }) {
    const b = (side, w, bg, color) => ({
      alignSelf: side === "r" ? "flex-end" : "flex-start",
      maxWidth: w,
      padding: "9px 12px",
      borderRadius: 14,
      background: bg,
      color: color || "var(--ink-800)",
      fontFamily: "var(--font-sans)",
      fontSize: 11.5,
      lineHeight: 1.35,
      boxShadow: "var(--shadow-xs)"
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: "100%",
        height: "100%",
        background: "var(--pastel-mint)",
        borderRadius: "inherit",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: 18,
        justifyContent: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: b("l", "82%", "#fff")
    }, "Ol\xE1! \uD83D\uDC4B Posso te ajudar a estudar para o Encceja?"), /*#__PURE__*/React.createElement("div", {
      style: b("r", "70%", accent || "var(--color-primary)", "#fff")
    }, "Quero revisar matem\xE1tica hoje"), /*#__PURE__*/React.createElement("div", {
      style: b("l", "86%", "#fff")
    }, "Perfeito. Vamos come\xE7ar com fra\xE7\xF5es \u2014 pode ser?"), /*#__PURE__*/React.createElement("div", {
      style: b("r", "50%", accent || "var(--color-primary)", "#fff")
    }, "Pode sim \u2705"));
  }
  function PortfolioApp() {
    const [lang, setLang] = React.useState("pt");
    const t = window.SITE[lang];
    useReveal();
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: "var(--color-bg)",
        overflowX: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "sticky",
        top: 14,
        zIndex: 50,
        ...wrap,
        paddingTop: 14
      }
    }, /*#__PURE__*/React.createElement(NavBar, {
      showBrand: false,
      centered: true,
      floating: true,
      activeHref: "#home",
      links: [...t.nav, {
        label: t.contact,
        href: "#contato"
      }]
    })), /*#__PURE__*/React.createElement("header", {
      id: "home",
      style: {
        position: "relative",
        padding: "clamp(52px,8vw,112px) 0 clamp(44px,6vw,88px)",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      "aria-hidden": "true",
      style: {
        position: "absolute",
        inset: 0,
        background: "var(--gradient-brand)",
        zIndex: 0
      }
    }), /*#__PURE__*/React.createElement(Star, {
      x: "12%",
      y: "24%",
      size: 26,
      delay: 0
    }), /*#__PURE__*/React.createElement(Star, {
      x: "84%",
      y: "30%",
      size: 20,
      color: "var(--color-primary)",
      delay: 0.8
    }), /*#__PURE__*/React.createElement(Star, {
      x: "78%",
      y: "68%",
      size: 16,
      delay: 1.3
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        ...wrap,
        position: "relative",
        zIndex: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 24
      }
    }, /*#__PURE__*/React.createElement("div", _extends({
      className: "ds-anim-float"
    }, reveal(0, true), {
      style: {
        ...reveal(0, true).style,
        position: "relative"
      }
    }), /*#__PURE__*/React.createElement(Avatar, {
      src: PORTRAIT,
      alt: "Amanda Gomes",
      size: 104
    })), /*#__PURE__*/React.createElement("div", reveal(0.08), /*#__PURE__*/React.createElement(Eyebrow, {
      align: "center"
    }, t.hero.eyebrow)), /*#__PURE__*/React.createElement("h1", _extends({}, reveal(0.16), {
      style: {
        ...reveal(0.16).style,
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: "clamp(34px,5.6vw,68px)",
        lineHeight: 1.04,
        letterSpacing: "-0.025em",
        color: "var(--text-strong)",
        maxWidth: "16ch",
        margin: 0
      }
    }), t.hero.pre, " ", /*#__PURE__*/React.createElement("em", {
      style: {
        fontStyle: "italic",
        color: "var(--color-primary)"
      }
    }, t.hero.name), " ", t.hero.mid, " ", /*#__PURE__*/React.createElement("em", {
      style: {
        fontStyle: "italic",
        color: "var(--color-accent)"
      }
    }, t.hero.role)), /*#__PURE__*/React.createElement("p", _extends({}, reveal(0.24), {
      style: {
        ...reveal(0.24).style,
        fontFamily: "var(--font-sans)",
        fontSize: "clamp(15px,1.4vw,18px)",
        lineHeight: 1.6,
        color: "var(--text-muted)",
        maxWidth: "58ch",
        margin: 0
      }
    }), t.hero.lede), /*#__PURE__*/React.createElement("div", _extends({}, reveal(0.32), {
      style: {
        ...reveal(0.32).style,
        display: "flex",
        gap: 12,
        flexWrap: "wrap",
        justifyContent: "center"
      }
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "lg",
      iconRight: /*#__PURE__*/React.createElement(Icons.ArrowRight, {
        size: 19
      })
    }, t.projects.more), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "lg",
      href: "#contato"
    }, t.contact)), /*#__PURE__*/React.createElement("a", {
      href: "#approach",
      className: "ds-anim-bob",
      style: {
        marginTop: 8,
        display: "inline-flex"
      }
    }, /*#__PURE__*/React.createElement(IconButton, {
      label: "Scroll down",
      variant: "outline"
    }, /*#__PURE__*/React.createElement(Icons.ArrowDown, {
      size: 18
    }))))), /*#__PURE__*/React.createElement("section", {
      style: {
        background: "var(--pastel-peri)",
        padding: "26px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        ...wrap,
        display: "flex",
        flexWrap: "wrap",
        gap: "14px 22px",
        justifyContent: "center",
        alignItems: "center"
      }
    }, t.skills.map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: s
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 12.5,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "var(--ink-800)"
      }
    }, s), i < t.skills.length - 1 ? /*#__PURE__*/React.createElement(Sparkle, {
      size: 12,
      color: "var(--color-accent)",
      twinkle: false
    }) : null)))), /*#__PURE__*/React.createElement("section", {
      id: "approach",
      style: {
        padding: "var(--section-y) 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("div", _extends({}, reveal(), {
      style: {
        ...reveal().style,
        textAlign: "center",
        marginBottom: 48,
        position: "relative",
        display: "inline-block",
        width: "100%"
      }
    }), /*#__PURE__*/React.createElement(SectionHeader, {
      eyebrow: t.approach.eyebrow,
      title: t.approach.title
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: 18
      }
    }, t.approach.steps.map((s, i) => {
      const Illo = window.Illustrations[APPROACH_ILLO[i]];
      return /*#__PURE__*/React.createElement("div", _extends({
        key: i
      }, reveal(i * 0.12, true), {
        style: {
          ...reveal(i * 0.12, true).style,
          height: "100%"
        }
      }), /*#__PURE__*/React.createElement(ApproachCard, {
        index: i + 1,
        surface: APPROACH_SURF[i],
        illustration: /*#__PURE__*/React.createElement(Illo, null),
        title: s.t,
        description: s.d
      }));
    })))), /*#__PURE__*/React.createElement("section", {
      id: "projetos",
      style: {
        padding: "var(--section-y-sm) 0 var(--section-y)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, /*#__PURE__*/React.createElement("div", _extends({}, reveal(), {
      style: {
        ...reveal().style,
        textAlign: "center",
        marginBottom: 48
      }
    }), /*#__PURE__*/React.createElement(SectionHeader, {
      eyebrow: t.projects.eyebrow,
      title: t.projects.title,
      intro: t.projects.intro
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 22
      }
    }, t.projects.items.map((p, i) => /*#__PURE__*/React.createElement("div", _extends({
      key: i
    }, reveal(i * 0.1), {
      style: reveal(i * 0.1).style
    }), /*#__PURE__*/React.createElement(ProjectCard, {
      category: p.cat,
      title: p.t,
      description: p.d,
      cta: t.projects.cta,
      reverse: i % 2 === 1,
      href: p.t.indexOf("Marty") === 0 ? "../case-study-marty/index.html" : "../case-study/index.html",
      accent: i % 2 === 1 ? "accent" : "primary",
      media: /*#__PURE__*/React.createElement(ChatMock, {
        accent: i % 2 === 1 ? "var(--color-accent)" : "var(--color-primary)"
      })
    })))), /*#__PURE__*/React.createElement("div", _extends({}, reveal(), {
      style: {
        ...reveal().style,
        display: "flex",
        justifyContent: "center",
        marginTop: 40
      }
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      size: "lg",
      iconRight: /*#__PURE__*/React.createElement(Icons.ArrowRight, {
        size: 19
      })
    }, t.projects.more)))), /*#__PURE__*/React.createElement("section", {
      id: "publicacoes",
      style: {
        padding: "var(--section-y) 0",
        background: "var(--paper-warm)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        ...wrap,
        maxWidth: 960
      }
    }, /*#__PURE__*/React.createElement("div", _extends({}, reveal(), {
      style: {
        ...reveal().style,
        textAlign: "center",
        marginBottom: 30
      }
    }), /*#__PURE__*/React.createElement(SectionHeader, {
      eyebrow: t.pubs.eyebrow,
      title: t.pubs.title,
      eyebrowTone: "primary"
    })), t.pubs.items.map((p, i) => /*#__PURE__*/React.createElement("div", _extends({
      key: i
    }, reveal(i * 0.08), {
      style: reveal(i * 0.08).style
    }), /*#__PURE__*/React.createElement(PublicationItem, {
      venue: p.venue,
      title: p.t,
      abstract: p.d,
      cta: t.pubs.cta
    }))), /*#__PURE__*/React.createElement("div", _extends({}, reveal(), {
      style: {
        ...reveal().style,
        borderTop: "1px solid var(--border)",
        display: "flex",
        justifyContent: "center",
        paddingTop: 32
      }
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      iconRight: /*#__PURE__*/React.createElement(Icons.ArrowRight, {
        size: 17
      })
    }, t.pubs.more)))), /*#__PURE__*/React.createElement("section", {
      id: "sobre",
      style: {
        padding: "var(--section-y-sm) 0 var(--section-y)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        ...wrap,
        display: "grid",
        gridTemplateColumns: "minmax(0,0.85fr) minmax(0,1.15fr)",
        gap: "clamp(28px,5vw,72px)",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("div", _extends({}, reveal(0, true), {
      style: {
        ...reveal(0, true).style,
        position: "relative"
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "ds-anim-float",
      style: {
        borderRadius: "var(--radius-2xl)",
        overflow: "hidden",
        boxShadow: "var(--shadow-lg)",
        aspectRatio: "4/5"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: PORTRAIT2,
      alt: "Amanda Gomes",
      style: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block"
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        left: -14,
        bottom: 22,
        zIndex: 2
      }
    }, /*#__PURE__*/React.createElement(Sparkle, {
      size: 26,
      color: "var(--color-accent)"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 20
      }
    }, /*#__PURE__*/React.createElement("div", _extends({}, reveal(0.05), {
      style: reveal(0.05).style
    }), /*#__PURE__*/React.createElement(SectionHeader, {
      align: "start",
      eyebrow: t.about.eyebrow,
      title: t.about.title
    })), /*#__PURE__*/React.createElement("p", _extends({}, reveal(0.12), {
      style: {
        ...reveal(0.12).style,
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-lg)",
        lineHeight: 1.6,
        color: "var(--text-body)",
        margin: 0
      }
    }), t.about.body), /*#__PURE__*/React.createElement("div", _extends({}, reveal(0.18), {
      style: {
        ...reveal(0.18).style,
        display: "flex",
        flexWrap: "wrap",
        gap: 10
      }
    }), t.about.tags.map(tag => /*#__PURE__*/React.createElement(Tag, {
      key: tag,
      tone: "primary",
      mono: false
    }, tag))), /*#__PURE__*/React.createElement("div", _extends({}, reveal(0.24), {
      style: reveal(0.24).style
    }), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      iconRight: /*#__PURE__*/React.createElement(Icons.ArrowRight, {
        size: 17
      })
    }, t.about.cta))))), /*#__PURE__*/React.createElement("footer", {
      id: "contato",
      "data-surface": "ink",
      style: {
        background: "var(--color-bg)",
        color: "var(--text-body)",
        padding: "var(--section-y) 0 36px",
        overflow: "hidden",
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Star, {
      x: "86%",
      y: "18%",
      size: 22,
      color: "var(--blue-400)",
      delay: 0.5
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        ...wrap,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 26
      }
    }, /*#__PURE__*/React.createElement("div", _extends({}, reveal(), {
      style: {
        ...reveal().style,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 26
      }
    }), /*#__PURE__*/React.createElement(Eyebrow, {
      align: "center",
      tone: "accent"
    }, t.footer.eyebrow), /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 500,
        fontSize: "clamp(32px,5vw,60px)",
        lineHeight: 1.05,
        letterSpacing: "-0.02em",
        color: "#fff",
        margin: 0
      }
    }, t.footer.title), /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      size: "lg",
      iconLeft: /*#__PURE__*/React.createElement(Icons.Mail, {
        size: 19
      }),
      href: "mailto:contato@amandagomes.design"
    }, t.footer.cta), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 12,
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement(IconButton, {
      label: "LinkedIn",
      variant: "outline",
      href: "#"
    }, /*#__PURE__*/React.createElement(Icons.Linkedin, {
      size: 18
    })), /*#__PURE__*/React.createElement(IconButton, {
      label: "Behance",
      variant: "outline",
      href: "#"
    }, /*#__PURE__*/React.createElement(Icons.Behance, {
      size: 18
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        marginTop: 40,
        paddingTop: 24,
        borderTop: "1px solid var(--border)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        color: "var(--text-muted)"
      }
    }, t.footer.rights), /*#__PURE__*/React.createElement(LangSwitch, {
      value: lang,
      onChange: setLang
    })))));
  }
  ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(PortfolioApp, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Portfolio.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
/* Bilingual content for the portfolio UI kit. window.SITE.[pt|en] */
window.SITE = {
  pt: {
    nav: [{
      label: "home",
      href: "#home"
    }, {
      label: "projetos",
      href: "#projetos"
    }, {
      label: "publicações",
      href: "#publicacoes"
    }, {
      label: "sobre",
      href: "#sobre"
    }],
    contact: "contato",
    hero: {
      eyebrow: "product designer",
      pre: "Olá, eu me chamo",
      name: "Amanda Gomes",
      mid: "e sou",
      role: "designer de produtos digitais.",
      lede: "Product Designer com experiência em produtos digitais para web, mobile e chatbots, em projetos de energia, financeiro e aeroespacial. Pesquiso acessibilidade digital em chatbots no mestrado."
    },
    approach: {
      eyebrow: "como eu trabalho",
      title: "Como eu transformo ideias em produtos.",
      steps: [{
        t: "Pesquisa",
        d: "Investigo necessidades, comportamentos e contexto para separar sintomas de problemas reais."
      }, {
        t: "Estratégia",
        d: "Conecto descobertas, objetivos de negócio e prioridades para definir caminhos viáveis de produto."
      }, {
        t: "Interface",
        d: "Desenho fluxos e telas que tornam decisões complexas mais simples, úteis e agradáveis."
      }]
    },
    projects: {
      eyebrow: "uma pequena amostra",
      title: "Projetos que merecem aparecer.",
      intro: "Projetos de produto, design conversacional e experiência do usuário.",
      cta: "Ver projeto",
      more: "Ver mais projetos",
      items: [{
        cat: "Conversational design",
        t: "Mai, do AprendiZAP Encceja",
        d: "Assistente virtual no WhatsApp para apoiar estudantes na preparação para a prova do Encceja."
      }, {
        cat: "Conversational design",
        t: "Marty",
        d: "Chatbot para WhatsApp com IA, estratégia conversacional e UX Writing para fluxos de atendimento."
      }]
    },
    skills: ["Design de Produto", "Websites", "Pesquisa", "UX Writing", "Design Systems", "Storytelling"],
    pubs: {
      eyebrow: "publicações",
      title: "Pesquisa, design e tecnologia em diálogo.",
      cta: "Ler publicação",
      more: "Ver todas as publicações",
      items: [{
        venue: "CIDI 2025 · Blucher",
        t: "Cartografias de resistência: mapeamento de iniciativas decoloniais digitais no Brasil",
        d: "Artigo sobre iniciativas brasileiras que utilizam tecnologias digitais como forma de resistência às estruturas coloniais, com o Design da Informação como ferramenta de mapeamento."
      }]
    },
    about: {
      eyebrow: "por trás da tela",
      title: "Um pouco sobre mim.",
      body: "Sou Product Designer no CESAR, criando produtos digitais para web, mobile e chatbots. Minha prática combina pesquisa, estratégia e prototipação para transformar contextos complexos em experiências mais claras.",
      tags: ["Product Designer @ CESAR", "MSc @ UFPE"],
      cta: "Ver currículo completo"
    },
    footer: {
      eyebrow: "contato",
      title: "Vamos trabalhar juntos?",
      cta: "Enviar email",
      rights: "© 2026 by Amanda Gomes."
    }
  },
  en: {
    nav: [{
      label: "home",
      href: "#home"
    }, {
      label: "projects",
      href: "#projetos"
    }, {
      label: "publications",
      href: "#publicacoes"
    }, {
      label: "about",
      href: "#sobre"
    }],
    contact: "contact",
    hero: {
      eyebrow: "product designer",
      pre: "Hi, I'm",
      name: "Amanda Gomes",
      mid: "a",
      role: "digital product designer.",
      lede: "Product Designer experienced in web, mobile and chatbot products across energy, finance and aerospace. Researching digital accessibility in chatbots in my master's degree."
    },
    approach: {
      eyebrow: "how I work",
      title: "How I turn ideas into products.",
      steps: [{
        t: "Research",
        d: "I investigate needs, behaviors and context to separate surface symptoms from real problems."
      }, {
        t: "Strategy",
        d: "I connect findings, business goals and priorities to define viable product directions."
      }, {
        t: "Interface",
        d: "I design flows and screens that make complex decisions simpler, useful and pleasant."
      }]
    },
    projects: {
      eyebrow: "a small sample",
      title: "Projects worth showing.",
      intro: "Product design, conversational design and user-experience projects.",
      cta: "View project",
      more: "See more projects",
      items: [{
        cat: "Conversational design",
        t: "Mai, from AprendiZAP Encceja",
        d: "A WhatsApp virtual assistant that supports students preparing for the Encceja exam."
      }, {
        cat: "Conversational design",
        t: "Marty",
        d: "An AI WhatsApp chatbot with conversational strategy and UX writing for support flows."
      }]
    },
    skills: ["Product Design", "Websites", "Research", "UX Writing", "Design Systems", "Storytelling"],
    pubs: {
      eyebrow: "publications",
      title: "Research, design and technology in dialogue.",
      cta: "Read publication",
      more: "See all publications",
      items: [{
        venue: "CIDI 2025 · Blucher",
        t: "Cartographies of resistance: mapping digital decolonial initiatives in Brazil",
        d: "An article about Brazilian initiatives that use digital technologies as resistance to colonial structures, with Information Design as a mapping tool."
      }]
    },
    about: {
      eyebrow: "behind the screen",
      title: "A little about me.",
      body: "I'm a Product Designer at CESAR, building digital products for web, mobile and chatbots. My practice combines research, strategy and prototyping to turn complex contexts into clearer experiences.",
      tags: ["Product Designer @ CESAR", "MSc student @ UFPE"],
      cta: "See full resume"
    },
    footer: {
      eyebrow: "contact",
      title: "Shall we work together?",
      cta: "Send email",
      rights: "© 2026 by Amanda Gomes."
    }
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

// ui_kits/website/icons.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Shared inline icons (Lucide-style, 1.75 stroke) -> window.Icons */
(function () {
  const I = ({
    d,
    size = 20,
    sw = 1.75
  }) => /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: sw,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, d);
  window.Icons = {
    ArrowDown: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
      d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
        d: "M12 5v14"
      }), /*#__PURE__*/React.createElement("path", {
        d: "m6 13 6 6 6-6"
      }))
    })),
    ArrowRight: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
      d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
        d: "M5 12h14"
      }), /*#__PURE__*/React.createElement("path", {
        d: "m13 6 6 6-6 6"
      }))
    })),
    ArrowUpRight: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
      d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
        d: "M7 17 17 7"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M7 7h10v10"
      }))
    })),
    Search: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
      d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
        cx: "11",
        cy: "11",
        r: "7"
      }), /*#__PURE__*/React.createElement("path", {
        d: "m21 21-4.3-4.3"
      }))
    })),
    Strategy: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
      d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
        d: "M4 18 9 11l4 3 6-8"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "11",
        r: "1.5"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "13",
        cy: "14",
        r: "1.5"
      }))
    })),
    Layout: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
      d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "4",
        width: "18",
        height: "16",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 9h18M9 9v11"
      }))
    })),
    Mail: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
      d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "5",
        width: "18",
        height: "14",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "m3 7 9 6 9-6"
      }))
    })),
    Linkedin: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
      d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
        d: "M16 8a6 6 0 0 1 6 6v6h-4v-6a2 2 0 0 0-4 0v6h-4v-10h4v1.5"
      }), /*#__PURE__*/React.createElement("rect", {
        x: "2",
        y: "9",
        width: "4",
        height: "11"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "4",
        cy: "4",
        r: "2"
      }))
    })),
    Behance: p => /*#__PURE__*/React.createElement(I, _extends({}, p, {
      sw: 1.6,
      d: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
        d: "M2 7h5.5a2.5 2.5 0 0 1 0 5H2zM2 12h6a2.5 2.5 0 0 1 0 5H2zM15 8h6"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M22 14.5a3 3 0 1 0-3 2.5 2.8 2.8 0 0 0 2.6-1.5M16 13.5a3 3 0 0 1 6 0z"
      }))
    }))
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/illustrations.jsx
try { (() => {
/* Themed, gently-animated illustrations for the "How I work" cards.
   Research = magnifier scanning a document; Strategy = a winding route
   with pulsing nodes and a swaying flag; Interface = a window where the
   cursor drifts over assembling blocks. -> window.Illustrations
   Keyframes are injected once; all motion is paused under reduced-motion. */
(function () {
  if (!document.getElementById("illo-keyframes")) {
    const s = document.createElement("style");
    s.id = "illo-keyframes";
    s.textContent = `
      @keyframes illo-scan   { 0%,100% { transform: translate(-5px,2px); } 50% { transform: translate(6px,-3px); } }
      @keyframes illo-spark  { 0%,100% { transform: scale(0.5) rotate(0deg); opacity:.35; } 50% { transform: scale(1) rotate(40deg); opacity:1; } }
      @keyframes illo-node   { 0%,100% { transform: scale(1); opacity:.85; } 50% { transform: scale(1.45); opacity:1; } }
      @keyframes illo-flag   { 0%,100% { transform: rotate(-6deg); } 50% { transform: rotate(7deg); } }
      @keyframes illo-dash   { to { stroke-dashoffset: -28; } }
      @keyframes illo-cursor { 0% { transform: translate(0,0); } 30% { transform: translate(9px,5px); } 45% { transform: translate(9px,5px) scale(.85); } 60% { transform: translate(9px,5px); } 100% { transform: translate(0,0); } }
      @keyframes illo-build  { 0%,100% { transform: scaleX(1); transform-origin: left; } 50% { transform: scaleX(.7); transform-origin: left; } }

      .illo svg { display:block; overflow:visible; }
      .illo .a-scan   { animation: illo-scan   3.6s ease-in-out infinite; transform-origin: center; }
      .illo .a-spark  { animation: illo-spark  2.4s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
      .illo .a-node   { animation: illo-node   2.6s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
      .illo .a-flag   { animation: illo-flag   2.8s ease-in-out infinite; transform-origin: bottom center; transform-box: fill-box; }
      .illo .a-dash   { animation: illo-dash   3s linear infinite; }
      .illo .a-cursor { animation: illo-cursor 3.4s ease-in-out infinite; transform-box: fill-box; }
      .illo .a-build  { animation: illo-build  3.4s ease-in-out infinite; }

      /* livelier when the parent card is hovered */
      .appr-illo[data-hover="true"] .a-scan   { animation-duration: 1.6s; }
      .appr-illo[data-hover="true"] .a-spark  { animation-duration: 1.1s; }
      .appr-illo[data-hover="true"] .a-node   { animation-duration: 1.2s; }
      .appr-illo[data-hover="true"] .a-flag   { animation-duration: 1.2s; }
      .appr-illo[data-hover="true"] .a-cursor { animation-duration: 1.6s; }
      .appr-illo[data-hover="true"] .a-dash   { animation-duration: 1.4s; }
      .appr-illo[data-hover="true"] .a-build  { animation-duration: 1.6s; }

      @media (prefers-reduced-motion: reduce) {
        .illo .a-scan, .illo .a-spark, .illo .a-node, .illo .a-flag,
        .illo .a-dash, .illo .a-cursor, .illo .a-build { animation: none !important; }
      }`;
    document.head.appendChild(s);
  }
  const INK = "var(--ink-900)";
  const BLUE = "var(--blue-600)";
  const CORAL = "var(--coral-500)";
  const Frame = ({
    size = 88,
    children
  }) => /*#__PURE__*/React.createElement("div", {
    className: "illo"
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 64 64",
    fill: "none"
  }, children));

  /* ---- Research: a document being scanned by a magnifier ---- */
  const Research = ({
    size
  }) => /*#__PURE__*/React.createElement(Frame, {
    size: size
  }, /*#__PURE__*/React.createElement("rect", {
    x: "13",
    y: "10",
    width: "30",
    height: "42",
    rx: "4",
    fill: "#fff",
    stroke: INK,
    strokeWidth: "2.2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "19",
    y1: "20",
    x2: "37",
    y2: "20",
    stroke: "var(--blue-300)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "19",
    y1: "27",
    x2: "33",
    y2: "27",
    stroke: "var(--blue-300)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "19",
    y1: "34",
    x2: "36",
    y2: "34",
    stroke: "var(--blue-300)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("g", {
    className: "a-scan"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "30",
    cy: "33",
    r: "11",
    fill: "rgba(255,255,255,0.55)",
    stroke: BLUE,
    strokeWidth: "3"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "38",
    y1: "41",
    x2: "47",
    y2: "50",
    stroke: BLUE,
    strokeWidth: "4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "30",
    cy: "33",
    r: "4.5",
    fill: CORAL,
    opacity: "0.9"
  })), /*#__PURE__*/React.createElement("path", {
    className: "a-spark",
    d: "M50 12 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 z",
    fill: CORAL
  }));

  /* ---- Strategy: a winding route, pulsing waypoints, a swaying flag ---- */
  const Strategy = ({
    size
  }) => /*#__PURE__*/React.createElement(Frame, {
    size: size
  }, /*#__PURE__*/React.createElement("path", {
    className: "a-dash",
    d: "M11 52 C 24 48, 18 33, 33 30 S 47 20, 52 13",
    stroke: INK,
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeDasharray: "2 6"
  }), /*#__PURE__*/React.createElement("circle", {
    className: "a-node",
    style: {
      animationDelay: "0s"
    },
    cx: "11",
    cy: "52",
    r: "3.4",
    fill: BLUE
  }), /*#__PURE__*/React.createElement("circle", {
    className: "a-node",
    style: {
      animationDelay: ".5s"
    },
    cx: "30",
    cy: "31",
    r: "3.4",
    fill: CORAL
  }), /*#__PURE__*/React.createElement("g", {
    className: "a-flag"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "52",
    y1: "30",
    x2: "52",
    y2: "11",
    stroke: INK,
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M52 12 L62 15 L52 19 Z",
    fill: CORAL
  })), /*#__PURE__*/React.createElement("circle", {
    cx: "52",
    cy: "30",
    r: "2.4",
    fill: INK
  }));

  /* ---- Interface: a window where the cursor drifts over assembling blocks ---- */
  const Interface = ({
    size
  }) => /*#__PURE__*/React.createElement(Frame, {
    size: size
  }, /*#__PURE__*/React.createElement("rect", {
    x: "8",
    y: "11",
    width: "48",
    height: "40",
    rx: "5",
    fill: "#fff",
    stroke: INK,
    strokeWidth: "2.2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    y1: "21",
    x2: "56",
    y2: "21",
    stroke: INK,
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "14",
    cy: "16",
    r: "1.7",
    fill: CORAL
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "16",
    r: "1.7",
    fill: "var(--blue-400)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "26",
    cy: "16",
    r: "1.7",
    fill: "var(--pastel-mint)",
    stroke: INK,
    strokeWidth: "0.6"
  }), /*#__PURE__*/React.createElement("rect", {
    className: "a-build",
    x: "14",
    y: "27",
    width: "13",
    height: "9",
    rx: "2",
    fill: "var(--pastel-peri)"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "31",
    y: "27",
    width: "18",
    height: "9",
    rx: "2",
    fill: "var(--pastel-sky)"
  }), /*#__PURE__*/React.createElement("rect", {
    className: "a-build",
    style: {
      animationDelay: ".6s"
    },
    x: "14",
    y: "40",
    width: "35",
    height: "6",
    rx: "2",
    fill: "var(--pastel-butter)"
  }), /*#__PURE__*/React.createElement("g", {
    className: "a-cursor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M34 30 L34 45 L38 41 L41 47 L43.5 46 L40.5 40 L46 40 Z",
    fill: INK,
    stroke: "#fff",
    strokeWidth: "1.4",
    strokeLinejoin: "round"
  })));
  window.Illustrations = {
    Research,
    Strategy,
    Interface
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/illustrations.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ApproachCard = __ds_scope.ApproachCard;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

__ds_ns.PublicationItem = __ds_scope.PublicationItem;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.LangSwitch = __ds_scope.LangSwitch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.MarqueeText = __ds_scope.MarqueeText;

__ds_ns.Sparkle = __ds_scope.Sparkle;

})();
