import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  hint: string;
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="p-2">
        <div className="aspect-square relative">
            <Image
                src={product.image}
                alt={product.name}
                fill
                className="rounded-md object-cover"
                data-ai-hint={product.hint}
            />
        </div>
      </CardHeader>
      <CardContent className="p-2 flex-grow">
        <h3 className="text-sm font-semibold">{product.name}</h3>
        <p className="text-xs text-muted-foreground">{product.category}</p>
      </CardContent>
      <CardFooter className="p-2 flex justify-between items-center">
        <p className="font-semibold text-sm">
          Rp {product.price.toLocaleString("id-ID")}
        </p>
        <Button size="icon" variant="outline" className="h-8 w-8">
            <Plus className="h-4 w-4"/>
        </Button>
      </CardFooter>
    </Card>
  );
}
