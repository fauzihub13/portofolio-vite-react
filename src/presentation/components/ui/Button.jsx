import { Link } from "react-router-dom";

/*
  Primary and secondary actions (design guide section 06).
  - min height 48px, inline padding 16–20px, icon gap 8px
  - primary: accent fill with on-accent label
  - secondary: transparent/surface with control-outline border
  Renders a <Link> for internal routes, an <a> for external/hash links,
  or a <button> when an on-click handler is given.
*/
export default function Button({
  variant = "primary",
  to,
  href,
  onClick,
  type = "button",
  external = false,
  className = "",
  children,
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center gap-2 min-h-12 px-5 rounded-[var(--radius-control)] type-nav no-underline transition-colors duration-[var(--time-fast)] ease-[var(--ease-out)]";

  const variants = {
    primary:
      "bg-accent text-on-accent border border-accent hover:bg-accent-hover hover:border-accent-hover active:bg-accent-pressed active:border-accent-pressed",
    secondary:
      "bg-surface text-text border border-accent hover:bg-surface-raised active:bg-selected",
  };

  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`;

  if (onClick) {
    return (
      <button type={type} className={classes} onClick={onClick} {...rest}>
        {children}
      </button>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
