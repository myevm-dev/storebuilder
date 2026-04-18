"use client"

import Link from "next/link"
import { ArrowRight, Package, Zap, Shield, TrendingUp, Store as StoreIcon } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getAllStores, getAllProducts } from "@/lib/store"

export default function HomePage() {
  const stores = getAllStores()
  const products = getAllProducts()
  const featuredStores = stores.slice(0, 3)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
                Launch Your Online Store in Minutes
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground text-pretty">
                Whether you sell physical products or digital downloads, StoreFront gives you everything 
                you need to build, manage, and grow your online business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link href="/create-store">
                  <Button size="lg" className="w-full sm:w-auto">
                    Start Selling
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/stores">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Browse Stores
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-y bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-3xl md:text-4xl font-bold">{stores.length}</p>
                <p className="text-sm text-muted-foreground mt-1">Active Stores</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold">{products.length}</p>
                <p className="text-sm text-muted-foreground mt-1">Products Listed</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold">2.5K+</p>
                <p className="text-sm text-muted-foreground mt-1">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold">$50K+</p>
                <p className="text-sm text-muted-foreground mt-1">Total Sales</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
              <p className="text-muted-foreground">
                Powerful features designed to help you sell more and manage less.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <Package className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Physical & Digital</CardTitle>
                  <CardDescription>
                    Sell physical products with shipping or digital downloads - all in one place.
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <Zap className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Easy Setup</CardTitle>
                  <CardDescription>
                    Launch your store in minutes with our intuitive store builder. No coding required.
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <Shield className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Secure Payments</CardTitle>
                  <CardDescription>
                    Accept payments securely with built-in payment processing and fraud protection.
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="border-0 shadow-md">
                <CardHeader>
                  <TrendingUp className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>Analytics</CardTitle>
                  <CardDescription>
                    Track your sales, visitors, and growth with powerful analytics tools.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Stores Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold">Featured Stores</h2>
                <p className="text-muted-foreground mt-1">Discover amazing stores on our platform</p>
              </div>
              <Link href="/stores">
                <Button variant="outline">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredStores.map((store) => (
                <Link key={store.id} href={`/store/${store.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                        <StoreIcon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle>{store.name}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {store.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                        {store.category}
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="py-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Selling?</h2>
                <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                  Join thousands of entrepreneurs who have launched their online stores with StoreFront.
                </p>
                <Link href="/create-store">
                  <Button size="lg" variant="secondary">
                    Create Your Store
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
