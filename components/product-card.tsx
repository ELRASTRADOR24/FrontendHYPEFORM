"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
}

export function ProductCard({ name, price, image }: ProductCardProps) {
  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-soft border border-glass-border bg-glass-bg p-4 shadow-soft transition-all duration-300 motion-safe:hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]",
      )}
    >
      {/* Image Container */}
      <div className="aspect-square relative overflow-hidden rounded-xl bg-muted/50">
        <Image
          src={image}
          alt={name}
          fill
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Product Info */}
      <div className="mt-4 flex flex-col gap-1">
        <h3 className="text-lg font-bold tracking-tight">{name}</h3>
        <p className="text-sm font-medium text-muted-foreground">${price}</p>
      </div>

      {/* Glass Action Button */}
      <Button
        variant="outline"
        className="mt-4 w-full border-glass-border bg-glass-bg backdrop-blur-md hover:bg-primary hover:text-primary-foreground transition-all duration-300"
      >
        Add to Cart
      </Button>
    </div>
  );
}
