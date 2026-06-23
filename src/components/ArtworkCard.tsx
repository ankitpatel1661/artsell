import Image from "next/image";
import Link from "next/link";
import { Artwork } from "@/data/artworks";

export default function ArtworkCard({ artwork }: { artwork: Artwork }) {
  return (
    <Link
      href={`/art/${artwork.id}`}
      className="group block rounded-lg overflow-hidden border border-black/10 hover:shadow-lg transition-shadow"
    >
      <div className="relative aspect-[4/5] bg-gray-100">
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-medium">{artwork.title}</h3>
        <p className="text-sm text-gray-500">{artwork.artist}</p>
        <p className="mt-2 font-semibold">${artwork.price.toLocaleString()}</p>
      </div>
    </Link>
  );
}
