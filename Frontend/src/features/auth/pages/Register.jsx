import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hook/useAuth";
import AuthLayout from "../components/AuthLayout";
import GoogleAuth from "../components/GoogleAuth";
import {
  Field,
  FormError,
  PasswordInput,
  SubmitButton,
  apiErrorMessage,
  inputClass,
} from "../components/FormControls";

const Register = () => {
  const { handleRegister } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullname: "",
    email: "",
    contact: "",
    password: "",
    isSeller: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await handleRegister(form);
      navigate("/");
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      headline="Wear what defines you."
      intro="Shop the latest clothing drops for men and women — delivered to your door. Or open your own store and sell your label on Snitch."
      highlights={[
        "New drops every week",
        "Easy returns & exchanges",
        "Sell your own clothing line",
      ]}
      title="Create your account"
      subtitle="Start shopping the latest drops in seconds."
    >
      <GoogleAuth />

      <form onSubmit={onSubmit} className="space-y-6">
        <Field id="fullname" label="Full name">
          <input
            id="fullname"
            name="fullname"
            type="text"
            autoComplete="name"
            placeholder="Jane Doe"
            required
            value={form.fullname}
            onChange={onChange}
            className={inputClass}
          />
        </Field>

        <Field id="email" label="Email address">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={form.email}
            onChange={onChange}
            className={inputClass}
          />
        </Field>

        <Field id="contact" label="Contact number">
          <input
            id="contact"
            name="contact"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="98765 43210"
            pattern="[0-9]{10}"
            title="Enter a 10-digit contact number"
            required
            value={form.contact}
            onChange={onChange}
            className={inputClass}
          />
        </Field>

        <Field id="password" label="Password" aside="Min. 8 characters">
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            placeholder="••••••••"
            minLength={8}
            required
            value={form.password}
            onChange={onChange}
          />
        </Field>

        <label
          htmlFor="isSeller"
          className="group -mx-2 flex cursor-pointer items-start gap-3 rounded-md p-2 transition hover:bg-field/50"
        >
          <input
            id="isSeller"
            name="isSeller"
            type="checkbox"
            checked={form.isSeller}
            onChange={onChange}
            className="peer sr-only"
          />
          <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[3px] bg-field-focus ring-1 ring-line transition peer-checked:bg-gold peer-checked:ring-gold peer-focus-visible:ring-2 peer-focus-visible:ring-gold [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12l5 5L20 7" />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="text-[13px] font-medium text-ink transition group-hover:text-gold">
              Register as a seller
            </span>
            <span className="text-xs text-muted">
              List and sell your own clothing on Snitch.
            </span>
          </span>
        </label>

        <FormError message={error} />

        <SubmitButton loading={submitting} loadingText="Creating account…">
          Sign Up
        </SubmitButton>
      </form>

      <p className="mt-10 text-center text-sm text-muted lg:text-left">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-gold underline-offset-4 hover:underline"
        >
          Sign in
        </Link>
      </p>

      <p className="mt-8 text-center text-[11px] leading-relaxed text-subtle lg:text-left">
        By registering, you agree to our Terms of Service and Privacy Policy.
      </p>
    </AuthLayout>
  );
};

export default Register;
