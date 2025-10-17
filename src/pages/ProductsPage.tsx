import { ProductGrid } from '../components/ProductGrid'
import type { Product } from '../utils/api'

interface ProductsPageProps {
  products: Product[]
  onAddToCart: (product: Product) => void
  onCustomize: (product: Product) => void
}

export function ProductsPage({ products, onAddToCart, onCustomize }: ProductsPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1>Nuestros Productos</h1>
        <p className="text-muted-foreground">
          Explora nuestra colección de camisetas personalizables
        </p>
      </div>
      
      <ProductGrid
        products={products}
        onAddToCart={onAddToCart}
        onCustomize={onCustomize}
      />
    </div>
  )
}
