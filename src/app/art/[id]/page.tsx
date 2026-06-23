import Image from "next/image";
import { notFound } from "next/navigation";
import { artworks, getArtworkById } from "@/data/artworks";
import AddToCartButton from "@/components/AddToCartButton";

export function generateStaticParams() {
  return artworks.map((a) => ({ id: a.id }));
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const artwork = getArtworkById(id);

  if (!artwork) notFound();

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="relative aspect-[4/5] bg-gray-100 rounded-lg overflow-hidden">
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>
      <div>
        <h1 className="text-2xl font-semibold">{artwork.title}</h1>
        <p className="text-gray-500 mt-1">{artwork.artist}</p>
        <p className="text-xl font-semibold mt-4">${artwork.price.toLocaleString()}</p>
        <dl className="mt-6 space-y-2 text-sm text-gray-600">
          <div className="flex gap-2">
            <dt className="font-medium">Medium:</dt>
            <dd>{artwork.medium}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium">Year:</dt>
            <dd>{artwork.year}</dd>
          </div>
        </dl>
        <p className="mt-6 text-gray-700 leading-relaxed">{artwork.description}</p>
        <div className="mt-8">
          <AddToCartButton artwork={artwork} />
        </div>
      </div>
    </div>
  );
}
