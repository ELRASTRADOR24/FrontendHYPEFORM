"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import products from "../../data/products";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

// Sécurité : on vérifie que products[0] existe avant de l'utiliser
const INITIAL_ITEMS =
  products.length > 0 ? [{ ...products[0], quantity: 1 } as Product] : [];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export default function CartPage() {
  const [items, setItems] = React.useState(INITIAL_ITEMS);
  const updateQuantity = (id: number, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );

  return (
    <div className="container mx-auto py-8 md:py-12">
      <header className="mb-8 md:mb-12">
        <h1 className="text-4xl font-black tracking-tighter md:text-6xl">
          YOUR CART
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {items.length > 0 ? (
            items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center gap-4 rounded-soft border border-glass-border bg-glass-bg p-4 shadow-soft backdrop-blur-md"
              >
                <div className="h-24 w-24 relative shrink-0 overflow-hidden rounded-xl bg-muted/50">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col text-center sm:text-left">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(item.price)}
                  </p>
                  <div className="mt-2 flex items-center justify-center sm:justify-start gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:bg-destructive/10"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="h-5 w-5" />
                </Button>
              </div>
            ))
          ) : (
            <div className="rounded-soft border border-dashed border-glass-border p-12 text-center">
              <p className="text-muted-foreground">Your cart is empty.</p>
              <Button asChild className="mt-4" variant="link">
                <Link href="/shop">Go back to shop</Link>
              </Button>
            </div>
          )}
        </div>

        <div className="h-fit rounded-soft border border-glass-border bg-glass-bg p-6 shadow-soft backdrop-blur-md">
          <h2 className="text-xl font-bold mb-6">Summary</h2>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatCurrency(subtotal)}</span>
            </div>
            <div className="border-t border-glass-border pt-4 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
          </div>
          <Button asChild className="mt-8 w-full" disabled={items.length === 0}>
            {items.length > 0 ? (
              <Link
                href="/checkout"
                className="flex items-center justify-center gap-2"
              >
                Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Checkout <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
