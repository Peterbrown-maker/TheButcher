<<<<<<< HEAD
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/auth';
import { ArrowLeft } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isSignup) {
        if (!name || !phone) {
          throw new Error('Please fill in all fields');
        }
        await signup(email, password, phone, name);
      } else {
        await login(email, password);
      }
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-white mb-8 hover:opacity-70 transition"
        >
          <ArrowLeft size={20} />
          Back to menu
        </button>

        <div className="bg-white rounded-lg shadow-2xl p-8">
          <h1 className="text-3xl font-bold mb-2 text-gray-900">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-gray-600 mb-8">
            {isSignup
              ? 'Sign up to start ordering'
              : 'Log in to your account'}
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignup && (
              <>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="Your name"
                    required={isSignup}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    placeholder="+27 123 456 7890"
                    required={isSignup}
                  />
                </div>
              </>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-bold py-2 rounded-lg transition-colors"
            >
              {isLoading ? 'Loading...' : isSignup ? 'Create Account' : 'Log In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {isSignup ? 'Already have an account?' : "Don't have an account?"}
            </p>
            <button
              onClick={() => {
                setIsSignup(!isSignup);
                setError('');
              }}
              className="text-orange-600 font-semibold hover:text-orange-700 mt-2"
            >
              {isSignup ? 'Log In' : 'Sign Up'}
            </button>
          </div>
        </div>

        <div className="mt-8 p-4 bg-white/10 rounded-lg text-white text-center text-sm">
          <p>Demo credentials:</p>
          <p>Email: test@example.com</p>
          <p>Password: test123</p>
          <p className="mt-2 text-xs text-gray-300">(Auto-created on signup)</p>
        </div>
      </div>
    </div>
  );
}
=======
import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Field, inputClass, SA_PHONE } from "@/components/FormField";
import { useAuth } from "@/context/auth";
import { BRAND, PHOTOS } from "@/data/butcher";

/** Only follow same-site paths after login, never an external URL. */
const safeNext = (next: string | null) => (next && next.startsWith("/") && !next.startsWith("//") ? next : "/account");

const Login = () => {
  const { user, logIn, signUp } = useAuth();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const next = safeNext(params.get("next"));

  const [mode, setMode] = useState<"login" | "signup">(params.get("mode") === "signup" ? "signup" : "login");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  if (user && !busy) return <Navigate to={next} replace />;

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value });

  const validate = () => {
    const e: Record<string, string> = {};
    if (mode === "signup" && form.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (mode === "signup" && !SA_PHONE.test(form.phone.replace(/\s/g, ""))) e.phone = "Enter a South African number, e.g. 072 123 4567.";
    if (form.password.length < (mode === "signup" ? 6 : 1)) e.password = mode === "signup" ? "Use at least 6 characters." : "Enter your password.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      if (mode === "signup") await signUp({ ...form, phone: form.phone.replace(/\s/g, "") });
      else await logIn(form.email, form.password);
      navigate(next, { replace: true });
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "Something went wrong. Please try again." });
    } finally {
      setBusy(false);
    }
  };

  const switchMode = (m: "login" | "signup") => {
    setMode(m);
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 lg:px-8 grid lg:grid-cols-2 gap-12 items-center max-w-6xl">
          <div className="hidden lg:block relative">
            <div className="absolute -inset-3 rounded-3xl border-2 border-primary/20 -rotate-2" aria-hidden="true" />
            <img src={PHOTOS.mixedGrill} alt="" className="relative w-full aspect-[4/5] object-cover rounded-2xl shadow-card-hover" />
            <img src={BRAND.logo} alt="" className="absolute -bottom-8 -right-6 w-28 h-28 rounded-full bg-white border-4 border-white shadow-xl" />
          </div>

          <div className="w-full max-w-md mx-auto">
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-muted-foreground mt-2 mb-8">
              {mode === "login"
                ? "Log in to order for collection or to your table, and track your orders."
                : `Sign up to order from ${BRAND.fullName} and keep your order history in one place.`}
            </p>

            <div role="tablist" className="grid grid-cols-2 p-1 rounded-lg bg-muted mb-8">
              {(["login", "signup"] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => switchMode(m)}
                  className={`h-10 rounded-md text-sm font-semibold transition-colors ${mode === m ? "bg-white text-foreground shadow-card" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {m === "login" ? "Log in" : "Sign up"}
                </button>
              ))}
            </div>

            <form onSubmit={submit} noValidate className="space-y-5">
              {mode === "signup" && (
                <Field label="Full name" error={errors.name}>
                  <input className={inputClass} value={form.name} onChange={set("name")} autoComplete="name" placeholder="Thabo Mokoena" />
                </Field>
              )}
              <Field label="Email" error={errors.email}>
                <input type="email" className={inputClass} value={form.email} onChange={set("email")} autoComplete="email" placeholder="you@example.com" />
              </Field>
              {mode === "signup" && (
                <Field label="Cellphone" error={errors.phone}>
                  <input type="tel" className={inputClass} value={form.phone} onChange={set("phone")} autoComplete="tel" placeholder="072 123 4567" />
                </Field>
              )}
              <Field label="Password" error={errors.password}>
                <input
                  type="password"
                  className={inputClass}
                  value={form.password}
                  onChange={set("password")}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                />
              </Field>

              {errors.form && <p className="text-sm text-primary bg-primary/5 border border-primary/20 rounded-lg p-3">{errors.form}</p>}

              <Button type="submit" variant="hero" size="lg" className="w-full h-12" disabled={busy}>
                {busy && <Loader2 className="animate-spin" />}
                {mode === "login" ? "Log in" : "Create account"}
              </Button>
            </form>

            <p className="text-sm text-muted-foreground text-center mt-6">
              {mode === "login" ? "New to The Butcher? " : "Already have an account? "}
              <button onClick={() => switchMode(mode === "login" ? "signup" : "login")} className="text-primary font-semibold hover:underline">
                {mode === "login" ? "Create an account" : "Log in"}
              </button>
            </p>
            <p className="text-xs text-muted-foreground text-center mt-8 border-t border-border pt-4">
              Prototype: accounts are saved only in this browser. <Link to="/menu" className="underline">Back to the menu</Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
>>>>>>> 75cd753872a2616b6703381ac66cf69e23ac0062
