import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Image
            src="/images/healthy-family-logo.png"
            alt="Family Health Logo"
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <span className="text-xl font-semibold text-foreground">Family Health</span>
        </div>
        <nav className="hidden items-center gap-6 md:flex">
          <a
            href="#benefits"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            Benefits
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            Features
          </a>
          <a href="#faq" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
            FAQ
          </a>
        </nav>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer">
          Join Waiting List
        </Button>
      </div>
    </header>
  )
}
