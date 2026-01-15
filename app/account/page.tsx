"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  ChevronRight,
  Truck,
  CheckCircle,
  Clock,
  Star,
  Edit2,
  Trash2,
  Plus,
} from "lucide-react"
import { SiteHeader } from "@/components/site-header"

// Mock user data
const userData = {
  name: "John Smith",
  email: "john.smith@email.com",
  phone: "+1 (555) 123-4567",
  memberSince: "January 2025",
  loyaltyPoints: 450,
  tier: "Gold Member",
}

const orders = [
  {
    id: "ORD-2026-001",
    date: "Jan 10, 2026",
    status: "Delivered",
    total: 124.97,
    items: [
      { name: "Nano Curcumin Plus", qty: 2, price: 49.99 },
      { name: "Nano Vitamin D3", qty: 1, price: 24.99 },
    ],
  },
  {
    id: "ORD-2026-002",
    date: "Jan 5, 2026",
    status: "Shipped",
    total: 79.98,
    items: [{ name: "Bio-Enhanced Omega-3", qty: 2, price: 39.99 }],
  },
  {
    id: "ORD-2025-089",
    date: "Dec 28, 2025",
    status: "Delivered",
    total: 64.98,
    items: [
      { name: "Advanced Multivitamin", qty: 1, price: 34.99 },
      { name: "Magnesium Complex", qty: 1, price: 29.99 },
    ],
  },
]

const wishlist = [
  { id: 5, name: "CoQ10 Advanced", price: 44.99, image: "/coq10-supplement.jpg", inStock: true },
  { id: 7, name: "Probiotic Elite", price: 39.99, image: "/probiotic-supplement.jpg", inStock: false },
]

const addresses = [
  { id: 1, type: "Home", name: "John Smith", address: "123 Wellness St, Health City, CA 90210", isDefault: true },
  {
    id: 2,
    type: "Office",
    name: "John Smith",
    address: "456 Business Ave, Suite 100, Work Town, CA 90211",
    isDefault: false,
  },
]

