import { useNavigate } from 'react-router-dom'
import { ProductCustomizer } from '../components/ProductCustomizer'
import { Button } from '../components/ui/button'
import type { Product } from '../utils/api'

interface CustomizerPageProps {
  product: Product | null
  onAddToCart: (product: Product, customization: any) => void
}

export function CustomizerPage({ product, onAddToCart }: CustomizerPageProps) {
  const navigate = useNavigate()

  const handleClose = () => {
    navigate('/productos')
  }

  if (!product) {
    return (
      <div className="text-center py-12 space-y-6">
        <h1>Personaliza Tu Camiseta</h1>
        <p className="text-muted-foreground">
          Selecciona un producto para comenzar a personalizarlo
        </p>
        <Button onClick={() => navigate('/productos')}>
          Ver Productos
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <ProductCustomizer
        product={product}
        onAddToCart={onAddToCart}
        onClose={handleClose}
      />
    </div>
  )
}
