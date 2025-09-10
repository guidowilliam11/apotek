import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string | null;
  hint: string;
  stock: number;
};

interface ProductCardProps {
  product: Product;
}

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Pain Relief":
      return "bg-blue-100";
    case "Antibiotics":
      return "bg-red-100";
    case "Vitamins":
      return "bg-yellow-100";
    case "Cold & Flu":
      return "bg-green-100";
    case "First Aid":
      return "bg-purple-100";
    case "Digestion":
      return "bg-indigo-100";
    case "Skincare":
      return "bg-pink-100";
    default:
      return "bg-gray-100";
  }
};

const getInitials = (name: string) => {
    return name.split(' ').map(word => word[0]).join('').substring(0, 2).toUpperCase();
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className={`flex flex-col cursor-pointer hover:shadow-lg transition-shadow ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}>
      <div className="p-2">
        <div className={`aspect-square relative flex items-center justify-center rounded-md ${getCategoryColor(product.category)}`}>
            {product.image ? (
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="rounded-md object-cover"
                    data-ai-hint={product.hint}
                />
            ) : (
                <Avatar className="h-16 w-16">
                    <AvatarFallback className="text-xl font-bold bg-transparent">
                        {getInitials(product.name)}
                    </AvatarFallback>
                </Avatar>
            )}
             <Badge variant={product.stock > 10 ? "default" : "destructive"} className="absolute top-1 right-1">
                Stock: {product.stock}
            </Badge>
        </div>
      </div>
      <CardContent className="p-2 flex-grow">
        <h3 className="text-sm font-semibold">{product.name}</h3>
        <p className="text-xs text-muted-foreground">{product.category}</p>
      </CardContent>
      <CardFooter className="p-2 flex justify-between items-center">
        <p className="font-semibold text-sm">
          Rp {product.price.toLocaleString("id-ID")}
        </p>
      </CardFooter>
    </Card>
  );
}
