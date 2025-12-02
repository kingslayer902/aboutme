"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, TrendingUp, Flame } from "lucide-react"

const favorites = {
  anime: [
    { title: "One Punchman", genre: "Action, Adventure", rating: 5, status: "Ongoing" },
    { title: "Attack on Titan", genre: "Action, Drama", rating: 5, status: "Completed" },
    { title: "Jujutsu Kaisen", genre: "Action, Supernatural", rating: 5, status: "Ongoing" },
    { title: "Demon Slayer", genre: "Action, Historical", rating: 5, status: "Ongoing" },
  ],
  manhwa: [
    { title: "Solo Leveling", genre: "Action, Fantasy", rating: 5, status: "Completed" },
    { title: "Omniscient Reader", genre: "Action, Fantasy", rating: 5, status: "Ongoing" },
    { title: "The Beginning After The End", genre: "Action, Isekai", rating: 5, status: "Ongoing" },
    { title: "Return of the Mount Hua Sect", genre: "Martial Arts, Regression", rating: 5, status: "Ongoing" },
  ],
}

export function FavoritesSection() {
  const [activeTab, setActiveTab] = useState<"anime" | "manhwa">("anime")

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-4 px-3 sm:px-4 py-2 bg-secondary/10 rounded-full">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 text-secondary fill-secondary" />
            <span className="text-xs sm:text-sm font-semibold text-secondary">My Favorites</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3 sm:mb-4">
            Anime & Manhwa{" "}
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Favorit</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground">Beberapa yang paling berkesan dan worth it banget!</p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-8 sm:mb-12">
          <Button
            size="lg"
            variant={activeTab === "anime" ? "default" : "outline"}
            onClick={() => setActiveTab("anime")}
            className="text-base sm:text-lg px-6 sm:px-8 w-full sm:w-auto"
          >
            <Flame className="mr-2 h-5 w-5" />
            Anime
          </Button>
          <Button
            size="lg"
            variant={activeTab === "manhwa" ? "default" : "outline"}
            onClick={() => setActiveTab("manhwa")}
            className="text-base sm:text-lg px-6 sm:px-8 w-full sm:w-auto"
          >
            <TrendingUp className="mr-2 h-5 w-5" />
            Manhwa
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {favorites[activeTab].map((item, index) => (
            <Card
              key={item.title}
              className="p-5 sm:p-6 hover:shadow-xl transition-all hover:-translate-y-1 bg-card border-2 hover:border-primary/30 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-3 sm:mb-4 gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm">{item.genre}</p>
                </div>
                <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-primary text-primary" />
                  ))}
                </div>
              </div>

              <Badge variant={item.status === "Ongoing" ? "default" : "secondary"} className="text-xs sm:text-sm">
                {item.status}
              </Badge>
            </Card>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-8 sm:mt-12 text-base sm:text-lg">
          Masih banyak lagi yang lainnya! List ini selalu update 🎯
        </p>
      </div>
    </section>
  )
}
