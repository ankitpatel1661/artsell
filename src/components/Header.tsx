"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { count } = useCart();

  return (
    <header className="border-b border-black/10 sticky top-0 bg-white/90 backdrop-blur z-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          ArtSell
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/">Gallery</Link>
          <Link href="/cart" className="relative">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
