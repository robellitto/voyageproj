"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  CircleHelp,
  Heart,
  UserRound,
  Menu,
  X,
  ChevronDown,
  LogIn,
  LogOut,
  UserCheck,
  Shield,
  Building2,
  Calendar,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useSpecificFilter } from "@/contexts/SpecificFilter";
import { getAuthStatus, logoutUser, AuthUser } from "@/lib/api";
import { useToast } from "@/contexts/ToastContext";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Experiences", href: "/experiences" },
  { name: "Destinations", href: "/tours" },
  { name: "Hotels", href: "/hotels" },
  { name: "Track Booking", href: "/tracker" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const { toast } = useToast();
  const pathName = usePathname() as string;
  const { SpecificFilter } = useSpecificFilter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [auth, setAuth] = useState<{ authenticated: boolean; user?: AuthUser | null }>({
    authenticated: false,
    user: null,
  });

  useEffect(() => {
    getAuthStatus().then((res) => setAuth(res));
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast("You have been signed out successfully", "info");
      setAuth({ authenticated: false, user: null });
      setUserDropdownOpen(false);
      setMobileMenuOpen(false);
      setTimeout(() => {
        window.location.href = "/";
      }, 400);
    } catch {
      window.location.href = "/";
    }
  };

  if (pathName?.includes("hotello")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-1000 w-full bg-white/95 shadow-sm backdrop-blur-md border-b border-gray-100">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <div className="flex gap-2 items-center">
            {SpecificFilter || null}

            <Link href="/" className="flex items-center shrink-0 gap-3">
              <img
                src="/logo-light.png"
                alt="Voyage Ethiopia & Tourist.et Logo"
                width={50}
                height={50}
                className="rounded-lg object-contain"
              />
              <div>
                <div className="text-[20px] font-bold leading-none text-[#123C3D]">
                  Voyage <span className="text-orange-500">Ethiopia</span>
                </div>
                <div className="mt-1 text-[10px] tracking-wide text-gray-500 font-medium">
                  Tourist.et &middot; Heritage Stays & Tours
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathName === "/" : pathName?.startsWith(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative flex h-20 items-center text-[14px] ${
                    isActive
                      ? "font-bold text-gray-950 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-orange-500"
                      : "font-medium text-gray-700 transition-colors hover:text-gray-950"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Side Tools & Auth Buttons */}
        <div className="hidden items-center gap-4 lg:flex">
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
            🇪🇹 ETB &middot; Chapa
          </span>

          {auth.authenticated && auth.user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1.5 pl-3 pr-2.5 rounded-full border border-gray-200 bg-gray-50 hover:bg-gray-100 transition shadow-sm"
              >
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-gray-900 leading-tight">
                    {auth.user.name}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-800 leading-none">
                    {auth.user.role === "admin"
                      ? "🛡️ Admin"
                      : auth.user.role === "manager"
                      ? "📊 Manager"
                      : auth.user.role === "receptionist"
                      ? "🛎️ Front Desk"
                      : "🎒 Traveler"}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-800 text-white flex items-center justify-center font-bold text-xs">
                  {auth.user.name.charAt(0).toUpperCase()}
                </div>
                <ChevronDown size={14} className="text-gray-500" />
              </button>

              {/* User Dropdown Menu */}
              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-gray-200 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="p-3 border-b border-gray-100">
                    <p className="text-sm font-bold text-gray-900 truncate">{auth.user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{auth.user.email}</p>
                    {auth.user.hotel_name && (
                      <p className="text-[11px] font-semibold text-emerald-800 mt-1 flex items-center gap-1">
                        <Building2 size={12} /> {auth.user.hotel_name}
                      </p>
                    )}
                  </div>

                  <div className="py-1">
                    {/* Role-specific dashboard */}
                    <a
                      href={auth.user.dashboard_url || "/dashboard"}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-gray-800 hover:bg-emerald-50 hover:text-emerald-900 rounded-xl transition"
                    >
                      {auth.user.role === "admin" && <Shield size={15} className="text-purple-600" />}
                      {auth.user.role === "manager" && <Building2 size={15} className="text-amber-600" />}
                      {auth.user.role === "receptionist" && <Building2 size={15} className="text-emerald-700" />}
                      {auth.user.role === "tourist" && <Calendar size={15} className="text-blue-600" />}
                      <span>
                        {auth.user.role === "admin"
                          ? "Admin Control Panel"
                          : auth.user.role === "manager"
                          ? "Hotel Manager Dashboard"
                          : auth.user.role === "receptionist"
                          ? "Front Desk Reception"
                          : "My Trips & Bookings"}
                      </span>
                    </a>

                    <a
                      href="/profile"
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 rounded-xl transition"
                    >
                      <UserRound size={15} className="text-gray-500" />
                      <span>Account Settings</span>
                    </a>
                  </div>

                  <div className="pt-1 border-t border-gray-100">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition text-left"
                    >
                      <LogOut size={15} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-sm font-semibold text-gray-700 hover:text-orange-600 transition"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-full transition shadow-sm active:scale-[0.98]"
              >
                Join Free
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-700 hover:text-gray-950"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-5 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-gray-800 hover:text-orange-600"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            {auth.authenticated && auth.user ? (
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                  <p className="text-sm font-bold text-gray-900">{auth.user.name}</p>
                  <p className="text-xs text-gray-500">{auth.user.email}</p>
                  <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                    {auth.user.role_label}
                  </span>
                </div>

                <a
                  href={auth.user.dashboard_url || "/dashboard"}
                  className="block text-center py-2.5 text-xs font-bold bg-emerald-800 text-white rounded-xl shadow-sm"
                >
                  Go to {auth.user.role === "admin" ? "Admin Panel" : auth.user.role === "manager" ? "Manager Console" : auth.user.role === "receptionist" ? "Front Desk" : "My Trips"}
                </a>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-red-600 border border-red-200 bg-red-50 rounded-xl"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 pt-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2.5 text-sm font-semibold border border-gray-300 rounded-xl text-gray-700"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2.5 text-sm font-bold bg-orange-500 text-white rounded-xl shadow-sm"
                >
                  Join Free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}