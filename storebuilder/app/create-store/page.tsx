"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Store as StoreIcon } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { mockStores, type Store } from "@/lib/store"

const categories = [
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Digital Products",
  "Art & Crafts",
  "Food & Beverages",
  "Health & Beauty",
  "Sports & Outdoors",
  "Books & Media",
  "Other",
]

export default function CreateStorePage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
  })

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Create new store
    const newStore: Store = {
      id: `store-${Date.now()}`,
      ownerId: user?.id || "guest",
      name: formData.name,
      slug: generateSlug(formData.name),
      description: formData.description,
      category: formData.category,
      createdAt: new Date().toISOString().split("T")[0],
      isActive: true,
    }

    mockStores.push(newStore)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    router.push(`/dashboard?store=${newStore.id}`)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>

          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <StoreIcon className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Create Your Store</h1>
              <p className="text-muted-foreground">
                Set up your online store in just a few steps. You can always update these details later.
              </p>
            </div>

            {!isAuthenticated && (
              <Card className="mb-6 border-amber-500/50 bg-amber-500/10">
                <CardContent className="py-4">
                  <p className="text-sm text-center">
                    <Link href="/signup" className="font-medium text-primary hover:underline">
                      Sign up
                    </Link>{" "}
                    or{" "}
                    <Link href="/login" className="font-medium text-primary hover:underline">
                      log in
                    </Link>{" "}
                    to save your store to your account. You can still create a store as a guest.
                  </p>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Store Details</CardTitle>
                <CardDescription>
                  Tell us about your store. This information will be visible to customers.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Store Name</Label>
                    <Input
                      id="name"
                      placeholder="My Awesome Store"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                    {formData.name && (
                      <p className="text-sm text-muted-foreground">
                        Your store URL will be: storefront.com/store/{generateSlug(formData.name)}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Tell customers what makes your store special..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Creating Store..." : "Create Store"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
