import Link from "next/link"
import { Star } from "lucide-react"
import { CategoryTile } from "@/components/category-tile"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

// Dummy data
const categories = [
  { title: "Face Procedures", href: "/procedures/face", image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=400&fit=crop" },
  { title: "Body Contouring", href: "/procedures/body", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop" },
  { title: "Skin Treatments", href: "/procedures/skin", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=400&fit=crop" },
  { title: "Non-Surgical", href: "/procedures/non-surgical", image: "https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=400&h=400&fit=crop" },
]

const providers = [
  { name: "Dr. Tanaka Yuki", slug: "tanaka-yuki", specialty: "Plastic Surgery", location: "Tokyo", years: 15, rating: 4.9, reviews: 234 },
  { name: "Dr. Sato Kenji", slug: "sato-kenji", specialty: "Dermatology", location: "Osaka", years: 12, rating: 4.8, reviews: 189 },
  { name: "Dr. Yamamoto Aiko", slug: "yamamoto-aiko", specialty: "Cosmetic Surgery", location: "Fukuoka", years: 18, rating: 5.0, reviews: 312 },
]

export default function Home() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="py-20 md:py-32 px-6">
        <div className="container max-w-[1280px] mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            RealSelf JP
          </h1>
          <p className="text-xl md:text-2xl text-accent font-semibold">
            美容医療の、すべてがここに
          </p>
        </div>
      </section>

      {/* Category Tiles */}
      <section className="py-16 px-6">
        <div className="container max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <CategoryTile
                key={category.title}
                title={category.title}
                href={category.href}
                imageSrc={category.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Providers */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container max-w-[1280px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Providers</h2>
            <Link href="/providers" className="text-sm text-muted-foreground hover:underline">
              VIEW ALL →
            </Link>
          </div>

          {/* Provider Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((provider) => (
              <Card key={provider.name} className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={`https://i.pravatar.cc/150?u=${provider.name}`} />
                      <AvatarFallback>{provider.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Link href={`/doctor/${provider.slug}`}>
                        <h3 className="font-bold text-lg mb-1 hover:text-accent transition-colors">{provider.name}</h3>
                      </Link>
                      <p className="text-sm text-muted-foreground mb-2">{provider.specialty}</p>
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="text-sm font-semibold">{provider.rating}</span>
                        <span className="text-sm text-muted-foreground">({provider.reviews})</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                    <Badge variant="secondary">{provider.location}</Badge>
                    <span>{provider.years} years experience</span>
                  </div>
                </CardContent>
                <CardFooter className="p-0 gap-2">
                  <Button size="sm" className="flex-1">CONSULTATION</Button>
                  <Link href={`/doctor/${provider.slug}`} className="flex-1">
                    <Button size="sm" variant="outline" className="w-full">PROFILE</Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 px-6">
        <div className="container max-w-[1280px] mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-accent text-accent" />
            ))}
          </div>
          <p className="text-lg font-semibold mb-1">4.9 out of 5 stars</p>
          <p className="text-sm text-muted-foreground">Based on 10,000+ reviews</p>
        </div>
      </section>
    </main>
  )
}
