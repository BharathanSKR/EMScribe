import Link from "next/link";

export type Crumb = { label: string; href?: string };

export function Header({ breadcrumb = [] }: { breadcrumb?: Crumb[] }) {
  return (
    <header className="flex h-15 items-center gap-3.5 bg-header px-7 whitespace-nowrap text-white">
      <Link href="/" className="flex h-11 items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-control bg-white text-navy">
          <svg {...iconProps} width={18} height={18} strokeWidth={2.6}>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <span className="text-[15px] font-semibold tracking-tight">EMScribe</span>
      </Link>

      <Link
        href="/"
        className="ml-3.5 flex h-11 items-center gap-2 rounded-lg bg-header-raised px-3 text-sm font-medium text-header-text hover:text-white"
      >
        <svg {...iconProps} width={16} height={16} strokeWidth={1.8}>
          <path d="M4 11 12 4l8 7v9H4z" />
          <path d="M10 20v-6h4v6" />
        </svg>
        Home
      </Link>

      {breadcrumb.length > 0 && (
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-3.5 text-sm font-medium text-header-text">
            {breadcrumb.map(({ label, href }, i) => (
              <li key={label} className="flex items-center gap-3.5">
                <span aria-hidden="true" className="text-header-muted">
                  /
                </span>
                {href ? (
                  <Link href={href} className="flex h-11 items-center hover:text-white">
                    {label}
                  </Link>
                ) : (
                  <span aria-current={i === breadcrumb.length - 1 ? "page" : undefined}>
                    {label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* Placeholder until there is a data store to report on (milestone 2). */}
      <div className="ml-auto flex items-center gap-2 text-[13px] text-header-muted">
        <span className="size-[7px] rounded-full bg-[#8fb3ff]" />
        Synced
      </div>

      <div className="mx-1.5 h-6.5 w-px bg-header-line" />

      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-full bg-header-text text-xs font-bold text-navy"
        >
          KP
        </span>
        <div className="flex flex-col leading-tight">
          <span className="text-[13px] font-semibold">K. Patel</span>
          <span className="text-xs text-header-muted">EMT-P · Medic 14</span>
        </div>
      </div>
    </header>
  );
}

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;
