"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ShoppingBag, ArrowUp, X, Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

// Sections for progress tracking
const sections = [
  { id: "hero", label: "Hero" },
  { id: "education", label: "Education" },
  { id: "reviews", label: "Reviews" },
  { id: "shop", label: "Shop" },
]

// Sample cart items
const initialCartItems = [
  { id: 1, name: "Nano Curcumin Plus", price: 49.99, quantity: 1, image: "/curcumin-supplement-bottle.jpg" },
  { id: 2, name: "Bio-Enhanced Omega-3", price: 39.99, quantity: 2, image: "/omega-3-fish-oil-bottle.jpg" },
]

export function StickyUIElements() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [showShopNow, setShowShopNow] = useState(false)
  const [activeSection, setActiveSection] = useState(0)
  const [showMiniCart, setShowMiniCart] = useState(false)
  const [cartItems, setCartItems] = useState(initialCartItems)

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrollTop / docHeight) * 100
      setScrollProgress(progress)

      // Show back to top after scrolling 800px (roughly 3 sections)
      setShowBackToTop(scrollTop > 800)

      // Show shop now button after hero section (after 400px)
      setShowShopNow(scrollTop > 400)

      // Determine active section based on scroll position
      const sectionElements = sections.map((s) => document.getElementById(s.id))
      const viewportMiddle = scrollTop + window.innerHeight / 2

      sectionElements.forEach((el, index) => {
        if (el) {
          const rect = el.getBoundingClientRect()
          const elementTop = rect.top + scrollTop
          const elementBottom = elementTop + rect.height

          if (viewportMiddle >= elementTop && viewportMiddle < elementBottom) {
            setActiveSection(index)
          }
        }
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // Initial check
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const updateQuantity = (id: number, delta: number) => {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)),
    )
  }

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[1100] h-1 bg-gray-200/50">
        <div
          className="h-full bg-gradient-to-r from-[#1a4d3e] via-[#2d6a5a] to-[#D4AF37] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Section Progress Dots - Left side */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-[900] hidden lg:flex flex-col gap-4">
        {sections.map((section, index) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className="group relative flex items-center gap-3"
            aria-label={`Go to ${section.label}`}
          >
            <div
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeSection === index
                  ? "bg-[#1a4d3e] scale-125 shadow-[0_0_10px_rgba(26,77,62,0.5)]"
                  : "bg-gray-300 hover:bg-[#5a7a77] hover:scale-110"
              }`}
            />
            <span
              className={`absolute left-6 px-2 py-1 text-xs font-medium rounded bg-[#1a4d3e] text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap ${
                activeSection === index ? "opacity-100" : ""
              }`}
            >
              {section.label}
            </span>
          </button>
        ))}
      </div>

      {/* Floating Shop Now Button - Right side */}
      <div
        className={`fixed right-6 bottom-32 z-[900] transition-all duration-500 ${
          showShopNow ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20 pointer-events-none"
        }`}
      >
        <Link href="/products">
          <Button className="bg-gradient-to-r from-[#1a4d3e] to-[#2d6a5a] hover:from-[#2d6a5a] hover:to-[#1a4d3e] text-white px-6 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow font-semibold">
            <ShoppingBag className="h-5 w-5 mr-2" />
            Shop Now
          </Button>
        </Link>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed right-6 bottom-20 z-[900] w-12 h-12 rounded-full bg-[#1a4d3e] text-white shadow-lg hover:shadow-xl hover:bg-[#2d6a5a] transition-all duration-500 flex items-center justify-center ${
          showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>

      {/* Sticky Mini Cart Toggle */}
      <button
        onClick={() => setShowMiniCart(!showMiniCart)}
        className={`fixed right-6 bottom-6 z-[900] w-14 h-14 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#c9a432] text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center ${
          showShopNow ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-label="Toggle mini cart"
      >
        <ShoppingBag className="h-6 w-6" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#FF6B35] text-white text-xs font-bold flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>

      {/* Mini Cart Panel */}
      <div
        className={`fixed right-6 bottom-24 z-[950] w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 transition-all duration-300 overflow-hidden ${
          showMiniCart ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gradient-to-r from-[#1a4d3e] to-[#2d6a5a]">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Your Cart ({cartCount})
          </h3>
          <button onClick={() => setShowMiniCart(false)} className="text-white/80 hover:text-white transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="max-h-64 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-500 py-4">Your cart is empty</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-3 p-2 bg-gray-50 rounded-lg">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-emerald-50 flex-shrink-0">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-900 truncate">{item.name}</h4>
                  <p className="text-sm text-[#1a4d3e] font-semibold">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-6 h-6 rounded bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-6 h-6 rounded bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="ml-auto text-red-500 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="text-lg font-bold text-[#1a4d3e]">${cartTotal.toFixed(2)}</span>
            </div>
            <Link href="/cart" className="block">
              <Button className="w-full bg-[#1a4d3e] hover:bg-[#2d6a5a] text-white">View Cart</Button>
            </Link>
            <Link href="/checkout" className="block">
              <Button
                variant="outline"
                className="w-full border-[#1a4d3e] text-[#1a4d3e] hover:bg-[#1a4d3e] hover:text-white bg-transparent"
              >
                Checkout
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
