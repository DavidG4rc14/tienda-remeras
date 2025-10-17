import { useState, useMemo } from 'react'
import { Filter, SlidersHorizontal } from 'lucide-react'
import { Button } from './ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Checkbox } from './ui/checkbox'
import { Label } from './ui/label'
import { Slider } from './ui/slider'
import { Badge } from './ui/badge'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet'
import { ProductCard } from './ProductCard'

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

interface Filters {
  categories: string[]
  colors: string[]
  sizes: string[]
  priceRange: [number, number]
  inStock: boolean
  customizable: boolean
}

interface ProductGridProps {
  products: Product[]
  onAddToCart: (product: Product) => void
  onCustomize: (product: Product) => void
}

export function ProductGrid({ products, onAddToCart, onCustomize }: ProductGridProps) {
  const [sortBy, setSortBy] = useState('name')
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    colors: [],
    sizes: [],
    priceRange: [0, 100],
    inStock: false,
    customizable: false
  })

  // Get unique values for filters
  const filterOptions = useMemo(() => {
    const categories = [...new Set(products.map(p => p.category))]
    const colors = [...new Set(products.flatMap(p => p.colors))]
    const sizes = [...new Set(products.flatMap(p => p.sizes))]
    const maxPrice = Math.max(...products.map(p => p.price))
    
    return { categories, colors, sizes, maxPrice }
  }, [products])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false
      }
      
      // Color filter
      if (filters.colors.length > 0 && !product.colors.some(color => filters.colors.includes(color))) {
        return false
      }
      
      // Size filter
      if (filters.sizes.length > 0 && !product.sizes.some(size => filters.sizes.includes(size))) {
        return false
      }
      
      // Price filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false
      }
      
      // Stock filter
      if (filters.inStock && product.stock === 0) {
        return false
      }
      
      // Customizable filter
      if (filters.customizable && !product.isCustomizable) {
        return false
      }
      
      return true
    })

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'name':
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }, [products, filters, sortBy])

  const updateFilter = (key: keyof Filters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const toggleArrayFilter = (key: 'categories' | 'colors' | 'sizes', value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter(item => item !== value)
        : [...prev[key], value]
    }))
  }

  const clearFilters = () => {
    setFilters({
      categories: [],
      colors: [],
      sizes: [],
      priceRange: [0, filterOptions.maxPrice],
      inStock: false,
      customizable: false
    })
  }

  const activeFiltersCount = 
    filters.categories.length + 
    filters.colors.length + 
    filters.sizes.length + 
    (filters.inStock ? 1 : 0) + 
    (filters.customizable ? 1 : 0)

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-medium">Filtros activos ({activeFiltersCount})</span>
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Limpiar todo
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.categories.map(category => (
              <Badge key={category} variant="secondary" className="cursor-pointer" 
                onClick={() => toggleArrayFilter('categories', category)}>
                {category} ×
              </Badge>
            ))}
            {filters.colors.map(color => (
              <Badge key={color} variant="secondary" className="cursor-pointer"
                onClick={() => toggleArrayFilter('colors', color)}>
                {color} ×
              </Badge>
            ))}
            {filters.sizes.map(size => (
              <Badge key={size} variant="secondary" className="cursor-pointer"
                onClick={() => toggleArrayFilter('sizes', size)}>
                {size} ×
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div className="space-y-3">
        <Label>Rango de precio: ${filters.priceRange[0]} - ${filters.priceRange[1]}</Label>
        <Slider
          value={filters.priceRange}
          onValueChange={(value) => updateFilter('priceRange', value as [number, number])}
          max={filterOptions.maxPrice}
          step={5}
          className="w-full"
        />
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <Label>Categorías</Label>
        <div className="space-y-2">
          {filterOptions.categories.map(category => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={category}
                checked={filters.categories.includes(category)}
                onCheckedChange={() => toggleArrayFilter('categories', category)}
              />
              <Label htmlFor={category} className="text-sm">{category}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-3">
        <Label>Colores</Label>
        <div className="grid grid-cols-3 gap-2">
          {filterOptions.colors.map(color => (
            <div key={color} className="flex items-center space-x-2">
              <Checkbox
                id={color}
                checked={filters.colors.includes(color)}
                onCheckedChange={() => toggleArrayFilter('colors', color)}
              />
              <div className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-full border"
                  style={{ backgroundColor: color }}
                />
                <Label htmlFor={color} className="text-xs">{color}</Label>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="space-y-3">
        <Label>Talles</Label>
        <div className="grid grid-cols-4 gap-2">
          {filterOptions.sizes.map(size => (
            <div key={size} className="flex items-center space-x-2">
              <Checkbox
                id={size}
                checked={filters.sizes.includes(size)}
                onCheckedChange={() => toggleArrayFilter('sizes', size)}
              />
              <Label htmlFor={size} className="text-sm">{size}</Label>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Filters */}
      <div className="space-y-3">
        <Label>Otros filtros</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="inStock"
              checked={filters.inStock}
              onCheckedChange={(checked) => updateFilter('inStock', checked)}
            />
            <Label htmlFor="inStock" className="text-sm">Solo en stock</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="customizable"
              checked={filters.customizable}
              onCheckedChange={(checked) => updateFilter('customizable', checked)}
            />
            <Label htmlFor="customizable" className="text-sm">Personalizable</Label>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-4">
          <span className="text-muted-foreground">
            {filteredProducts.length} de {products.length} productos
          </span>
          
          {activeFiltersCount > 0 && (
            <Badge variant="outline">
              {activeFiltersCount} filtro{activeFiltersCount !== 1 ? 's' : ''}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Nombre</SelectItem>
              <SelectItem value="price-low">Precio: Menor a Mayor</SelectItem>
              <SelectItem value="price-high">Precio: Mayor a Menor</SelectItem>
              <SelectItem value="rating">Mejor Calificados</SelectItem>
            </SelectContent>
          </Select>

          {/* Desktop Filters */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-80">
              <SheetHeader>
                <SheetTitle>Filtros</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterContent />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <Filter className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">No se encontraron productos</h3>
          <p className="text-muted-foreground mb-4">
            Intenta ajustar los filtros o términos de búsqueda
          </p>
          <Button onClick={clearFilters} variant="outline">
            Limpiar filtros
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onCustomize={onCustomize}
            />
          ))}
        </div>
      )}
    </div>
  )
}