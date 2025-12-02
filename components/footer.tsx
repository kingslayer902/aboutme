"use client"

import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-muted-foreground flex items-center justify-center gap-2 text-lg">
          Made with <Heart className="h-5 w-5 text-red-500 fill-red-500" /> by Ezra
        </p>
        <p className="text-sm text-muted-foreground mt-2">Thanks udah mampir ke website saya! 👋</p>
      </div>
    </footer>
  )
}
