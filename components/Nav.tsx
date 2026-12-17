"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map, MapPinned, Route, Signpost } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { label: "Map", href: "/", icon: MapPinned },
  { label: "Places", href: "/places", icon: Signpost },
  { label: "Districts", href: "/districts", icon: Map },
  { label: "Roads", href: "/roads", icon: Route },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-[1000] h-14 border-b bg-ink text-mist">
      <div className="flex h-full items-center gap-2 px-3 md:px-4">
        <Link href="/" className="mr-2 flex items-center gap-2 font-serif text-2xl leading-none text-mist no-underline">
          <span className="grid size-8 place-items-center rounded-lg bg-mist font-serif text-lg text-ink">P</span>
          <span className="max-sm:sr-only">Para</span>
        </Link>
        <nav aria-label="Main" className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none]">
          {links.map(({ label, href, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "shrink-0",
                  active ? "bg-mist text-ink hover:bg-mist hover:text-ink" : "text-mist hover:bg-white/10 hover:text-mist"
                )}
              >
                <Icon />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
