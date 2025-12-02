"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, Shuffle, TrendingUp } from "lucide-react"

const funFacts = [
  "🎌 Karakter anime favorit selalu berubah-ubah tergantung anime yang lagi ditonton!",
  "📚 Bisa baca manhwa seharian penuh kalau ceritanya lagi seru",
  "🌙 Tipe orang yang lebih suka baca manhwa malem-malem sambil nyemil",
  "🎬 Suka rewatch anime favorit berkali-kali dan nggak bosen",
  "💭 Kadang ngebayangin kalau hidup kayak di anime/manhwa, pasti seru!",
  "🎵 Suka dengerin OST anime sambil santai atau kerja",
  "⭐ Selalu excited kalau ada anime/manhwa season baru yang muncul",
  "🎮 Kadang main game yang terinspirasi dari anime",
  "😭 Pernah nangis karena ending anime/manhwa yang sedih",
  "🍜 Pengen banget nyoba makanan yang ada di anime, terutama ramen!",
  "📱 Wallpaper HP dan laptop pasti dari anime/manhwa favorit",
  "🎪 Kalau lagi gabut, scrolling cari rekomendasi anime/manhwa baru",
  "💪 Suka karakter yang punya character development yang kuat",
  "🌟 Lebih suka main character yang relate-able daripada yang overpowered",
  "📖 Bisa ngabisin puluhan chapter manhwa dalam sekali duduk",
  "🎨 Suka appreciate art style yang unik di anime/manhwa",
]

export function FunFactsSection() {
  const [currentFact, setCurrentFact] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [factHistory, setFactHistory] = useState<number[]>([0])

  const getRandomFact = () => {
    setIsAnimating(true)
    setTimeout(() => {
      let newFact = Math.floor(Math.random() * funFacts.length)
      while (newFact === currentFact) {
        newFact = Math.floor(Math.random() * funFacts.length)
      }
      setCurrentFact(newFact)
      setFactHistory([...factHistory, newFact])
      setIsAnimating(false)
    }, 300)
  }

  const getNextFact = () => {
    setIsAnimating(true)
    setTimeout(() => {
      const nextIndex = (currentFact + 1) % funFacts.length
      setCurrentFact(nextIndex)
      setFactHistory([...factHistory, nextIndex])
      setIsAnimating(false)
    }, 300)
  }

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-muted/30 via-primary/5 to-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-4 px-3 sm:px-4 py-2 bg-primary/10 rounded-full">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold text-primary">Yang Paling Seru!</span>
          </div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 sm:mb-6">
            Fun{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Facts
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-3 sm:mb-4">
            Hal-hal random dan seru tentang gue 🎉
          </p>
          <p className="text-sm sm:text-base text-muted-foreground">Klik tombol di bawah untuk explore lebih banyak!</p>
        </div>

        <Card className="relative p-6 sm:p-12 md:p-16 text-center bg-gradient-to-br from-card via-primary/5 to-secondary/5 border-2 border-primary/20 shadow-2xl backdrop-blur overflow-hidden">
          {/* Decorative elements in card */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />

          <div className="relative mb-8 sm:mb-12 min-h-[150px] sm:min-h-[200px] flex items-center justify-center">
            <div
              className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-relaxed font-medium transition-all duration-300 px-2 ${
                isAnimating ? "opacity-0 scale-95 blur-sm" : "opacity-100 scale-100 blur-0"
              }`}
            >
              {funFacts[currentFact]}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center mb-6 sm:mb-8">
            <Button
              size="lg"
              onClick={getRandomFact}
              className="group text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-gradient-to-r from-primary to-secondary hover:scale-105 transition-transform w-full sm:w-auto"
            >
              <Shuffle className="mr-2 h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
              Random Fun Fact
            </Button>

            <Button
              size="lg"
              onClick={getNextFact}
              variant="outline"
              className="group text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 hover:scale-105 transition-transform bg-transparent w-full sm:w-auto"
            >
              <TrendingUp className="mr-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              Next
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-mono">
                {currentFact + 1} / {funFacts.length}
              </span>
            </div>
            <div className="hidden sm:block h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>{factHistory.length} facts explored</span>
            </div>
          </div>
        </Card>

        <p className="text-center text-muted-foreground mt-6 sm:mt-8 text-base sm:text-lg">
          Masih banyak lagi fun facts lainnya! Keep clicking 🚀
        </p>
      </div>
    </section>
  )
}
