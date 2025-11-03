import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";

interface Product {
  id: number;
  name: string;
  price: string;
  img: string;
}

export const FeaturedProducts: React.FC = () => {
  const products: Product[] = [
    {
      id: 1,
      name: "Classic Leather Jacket",
      price: "$249",
      img: "/assets/product1.jpg",
    },
    {
      id: 2,
      name: "Minimalist Sneakers",
      price: "$119",
      img: "/assets/product2.jpg",
    },
    {
      id: 3,
      name: "Denim Overshirt",
      price: "$89",
      img: "/assets/product3.jpg",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Featured Products
        </h2>
        <p className="text-gray-600 mb-10">
          Hand-picked selections from our latest collection.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <Card
              key={p.id}
              className="group overflow-hidden border-none shadow-sm hover:shadow-lg transition-all"
            >
              <CardHeader className="p-0">
                <div className="relative h-72 w-full overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="object-cover w-full h-full transform group-hover:scale-105 transition duration-500"
                  />
                </div>
              </CardHeader>

              <CardContent className="p-5 text-left">
                <CardTitle className="text-lg font-semibold mb-2">
                  {p.name}
                </CardTitle>
                <p className="text-gray-600 mb-4">{p.price}</p>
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
