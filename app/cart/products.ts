export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Air Max Pulse",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",
    description: "The next generation of Air Max style with unmatched comfort.",
  },
  {
    id: 2,
    name: "Jordan Retro 4",
    price: 210,
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop",
    description:
      "An iconic silhouette featuring premium materials and classic details.",
  },
  {
    id: 3,
    name: "Zoom Vomero 5",
    price: 160,
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop",
    description:
      "Complex, deep and now, easy to style for your everyday rotation.",
  },
  {
    id: 4,
    name: "Dunk Low Panda",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop",
    description:
      "The classic black and white colorway that goes with everything.",
  },
  {
    id: 5,
    name: "Air Force 1",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop",
    description:
      "The legend lives on in this classic basketball-inspired silhouette.",
  },
  {
    id: 6,
    name: "Metcon 9",
    price: 140,
    image:
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=1000&auto=format&fit=crop",
    description: "The gold standard for cross-training and heavy lifting.",
  },
  {
    id: 7,
    name: "Air Jordan 1 High",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=1000&auto=format&fit=crop",
    description:
      "The sneaker that started it all, in a premium high-top finish.",
  },
  {
    id: 8,
    name: "Yeezy Boost 350",
    price: 230,
    image:
      "https://images.unsplash.com/photo-1586525198428-225f6f12cff5?q=80&w=1000&auto=format&fit=crop",
    description: "Unmatched comfort meets a futuristic, minimalist aesthetic.",
  },
];
