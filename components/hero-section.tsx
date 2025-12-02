"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Sparkles } from "lucide-react"

export function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-primary/5 to-secondary/5 px-4 sm:px-6">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
            transition: "transform 0.3s ease-out",
          }}
        />
        <div
          className="absolute bottom-20 right-10 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
            transition: "transform 0.3s ease-out",
            animationDelay: "1s",
          }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{
            transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
            transition: "transform 0.3s ease-out",
            animationDelay: "2s",
          }}
        />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6 sm:mb-8 inline-block animate-slide-up">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-4 sm:mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent rounded-full animate-gradient opacity-30 blur-xl" />
            <div className="relative w-full h-full bg-gradient-to-br from-primary/30 via-secondary/30 to-accent/30 rounded-full flex items-center justify-center text-5xl sm:text-7xl animate-bounce-slow border-4 border-primary/20">
              👋
            </div>
            <Sparkles className="absolute -top-2 -right-2 w-6 h-6 sm:w-8 sm:h-8 text-primary animate-pulse" />
            <Sparkles
              className="absolute -bottom-2 -left-2 w-5 h-5 sm:w-6 sm:h-6 text-secondary animate-pulse"
              style={{ animationDelay: "0.5s" }}
            />
          </div>
        </div>

        <h1
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 sm:mb-6 text-balance animate-slide-up leading-tight"
          style={{ animationDelay: "0.1s" }}
        >
          Halo, Saya{" "}
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
            Ezra
          </span>
        </h1>

        <p
          className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-3 sm:mb-4 text-pretty animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          Mochamad Ezra
        </p>

        <p
          className="text-base sm:text-lg md:text-xl text-muted-foreground/80 mb-8 sm:mb-10 animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          🎌 Anime Enthusiast & 📚 Manhwa Reader
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          <Button
            size="lg"
            onClick={scrollToAbout}
            className="group text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto"
          >
            Kenalan Yuk!
            <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
