import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center py-20 md:py-32 text-center">
      <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
        New Collection 2026
      </div>
      <h1 className="text-5xl font-black tracking-tighter sm:text-7xl md:text-8xl mb-6">
        STEP INTO THE <br /> <span className="text-primary">FUTURE.</span>
      </h1>
      <p className="max-w-[600px] text-muted-foreground text-lg md:text-xl mb-10">
        Discover the most exclusive sneakers and streetwear. Premium quality,
        glassmorphism design, and unmatched style.
      </p>
      <Button
        asChild
        size="lg"
        className="rounded-full px-8 h-14 text-lg shadow-2xl hover:scale-105 transition-transform"
      >
        <Link href="/shop">
          Shop Collection <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </Button>
    </section>
  );
}
