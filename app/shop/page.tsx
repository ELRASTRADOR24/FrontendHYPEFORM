import { ProductCard } from "@/components/product-card";

const SNEAKERS = [
  {
    id: 1,
    name: "Air Max Pulse",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Jordan Retro 4",
    price: 210,
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Zoom Vomero 5",
    price: 160,
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Dunk Low Panda",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Air Force 1",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Metcon 9",
    price: 140,
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function ShopPage() {
  return (
    <div className="container mx-auto py-12">
      {/* Page Header */}
      <header className="mb-12">
        <h1 className="text-4xl font-black tracking-tighter md:text-6xl">
          SNEAKERS
        </h1>
        <p className="mt-2 text-muted-foreground max-w-[600px]">
          Explore our curated collection of premium footwear designed for style
          and performance.
        </p>
      </header>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {SNEAKERS.map((sneaker) => (
          <ProductCard key={sneaker.id} {...sneaker} />
        ))}
      </div>
    </div>
  );
}
