/**
 * Shared split layout for auth pages.
 * Desktop (lg+): brand panel on the left, form on the right.
 * Mobile/tablet: single centered column with the wordmark above the heading.
 */
const AuthLayout = ({
  headline,
  intro,
  highlights,
  title,
  subtitle,
  children,
}) => (
  <main className="min-h-screen lg:grid lg:grid-cols-2">
    {/* Brand panel — desktop only */}
    <aside className="relative hidden overflow-hidden border-r border-line bg-panel p-12 lg:flex lg:flex-col lg:justify-between xl:p-16">
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[480px] w-[480px] rounded-full bg-gold/10 blur-[140px]" />

      <span className="relative text-xs font-semibold tracking-[0.28em] text-gold">
        SNITCH
      </span>

      <div className="relative max-w-lg">
        <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-subtle">
          Shirts · Denim · Sneakers · Essentials
        </p>
        <h2 className="text-5xl leading-[1.1] font-light tracking-tight text-white xl:text-6xl">
          {headline}
        </h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
          {intro}
        </p>

        <ul className="mt-12 border-b border-line">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 border-t border-line py-4 text-sm font-medium text-ink/90"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <span className="relative text-xs text-subtle">
        © {new Date().getFullYear()} Snitch
      </span>
    </aside>

    {/* Form panel */}
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-14 sm:px-10 sm:py-20 lg:px-16">
      {/* soft ambient glow — mobile/tablet only */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/5 blur-[100px] lg:hidden" />

      <div className="relative z-10 w-full max-w-[420px]">
        <header className="mb-10 text-center lg:mb-12 lg:text-left">
          <span className="text-[11px] font-semibold tracking-[0.28em] text-gold lg:hidden">
            SNITCH
          </span>
          <h1 className="mt-4 text-[28px] leading-9 font-normal tracking-tight text-ink sm:text-3xl lg:mt-0">
            {title}
          </h1>
          <p className="mt-2 text-sm text-muted">{subtitle}</p>
        </header>

        {children}
      </div>
    </section>
  </main>
);

export default AuthLayout;
