import { useState } from 'react'
import { Star, ShoppingCart } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardFooter } from './ui/card'
import { Badge } from './ui/badge'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  rating: number
  reviews: number
  colors: string[]
  sizes: string[]
  category: string
  stock: number
  isCustomizable: boolean
}

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
  onCustomize: (product: Product) => void
}

export function ProductCard({ product, onAddToCart, onCustomize }: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])

  const discount = product.originalPrice ? 
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {discount > 0 && (
          <Badge className="absolute top-2 left-2 bg-destructive">
            -{discount}%
          </Badge>
        )}
        
        {product.isCustomizable && (
          <Badge className="absolute top-2 right-2 bg-primary">
            Personalizable
          </Badge>
        )}

        {product.stock < 10 && product.stock > 0 && (
          <Badge variant="secondary" className="absolute bottom-2 left-2">
            ¡Solo {product.stock} disponibles!
          </Badge>
        )}

        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="destructive">
              Agotado
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs">
              {product.category}
            </Badge>
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs text-muted-foreground">
                {product.rating} ({product.reviews})
              </span>
            </div>
          </div>

          <h3 className="font-medium line-clamp-2">{product.name}</h3>

          <div className="flex items-center gap-2">
            <span className="font-bold">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Color Selection */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Colores:</span>
            <div className="flex gap-1">
              {product.colors.slice(0, 4).map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-4 h-4 rounded-full border-2 ${
                    selectedColor === color ? 'border-primary' : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-xs text-muted-foreground">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          </div>

          {/* Size Info */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Talles:</span>
            <span className="text-xs">{product.sizes.join(', ')}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 space-y-2">
        {product.isCustomizable && (
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => onCustomize(product)}
          >
            Personalizar
          </Button>
        )}
        
        <Button 
          className="w-full" 
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {product.stock === 0 ? 'Agotado' : 'Agregar al Carrito'}
        </Button>
      </CardFooter>
    </Card>
  )
}