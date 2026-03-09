"use client"

import { useState } from "react"
import { Menu, X, ArrowRight, Star, Sparkles, MapPin, Phone, Mail, Instagram, Facebook, Heart } from "lucide-react"
import Image from "next/image"

const services = [
  {
    title: "Wedding Decor",
    description: "Transform your special day into a magical celebration with our bespoke wedding decorations, from intimate ceremonies to grand receptions.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    icon: Heart,
  },
  {
    title: "Corporate Events",
    description: "Elevate your brand with stunning event design. Product launches, galas, and conferences that leave lasting impressions.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    icon: Sparkles,
  },
  {
    title: "Birthday & Celebrations",
    description: "From milestone birthdays to anniversary parties, we create personalized themes that reflect your unique style.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80",
    icon: Star,
  },
]

const portfolio = [
  {
    title: "Traditional Naming Ceremony",
    category: "Ceremony",
    image: "/images/gallery-1.jpeg",
  },
  {
    title: "Chess Theme Birthday - Kiyansh",
    category: "Birthday",
    image: "/images/gallery-2.jpeg",
  },
  {
    title: "Ice Cream Theme Birthday - Suhani",
    category: "Birthday",
    image: "/images/gallery-3.jpeg",
  },
  {
    title: "Jurassic Park Theme - Viaan",
    category: "Birthday",
    image: "/images/gallery-4.jpeg",
  },
]

const testimonials = [
  {
    quote: "Gleaming Vibes transformed our wedding into a fairytale. Every detail was absolutely perfect, beyond our wildest dreams.",
    author: "Priya & Rahul",
    event: "Wedding Reception",
    rating: 5,
  },
  {
    quote: "The creativity and attention to detail was extraordinary. Our guests are still talking about the decor months later!",
    author: "Anita Sharma",
    event: "50th Birthday Celebration",
    rating: 5,
  },
  {
    quote: "Professional, creative, and absolutely dedicated. They brought our vision to life in ways we never imagined possible.",
    author: "Vikram Enterprises",
    event: "Annual Gala",
    rating: 5,
  },
]

const stats = [
  { number: "500+", label: "Events Decorated" },
  { number: "8+", label: "Years Experience" },
  { number: "100%", label: "Happy Clients" },
  { number: "50+", label: "Themes Created" },
]

