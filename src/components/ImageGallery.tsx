import { useState, useEffect } from 'react'
import { Search, Filter, Download, Heart, Eye, Upload } from 'lucide-react'
import { toast } from 'sonner@2.0.3'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent } from './ui/card'
import { Badge } from './ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { galleryAPI, designAPI } from '../utils/api'
import { supabase } from '../utils/supabase/client'

interface GalleryImage {
  id: string
  title: string
  url: string
  category: string
  tags: string[]
  downloads: number
  likes: number
  isLiked: boolean
  isPremium: boolean
  author: string
}

interface ImageGalleryProps {
  onSelectImage: (imageUrl: string) => void
}

export function ImageGallery({ onSelectImage }: ImageGalleryProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isUploading, setIsUploading] = useState(false)
  const [accessToken, setAccessToken] = useState<string | null>(null)

  // Load gallery images on mount
  useEffect(() => {
    const loadGalleryImages = async () => {
      try {
        setIsLoading(true)
        const images = await galleryAPI.getImages()
        
        // Transform simple image URLs to gallery format
        const formattedImages: GalleryImage[] = images.map((url, index) => ({
          id: (index + 1).toString(),
          title: `Diseño ${index + 1}`,
          url,
          category: ['abstracto', 'logo', 'natural', 'tipografia', 'espiritual', 'ciencia'][index % 6],
          tags: [
            ['moderno', 'colorido', 'arte'],
            ['minimalista', 'elegante', 'simple'],
            ['natural', 'orgánico', 'fresco'],
            ['tipografía', 'texto', 'letras'],
            ['espiritual', 'mandala', 'zen'],
            ['espacial', 'cosmos', 'futurista']
          ][index % 6],
          downloads: Math.floor(Math.random() * 2000) + 100,
          likes: Math.floor(Math.random() * 500) + 50,
          isLiked: Math.random() > 0.7,
          isPremium: Math.random() > 0.6,
          author: ['DesignStudio', 'CreativeArt', 'NatureDesigns', 'RetroStyle', 'SpiritualArt', 'SpaceDesigns'][index % 6]
        }))
        
        setGalleryImages(formattedImages)
      } catch (error) {
        console.log('Error loading gallery:', error)
        toast.error('Error cargando galería')
      } finally {
        setIsLoading(false)
      }
    }

    loadGalleryImages()

    // Get current session for upload functionality
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.access_token) {
        setAccessToken(session.access_token)
      }
    }
    getSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setAccessToken(session?.access_token || null)
    })

    return () => subscription.unsubscribe()
  }, [])

  // Mock gallery images as fallback
  const [fallbackImages] = useState<GalleryImage[]>([
    {
      id: '1',
      title: 'Diseño Abstracto Geométrico',
      url: 'https://images.unsplash.com/photo-1517467244020-159e3227bf9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwcHJpbnRzfGVufDF8fHx8MTc1ODg5MTQzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'abstracto',
      tags: ['geometrico', 'moderno', 'colores'],
      downloads: 1250,
      likes: 340,
      isLiked: false,
      isPremium: false,
      author: 'DesignStudio'
    },
    {
      id: '2',
      title: 'Logo Minimalista',
      url: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFpbiUyMHdoaXRlJTIwdC1zaGlydCUyMG1vY2t1cHxlbnwxfHx8fDE3NTg4OTE0MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'logo',
      tags: ['minimalista', 'simple', 'elegante'],
      downloads: 980,
      likes: 220,
      isLiked: true,
      isPremium: true,
      author: 'CreativeArt'
    },
    {
      id: '3',
      title: 'Patrón Tropical',
      url: 'https://images.unsplash.com/photo-1724490056260-44bf1de2617e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBkZXNpZ24lMjB0LXNoaXJ0fGVufDF8fHx8MTc1ODg5MTQzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'natural',
      tags: ['tropical', 'hojas', 'verano'],
      downloads: 756,
      likes: 189,
      isLiked: false,
      isPremium: false,
      author: 'NatureDesigns'
    },
    {
      id: '4',
      title: 'Tipografía Vintage',
      url: 'https://images.unsplash.com/photo-1610502778270-c5c6f4c7d575?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHQtc2hpcnQlMjBtb2NrdXB8ZW58MXx8fHwxNzU4ODkxNDMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'tipografia',
      tags: ['vintage', 'retro', 'clasico'],
      downloads: 1100,
      likes: 295,
      isLiked: false,
      isPremium: true,
      author: 'RetroStyle'
    },
    {
      id: '5',
      title: 'Mandala Colorido',
      url: 'https://images.unsplash.com/photo-1517467244020-159e3227bf9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwcHJpbnRzfGVufDF8fHx8MTc1ODg5MTQzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'espiritual',
      tags: ['mandala', 'espiritual', 'colorido'],
      downloads: 890,
      likes: 267,
      isLiked: true,
      isPremium: false,
      author: 'SpiritualArt'
    },
    {
      id: '6',
      title: 'Galaxia Espacial',
      url: 'https://images.unsplash.com/photo-1724490056260-44bf1de2617e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBkZXNpZ24lMjB0LXNoaXJ0fGVufDF8fHx8MTc1ODg5MTQzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      category: 'ciencia',
      tags: ['espacio', 'galaxia', 'cosmos'],
      downloads: 1420,
      likes: 378,
      isLiked: false,
      isPremium: true,
      author: 'SpaceDesigns'
    }
  ])

  // Use fallback images if gallery is empty
  const displayImages = galleryImages.length > 0 ? galleryImages : fallbackImages

  const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'abstracto', name: 'Abstracto' },
    { id: 'logo', name: 'Logos' },
    { id: 'natural', name: 'Natural' },
    { id: 'tipografia', name: 'Tipografía' },
    { id: 'espiritual', name: 'Espiritual' },
    { id: 'ciencia', name: 'Ciencia' }
  ]

  const filteredImages = displayImages
    .filter(image => {
      const matchesSearch = image.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           image.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesCategory = selectedCategory === 'all' || image.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.downloads - a.downloads
        case 'likes':
          return b.likes - a.likes
        case 'newest':
          return b.id.localeCompare(a.id)
        default:
          return 0
      }
    })

  const toggleLike = (imageId: string, event: React.MouseEvent) => {
    event.stopPropagation()
    // In a real app, this would update the database
    console.log(`Toggle like for image ${imageId}`)
  }

  const downloadImage = (image: GalleryImage, event: React.MouseEvent) => {
    event.stopPropagation()
    // In a real app, this would trigger the download
    console.log(`Download image ${image.id}`)
    alert(`Descargando: ${image.title}`)
  }

  const useImage = (imageUrl: string) => {
    onSelectImage(imageUrl)
    setSelectedImage(null)
  }

  const handleFileUpload = async (file: File) => {
    try {
      if (!accessToken) {
        toast.error('Debes iniciar sesión para subir diseños')
        return
      }

      setIsUploading(true)
      const response = await designAPI.upload(accessToken, file)
      
      // Add the uploaded image to the gallery
      const newImage: GalleryImage = {
        id: `uploaded-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ""),
        url: response.url,
        category: 'personalizado',
        tags: ['personalizado', 'subido'],
        downloads: 0,
        likes: 0,
        isLiked: false,
        isPremium: false,
        author: 'Tú'
      }
      
      setGalleryImages(prev => [newImage, ...prev])
      toast.success('Diseño subido exitosamente')
    } catch (error) {
      console.log('Upload error:', error)
      toast.error('Error subiendo el diseño')
    } finally {
      setIsUploading(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    const imageFile = files.find(file => file.type.startsWith('image/'))
    
    if (imageFile) {
      handleFileUpload(imageFile)
    } else {
      toast.error('Por favor selecciona un archivo de imagen')
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileUpload(file)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Galería de Diseños</h2>
        <p className="text-muted-foreground">
          Encuentra el diseño perfecto para tu camiseta personalizada
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar diseños, etiquetas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Categoría" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Ordenar por" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="popular">Más populares</SelectItem>
            <SelectItem value="likes">Más gustados</SelectItem>
            <SelectItem value="newest">Más recientes</SelectItem>
          </SelectContent>
        </Select>

        <label htmlFor="file-upload">
          <Button variant="outline" disabled={isUploading || !accessToken} asChild>
            <span>
              <Upload className="h-4 w-4 mr-2" />
              {isUploading ? 'Subiendo...' : 'Subir diseño'}
            </span>
          </Button>
        </label>
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Upload Area */}
      <Card 
        className="border-dashed border-2 hover:border-primary/50 transition-colors cursor-pointer"
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={(e) => e.preventDefault()}
      >
        <CardContent className="p-8 text-center">
          <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="font-medium mb-2">Sube tu propio diseño</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Arrastra y suelta archivos aquí o haz clic para seleccionar
          </p>
          <label htmlFor="file-upload-area">
            <Button variant="outline" disabled={isUploading || !accessToken} asChild>
              <span>
                {isUploading ? 'Subiendo...' : 'Seleccionar archivos'}
              </span>
            </Button>
          </label>
          <input
            id="file-upload-area"
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <p className="text-xs text-muted-foreground mt-2">
            Formatos soportados: PNG, JPG, SVG. Máximo 10MB
          </p>
          {!accessToken && (
            <p className="text-xs text-amber-600 mt-1">
              Inicia sesión para subir diseños
            </p>
          )}
        </CardContent>
      </Card>

      {/* Gallery Grid */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando galería...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredImages.map((image) => (
          <Card key={image.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
            <div className="relative">
              <ImageWithFallback
                src={image.url}
                alt={image.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                onClick={() => setSelectedImage(image)}
              />
              
              {image.isPremium && (
                <Badge className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-500">
                  Premium
                </Badge>
              )}

              {/* Overlay with actions */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                <Button size="icon" variant="secondary" onClick={() => setSelectedImage(image)}>
                  <Eye className="h-4 w-4" />
                </Button>
                <Button 
                  size="icon" 
                  variant="secondary"
                  onClick={(e) => toggleLike(image.id, e)}
                  className={image.isLiked ? 'text-red-500' : ''}
                >
                  <Heart className={`h-4 w-4 ${image.isLiked ? 'fill-current' : ''}`} />
                </Button>
                <Button size="icon" variant="secondary" onClick={(e) => downloadImage(image, e)}>
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <CardContent className="p-3">
              <h4 className="font-medium text-sm mb-1 line-clamp-1">{image.title}</h4>
              <p className="text-xs text-muted-foreground mb-2">por {image.author}</p>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Download className="h-3 w-3" />
                    {image.downloads}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3" />
                    {image.likes}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mt-2">
                {image.tags.slice(0, 3).map(tag => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          ))}
        </div>
      )}

      {/* Image Detail Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          {selectedImage && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedImage.title}</DialogTitle>
              </DialogHeader>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <ImageWithFallback
                    src={selectedImage.url}
                    alt={selectedImage.title}
                    className="w-full h-80 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Detalles</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Autor:</span>
                        <span>{selectedImage.author}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Categoría:</span>
                        <span className="capitalize">{selectedImage.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Descargas:</span>
                        <span>{selectedImage.downloads}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Me gusta:</span>
                        <span>{selectedImage.likes}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tipo:</span>
                        <span>{selectedImage.isPremium ? 'Premium' : 'Gratuito'}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Etiquetas</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedImage.tags.map(tag => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button 
                      className="flex-1"
                      onClick={() => useImage(selectedImage.url)}
                    >
                      Usar este diseño
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={(e) => downloadImage(selectedImage, e)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Descargar
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={(e) => toggleLike(selectedImage.id, e)}
                      className={selectedImage.isLiked ? 'text-red-500' : ''}
                    >
                      <Heart className={`h-4 w-4 ${selectedImage.isLiked ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Results count */}
      <div className="text-center text-sm text-muted-foreground">
        Mostrando {filteredImages.length} de {displayImages.length} diseños
      </div>
    </div>
  )
}