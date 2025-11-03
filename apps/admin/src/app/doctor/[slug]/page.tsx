import Link from "next/link"
import { MapPin, Phone, Globe, Calendar, Award, Languages, GraduationCap, Clock, MessageCircle, Image as ImageIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RatingStars } from "@/components/rating-stars"

// Dummy Data
const doctorData = {
  name: "Dr. Robert Colgrove",
  title: "DDS, Board Certified Cosmetic Dentist",
  clinic: "Tokyo Smile Clinic",
  address: "1-2-3 Shibuya, Shibuya-ku, Tokyo 150-0002",
  phone: "+81-3-1234-5678",
  website: "https://example.com",
  avatar: "https://i.pravatar.cc/200?u=colgrove",
  verified: true,
  boardCertified: true,
  rating: 4.9,
  reviewCount: 234,
  answerCount: 156,
  followers: 1234,
  experienceYears: 18,
  languages: ["Japanese", "English", "French"],
  about: "Dr. Robert Colgrove is a board-certified cosmetic dentist with over 18 years of experience in advanced dental procedures. He specializes in smile makeovers, porcelain veneers, and implant dentistry. Dr. Colgrove is committed to providing personalized care and achieving natural-looking results for his patients.\n\nHe completed his dental degree at Tokyo Dental University and further specialized in cosmetic dentistry at the American Academy of Cosmetic Dentistry. He is an active member of several professional organizations and regularly attends international conferences to stay updated with the latest techniques.",
  education: [
    "DDS, Tokyo Dental University (2005)",
    "Fellowship in Cosmetic Dentistry, AACD (2008)",
  ],
  certifications: [
    "Board Certified by Japanese Dental Association",
    "Member of American Academy of Cosmetic Dentistry",
    "Invisalign Certified Provider",
  ],
  awards: [
    "Top Cosmetic Dentist in Tokyo (2022, 2023)",
    "Excellence in Patient Care Award (2021)",
  ],
}

const expertiseAreas = [
  {
    title: "Porcelain Veneers",
    summary: "Transform your smile with custom-designed porcelain veneers. Achieve a natural, long-lasting aesthetic improvement.",
    photosCount: 89,
    reviewsCount: 67,
    qaCount: 23,
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop",
  },
  {
    title: "Dental Implants",
    summary: "Restore missing teeth with state-of-the-art dental implants. Permanent solution for a confident smile.",
    photosCount: 124,
    reviewsCount: 92,
    qaCount: 45,
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop",
  },
  {
    title: "Teeth Whitening",
    summary: "Professional teeth whitening treatments for a brighter, more radiant smile in just one visit.",
    photosCount: 56,
    reviewsCount: 143,
    qaCount: 31,
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=300&fit=crop",
  },
]

const reviews = [
  { author: "Yuki T.", rating: 5, date: "2024-01-15", body: "Dr. Colgrove is amazing! I was nervous about getting veneers, but he made the entire process comfortable and explained everything clearly. My new smile has completely changed my confidence. Highly recommend!" },
  { author: "Michael S.", rating: 5, date: "2023-12-20", body: "Professional, skilled, and genuinely caring. The clinic is modern and clean. Dr. Colgrove took the time to understand exactly what I wanted and delivered perfect results." },
  { author: "Ayumi K.", rating: 4.5, date: "2023-11-10", body: "Very happy with my teeth whitening results! The staff is friendly and the appointment was on time. The only minor issue was parking, but that's not the clinic's fault." },
]

const photos = [
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1609840114035-3c981407e31f?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop&q=80",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400&h=300&fit=crop&q=80",
]

const qaItems = [
  { question: "What is the recovery time for dental implants?", answers: 12 },
  { question: "Are porcelain veneers reversible?", answers: 8 },
  { question: "How long do teeth whitening results last?", answers: 15 },
  { question: "Do you offer payment plans?", answers: 5 },
]

const clinicHours = [
  { day: "Monday", hours: "9:00 AM - 6:00 PM" },
  { day: "Tuesday", hours: "9:00 AM - 6:00 PM" },
  { day: "Wednesday", hours: "9:00 AM - 6:00 PM" },
  { day: "Thursday", hours: "9:00 AM - 6:00 PM" },
  { day: "Friday", hours: "9:00 AM - 5:00 PM" },
  { day: "Saturday", hours: "10:00 AM - 3:00 PM" },
  { day: "Sunday", hours: "Closed" },
]

