import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/sheet";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Menu } from "lucide-react";

// Types
interface Product {
  id: number;
  title: string;
  price: number;
  image: string | null;
  categories: string[];
}

interface Category {
  id: number;
  name: string;
}

export const Shop: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("");

  const API_URL = "http://localhost:1337";

  // 🧩 Fetch products and categories
  useEffect(() => {
    debugger;
    const fetchData = async () => {
      try {
        // Fetch all products (with images + categories)
        const productRes = await axios.get(
          `${API_URL}/api/products?populate=*`
        );
        const productData = productRes.data.data.map((item: any) => {
          const categories = item.categories?.length
            ? item.categories.map((c: any) => c.name)
            : item.categories?.data
            ? item.categories.data.map((c: any) => c.name)
            : [];

          const images = item.images?.length
            ? item.images
            : item.images?.data
            ? item.images.data
            : [];

          return {
            id: item.id,
            title: item.title,
            price: item.base_price,
            image: images[0]?.url ? `${API_URL}${images[0].url}` : null,
            categories,
          };
        });

        // Fetch categories
        const categoryRes = await axios.get(
          `${API_URL}/api/categories?populate=*`
        );
        const categoryData = categoryRes.data.data.map((cat: any) => ({
          id: cat.id,
          name: cat.name,
        }));

        setProducts(productData);
        setCategories(categoryData);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
  }, []);

  // 🧩 Apply filters and sorting
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (p) =>
            Array.isArray(p.categories) &&
            p.categories.some(
              (cat) => cat?.toLowerCase() === selectedCategory.toLowerCase()
            )
        );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "priceLow") return a.price - b.price;
    if (sortOrder === "priceHigh") return b.price - a.price;
    return 0;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-10 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Shop</h1>

        {/* Sort Dropdown */}
        <Select onValueChange={setSortOrder}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="latest">Latest</SelectItem>
            <SelectItem value="priceLow">Price: Low to High</SelectItem>
            <SelectItem value="priceHigh">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-10">
        {/* Sidebar for desktop */}
        <aside className="hidden md:block">
          <Card className="p-5 sticky top-24">
            <CardTitle className="mb-4 text-lg">Categories</CardTitle>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Checkbox
                  id="All"
                  checked={selectedCategory === "All"}
                  onCheckedChange={() => setSelectedCategory("All")}
                />
                <label
                  htmlFor="All"
                  className="text-sm font-medium cursor-pointer"
                >
                  All
                </label>
              </div>
              {categories.map((cat) => (
                <div key={cat.id} className="flex items-center space-x-3">
                  <Checkbox
                    id={cat.name}
                    checked={selectedCategory === cat.name}
                    onCheckedChange={() => setSelectedCategory(cat.name)}
                  />
                  <label
                    htmlFor={cat.name}
                    className="text-sm font-medium cursor-pointer"
                  >
                    {cat.name}
                  </label>
                </div>
              ))}
            </div>
          </Card>
        </aside>

        {/* Mobile sidebar */}
        <div className="md:hidden flex justify-end mb-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <Menu className="w-4 h-4" /> Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[80%] sm:w-[300px]">
              <h2 className="text-lg font-semibold mb-4 mt-4">Categories</h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Checkbox
                    id="mobile-All"
                    checked={selectedCategory === "All"}
                    onCheckedChange={() => setSelectedCategory("All")}
                  />
                  <label
                    htmlFor="mobile-All"
                    className="text-sm font-medium cursor-pointer"
                  >
                    All
                  </label>
                </div>
                {categories.map((cat) => (
                  <div key={cat.id} className="flex items-center space-x-3">
                    <Checkbox
                      id={`mobile-${cat.name}`}
                      checked={selectedCategory === cat.name}
                      onCheckedChange={() => setSelectedCategory(cat.name)}
                    />
                    <label
                      htmlFor={`mobile-${cat.name}`}
                      className="text-sm font-medium cursor-pointer"
                    >
                      {cat.name}
                    </label>
                  </div>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {sortedProducts.map((p) => (
            <Card
              key={p.id}
              className="group border-none shadow-sm hover:shadow-lg transition-all"
            >
              <CardHeader className="p-0">
                <div className="relative h-64 w-full overflow-hidden">
                  <img
                    src={
                      p.image ||
                      "https://via.placeholder.com/400x400?text=No+Image"
                    }
                    alt={p.title}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition duration-500"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-base font-medium mb-1">
                  {p.title}
                </CardTitle>
                <p className="text-gray-600 text-sm mb-3">${p.price}</p>
                <Button className="w-full bg-black text-white hover:bg-gray-800">
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
