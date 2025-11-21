"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export function WaitlistSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Add waitlist signup logic
    setSubmitted(true)
  }

  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/5">
      <div className="container px-4 md:px-6">
        <Card className="max-w-2xl mx-auto border-border/50 bg-card shadow-xl">
          <CardContent className="p-8 md:p-12">
            {!submitted ? (
              <div className="text-center space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                  Join the Waiting List
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Be among the first to experience the future of family health management. Get early access and
                  exclusive launch benefits.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row max-w-md mx-auto">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 bg-input text-foreground"
                  />
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
                  >
                    Join Now
                  </Button>
                </form>
                <p className="text-sm text-muted-foreground">No spam, ever. Unsubscribe at any time.</p>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <CheckCircle2 className="h-16 w-16 text-secondary mx-auto" />
                <h3 className="text-2xl font-bold text-foreground">You're on the list!</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Thank you for joining. We'll notify you as soon as Family Health launches.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
