import { useState, useRef } from 'react'
import { Upload, Download, RotateCcw, Palette, Type, Image as ImageIcon } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Slider } from './ui/slider'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Badge } from './ui/badge'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface Product {
  id: string
  name: string
  price: number
  image: string
  colors: string[]
  sizes: string[]
}

interface CustomizationOptions {
  color: string
  size: string
  printType: string
  design: {
    type: 'text' | 'image' | 'none'
    content: string
    position: { x: number; y: number }
    size: number
    rotation: number
    color: string
  }
  uploadedImage?: File
}

interface ProductCustomizerProps {
  product: Product
  onAddToCart: (product: Product, customization: CustomizationOptions) => void
  onClose: () => void
}

export function ProductCustomizer({ product, onAddToCart, onClose }: ProductCustomizerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [customization, setCustomization] = useState<CustomizationOptions>({
    color: product.colors[0],
    size: product.sizes[0],
    printType: 'vinyl',
    design: {
      type: 'none',
      content: '',
      position: { x: 50, y: 40 },
      size: 20,
      rotation: 0,
      color: '#000000'
    }
  })

  const printTypes = [
    { id: 'vinyl', name: 'Vinilo', price: 5, description: 'Duradero y económico' },
    { id: 'screen', name: 'Serigrafía', price: 8, description: 'Calidad profesional' },
    { id: 'digital', name: 'Impresión Digital', price: 12, description: 'Colores vibrantes' },
    { id: 'embroidery', name: 'Bordado', price: 15, description: 'Elegante y duradero' }
  ]

  const positions = [
    { id: 'center', name: 'Centro', x: 50, y: 40 },
    { id: 'left-chest', name: 'Pecho Izquierdo', x: 25, y: 25 },
    { id: 'right-chest', name: 'Pecho Derecho', x: 75, y: 25 },
    { id: 'back', name: 'Espalda', x: 50, y: 50 }
  ]

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCustomization(prev => ({
          ...prev,
          design: {
            ...prev.design,
            type: 'image',
            content: e.target?.result as string
          },
          uploadedImage: file
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const updateDesign = (field: keyof CustomizationOptions['design'], value: any) => {
    setCustomization(prev => ({
      ...prev,
      design: {
        ...prev.design,
        [field]: value
      }
    }))
  }

  const updateCustomization = (field: keyof CustomizationOptions, value: any) => {
    setCustomization(prev => ({ ...prev, [field]: value }))
  }

  const resetDesign = () => {
    setCustomization(prev => ({
      ...prev,
      design: {
        type: 'none',
        content: '',
        position: { x: 50, y: 40 },
        size: 20,
        rotation: 0,
        color: '#000000'
      },
      uploadedImage: undefined
    }))
  }

  const calculatePrice = () => {
    const basePrice = product.price
    const printPrice = printTypes.find(p => p.id === customization.printType)?.price || 0
    return basePrice + printPrice
  }

  const handleAddToCart = () => {
    onAddToCart(product, customization)
    onClose()
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Preview */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vista Previa</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-square">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  style={{
                    filter: customization.color !== product.colors[0] ? 
                      `hue-rotate(${customization.color === '#000000' ? '0deg' : '180deg'})` : 'none'
                  }}
                />
                
                {/* Design Overlay */}
                {customization.design.type !== 'none' && (
                  <div
                    className="absolute pointer-events-none flex items-center justify-center"
                    style={{
                      left: `${customization.design.position.x}%`,
                      top: `${customization.design.position.y}%`,
                      transform: `translate(-50%, -50%) rotate(${customization.design.rotation}deg)`,
                      fontSize: `${customization.design.size}px`,
                      color: customization.design.color,
                      maxWidth: '200px',
                      textAlign: 'center'
                    }}
                  >
                    {customization.design.type === 'text' ? (
                      <span className="font-bold drop-shadow-lg">
                        {customization.design.content || 'Tu texto aquí'}
                      </span>
                    ) : (
                      <img
                        src={customization.design.content}
                        alt="Diseño personalizado"
                        className="max-w-full max-h-full object-contain"
                        style={{
                          width: `${customization.design.size * 2}px`,
                          height: `${customization.design.size * 2}px`
                        }}
                      />
                    )}
                  </div>
                )}
              </div>

              {/* Color and Size Info */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Color:</span>
                  <div 
                    className="w-6 h-6 rounded-full border-2 border-gray-300"
                    style={{ backgroundColor: customization.color }}
                  />
                  <span className="text-sm">{customization.color}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Talle:</span>
                  <Badge variant="outline">{customization.size}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Tipo de estampa:</span>
                  <Badge variant="outline">
                    {printTypes.find(p => p.id === customization.printType)?.name}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Customization Options */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{product.name}</CardTitle>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">${calculatePrice()}</span>
                {calculatePrice() > product.price && (
                  <Badge variant="outline">
                    +${calculatePrice() - product.price} personalización
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Options */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Color</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => updateCustomization('color', color)}
                        className={`w-full h-10 rounded border-2 ${
                          customization.color === color ? 'border-primary' : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Talle</Label>
                  <Select value={customization.size} onValueChange={(value) => updateCustomization('size', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {product.sizes.map(size => (
                        <SelectItem key={size} value={size}>{size}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Print Type */}
              <div className="space-y-3">
                <Label>Tipo de Estampa</Label>
                <RadioGroup 
                  value={customization.printType} 
                  onValueChange={(value) => updateCustomization('printType', value)}
                >
                  {printTypes.map(printType => (
                    <div key={printType.id} className="flex items-center space-x-2">
                      <RadioGroupItem value={printType.id} id={printType.id} />
                      <Label htmlFor={printType.id} className="flex-1 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{printType.name}</div>
                            <div className="text-xs text-muted-foreground">{printType.description}</div>
                          </div>
                          <span className="text-sm font-medium">+${printType.price}</span>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              {/* Design Customization */}
              <div className="space-y-4">
                <Label>Personalización del Diseño</Label>
                <Tabs value={customization.design.type} onValueChange={(value) => updateDesign('type', value)}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="none">Sin Diseño</TabsTrigger>
                    <TabsTrigger value="text">Texto</TabsTrigger>
                    <TabsTrigger value="image">Imagen</TabsTrigger>
                  </TabsList>

                  <TabsContent value="text" className="space-y-4">
                    <div className="space-y-2">
                      <Label>Texto</Label>
                      <Textarea
                        placeholder="Ingresa tu texto personalizado"
                        value={customization.design.content}
                        onChange={(e) => updateDesign('content', e.target.value)}
                        maxLength={50}
                      />
                      <span className="text-xs text-muted-foreground">
                        {customization.design.content.length}/50 caracteres
                      </span>
                    </div>

                    <div className="space-y-2">
                      <Label>Color del Texto</Label>
                      <Input
                        type="color"
                        value={customization.design.color}
                        onChange={(e) => updateDesign('color', e.target.value)}
                        className="w-20 h-10"
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="image" className="space-y-4">
                    <div className="space-y-2">
                      <Label>Subir Imagen</Label>
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          onClick={() => fileInputRef.current?.click()}
                          className="flex-1"
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Seleccionar Imagen
                        </Button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Formatos: JPG, PNG. Máximo 5MB. Resolución recomendada: 300x300px
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>

                {/* Position and Size Controls */}
                {customization.design.type !== 'none' && (
                  <div className="space-y-4 border-t pt-4">
                    <div className="space-y-2">
                      <Label>Posición del Diseño</Label>
                      <Select 
                        value={positions.find(p => p.x === customization.design.position.x && p.y === customization.design.position.y)?.id || 'custom'}
                        onValueChange={(value) => {
                          const position = positions.find(p => p.id === value)
                          if (position) {
                            updateDesign('position', { x: position.x, y: position.y })
                          }
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {positions.map(position => (
                            <SelectItem key={position.id} value={position.id}>
                              {position.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Tamaño: {customization.design.size}px</Label>
                        <Slider
                          value={[customization.design.size]}
                          onValueChange={(value) => updateDesign('size', value[0])}
                          min={10}
                          max={50}
                          step={1}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Rotación: {customization.design.rotation}°</Label>
                        <Slider
                          value={[customization.design.rotation]}
                          onValueChange={(value) => updateDesign('rotation', value[0])}
                          min={-45}
                          max={45}
                          step={1}
                        />
                      </div>
                    </div>

                    <Button variant="outline" size="sm" onClick={resetDesign}>
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Resetear Diseño
                    </Button>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" onClick={onClose} className="flex-1">
                  Cancelar
                </Button>
                <Button onClick={handleAddToCart} className="flex-1">
                  Agregar al Carrito - ${calculatePrice()}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}