const paymentMethods = [
  { id: 1, type: "Visa", last4: "4242", expiry: "12/27", isDefault: true },
  { id: 2, type: "Mastercard", last4: "8888", expiry: "06/26", isDefault: false },
]

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("overview")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "text-emerald-600 bg-emerald-100"
      case "Shipped":
        return "text-blue-600 bg-blue-100"
      case "Processing":
        return "text-yellow-600 bg-yellow-100"
      default:
        return "text-gray-600 bg-gray-100"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Delivered":
        return <CheckCircle className="h-4 w-4" />
      case "Shipped":
        return <Truck className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F3F0]">
      <SiteHeader />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1a4d3e] font-playfair">My Account</h1>
          <p className="text-muted-foreground">Manage your orders, addresses, and preferences</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white shadow-sm p-1 h-auto flex-wrap">
            <TabsTrigger value="overview" className="data-[state=active]:bg-[#1a4d3e] data-[state=active]:text-white">
              <User className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-[#1a4d3e] data-[state=active]:text-white">
              <Package className="h-4 w-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="wishlist" className="data-[state=active]:bg-[#1a4d3e] data-[state=active]:text-white">
              <Heart className="h-4 w-4 mr-2" />
              Wishlist
            </TabsTrigger>
            <TabsTrigger value="addresses" className="data-[state=active]:bg-[#1a4d3e] data-[state=active]:text-white">
              <MapPin className="h-4 w-4 mr-2" />
              Addresses
            </TabsTrigger>
            <TabsTrigger value="payments" className="data-[state=active]:bg-[#1a4d3e] data-[state=active]:text-white">
              <CreditCard className="h-4 w-4 mr-2" />
              Payments
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-[#1a4d3e] data-[state=active]:text-white">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Profile Card */}
              <Card className="p-6 bg-gradient-to-br from-[#1a4d3e] to-[#2d6a5a] text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                    {userData.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{userData.name}</h3>
                    <p className="text-white/80 text-sm">{userData.email}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-white/80">Member since {userData.memberSince}</p>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                    <span className="font-semibold">{userData.tier}</span>
                  </div>
                </div>
              </Card>

              {/* Loyalty Points */}
              <Card className="p-6">
                <h3 className="font-semibold text-[#1a4d3e] mb-4">Loyalty Points</h3>
                <div className="text-4xl font-bold text-[#D4AF37] mb-2">{userData.loyaltyPoints}</div>
                <p className="text-sm text-muted-foreground mb-4">Points available</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Next reward at 500 pts</span>
                    <span className="text-[#1a4d3e] font-semibold">50 more to go!</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#D4AF37] rounded-full" style={{ width: "90%" }} />
                  </div>
                </div>
              </Card>

              {/* Quick Stats */}
              <Card className="p-6">
                <h3 className="font-semibold text-[#1a4d3e] mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Orders</span>
                    <span className="font-semibold">{orders.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Wishlist Items</span>
                    <span className="font-semibold">{wishlist.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Saved Addresses</span>
                    <span className="font-semibold">{addresses.length}</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Recent Orders */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[#1a4d3e]">Recent Orders</h3>
                <Button variant="ghost" size="sm" onClick={() => setActiveTab("orders")} className="text-[#1a4d3e]">
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
              <div className="space-y-4">
                {orders.slice(0, 2).map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-[#F5F3F0] rounded-lg">
                    <div>
                      <p className="font-semibold">{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.date}</p>
                    </div>
                    <div
                      className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm ${getStatusColor(order.status)}`}
                    >
                      {getStatusIcon(order.status)}
                      {order.status}
                    </div>
                    <p className="font-semibold">${order.total.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-4">
            <Card className="p-6">
              <h3 className="font-semibold text-[#1a4d3e] text-xl mb-6">Order History</h3>
              <div className="space-y-6">
                {orders.map((order) => (
                  <div key={order.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-semibold text-lg">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                      </div>
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span>
                            {item.name} × {item.qty}
                          </span>
                          <span>${(item.price * item.qty).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="font-semibold">Total</span>
                      <span className="font-bold text-[#1a4d3e] text-lg">${order.total.toFixed(2)}</span>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        Track Order
                      </Button>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        Reorder
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Wishlist Tab */}
          <TabsContent value="wishlist">
            <Card className="p-6">
              <h3 className="font-semibold text-[#1a4d3e] text-xl mb-6">My Wishlist</h3>
              {wishlist.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {wishlist.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-40 object-cover rounded-lg mb-4"
                      />
                      <h4 className="font-semibold">{item.name}</h4>
                      <p className="text-[#1a4d3e] font-bold mb-4">${item.price}</p>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1 bg-[#1a4d3e] hover:bg-[#2d6a5a]" disabled={!item.inStock}>
                          {item.inStock ? "Add to Cart" : "Out of Stock"}
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Your wishlist is empty</p>
                  <Link href="/products">
                    <Button className="mt-4 bg-[#1a4d3e] hover:bg-[#2d6a5a]">Browse Products</Button>
                  </Link>
                </div>
              )}
            </Card>
          </TabsContent>

          {/* Addresses Tab */}
          <TabsContent value="addresses">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-[#1a4d3e] text-xl">Saved Addresses</h3>
                <Button className="bg-[#1a4d3e] hover:bg-[#2d6a5a]">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Address
                </Button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`border rounded-lg p-4 ${addr.isDefault ? "border-[#1a4d3e] bg-emerald-50" : ""}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{addr.type}</span>
                      {addr.isDefault && (
                        <span className="text-xs bg-[#1a4d3e] text-white px-2 py-1 rounded-full">Default</span>
                      )}
                    </div>
                    <p className="font-medium">{addr.name}</p>
                    <p className="text-sm text-muted-foreground">{addr.address}</p>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        <Edit2 className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-[#1a4d3e] text-xl">Payment Methods</h3>
                <Button className="bg-[#1a4d3e] hover:bg-[#2d6a5a]">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Card
                </Button>
              </div>
              <div className="space-y-4">
                {paymentMethods.map((card) => (
                  <div
                    key={card.id}
                    className={`border rounded-lg p-4 flex items-center justify-between ${card.isDefault ? "border-[#1a4d3e] bg-emerald-50" : ""}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-16 bg-gradient-to-br from-gray-800 to-gray-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                        {card.type}
                      </div>
                      <div>
                        <p className="font-semibold">•••• •••• •••• {card.last4}</p>
                        <p className="text-sm text-muted-foreground">Expires {card.expiry}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {card.isDefault && (
                        <span className="text-xs bg-[#1a4d3e] text-white px-2 py-1 rounded-full">Default</span>
                      )}
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card className="p-6">
              <h3 className="font-semibold text-[#1a4d3e] text-xl mb-6">Account Settings</h3>
              <div className="space-y-6 max-w-xl">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={userData.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue={userData.email} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" defaultValue={userData.phone} />
                </div>
                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-4">Email Preferences</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm">Order updates and shipping notifications</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="text-sm">Promotional emails and offers</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Wellness tips and health articles</span>
                    </label>
                  </div>
                </div>
                <Button className="bg-[#1a4d3e] hover:bg-[#2d6a5a]">Save Changes</Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
