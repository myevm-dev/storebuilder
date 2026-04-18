"use client"

import { use } from "react"
import Link from "next/link"
import { Store as StoreIcon, Package, Download, ArrowLeft, ShoppingCart } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getStoreBySlug, getProductsByStoreId } from "@/lib/store"
import { useCart } from "@/lib/cart-context"
import { notFound } from "next/navigation"

export default function StorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const store = getStoreBySlug(slug)
  const { addToCart } = useCart()

  if (!store) {
    notFound()
  }

  const products = getProductsByStoreId(store.id)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Store Header */}
        <div className="bg-muted/30 border-b">
          <div className="container mx-auto px-4 py-12">
            <Link href="/stores" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Stores
            </Link>
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <StoreIcon className="h-10 w-10 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{store.name}</h1>
                <p className="text-muted-foreground mb-4 max-w-2xl">{store.description}</p>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">{store.category}</Badge>
                  <span className="text-sm text-muted-foreground">
                    {products.length} {products.length === 1 ? "product" : "products"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold mb-8">Products</h2>
          
          {products.length === 0 ? (
            <div className="text-center py-12 bg-muted/30 rounded-lg">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No products yet</h3>
              <p className="text-muted-foreground">
                This store hasn&apos;t added any products yet. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="aspect-square bg-muted rounded-lg mb-4 flex items-center justify-center">
                      {product.type === "digital" ? (
                        <Download className="h-12 w-12 text-muted-foreground" />
                      ) : (
                        <Package className="h-12 w-12 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant={product.type === "digital" ? "secondary" : "outline"}>
                        {product.type === "digital" ? "Digital" : "Physical"}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg line-clamp-1">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {product.description}
                    </p>
                    <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
                    {product.type === "physical" && product.shippingOptions && (
                      <p className="text-xs text-muted-foreground mt-1">
                        + shipping from ${product.shippingOptions[0]?.price.toFixed(2)}
                      </p>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full" 
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
