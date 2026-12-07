import { Link } from "react-router-dom";

const base =
  "inline-flex items-center gap-2 min-h-[48px] px-5 type-nav no-underline transition-colors duration-[var(--time-fast)] ease-[var(--ease-craft)] border";

const variants = {
  primary:
    "bg-accent text-on-accent border-accent hover:bg-accent-hover active:bg-accent-pressed",
  secondary:
    "bg-surface text-text border-[var(--color-control-outline)] hover:bg-surface-raised active:bg-selected",
};

export default function Button({
  to,
  href,
  onClick,
  variant = "primary",
  className = "",
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    const external = href.startsWith("http") || href.startsWith("mailto:");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
