"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Search, User, ShoppingBag, ChevronDown, Menu, Package, X, Crown, HelpCircle } from "lucide-react"
import { Leaf } from "lucide-react"

export function SiteHeader() {
  const [cartCount] = useState(3)
  const [showShopDropdown, setShowShopDropdown] = useState(false)
  const [showResourcesDropdown, setShowResourcesDropdown] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-[1000] w-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
      <div className="bg-gradient-to-r from-[#1a4d3e] to-[#2d6a5a] text-white py-2 text-center text-sm">
        <div className="container mx-auto px-4 flex items-center justify-center gap-2">
          <Crown className="h-4 w-4 text-[#D4AF37]" />
          <span>
            Subscribe & Save up to 25% |{" "}
            <Link href="/subscription" className="underline font-semibold hover:text-[#D4AF37] transition-colors">
              Join Now
            </Link>
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-10">
        <div className="flex h-[50px] md:h-[70px] items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Leaf className="h-6 w-6 md:h-7 md:w-7 text-[#1a4d3e]" />
            <span className="text-[16px] md:text-[20px] font-semibold text-[#1a4d3e] tracking-tight font-[family-name:var(--font-montserrat)]">
              TOXNIL
            </span>
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden md:flex items-center gap-8 ml-12">
            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowShopDropdown(true)}
              onMouseLeave={() => setShowShopDropdown(false)}
            >
              <button className="flex items-center gap-1 text-[14px] font-medium text-[#5a7a77] hover:text-[#1a4d3e] hover:underline transition-colors cursor-pointer font-[family-name:var(--font-inter)]">
                Shop
                <ChevronDown className="h-4 w-4" />
              </button>
              {showShopDropdown && (
                <div className="absolute top-full left-0 mt-2 min-w-[180px] bg-white border border-[#E8E8E8] rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.12)] py-4 animate-in fade-in-0 zoom-in-95 duration-200">
                  <Link
                    href="/products"
                    className="block px-5 py-3 text-[14px] text-[#5a7a77] hover:bg-[#F5F5F5] hover:text-[#1a4d3e] transition-colors"
                  >
                    All Products
                  </Link>
                  <Link
                    href="/products?category=bundles"
                    className="block px-5 py-3 text-[14px] text-[#5a7a77] hover:bg-[#F5F5F5] hover:text-[#1a4d3e] transition-colors"
                  >
                    Wellness Bundles
                  </Link>
                  <Link
                    href="/products?category=new"
                    className="block px-5 py-3 text-[14px] text-[#5a7a77] hover:bg-[#F5F5F5] hover:text-[#1a4d3e] transition-colors"
                  >
                    New Arrivals
                  </Link>
                  <Link
                    href="/products?category=bestsellers"
                    className="block px-5 py-3 text-[14px] text-[#5a7a77] hover:bg-[#F5F5F5] hover:text-[#1a4d3e] transition-colors"
                  >
                    Best Sellers
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/subscription"
              className="flex items-center gap-1 text-[14px] font-medium text-[#D4AF37] hover:text-[#c9a432] transition-colors font-[family-name:var(--font-inter)]"
            >
              <Crown className="h-4 w-4" />
              Subscribe
            </Link>

            {/* Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setShowResourcesDropdown(true)}
              onMouseLeave={() => setShowResourcesDropdown(false)}
            >
              <button className="flex items-center gap-1 text-[14px] font-medium text-[#5a7a77] hover:text-[#1a4d3e] hover:underline transition-colors cursor-pointer font-[family-name:var(--font-inter)]">
                Resources
                <ChevronDown className="h-4 w-4" />
              </button>
              {showResourcesDropdown && (
                <div className="absolute top-full left-0 mt-2 min-w-[180px] bg-white border border-[#E8E8E8] rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.12)] py-4 animate-in fade-in-0 zoom-in-95 duration-200">
                  <Link
                    href="/about"
                    className="block px-5 py-3 text-[14px] text-[#5a7a77] hover:bg-[#F5F5F5] hover:text-[#1a4d3e] transition-colors"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/about#technology"
                    className="block px-5 py-3 text-[14px] text-[#5a7a77] hover:bg-[#F5F5F5] hover:text-[#1a4d3e] transition-colors"
                  >
                    Our Technology
                  </Link>
                  <Link
                    href="/contact"
                    className="block px-5 py-3 text-[14px] text-[#5a7a77] hover:bg-[#F5F5F5] hover:text-[#1a4d3e] transition-colors"
                  >
                    Contact
                  </Link>
                  <Link
                    href="/faq"
                    className="block px-5 py-3 text-[14px] text-[#5a7a77] hover:bg-[#F5F5F5] hover:text-[#1a4d3e] transition-colors"
                  >
                    FAQ & Help
                  </Link>
                  <Link
                    href="/blog"
                    className="block px-5 py-3 text-[14px] text-[#5a7a77] hover:bg-[#F5F5F5] hover:text-[#1a4d3e] transition-colors"
                  >
                    Blog
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/faq"
              className="flex items-center gap-1 text-[14px] font-medium text-[#5a7a77] hover:text-[#1a4d3e] hover:underline transition-colors font-[family-name:var(--font-inter)]"
            >
              <HelpCircle className="h-4 w-4" />
              Help
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Track Order Button - Hidden on Mobile */}
            <Link href="/account" className="hidden md:block">
              <Button
                variant="outline"
                className="border-2 border-[#1a4d3e] text-[#1a4d3e] bg-transparent hover:bg-[#1a4d3e] hover:text-white rounded-full px-5 py-2 text-[13px] font-medium transition-all duration-300 font-[family-name:var(--font-inter)]"
              >
                <Package className="h-4 w-4 mr-2" />
                Track your order
              </Button>
            </Link>

            {/* Search Icon */}
            <button className="text-[#1a4d3e] hover:text-[#5a7a77] transition-colors" aria-label="Search">
              <Search className="h-6 w-6" />
            </button>

            {/* User Account Icon */}
            <Link href="/account" className="text-[#1a4d3e] hover:text-[#5a7a77] transition-colors">
              <User className="h-6 w-6" />
            </Link>

            {/* Shopping Cart Icon with Badge */}
            <Link href="/cart" className="relative text-[#1a4d3e] hover:text-[#5a7a77] transition-colors">
              <ShoppingBag className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-[#FF6B35] text-white text-[11px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-[#1a4d3e]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#E8E8E8] animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-3">
              <Link
                href="/products"
                className="text-[14px] font-medium text-[#5a7a77] hover:text-[#1a4d3e] py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop All Products
              </Link>
              <Link
                href="/subscription"
                className="flex items-center gap-2 text-[14px] font-medium text-[#D4AF37] hover:text-[#c9a432] py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Crown className="h-4 w-4" />
                Subscribe & Save
              </Link>
              <Link
                href="/about"
                className="text-[14px] font-medium text-[#5a7a77] hover:text-[#1a4d3e] py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/faq"
                className="text-[14px] font-medium text-[#5a7a77] hover:text-[#1a4d3e] py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                FAQ & Help
              </Link>
              <Link
                href="/contact"
                className="text-[14px] font-medium text-[#5a7a77] hover:text-[#1a4d3e] py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/account"
                className="text-[14px] font-medium text-[#5a7a77] hover:text-[#1a4d3e] py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                My Account
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
