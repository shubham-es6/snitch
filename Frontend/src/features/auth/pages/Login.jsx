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

const Login = () => {
  const { handleLogin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await handleLogin(form);
      navigate("/");
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      headline="Welcome back."
      intro="Pick up where you left off — your bag, wishlist and orders are waiting."
      highlights={[
        "Track your orders",
        "Saved wishlist & bag",
        "Manage your seller store",
      ]}
      title="Sign in"
      subtitle="Good to see you again."
    >
      <GoogleAuth />

      <form onSubmit={onSubmit} className="space-y-6">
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

        <Field
          id="password"
          label="Password"
          aside={
            <Link
              to="/forgot-password"
              className="font-medium text-gold underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          }
        >
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
            value={form.password}
            onChange={onChange}
          />
        </Field>

        <FormError message={error} />

        <div className="pt-2">
          <SubmitButton loading={submitting} loadingText="Signing in…">
            Sign in
          </SubmitButton>
        </div>
      </form>

      <p className="mt-10 text-center text-sm text-muted lg:text-left">
        New to Snitch?{" "}
        <Link
          to="/register"
          className="font-medium text-gold underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
