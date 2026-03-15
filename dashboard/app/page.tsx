import { Space_Grotesk } from "next/font/google";
import { HeroOrbital } from "@/components/hero-orbital";
import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["400", "500", "600", "700"],
});

export default function HomePage() {
  return (
    <main
      className={`${spaceGrotesk.variable} min-h-screen bg-background font-sans overflow-hidden relative`}
    >
      {/* nav - added z-50 and fixed positioning to stay on top */}
      <nav className="absolute top-0 left-0 right-0 z-50 mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5 md:px-8 md:py-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            alt="logo"
            height={36}
            src="/logo.jpg"
            width={36}
            className="rounded-lg"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <Link
            href="/marketplace"
            className="hover:text-foreground transition-colors"
          >
            Marketplace
          </Link>
          <Link
            href="/overview"
            className="hover:text-foreground transition-colors"
          >
            Wallet
          </Link>
          <Link href="#" className="hover:text-foreground transition-colors">
            Gateway
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link
            href="/overview"
            className="text-xs uppercase tracking-widest border border-border px-4 py-2 rounded-full hover:bg-muted transition-colors"
          >
            Dashboard
          </Link>
        </div>
      </nav>

      <HeroOrbital />
    </main>
  );
}
