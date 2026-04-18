"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Plus, Trash2 } from "lucide-react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { mockProducts, getAllStores, type Product, type ShippingOption } from "@/lib/store"

const categories = [
  "Electronics",
  "Audio",
  "Accessories",
  "Wearables",
  "Design",
  "Software",
  "Templates",
  "Home Decor",
  "Fashion",
  "Art",
  "Other",
]

export default function NewProductPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const allStores = getAllStores()
  const userStores = allStores.filter(
    (store) => store.ownerId === user?.id || user?.role === "site_admin"
  )
  
  const defaultStoreId = searchParams.get("store") || userStores[0]?.id || ""

  const [formData, setFormData] = useState({
    storeId: defaultStoreId,
    name: "",
    description: "",
    price: "",
    category: "",
    type: "physical" as "physical" | "digital",
    inventory: "1",
    digitalDownloadUrl: "",
  })

  const [shippingOptions, setShippingOptions] = useState<Omit<ShippingOption, "id">[]>([
    { name: "Standard Shipping", price: 5.99, estimatedDays: "5-7" },
  ])

  const addShippingOption = () => {
    setShippingOptions([
      ...shippingOptions,
      { name: "", price: 0, estimatedDays: "" },
    ])
  }

  const removeShippingOption = (index: number) => {
    setShippingOptions(shippingOptions.filter((_, i) => i !== index))
  }

  const updateShippingOption = (index: number, field: string, value: string | number) => {
    setShippingOptions(
      shippingOptions.map((option, i) =>
        i === index ? { ...option, [field]: value } : option
      )
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      storeId: formData.storeId,
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      images: [],
      category: formData.category,
      type: formData.type,
      inventory: parseInt(formData.inventory),
      shippingOptions:
        formData.type === "physical"
          ? shippingOptions.map((opt, idx) => ({ ...opt, id: `ship-${idx}` }))
          : undefined,
      digitalDownloadUrl:
        formData.type === "digital" ? formData.digitalDownloadUrl : undefined,
      createdAt: new Date().toISOString().split("T")[0],
    }

    mockProducts.push(newProduct)

    await new Promise((resolve) => setTimeout(resolve, 500))

    router.push("/dashboard?tab=products")
  }

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>

          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Add New Product</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {userStores.length > 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Store</CardTitle>
                    <CardDescription>Select which store this product belongs to</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Select
                      value={formData.storeId}
                      onValueChange={(value) => setFormData({ ...formData, storeId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select store" />
                      </SelectTrigger>
                      <SelectContent>
                        {userStores.map((store) => (
                          <SelectItem key={store.id} value={store.id}>
                            {store.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Product Details</CardTitle>
                  <CardDescription>Basic information about your product</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Product Name</Label>
                    <Input
                      id="name"
                      placeholder="e.g., Wireless Bluetooth Earbuds"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your product..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Price ($)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="29.99"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => setFormData({ ...formData, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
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
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inventory">Inventory</Label>
                    <Input
                      id="inventory"
                      type="number"
                      min="0"
                      placeholder="100"
                      value={formData.inventory}
                      onChange={(e) => setFormData({ ...formData, inventory: e.target.value })}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Product Type</CardTitle>
                  <CardDescription>Is this a physical or digital product?</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={formData.type}
                    onValueChange={(value: "physical" | "digital") =>
                      setFormData({ ...formData, type: value })
                    }
                  >
                    <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="physical" id="physical" />
                      <Label htmlFor="physical" className="flex-1 cursor-pointer">
                        <span className="font-medium">Physical Product</span>
                        <p className="text-sm text-muted-foreground">
                          A tangible item that requires shipping
                        </p>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:bg-muted/50">
                      <RadioGroupItem value="digital" id="digital" />
                      <Label htmlFor="digital" className="flex-1 cursor-pointer">
                        <span className="font-medium">Digital Product</span>
                        <p className="text-sm text-muted-foreground">
                          A downloadable file or digital access
                        </p>
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {formData.type === "physical" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Shipping Options</CardTitle>
                    <CardDescription>Configure shipping methods and prices</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {shippingOptions.map((option, index) => (
                      <div key={index} className="border rounded-lg p-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Shipping Option {index + 1}</span>
                          {shippingOptions.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeShippingOption(index)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                        <div className="grid sm:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label>Name</Label>
                            <Input
                              placeholder="Standard Shipping"
                              value={option.name}
                              onChange={(e) =>
                                updateShippingOption(index, "name", e.target.value)
                              }
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Price ($)</Label>
                            <Input
                              type="number"
                              step="0.01"
                              min="0"
                              placeholder="5.99"
                              value={option.price || ""}
                              onChange={(e) =>
                                updateShippingOption(index, "price", parseFloat(e.target.value))
                              }
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Est. Days</Label>
                            <Input
                              placeholder="5-7"
                              value={option.estimatedDays}
                              onChange={(e) =>
                                updateShippingOption(index, "estimatedDays", e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addShippingOption}
                      className="w-full"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Add Shipping Option
                    </Button>
                  </CardContent>
                </Card>
              )}

              {formData.type === "digital" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Digital Delivery</CardTitle>
                    <CardDescription>Configure how customers receive the product</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Label htmlFor="downloadUrl">Download URL</Label>
                      <Input
                        id="downloadUrl"
                        type="url"
                        placeholder="https://example.com/download/your-file"
                        value={formData.digitalDownloadUrl}
                        onChange={(e) =>
                          setFormData({ ...formData, digitalDownloadUrl: e.target.value })
                        }
                      />
                      <p className="text-sm text-muted-foreground">
                        Customers will receive this link after purchase
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="flex gap-4">
                <Button type="submit" className="flex-1" disabled={isSubmitting}>
                  {isSubmitting ? "Creating..." : "Create Product"}
                </Button>
                <Link href="/dashboard">
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}
