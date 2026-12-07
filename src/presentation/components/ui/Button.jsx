import { Link } from "react-router-dom";

/**
 * Button primitive. Renders a <Link> when given `to`, an <a> when given
 * `href`, otherwise a <button>. Variant is `primary` (accent fill) or
 * `secondary` (surface + control-outline border).
 *
 * @param {{
 *   variant?: "primary" | "secondary",
 *   to?: string,
 *   href?: string,
 *   onClick?: () => void,
 *   type?: "button" | "submit",
 *   className?: string,
 *   children: React.ReactNode,
 *   [key: string]: unknown,
 * }} props
 */
export default function Button({
  variant = "primary",
  to,
  href,
  onClick,
  type = "button",
  className = "",
  children,
  ...rest
}) {
  const base =
    "motion-safe-transition inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] px-5 type-nav no-underline";
  const variants = {
    primary:
      "bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-pressed",
    secondary:
      "border border-[var(--color-control-outline)] bg-surface text-text hover:bg-surface-raised active:bg-selected",
  };
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
