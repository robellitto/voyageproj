"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { loginUser } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

type RoleType = "tourist" | "receptionist" | "manager" | "admin";

const demoAccounts: Record<
  RoleType,
  { label: string; email: string; pass: string; roleDesc: string; dest: string }
> = {
  tourist: {
    label: "Traveler & Guest",
    email: "guest@tourist.et",
    pass: "password",
    roleDesc: "Book stays, track Chapa payments, and leave reviews",
    dest: "My Bookings & Trips",
  },
  receptionist: {
    label: "Hotel Front Desk",
    email: "reception.1@tourist.et",
    pass: "password",
    roleDesc: "Check-in guests, record walk-ins, manage live room inventory",
    dest: "Reception Dashboard (/reception)",
  },
  manager: {
    label: "Hotel Manager",
    email: "manager.1@tourist.et",
    pass: "password",
    roleDesc: "Configure hotel profile, room pricing, and view occupancy",
    dest: "Manager Console (/manager)",
  },
  admin: {
    label: "Platform Admin",
    email: "admin@tourist.et",
    pass: "password",
    roleDesc: "Oversee registered Ethiopian cities, hotels, and commission stats",
    dest: "Admin Dashboard (/admin)",
  },
};

function LoginContent() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect") || "";

  const [activeTab, setActiveTab] = useState<RoleType>("tourist");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fillDemo = (role: RoleType) => {
    setActiveTab(role);
    setEmail(demoAccounts[role].email);
    setPassword(demoAccounts[role].pass);
    setErrorMessage(null);
    toast(`Filled credentials for ${demoAccounts[role].label}`, "info");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setErrorMessage("Please enter both email address and password.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await loginUser({ email: email.trim(), password, remember });
      toast(`Welcome back, ${res.user.name}! (${res.user.role_label})`, "success");

      // Redirect to target or role-based dashboard
      const target = redirectParam || res.redirect_url || "/dashboard";
      setTimeout(() => {
        window.location.href = target;
      }, 500);
    } catch (err: any) {
      setErrorMessage(err.message || "Invalid credentials. Please verify your email and password.");
      toast(err.message || "Sign in failed", "error");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 sm:px-6 py-12">
      <div className="max-w-md w-full">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <img
              src="/logo-light.png"
              alt="Voyage Ethiopia Logo"
              width={56}
              height={56}
              className="rounded-2xl shadow-sm border border-gray-100 p-1"
            />
            <div className="text-left">
              <span className="text-2xl font-extrabold text-emerald-950 tracking-tight block">
                Voyage <span className="text-orange-500">Ethiopia</span>
              </span>
              <span className="text-xs font-semibold text-gray-500 tracking-wide">
                Tourist.et Platform Portal
              </span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mt-5">
            Sign in to your account
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Access your trips, front desk reception, manager console, or admin panel.
          </p>
        </div>

        {/* Demo Fast-Fill Bar */}
        <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-3.5 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1">
              <Sparkles size={13} className="text-emerald-700" /> One-Click Role Demo Sign-In
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => fillDemo("tourist")}
              className={`text-xs font-medium py-1.5 px-2.5 rounded-xl border text-left transition ${
                activeTab === "tourist"
                  ? "bg-emerald-800 text-white border-emerald-800 shadow-sm"
                  : "bg-white text-gray-700 border-emerald-200 hover:border-emerald-400"
              }`}
            >
              🎒 Traveler / Guest
            </button>
            <button
              type="button"
              onClick={() => fillDemo("receptionist")}
              className={`text-xs font-medium py-1.5 px-2.5 rounded-xl border text-left transition ${
                activeTab === "receptionist"
                  ? "bg-emerald-800 text-white border-emerald-800 shadow-sm"
                  : "bg-white text-gray-700 border-emerald-200 hover:border-emerald-400"
              }`}
            >
              🛎️ Reception Staff
            </button>
            <button
              type="button"
              onClick={() => fillDemo("manager")}
              className={`text-xs font-medium py-1.5 px-2.5 rounded-xl border text-left transition ${
                activeTab === "manager"
                  ? "bg-emerald-800 text-white border-emerald-800 shadow-sm"
                  : "bg-white text-gray-700 border-emerald-200 hover:border-emerald-400"
              }`}
            >
              📊 Hotel Manager
            </button>
            <button
              type="button"
              onClick={() => fillDemo("admin")}
              className={`text-xs font-medium py-1.5 px-2.5 rounded-xl border text-left transition ${
                activeTab === "admin"
                  ? "bg-emerald-800 text-white border-emerald-800 shadow-sm"
                  : "bg-white text-gray-700 border-emerald-200 hover:border-emerald-400"
              }`}
            >
              🛡️ Platform Admin
            </button>
          </div>
          <p className="text-[10px] text-emerald-800/90 mt-2 leading-relaxed">
            Target destination: <strong className="font-semibold">{demoAccounts[activeTab].dest}</strong>
          </p>
        </div>

        {/* Card Form */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl p-6 sm:p-8">
          {errorMessage && (
            <div className="p-3.5 mb-5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5">
              <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Password
                </label>
                <a
                  href="/forgot-password"
                  className="text-xs text-orange-600 hover:text-orange-700 font-semibold"
                >
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-600 font-medium select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-gray-300 text-emerald-800 focus:ring-emerald-600 h-4 w-4"
                />
                Remember this device
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm py-3.5 rounded-xl transition shadow-md shadow-emerald-900/15 active:scale-[0.98] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <UserCheck size={16} />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Social login divider */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <a
              href="/auth/google"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 bg-white hover:bg-gray-50 transition shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span>Continue with Google</span>
            </a>
          </div>
        </div>

        {/* Footer Link */}
        <p className="text-center text-xs text-gray-500 mt-6">
          Don&apos;t have an account yet?{" "}
          <Link href="/register" className="font-bold text-orange-600 hover:text-orange-700 underline">
            Join Voyage Ethiopia Free
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#fcfcfd]">
      <Suspense fallback={<div className="p-12 text-center text-gray-500">Loading sign in...</div>}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
