import { useState } from 'react'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Separator } from './ui/separator'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface CartItem {
  id: string
  product: {
    id: string
    name: string
    price: number
    image: string
  }
  customization?: {
    color: string
    size: string
    printType: string
    design: {
      type: 'text' | 'image' | 'none'
      content: string
    }
  }
  quantity: number
  unitPrice: number
}

interface ShoppingCartProps {
  items: CartItem[]
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemoveItem: (itemId: string) => void
  onCheckout: () => void
  isOpen: boolean
  onClose: () => void
}

export function ShoppingCart({ 
  items, 
  onUpdateQuantity, 
  onRemoveItem, 
  onCheckout, 
  isOpen, 
  onClose 
}: ShoppingCartProps) {
  const [promoCode, setPromoCode] = useState('')
  const [discount, setDiscount] = useState(0)

  const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0)
  const shipping = subtotal > 50 ? 0 : 8
  const discountAmount = subtotal * (discount / 100)
  const total = subtotal + shipping - discountAmount

  const applyPromoCode = () => {
    // Mock promo codes
    const promoCodes: { [key: string]: number } = {
      'DESCUENTO10': 10,
      'NUEVO20': 20,
      'VERANO15': 15
    }
    
    if (promoCodes[promoCode.toUpperCase()]) {
      setDiscount(promoCodes[promoCode.toUpperCase()])
    } else {
      alert('Código promocional inválido')
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-end">
      <div className="bg-background w-full max-w-md h-full overflow-hidden flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Carrito de Compras</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ×
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {items.length} {items.length === 1 ? 'producto' : 'productos'}
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">Tu carrito está vacío</h3>
              <p className="text-muted-foreground mb-4">
                Agrega algunos productos para comenzar
              </p>
              <Button onClick={onClose}>
                Continuar Comprando
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <Card key={item.id}>
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <ImageWithFallback
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      
                      <div className="flex-1 space-y-2">
                        <div>
                          <h4 className="font-medium text-sm">{item.product.name}</h4>
                          <p className="text-xs text-muted-foreground">
                            ${item.unitPrice} c/u
                          </p>
                        </div>

                        {item.customization && (
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-3 h-3 rounded-full border"
                                style={{ backgroundColor: item.customization.color }}
                              />
                              <Badge variant="outline" className="text-xs">
                                {item.customization.size}
                              </Badge>
                            </div>
                            
                            {item.customization.design.type !== 'none' && (
                              <div className="text-xs text-muted-foreground">
                                {item.customization.design.type === 'text' ? (
                                  <>Texto: "{item.customization.design.content}"</>
                                ) : (
                                  <>Imagen personalizada</>
                                )}
                              </div>
                            )}
                            
                            <div className="text-xs text-muted-foreground">
                              Estampa: {item.customization.printType}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="mx-2 text-sm">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">
                              ${(item.unitPrice * item.quantity).toFixed(2)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 text-destructive"
                              onClick={() => onRemoveItem(item.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Promo Code */}
              <Card>
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Código Promocional</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ingresa tu código"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1 px-3 py-2 border rounded text-sm"
                      />
                      <Button size="sm" onClick={applyPromoCode}>
                        Aplicar
                      </Button>
                    </div>
                    {discount > 0 && (
                      <p className="text-xs text-green-600">
                        ¡Descuento del {discount}% aplicado!
                      </p>
                    )}
                    <div className="text-xs text-muted-foreground">
                      Códigos de prueba: DESCUENTO10, NUEVO20, VERANO15
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            {/* Order Summary */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span>Envío</span>
                <span>{shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}</span>
              </div>
              
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>Descuento ({discount}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              
              <Separator />
              
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              
              {subtotal < 50 && (
                <p className="text-xs text-muted-foreground">
                  Agrega ${(50 - subtotal).toFixed(2)} más para envío gratis
                </p>
              )}
            </div>

            {/* Checkout Button */}
            <Button className="w-full" onClick={onCheckout}>
              Proceder al Pago
            </Button>
            
            <Button variant="outline" className="w-full" onClick={onClose}>
              Continuar Comprando
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}