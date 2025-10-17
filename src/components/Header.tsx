import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, ShoppingCart, User, Menu } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from './ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet'

interface HeaderProps {
  cartItems: number
  onCartOpen: () => void
  onUserOpen: () => void
  currentUser: any
  onLogout: () => void
}

export function Header({ cartItems, onCartOpen, onUserOpen, currentUser, onLogout }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()

  const isActive = (path: string) => {
    return location.pathname === path ? 'text-primary' : 'text-foreground'
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <h1 className="text-xl font-bold">ShirtCraft</h1>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              to="/" 
              className={`text-sm font-medium hover:text-primary transition-colors ${isActive('/')}`}
            >
              Inicio
            </Link>
            <Link 
              to="/productos" 
              className={`text-sm font-medium hover:text-primary transition-colors ${isActive('/productos')}`}
            >
              Productos
            </Link>
            <Link 
              to="/personalizar" 
              className={`text-sm font-medium hover:text-primary transition-colors ${isActive('/personalizar')}`}
            >
              Personalizar
            </Link>
            <Link 
              to="/galeria" 
              className={`text-sm font-medium hover:text-primary transition-colors ${isActive('/galeria')}`}
            >
              Galería
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar camisetas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-2">
            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {currentUser ? (
                  <>
                    <DropdownMenuItem onClick={onUserOpen}>
                      Mi Perfil
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      Mis Pedidos
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onLogout}>
                      Cerrar Sesión
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem onClick={onUserOpen}>
                      Iniciar Sesión
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={onUserOpen}>
                      Registrarse
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Cart */}
            <Button variant="ghost" size="icon" onClick={onCartOpen} className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartItems > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {cartItems}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col gap-4 mt-8">
                  <Link to="/" className="text-lg hover:text-primary transition-colors">
                    Inicio
                  </Link>
                  <Link to="/productos" className="text-lg hover:text-primary transition-colors">
                    Productos
                  </Link>
                  <Link to="/personalizar" className="text-lg hover:text-primary transition-colors">
                    Personalizar
                  </Link>
                  <Link to="/galeria" className="text-lg hover:text-primary transition-colors">
                    Galería
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}