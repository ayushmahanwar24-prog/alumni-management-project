import { ArrowRight } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";
import { Input } from "../components/ui/Input.jsx";
import { getErrorMessage } from "../lib/getErrorMessage.js";
import { useAuthStore } from "../store/authStore.js";

export const SignupPage = () => {
  const signup = useAuthStore((state) => state.signup);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "alumni" });
  const [isLoading, setIsLoading] = useState(false);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      await signup(form);
      toast.success("Account created");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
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
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">Alumni network system</p>
          <h1 className="text-4xl font-semibold leading-tight text-ink">Start building a verified alumni database.</h1>
          <p className="mt-5 text-base leading-7 text-muted">
            Create your admin account and begin managing alumni records with a secure cloud-backed workflow.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-sm">
          {["Profiles", "Events", "Careers"].map((item) => (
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
            <h2 className="text-2xl font-semibold text-ink">Create account</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Set up your access to the alumni management dashboard.</p>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Input label="Full name" name="name" onChange={updateField} placeholder="Your name" value={form.name} required minLength={2} />
            <Input label="Email" name="email" onChange={updateField} placeholder="you@example.com" type="email" value={form.email} required />
            <Input label="Password" name="password" onChange={updateField} placeholder="At least 8 characters" type="password" value={form.password} required minLength={8} />
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-ink">Account type</span>
              <select
                className="h-11 w-full rounded-md border border-line bg-white px-3 text-sm text-ink outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
                name="role"
                onChange={updateField}
                value={form.role}
              >
                <option value="alumni">Alumni / Graduate</option>
                <option value="company">Company / Employer</option>
                <option value="admin">University / Admin</option>
              </select>
            </label>
            <Button className="w-full" isLoading={isLoading} type="submit">
              Create account
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted">
            Already have an account?{" "}
            <Link className="font-semibold text-brand-700 hover:text-brand-600" to="/login">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};