const pricing = [
  { procedure: "Porcelain Veneers (per tooth)", range: "¥80,000 - ¥150,000" },
  { procedure: "Dental Implant (single)", range: "¥250,000 - ¥400,000" },
  { procedure: "Professional Teeth Whitening", range: "¥30,000 - ¥50,000" },
  { procedure: "Initial Consultation", range: "¥5,000" },
]

export default function DoctorPage({ params }: { params: { slug: string } }) {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="bg-muted/30 border-b">
        <div className="container max-w-[1280px] mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Avatar */}
            <div className="md:col-span-3">
              <div className="relative inline-block">
                <Avatar className="h-40 w-40 md:h-48 md:w-48">
                  <AvatarImage src={doctorData.avatar} />
                  <AvatarFallback>{doctorData.name[0]}</AvatarFallback>
                </Avatar>
                {doctorData.verified && (
                  <Badge className="absolute bottom-2 right-2 bg-accent">Verified</Badge>
                )}
              </div>
            </div>

            {/* Doctor Info */}
            <div className="md:col-span-6">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
                {doctorData.name}
              </h1>
              <p className="text-lg text-muted-foreground mb-4">{doctorData.title}</p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{doctorData.clinic}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{doctorData.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a href={`tel:${doctorData.phone}`} className="hover:underline">{doctorData.phone}</a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <a href={doctorData.website} className="hover:underline" target="_blank" rel="noopener noreferrer">
                    Visit Website
                  </a>
                </div>
              </div>

              {/* Rating Meta */}
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <RatingStars rating={doctorData.rating} showNumber />
                  <span className="text-muted-foreground">({doctorData.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MessageCircle className="h-4 w-4" />
                  <span>{doctorData.answerCount} answers</span>
                </div>
                <div className="text-muted-foreground">{doctorData.followers} followers</div>
              </div>

              {doctorData.boardCertified && (
                <div className="mt-4">
                  <Badge variant="secondary">Board Certified</Badge>
                </div>
              )}
            </div>

            {/* CTA */}
            <div className="md:col-span-3 flex flex-col gap-3">
              <Button size="lg" className="w-full">GET A CONSULTATION</Button>
              <Button size="lg" variant="outline" className="w-full">REQUEST PRICING</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sub Navigation */}
      <nav className="border-b bg-background">
        <div className="container max-w-[1280px] mx-auto px-6">
          <div className="flex items-center gap-8 overflow-x-auto">
            {["Expertise", "About", "Reviews", "Photos", "Location", "Q&A", "Pricing"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="py-4 text-sm font-medium hover:text-accent border-b-2 border-transparent hover:border-accent transition-colors whitespace-nowrap"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Areas of Expertise */}
      <section id="expertise" className="py-20 px-6">
        <div className="container max-w-[1280px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Areas of Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertiseAreas.map((area) => (
              <Card key={area.title}>
                <img src={area.image} alt={area.title} className="w-full h-48 object-cover" />
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold uppercase mb-3">{area.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{area.summary}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <ImageIcon className="h-3 w-3" />
                      {area.photosCount}
                    </span>
                    <span>{area.reviewsCount} reviews</span>
                    <span>{area.qaCount} Q&A</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 bg-muted/30">
        <div className="container max-w-[1280px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">About Dr. {doctorData.name.split(" ")[1]}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <p className="text-base leading-relaxed mb-4 whitespace-pre-line">{doctorData.about}</p>
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="h-5 w-5 text-accent" />
                  <h3 className="font-bold">Education</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {doctorData.education.map((edu, i) => (
                    <li key={i}>{edu}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Award className="h-5 w-5 text-accent" />
                  <h3 className="font-bold">Certifications</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {doctorData.certifications.map((cert, i) => (
                    <li key={i}>{cert}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Award className="h-5 w-5 text-accent" />
                  <h3 className="font-bold">Awards</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {doctorData.awards.map((award, i) => (
                    <li key={i}>{award}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Languages className="h-5 w-5 text-accent" />
                  <h3 className="font-bold">Languages</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {doctorData.languages.map((lang) => (
                    <Badge key={lang} variant="secondary">{lang}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="h-5 w-5 text-accent" />
                  <h3 className="font-bold">Experience</h3>
                </div>
                <p className="text-sm text-muted-foreground">{doctorData.experienceYears} years in practice</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 px-6">
        <div className="container max-w-[1280px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Patient Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">{doctorData.rating}</div>
              <RatingStars rating={doctorData.rating} size="lg" className="justify-center mb-2" />
              <p className="text-sm text-muted-foreground">{doctorData.reviewCount} reviews</p>
            </div>
            <div className="md:col-span-2 space-y-2">
              {[5, 4, 3, 2, 1].map((stars) => {
                const percentage = stars === 5 ? 80 : stars === 4 ? 15 : 5
                return (
                  <div key={stars} className="flex items-center gap-3">
                    <span className="text-sm w-8">{stars}★</span>
                    <div className="flex-1 h-2 bg-muted overflow-hidden">
                      <div className="h-full bg-accent" style={{ width: `${percentage}%` }} />
                    </div>
                    <span className="text-sm text-muted-foreground w-12 text-right">{percentage}%</span>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="space-y-6">
            {reviews.map((review, i) => (
              <Card key={i} className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold">{review.author}</p>
                    <RatingStars rating={review.rating} size="sm" />
                  </div>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
                <p className="text-sm leading-relaxed">{review.body}</p>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline">See All Reviews</Button>
          </div>
        </div>
      </section>

      {/* Photos */}
      <section id="photos" className="py-20 px-6 bg-muted/30">
        <div className="container max-w-[1280px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Before & After Photos</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo, i) => (
              <div key={i} className="aspect-square overflow-hidden">
                <img src={photo} alt={`Case ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Q&A */}
      <section id="q&a" className="py-20 px-6">
        <div className="container max-w-[1280px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Questions & Answers</h2>
          <div className="space-y-4">
            {qaItems.map((qa, i) => (
              <Card key={i} className="p-6 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-semibold mb-1">{qa.question}</p>
                    <p className="text-sm text-muted-foreground">{qa.answers} answers from providers</p>
                  </div>
                  <MessageCircle className="h-5 w-5 text-muted-foreground" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-20 px-6 bg-muted/30">
        <div className="container max-w-[1280px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Location & Hours</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="aspect-video overflow-hidden mb-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.747380815438!2d139.6992735!3d35.6617773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188b5a1b8e4b6d%3A0x3c8a1f3b3c8a1f3b!2sShibuya%2C%20Tokyo!5e0!3m2!1sen!2sjp!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-semibold">{doctorData.clinic}</p>
                    <p className="text-sm text-muted-foreground">{doctorData.address}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Phone className="h-4 w-4 mr-2" />
                    Call
                  </Button>
                  <Button size="sm" variant="outline">
                    <MapPin className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-accent" />
                Clinic Hours
              </h3>
              <div className="space-y-2">
                {clinicHours.map((schedule) => (
                  <div key={schedule.day} className="flex justify-between text-sm py-2 border-b">
                    <span className="font-medium">{schedule.day}</span>
                    <span className="text-muted-foreground">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="container max-w-[1280px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Pricing Guide</h2>
          <p className="text-muted-foreground mb-8">
            Prices may vary based on individual needs and treatment complexity. Please contact us for a personalized quote.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pricing.map((item, i) => (
              <Card key={i} className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold mb-1">{item.procedure}</p>
                    <p className="text-sm text-muted-foreground">Price range</p>
                  </div>
                  <p className="text-lg font-bold text-accent">{item.range}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button size="lg">Request Detailed Pricing</Button>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-6 bg-primary text-primary-foreground">
        <div className="container max-w-[1280px] mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Smile?</h2>
          <p className="text-lg mb-8 opacity-90">
            Schedule a consultation with Dr. {doctorData.name.split(" ")[1]} today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-background text-foreground hover:bg-background/90">
              GET A CONSULTATION
            </Button>
            <Button size="lg" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10">
              REQUEST PRICING
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
