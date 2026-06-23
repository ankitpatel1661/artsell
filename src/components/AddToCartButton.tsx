"use client";

import { useState } from "react";
import { Artwork } from "@/data/artworks";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ artwork }: { artwork: Artwork }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => {
        addToCart(artwork);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
      }}
      className="w-full sm:w-auto px-6 py-3 rounded-md bg-black text-white font-medium hover:bg-black/80 transition-colors"
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
