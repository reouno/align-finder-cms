import Link from "next/link"
import { cn } from "@/lib/utils"

interface CategoryTileProps {
  title: string
  href: string
  imageSrc: string
  className?: string
}

export function CategoryTile({ title, href, imageSrc, className }: CategoryTileProps) {
  return (
    <Link href={href} className={cn("group relative block overflow-hidden", className)}>
      <div className="aspect-square relative">
        {/* Image */}
        <img
          src={imageSrc}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-black/20" />

        {/* Text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h3 className="text-white text-xl md:text-2xl font-bold uppercase text-center px-4">
            {title}
          </h3>
        </div>
      </div>
    </Link>
  )
}
