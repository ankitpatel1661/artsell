"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, setQuantity, clearCart, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <Link href="/" className="inline-block mt-4 text-black underline">
          Browse the gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold mb-6">Your Cart</h1>
      <div className="divide-y divide-black/10">
        {items.map(({ artwork, quantity }) => (
          <div key={artwork.id} className="flex items-center gap-4 py-4">
            <div className="relative w-20 h-24 bg-gray-100 rounded overflow-hidden flex-shrink-0">
              <Image src={artwork.image} alt={artwork.title} fill className="object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-medium">{artwork.title}</p>
              <p className="text-sm text-gray-500">{artwork.artist}</p>
              <p className="text-sm font-semibold mt-1">${artwork.price.toLocaleString()}</p>
            </div>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(artwork.id, Number(e.target.value))}
              className="w-16 border border-black/20 rounded px-2 py-1 text-center"
            />
            <button
              onClick={() => removeFromCart(artwork.id)}
              className="text-sm text-gray-500 hover:text-black"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button onClick={clearCart} className="text-sm text-gray-500 hover:text-black">
          Clear cart
        </button>
        <p className="text-lg font-semibold">Total: ${total.toLocaleString()}</p>
      </div>

      <button className="mt-6 w-full py-3 rounded-md bg-black text-white font-medium hover:bg-black/80 transition-colors">
        Checkout
      </button>
      <p className="text-xs text-gray-400 mt-2 text-center">
        Checkout is a placeholder — payment integration coming next.
      </p>
    </div>
  );
}
