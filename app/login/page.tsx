"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { EyeIcon, EyeOffIcon } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@srishe.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-primary-dark-g flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 relative overflow-hidden">
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#e2b435 1px, transparent 1px), linear-gradient(90deg, #e2b435 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Golden top border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-primary-golden" />

        <div className="relative">
          <Image
            src="/static/logo/srishe-logo.svg"
            alt="Srishe Legal"
            width={180}
            height={42}
            priority
          />
        </div>

        <div className="relative">
          <div className="w-12 h-0.5 bg-primary-golden mb-6" />
          <blockquote className="font-libreBaskerville text-display-extras-20-bold text-base-white leading-snug mb-4">
            &ldquo;Justice is the constant and perpetual will to allot every man
            his due.&rdquo;
          </blockquote>
          <p className="font-montserrat text-text-sm-regular text-primary-golden">
            &mdash; Domitian
          </p>
        </div>

        <p className="relative font-montserrat text-text-xs-regular text-white/30">
          &copy; {new Date().getFullYear()} Srishe Legal. All rights reserved.
        </p>
      </div>

      {/* Right login panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-base-white">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <Image
              src="/static/logo/srishe-logo.svg"
              alt="Srishe Legal"
              width={160}
              height={38}
              priority
            />
          </div>

          {/* Header */}
          <div className="mb-8">
            <span className="inline-block font-montserrat text-text-xs-semibold text-primary-golden uppercase tracking-widest mb-3">
              Admin Panel
            </span>
            <h1 className="font-libreBaskerville text-display-sm-bold text-primary-dark-g">
              Welcome back
            </h1>
            <p className="font-montserrat text-text-sm-regular text-text-secondary mt-2">
              Sign in to manage your contact submissions.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-montserrat text-text-xs-semibold text-text-secondary uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-stroke bg-gray-light font-montserrat text-text-md-regular text-text-primary placeholder:text-neutral-300 focus:outline-none focus:border-primary-dark-g transition-colors"
                placeholder="admin@srishe.com"
              />
            </div>

            <div>
              <label className="block font-montserrat text-text-xs-semibold text-text-secondary uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3.5 pr-12 rounded-xl border-2 border-gray-stroke bg-gray-light font-montserrat text-text-md-regular text-text-primary placeholder:text-neutral-300 focus:outline-none focus:border-primary-dark-g transition-colors"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  {showPassword ? (
                    <EyeOffIcon size={17} />
                  ) : (
                    <EyeIcon size={17} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3.5 flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                <p className="font-montserrat text-text-sm-regular text-red-600">
                  {error}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-primary-dark-g text-base-white font-montserrat font-semibold text-text-md-semibold tracking-wide transition-all hover:bg-primary-nude-g disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="mt-8 pt-6 border-t border-gray-stroke">
            <p className="font-montserrat text-text-xs-regular text-text-secondary text-center">
              This panel is restricted to authorised Srishe administrators only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
