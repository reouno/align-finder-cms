import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingStarsProps {
  rating: number // 0-5
  maxStars?: number
  size?: "sm" | "md" | "lg"
  showNumber?: boolean
  className?: string
}

export function RatingStars({
  rating,
  maxStars = 5,
  size = "md",
  showNumber = false,
  className
}: RatingStarsProps) {
  const sizeClasses = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5"
  }

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {[...Array(maxStars)].map((_, i) => {
        const fillPercentage = Math.max(0, Math.min(1, rating - i))

        return (
          <div key={i} className="relative">
            <Star className={cn(sizeClasses[size], "text-muted")} />
            {fillPercentage > 0 && (
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercentage * 100}%` }}
              >
                <Star className={cn(sizeClasses[size], "fill-accent text-accent")} />
              </div>
            )}
          </div>
        )
      })}
      {showNumber && (
        <span className="text-sm font-semibold ml-1">{rating.toFixed(1)}</span>
      )}
    </div>
  )
}
