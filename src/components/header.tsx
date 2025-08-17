"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
const linkData = [
  { name: "Performance", href: "/performance" },
  { name: "Reality", href: "/reality" },
  { name: "Scale", href: "/scale" },
];


export default function Header() {
  const pathname = usePathname();
  return (
    <div className="absolute w-full z-10">
      <div className="flex justify-between container mx-auto text-white p-8 items-center">
        <Link href="/" className="text-3xl font-bold">
          Home
        </Link>
        <div className="text-xl space-x-2">
          {linkData.map((link) => {
            return (
              <Link
                key={link.name}
                className={pathname === link.href ? "text-purple-500" : ""}
                href={link.href}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