const navItems = ["Services", "Portfolio", "About", "Contact"]

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/images/logo.jpeg"
              alt="Gleaming Vibes"
              width={50}
              height={50}
              className="rounded-full"
            />
            <span className="font-serif text-xl font-semibold tracking-tight hidden sm:block">
              Gleaming Vibes
            </span>
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium rounded-md hover:bg-primary/90 transition-colors"
            >
              Ask Me A Decor
            </a>
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-b border-border px-6 py-4">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block py-3 text-foreground font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              className="block mt-4 text-center bg-primary text-primary-foreground px-5 py-3 font-medium rounded-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Ask Me A Decor
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center pt-20 px-6 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-32 right-10 text-accent/20 hidden lg:block">
          <Sparkles className="size-24" />
        </div>
        <div className="absolute bottom-32 left-10 text-accent/20 hidden lg:block">
          <Star className="size-16" />
        </div>
        
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-6">
              <Sparkles className="size-4" />
              <span className="text-sm font-medium">Premium Event Decor</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] tracking-tight text-balance">
              Where Every Event{" "}
              <span className="text-primary">Gleams</span> with Elegance
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed">
              Transform your celebrations into unforgettable experiences. From dreamy weddings to spectacular corporate events, we bring your vision to life with exquisite decor.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-medium rounded-md hover:bg-primary/90 transition-colors"
              >
                Ask Me A Decor
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-4 font-medium rounded-md hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                View Our Work
              </a>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/5] relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80"
                alt="Elegant event decoration"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground px-6 py-4 rounded-xl shadow-lg hidden sm:block">
              <p className="text-xs font-medium uppercase tracking-widest opacity-80">Trusted by</p>
              <p className="font-serif text-2xl font-semibold">500+ Happy Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-border bg-secondary/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-3xl md:text-4xl font-semibold text-primary">{stat.number}</p>
                <p className="mt-2 text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-accent mb-4">Our Services</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium leading-tight text-balance">
              Creating Magical Moments for Every Occasion
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.title} className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <service.icon className="size-8 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                  <a href="#contact" className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-primary hover:gap-3 transition-all">
                    Get Quote <ArrowRight className="size-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-square relative overflow-hidden rounded-2xl">
                <Image
                  src="/images/logo.jpeg"
                  alt="Gleaming Vibes Logo"
                  fill
                  className="object-contain p-8 bg-primary"
                />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-accent mb-4">About Us</p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
                Your Vision, Our Passion
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                At Gleaming Vibes, we believe every celebration deserves to shine. With over 8 years of experience in event decoration, we have transformed countless venues into breathtaking spaces that leave lasting impressions.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                From elegant weddings to vibrant birthday parties, sophisticated corporate events to intimate gatherings, our team of creative designers works tirelessly to bring your unique vision to life with meticulous attention to detail.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full">
                  <Star className="size-4 text-accent" />
                  <span className="text-sm font-medium">Custom Themes</span>
                </div>
                <div className="flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full">
                  <Heart className="size-4 text-accent" />
                  <span className="text-sm font-medium">Personalized Service</span>
                </div>
                <div className="flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full">
                  <Sparkles className="size-4 text-accent" />
                  <span className="text-sm font-medium">Premium Quality</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-accent mb-4">Our Portfolio</p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium">Recent Creations</h2>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-4 transition-all">
              View All Projects <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolio.map((item, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="aspect-[3/4] relative overflow-hidden rounded-xl mb-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <p className="text-white/80 text-xs uppercase tracking-widest mb-1">{item.category}</p>
                    <h3 className="text-white font-serif text-lg font-medium">{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-medium uppercase tracking-widest text-primary-foreground/70 mb-4">Testimonials</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-8">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="size-5 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="text-primary-foreground leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-primary-foreground/70">{testimonial.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-accent text-accent-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <Sparkles className="size-12 mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6 text-balance">
            Ready to Make Your Event Gleam?
          </h2>
          <p className="text-accent-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
            Let us transform your celebration into an unforgettable experience. Contact us today for a free consultation and quote.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-medium rounded-md hover:bg-primary/90 transition-colors"
          >
            Ask Me A Decor
            <ArrowRight className="size-4" />
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-accent mb-4">Contact Us</p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium mb-6">
                Let&apos;s Create Magic Together
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
                Share your vision with us. We&apos;d love to hear about your upcoming event and discuss how we can make it truly special.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="size-5 text-primary" />
                  </div>
                  <span>Your City, India</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="size-5 text-primary" />
                  </div>
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="size-5 text-primary" />
                  </div>
                  <span>hello@gleamingvibes.com</span>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="#" className="size-12 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Instagram className="size-5" />
                </a>
                <a href="#" className="size-12 rounded-full border-2 border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Facebook className="size-5" />
                </a>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-8">
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 bg-background border border-border rounded-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-4 py-3 bg-background border border-border rounded-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-background border border-border rounded-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="event-type" className="block text-sm font-medium mb-2">Event Type</label>
                  <select
                    id="event-type"
                    className="w-full px-4 py-3 bg-background border border-border rounded-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    <option>Wedding Decor</option>
                    <option>Birthday Party</option>
                    <option>Corporate Event</option>
                    <option>Anniversary Celebration</option>
                    <option>Baby Shower</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Tell us about your event</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 bg-background border border-border rounded-md focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    placeholder="Describe your dream event, theme ideas, venue details..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 font-medium rounded-md hover:bg-primary/90 transition-colors"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.jpeg"
                alt="Gleaming Vibes"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-serif text-lg font-semibold">Gleaming Vibes</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              2024 Gleaming Vibes. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
