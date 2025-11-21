"use client"
import Image from "next/image"

const chartData = [
  { month: "Jan", cholesterol: 180, glucose: 95 },
  { month: "Feb", cholesterol: 178, glucose: 92 },
  { month: "Mar", cholesterol: 175, glucose: 90 },
  { month: "Apr", cholesterol: 172, glucose: 88 },
  { month: "May", cholesterol: 170, glucose: 87 },
  { month: "Jun", cholesterol: 168, glucose: 85 },
]

export function ChartsSection() {
  return (
    <section className="py-12 md:py-20 bg-card">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl mb-4 text-balance">
            Track Your Progress
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Visualize your health journey with beautiful, easy-to-understand charts
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <Image
            src="/images/chatgpt-20image-20nov-2021-2c-202025-20at-2004-29-10-20pm.png"
            alt="Health tracking dashboard showing iron and calcium levels over time"
            width={1024}
            height={1024}
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}
