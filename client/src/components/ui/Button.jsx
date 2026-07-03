import clsx from "clsx";

const variants = {
  primary: "bg-ink text-white hover:bg-slate-800",
  secondary: "border border-line bg-white text-ink hover:bg-slate-50",
  ghost: "text-muted hover:bg-slate-100 hover:text-ink"
};

export const Button = ({
  children,
  className,
  isLoading = false,
  type = "button",
  variant = "primary",
  ...props
}) => (
  <button
    className={clsx(
      "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
      variants[variant],
      className
    )}
    disabled={isLoading || props.disabled}
    type={type}
    {...props}
  >
    {isLoading ? "Please wait..." : children}
  </button>
);
