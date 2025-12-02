"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { User, Smile, Heart, Sparkle } from "lucide-react"

const aboutCards = [
  {
    id: "name",
    icon: User,
    title: "Nama Lengkap",
    front: "Mochamad Ezra",
    back: "Nama lengkap gue, tapi panggil Ezra aja lebih asik!",
    color: "primary",
  },
  {
    id: "nickname",
    icon: Smile,
    title: "Panggilan",
    front: "Ezra",
    back: "Gampang diingat kan? Yuk kenalan lebih lanjut!",
    color: "secondary",
  },
  {
    id: "hobby",
    icon: Heart,
    title: "Hobi Utama",
    front: "Anime & Manhwa",
    back: "Bisa ngobrolin anime/manhwa berjam-jam tanpa bosen!",
    color: "accent",
  },
  {
    id: "vibe",
    icon: Sparkle,
    title: "Personality",
    front: "Santai & Friendly",
    back: "Orangnya easy going, suka ngobrol dan bikin suasana chill!",
    color: "chart-1",
  },
]

export function AboutSection() {
  const [flippedCard, setFlippedCard] = useState<string | null>(null)

  return (
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-3 sm:mb-4">
          Tentang <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Saya</span>
        </h2>
        <p className="text-center text-muted-foreground mb-8 sm:mb-12 text-lg sm:text-xl">
          Klik atau hover untuk lihat lebih detail! 👇
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {aboutCards.map((card) => {
            const Icon = card.icon
            const isFlipped = flippedCard === card.id

            return (
              <div
                key={card.id}
                className="flip-card h-56 sm:h-64 cursor-pointer"
                onClick={() => setFlippedCard(isFlipped ? null : card.id)}
                onMouseEnter={() => setFlippedCard(card.id)}
                onMouseLeave={() => setFlippedCard(null)}
              >
                <div className={`flip-card-inner relative w-full h-full ${isFlipped ? "flipped" : ""}`}>
                  {/* Front of card */}
                  <Card className="flip-card-front absolute inset-0 p-4 sm:p-6 flex flex-col items-center justify-center text-center border-2 hover:border-primary/50 transition-colors bg-card">
                    <div className={`p-3 sm:p-4 bg-${card.color}/10 rounded-2xl mb-3 sm:mb-4`}>
                      <Icon className={`h-8 w-8 sm:h-10 sm:w-10 text-${card.color}`} />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold mb-2 text-muted-foreground">{card.title}</h3>
                    <p className="text-xl sm:text-2xl font-bold">{card.front}</p>
                  </Card>

                  {/* Back of card */}
                  <Card className="flip-card-back absolute inset-0 p-4 sm:p-6 flex flex-col items-center justify-center text-center border-2 border-primary bg-gradient-to-br from-primary/10 to-secondary/10">
                    <p className="text-base sm:text-lg font-medium leading-relaxed">{card.back}</p>
                  </Card>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
