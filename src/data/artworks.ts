export type Artwork = {
  id: string;
  title: string;
  artist: string;
  price: number;
  image: string;
  medium: string;
  year: number;
  description: string;
};

export const artworks: Artwork[] = [
  {
    id: "sunset-over-dunes",
    title: "Sunset Over Dunes",
    artist: "Maya Lindgren",
    price: 1200,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800",
    medium: "Oil on canvas",
    year: 2023,
    description:
      "A warm, layered study of light breaking over coastal dunes at dusk, built up with thick impasto strokes.",
  },
  {
    id: "urban-fracture",
    title: "Urban Fracture",
    artist: "Daniel Osei",
    price: 950,
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800",
    medium: "Acrylic on panel",
    year: 2022,
    description:
      "Geometric shards of color collide to suggest the fragmented energy of a city skyline at night.",
  },
  {
    id: "quiet-orchard",
    title: "Quiet Orchard",
    artist: "Elena Marchetti",
    price: 780,
    image: "https://images.unsplash.com/photo-1578926375605-eaf7559b1458?w=800",
    medium: "Watercolor on paper",
    year: 2021,
    description:
      "A soft, muted rendering of an orchard at first light, with loose washes evoking morning mist.",
  },
  {
    id: "iron-bloom",
    title: "Iron Bloom",
    artist: "Sora Kim",
    price: 2200,
    image: "https://images.unsplash.com/photo-1531913764164-f85c52e6e654?w=800",
    medium: "Mixed media on wood",
    year: 2024,
    description:
      "Rusted metal textures and floral motifs combine into a meditation on decay and renewal.",
  },
  {
    id: "blue-hour-harbor",
    title: "Blue Hour Harbor",
    artist: "Maya Lindgren",
    price: 1450,
    image: "https://images.unsplash.com/photo-1501472312651-726afe119ff1?w=800",
    medium: "Oil on canvas",
    year: 2023,
    description:
      "Boats rest in still water under a deepening twilight sky rendered in cool blues and violet.",
  },
  {
    id: "paper-mountains",
    title: "Paper Mountains",
    artist: "Daniel Osei",
    price: 600,
    image: "https://images.unsplash.com/photo-1547333590-47faaab73ce6?w=800",
    medium: "Collage on board",
    year: 2020,
    description:
      "Torn paper layers form an abstract mountain range, playing with texture and negative space.",
  },
];

export function getArtworkById(id: string): Artwork | undefined {
  return artworks.find((a) => a.id === id);
}
