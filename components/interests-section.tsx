"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tv, BookOpen, Gamepad2, Coffee } from "lucide-react"

const interests = [
  {
    id: "anime",
    icon: Tv,
    title: "Nonton Anime",
    description:
      "Suka banget nonton anime berbagai genre! Dari action, slice of life, sampai isekai. Selalu nyari anime baru yang worth it untuk ditonton.",
    tags: ["Action", "Isekai", "Slice of Life", "Shonen", "Fantasy"],
    gradient: "from-purple-500/10 to-blue-500/10",
    iconColor: "text-purple-500",
  },
  {
    id: "manhwa",
    icon: BookOpen,
    title: "Baca Manhwa",
    description:
      "Hobi baca manhwa di waktu senggang. Art style manhwa yang keren dan cerita yang engaging bikin betah berjam-jam baca!",
    tags: ["Action", "Fantasy", "Romance", "Martial Arts", "Regression"],
    gradient: "from-blue-500/10 to-cyan-500/10",
    iconColor: "text-blue-500",
  },
  {
    id: "gaming",
    icon: Gamepad2,
    title: "Gaming",
    description:
      "Kadang main game untuk hiburan dan refreshing pikiran. Suka game yang punya story bagus atau gameplay yang seru.",
    tags: ["RPG", "Adventure", "Strategy", "Story-Rich"],
    gradient: "from-green-500/10 to-emerald-500/10",
    iconColor: "text-green-500",
  },
  {
    id: "chill",
    icon: Coffee,
    title: "Santai & Ngobrol",
    description:
      "Suka ngobrol santai sambil ngopi atau ngeteh. Terbuka untuk kenalan baru dan diskusi tentang anime/manhwa!",
    tags: ["Coffee", "Ngobrol", "Hangout", "Diskusi"],
    gradient: "from-orange-500/10 to-amber-500/10",
    iconColor: "text-orange-500",
  },
]

export function InterestsSection() {
  const [activeCard, setActiveCard] = useState<string | null>(null)

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-3 sm:mb-4">
          Yang Saya{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Suka</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 sm:mb-16 text-lg sm:text-xl">
          Hover atau klik untuk lihat detail lebih lengkap!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {interests.map((interest) => {
            const Icon = interest.icon
            const isActive = activeCard === interest.id

            return (
              <Card
                key={interest.id}
                className={`p-6 sm:p-8 cursor-pointer transition-all duration-300 bg-card border-2 ${
                  isActive
                    ? "shadow-2xl -translate-y-2 sm:-translate-y-3 border-primary/50 scale-[1.02] sm:scale-105"
                    : "shadow-lg hover:shadow-xl hover:-translate-y-2 hover:border-primary/30"
                }`}
                onMouseEnter={() => setActiveCard(interest.id)}
                onMouseLeave={() => setActiveCard(null)}
                onClick={() => setActiveCard(activeCard === interest.id ? null : interest.id)}
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <div
                    className={`relative p-4 sm:p-5 bg-gradient-to-br ${interest.gradient} rounded-2xl transition-transform ${isActive ? "scale-110 rotate-3" : ""}`}
                  >
                    <Icon className={`h-8 w-8 sm:h-10 sm:w-10 ${interest.iconColor}`} />
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl animate-pulse" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">{interest.title}</h3>
                    <p className="text-muted-foreground mb-3 sm:mb-4 leading-relaxed text-sm sm:text-base">
                      {interest.description}
                    </p>

                    <div
                      className={`flex flex-wrap gap-2 transition-all duration-300 ${
                        isActive ? "opacity-100 translate-y-0" : "opacity-80 translate-y-1"
                      }`}
                    >
                      {interest.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs sm:text-sm px-2 sm:px-3 py-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
