"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const linkData = [
  {
    name: "About",
    path: "/dashboard/about",
  },
  {
    name: "Settings",
    path: "/dashboard/settings",
  },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [count, setCount] = useState(0);
  const pathname = usePathname();
  return (
    <div className="border-2 border-dashed border-black p-4 w-1/2 mx-auto mt-10">
      <div className="flex gap-4 font-bold text-lg mb-4">
        {linkData.map((item, i) => {
          return (
            <Link
              key={i}
              className={pathname === item.path ? "text-pink-500" : ""}
              href={item.path}
            >
              {item.name}
            </Link>
          );
        })}
      </div>
      <h2>DashboardLayout {count}</h2>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-black text-white p-2 my-4 rounded-md"
      >
        Increment
      </button>
      {children}
    </div>
  );
}
