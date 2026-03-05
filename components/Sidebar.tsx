"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { InboxIcon, LogOutIcon, ScaleIcon } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await signOut(auth);
    router.push("/login");
  }

  const navItems = [
    { label: "Contacts", href: "/dashboard", icon: InboxIcon },
  ];

  return (
    <aside className="w-60 min-h-screen bg-primary-dark-g flex flex-col shrink-0 border-r border-white/10">
      {/* Logo + label */}
      <div className="px-5 py-6 border-b border-white/10">
        <Link href="/dashboard" className="block">
          <Image
            src="/static/logo/srishe-logo.svg"
            alt="Srishe Legal"
            width={140}
            height={33}
            priority
          />
        </Link>
        <div className="flex items-center gap-1.5 mt-3">
          <ScaleIcon size={10} className="text-primary-golden" />
          <span className="font-montserrat text-text-xs-semibold text-primary-golden tracking-widest uppercase">
            Admin Panel
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-montserrat text-text-sm-medium transition-all ${
                active
                  ? "bg-primary-golden text-primary-dark-g font-semibold"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={15} strokeWidth={active ? 2.5 : 2} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-5 border-t border-white/10 pt-4">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg w-full font-montserrat text-text-sm-medium text-white/60 hover:bg-white/10 hover:text-white transition-all"
        >
          <LogOutIcon size={15} strokeWidth={2} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
