import { useState } from "react";

export const inputClass =
  "w-full h-12 rounded-md bg-field/80 px-4 text-sm text-ink placeholder:text-subtle/70 outline-none ring-1 ring-transparent transition focus:bg-field-focus/60 focus:ring-gold";

const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[0.12em] text-muted";

/** Label row + control. `aside` renders on the right of the label (hint text or a link). */
export const Field = ({ id, label, aside, children }) => (
  <div>
    <div className="flex items-center justify-between">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {aside && <span className="mb-2 text-[11px] text-subtle">{aside}</span>}
    </div>
    {children}
  </div>
);

const EyeIcon = ({ open }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
    {!open && <path d="M3 3l18 18" />}
  </svg>
);

/** Password input with a show/hide toggle. Extra props go to the <input>. */
export const PasswordInput = (props) => {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input
        {...props}
        type={visible ? "text" : "password"}
        className={`${inputClass} pr-12`}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex items-center px-4 text-muted transition hover:text-ink"
      >
        <EyeIcon open={!visible} />
      </button>
    </div>
  );
};

export const FormError = ({ message }) =>
  message ? (
    <p role="alert" className="text-xs text-danger">
      {message}
    </p>
  ) : null;

export const SubmitButton = ({ loading, loadingText, children }) => (
  <button
    type="submit"
    disabled={loading}
    className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-gold text-sm font-semibold tracking-wide text-black shadow-md shadow-gold/10 transition hover:brightness-95 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
  >
    {loading ? (
      <>
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-black border-t-transparent" />
        {loadingText}
      </>
    ) : (
      <>
        {children}
        <span aria-hidden="true">→</span>
      </>
    )}
  </button>
);

export const apiErrorMessage = (err) =>
  err?.response?.data?.message ||
  err?.response?.data?.errors?.[0]?.msg ||
  "Something went wrong. Please try again.";
