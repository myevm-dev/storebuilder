"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, Store as StoreIcon } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getAllStores, getProductsByStoreId } from "@/lib/store"

export default function StoresPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const stores = getAllStores()

  const filteredStores = stores.filter(
    (store) =>
      store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Browse Stores</h1>
            <p className="text-muted-foreground mb-6">
              Discover amazing stores and find unique products from independent sellers.
            </p>
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search stores..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {filteredStores.length === 0 ? (
            <div className="text-center py-12">
              <StoreIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No stores found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search to find what you&apos;re looking for.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStores.map((store) => {
                const productCount = getProductsByStoreId(store.id).length
                return (
                  <Link key={store.id} href={`/store/${store.slug}`}>
                    <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                          <StoreIcon className="h-7 w-7 text-primary" />
                        </div>
                        <CardTitle>{store.name}</CardTitle>
                        <CardDescription className="line-clamp-2">
                          {store.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium">
                            {store.category}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {productCount} {productCount === 1 ? "product" : "products"}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
