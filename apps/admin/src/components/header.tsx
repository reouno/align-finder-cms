"use client"

import Link from "next/link"
import { Search, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container max-w-[1280px] mx-auto flex h-16 items-center px-6">
        {/* Logo */}
        <Link href="/" className="mr-8">
          <span className="text-xl font-bold text-foreground">RealSelf JP</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 flex-1">
          <Link href="/procedures" className="text-sm font-medium hover:underline">
            PROCEDURES
          </Link>
          <Link href="/providers" className="text-sm font-medium hover:underline">
            FIND A PROVIDER
          </Link>
          <Link href="/photos" className="text-sm font-medium hover:underline">
            PHOTOS
          </Link>
          <Link href="/reviews" className="text-sm font-medium hover:underline">
            REVIEWS
          </Link>
          <Link href="/qa" className="text-sm font-medium hover:underline">
            Q&A
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" className="hidden md:flex">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="hidden md:flex">
            <User className="h-4 w-4 mr-2" />
            ログイン
          </Button>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
