"use client";

import { useState } from "react";
import { IoMenu } from "react-icons/io5";
import Link from "next/link";

const navItems = [
  { name: "Home", href: "/#hero" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Blogs", href: "/blogs" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

export default function Navigation() {
  const [show, setShow] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 ">
        <ul
          className={`transition-all duration-500 ease-in-out relative max-w-7xl m-auto my-5 p-6 rounded-4xl sm:rounded-full bg-zinc-800/70 flex flex-col justify-center items-center glass-effect sm:flex sm:flex-row ${
            show
              ? "max-h-fit sm:max-h-96 opacity-100"
              : "max-h-0 sm:max-h-96 overflow-hidden"
          }`}
        >
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setShow(!show)}
              className={`sm:px-6 py-1 hover:bg-blue-600/65 rounded-full ${
                show ? "opacity-100 " : "opacity-0 sm:opacity-100"
              }`}
            >
              {item.name}
            </Link>
          ))}
          {/* <div
            className={`absolute bg-blue-600/40 min-w-full rounded-full h-8 `}
          ></div> */}
          <button
            onClick={() => setShow(!show)}
            className={`sm:hidden absolute transition-all duration-500 ease-in-out ${
              show ? "-right-10 opacity-10 w-0" : " left-0 px-5 opacity-100"
            } `}
          >
            <IoMenu size={30} />
          </button>
        </ul>
      </nav>
    </>
  );
}
