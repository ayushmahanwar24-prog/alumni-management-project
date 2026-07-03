import { ArrowRight } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";
import { Input } from "../components/ui/Input.jsx";
import { getErrorMessage } from "../lib/getErrorMessage.js";
import { useAuthStore } from "../store/authStore.js";

export const LoginPage = () => {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      await login(form);
      toast.success("Welcome back");
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to manage alumni records, events, and opportunities.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input label="Email" name="email" onChange={updateField} placeholder="you@example.com" type="email" value={form.email} required />
        <Input label="Password" name="password" onChange={updateField} placeholder="Enter your password" type="password" value={form.password} required />
        <Button className="w-full" isLoading={isLoading} type="submit">
          Sign in
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        New to AlumniSync?{" "}
        <Link className="font-semibold text-brand-700 hover:text-brand-600" to="/signup">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
};

const AuthShell = ({ children, subtitle, title }) => (
  <div className="grid min-h-screen bg-surface lg:grid-cols-[1fr_520px]">
    <section className="hidden border-r border-line bg-white px-10 py-12 lg:flex lg:flex-col lg:justify-between">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-md bg-ink text-sm font-bold text-white">AM</div>
        <div>
          <p className="text-sm font-semibold text-ink">AlumniSync</p>
          <p className="text-xs text-muted">Cloud alumni platform</p>
        </div>
      </div>
      <div className="max-w-xl">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">MongoDB Atlas powered</p>
        <h1 className="text-4xl font-semibold leading-tight text-ink">A focused workspace for alumni relationships.</h1>
        <p className="mt-5 text-base leading-7 text-muted">
          Manage verified alumni profiles, events, job opportunities, and engagement workflows from one secure dashboard.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3 text-sm">
        {["Cloud DBaaS", "JWT Security", "REST APIs"].map((item) => (
          <div className="rounded-md border border-line bg-surface px-3 py-3 font-medium text-ink" key={item}>
            {item}
          </div>
        ))}
      </div>
    </section>
    <section className="flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-md border border-line bg-white p-6 shadow-soft sm:p-8">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-brand-700">AlumniSync</p>
          <h2 className="text-2xl font-semibold text-ink">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  </div>
);
