import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-card py-12 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl text-balance">
              Family Health: The Future of Proactive Wellness
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl leading-relaxed text-pretty">
              Unlock clear, personalized insights from your family's medical tests. Simple tracking. Smarter health.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer text-base"
              >
                Join the Waiting List
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-base bg-transparent cursor-pointer">
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-2xl border border-border bg-card p-2 shadow-2xl">
              <Image
                src="/simple-health-dashboard-with-2-3-minimal-line-char.jpg"
                alt="Family Health Dashboard Preview"
                width={700}
                height={500}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
