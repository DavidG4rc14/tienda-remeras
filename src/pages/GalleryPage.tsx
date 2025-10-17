import { ImageGallery } from '../components/ImageGallery'

interface GalleryPageProps {
  onSelectImage: (imageUrl: string) => void
}

export function GalleryPage({ onSelectImage }: GalleryPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1>Galería de Diseños</h1>
        <p className="text-muted-foreground">
          Explora diseños prediseñados o sube tus propias imágenes
        </p>
      </div>
      
      <ImageGallery onSelectImage={onSelectImage} />
    </div>
  )
}
