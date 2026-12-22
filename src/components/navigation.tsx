"use client";

import { useState } from "react";
import { IoMenu, IoClose } from "react-icons/io5";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/#hero", matchPath: "/" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Blogs", href: "/blogs", matchPrefix: "/blogs" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

export default function Navigation() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  const isActive = (item: (typeof navItems)[number]) => {
    if (item.matchPrefix) return pathname.startsWith(item.matchPrefix);
    if (item.matchPath) return pathname === item.matchPath;
    return false;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto my-4 sm:my-5">
        <div className="relative rounded-3xl sm:rounded-full bg-zinc-900/75 glass-effect px-4 py-2.5 sm:px-4 sm:py-2 shadow-lg shadow-black/25 sm:flex sm:items-center sm:justify-between">
          {/* Brand + Mobile Toggle */}
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setShow(false)}
              className="inline-flex items-center gap-2.5 group"
            >
              <Image
                src="/logo.png"
                alt="Vaibhav Ranghar logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-full object-cover ring-1 ring-white/15 group-hover:ring-blue-400/50 transition-all"
                priority
              />
              <span className="font-display text-base font-bold tracking-tight text-gradient sm:hidden lg:inline">
                Vaibhav.
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setShow((prev) => !prev)}
              aria-label={show ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={show}
              className="sm:hidden p-2 rounded-full text-zinc-200 hover:bg-white/10 transition-colors"
            >
              {show ? <IoClose size={22} /> : <IoMenu size={22} />}
            </button>
          </div>

          <ul
            className={`transition-all duration-300 ease-out flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1 ${
              show
                ? "max-h-96 opacity-100 pt-3 pb-1 sm:pt-0 sm:pb-0"
                : "max-h-0 opacity-0 overflow-hidden sm:max-h-96 sm:opacity-100 sm:overflow-visible"
            }`}
          >
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <li key={item.name} className="w-full sm:w-auto text-center">
                  <Link
                    href={item.href}
                    onClick={() => setShow(false)}
                    className={`block sm:inline-block px-4 py-2 sm:py-1.5 rounded-full text-sm font-medium tracking-tight transition-all duration-200 ${
                      active
                        ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                        : "text-zinc-300 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
